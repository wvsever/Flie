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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 }
]
```

## lk-32476da2-d24a-4789-a56f-3572c9e62d04

- inputSha256: `35a25941eebfe20fd48b7a790076641a391e414272ed84da0db1bf3cc86afc50`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (cited), flemish-vlarem-ii-1995/p-32476da2d24a6789c56f3572 (cited), flemish-vlarem-ii-1995/p-b757187bc15609654ca50251 (context), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-839439c352c2f865e907d9ca (cited), flemish-vlarem-ii-1995/p-861cf63ea76c5741742b0917 (context), flemish-vlarem-ii-1995/p-ac07e306df4ffd434a0a0d0e (context), flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (cited), flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (context), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (context), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (cited), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (context), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (context), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (cited), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-2f93e72319af4fe25d235fa4 (context), flemish-vlarem-ii-1995/p-7ab08eeb4a18321553821fce (cited), flemish-vlarem-ii-1995/p-60e856b825203c2499c1a6ca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32476da2-d24a-4789-a56f-3572c9e62d04","kind":"obligation","title":"VLAREM II annex 5.17.5 (corrosion and corrosion protection), point 3.2.3 (cathodic protection of an underground structure, measuring points and connection of measuring wires; no version start in the archived Codex): all connections with insulated measuring wires and all bare parts of the measuring wires are covered with electrically insulating material, and on coated structures the material used for after-insulation adheres both to the insulation of the structure and to the wire insulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32476da2d24a6789c56f3572","quote":"Alle verbindingen met geïsoleerde meetdraden en alle blanke delen van de meetdraden moeten worden bekleed met elektrisch isolerend materiaal. Bij beklede constructies moet bij na-isolatie het gebruikte elektrisch isolatiemateriaal zowel hechten op de isolatie van de constructie als op de draadisolatie."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-839439c352c2f865e907d9ca","quote":"BIJLAGE 5.17.5. (vanaf )"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"3. KATHODISCHE BESCHERMING"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"3.2. ONTWERP VAN DE TE BESCHERMEN CONSTRUCTIE (OPSLAGHOUDER EN LEIDINGEN)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71ab20279cc1ddbee380faa6","quote":"3.2.3. Meetpunten en aansluiting meetdraden"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8502942c46fd4781339d9502","versionStart":"2025-01-01","quote":"1° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"corrosief\" of \"sterk corrosief\" is, wordt kathodische bescherming aangebracht;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b54b1d97a35ba5f336799e0","versionStart":"2025-01-01","quote":"1° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"corrosief\" of \"sterk corrosief\" is, wordt kathodische bescherming aangebracht;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ab08eeb4a18321553821fce","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.7. (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ab08eeb4a18321553821fce","versionStart":"2015-06-01","quote":"1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, \"corrosief\" of \"sterk corrosief\" is, wordt kathodische bescherming aangebracht;"}],"actor":{"text":"Whoever designs or installs the measuring points and measuring wires of a cathodic-protection installation for an underground metal structure (storage container and pipes). The annex names no addressee; the actor is inferred.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Covers all connections with insulated measuring wires and all bare parts of the measuring wires with electrically insulating material; on a coated structure, uses an after-insulation material that adheres both to the insulation of the structure and to the wire insulation.","evidenceIds":["e1"]},"conditions":[{"text":"The rule is in point 3 (cathodic protection) of annex 5.17.5, under point 3.2 (design of the structure to be protected: storage container and pipes) and point 3.2.3 (measuring points and connection of measuring wires); it concerns an underground structure that receives cathodic protection.","evidenceIds":["e2","e3","e5","e6"]},{"text":"Cathodic protection is required by articles of the main text, for example for buried metal tanks of flammable liquids (art. 5.6.1.2.4, § 4, 1°, version from 1 January 2025) or dangerous liquids (art. 5.17.4.2.4, § 4, 1°, version from 1 January 2025) when the soil corrosivity is 'corrosief' or 'sterk corrosief', and for underground gas reservoirs placed after 1 January 2009 (art. 5.17.3.1.7, version from 1 June 2015). These articles refer to annex 5.17.5 for the methods to determine soil corrosivity; they do not expressly refer to point 3 of the annex.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Point 3.1 states that the listed standards and codes (NBN Document 207 CR/23, NPR 6912, BS CP 1021, NACE RP0285 and RP0169) or equivalent guidelines are acceptable under VLAREM as code of good practice for the design, installation and maintenance of a cathodic-protection installation, and that the text that follows summarises a number of concrete guidelines and requirements. Whether an installation built to such an equivalent code may depart from point 3.2.3 is not stated (UNKNOWN).","evidenceIds":["e4"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Technical annex passage: the passage index carries the inherited label 'Art. 2.3.7.9.1 § 3', which is not the provision. The text is annex 5.17.5, point 3.2.3, in the archived Codex consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); the annex header shows no version start ('vanaf ' left empty), so its version and start date stay unknown. The same wording is in the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not read.","The legal effect of point 3 of the annex is not settled by the archived text: the articles that require cathodic protection refer to annex 5.17.5 only for the corrosivity methods, and point 3.1 presents the following text as a summary of guidelines and requirements of acceptable codes. Whether point 3.2.3 binds on its own is UNKNOWN. The codes named in point 3.1 are not archived.","LR5 improvement 2026-12-25: annex number and point named; scope stated as cathodic protection of an underground structure, with the main-text articles that require cathodic protection; the equivalent-code statement of point 3.1 added as an open exception."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e9","e8","e10","e1","e2"],"note":"Later than strictly necessary. The Codex Vlaanderen prints annex 5.17.5 of VLAREM II without a start date. The date is the latest start among the quoted parts: the archived versions of arts. 5.6.1.2.4 and 5.17.4.2.4, which require cathodic protection for buried metal tanks. The text of the annex looks older, but since when it applies is not shown. The date does not settle whether point 3.2.3 binds on its own."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04

- inputSha256: `23baff8876a8d011f92f8f80c0c03cd6351ac4f84d8d2b5a00a4d0c9a659c71c`
- dependencyDigests: `{"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9": "f37f66f1bd98728fd77ecc0f0805aab77bd5f31364ee7b223a8ea7a9ef628f32", "lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a": "c976c0705e4c23e39cc9f3d14fa45def5bb197faa5f327c03a7e56ce2cabd9ac", "lk-6dae2550-2efe-4010-974f-b8bb62fc12a2": "e199cc5ca4fba4ed9bbe2f87d21f5ae1b938fafb43ec674ab4ce7757ae7aba2f"}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context), flemish-vlarem-ii-1995/p-715f114a8cfdd6080769c370 (context), flemish-vlarem-ii-1995/p-c6c3d3674378628b99850d9e (cited), flemish-vlarem-ii-1995/p-95627f356b66439df1b67ae2 (context), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (cited), flemish-vlarem-ii-1995/p-0d1f5835c5a2a44116480c61 (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (cited), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (context), flemish-vlarem-ii-1995/p-8a16eb178b88f5a202741afe (context), flemish-vlarem-ii-1995/p-6b334ae5b20e77d351934b0b (cited), flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (cited), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2, 3.2.1 and 3.4 (hydrocarbon separators, version from 1 January 2025; binding through art. 4.2.3bis.5 for every hydrocarbon separator imposed in the environmental permit and, taking the annex into account, through art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, at tank loading areas): without prejudice to art. 4.2.3bis and to points 52 or 53 of annex 5.3.2, a hydrocarbon (KWS) separator is required to prevent the discharge of hydrocarbon-polluted rainwater, with a coalescence filter or equivalent system when it discharges to surface water; it meets the applicable European standards, including on nominal size and inspections, only CE-marked separators are allowed, and a correct calculation of its nominal size and class is available before installation; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6c3d3674378628b99850d9e","versionStart":"2025-01-01","quote":"De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0a268e1fb586c12b5a395f2","versionStart":"2019-10-01","quote":"Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58194de3c671807a6bd4c83c","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd."},{"id":"e19","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Operator of a classified installation or activity whose environmental permit imposes a hydrocarbon separator (art. 4.2.3bis.1 and 4.2.3bis.5), whether or not it serves a tank installation; and operator of a classified store of flammable liquids (art. 5.6.1.1.10) or dangerous liquids (art. 5.17.4.1.16) whose loading-area collection system is set up taking annex 5.17.7 into account. The annex point is worded in the passive and names no addressee.","evidenceIds":["e3","e12","e13","e14","e16"]},"action":{"text":"Uses a CE-marked hydrocarbon separator meeting the applicable European standards, with a coalescence filter or equivalent for discharge to surface water, and has a correct calculation of its nominal size and class available before installation.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Either the hydrocarbon separator is imposed as a condition in the environmental permit for the classified installation or activity (art. 4.2.3bis.1), and art. 4.2.3bis.5 (from 1 January 2025) then requires it to meet annex 5.17.7; or it forms part of the collection system of a tanker standing place or filling zone that the operator of a store of flammable or dangerous liquids sets up taking annex 5.17.7 into account (art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, g).","evidenceIds":["e12","e13","e14","e16"]},{"text":"A hydrocarbon separator is required to prevent the discharge of rainwater polluted with hydrocarbons. Point 3.1 of the annex states that rainwater falling on the liquid-tight floors of loading areas is led through a hydrocarbon separator or another suitable collection system and discharged in a controlled way (stated in lk-6d324318-4de9-4259-832a-4f4ec44387b9); this record does not conclude when another collection system suffices instead of a separator.","evidenceIds":["e3","e18"]},{"text":"When discharging to surface water the separator also has a coalescence filter or equivalent system.","evidenceIds":["e3"]},{"text":"The separator meets the applicable European standards, among others on nominal size and inspections; only separators with CE marking are allowed.","evidenceIds":["e4"]},{"text":"A correct calculation of the nominal size and class of the separator is available before its installation.","evidenceIds":["e5"]}],"exceptions":[{"text":"Without prejudice to art. 4.2.3bis of the decree on the operation and maintenance of a hydrocarbon separator and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]},{"text":"The loading-area route does not apply to stores intended only for heating buildings, to class 3 stores of flammable liquids (art. 5.6.1.1.10, third subparagraph) or to class 3 stores of group 2 dangerous liquids (art. 5.17.4.1.16, third subparagraph): those articles state that the first subparagraph, 6°, does not apply to them. These exclusions concern only that 6°; art. 4.2.3bis contains no such exclusion, so a separator imposed in the permit remains bound through art. 4.2.3bis.5.","evidenceIds":["e15","e17"]},{"text":"In derogation from the first subparagraph, 6°, of art. 5.6.1.1.10 and of art. 5.17.4.1.16, the environmental permit may allow equivalent provisions or measures.","evidenceIds":["e15","e17"]}],"timing":[{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest.","evidenceIds":["e11"]},{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Art. 4.2.3bis.1 to 4.2.3bis.5 were read in the archived Codex text for the LR5 improvement of 2026-12-24 (arts. 4.2.3bis.1-4 are stated in lk-6dae2550-2efe-4010-974f-b8bb62fc12a2); annex 5.3.2 points 52-53 were not read. The further exceptions and transitional rules of art. 5.6.1.1.10 and 5.17.4.1.16 for the loading areas are stated in lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a and lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9.","LR5 improvement 2026-12-23: split from the compound record lk-bb590064-21a2-48c1-a13f-4500e422c68e, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the requirement for and design of the separator (points 3.2 and 3.2.1) with the point 3.4 deadline. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-93f5ff574fb315b42e1c4ec3) found the scope too narrow and, for heating-only and class 3 stores, too broad, the actor, title and conditions now name the two linking routes (art. 4.2.3bis.1 and 4.2.3bis.5 for permit-imposed separators; art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, for tank loading areas), and the exclusions and permit-equivalent derogation of the loading-area route were added with quotations from the archived Codex text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281)): point 3.3 of annex 5.17.7 ('Andere opvangsystemen') says that hydrocarbon separators cannot be used for rainwater polluted with substances other than hydrocarbons, for readily water-soluble hydrocarbons or for hydrocarbons with a density close to that of water, and that alternatives for collection are then provided; that limit on when a separator is the suitable system is stated in lk-6d324318-4de9-4259-832a-4f4ec44387b9, not here.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a): the condition on the separator requirement now names the point 3.1 alternative of another suitable collection system for rainwater on liquid-tight floors, quoted from the archived VLAREM II text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: separator requirement, standards, CE marking and sizing (points 3.2 and 3.2.1)."},{"type":"DEPENDS_ON","target":"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2","evidenceIds":["e2","e12"],"note":"Point 3.2 applies 'met behoud van' art. 4.2.3bis, and art. 4.2.3bis.5 makes the permit-imposed separator of art. 4.2.3bis.1, stated in the target, meet annex 5.17.7."},{"type":"DEPENDS_ON","target":"lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a","evidenceIds":["e14","e15"],"note":"Art. 5.6.1.1.10, first subparagraph, 6°, stated in the target with its exclusions, sets up the loading-area collection system taking annex 5.17.7 into account."},{"type":"DEPENDS_ON","target":"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9","evidenceIds":["e16","e17"],"note":"Art. 5.17.4.1.16, first subparagraph, 6°, stated in the target with its exclusions, sets up the loading-area collection system taking annex 5.17.7 into account."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e12","e11","e19"],"note":"Annex 5.17.7 of VLAREM II is printed in its version from 1 January 2025, and art. 4.2.3bis.5, which makes it binding for separators imposed in the permit, starts on the same day. Art. 72 of the Flemish government decree of 6 September 2024, which added that article, confirms the date. Art. 4.2.3bis.2 already required a coalescence filter for discharge to surface water from 1 October 2019. Point 3.4 of the annex gives hydrocarbon separators until 1 January 2028 at the latest to comply, as the record states."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110

- inputSha256: `207b30b7e4b3d926fed3265985886473fc07f777486a5f7563f366ab34024878`
- dependencyDigests: `{"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2": "e199cc5ca4fba4ed9bbe2f87d21f5ae1b938fafb43ec674ab4ce7757ae7aba2f"}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (cited), flemish-vlarem-ii-1995/p-0d1f5835c5a2a44116480c61 (context), flemish-vlarem-ii-1995/p-715f114a8cfdd6080769c370 (context), flemish-vlarem-ii-1995/p-c6c3d3674378628b99850d9e (cited), flemish-vlarem-ii-1995/p-95627f356b66439df1b67ae2 (context), flemish-vlarem-ii-1995/p-2147d7cf2eaaf65aa637389c (context), flemish-vlarem-ii-1995/p-d1a60f2fc07852e24641927f (cited), flemish-vlarem-ii-1995/p-7101ff7e8ad4340e1dcf302c (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2.3 and 3.4 (inspection of hydrocarbon separators, version from 1 January 2025), binding through art. 4.2.3bis.5 on every hydrocarbon separator imposed in the environmental permit and through the tank articles that refer to the annex: without prejudice to art. 4.2.3bis and to points 52 or 53 of annex 5.3.2, a hydrocarbon separator is inspected under art. 4.2.3bis.4 (the operator inspects it at least every three months and keeps a logbook of the inspections, unless it has an alarm system) and the periodic-control terms of the decree; single-walled separators undergo, at least every six years during the limited inspection, an internal inspection by an expert of their general condition and tightness under a code of good practice, from which double-walled separators with audible leak detection, an automatic shut-off valve and an alarm system are exempt; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0a268e1fb586c12b5a395f2","versionStart":"2019-10-01","quote":"Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6c3d3674378628b99850d9e","versionStart":"2025-01-01","quote":"De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d1a60f2fc07852e24641927f","versionStart":"2019-10-01","quote":"Om de goede werking van de koolwaterstofafscheider op te volgen, inspecteert de exploitant minstens om de drie maanden de koolwaterstofafscheider en houdt hij een logboek van de inspecties bij, tenzij de koolwaterstofafscheider voorzien is van een alarmsysteem."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"4° KWS-afscheiders zijn uitgerust met een alarmsysteem."},{"id":"e16","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Operator of a classified installation or activity with a hydrocarbon separator imposed as a condition in its environmental permit (art. 4.2.3bis.1 with art. 4.2.3bis.5), including a tank installation whose liquid-tight areas drain through a hydrocarbon separator; art. 4.2.3bis.4 names the operator, point 3.2.3 is worded in the passive.","evidenceIds":["e12","e13","e14","e7","e8"]},"action":{"text":"Has the separator inspected under art. 4.2.3bis.4 (own inspection at least every three months with an inspection logbook, unless the separator has an alarm system) and, if single-walled, internally inspected by an expert at least every six years during the limited inspection.","evidenceIds":["e7","e14","e8"]},"conditions":[{"text":"Scope: section 4.2.3bis applies to hydrocarbon separators imposed as a condition in the environmental permit for the classified installation or activity, and art. 4.2.3bis.5 requires such a separator to comply with annex 5.17.7.","evidenceIds":["e12","e13"]},{"text":"Inspection follows art. 4.2.3bis.4 and the periodic-control terms of the decree; art. 4.2.3bis.4 requires the operator, to monitor the proper working of the separator, to inspect it at least every three months and keep a logbook of the inspections.","evidenceIds":["e7","e14"]},{"text":"Single-walled separators get an internal inspection of general condition and tightness by an expert, under a code of good practice, during the limited inspection at least every six years.","evidenceIds":["e8"]}],"exceptions":[{"text":"Double-walled separators with an audible leak detection, an automatic valve and an alarm system are exempt from the internal inspection.","evidenceIds":["e8"]},{"text":"Art. 4.2.3bis.4: the three-monthly operator inspection and its logbook do not apply if the separator has an alarm system; point 3.2.2, 4° of the annex lists an alarm system among the matters taken into account at installation.","evidenceIds":["e14","e15"]},{"text":"Without prejudice to art. 4.2.3bis of the decree on the operation and maintenance of a hydrocarbon separator and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]}],"timing":[{"text":"Operator inspection at least every three months (art. 4.2.3bis.4), unless the separator has an alarm system.","evidenceIds":["e14"]},{"text":"Internal inspection at least every six years for single-walled separators.","evidenceIds":["e8"]},{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest.","evidenceIds":["e11"]},{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Three months.","evidenceIds":["e14"]},{"text":"Six years.","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","Two routes of application: (1) art. 4.2.3bis.5 (version from 1 January 2025, inserted by art. 2 of the decree of 6 September 2024, archived as flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06) requires the hydrocarbon separator to comply with annex 5.17.7, and art. 4.2.3bis.1 makes section 4.2.3bis apply to every hydrocarbon separator imposed as a condition in the environmental permit of a classified installation or activity, whether or not it serves a tank installation; (2) the articles of chapter 5.6, section 5.17.4 and chapter 6.5 that refer to the annex for tank installations. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-4f4973c4c515cbeca71bb1be) lists art. 4.2.3bis.5 as '4.2.3bis.5. (01/01/2025 - ...)'. For the tank route, much of the annex text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Arts. 4.2.3bis.1-4.2.3bis.4 (scope, sizing, cleaning and the three-monthly operator inspection) are stated in lk-6dae2550-2efe-4010-974f-b8bb62fc12a2. Annex 5.3.2 points 52-53 were not re-read. The six-yearly internal inspection sits in 'the limited inspection' (het beperkte onderzoek), whose own interval depends on the tank regime; how that reference works for a permit-imposed separator that does not serve a tank installation is not established. Point 3.2.2 lists among the matters taken into account at installation '4° KWS-afscheiders zijn uitgerust met een alarmsysteem', while art. 4.2.3bis.4 lifts the three-monthly inspection and logbook for a separator with an alarm system; how the annex's reference to art. 4.2.3bis.4 operates for a separator fitted with that alarm is not established.","LR5 improvement 2026-12-23: split from the compound record lk-bb590064-21a2-48c1-a13f-4500e422c68e, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the inspection of the separator, the six-yearly internal inspection and the double-walled exemption (point 3.2.3) with the point 3.4 deadline. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-51c60ace0db1c50711a9c272) found the actor limited to tank installations, the record now cites art. 4.2.3bis.1 and art. 4.2.3bis.5 as the scope basis (every separator imposed in the environmental permit), states the content of art. 4.2.3bis.4 to which point 3.2.3 refers, and links lk-6dae2550 instead of saying art. 4.2.3bis was not re-read. Quotations checked against the archived Codex text (lines 30240, 30249, 41315, 43393).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","evidenceIds":["e7","e8"],"note":"Atomic successor: inspection and the double-walled exemption (point 3.2.3)."},{"type":"DEPENDS_ON","target":"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2","evidenceIds":["e7","e14"],"note":"Point 3.2.3 inspection follows art. 4.2.3bis.4, which lk-6dae2550 states with the scope of section 4.2.3bis."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e13","e11","e16"],"note":"Annex 5.17.7 of VLAREM II is printed in its version from 1 January 2025, and art. 4.2.3bis.5, which makes it binding for separators imposed in the permit, starts on the same day. Art. 72 of the Flemish government decree of 6 September 2024, which added that article, confirms the date. The three-monthly inspection by the operator (art. 4.2.3bis.4) has applied since 1 October 2019. Point 3.4 of the annex gives hydrocarbon separators until 1 January 2028 at the latest to comply, as the record states."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec

- inputSha256: `3bb597242c831ca13a9518167644671e0602704960f57b9b6d0e967f3fc106a5`
- dependencyDigests: `{"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2": "e199cc5ca4fba4ed9bbe2f87d21f5ae1b938fafb43ec674ab4ce7757ae7aba2f"}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (cited), flemish-vlarem-ii-1995/p-0d1f5835c5a2a44116480c61 (context), flemish-vlarem-ii-1995/p-715f114a8cfdd6080769c370 (context), flemish-vlarem-ii-1995/p-c6c3d3674378628b99850d9e (cited), flemish-vlarem-ii-1995/p-95627f356b66439df1b67ae2 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2.3 and 3.4 (separator logbook and documents, version from 1 January 2025), binding through art. 4.2.3bis.5 on every hydrocarbon separator imposed in the environmental permit and through the tank articles that refer to the annex: the operator records all maintenance and interim checks of the proper working of the separator's components (coalescence filter, valve and the like); a logbook holds the separator's cleaning dates and the results of the effluent measurements at the sampling point; the results of those checks go into the periodic-inspection reports; the operator keeps the nominal-size calculation and the CE declaration of performance available to the expert who carries out the commissioning inspection; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0a268e1fb586c12b5a395f2","versionStart":"2019-10-01","quote":"Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6c3d3674378628b99850d9e","versionStart":"2025-01-01","quote":"De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e15","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"The operator (exploitant) of a classified installation or activity with a hydrocarbon separator imposed as a condition in its environmental permit (art. 4.2.3bis.1 with art. 4.2.3bis.5), including a tank installation whose liquid-tight areas drain through a hydrocarbon separator.","evidenceIds":["e13","e14","e9","e10"]},"action":{"text":"Records maintenance and interim checks, keeps a logbook of cleaning dates and effluent measurements, and keeps the sizing calculation and CE declaration of performance available for the commissioning expert.","evidenceIds":["e9","e10"]},"conditions":[{"text":"Scope: section 4.2.3bis applies to hydrocarbon separators imposed as a condition in the environmental permit for the classified installation or activity, and art. 4.2.3bis.5 requires such a separator to comply with annex 5.17.7.","evidenceIds":["e13","e14"]},{"text":"The operator records all maintenance and interim checks of the proper working of the components (coalescence filter, valve and the like); a logbook holds the cleaning dates of the separator and the results of the effluent measurements at the sampling point.","evidenceIds":["e9"]},{"text":"The results of those checks are included in the periodic-inspection reports; the text does not say more precisely which checks are meant.","evidenceIds":["e12"]},{"text":"The operator keeps the calculation of the nominal size and the CE declaration of performance available to the expert who carries out the commissioning inspection of the installation.","evidenceIds":["e10"]}],"exceptions":[{"text":"Without prejudice to art. 4.2.3bis of the decree on the operation and maintenance of a hydrocarbon separator and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]}],"timing":[{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest.","evidenceIds":["e11"]},{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","Two routes of application: (1) art. 4.2.3bis.5 (version from 1 January 2025, inserted by art. 2 of the decree of 6 September 2024, archived as flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06) requires the hydrocarbon separator to comply with annex 5.17.7, and art. 4.2.3bis.1 makes section 4.2.3bis apply to every hydrocarbon separator imposed as a condition in the environmental permit of a classified installation or activity, whether or not it serves a tank installation; (2) the articles of chapter 5.6, section 5.17.4 and chapter 6.5 that refer to the annex for tank installations. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-4f4973c4c515cbeca71bb1be) lists art. 4.2.3bis.5 as '4.2.3bis.5. (01/01/2025 - ...)'. For the tank route, much of the annex text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Arts. 4.2.3bis.1-4.2.3bis.4 (scope, sizing, cleaning and the three-monthly operator inspection) are stated in lk-6dae2550-2efe-4010-974f-b8bb62fc12a2. Separately from this record's logbook, art. 4.2.3bis.4 requires the operator to inspect the separator at least every three months and keep a logbook of those inspections, unless the separator has an alarm system (passage p-d1a60f2fc07852e24641927f); that inspection rule is stated in lk-6dae2550 and lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110. Annex 5.3.2 points 52-53 were not re-read.","Practical for construction depots with refuelling or wash areas: a recurring maintenance and logbook task Flie could hold as the company's own record; it must not certify the separator.","LR5 improvement 2026-12-23: split from the compound record lk-bb590064-21a2-48c1-a13f-4500e422c68e, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the operator's records, logbook and documents (point 3.2.3) with the point 3.4 deadline. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-51c60ace0db1c50711a9c272) found the actor limited to tank installations, the record now cites art. 4.2.3bis.1 and art. 4.2.3bis.5 as the scope basis (every separator imposed in the environmental permit), names the separate art. 4.2.3bis.4 inspection logbook and links lk-6dae2550 instead of saying art. 4.2.3bis was not re-read. Quotations checked against the archived Codex text (lines 30240, 30249, 41315).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","evidenceIds":["e9","e10"],"note":"Atomic successor: operator's logbook and documents (point 3.2.3)."},{"type":"DEPENDS_ON","target":"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2","evidenceIds":["e2","e13"],"note":"Applies without prejudice to section 4.2.3bis, whose scope and operation rules lk-6dae2550 states."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e14","e11","e15"],"note":"Annex 5.17.7 of VLAREM II is printed in its version from 1 January 2025, and art. 4.2.3bis.5, which makes it binding for separators imposed in the permit, starts on the same day. Art. 72 of the Flemish government decree of 6 September 2024, which added that article, confirms the date. Point 3.4 of the annex gives hydrocarbon separators until 1 January 2028 at the latest to comply, as the record states."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e

- inputSha256: `9326ab19d10c5bab3b7ef5c621c5a4b077a22ebf370cf427ff2c8b823e89cced`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-00d2dad59d42dfd1eafaa7dc (context), flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (cited), flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-738c0b6bfb58582ed58ae2a8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4382f18c7a06180f368ce9db (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-99437db87c4a215ba9593522 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-c405b5bbe2091de542d5b089 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-dd125486a7d3556d02415b21 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-82eff6ac6394d0cc9800c120 (context), flemish-vlarem-ii-1995/p-fa5f1909fafb810eaaf34cf6 (context), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (cited), flemish-vlarem-ii-1995/p-6a97b8d51be813ee378a00cc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e","kind":"obligation","title":"VLAREM II art. 2.3.6.4, second subparagraph (section 2.3.6 policy tasks, version from 1 August 2008): when a public sewer is built or rebuilt, in any area, a separate system is built unless the implementation plan provides otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2ca2bb2b687b1228c3b0499","versionStart":"2008-08-01","quote":"Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2ca2bb2b687b1228c3b0499","versionStart":"2008-08-01","quote":"ART. 2.3.6.4. (vanaf 2008-08-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4382f18c7a06180f368ce9db","quote":"Afdeling 2.3.6. Beleidstaken"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4382f18c7a06180f368ce9db","quote":"2.3.6.4. (01/08/2008 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-dd125486a7d3556d02415b21","versionStart":"2026-12-12","quote":"het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;"}],"actor":{"text":"Whoever has a public sewer built or rebuilt. The article sits in section 2.3.6 'Beleidstaken' (policy tasks) and does not name the responsible body; it does not by itself impose a duty on a contractor that carries out the works.","evidenceIds":["e1","e3"]},"action":{"text":"Builds a separate system when a public sewer is built or rebuilt, regardless of the area.","evidenceIds":["e1"]},"conditions":[{"text":"Public sewer installation or renewal.","evidenceIds":["e1"]}],"exceptions":[{"text":"The implementation plan ('uitvoeringsplan', defined in art. 1.1.2 as the plan that regulates the execution and timing of the projects for the municipal and supra-municipal sanitation obligation and their necessary coordination) may provide otherwise.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Art. 2.3.6.4 in the version from 1 August 2008, listed with no end date in the Codex copy of 13 December 2026; the art. 1.1.2 definition is quoted from its version from 12 December 2026.","evidenceIds":["e2","e4","e5"]}],"limitations":["Archived VLAREM II consolidation (flemish-vlarem-ii-1995, SHA-256 1acee144…) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) for the section heading, the version list and the art. 1.1.2 definition; the Official Gazette texts were not read.","Which body decides on and is answerable for building or rebuilding a public sewer follows from other water-policy instruments that were not read here. The article does not address contractors; any relevance for a contractor comes from the project design or contract, which this record does not cover.","LR5 improvement 2026-12-25: the article, its section 2.3.6 'Beleidstaken', the version dates and the art. 1.1.2 definition of the implementation plan were added; the actor no longer suggests that the article binds whoever installs the sewer.","Research proposition only; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e2","e1","e4","e6"],"note":"Latest start needed for the parts the record states: the definition of the implementation plan (art. 1.1.2 of VLAREM II), used for the exception, is archived with the same words in the version from 3 November 2026; the version from 12 December 2026 that the record quotes repeats them. Later than strictly necessary: art. 2.3.6.4, which holds the rule and the exception, stands in its version from 1 August 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06

- inputSha256: `ba718f5fb91819984a5f190fa59b11a499dd80912b88eec84729e96b936c384f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-34606cdbb1116e1d5e493f07 (context), flemish-vlarem-ii-1995/p-bc0c5469cbe9103666b05df8 (cited), flemish-vlarem-ii-1995/p-93f6a434e3a851ccb4f8290c (context), flemish-vlarem-ii-1995/p-4ae0a4f8416ac803c57031a6 (context), flemish-vlarem-ii-1995/p-0b3c68a06d6e9aa2c15e8245 (cited), flemish-vlarem-ii-1995/p-d46b0b6145524409905c326a (cited), flemish-vlarem-ii-1995/p-4b8b63a1ba713ae89208397d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06","kind":"deadline","title":"VLAREM II art. 2.3.7.2.1 (section 2.3.7, assessment and management of bathing water quality, version from 15 May 2008): the Flemish ministers responsible for the environment and water policy and the Flemish minister responsible for health policy jointly designate all bathing waters no later than 31 March of each calendar year, and the designations set the start and duration of the bathing season","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc0c5469cbe9103666b05df8","versionStart":"2008-05-15","quote":"De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc0c5469cbe9103666b05df8","versionStart":"2008-05-15","quote":"ART. 2.3.7.2.1. (vanaf 2008-05-15)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b3c68a06d6e9aa2c15e8245","versionStart":"2019-01-01","quote":"§ 2. Deze afdeling is van toepassing op alle zwemwateren, aangewezen conform de bepalingen van deze afdeling."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d46b0b6145524409905c326a","versionStart":"2019-01-01","quote":"§ 3. Deze afdeling is niet van toepassing op :\n1° zwembaden en gezondheidsbaden;\n2° ingesloten wateren die behandeld worden of gebruikt worden voor therapeutische doeleinden;\n3° kunstmatig gecreëerde, van het oppervlaktewater en het grondwater gescheiden ingesloten wateren."}],"actor":{"text":"Flemish ministers responsible for the environment and water policy and the Flemish minister responsible for health policy, acting jointly.","evidenceIds":["e1"]},"action":{"text":"Jointly designate bathing waters and determine the start and duration of the bathing season.","evidenceIds":["e1"]},"conditions":[{"text":"Within section 2.3.7 of VLAREM II, which applies to all bathing waters designated under that section (art. 2.3.7.1.1, § 2).","evidenceIds":["e3"]}],"exceptions":[{"text":"Section 2.3.7 does not apply to swimming pools and health baths, to enclosed waters that are treated or used for therapeutic purposes, or to artificially created enclosed waters separated from surface water and groundwater (art. 2.3.7.1.1, § 3).","evidenceIds":["e4"]}],"timing":[{"text":"No later than 31 March of each calendar year; article version from 15 May 2008.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 2.3.7.2.1 in its version from 15 May 2008 and art. 2.3.7.1.1 in its version from 1 January 2019, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists them as (15/05/2008 - ...) and (01/01/2019 - ...) with the same wording. The authentic Belgian Official Gazette text was not checked.","Related rules not stated here: art. 2.3.7.2.2 (version from 1 June 2023) requires a draft list of bathing waters to be announced for public consultation at least three months before the designation decision, with a thirty-day period for proposals, comments or complaints; art. 2.3.7.2.3 requires the designation decision to be published in the Belgian Official Gazette and made known locally (lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a).","A duty of the Flemish ministers; it imposes nothing on a construction company.","LR5 improvement 2026-12-25: the title names art. 2.3.7.2.1 and section 2.3.7; the scope of the section (art. 2.3.7.1.1, §§ 2 and 3) is stated as a condition and an exception, and the consultation and publication rules of arts. 2.3.7.2.2 and 2.3.7.2.3 are named. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3","e4","e2","e1"],"note":"Latest start among the quoted parts: art. 2.3.7.1.1, §§ 2 and 3, of VLAREM II (scope of section 2.3.7) is archived in its version from 1 January 2019. Art. 2.3.7.2.1, which holds the yearly designation, stands in its version from 15 May 2008, so the duty itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5

- inputSha256: `724bbb8cc72096b0f96b7241edc7fc2ecc08fb6b25653372c0e830a09067186f`
- dependencyDigests: `{"lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328": "96bd402dc394fce06ebff088bf748561c6a0395501d865170ebe01473fcdfd19"}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context), flemish-energy-climate-various-provisions-2025-12-12/p-84df1f2cd73a65b8fa39c6ea (context), flemish-energy-climate-various-provisions-2025-12-12/p-0414579a2de727ab082964a6 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-5a2b0ecf1a126e960ee89c46 (context), flemish-energy-climate-various-provisions-2025-12-12/p-d6c9fb9c84451909f2ffbd1f (context), flemish-energy-climate-various-provisions-2025-12-12/p-b151dc99fd85a1b9b88c7b0a (cited), flemish-energy-climate-various-provisions-2025-12-12/p-0ef0c185302b71c5bf0b43fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, first subparagraph, 4° (version from 1 January 2026; section 5.16.3, installations of subrubric 16.3): the report of the inspection of an air-conditioning system above 70 kW contains at least the result of the inspection and recommendations for a cost-efficient improvement of the energy performance of the inspected system; the operator sends a duplicate of the report to the owner of the building; the operator and the building owner keep the report available to the supervisor for at least five years","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL."},{"id":"e6","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-0414579a2de727ab082964a6","quote":"1° de zinsnede “12 kW” wordt vervangen door de zinsnede “70 kW”;"},{"id":"e7","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-b151dc99fd85a1b9b88c7b0a","quote":"Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026."}],"actor":{"text":"The operator of the classified installation, and the owner of the building.","evidenceIds":["e3"]},"action":{"text":"The operator sends a duplicate of the inspection report to the building owner; the operator and the building owner each keep the report available to the supervisor for at least five years.","evidenceIds":["e3"]},"conditions":[{"text":"Section 5.16.3 applies to the installations of subrubric 16.3 of the classification list (art. 5.16.3.1).","evidenceIds":["e4"]},{"text":"Concerns the report of the inspection of an air-conditioning system of more than 70 kW under the same point 4° (stated in lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328).","evidenceIds":["e5"]},{"text":"The report contains at least the result of the inspection and recommendations for a cost-efficient improvement of the energy performance of the inspected system.","evidenceIds":["e2"]}],"timing":[{"text":"The report is kept available for at least five years. Version from 1 January 2026.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"At least five years.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.3.3 only as '01/01/2026 - ...' (art. 5.16.3.1 as '... - ...') in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09): this record states the report rules, which bind a second actor (the building owner); the inspection duty and its exemptions are stated in lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328. The text does not say whether the report rules apply where an exemption of a) to c) removes the inspection.","Whether a given installation is classified under subrubric 16.3 was not assessed. Flie may store the report as the company's own document; it does not decide that an inspection is due or was done.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 5.16.3.3 § 3, 4° report content, duplicate to the owner and five-year availability."},{"type":"DEPENDS_ON","target":"lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328","evidenceIds":["e5"],"note":"The report is the report of the inspection stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3","e5","e6","e7"],"note":"Start of the archived version of VLAREM II art. 5.16.3.3. Art. 3 of the Flemish government decree of 12 December 2025, in force on 1 January 2026, raised the threshold from 12 kW to 70 kW. That amendment does not touch the rules on the report itself, so they applied earlier, also to systems above 12 kW. Art. 5.16.3.1, on the scope, shows no start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000023

- inputSha256: `b851523d7bca70d438d4b63a194da40a144c5211fc856624efa8a4e2e132e625`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "db2c06019a402213330c6bb56c9ea6ce3cd9727fe12a0fd322898ad4895037ab"}`
- passages: flemish-vlarem-ii-1995/p-e6249209530e21e0df7f2737 (context), flemish-vlarem-ii-1995/p-f0fa412639a6518aa9b7725f (cited), flemish-vlarem-ii-1995/p-341271ee897eb3b3c7221689 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (context), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000023","kind":"threshold","title":"VLAREM II art. 5.16.4.3.2 § 2 (filling centres for movable LPG containers): at least 5 m between the filling post and the public road or neighbouring properties, or at least 3 m with a solid gas-tight wall at least 2.5 m high and a path of at least 5 m around it","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f0fa412639a6518aa9b7725f","quote":"§ 2. Tussen de vulpost enerzijds en de openbare weg en de naburige eigendommen anderzijds, dient een afstand,gemeten in horizontale projectie, te bestaan van tenminste 5 m. Deze afstand mag tot 3 m worden beperkt wanneer tussen de vulpost en de openbare weg, respectievelijk de naburige eigendom, een volle, gasdichte en onbrandbare muur van tenminste 2,5 m hoogte is geplaatst, derwijze dat de afstand tussen voornoemde elementen, in horizontale projectie omheen deze muur gemeten, tenminste 5 m bedraagt."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.2. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). § 2 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep a distance of at least 5 m, measured in horizontal projection, between the filling post and the public road and between the filling post and neighbouring properties.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). The distance is therefore also kept from those places.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"The distance may be reduced to 3 m if a solid, gas-tight and non-combustible wall at least 2.5 m high stands between the filling post and the public road, or between the filling post and the neighbouring property, so placed that the distance between them, measured in horizontal projection around the wall, is at least 5 m.","evidenceIds":["e1"]},{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e10"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e11"]}],"quantities":[{"text":"Normal distance: at least 5 m, in horizontal projection (inclusive minimum).","evidenceIds":["e1"]},{"text":"Reduced distance: down to 3 m, in horizontal projection.","evidenceIds":["e1"]},{"text":"Wall: at least 2.5 m high (inclusive minimum).","evidenceIds":["e1"]},{"text":"Path around the wall: at least 5 m, in horizontal projection (inclusive minimum).","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","§ 3 of the article sets a further distance of at least 3 m from places without the ban on open fire: lk-7016b71a-2f4a-42a2-af92-000000000072.","Open point for existing installations: art. 3.2.1.1 (p-c838b76466f43dc529bb350a) disapplies siting rules ('inplantingsregels') where they would prevent the acquired right to operate. The archived text does not settle whether this distance is such a siting rule.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): subsection scope, filling-post definition, extension of §§ 4 and 5 and the horizontal measurement of every distance added; 'or designer' removed because the text names no addressee; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4"],"note":"Later than strictly necessary: start of the archived version of rubric 16.4 of the classification list (annex 1 of VLAREM II), the latest start among the quoted passages. The archived text gives art. 5.16.4.3.2 and the related articles of section 5.16.4 no start date, so the wording appears to be older. That is an inference, not a recorded date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c222253d-cf7f-44b2-bc62-b358df08778e

- inputSha256: `828980ba0d745f90060dadcb7ecb9b618bb2985c6eee36189fae64792dcc5e6b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context), flemish-vlarem-ii-1995/p-f50a3374425bce14aea75a4d (cited), flemish-vlarem-ii-1995/p-21a789b4f2f0ea78fa7f8745 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (cited), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c222253d-cf7f-44b2-bc62-b358df08778e","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 2 (LPG refuelling stations, version from 1 October 2019): only LPG containers on board motor vehicles that serve as fuel tank may be filled; LPG containers of at most 120 litres may nevertheless be filled if they have foot supports, a filling connection with double non-return valve, a gas-phase take-off, a level gauge, a safety valve and a test tap for maximum filling, and are filled not by self-service but only by the operator or an informed appointee after checking the fittings, the test date and stamp 'prescribed in art. 5.16.4.2.1', that the retest term has not expired and that the tank shows no evident leak or other abnormality indicating increased risk; for motor vehicles that stay within the company and are refuelled there with LPG, the environmental permit may impose conditions that derogate from subsection 5.16.4.4, including this paragraph (art. 5.16.4.4.0, 6°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:\n1° boven de toegelaten lading te vullen;\n2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's informed appointee.","evidenceIds":["e3","e5","e7"]},"action":{"text":"Fills only LPG containers on board motor vehicles that serve as their fuel tank, except containers of at most 120 litres that meet the conditions.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]},{"text":"The check of the test date and stamp refers to art. 5.16.4.2.1, whose archived text states no test date or stamp.","evidenceIds":["e5","e10"]}],"exceptions":[{"text":"LPG containers of 120 litres or less may be filled if they have foot supports, a filling connection with double non-return valve, a gas-phase take-off, a level gauge, a safety valve and a test tap for checking maximum filling; they are not filled by self-service, only by the operator or a duly informed appointee, after checking the fittings, that the tanks bear the test date and stamp 'prescribed in art. 5.16.4.2.1', that the retest term has not expired and that the tanks show no evident leak or other abnormality indicating increased risk.","evidenceIds":["e4","e5","e9"]},{"text":"For refuelling motor vehicles that stay within the company and are refuelled there with LPG, the environmental permit may impose conditions that derogate from subsection 5.16.4.4, to which art. 5.16.4.4.7 and this paragraph belong (art. 5.16.4.4.0, opening words and 6°, version from 1 October 2019); where the permit does so, its conditions govern that refuelling. Whether a given permit contains such conditions is not known here.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"quantities":[{"text":"120 litres maximum capacity for the container exception.","evidenceIds":["e4"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","Cross-reference not resolved: § 2, 2° refers to the test date and stamp 'prescribed in art. 5.16.4.2.1', but the archived art. 5.16.4.2.1 (undated version, the only one in both archived consolidations, e10) prohibits filling portable receptacles for gases above the permitted load or when they do not meet their product rules and states no test date, stamp or retest term. Which marks and which retest term are meant is not established here; the reference is quoted as written.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 2 only, with the 1° fittings quoted (e9) and the unresolved cross-reference to art. 5.16.4.2.1 (e10) disclosed.","LR5 improvement 2026-12-25: the permit derogation of art. 5.16.4.4.0, 6° (e11, e12) for in-company motor vehicles refuelled with LPG on site is added as an exception. The archived Codex Vlaanderen consolidation of 13 December 2026 lists art. 5.16.4.4.0 in its table of contents only as '01/10/2019 - ...'. Whether a company's own LPG fuelling point is a subrubric 16.4 installation, and what its permit says, was not checked.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: art. 5.16.4.4.7 § 2 (only on-board fuel tanks, with the 120-litre container exception)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e8","e11"],"note":"Start of the archived versions of arts. 5.16.4.4.7 and 5.16.4.4.0 of VLAREM II (from 1 October 2019). The archive also holds an undated copy of art. 5.16.4.4.7 with the same wording, so § 2 may have applied earlier. The scope article 5.16.4.1.1 is undated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-89cb50ab-75fa-4001-ae1b-076790a38d5b

- inputSha256: `e1d44de8a3412de7feaec673f6ddcca5de6a8eae9e975026d9f69c9666f1aeff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ada0f334b0bfda3e43f2c72b (context), flemish-vlarem-ii-1995/p-1d79e3cfab5097dc64ab6660 (cited), flemish-vlarem-ii-1995/p-39d07117689ee416171611be (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context), flemish-vlarem-ii-1995/p-e791fc1461d7638bbbc49cf2 (context), flemish-vlarem-ii-1995/p-a04747077dacd459c98c6ed1 (cited), flemish-vlarem-ii-1995/p-e2bccd6c7890baa89f5a9dab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89cb50ab-75fa-4001-ae1b-076790a38d5b","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 9 (LPG refuelling stations, version from 1 October 2019): it is prohibited to fill an LPG tank and a diesel or petrol tank of the same refuelling station at the same time","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d79e3cfab5097dc64ab6660","versionStart":"2019-10-01","quote":"Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.0. (vanaf 2019-10-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a04747077dacd459c98c6ed1","versionStart":"2019-10-01","quote":"§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling."}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's appointee.","evidenceIds":["e6","e7"]},"action":{"text":"Does not fill an LPG tank and a diesel or petrol tank of the same refuelling station at the same time.","evidenceIds":["e6"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]}],"exceptions":[{"text":"Art. 5.16.4.4.0, 6° (general conditions of subsection 5.16.4.4, version from 1 October 2019): for refuelling motor vehicles that stay within the company and are refuelled on site with LPG, the environmental permit for the classified installation may impose conditions that deviate from subsection 5.16.4.4, which includes art. 5.16.4.4.7. Art. 5.16.4.4.10 § 2 (same version date, in the article on buried tanks and underground pipes) has a similar clause allowing permit conditions that deviate from 'onderhavige afdeling'. Whether a given permit uses this, and what it then requires, is not known.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","Art. 5.6.2.1.3 § 3 (fuel dispensing installations for motor vehicles, rubric 6.5, version from 1 June 2015) states the same prohibition for those installations; it is not claimed here.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 9 only.","LR5 improvement 2026-12-25: added the permit derogation of art. 5.16.4.4.0, 6° (and the similar clause of art. 5.16.4.4.10 § 2) for company-own LPG refuelling of vehicles that stay within the company. The archived Codex Vlaanderen consolidation of 13 December 2026 lists art. 5.16.4.4.0 and art. 5.16.4.4.10 only as '01/10/2019 - ...' and has the same wording; the reach of 'onderhavige afdeling' in art. 5.16.4.4.10 § 2 (the whole section 5.16.4 or the article's own subject) is not settled here.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e6"],"note":"Atomic successor: art. 5.16.4.4.7 § 9 (no simultaneous filling of LPG and diesel or petrol tanks)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e8","e9","e11"],"note":"Start of the archived versions of arts. 5.16.4.4.7, 5.16.4.4.0 and 5.16.4.4.10 of VLAREM II (from 1 October 2019). The archive also holds an undated copy of art. 5.16.4.4.7 with the same wording, so § 9 may have applied earlier. The scope article 5.16.4.1.1 is undated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a494f399-63e0-4718-a997-d67ca7c49b1c

- inputSha256: `c50d8c10be27d7b10a3847a6200b00e29c21eb2ec8db38f1dc8c1f1942129ff4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-126aea1bd03615119ea944ab (context), flemish-vlarem-ii-1995/p-a494f39963e0c7188997d67c (cited), flemish-vlarem-ii-1995/p-22658fa13535e8b810aba256 (cited), flemish-vlarem-ii-1995/p-c608d367eeaccc16ad48542e (context), flemish-vlarem-ii-1995/p-a0b74376fdcf3c78108c966e (cited), flemish-vlarem-ii-1995/p-6eb424741a9f3027c662b231 (context), flemish-vlarem-ii-1995/p-a46850660d3fb5606a479aa3 (context), flemish-vlarem-ii-1995/p-a141c62ce520c22f5603ea60 (cited), flemish-vlarem-ii-1995/p-c4bb227662c871635a9bdb4b (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-ad806de9b3d556aa9cc9dd4a (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (context), flemish-vlarem-ii-1995/p-b0b831da3c4246752330e22c (cited), flemish-vlarem-ii-1995/p-dc72be728b176b3805d2b9d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a494f399-63e0-4718-a997-d67ca7c49b1c","kind":"obligation","title":"VLAREM II art. 5.2.5.6.3 §§ 3 to 5 (monolandfills for dredging spoil from surface waters of the public hydrographic network, section 5.2.5, rubric 2.3.7, a), version from 1 March 2009): on completing the final finishing of the landfill, the operator submits an aftercare plan for approval, with at least a schedule for the controls and measurements required by the permit and a work plan for the aftercare activities; OVAM approves the groundwater controls and measurements and the supervising authority all other points","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a494f39963e0c7188997d67c","versionStart":"2009-03-01","quote":"§ 3. Bij het beëindigen van de definitieve afwerking van de stortplaats legt de exploitant een nazorgplan ter goedkeuring voor. Het nazorgplan dient minstens de volgende punten te bevatten :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a494f39963e0c7188997d67c","versionStart":"2009-03-01","quote":"1° een tijdschema voor het uitvoeren van de in de vergunning opgelegde controles en metingen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a494f39963e0c7188997d67c","versionStart":"2009-03-01","quote":"2° een werkplan voor het uitvoeren van de nazorgactiviteiten vermeld in § 2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0b74376fdcf3c78108c966e","quote":"Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-4bc47cd66237cba60e49a3bd","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie | | | | | | 1"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22658fa13535e8b810aba256","versionStart":"2009-03-01","quote":"§ 4. Het nazorgplan wordt goedgekeurd door de Openbare Vlaamse Afvalstoffenmaatschappij inzake de controle en de metingen van het grondwater en door de toezichthoudende overheid inzake alle andere punten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b0b831da3c4246752330e22c","versionStart":"2009-03-01","quote":"§ 5. Het goedgekeurde nazorgplan maakt deel uit van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de stortplaats."}],"actor":{"text":"Operator of a monolandfill for dredging or clearance spoil (rubric 2.3.7, a) of the classification list; VLAREM II section 5.2.5, monolandfills for dredging spoil from surface waters of the public hydrographic network).","evidenceIds":["e1","e4","e5","e7"]},"action":{"text":"Submit an aftercare plan for approval that contains at least a schedule for carrying out the controls and measurements required by the permit and a work plan for carrying out the aftercare activities of § 2.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The landfill is an installation of rubric 2.3.7, a) (monolandfills for dredging or clearance spoil, class 1), to which art. 5.2.5.1.1 applies the environmental conditions of section 5.2.5.","evidenceIds":["e4","e5","e7"]},{"text":"The plan is approved by OVAM (Openbare Vlaamse Afvalstoffenmaatschappij) as regards the control and measurement of groundwater and by the supervising authority as regards all other points (§ 4); the approved plan forms part of the supervising authority's official report establishing the final finishing of the landfill (§ 5).","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Unless otherwise provided in the applicable regulations or in the environmental permit for the operation of the classified installation (art. 5.2.5.1.1, first paragraph).","evidenceIds":["e5"]},{"text":"The environmental permit may deviate from the environmental conditions of the section provided the provisions of Directive 1999/31/EC of 26 April 1999 on the landfill of waste are met (art. 5.2.5.1.1, second paragraph).","evidenceIds":["e6"]}],"timing":[{"text":"On completion of the final finishing of the landfill ('bij het beëindigen van de definitieve afwerking').","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995): art. 5.2.5.6.3 in its version from 1 March 2009 and art. 5.2.5.1.1 in its version from 23 February 2017; rubric 2.3.7, a) from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, from 3 November 2026). The Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.5.6.3 as (01/03/2009 - ...) and art. 5.2.5.1.1 as (23/02/2017 - ...). The authentic Official Gazette texts were not read.","Art. 5.2.5.1.1 speaks of the conditions 'vastgesteld door deze subafdeling' in its first paragraph and 'door deze afdeling' in its second; the section heading and the article's placement are read here as applying section 5.2.5 to rubric 2.3.7, a), which the text does not spell out further.","Other landfills: for category 1, 2 and 3 landfills art. 5.2.4.5.4 § 3 (version from 20 September 2013) requires the aftercare plan before ('voor') the end of the final finishing; that rule is not stated here. Directive 1999/31/EC is not archived, so what a permit deviation must respect was not read. The aftercare activities of § 2 and the content of the permit controls are not stated here.","LR5 improvement 2026-12-25: scope limited to monolandfills for dredging spoil (section 5.2.5, rubric 2.3.7, a)), the exception and permit deviation of art. 5.2.5.1.1, the approving authorities of § 4 and the official report of § 5 added.","Research proposition only, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e1","e5","e8"],"note":"Latest start among the quoted parts: rubric 2.3.7, a), of the classification list (annex 1 of VLAREM II), which sets the scope, is archived in its version from 3 November 2026. Later than strictly necessary: art. 5.2.5.6.3, which holds the duty, stands in its version from 1 March 2009 and the scope article 5.2.5.1.1 in that from 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-df5211b6-97bf-4147-a795-cc1bc9e62d13

- inputSha256: `06cba7e64f0a794b44d6914649a7588d4ca0b5ed3382d573cadd854b9258db89`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-48bcf63153999706b79182ab (context), flemish-vlarem-ii-1995/p-df5211b697bf0147f795cc1b (cited), flemish-vlarem-ii-1995/p-d0738024aea3cd3244d4e5b0 (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (context), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (cited), flemish-vlarem-ii-1995/p-303e22ebaae68b0d9f36b0b8 (context), flemish-vlarem-ii-1995/p-e4626697a2ee015858ba56d8 (context), flemish-vlarem-ii-1995/p-5bacef40823507a6c9b93887 (cited), flemish-vlarem-ii-1995/p-ed1410d7f6ed6f3704c159e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df5211b6-97bf-4147-a795-cc1bc9e62d13","kind":"obligation","title":"VLAREM II art. 5.41.1.5 § 2 (chapter 5.41 Textile, installations of rubric 41, version from 1 March 2009): substances to be replaced as far as possible: alkylphenol ethoxylates, mineral oils containing PAHs, sodium hypochlorite for bleaching (except for high whiteness requirements and sensitive fabrics (acrylic)), cadmium-containing pigments and chlorinated carriers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"1° alkylfenolethoxilaten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"2° PAK houdende minerale oliën."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl)."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"4° cadmium houdende pigmenten."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5af6cfb3d03e79ae17c7e034","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5bacef40823507a6c9b93887","quote":"HOOFDSTUK 5.41. TEXTIEL"}],"actor":{"text":"Textile installation of rubric 41 of the classification list (chapter 5.41, art. 5.41.1.1). The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Substitute the enumerated substance groups to the maximum extent.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies only to installations of rubric 41 of the classification list (chapter 5.41 Textile, art. 5.41.1.1).","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Sodium hypochlorite bleaching exception for high whiteness requirements and sensitive acrylic fabrics.","evidenceIds":["e4"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.41.1.5 in its version from 1 March 2009, without end date; the archived copy gives no version date for art. 5.41.1.1 ('vanaf' left blank). The authentic Belgian Official Gazette text, rubric 41 of the classification list and permit conditions were not checked. 'Maximaal te worden vervangen' sets no measurable target or deadline in the text. Paragraphs 1, 3 and 4 of art. 5.41.1.5 are not stated here.","LR5 improvement 2026-12-25: the textile scope of chapter 5.41 (art. 5.41.1.1, rubric 41) was added to the title, actor and a condition with quotations (e7, e8); the sodium hypochlorite exception now cites only the quotation that states it (e4).","Draft research reading, not legal advice and no executable rule. Empty arrays do not establish absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived version of VLAREM II art. 5.41.1.5. The scope article 5.41.1.1 (rubric 41) has no printed start date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14

- inputSha256: `a77263e53346302e2eb266c09f7b3a4dc45df62bc118144cd10beebb96d761af`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-df5211b697bf0147f795cc1b (context), flemish-vlarem-ii-1995/p-d0738024aea3cd3244d4e5b0 (cited), flemish-vlarem-ii-1995/p-1f30ead0ad14996071444017 (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (context), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (cited), flemish-vlarem-ii-1995/p-303e22ebaae68b0d9f36b0b8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3ad3ae279e34634dac9acb3b (context), flemish-vlarem-ii-1995/p-02d6e8b8c0f9bd5b919c4436 (context), flemish-vlarem-ii-1995/p-d2a5e9be407513beec617d45 (cited), flemish-vlarem-ii-1995/p-48bcf63153999706b79182ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14","kind":"prohibition","title":"VLAREM II art. 5.41.1.5 § 3 (chapter 5.41 textile, installations of rubric 41 of the classification list, version from 1 March 2009): substances that may not be used","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"§ 3. Onderstaande stoffen mogen niet gebruikt worden :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"1° kankerverwekkende azo-kleurstoffen en azo-kleurstoffen die onder reductieve omstandigheden kankerverwekkende aromatische amines afsplitsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"2° pentachloorfenol (PCP) houdende kleurstoffen"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"3° Cr VI voor oxidatie van zwavel en kuipkleurstoffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"4° arseen, pentachloorfenol en organotinverbindingen voor rotwerende, motwerende en antimijtbehandelingen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"5° ethyleendiaminetetraazijnzuur (EDTA) en diethyleentriaminepentaazijnzuur (DTPA) voor het ontharden van proceswater."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"6° distearyldimethylammoniumchloride (DSDMAC), di(geharde talk)dimethylammoniumchloride (DHTDMAC) en bis (gehydrogeneerde talkalkyl) dimethylammoniumchloride (DTDMAC)."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5af6cfb3d03e79ae17c7e034","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.41. TEXTIEL"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-1ee20e5ed501a245ef32253b","quote":"5.41.1.5. (01/03/2009 - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2a5e9be407513beec617d45","versionStart":"2009-03-01","quote":"ART. 5.41.1.5. (vanaf 2009-03-01)"}],"actor":{"text":"Operator of an installation of rubric 41 of the classification list, to which chapter 5.41 'Textiel' applies (art. 5.41.1.1).","evidenceIds":["e8","e9"]},"action":{"text":"Does not use: carcinogenic azo dyes and azo dyes that split off carcinogenic aromatic amines under reductive conditions (1°); dyes containing pentachlorophenol (PCP) (2°); DSDMAC, DHTDMAC and DTDMAC (6°); and, for the uses named: Cr VI for oxidation of sulphur and vat dyes ('zwavel en kuipkleurstoffen') (3°), arsenic, pentachlorophenol and organotin compounds for rot-proofing, moth-proofing and anti-mite treatments (4°), and EDTA and DTPA for softening process water (5°).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Points 1°, 2° and 6° name no purpose; points 3°, 4° and 5° ban the substance for the use they name.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Art. 5.41.1.5 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026.","evidenceIds":["e11","e10"]}],"limitations":["Archived VLAREM II consolidation (flemish-vlarem-ii-1995, SHA-256 1acee144…) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) for the chapter heading and the version list; the Official Gazette texts were not read. Art. 5.41.1.1 carries no version date in either copy.","Rubric 41 of the classification list (annex 1) is not archived, so which textile activities and classes it covers is unknown here. This article does not extend the ban to installations outside chapter 5.41, such as timber treatment.","LR5 improvement 2026-12-25: the textile chapter scope (art. 5.41.1.1, rubric 41) and the version dates were added; the action now separates the bans without a stated purpose (1°, 2°, 6°) from those tied to a use (3°, 4°, 5°).","Research proposition only; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e11","e1","e10"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.41.1.5. The scope article 5.41.1.1 carries no version date in the archive, so it gives no other start. An earlier wording of the ban may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1

- inputSha256: `fdef756224fb303004a066b5fe2d2b89b03289a075ab4ff5dbbec5a5e85fa1e9`
- dependencyDigests: `{"lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200": "2c71f394acfe149f293136eb593b4c50f4d139cf8b35f4c9b6d623dbe9dc7fd7"}`
- passages: flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (cited), flemish-vlarem-ii-1995/p-1bf77ef008f2f82df17f6226 (context), flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f571e90fb394a2356df34c23 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6ad620e55d7ca9b37cffb095 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ad4f376a7ea5bdb7973ea7b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1","kind":"reference","title":"VLAREM II art. 6.2.2.1.1 § 2 (section 6.2.2, non-classified discharges, version from 4 October 2014): discharges of domestic wastewater not included in any treatment zone on the zoning plans follow the discharge conditions of section 6.2.2 for the individually to-be-optimised outlying area, unless connection to the central area or the collectively optimised outlying area is possible, in which case the conditions for those areas apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bd925775a03119aa2c496c7f","versionStart":"2014-10-04","quote":"Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bd925775a03119aa2c496c7f","versionStart":"2014-10-04","quote":"In dit geval gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor lozingen gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6ad620e55d7ca9b37cffb095","versionStart":"2014-10-04","quote":"ART. 6.2.2.1.1. (vanaf 2014-10-04)"}],"actor":{"text":"Anyone discharging domestic wastewater within section 6.2.2 at a point not included in any of the treatment zones shown on the zoning plans. The paragraph names no addressee.","evidenceIds":["e1","e4"]},"action":{"text":"Meets the discharge conditions that section 6.2.2 sets for discharges in the individually to-be-optimised outlying area; where connection to the central area or the collectively optimised outlying area is possible, meets the conditions that the section sets for discharges in those areas instead.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The discharge is one of domestic wastewater not included in one of the treatment zones shown on the zoning plans.","evidenceIds":["e1"]},{"text":"Section 6.2.2 applies only to discharges in municipalities whose municipal zoning plan has been definitively adopted (art. 6.2.2.1.1 § 1; scope stated in lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200).","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Where connection to the central area or the collectively optimised outlying area is possible, the conditions of section 6.2.2 for discharges in the central area or the collectively optimised outlying area apply instead.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Art. 6.2.2.1.1 stands in its version from 4 October 2014, which the Codex copy of the versions in force on 13 December 2026 still prints; no later version was found in the archive.","evidenceIds":["e1","e5"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), art. 6.2.2.1.1 § 2 in its version from 4 October 2014; the Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) prints the article in that version with the same wording. The authentic Official Gazette text was not read.","The discharge conditions for each kind of area are in the later subsections of section 6.2.2 and are not stated here. The article does not say who establishes whether connection is 'possible' or by what test; that stays UNKNOWN. The zoning plans themselves were not consulted; Flie must not infer which zone a discharge point lies in.","Split from lk-a0aeede0-3e44-43cd-99b8-f90a41631124: this record states only § 2 of art. 6.2.2.1.1.","Research proposition only, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a0aeede0-3e44-43cd-99b8-f90a41631124","evidenceIds":["e1"],"note":"Atomic successor: art. 6.2.2.1.1 § 2 (domestic wastewater outside the treatment zones)."},{"type":"DEPENDS_ON","target":"lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200","evidenceIds":["e3","e4"],"note":"The rule applies within the scope of section 6.2.2 stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e5","e1","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 6.2.2.1.1, which holds both § 2 and the scope of § 1. An earlier wording may have applied before. In a given municipality the rule needs a definitively adopted zoning plan, which can be later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c13acc08-3737-4e12-88ab-5babd6f4b188

- inputSha256: `0b35be7099c03b9160fe46dde7b8b56b77a1f1a9766f496d4efb129bfc5504ec`
- dependencyDigests: `{"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b": "54d1bdf10703a9626803fcbdda66a12286f371e31bb80510330a3b2938b7b230"}`
- passages: flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (cited), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (cited), flemish-vlarel-2010/p-62eea6bc0b13542b0a4da616 (context), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0927fee846853838b956c29c (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c53f779b0b9e2a8d918c1732 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-32b420f7b5b707b8080665b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c13acc08-3737-4e12-88ab-5babd6f4b188","kind":"obligation","title":"VLAREM II art. 6.9.1.1, first paragraph, second sentence (chapter 6.9, non-classified groundwater extractions and borings, version from 6 October 2024): from 1 January 2015 carrying out a boring, constructing or changing the well construction of a groundwater extraction or the construction in a borehole, and taking a groundwater extraction or boring out of service may only be done by a drilling company recognised under VLAREL for the discipline of its art. 6, 7°, a), unless the activity is excluded from that discipline's scope (VLAREL excludes borings under the Soil Decree and its implementing decrees, foundation borings, drainages, hand borings and horizontal borings in so far as these are not subject to a permit)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-ae87c213ab2f86a7df251f40","versionStart":"2027-01-01","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-c53f779b0b9e2a8d918c1732","versionStart":"2024-10-06","quote":"1° de zinsnede “, met uitzondering van grondwaterwinningen voor handpompen,” wordt telkens opgeheven;"},{"id":"e8","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-c53f779b0b9e2a8d918c1732","versionStart":"2024-10-06","quote":"2° de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning en het uitvoeren en buiten dienst stellen van een boring” wordt vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring”;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen."}],"actor":{"text":"Whoever has a boring carried out, a well or borehole construction built or changed, or a groundwater extraction or boring taken out of service, for a non-classified groundwater extraction or boring (chapter 6.9); the work itself may only be done by a drilling company recognised under VLAREL. The sentence does not name who must ensure this.","evidenceIds":["e2","e3"]},"action":{"text":"Has these works carried out only by a drilling company recognised under VLAREL for the relevant discipline of VLAREL art. 6, 7°, a).","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 6.9 of VLAREM II, which covers non-classified discharges into groundwater, groundwater extraction and borings (art. 6.9.0.1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Does not apply to an activity excluded from the scope of a drilling company under VLAREL art. 6, 7°, a). In the archived VLAREL (art. 6, first paragraph, 7°, a), version from 11 December 2026 to 31 December 2026; the versions from 1 January 2026 to 10 December 2026 and from 1 January 2027 have the same wording) these are borings carried out under the Soil Decree (Bodemdecreet) and its implementing decrees, foundation borings, drainages, hand borings and horizontal borings in so far as these are not subject to a permit ('voor zover die niet vergunningsplichtig zijn').","evidenceIds":["e2","e4","e5","e6"]}],"timing":[{"text":"From 1 January 2015; article version from 6 October 2024.","evidenceIds":["e1","e2"]},{"text":"Before 6 October 2024 the sentence excluded groundwater extractions for hand pumps ('met uitzondering van grondwaterwinningen voor handpompen') and described the works as constructing, changing, rebuilding and taking out of service a groundwater extraction and carrying out and taking out of service a boring; art. 48, 1° and 2°, of the decree of the Flemish Government of 21 June 2024 removed that exclusion and replaced that wording from 6 October 2024. For groundwater extractions for hand pumps the requirement therefore applies only from 6 October 2024. The third paragraph of art. 6.9.1.1 (application from 1 July 2025 for hand pumps) concerns the second paragraph (prior notice to the supervisor), not this sentence.","evidenceIds":["e7","e8","e9"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.9.1.1 in its version from 6 October 2024 and art. 6.9.0.1 in its version from 5 March 2010, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions with the same wording of art. 6.9.1.1. The authentic Belgian Official Gazette text was not checked.","VLAREL art. 6, 7°, a) was read in the archived Codex Vlaanderen consolidation (flemish-vlarel-2010, SHA-256 a93b4ad3…) in its versions from 1 January 2026 to 10 December 2026, from 11 December 2026 to 31 December 2026 and from 1 January 2027; earlier VLAREL versions are not archived, so which activities were excluded before 1 January 2026 stays unknown. Whether 'voor zover die niet vergunningsplichtig zijn' qualifies only horizontal borings or every listed category is not stated, and the archived VLAREL text uses the terms foundation boring, drainage and hand boring only in this provision, without defining them. The disciplines themselves are recorded in lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b. The code of good practice of the same paragraph is in lk-1eae5233-c357-4937-8091-eec7f4db8996 and the prior notice of the supervisor in lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8.","LR5 improvement 2026-12-25: split from the compound record lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; this record states the second sentence of art. 6.9.1.1, first paragraph (recognised drilling company from 1 January 2015, with its exclusion). Quotations re-checked against the archived text.","LR5 improvement 2026-12-25: stated the VLAREL art. 6, 7°, a) exclusions in the exception (with DEPENDS_ON lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b) and added the wording before 6 October 2024 (hand-pump exclusion removed by art. 48 of the decree of 21 June 2024) to the timing. Quotations re-checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f","evidenceIds":["e2"],"note":"Atomic successor: art. 6.9.1.1, first paragraph, second sentence (recognised drilling company)."},{"type":"DEPENDS_ON","target":"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b","evidenceIds":["e2","e4"],"note":"The exception refers to the scope of the drilling-company disciplines of VLAREL art. 6, 7°, a), recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e6","e1","e2"],"note":"Latest start among the parts the record states: the exclusions of VLAREL art. 6, 7°, a), are archived from 1 January 2026, with the same wording from 11 December 2026 and from 1 January 2027. The requirement itself is older: art. 6.9.1.1 of VLAREM II names 1 January 2015 and stands in its present wording since 6 October 2024 (art. 48 of the decree of 21 June 2024). Which activities VLAREL excluded before 1 January 2026 is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ddee66b7-4a51-492c-a506-62c2b523b05f

- inputSha256: `313749591d141fab339b19fe58ab126d3663b3cf6de2bb1c863fdeb4ca305623`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-186a4a6b2618825fd93c0fc6 (cited), flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (cited), flemish-vlarem-ii-1995/p-40254d6378318b79cb429433 (context), flemish-vlarem-ii-1995/p-bb7d19af952fe53e9c986cc0 (cited), flemish-vlarem-ii-1995/p-b57d1eac1efe1065468121a3 (cited), flemish-vlarem-ii-1995/p-4cd7f8a87622a826c1a4ac89 (cited), flemish-vlarem-ii-1995/p-a56bdcf2e9b4cfdf5fe07d82 (cited), flemish-vlarem-ii-1995/p-e54b1929670da5b80b7ea8d7 (context), flemish-vlarem-ii-1995/p-8993d9f3bf3c2c1964d12c1c (context), flemish-vlarem-ii-1995/p-c97a5ee1dde2bda1758a9a6d (context), flemish-vlarem-ii-1995/p-44902fa42b579fdec8c3c1c5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ddee66b7-4a51-492c-a506-62c2b523b05f","kind":"deadline","title":"VLAREM II arts. 5.16.1.8 § 2 and 5.17.3.1.8 §§ 1-2: the examinations by an environmental expert in the discipline of containers for gases or dangerous substances are repeated at least every five years from the commissioning examination and after each major change or repair (six years for vacuum-insulated gas storage tanks; a shorter term in the previous certificate prevails); for LPG tanks of at most 13,000 litres the periodic examination may be limited to an external examination, and above 13,000 litres the internal examination interval becomes twenty years while the external one stays five","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58d00983b70148a53179f1fe","versionStart":"2017-02-23","quote":"§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58d00983b70148a53179f1fe","versionStart":"2017-02-23","quote":"Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:\nHet periodiek onderzoek mag zich beperken tot een uitwendig onderzoek."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"Wat het inwendig onderzoek betreft, wordt de i maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a56bdcf2e9b4cfdf5fe07d82","versionStart":"2017-02-23","quote":"§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald conform paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a56bdcf2e9b4cfdf5fe07d82","versionStart":"2017-02-23","quote":"Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44902fa42b579fdec8c3c1c5","versionStart":"2017-02-23","quote":"2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:\nHet periodiek onderzoek mag zich beperken tot een uitwendig onderzoek."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44902fa42b579fdec8c3c1c5","versionStart":"2017-02-23","quote":"Wat het inwendig onderzoek betreft, wordt de maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-186a4a6b2618825fd93c0fc6","versionStart":"2017-02-23","quote":"Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4cd7f8a87622a826c1a4ac89","versionStart":"2017-02-23","quote":"Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;"}],"actor":{"text":"Operator of a gas installation (chapter 5.16) or a store of dangerous gases (section 5.17.3), such as a fixed LPG or propane tank, for which the decree prescribes expert examinations.","evidenceIds":["e5","e6"]},"action":{"text":"Have the periodic examinations carried out by an environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The five-year rule applies unless another term is set under § 1 of the article or in the following sections.","evidenceIds":["e1","e5"]},{"text":"A shorter maximum term set in the previous certificate must be respected.","evidenceIds":["e2"]},{"text":"Boundary of the six-year term: under § 1, 5° of both articles the maximum interval of six years is replaced by three years for checking the safety valves of vacuum-insulated gas storage tanks, so the six-year term does not cover that check. The same sentence of § 1, 5° also requires the safety valves of other gas storage tanks to be readjusted at least every ten years; that separate duty is not claimed here (for art. 5.17.3.1.8 it is stated in lk-eebadd1d-c24b-4c03-ab25-849e8debb100).","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"LPG tanks of at most 13,000 litres: the periodic examination may be limited to an external examination.","evidenceIds":["e3","e8"]},{"text":"LPG tanks over 13,000 litres: internal examination at most every twenty years, external examination every five years.","evidenceIds":["e4","e9"]}],"timing":[{"text":"At least every five years, counted from the commissioning examination, and after each major change or major repair; six years for vacuum-insulated gas storage tanks.","evidenceIds":["e1","e5","e7"]}],"quantities":[{"text":"13,000 litres capacity separates the LPG regimes.","evidenceIds":["e3","e4","e8","e9"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists arts. 5.16.1.8 and 5.17.3.1.8 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.16.1.8 and 5.17.3.1.8 in its table of contents only with the version '23/02/2017 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The two articles carry the same rule for chapter 5.16 (gases) and section 5.17.3 (stores of dangerous gases). Compared in the archived text: § 1, b) is the same in both for LPG tanks and vacuum-insulated tanks. They differ for compressed-air vessels, which always need an internal examination: art. 5.16.1.8 sets the threshold at PS x V above 3,000 bar.litre (PS more than 4 bar gauge) or PS above 3,000 bar, art. 5.17.3.1.8 at a content above 300 litres. Other gas tanks need an internal examination as well, unless an expert's risk analysis shows no internal corrosion can occur. These points are not claimed here. Rubric 17.1.2.2 (annex 1, version from 3 November 2026) classifies every store of dangerous gases in fixed reservoirs: class 3 up to 3,000 litres water capacity, class 2 up to 10,000 litres, class 1 above.","§ 1 also allows the expert to change internal-examination intervals (up to ten years, or twenty in the permit) and to accept alternative methods; those options are not claimed here. The federal royal decree of 21 October 1968 on LPG stores is saved (source propane-butane-stores-royal-decree-1968) but was not compared for this proposition.","LR5 improvement 2026-12-24: the vacuum-insulated six-year term and the LPG rules are also quoted from art. 5.16.1.8 (e7 to e9), where the wording is the same.","LR5 improvement 2026-12-25: the safety-valve rules of § 1, 5° (e10, e11) are no longer stated as an exception or in the timing and title. The three-year check of the safety valves of vacuum-insulated tanks is kept only as a condition bounding the six-year term; the ten-year readjustment of the safety valves of other gas storage tanks is a separate duty and is not claimed here. For art. 5.17.3.1.8 both are stated in lk-eebadd1d-c24b-4c03-ab25-849e8debb100; for art. 5.16.1.8 § 1, 5° no separate record was found.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e7","e8","e9"],"note":"Start of the archived versions of VLAREM II arts. 5.16.1.8 and 5.17.3.1.8. An earlier wording applied before. The transitional rules for installations permitted or reported on 1 January 2009 (arts. 5.16.1.9, § 5 and 5.17.3.1.9, § 5) set 1 January 2011 as the last day for a first examination, so that period had passed; certificates running on 1 January 2009 stayed valid until the date stated in them."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e27b644b-d2d5-48c6-ab60-229cafd9633e

- inputSha256: `eb3a480c23f5ae6b8b1f17378931e6e010e96612877bbb489d503338e86b1d9d`
- dependencyDigests: `{"lk-aca556d1-07ca-47a9-8593-559e4cec323b": "4d0b9a165ca99b17d6afb96070bcbb0f627a3deb9ec19a2a4fe805be8cd7c854", "lk-f27039f0-5b21-4326-aae1-00713850c28e": "17fc12dff673d9b6b67339d8f3859f18ff59f0ce17620f7ffdb16b69e41914a5"}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (context), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (context), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e27b644b-d2d5-48c6-ab60-229cafd9633e","kind":"exception","title":"VLAREM II arts. 5.6.1.2.8 § 3, first subparagraph, and 5.17.4.2.8 § 3, first subparagraph (underground tanks, versions from 1 January 2025): for tanks outside water-catchment areas and protection zones, the inspection periods of §§ 1 and 2 may be departed from when a control method is used that allows the tank's quality state and remaining minimum service life to be estimated; the method and the criteria for setting the maximum term for re-inspection are recognised by the Environment department competent for the environmental permit, and it must also be shown that the method serves as a basis for preventing the environmental damage that can arise from the first inspection with it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e5","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Applies to classified underground tanks for flammable or dangerous liquids located outside water-catchment areas and protection zones; the paragraph names no actor. It qualifies the periodic inspections of §§ 1 and 2, which the operator must have carried out.","evidenceIds":["e2","e4"]},"action":{"text":"The inspection periods of §§ 1 and 2 may be departed from when a control method is used that allows the tank's quality state and remaining minimum service life to be estimated.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The tank lies outside water-catchment areas and protection zones.","evidenceIds":["e2","e4"]},{"text":"The control method and the associated criteria for determining the maximum term for re-inspection are recognised by the Environment department competent for the environmental permit.","evidenceIds":["e2","e4"]},{"text":"In addition it is shown that the control method serves as a basis for preventing the environmental damage that can arise from the first inspection with this system.","evidenceIds":["e2","e4"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e3"]}],"limitations":["Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.6.1.2.8 and 5.17.4.2.8 in the version from 1 January 2025 with an open end date and no later or future version (table of contents, p-6cf065d4707699eace3f6f04 and p-39b4abca03006c1a136b1289), and its text of both articles is identical to the archived copy quoted here (SHA-256 1acee144…). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The periodic inspections and their periods are stated in lk-f27039f0-5b21-4326-aae1-00713850c28e (§ 1, limited inspection) and lk-aca556d1-07ca-47a9-8593-559e4cec323b (§ 2, general inspection); this record is linked to both as an exception. Which control methods have been recognised, and the maximum re-inspection terms set under them, are not in the archived texts and stay unknown.","LR5 improvement 2026-12-23: split from lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, which joined this deviation from the inspection periods with the separate rule on the date of definitive decommissioning; this record states the deviation only. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: the EXCEPTION_TO link to lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be, now a split record, is replaced by EXCEPTION_TO links to its two successors, which state the periods of § 1 and § 2 that § 3, first subparagraph, allows to be departed from.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-99725d9a-a75f-4ef8-b593-52e9f5f94850","evidenceIds":["e2","e4"],"note":"Atomic successor: § 3, first subparagraph (deviation from the inspection periods)."},{"type":"EXCEPTION_TO","target":"lk-f27039f0-5b21-4326-aae1-00713850c28e","evidenceIds":["e2","e4"],"note":"§ 3, first subparagraph, allows a departure from the period of the limited inspection of § 1 ('van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden')."},{"type":"EXCEPTION_TO","target":"lk-aca556d1-07ca-47a9-8593-559e4cec323b","evidenceIds":["e2","e4"],"note":"§ 3, first subparagraph, allows a departure from the period of the general inspection of § 2 ('van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden')."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen versions of VLAREM II arts. 5.6.1.2.8 and 5.17.4.2.8. Arts. 12 and 37 of the Flemish Government decree of 6 September 2024 changed both articles, and art. 72 of that decree sets 1 January 2025 as the start. An earlier wording of the deviation may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (cited by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
3.2.2. Elektrische isolatie
Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies.
(NOTA: aansluitende ondergrondse leidingen zijn vaak de eerste bron van lekken tengevolge van corrosie; het verdient dan ook aanbeveling deze leidingen -waar mogelijk- in de KB installatie op te nemen.)
De elektrische scheiding kan worden verkregen door het inbouwen van isolatiestukken zoals koppelingen, afstandhouders, enz.
Deze isolatiestukken kunnen onder andere worden toegepast :
- bij aansluitingen op transportleidingen zowel in toevoer- als in distributieleidingen, evenals op de overgang naar bovengrondse apparatuur;
- bij de verbinding van twee verschillende metalen, waarbij galvanische corrosie zou kunnen ontstaan;
- op daartoe noodzakelijke plaatsen in zwerfstroomgebieden;
- bij metalen mantelbuisconstructies, doorvoeringen in gewapend beton of in andere geleidende constructies (afstandhouders).
Anderzijds moet men er zich van verzekeren dat er een elektrische continuïteit bestaat van de verschillende delen van de te beschermen ondergrondse constructie.
Op plaatsen waar een ontvlambaar gasmengsel kan voorkomen, moeten tevens maatregelen worden genomen die vonkvorming uitsluiten. Het volledige KB systeem dient bovendien te voldoen aan alle wettelijke bepalingen terzake m.b.t. elektrische installaties (AREI).
Het verdient verder aanbeveling de te beschermen tank op voldoen de afstand van andere geleidende objecten te plaatsen. De aanbevolen minimumafstanden zijn:
- tussen twee ondergrondse houders: 0,5 m
- tot ondergrondse hoogspanningsleidingen of mastfunderingen van bovengrondse hoogspanningsleidingen: 5 m
- tot bovengrondse hoogspanningsleidingen, gerekend vanaf de verticale projectie tot leidingen:
25 m.
3.2.3. Meetpunten en aansluiting meetdraden
Meetpunten voor potentiaal-, spannings-, stroom- en/of isolatiemetingen moeten op een voldoend aantal plaatsen zijn aangebracht teneinde de werking van de kathodische bescherming te kunnen beoordelen.
Alle (elektrische) aansluitingen moeten zorgvuldig en vakkundig worden uitgevoerd, zodat een goede hechting en een goede elektrische geleiding ook in de toekomst zijn verzekerd. Voor een blijvend goede verbinding kunnen meetdraden bij voorkeur worden aangesloten m.b.v. thermietlassen. Mechanische verbindingen mogen eveneens worden toegepast mits een blijvend elektrisch contact is verzekerd.
Het einde van de meetdraad moet zodanig (in een aansluitkast) zijn gemonteerd dat potentiaalmetingen makkelijk uitvoerbaar zijn. Meetaansluitingen moeten bij voorkeur tot boven het maaiveld reiken en eindigen in een beschermde ruimte, meestal een aansluitpot of een holle paal. De meetdraden moeten bovendien lang en sterk genoeg zijn om breuk te vermijden. Een doorsnede van 10 mm2 is gebruikelijk.
```

### flemish-vlarem-ii-1995 p-32476da2d24a6789c56f3572 (cited by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
Alle verbindingen met geïsoleerde meetdraden en alle blanke delen van de meetdraden moeten worden bekleed met elektrisch isolerend materiaal. Bij beklede constructies moet bij na-isolatie het gebruikte elektrisch isolatiemateriaal zowel hechten op de isolatie van de constructie als op de draadisolatie.
3 .3. ONTWERP EN UITVOERING VAN HET KATHODISCH BESCHERMINGSSYSTEEM
3.3.1. Algemeen
Algemeen kunnen twee courante soorten kathodische beschermingssystemen worden onderscheiden:
- kathodische bescherming door galvanische anoden (zie 3.3.2);
- kathodische bescherming met een uitwendige stroombron (zie 3.3.3).
De keuze tussen beide typen wordt onder andere bepaald door ecomische overwegingen, onderhoud, aanwezigheid van zwerfstromen, benodigde beschermstroom, aanwezigheid van meer dan één te beschermen ondergrondse constructie, geometrie van de situatie, etc. Algemeen is kathodische bescherming met behulp van galvanische anoden normaliter slechts aangewezen: bij gronden met een resistiviteit lager dan 3.000 ohm.cm (soms 5.000 ohm.cm) ; indien slechts relatief kleine beschermingsstromen moeten geleverd worden; en bij afwezigheid van zwerf stromen. In andere gevallen is een kathodische bescherming met opgedrukte stroom (uitwendige stroombron) veelal aangewezen.
Naast bovenstaande KB technieken is het in bijzondere gevallen soms mogelijk een afdoende kathodische bescherming te bekomen door een derde techniek, nl. het zgn. draineren van zwerfstromen.
Het ontwerp en de dimensionering van gelijk welk kost-effectief en degelijk functionerend KB systeem is een vrij specialistische aangelegenheid die de gepaste ervaring en opleiding vereist. Het ontwerp van het KB systeem zal o.m. gebaseerd zijn op volgende gegevens:
- bodemcorrosiviteit (o.m. resistiviteit, pH, anaëroob milieu);
- aard en toestand van de uitwendige tankbekleding;
- eventuele zwerfstroominvloed;
- beschermstrocm nodig voor het bereiken van de gestelde potentiaalwaarden.
De benodigde beschermingsstroom variëert eveneens als functie van diverse van de hierboven genoemde parameters, o.m. de aard en toestand van de uitwendige tankbekleding. Enkele bruikbare richtwaarden voor typische beschermingsstroom-dichtheden bij diverse types bekleding zijn:
- Asfaltbitumen (nieuw) : 10 à 100 microampere/m2 (< 1 mA/m2)
- Polyethyleen: 1 à 10 microampere/ m2 (< 0,1 mA/m2)
- Butylrubber: 50 à 100 microampere /m2
- Epoxyharsen: variabel, doch meestal hoger dan de bovenstaande waarden.
Voornoemde waarden zijn benaderend en sterk afhankelijk van allerlei andere factoren, met name o.m. van de eventuele aanwezigheid van beschadigingen ontstaan bij het leggen, de bodemsoort, enz. Voor een beschadigde bekleding bedraagt de dichtheid van de nodige beschermingsstroom vaak meer dan 10 mA/m2 (voor onbeklede metalen is dit vaak in de buurt van 30 à 50 mA/m2).
3.3.2. Galvanische anoden
```

### flemish-vlarem-ii-1995 p-b757187bc15609654ca50251 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04; excerpt; retrieve the complete passage with source.passages)

```text
Een galvanische anode (ook "opofferende anode" genoemd) bestaat uit een sterk onedel metaal, dat bij koppeling met de te beschermen structuur preferentieel door de corrosiereactie wordt aangetast. Door dergelijke koppeling met een onedel of elektronegatief materiaal, wordt de potentiaal van de te beschermen structuur verlaagd, waardoor zijn corrosie vertraagt. Bij voldoend lage potentiaal (zie 3.4.1) is vrijwel algehele corrosiebescherming mogelijk. Bij deze configuratie creëert men dus een galvanische cel, waarbij het onedele metaal fungeert als anode en de te beschermen structuur als kathode (vandaar de naam "kathodische bescherming") - zie Figuur 2.
Figuur 2: Schematische voorstelling van een kathodische beschermingsinstallatie m.b.v. galvanische anode. (niet opgenomen)
Als galvanische anoden voor de bescherming van ondergrondse structuren kunnen magnesium- of zink-legeringen worden gebruikt.
De stroomafgifte door een galvanische anode wordt bepaald door de potentiaal t.o.v. de te beschermen constructie en de weerstand in de stroomkring (cfr. o.m. toestand van de bekleding en resistiviteit van de bodem). De levensduur van een anode bij een bepaalde stroomafgifte hangt af van het anodemateriaal en de anodemassa. Een typische levensduur voor een magnesiumanode van 10 kg is 15 jaar. De stroomafgifte van een dergelijke anode kan 15 à 200 mA bedragen, afhankelijk van de resistiviteit van de bodem. Het theoretische verbruik bedraagt voor magnesium 8 kg/A.jaar en voor zink 11,3 kg/A.jaar.
De stroomafgifte van galvanische anoden kan in de meeste grondsoorten worden verhoogd door een speciaal materiaal rond de anode te storten ("backfill"). Vaak worden galvanische anodes volledig geassembleerd verkocht, inclusief de vereiste aansluitingskabel en omringd met een geschikt backfill materiaal, aangebracht in een textiel zak rond de galvanische anode.
Galvanische anoden die met backfill en al worden geplaatst, worden ingebed met oorspronkelijke grond, die goed wordt aangestampt, zodat de overgangsweerstand laag blijft.
Indien de anode en het backfill materiaal afzonderlijk worden geleverd, moet de anode goed in dit materiaal worden gecentreerd en opgesloten. Tijdens het aanvullen dient er nauwkeurig op te worden gelet dat de draden van de anoden en de verbindingen met de constructie niet worden beschadigd.
3.3.3. Opgedrukte stroom
Bij opgedrukte-stroom technieken wordt de potentiaal van de te beschermen ondergrondse structuur artificieel verlaagd door een koppeling van de structuur met de negatieve (-) pool van een uitwendige gelijkstroombron. De positieve (+) pool van de gelijkstroombron wordt gekoppeld aan een (inerte) hulpelektrode. Men creëert hierbij een elektrolytische cel, waarbij de te beschermen structuur fungeert als kathode en de hulpelektrode als anode; zie Figuur 3. Bij voldoend lage potentiaal (zie 3.4.1) is vrijwel algehele corrosiebescherming mogelijk.
Figuur 3: Schematische voorstelling van een kathodische beschermingsinstallatie m.b.v. opgedrukte
stroom. (niet opgenomen)
Teneinde een lange levensduur, met een miniumum aan onderhoud, te bekomen, moeten de anodematerialen voor een KB installatie met opgedrukte stroom, een zeer hoge corrosieresistentie hebben.
Traditioneel gebruikte men grafiet of siliciumgietijzer. Nieuwere materialen omvatten (geactiveerd) titanium of geleidende polymeren. De laatste materialen worden vaak in draad- of kabelvorm aangewend en kunnen daarbij als horizontale anode optimaal omheen de te beschermen structuur worden geplaatst. Dit geeft normaliter een verbeterde stroomverdeling en een meer optimale bescherming.
De levensduur van de anoden kan worden verlengd (en de stroomverdeling - verder - verbeterd) door er speciaal - elektrisch geleidend - materiaal omheen te storten ("grondbed" of "anodebed"). Cokes en grafiet worden hiervoor het meest gebruikt. Kant-en-klare systemen zijn beschikbaar, waarbij bv. anodekabels vervaardigd uit geleidend polymeer reeds omhuld zijn met het koolstofmateriaal en het geheel verpakt is in een doorlatende nylon hoes.
Omdat de opgedrukte-stroom anode elektrische stroom van een uitwendige bron afgeeft aan de te beschermen ondergrondse structuur, kan de stroomafgifte in principe vele malen groter zijn dan die van een galvanische anode (tot enkele amperes).
Anoden bestemd voor KB systemen met opgedrukte stroom kunnen verticaal of horizontaal worden geplaatst. Steeds moet de grond zodanig worden aangevuld, dat geen lucht bij de anoden wordt ingesloten. Waar ten gevolge van een anodische reactie gasontwikkeling kan worden verwacht (bv. zuurstofontwikkeling, of vorming van chloor bij hoge chloride-concentraties), moeten passende maatregelen worden genomen om dit gas te laten ontwijken. Er moet worden op gelet dat de grond omheen de anoden vochtig is en blijft. In droge gronden kiest men zo nodig meer dan één anode, of een horizontale. anode die een lagere anodestroomdichtheid geeft.
De gelijkrichterinstallaties moeten aan alle toepasselijke elektrische voorschriften voldoen. De uitgangsspanning van de gelijkrichter moet regelbaar zijn. De uitgaande stroom en spanning moeten gemakkelijk afleesbaar zijn met een meetfout van maximaal 2,5%. Het is aan te bevelen dat de wisselspanningscomponent (rimpel) van de secundaire spanning bij de ongunstigste belasting niet meer zou bedragen dan 10% van de afgegeven gelijkspanning dit met het oog op elektromagnetische storingen en beperking van de behoefte aan beschermstroom. Treden desondanks nog storingen op, bv. in communicatiesystemen, dan moeten deze worden geëlimineerd.
Voordat de stroom wordt ingeschakeld moet worden nagegaan of inderdaad de geleider naar de te beschermen ondergrondse opslagtank met de minpool (-) en de geleider naar het anodebed met de pluspool (+) is verbonden. Klemmen en draden moeten dienovereenkomstig duidelijk worden gemerkt.
3.3.4. Voedingskabels
Verbindingen in de voedingskabels moeten mechanisch voldoende sterk zijn, een goede elektrische geleiding waarborgen en b
[... 195 more characters]
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

### flemish-vlarem-ii-1995 p-839439c352c2f865e907d9ca (cited by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
De vaststelling van de bodemverontreiniging buiten de houder gebeurt door de deskundige op organoleptische basis.
De gebruikte toestellen en/of apparaten zin deskundig gereinigd en gespoeld zodanig dat kruiscontaminatie uitgesloten is.
4. Wijze van uitvoering
4.1. Water- en slibbemonstering en analyse
Water- en slibbemonstering gebeurt door middel van een in messing uitgevoerde sonde. Via de onderopening van de sonde kan het eventueel aanwezige water en/of slib worden bemonsterd. De onderopening sluit automatisch bij het aar boven halen van de sonde; hierdoor wordt het aanwezige slib/water gevangen in de sonde. Bij het bovenhalen laat men de sonde leeglopen boven een filter, die boven een scheitrechter in aangebracht. Het eventueel aanwezige slib wordt in de filter opgevangen. De vloeistof loopt doorheen de filter in de scheitrechter, waar de waterige fase zich ontmengt van de olieachtige fase. De waterfase wordt afgelaten uit de scheitrechter in een beker. Met behulp van een geijkte geleidbaarheidsmeter en een geijkte pHmeter worden respectievelijk de elektrische geleidbaarheid en de pH gemeten. De beoordeling gebeurt op volgende basis:
a) indien geen water en geen bezinksel in de houder wordt aangetroffen is verdere inwendige inspectie niet noodzakelijk;
b) indien bezinksel in de houder wordt aangetroffen is inwendige inspectie noodzakelijk;
c) indien alleen water in de houder wordt aangetroffen is inwendige inspectie noodzakelijk indien:
- de specifieke elektrische geleidbaarheid meer is dan 300 [mS/cm (verv. B.V.R. 28 november 2003, art. 55, I: 1 apri 2004)]
- de zuurtegraad lager is dan pH 6.
4.2. Vaststelling van bodemverontreiniging buiten de houder
De vaststelling van de bodemverontreiniging buiten de houder gebeurt door de deskundige op organoleptische basis. Hierbij wordt in de vulput (mangat) nagekeken of er zich geen morsingen hebben voorgedaa. Verder kunnen met behulp van een handboor op verschillende visuele plaatsen rond het vulpunt oppervlakkige monsters worden genomen. Op basis van geurwaarnemingen kan vastgesteld worden of er zich bodemverontreiniging heeft voorgedaan.
Indien uit de organoleptische waarnemingen bodemverontreinging blijkt, is nader bodemonderzoek noodzakelijk door een erkend deskundige (laboratorium). (verv. B.V.R. 19 januari 1999, art. 299, I: 1 mei 1999)]
BIJLAGE 5.17.5. (vanaf )
[1. CORROSIE VAN ONDERGRONDSE STRUCTUREN
1.1. INLEIDING
Van ondergrondse opslagtanks verwacht men een lange levensduur. Vele halen dit echter niet en falen door corrosie. Het gevolg is o.m. het verlies van de inhoud van de tank en een vervuiling van het milieu, met als resultaten een vernietiging van de lokale plantengroei, vervuiling van het grondwater en mogelijk zelfs veiligheids- of gezondheidsrisico's.
Het tijdig detecteren van corrosie bij ingegraven opslagtanks is niet eenvoudig en de kosten voor het herstellen van de corrosieschade liggen zeer hoog. Daarom moet men vooraf de risico's op corrosie onderzoeken en, op basis hiervan, een efficiënte bescherming tegen corrosie voorzien.
In deze tekst zullen de verschillende specifieke factoren, die het ondergronds corrosieproces beïnvloeden, behandeld worden en zal worden aangegeven hoe de corrosiviteit van een bepaalde bodem kan worden geschat. Tevens wordt beschreven hoe kan worden voorzien in een adequate corrosiebescherming, bijvoorbeeld d.m.v. een zgn. kathodische bescherming (KB).
1.2. CORROSIE: OMSCHRIJVING
```

### flemish-vlarem-ii-1995 p-861cf63ea76c5741742b0917 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
Corrosie. is de fysische en chemische verandering van een metaal onder de invloed van een vochtig agressief milieu, waarbij zijn functionele eigenschappen degenereren. Metalen constructies in water of in een vochtige bodem kunnen ernstig worden aangetast. Vooral staal is erg gevoelig voor corrosie, maar ook zink (incl. gegalvaniseerd ijzer of staal), aluminium, lood en koper kunnen onder bepaalde omstandigheden corroderen.
Allerlei factoren spelen een rol in het corrosieproces van een metaal: de aard van het metaal, de aard van de bodem of het milieu (incl. de aanwezigheid en de samenstelling van het grondwater, de temperatuur, enz...), evenals uitwendige elektrische invloeden waaraan het materiaal mogelijk is blootgesteld (bv. zwerfstromen), of de doeltreffendheid van eventueel aanwezige beschermingen.
1.3. INVLOEDSFACTOREN EN BIJZONDERE CORROSIEPROBLEMEN BIJ ONDERGRONDSE STRUCTUREN
1.3.1. Het zuurstofgehalte
Corrosie betekent in vele gevallen het vormen van metaaloxides. Hiervoor is de aanwezigheid van zuurstof in de grond noodzakelijk (tenzij bij aantasting door sommige zuren en bij bacteriologische corrosie). Het totaal zuurstofgehalte is afhankelijk van de grond, en in het bijzonder van de porositeit. Het zuurstofgehalte varieert eveneens als functie van de temperatuur en de druk van de externe atmosfeer. Zo zal - in principe - in goed verluchte gronden de corrosiereactie vlugger kunnen verlopen dan in gronden waar de zuurstoftoevoer belemmerd wordt. Dit is in praktijk echter vaak net niet het geval, door een veelheid van andere secundaire factoren, waaronder het optreden van differentiële beluchting, of door bacteriologische activiteit in anaërobe gronden.
De samenstelling van de lucht in de grond is gelijkaardig aan die boven de grond, maar de C02-concentratie ligt iets hoger tengevolge van de biologische processen in de grond.
Tenslotte is de zuurstoftoevoer boven het grondwaterniveau groter dan eronder.
1.3.2. Differentiële beluchting
Wanneer de zuurstoftoevoer verschilt tussen twee zones van een opslagtank, kan dit tot significante corrosieproblemen leiden. Immers, het gevolg hiervan is het ontstaan van een galvanische zuurstofcel. Zo' n situatie kan bv. ontstaan wanneer een gedeelte van de tank onder het grondwaterniveau ligt, of wanneer verschillende zijden van de tank zij n blootgesteld aan sterk ongelijksoortige bodemsoorten. Dit laatste kan bijvoorbeeld gebeuren wanneer een nieuwe tank op de ongeroerde bodem van een kuil wordt geplaatst en (slechts gedeeltelijk) met een verschillende grondsoort wordt omstort.
1.3.3. Het watergehalte
De aanwezigheid van water is een noodzaak voor de goede werking van de corrosiecellen. Grote verschillen in watergehalte zijn te vinden boven het grondwaterniveau {eronder is de grond immers verzadigd aan water). Het water is hier gevangen in de poriën tussen de grondkorrels, terwijl er eveneens waterdoorsijpeling aanwezig is tengevolge van regen, het smelten van sneeuw, enz...
Het is dus dit water, afhankelijk van de lokale klimaatsomstandigheden, dat samen met de elektrische geleidbaarheid (zie verder), het zuurstof- en het C02-gehalte de belangrijkste parameters voor de ondergrondse corrosie vormt. Water dat C02 bevat zal bij voorkeur basische carbonaten oplossen, waardoor de buffercapaciteit verminderd wordt en mogelijk de pH van de bodem gaat dalen.
Ook organische stoffen in het grondwater zijn in dit opzicht belangrijk. Deze organische stoffen zijn voornamelijk afkomstig van rottende planten en van de bacteriologische activiteit. Ze worden door het water in de bovenste humusrijke . grondzones geabsorbeerd en degraderen voor het grootste deel tijdens de doorsijpeling. De zuren vormen de belangrijkste fractie. Zo kan het grondwater in veengronden pH-waarden tot 3 bereiken; Over het algemeen moet het grondwater onder humusrijke grond als corrosief beschouwd worden.
De organische zuren die in sommige gronden door microbiologische processen gevormd worden (bv. melk-, wijnsteen-, citroen-, boter- en salicylzuur) zijn niet stabiel in de grond. Maar, zoals de anorganische zuren (bv. koolzuur) zorgen ze wel voor een versnelde 'oplossing van de minerale bestanddelen in het grondwater.
1.3.4. Chemische eigenschappen van de grond
De pH-waarde - De pH-waarde van een bodem wordt bepaald door het koolzuurgehalte, 'de mineralen, de organische en anorganische zuren geproduceerd door de micro-organismen en, meer recentelijk, door de vervuilingen tengevolge van de menselijke activiteiten (bv. zure regen, bemesting, strooizouten, ...).
Meestal zal men een pH tussen 5 en 8 vinden. Bij deze pH-condities zal de corrosiviteit door andere factoren dan de pH bepaald worden. In ontkalkte gronden, turfgronden, vervuilde gronden en gronden gelegen onder zuur plantaardig materiaal (bv. onder naaldbomen) kan de pH tot 4,5 - 3,5 dalen. Onder deze omstandigheden kan er bv. op staal geen sprake meer zijn van een passiverende roestlaag.
Oplosbare zouten - Deze ontstaan door de actie van het grondwater op de grondmineralen. De zoutconcentratie is relatief laag (tussen 8O.en 1500 ppm) in gebieden met weinig regenval. In regio's met hevige neerslag stijgt de zoutconcentratie in de diepere ondergronden, en dit tengevolge van de beduidende uitloging.
In droge gebieden ligt het zoutgehalte meestal hoog. Deze zouten blijven immers bij het verdampen van het water achter in de bovenste grondlagen. Zo vindt men ook hoge zoutconcentraties in gebieden waar vroeger zeebeddingen waren. Verdamping beïnvloedt vooral de natriumsulfaat- en de natriumchlorideconcentraties.
Het natuurlijk zoutgehalte kan plaatselijk verstoord worden door bemesting, industrieel afval of strooizouten.
```

### flemish-vlarem-ii-1995 p-ac07e306df4ffd434a0a0d0e (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
- H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden" (Methoden voor de beoordeling van bodemagressiviteit) , 1966, DVGW, Eschborn;
- A.W. Peabody, "Control of pipeline corrosion", NACE, Houston;
- J.H. Morgan, "Cathodie Protection", NACE, Houston.
Bij twijfel of betwisting, zal de textuur van de bodem (zie corrosiviteitsfactor 2.1.) vastgesteld worden aan de hand van de 'elutreerbare fractie'. Geëigende bepalingstechnieken zijn beschreven in de hierboven geciteerde bronnen (DIN 50 929 en H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden"), alsmede in ASTM 0422.
M.b.t. het gebruik van apparatuur, zal het bevoegde corrosiebureau of de bevoegde corrosiedeskundige zorg dragen voor een regelmatige ijking of controle van de goede werking (in principe minstens maandelijks). Een logboek van deze controles zal worden bijgehouden.
2.2.1 Bepaling van de specifieke weerstand van de bodem (bodemresistiviteit)
Voor- de bepaling van de resistiviteit van de bodem mag een van de drie volgende technieken worden aangewend:
1° In-situ 4 punts Wenner methode;
2° In-situ Sensor Tube methode;
3° On-site bepaling van de resistiviteit van een grondmonster ('soil box' methode): Hierbij worden de grondmonsters veelal genomen door middel van een grondboring (typische diameter = 70 mm). Van de genomen monsters wordt direct de specifieke elektrische bodemweerstand bepaald.
Voor geëigende bepalingstechnieken wordt verwezen naar de normen ASTM G57, NP A 05-250/251 (Annexe A), of BS CP 1013.
2.2.2. Bepaling van de pH waarde en waterinhoud (vochtgehalte)
De pH-waarde van de bodem wordt in-situ bepaald, door het rechtstreeks plaatsen van de pHelektrode in de grond. Indien de bodem te droog is om een stabiele en betrouwbare aflezing te krijgen, of op het ogenblik van de meting te droog is in vergelijking met normale seizoensomstandigheden, wordt hij bevochtigd met gedestilleerd water tot een representatief vochtgehalte. Vóór elke test, of minstens tijdens de dag van de meting, zal de pH meter en -elektrode zijn gecalibreerd geworden met geschikte ijkvloeistoffen. Na de test wordt de pH-elektrode grondig met water gespoeld, teneinde eventuele grondresten te verwijderen en beschadiging van het elektrode-membraan te voorkomen.
Geëigende pH-bepalingstechnieken zijn verder beschreven in de normen ASTM G5l en BS-1377. Waterinhoud (vochtgehalte) kan worden bepaald als beschreven in BS 1377.
2.2.3. Potentiaalmeting van de ondergrondse structuur en bepaling van de redoxpotentiaal van de bodem
De meting van de elektrochemische potentiaal van de ondergrondse structuur (opslagtank, met eventueel verbindingsleidingen) gebeurt met behulp van een regelmatig gecalibreerde referentieelektrode en meetapparatuur zoals beschreven onder 3.4.2. (cfr.infra). Bij moeilijke stabilisatie (mogelijk het gevolg van zwerfstromen) wordt met de meest ongunstige waarde (d.w.z. de minst negatieve) rekening gehouden. Ter detectie van zwerfstromen kan eventueel een continue potentiaalmeting en -registratie gedurende een aantal uren (of dagen) worden uitgevoerd. Hiertoe bestaan in de handel speciale dataloggers of recorders.
De bepaling van de redoxpotentiaal van de bodem gebeurt aan de hand van een meting van de evenwichtspotentiaal van een geplatineerde. platinumelektrode, die (tijdelijk) in de bodem wordt geplaatst in de buurt van de opslagtank. De potentiaalmeting gebeurt analoog aan de hierboven beschreven potentiaalmeting van de ondergrondse structuur en wordt slechts uitgevoerd nadat de potentiaal van de platinumelektrode voldoende gestabiliseerd is. Bij moeilijke stabilisatie wordt de - meest ongunstige waarde (d.w.z. de laagste waarde: minst positieve of meest negatieve) genomen.
Overige details van een geëigende bepalingstechniek zijn beschreven in de norm BS CP 1021.
2.3. ALGEMENE BEMERKINGEN
Bij de tijdelijke aanwezigheid van een bronbemalings- of draineringsinstallatie op het ogenblik van het bodemonderzoek, zal het grondmonster op representatieve wijze worden bevochtigd met het opgepompte grondwater.
```

### flemish-vlarem-ii-1995 p-ebc1cedfe7ddf4cf4647fb0e (cited by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden.
[2.4. CODES VAN GOEDE PRAKTIJK
De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie. (ing. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
3. KATHODISCHE BESCHERMING
3.1. ALGEMEEN
Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een
correcte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur.
Voorbeelden zijn:
- Ontwerptekst voor Belgische Norm (‘Protection Cathodique’) - NBN Document 207 CR/23, dd. 1989-12-07;
- Nederlandse Praktijkrichtlijn NPR 6912: "Kathodische Bescherming";
- British Standard: Code of Practice C.P. 1021: "Cathodic protection";
- NACE International: Recommended Practice RP0285: "Control of external corrosion on metallic buried, partially buried, or submerged liquid storage systems;
- NACE International: Recommended practice RP0169: "Control of external corrosion on underground or submerged metallic piping systems".
Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.
De verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst.
Diverse internationale standaarden (o.m. NACE Recommended practices) bevatten tevens interessante technische aanwijzingen voor de correcte uitvoering van elektrische isolaties of het aanbrengen of de controle van bekledingen (zie verder).
3.2. ONTWERP VAN DE TE BESCHERMEN CONSTRUCTIE (OPSLAGHOUDER EN LEIDINGEN)
3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)
Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd.
Een aantal veel gebruikte bekledingsmaterialen zijn beschreven onder 1.4.2 hierboven. Bekledingen met verzeepbare verven mogen niet onder de grond in combinatie met kathodische bescherming worden toegepast, aangezien deze vlug zullen beschadigd worden.
```

### flemish-vlarem-ii-1995 p-201430e6108c892b7088d560 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-d6eb4f121fc17f4de327100e (cited by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
ART. 5.6.1.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-49485fc9ef475d381f7fc595 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-8502942c46fd4781339d9502 (cited by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-8ec21e11a4ba8fa5d05b60e3 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-725efafd3b85f63f3e659451 (cited by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
ART. 5.17.4.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-734d9dc076b33c99e85c211a (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3b54b1d97a35ba5f336799e0 (cited by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-2f93e72319af4fe25d235fa4 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-7ab08eeb4a18321553821fce (cited by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
ART. 5.17.3.1.7. (vanaf 2015-06-01)
Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de installatie, de bekleding en de uitrusting worden uitgevoerd volgens een code van goede praktijk;
2° bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat een reservoir zou worden opgelicht;
3° de vereiste maatregelen worden getroffen om de ondergrondse reservoirs en leidingen maximaal te beschermen tegen mechanische beschadiging;
4° de ondergrondse houders worden met een ten minste 50 cm dikke laag grond of een ander aangepast inert materiaal bedekt. Voor LPG-houders met een maximaal inhoudsvermogen van 5.000 l volstaat een bedekking van 30 cm in plaats van 50 cm, mits de bovenzijde van de houder over de gehele lengte en over voldoende breedte tegen graafwerken wordt beschermd door een oordeelkundig geplaatst kunststofnet.
De ondergrondse metalen reservoirs en leidingen worden voorzien van een bekleding met een totale diëlektrische weerstand van ten minste 10 kV.
Vóór de plaatsing van een metalen houder en de erbij horende leidingen:
a) binnen een waterwingebied of een beschermingszone type I of II,
of
b) in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,
wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5. Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief". De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
Kathodische bescherming:
1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek "weinig corrosief" is, is kathodische bescherming niet noodzakelijk.
Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV.
Bij kathodische bescherming zijn de bovengrondse leidingen geïsoleerd van de ondergrondse leidingen.
5° nadat het reservoir in de uitgraving is geplaatst en alvorens hij wordt bedekt, gaat de milieudeskundige in de discipline bodemcorrosie na of de bekleding van het reservoir nog in goede staat verkeert en of de diëlektrische weerstand ervan voldoende is; indien dit niet het geval is, wordt de oorzaak opgespoord en verholpen, waarna de diëlektrische weerstand opnieuw wordt gemeten; teneinde de bekleding niet te beschadigen, mag bij een controlemeting niet getest worden op een hogere diëlektrische weerstand dan de door de constructeur gewaarborgde diëlektrische weerstand;
```

### flemish-vlarem-ii-1995 p-60e856b825203c2499c1a6ca (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
6° de aanvulling van de uitgraving alsook de eventuele ophoging gebeurt met niet-corrosieve grond met korrelgrootte kleiner dan 2 mm en voor zover noodzakelijk mag een verharding ter bescherming tegen mechanische beschadiging door motorvoertuigen aangebracht worden;
7° de exploitant beschikt over een attest van een milieudeskundige in de discipline bodemcorrosie; het attest vermeldt ten minste:
a) de goedkeuring van de bekleding van het reservoir en van de ondergrondse leidingen, rekening houdend met de bodemgesteldheid;
b) de goedkeuring van de keuze van de kathodische bescherming als deze is vereist;
c) het resultaat van de meting van de diëlektrische weerstand van de bekleding, vermeld in punt 4°;
d) de polarisatiepotentiaal van het te beschermen oppervlak gemeten ten opzichte van de Cu/CuSO4 referentie-elektrode.
De exploitant houdt het attest ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.
Bij de installatie wordt ook rekening gehouden met het volgende:
1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;
2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;
3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;
4° KWS-afscheiders zijn uitgerust met een alarmsysteem.
3.2.3. Inspectie van een KWS-afscheider
De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit.
De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek.
De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt.
De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring.
De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert.
3.3. Andere opvangsystemen
KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien.
Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden.
Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling.
3.4 Overgangsbepaling
Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-715f114a8cfdd6080769c370 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
§6. Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis.
BIJLAGE 2.10. (vanaf 2024-10-14)
Beheersing van de emissies SOx, NOx, VOS en NH3
Bij artikel 12 van het besluit van de Vlaamse Regering van 6 september 2024 worden de volgende wijzigingen aangebracht:
- in tabel C wordt de rij:
“
geprojecteerde emissies per geaggregeerde NFR | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”
vervangen door de rij:
“
geprojecteerde emissies per NFR’ | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”.
- in deel 2, punt 2, worden de woorden “per bron categorie” vervangen door de woorden “per NFR-broncategorie”.
```

### flemish-vlarem-ii-1995 p-c6c3d3674378628b99850d9e (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
ART 4.2.3bis.5. (vanaf 2025-01-01)
De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-95627f356b66439df1b67ae2 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
ART 4.11.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op de ingedeelde inrichtingen of activiteiten waar verlies van kunststof granulaat kan optreden. Deze voorwaarden zijn niet van toepassing op de uitbating van kunstgrasvelden.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-e0a268e1fb586c12b5a395f2 (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
ART 4.2.3bis.1. (vanaf 2019-10-01)
Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-0d1f5835c5a2a44116480c61 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
ART 4.2.3bis.2. (vanaf 2019-10-01)
De koolwaterstofafscheider is voldoende groot gedimensioneerd en is voorzien van een automatische afsluiter of een equivalent systeem. Bij lozing op oppervlaktewater is de koolwaterstofafscheider ook uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8a16eb178b88f5a202741afe (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 5.16.9.2. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-6b334ae5b20e77d351934b0b (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.17.4.1.16. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels :
1° de nodige maatregelen worden getroffen om het morsen van vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang die dient voor het bevoorraden wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen.
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld en dat hoorbaar is voor de leverancier. Dit systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om aan deze bepaling te voldoen;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Dit systeem kan mechanisch of elektronisch zijn. Bij opslagplaatsen die deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen wordt in het voormelde overvulbeveiligingssysteem voorzien
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd.
Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel.
Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen
7° tijdens het vullen met gevaarlijke vloeistoffen van groep 1 worden maatregelen getroffen tot het afvoeren van statische elektriciteit; de elektrische verbinding tussen de tankwagen en de houder wordt tot stand gebracht alvorens de vuloperatie wordt aangevangen en mag slechts worden verbroken nadat de vulslang na het vullen is afgekoppeld;
```

### flemish-vlarem-ii-1995 p-77878aa4724510438b539c7d (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
8° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk; het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld.
Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025.
```

### flemish-vlarem-ii-1995 p-5ef71edd6efdaf71a703d209 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.17.4.1.17. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec, lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART 73. (vanaf 2025-01-01)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
BIJLAGE 1 (vanaf 2025-01-01)
Vervanging van bijlage 5.17.2 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-2147d7cf2eaaf65aa637389c (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110)

```text
ART 4.2.3bis.3. (vanaf 2019-10-01)
De koolwaterstofafscheider wordt regelmatig gereinigd. De afvalstoffen die daarbij vrijkomen, worden opgehaald en afgevoerd conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA).
```

### flemish-vlarem-ii-1995 p-d1a60f2fc07852e24641927f (cited by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110)

```text
ART 4.2.3bis.4. (vanaf 2019-10-01)
Om de goede werking van de koolwaterstofafscheider op te volgen, inspecteert de exploitant minstens om de drie maanden de koolwaterstofafscheider en houdt hij een logboek van de inspecties bij, tenzij de koolwaterstofafscheider voorzien is van een alarmsysteem.
```

### flemish-vlarem-ii-1995 p-7101ff7e8ad4340e1dcf302c (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110)

```text
ART. 4.2.5.2.1. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-00d2dad59d42dfd1eafaa7dc (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
ART. 5.53.6.3.2. (vanaf 2008-05-21)
De exploitant van een grondwaterwinning, bedoeld in subrubriek 53.7 van de indelingslijst, maakt per periode van vijf jaren een rapport op met de volgende inhoud:
1° de beschrijving van de evolutie van de opgepompte debieten en overeenkomstige peilen in de productieputten en de peilputten over de afgelopen periode (ev. weergegeven in tijdsreeksen) alsook een evaluatie hiervan;
2° de beschrijving van de eventuele mogelijke vastgestelde invloeden op de bovengrondse eigendommen, zowel wat betreft stabiliteit van de grond als de mogelijke invloed op gewassen en het natuurlijk milieu;
3° bij grondwaterwinningen met vijf peilputten en meer, twee stijghoogtekaarten respectievelijk in de aangepompte watervoerende laag en de freatische watervoerende laag van de omgeving, opgemaakt op basis van de reële metingen, één met de hoogste en één met de laagste gemeten grondwaterstand.
De exploitant bezorgt een kopie van dit rapport aan de vergunningverlenende overheid alsook aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater.
```

### flemish-vlarem-ii-1995 p-c2ca2bb2b687b1228c3b0499 (cited by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
ART. 2.3.6.4. (vanaf 2008-08-01)
De sanering van het collectief te optimaliseren buitengebied gebeurt door middel van een gescheiden stelsel en binnen de timing zoals die in het uitvoeringsplan is bepaald.
Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan.
```

### flemish-vlarem-ii-1995 p-878ac20ba193d46bbf327089 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
ART. 4.2.2.3.2. (vanaf 2008-08-01)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-738c0b6bfb58582ed58ae2a8 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
2.2.4.6.1.
2.2.4.6. (11/04/2022 - ...)
HOOFDSTUK 2.3. MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATEREN EN BE-LEIDSTAKEN TER ZAKE
2.3.0.1.
2.3.0.1. (01/01/2019 - ...)
Afdeling 2.3.1. [Milieukwaliteitsnormen voor oppervlaktewateren en beleidstaken terzake (verv. BVR 21 mei 2010, art. 6)]
2.3.1.1.
2.3.1.1. (01/01/2019 - ...)
2.3.1.2.
2.3.1.2. (21/01/2011 - ...)
2.3.1.3.
2.3.1.3. (06/12/2026 - ...)
[Afdeling 2.3.1bis Milieukwaliteitsnormen voor waterbodems (ing. BVR 21 mei 2010, art. 7)]
2.3.1bis/1.
2.3.1bis/1. (21/01/2011 - ...)
Afdeling 2.3.2. Milieukwaliteitsnormen voor oppervlaktewateren, bestemd voor drinkwaterproduktie
2.3.2.1.
2.3.2.1. (... - ...)
Afdeling 2.3.3. Milieukwaliteitsnormen voor oppervlaktewateren, met de bestemming zwemwater
2.3.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4382f18c7a06180f368ce9db (cited by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
2.3.3.1. (15/05/2008 - ...)
Afdeling 2.3.4. [... (opgeh. BVR 16 oktober 2015, art. 6, I: 11 december 2015)]
2.3.4.1.
2.3.4.1. (11/12/2015 - ...)
2.3.4.2.
2.3.4.2. (11/12/2015 - ...)
Afdeling 2.3.5. Milieukwaliteitsnormen voor oppervlaktewateren, bestemd voor schelpdieren
2.3.5.1.
2.3.5.1. (... - ...)
Afdeling 2.3.6. Beleidstaken
2.3.6.1.
2.3.6.1. (01/01/2019 - ...)
2.3.6.2.
2.3.6.2. (01/01/2019 - ...)
2.3.6.3.
2.3.6.3. (01/01/2019 - ...)
2.3.6.4.
2.3.6.4. (01/08/2008 - ...)
2.3.6.5.
2.3.6.5. (13/02/2016 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-99437db87c4a215ba9593522 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
Afdeling 2.3.7. Beoordeling en beheer van de zwemwaterkwaliteit
Onderafdeling 2.3.7.1. Doelstellingen en toepassingsgebied
2.3.7.1.1.
2.3.7.1.1. (01/01/2019 - ...)
Onderafdeling 2.3.7.2. Aanwijzing van zwemwateren
2.3.7.2.1.
2.3.7.2.1. (15/05/2008 - ...)
2.3.7.2.2.
2.3.7.2.2. (01/06/2023 - ...)
2.3.7.2.3.
2.3.7.2.3. (15/05/2008 - ...)
Onderafdeling 2.3.7.3. Indeling en kwaliteitsstatus van zwemwateren
2.3.7.3.1.
2.3.7.3.1. (15/05/2008 - ...)
2.3.7.3.2.
2.3.7.3.2. (15/05/2008 - ...)
2.3.7.3.3.
2.3.7.3.3. (15/05/2008 - ...)
2.3.7.3.4.
2.3.7.3.4. (01/06/2023 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-c405b5bbe2091de542d5b089 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
De begrippen en definities, vermeld in artikel 1.1.3, § 2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de definities, vermeld in artikel 2 van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer zijn ook van toepassing op dit besluit.
ALGEMEEN
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dd125486a7d3556d02415b21 (cited by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-82eff6ac6394d0cc9800c120 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
```

### flemish-vlarem-ii-1995 p-fa5f1909fafb810eaaf34cf6 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
```

### flemish-vlarem-ii-1995 p-447ba3d0307c36d2eeb1000f (cited by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
```

### flemish-vlarem-ii-1995 p-6a97b8d51be813ee378a00cc (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
```

### flemish-vlarem-ii-1995 p-34606cdbb1116e1d5e493f07 (context by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
ART. 2.3.3.1. (vanaf 2008-05-15)
De milieukwaliteitsnormen waaraan de zwemwateren moeten voldoen, zijn bepaald in artikel 1 van deel II van bijlage 2.3.3.
De bemonstering, controle, kwaliteitsbeoordeling en de indeling en kwaliteitsstatus worden uitgevoerd conform artikel 1 tot en met 3 van deel II van bijlage 2.3.3.
```

### flemish-vlarem-ii-1995 p-bc0c5469cbe9103666b05df8 (cited by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
ART. 2.3.7.2.1. (vanaf 2008-05-15)
De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald.
```

### flemish-vlarem-ii-1995 p-93f6a434e3a851ccb4f8290c (context by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
ART. 2.3.7.2.3. (vanaf 2008-05-15)
Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren.
```

### flemish-vlarem-ii-1995 p-4ae0a4f8416ac803c57031a6 (context by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
§ 1. Deze afdeling heeft, overeenkomstig Richtlijn 2006/7/EG van 15 februari 2006 betreffende het beheer van de zwemwaterkwaliteit en tot intrekking van Richtlijn 76/160/EEG en overeenkomstig artikel 1.7.2.2.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, als algemene doelstelling het behoud, de bescherming en de verbetering van de milieukwaliteit en de bescherming van de gezondheid van de mens, en is aanvullend op de andere doelstellingen van dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-0b3c68a06d6e9aa2c15e8245 (cited by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
§ 2. Deze afdeling is van toepassing op alle zwemwateren, aangewezen conform de bepalingen van deze afdeling.
```

### flemish-vlarem-ii-1995 p-d46b0b6145524409905c326a (cited by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
§ 3. Deze afdeling is niet van toepassing op :
1° zwembaden en gezondheidsbaden;
2° ingesloten wateren die behandeld worden of gebruikt worden voor therapeutische doeleinden;
3° kunstmatig gecreëerde, van het oppervlaktewater en het grondwater gescheiden ingesloten wateren.
```

### flemish-vlarem-ii-1995 p-4b8b63a1ba713ae89208397d (context by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
ART. 2.6.0.1. (vanaf 2019-01-01)
De bepalingen van dit hoofdstuk worden vastgesteld in uitvoering van titel III, hoofdstuk 2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en van de wet van 28 december 1964 op de bestrijding van de luchtverontreiniging.
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-c222253d-cf7f-44b2-bc62-b358df08778e, lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-c222253d-cf7f-44b2-bc62-b358df08778e, lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-84df1f2cd73a65b8fa39c6ea (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
Artikel 2. ( 08/01/2026 - ... )
In artikel 4.10.1.2, §4, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2005, vervangen bij het besluit van de Vlaamse Regering van 7 juni 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de woorden “vijf maanden” vervangen door de woorden “tien maanden”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-0414579a2de727ab082964a6 (cited by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
Artikel 3. ( 01/01/2026 - ... )
In artikel 5.16.3.3, §3, 4°, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 8 januari 2021, worden de volgende wijzigingen aangebracht:
1° de zinsnede “12 kW” wordt vervangen door de zinsnede “70 kW”;
2° de zin “Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 12 kW wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd.” wordt vervangen door de zin “Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd.”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-5a2b0ecf1a126e960ee89c46 (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
Artikel 4. ( 01/01/2026 - ... )
In bijlage 5.16.8 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 januari 2021, worden de volgende wijzigingen aangebracht:
1° in het opschrift wordt de zinsnede “12 kW” vervangen door de zinsnede “70 kW”;
2° de woorden “de informaticatoepassing die ter beschikking wordt gesteld op de website van de Vlaamse overheid” worden vervangen door de woorden “de sjabloon waarvan het model ter beschikking wordt gesteld op de website van het Vlaams Energie- en Klimaatagentschap”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-d6c9fb9c84451909f2ffbd1f (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
Artikel 6.4.1/5/2, §3, van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2025, blijft van toepassing op premies die voor 1 januari 2026 worden geactiveerd in overeenstemming met artikel 6.4.1/5/2, §3, vijfde lid, van het Energiebesluit van 19 november 2010.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-b151dc99fd85a1b9b88c7b0a (cited by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-0ef0c185302b71c5bf0b43fa (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5)

```text
Artikel 14, 3°, 4° en 6°, treedt in werking op 1 april 2026.
```

### flemish-vlarem-ii-1995 p-e6249209530e21e0df7f2737 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 1. De ligging en de inrichting van de vulpost en van de vulinstallatie beletten dat het gas, zelfs plaatselijk, blijft hangen.
```

### flemish-vlarem-ii-1995 p-f0fa412639a6518aa9b7725f (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 2. Tussen de vulpost enerzijds en de openbare weg en de naburige eigendommen anderzijds, dient een afstand,gemeten in horizontale projectie, te bestaan van tenminste 5 m. Deze afstand mag tot 3 m worden beperkt wanneer tussen de vulpost en de openbare weg, respectievelijk de naburige eigendom, een volle, gasdichte en onbrandbare muur van tenminste 2,5 m hoogte is geplaatst, derwijze dat de afstand tussen voornoemde elementen, in horizontale projectie omheen deze muur gemeten, tenminste 5 m bedraagt.
```

### flemish-vlarem-ii-1995 p-341271ee897eb3b3c7221689 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 3. De vulpost dient daarenboven te zijn gelegen op minimum 3 m van alle plaatsen die niet onderworpen zijn aan het open vuurverbod.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (cited by lk-7016b71a-2f4a-42a2-af92-000000000023, lk-c222253d-cf7f-44b2-bc62-b358df08778e, lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-7154dd605119aa7d0498048c (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995 p-522dacacc5141a0894b839f1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
5.16.4.3.1.
5.16.4.3.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-bff240903245902c40108b56 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
16.1 | 1° gasraffinaderijen | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 3
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | | B | M2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 3
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 2
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | | | | | | 1 | | A | P
16.2. | Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
16.2. | 1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | | | | | | 3
16.2. | 2° andere gassen dan vermeld in punt 1° en punt 3° | | | | | | 2
16.2. | 3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | | | | | | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
16.3. | 1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | | | | | | 1
16.3. | 2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-1995 p-637a1a9ef5859b06378deeb3 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
5.16.4.4.12.
5.16.4.4.12. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-7016b71a-2f4a-42a2-af92-000000000023, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-1bf5e024841236a2a25747f7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn.
```

### flemish-vlarem-ii-1995 p-454f1418c0b7bd43c8494a72 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost.
```

### flemish-vlarem-ii-1995 p-e2901c5de158e68d05139612 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht.
```

### flemish-vlarem-ii-1995 p-ea26e5b91cc1b5abae5f619b (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten.
```

### flemish-vlarem-ii-1995 p-10aaa2c61c4bdef3aaa03ef6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.
Indien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is.
```

### flemish-vlarem-ii-1995 p-8d0ffaeaf86966438f146ba1 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 6. Boven de vulpost bestaat er geen enkele verdieping. Het dak van het vullokaal bestaat uit lichte materialen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
5.16.4.3.1.
5.16.4.3.1. (... - ...)
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-054c6bfc59de173dcc4aaa1d (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-64ef32f62e7ec7914f0fd324 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e, lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 1. Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen.
In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-f50a3374425bce14aea75a4d (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 2. Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld.
LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:
1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;
2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen.
```

### flemish-vlarem-ii-1995 p-21a789b4f2f0ea78fa7f8745 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 3. De exploitant van het bevoorradingsstation moet een bevoegd persoon zijn, volledig op de hoogte van de exploitatie van het bevoorradingsstation en van de maatregelen die te nemen zijn, in geval er zich een incident voordoet. De exploitant moet zich ervan verzekeren dat zijn aangestelde eveneens aan deze eisen beantwoordt.
Bij een lpg-station moet de exploitant of zijn aangestelde tijdens de bedrijfsuren in het bevoorradingsstation bestendig aanwezig zijn en zelf de vuloperaties verrichten of toezicht houden vanuit de controlecabine.
Bij een niet publiek toegankelijk bevoorradingsstation moet de exploitant of zijn aangestelde tijdens de bedrijfsuren van het bevoorradingsstation aanwezig zijn in de ingedeelde inrichting of activiteit en zelf de vuloperaties verrichten of toezicht hierop houden, maar de aanwezigheid van een controlecabine is niet verplicht. Toezicht tijdens de vuloperaties is niet vereist als werknemers een gepaste opleiding hebben genoten.
```

### flemish-vlarem-ii-1995 p-70b52d584cba3c1f34e5f66e (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e, lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.5. (vanaf 2019-10-01)
Elektrische installatie
Onverminderd de bepalingen van artikel 5.16.1.2. zijn de volgende bepalingen van toepassing op de elektrische installatie in de inrichting:
1° het aantal elektrische apparaten in de zone van open vuurverbod moet beperkt zijn tot het strikte minimum; de beschermingsgraad van het elektrisch materieel is ten minste I.P. 44 volgens het A.R.E.I.; dit voorschrift is echter niet van toepassing op het materieel voor ontploffingsgevaarlijke ruimten;
2° de elektrische installatie moet met laagspanning gevoed worden;
3° een algemene alpolige schakelaar, steeds bereikbaar en buiten de open vuurverbodzone geplaatst, moet toelaten de elektrische installatie volledig van de verdeelzuil af te zonderen met uitzondering van een intrinsiek veilig circuit 12 of 24 volt, gebruikt voor sturingen;
4° stroomaansluitingen en looplampen mogen noch geplaatst, noch gebruikt worden op de vulplaats;
5° de elektrische uitrusting van de verdeelzuil is uitgevoerd volgens een van de beschermingswijzen vermeld in artikel artikels 106 en 107 van het Algemeen Reglement op de elektrische installaties (A.R.E.I.); het gedeelte van de verdeelzuil dat het telwerk bevat mag nochtans uitgevoerd zijn met gewoon materieel met een beschermingsgraad van tenminste I.P. 44 wanneer bedoeld gedeelte hermetisch gescheiden is van het onderste gedeelte van de zuil waar de toevoer- en tankleidingen van de brandstof zijn ondergebracht;
6° alle metalen delen van de installatie alsook de massa's van het elektrisch materieel ander dan van klasse II, zijn geaard volgens de voorwaarden voorzien in het A.R.E.I.;
7° tijdens de vulling moet een antistatische verbinding tot stand gebracht worden tussen de verdeelzuil en het motorvoertuig.
```

### flemish-vlarem-ii-1995 p-91bc893f83584fa577bba9d1 (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e, lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.7. (vanaf 2019-10-01)
Vuloperaties
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e, lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e, lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e, lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-ada0f334b0bfda3e43f2c72b (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 8. Geen enkele bedrijfsbewerking mag worden uitgevoerd zo de installatie niet in volmaakte staat van werking is.
```

### flemish-vlarem-ii-1995 p-1d79e3cfab5097dc64ab6660 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§9. Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen.
```

### flemish-vlarem-ii-1995 p-39d07117689ee416171611be (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.7. (vanaf )
Vuloperaties
```

### flemish-vlarem-ii-1995 p-e791fc1461d7638bbbc49cf2 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 1. Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:
1° de installatie, de bekleding, de kathodische be­scher­ming en de uitrus­ting van ingegraven houders worden uitgevoerd vol­gens een code van goede prak­tijk;
2° de minimumafstand in horizontale projectie gemeten, die de houders, de kranen, de kleppen, de pompen en de vulopeningen van die houders moet scheiden van elke opening van een woonlokaal, van elke opening van een werklokaal dat niet onderworpen is aan het open vuurverbod, van elke openbare weg, van elke naburige eigendom en van riolen, bedraagt 5 m;
3° de nodige voorzieningen worden getroffen om de houder en de onder­grond­se leidin­gen, tegen corrosie te beschermen; de aard en de omvang van deze voorzieningen worden bepaald door de exploitant in overleg met en op basis van het advies van een bevoegd deskundi­ge of van een milieudes­kundige erkend in de discipline bodem­cor­rosie; dit advies steunt ondermeer op een onder­zoek van de bodem­gesteld­heid, dat tenminste betrek­king heeft op de soort­ge­lijke weerstand en de zuurte­graad (pH) van de bodem, alsook het al dan niet aanwezig zijn van zwerf­stromen en sulfaat­reduceren­de bacteri­ën; in elk geval dient de houder voor­zien van een bekle­ding en van een kathodische bescher­ming;
4° de sub 3° bedoelde kathodische beschermingen dienen tenmin­ste aan volgen­de regels te voldoen:
a) de bekleding van de houder en de ondergrondse leidin­gen heeft een diëlektrische weerstand van ten­min­ste 3 kV/mm;
b) de kathodische bescherming is zodanig dat het te be­scher­men opper­vlak een polarisatiepotentiaal heeft van -850 mV of een meer negatieve waarde, geme­ten ten op­zichte van een Cu/Cu SO4-referen­tieëlek­tro­de; het potentiaal be­draagt -950 mV of een meer negatieve waarde, wanneer sul­faatredu­ce­rende bacte­riën in de bodem aanwezig zijn;
5° de houder wordt verankerd in een onvervormbare funde­ring aange­bracht op de bodem van de uitgra­ving; nadat de houder in de uitgraving is ge­plaatst en alvo­rens hij wordt bedekt gaat een erkend milieudes­kundige na of de bekle­ding van de houder nog in goede staat verkeert en de diëlek­tri­sche weer­stand tenminste gelijk is aan deze die door de bevoegde deskundige goedge­keurd is; indien dit niet het geval is, wordt de oor­zaak opgespoord en verholpen, waar­na de diëlektrische weer­stand opnieuw gemeten wordt; de houder wordt bedekt met een 50 cm dikke laag inerte en onbrandbare ge­zeefde materia­len; in­dien andere methoden van ver­ankering een gelijk­waardige waarborg verzeke­ren zijn deze eveneens toegelaten;
6° de houder is elektrisch geïsoleerd van het boven­grondse deel van de installatie; het geheel van de bo­vengrondse lei­din­gen wordt stroomop­waarts van deze isolatie elektrisch geaard;
7° het attest van goedkeuring dat de erkende milieu­deskundige afle­vert na kennis genomen te hebben van het onderzoek van de bodemge­steld­heid vermeldt eveneens:
a) de goedkeuring van de bekleding van de houder en van de onder­grondse leidingen, rekening hou­dend met de bodem­ge­steld­heid;
b) de goedkeuring van de keuze van de kathodi­sche be­scher­ming;
c) het resultaat van de sub 5° vermelde meting van de di­ëlek­tri­sche weerstand van de bekleding;
d) de polarisatiepotentiaal van het te beschermen opper­vlak gemeten ten opzichte van de Cu/CuSO4 referentie­lek­tro­de;
8° de erkende milieudeskundige gaat tenminste een­maal per jaar na of de kathodische bescher­ming nog aan de in sub 4° gestel­de eisen vol­doet; indien de milieudes­kundige vaststelt dat de kathodische be­scher­ming niet meer voldoet aan de bepalingen van sub 4° of indien hij twijfels heeft over de goede werking van de katho­di­sche be­scher­ming, gaat hij na of de diëlek­tri­sche weer­stand van de bekleding nog voldoet aan de in sub 4° gestelde eisen; bij vaststel­ling van bescha­diging van de bekle­ding wordt de houder ultrasoon onderzocht om na te gaan of er geen uitwen­dige corrosie is opge­tre­den; in voorko­mend geval dienen pas­sende maatre­gelen getroffen;
9° de exploitant houdt de installatie in goede staat;
10° op tenminste 1 m afstand van de houder wordt een hekwerk uit metaal­draad­vlecht­werk met een mini­mum­hoogte van 2 m aange­bracht; het is verbo­den binnen deze omhei­ning motorvoer­tuigen binnen te laten;
11° de exploitant is verplicht de houder te verwijde­ren, wanneer deze definitief buiten dienst gesteld wordt of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft, bijvoor­beeld door de houder op te vullen met zand.
```

### flemish-vlarem-ii-1995 p-a04747077dacd459c98c6ed1 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling.
```

### flemish-vlarem-ii-1995 p-e2bccd6c7890baa89f5a9dab (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.11. (vanaf 2019-10-01)
Risico-afstandsregels
```

### flemish-vlarem-ii-1995 p-126aea1bd03615119ea944ab (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 2. De nazorgactiviteiten omvatten minstens de volgende punten :
1° de instandhouding en het onderhoud van de volgende infrastructuur : de omheining en toegangspoorten; de wegenis op het afgewerkte terrein;
2° het beheer van de begroeiing;
3° de regelmatige controle van de toestand van de afwerkingslagen, stortdijken en taluds eventuele zettingen en erosie na te gaan, met inbegrip van eventuele herstelwerkzaamheden;
4° de instandhouding en het onderhoud van de drainagesystemen met inbegrip van het afpompen en het zuiveren van het nog gevormde percolaat;
5° de instandhouding, het onderhoud en de exploitatie van de ontgassingsinfrastructuur, met inbegrip van de gasfakkel;
6° de instandhouding en het onderhoud van de meetputten voor grondwater met inbegrip van het uitvoeren van de in de vergunning opgelegde controles en metingen;
7° de jaarlijkse rapportering zoals opgelegd in de vergunning.
```

### flemish-vlarem-ii-1995 p-a494f39963e0c7188997d67c (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 3. Bij het beëindigen van de definitieve afwerking van de stortplaats legt de exploitant een nazorgplan ter goedkeuring voor. Het nazorgplan dient minstens de volgende punten te bevatten :
1° een tijdschema voor het uitvoeren van de in de vergunning opgelegde controles en metingen;
2° een werkplan voor het uitvoeren van de nazorgactiviteiten vermeld in § 2.
```

### flemish-vlarem-ii-1995 p-22658fa13535e8b810aba256 (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 4. Het nazorgplan wordt goedgekeurd door de Openbare Vlaamse Afvalstoffenmaatschappij inzake de controle en de metingen van het grondwater en door de toezichthoudende overheid inzake alle andere punten.
```

### flemish-vlarem-ii-1995 p-c608d367eeaccc16ad48542e (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
```

### flemish-vlarem-ii-1995 p-a0b74376fdcf3c78108c966e (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
5.2.5.3.1.
5.2.5.3.1. (25/07/2009 - ...)
```

### flemish-vlarem-ii-1995 p-6eb424741a9f3027c662b231 (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
5.2.5.3.2.
5.2.5.3.2. (08/04/2024 - ...)
5.2.5.3.3.
5.2.5.3.3. (01/10/2019 - ...)
Subafdeling 5.2.5.4. Werkplan
5.2.5.4.1.
5.2.5.4.1. (20/09/2013 - ...)
5.2.5.4.2.
5.2.5.4.2. (... - ...)
5.2.5.4.3.
5.2.5.4.3. (... - ...)
5.2.5.4.4.
5.2.5.4.4. (... - ...)
5.2.5.4.5.
5.2.5.4.5. (... - ...)
5.2.5.4.6.
5.2.5.4.6. (... - ...)
Subafdeling 5.2.5.5. Inrichting, infrastructuur en afwerking van de stortplaats
5.2.5.5.1.
5.2.5.5.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-a46850660d3fb5606a479aa3 (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 10. Het proces-verbaal, vermeld in § 7, 8 en 9 dient door de toezichthoudende overheid te worden opgesteld binnen de 90 werkdagen na ontvangst van de vraag van de exploitant.
```

### flemish-vlarem-ii-1995 p-a141c62ce520c22f5603ea60 (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
ART. 5.2.5.1.1. (vanaf 2017-02-23)
Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
```

### flemish-vlarem-ii-1995 p-c4bb227662c871635a9bdb4b (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
ART. 5.2.5.5.1. (vanaf 2017-02-23)
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden opgelegd dat een installatie voor wielwassing, al of niet manueel te bedienen, aan de uitrit wordt geïnstalleerd. In bevestigend geval waakt de exploitant er over dat de wielwassing wordt uitgevoerd.
Het indringen van grondwater of afvloeiwater van naburige percelen wordt voorkomen. Dat kan gebeuren door het aanleggen van een kwelsloot rond de stortplaats of een drainagesysteem. De diepte en de plaats van de kwelsloot of de uitvoering van het drainagesysteem worden bepaald op basis van de hydrogeologische toestand van de vestigingsplaats zoals deze blijkt uit de hydrogeologische studie en/of het aanvraagdossier, en desgevallend nader in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is bepaald.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-ad806de9b3d556aa9cc9dd4a (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
2.3.4.2. | opslag en meeverbranding van:
2.3.4.2. | a) | biomassa-afval :
2.3.4.2. | a) | 1° | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval onbehandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 1° | | 1° tot en met 5 MW | | | | 2 | O,T
2.3.4.2. | a) | 1° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | a) | 2° | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 2° | | 1° tot en met 5 MW | | | | 2 | M,O,T
2.3.4.2. | a) | 2° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | b) | verontreinigd behandeld houtafval | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | c) | afgewerkte olie | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | d) | andere niet-gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | e) | andere gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | A | M2 | A
2.3.4.2. | f) | dierlijk afval, met uitzondering van krengen in dierencrematoria | | | | | | 1 | G,M,O,T | | | A
2.3.4.2. | g) | Waterzuiveringsslib | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.3. | experimentele verbranding of meeverbranding waar minder dan 50 ton afval per jaar wordt verbrand of meeverbrand. Als minder dan 50 ton afval per jaar wordt verbrand of meeverbrand, zijn de rubrieken 2.3.4.1 of 2.3.4.2 niet van toepassing. Als meer dan 50 ton afval per jaar wordt verbrand of meeverbrand, wordt de inrichting ingedeeld onder 2.3.4.1 of 2.3.4.2. | | | | | | | 1 | M,O,T | B | M2
2.3.4.4. | installaties voor het verbranden van stedelijk afval, met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW | | | | | | | 1 | Yk | | M1
2.3.5. | opslag en reiniging van metalen recipiënten door uitbranden | | | | | | | 1 | M,O,T | B | M2 | B
2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit.
2.3.6. | a) | categorie 3: stortplaats voor inerte afvalstoffen
2.3.6. | a) | 1° | | stortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-4bc47cd66237cba60e49a3bd (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
2.3.6. | a) | 2° | | monostortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
2.3.6. | b) | categorie 2: stortplaats voor niet-gevaarlijke afvalstoffen
2.3.6. | b) | 1° | | stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 2° | | stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 3° | | stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 4° | | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 5° | | stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet-gevaarlijk afval (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 6° | | stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bijvoorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet-gevaarlijke afvalstoffen, vermeld in 5°, die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van dit besluit) Die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet-gevaarlijke afvalstoffen bestemd zijn. | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | categorie 1: stortplaats voor gevaarlijke afvalstoffen
2.3.6. | c) | 1° | | stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 2° | | monostortplaats voor gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 3° | | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | 1 | G,O,W | B | M2 | B
2.3.6. | c) | 4° | | ondergrondse opslagplaats voor gevaarlijke afvalstoffen | | | | 1 | N,G,O,W | B | M2 | B
2.3.7. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie | | | | | | 1 | N,O,W | B | M2 | A
2.3.7. | b) | terugstorten van bagger- of ruimingsspecie in de waterloop waaruit ze afkomstig is | | | | | | 2 | O,T
2.3.7. | c) | opslag van bagger- of ruimingsspecie in afwachting van behandeling | | | | | | 2 | O,T | | | A
2.3.7. | d) | mechanische, fysisch-chemische of biologische behandeling van bagger- of ruimingsspecie | | | | | | 2 | O,T | | | A
2.3.8. | […]
2.3.9. | ...
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-f37a045ffd60f80f30ffa8c5 (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
2.3.10. | […]
2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:
2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten
2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen
2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:
2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten
2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater
2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen
2.3.11. | opmerking: De definities, vermeld in dit besluit onder “Afval van winningsindustrieën”, zijn ook van toepassing. Tot de hieronder vermelde voorzieningen worden dammen of andere structuren gerekend voor het bevatten, vasthouden, beperken of anderszins ondersteunen van een dergelijke voorziening, alsook, maar niet uitsluitend, afvalbergen en bekkens, maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden.
2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O
2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O
2.3.12. | dierenbegraafplaatsen | | | | | | | 2 | O,W | N
2.3.13. | opslag en behandeling met vochtige hitte en mechanische verkleining van infectieuze afvalstoffen met uitzondering van dierlijke bijproducten | | | | | | | 1 | G,O,M,T | A | M2 | O
2.3.14. | Andere dan onder rubriek 2.2.9, 2.3.6, 2.3.7 en 2.3.11 vallende ingrepen in een stortplaats | | | | | | | 1 | G,O,M | A | M2
2.4. | afvalbeheer in het kader van industriële emissies Voor rubriek 2.4.1 en 2.4.3, a) en b), wordt de capaciteit bepaald op dit rubrieksniveau en niet op het niveau van de onderliggende opsplitsing van die rubrieken. (Er kan een overlapping zijn met andere subrubrieken van rubriek 2.)
2.4.1. | de verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
| a) | biologische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-b0b831da3c4246752330e22c (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 5. Het goedgekeurde nazorgplan maakt deel uit van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de stortplaats.
```

### flemish-vlarem-ii-1995 p-dc72be728b176b3805d2b9d9 (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 6. Indien naar aanleiding van de uitvoering van de nazorgactiviteiten nadelige gevolgen voor het milieu worden ontdekt, stelt de exploitant onverwijld de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaatschappij hiervan in kennis. Hij vermeldt ook de aard en het tijdstip van uitvoering van de voorgenomen corrigerende maatregelen. Deze maatregelen, door de exploitant te bekostigen dienen, naargelang het grondwateraspecten betreft of andere aspecten, de goedkeuring van de Openbare Vlaamse Afvalstoffenmaatschappij of van de toezichthoudende overheid te dragen. Indien de exploitant de aldus al of niet gewijzigde maatregelen niet zelf uitvoert of laat uitvoeren binnen de gestelde termijn, kan de Openbare Vlaamse Afvalstoffenmaatschappij de bedoelde maatregelen laten uitvoeren voor rekening van de exploitant.
```

### flemish-vlarem-ii-1995 p-48bcf63153999706b79182ab (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13, lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 1. Het gebruik van milieugevaarlijke stoffen moet beperkt en zo mogelijk vermeden worden. Bij voorkeur worden totaal biodegradeerbare en/of bioëlimineerbare stoffen gebruikt, met lage humane en ecologische toxiciteit en laag emissie- en geurniveau.
Indien vervanging niet mogelijk is moeten de nodige maatregelen worden getroffen om het risico voor mens en milieu zo laag mogelijk te houden.
Stoffen worden beschouwd als totaal biodegradeerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen op basis van testen die de afbraak meten via reductie in opgeloste C (bv. OECD testen 301A, 301E);
2° => 60 % degradatie in 28 dagen op basis van testen die de afbraak meten via O2 consumptie of CO2 productie (bv. OECD test 301B).
Stoffen worden beschouwd als bioëlimineerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen volgens OECD 302B
2° => 80 % opgeloste organische koolstof (DOC) verwijdering in 7 dagen volgens OECD 302B met een geadapteerd inoculum.
```

### flemish-vlarem-ii-1995 p-df5211b697bf0147f795cc1b (cited by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13, lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :
1° alkylfenolethoxilaten.
2° PAK houdende minerale oliën.
3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl).
4° cadmium houdende pigmenten.
5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen.
```

### flemish-vlarem-ii-1995 p-d0738024aea3cd3244d4e5b0 (cited by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13, lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 3. Onderstaande stoffen mogen niet gebruikt worden :
1° kankerverwekkende azo-kleurstoffen en azo-kleurstoffen die onder reductieve omstandigheden kankerverwekkende aromatische amines afsplitsen.
2° pentachloorfenol (PCP) houdende kleurstoffen
3° Cr VI voor oxidatie van zwavel en kuipkleurstoffen.
4° arseen, pentachloorfenol en organotinverbindingen voor rotwerende, motwerende en antimijtbehandelingen.
5° ethyleendiaminetetraazijnzuur (EDTA) en diethyleentriaminepentaazijnzuur (DTPA) voor het ontharden van proceswater.
6° distearyldimethylammoniumchloride (DSDMAC), di(geharde talk)dimethylammoniumchloride (DHTDMAC) en bis (gehydrogeneerde talkalkyl) dimethylammoniumchloride (DTDMAC).
```

### flemish-vlarem-ii-1995 p-e0aef514b6026299a0c0026b (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13, lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
ART. 5.39.0.2. (vanaf )
Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:
1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;
2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;
3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat.
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (cited by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13, lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-303e22ebaae68b0d9f36b0b8 (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13, lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
ART. 5.41.2.3. (vanaf )
[§ 1. Minstens om het jaar moet elke rei­nigingsmachine een grondige onderhouds- en con­tro­lebeurt ondergaan zodat de goede werking van de machines steeds is gegarandeerd.
```

### flemish-vlarem-ii-1995 p-e4626697a2ee015858ba56d8 (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
Afdeling 5.35.3. Rouwkamers waar balseming wordt toegepast
5.35.3.1.
5.35.3.1. (... - ...)
5.35.3.2.
5.35.3.2. (04/10/2014 - ...)
HOOFDSTUK 5.36. RUBBER
5.36.0.1.
5.36.0.1. (... - ...)
5.36.0.2.
5.36.0.2. (... - ...)
5.36.0.3.
5.36.0.3. (01/06/2015 - ...)
5.36.0.4.
5.36.0.4. (04/10/2014 - ...)
HOOFDSTUK 5.37. SLOPERIJEN
5.37.0.1.
5.37.0.1. (... - ...)
HOOFDSTUK 5.38. SPRINGSTOFFEN
5.38.0.1.
5.38.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-5bacef40823507a6c9b93887 (cited by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
5.38.0.2.
5.38.0.2. (26/11/2022 - ...)
5.38.0.3.
5.38.0.3. (01/10/2019 - ...)
HOOFDSTUK 5.39. STOOMTOESTELLEN
5.39.0.1.
5.39.0.1. (04/10/2014 - ...)
5.39.0.2.
5.39.0.2. (... - ...)
HOOFDSTUK 5.40. TABAK
5.40.0.1.
5.40.0.1. (... - ...)
HOOFDSTUK 5.41. TEXTIEL
[Afdeling 5.41.1. Algemene bepalingen]
5.41.1.1.
5.41.1.1. (... - ...)
5.41.1.2.
5.41.1.2. (04/10/2014 - ...)
5.41.1.3.
5.41.1.3. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-ed1410d7f6ed6f3704c159e0 (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
5.41.1.4.
5.41.1.4. (23/02/2017 - ...)
5.41.1.5.
5.41.1.5. (01/03/2009 - ...)
[Afdeling 5.41.2. Inrichtingen voor het chemisch reinigen van textiel]
5.41.2.1.
5.41.2.1. (04/10/2014 - ...)
5.41.2.2.
5.41.2.2. (23/02/2017 - ...)
5.41.2.3.
5.41.2.3. (... - ...)
5.41.2.4.
5.41.2.4. (... - ...)
5.41.2.5.
5.41.2.5. (01/06/2015 - ...)
5.41.2.6.
5.41.2.6. (... - ...)
HOOFDSTUK 5.42. TRANSPORTMIDDELENFABRIEKEN
5.42.0.1.
5.42.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-1f30ead0ad14996071444017 (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 4. Procesbaden met broomhoudende vlamvertragers of antimoon mogen niet worden geloosd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-945987c178061e6f5023bffc (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
5.35.2.2.
5.35.2.2. (04/10/2014 - ...)
Afdeling 5.35.3. Rouwkamers waar balseming wordt toegepast
5.35.3.1.
5.35.3.1. (... - ...)
5.35.3.2.
5.35.3.2. (04/10/2014 - ...)
HOOFDSTUK 5.36. RUBBER
5.36.0.1.
5.36.0.1. (... - ...)
5.36.0.2.
5.36.0.2. (... - ...)
5.36.0.3.
5.36.0.3. (01/06/2015 - ...)
5.36.0.4.
5.36.0.4. (04/10/2014 - ...)
HOOFDSTUK 5.37. SLOPERIJEN
5.37.0.1.
5.37.0.1. (... - ...)
HOOFDSTUK 5.38. SPRINGSTOFFEN
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f4dac1c096c19567b1e9141 (cited by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
5.38.0.1.
5.38.0.1. (... - ...)
5.38.0.2.
5.38.0.2. (26/11/2022 - ...)
5.38.0.3.
5.38.0.3. (01/10/2019 - ...)
HOOFDSTUK 5.39. STOOMTOESTELLEN
5.39.0.1.
5.39.0.1. (04/10/2014 - ...)
5.39.0.2.
5.39.0.2. (... - ...)
HOOFDSTUK 5.40. TABAK
5.40.0.1.
5.40.0.1. (... - ...)
HOOFDSTUK 5.41. TEXTIEL
[Afdeling 5.41.1. Algemene bepalingen]
5.41.1.1.
5.41.1.1. (... - ...)
5.41.1.2.
5.41.1.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1ee20e5ed501a245ef32253b (cited by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
5.41.1.3.
5.41.1.3. (01/06/2015 - ...)
5.41.1.4.
5.41.1.4. (23/02/2017 - ...)
5.41.1.5.
5.41.1.5. (01/03/2009 - ...)
[Afdeling 5.41.2. Inrichtingen voor het chemisch reinigen van textiel]
5.41.2.1.
5.41.2.1. (04/10/2014 - ...)
5.41.2.2.
5.41.2.2. (23/02/2017 - ...)
5.41.2.3.
5.41.2.3. (... - ...)
5.41.2.4.
5.41.2.4. (... - ...)
5.41.2.5.
5.41.2.5. (01/06/2015 - ...)
5.41.2.6.
5.41.2.6. (... - ...)
HOOFDSTUK 5.42. TRANSPORTMIDDELENFABRIEKEN
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3ad3ae279e34634dac9acb3b (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
5.42.0.1.
5.42.0.1. (... - ...)
HOOFDSTUK 5.43. [STOOKINSTALLATIES (verv. BVR 7 juni 2013, art. 181, I: 20 september 2013)]
Afdeling 5.43.1. Algemene bepalingen]
5.43.1.1.
5.43.1.1. (20/09/2013 - ...)
5.43.1.2.
5.43.1.2. (03/11/2026 - ...)
5.43.1.3.
5.43.1.3. (04/10/2014 - ...)
5.43.1.4.
5.43.1.4. (21/12/2017 - ...)
Afdeling 5.43.2. [Kleine en middelgrote stookinstallaties (verv. BVR 27 oktober 2017, art. 14, I: 21 december 2017)]
5.43.2.1.
5.43.2.1. (21/12/2017 - ...)
5.43.2.2.
5.43.2.2. (21/12/2017 - ...)
5.43.2.3.
5.43.2.3. (21/12/2017 - ...)
5.43.2.4.
```

### flemish-vlarem-ii-1995 p-02d6e8b8c0f9bd5b919c4436 (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
ART. 5.32.6.2. (vanaf 2009-03-01)
Onverminderd de bepalingen van hoofdstuk 4.5 zijn alle in de tweede klasse ingedeelde activiteiten met modelvliegtuigen verboden vanaf 19 uur tot 7 uur.
```

### flemish-vlarem-ii-1995 p-d2a5e9be407513beec617d45 (cited by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
ART. 5.41.1.5. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-6faa975d393413120da213da (cited by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :
1° huishoudelijk afvalwater afkomstig van woongelegenheden;
2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;
3° niet-verontreinigd hemelwater;
4° niet-verontreinigd bemalingswater;
alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties.
Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld.
```

### flemish-vlarem-ii-1995 p-bd925775a03119aa2c496c7f (cited by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1)

```text
§2. Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied. In dit geval gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor lozingen gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied.
```

### flemish-vlarem-ii-1995 p-1bf77ef008f2f82df17f6226 (context by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1)

```text
§ 3. De voorwaarden waaraan de lozing van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, met een debiet van meer dan 600 m3/jaar, zoals bedoeld in rubriek 3 van de indelingslijst, moet voldoen, zijn opgenomen in deel 4 van dit besluit.
```

### flemish-vlarem-ii-1995 p-b34b3832274f2c53aba4cbe1 (context by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1)

```text
ART. 6.2.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f571e90fb394a2356df34c23 (context by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1)

```text
ART. 5bis.19.8.4.6.2. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6ad620e55d7ca9b37cffb095 (cited by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1)

```text
ART. 6.2.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ad4f376a7ea5bdb7973ea7b5 (context by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :
1° huishoudelijk afvalwater afkomstig van woongelegenheden;
2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;
3° niet-verontreinigd hemelwater;
4° niet-verontreinigd bemalingswater;
alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties.
Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-0783415fc995ea87fa41d188 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-ae87c213ab2f86a7df251f40 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
```

### flemish-vlarel-2010 p-62eea6bc0b13542b0a4da616 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0927fee846853838b956c29c (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART 47. (vanaf 2025-09-26)
In artikel 6.2.2.1.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014, 27 november 2015 en 3 mei 2019, wordt paragraaf 5 vervangen door wat volgt:
“§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-c53f779b0b9e2a8d918c1732 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART 48. (vanaf 2024-10-06)
In artikel 6.9.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 november 2009 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, worden de volgende wijzigingen aangebracht:
1° de zinsnede “, met uitzondering van grondwaterwinningen voor handpompen,” wordt telkens opgeheven;
2° de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning en het uitvoeren en buiten dienst stellen van een boring” wordt vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring”;
3° er wordt een derde lid toegevoegd, dat luidt als volgt:
“De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-32b420f7b5b707b8080665b4 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART 49. (vanaf 2024-10-06)
In afdeling 6.9.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, wordt een artikel 6.9.1.1quater ingevoegd, dat luidt als volgt:
“Art. 6.9.1.1quater §1. De grondwaterwinning wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater.
De meetinrichting wordt zo geïnstalleerd dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden.
Als zich tussen de meetinrichting en de kop van de put een verwijderbaar stuk bevindt, kan dat verzegeld worden door de ambtenaren die met het toezicht belast zijn.
Deze paragraaf geldt niet voor winningen waaruit het water uitsluitend met een hand-, voet- of neuspomp wordt opgepompt, en voor draineringen.
```

### flemish-vlarem-ii-1995 p-186a4a6b2618825fd93c0fc6 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht maar nooit bij ingebruikname wanneer voor het desbetreffende onderdeel of wanneer voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen.
De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.17.3.1.9, op.
```

### flemish-vlarem-ii-1995 p-58d00983b70148a53179f1fe (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-vlarem-ii-1995 p-40254d6378318b79cb429433 (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.17.3.3.3. (vanaf 2017-02-23)
Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-bb7d19af952fe53e9c986cc0 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§1. De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;
2° hij gaat na of de installatie voldoet aan de voorwaarden van deze afdeling, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen. Hij gaat eveneens na of de goede werking van de installatie niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk. Bij de ingebruikname van de installatie dient deze test evenwel niet te worden uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;
4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie.
a) Onderzoeken bij (her)ingebruikname
Met uitzondering van de vacuümgeïsoleerde reservoirs waarvan de binnenmantel uit roestvrij staal of aluminium bestaat, omvat het onderzoek bij (her)ingebruikname steeds een inwendig onderzoek van de houder.
Het inwendig onderzoek van de houders bij ingebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de constructeur onderworpen aan een inwendig onderzoek conform de bepalingen van het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de constructeur of zijn aangestelde persoon, conform het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur, maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor ingebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de nieuwe houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
Het inwendig onderzoek van de houders bij heringebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de leverancier onderworpen aan een inwendig onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor heringebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
b) Periodieke onderzoeken
```

### flemish-vlarem-ii-1995 p-b57d1eac1efe1065468121a3 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
1) Vacuümgeïsoleerde reservoirs
Als aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:
a. het dauwpunt van het opgeslagen product is lager dan -10 °C,
b. de binnenmantel bestaat uit roestvrij staal of aluminium,
c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:
Het periodiek onderzoek mag zich beperken tot een uitwendig onderzoek.
3) lpg-reservoirs met een inhoudsvermogen van meer dan 13.000 liter:
Het periodiek onderzoek bestaat uit een uitwendig onderzoek aangevuld met een inwendig onderzoek. Wat het inwendig onderzoek betreft, wordt de i maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar.
4) Voor houders met samengeperste lucht met een inhoud van meer dan 300 liter is steeds een inwendig onderzoek vereist.
5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):
Het periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders.
Wijziging termijnen periodieke onderzoeken:
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen;
```

### flemish-vlarem-ii-1995 p-4cd7f8a87622a826c1a4ac89 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen.
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht, maar nooit bij ingebruikname als voor het desbetreffende onderdeel of als voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen. De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.16.1.9, op.
```

### flemish-vlarem-ii-1995 p-a56bdcf2e9b4cfdf5fe07d82 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald conform paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, vermeld in het attest.
```

### flemish-vlarem-ii-1995 p-e54b1929670da5b80b7ea8d7 (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.16.2.1.1. (vanaf 2017-02-23)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 16.1, 16.2 en 16.6 van de indelingslijst.
Tenzij het met inachtneming van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaagafbrekende stoffen anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de productie en het gebruik van de volgende stoffen verboden:
1° chloorfluorkoolstoffen;
2° andere volledig gehalogeneerde chloorfluorkoolstoffen;
3° halonen;
4° tetrachloorkoolstof;
5° 1,1,1-trichloorethaan;
6° broomfluorkoolwaterstoffen;
7° broomchloormethaan.
```

### flemish-vlarem-ii-1995 p-8993d9f3bf3c2c1964d12c1c (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.17.3.1.8. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-c97a5ee1dde2bda1758a9a6d (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§1. De onderzoeken, vermeld in dit hoofdstuk voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;
2° hij gaat na of de installatie voldoet aan de voorwaarden van dit hoofdstuk, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen. Hij gaat eveneens na of de goede werking van de installatie niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk. Bij de ingebruikname van de installatie wordt deze test evenwel niet uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;
Voor een station tot bevoorrading van motorvoertuigen met lpg wordt een lekdichtheidstest uitgevoerd op de ondergrondse leidingen met een periodiciteit van:
a) vijf jaar voor de ondergrondse leidingen die niet voorzien zijn van een kathodische bescherming;
b) twintig jaar voor de ondergrondse leidingen die voorzien zijn van een kathodische bescherming;
4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie.
a) Onderzoeken bij (her)ingebruikname
Met uitzondering van de vacuümgeïsoleerde reservoirs waarvan de binnenmantel uit roestvrij staal of aluminium bestaat, omvat het onderzoek bij (her)ingebruikname steeds een inwendig onderzoek van de houder.
Het inwendig onderzoek van de houders bij ingebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de constructeur onderworpen aan een inwendig onderzoek conform de bepalingen van het Koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard. Voor lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter mag in plaats van een inert gas, propaan gebruikt worden;
3) de constructeur of zijn aangestelde persoon conform het Koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor ingebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de nieuwe houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
Het inwendig onderzoek van de houders bij heringebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de leverancier onderworpen aan een inwendig onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard. Voor lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter mag in plaats van een inert gas, propaan gebruikt worden;
3) de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
```

### flemish-vlarem-ii-1995 p-44902fa42b579fdec8c3c1c5 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor heringebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
b) Periodieke onderzoeken
1) Vacuümgeïsoleerde reservoirs
Als aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:
a. het dauwpunt van het opgeslagen product is lager dan -10 °C,
b. de binnenmantel bestaat uit roestvrij staal of aluminium
c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:
Het periodiek onderzoek mag zich beperken tot een uitwendig onderzoek.
3) lpg-reservoirs met een inhoudsvermogen van meer dan 13.000 liter:
Het periodiek onderzoek bestaat uit een uitwendig onderzoek aangevuld met een inwendig onderzoek. Wat het inwendig onderzoek betreft, wordt de maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar.
4) Voor houders met samengeperste lucht waarvan het product van de toelaatbare druk (PS) en het volume (V) groter is dan 3000 bar.liter, als de toelaatbare druk (PS) meer dan 4 bar hoger is dan de normale atmosferische druk (1013 mbar), of waarvan PS groter is dan 3000 bar, is altijd een inwendig onderzoek vereist.
5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):
Het periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders.
Wijziging termijnen periodieke onderzoeken:
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-5de6622e78f87d177e2373dd (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.6.1.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.6.1.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag brandbare vloeistoffen, bestemd voor de verwarming van gebouwen van een erkend technicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-20c18d93c7eb9423bb9dad51 (cited by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.6.1.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.
9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen.
In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;
3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als dat technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor moet worden blootgelegd;
4° in geval van de situatie, vermeld in artikel 5.6.1.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (cited by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-3b4c56c273ebedf1806dface (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-a13f0d5d316d3e7889767ba3 (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.17.4.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen van een erkende stookolietechnicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.17.4.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
```

### flemish-vlarem-ii-1995 p-be34f758add79b8a9acbefd7 (cited by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.17.4.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4.),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, overeenkomstig artikel 5.17.4.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4.);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;
9° een dichtheidsbeproeving overeenkomstig paragraaf 2, 5°, van dit artikel op de houders, vermeld in artikel 5.17.4.2.11, §6.
10° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen.
In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;
3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als het technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor blootgelegd moet worden;
4° in geval van de situatie, vermeld in artikel 5.17.4.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk, die aanvaard is door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat om de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (cited by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

### flemish-vlarem-ii-1995 p-d015b3353cb10402ca09004f (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```


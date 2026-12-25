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
  "seconds": 16.2,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.3,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 }
]
```

## lk-0db511a2-727e-41f5-b144-526c6d900ecc

- inputSha256: `665bb388dee986b27964f474bb6187c37288021b87a06f12c6dda8ab988bc113`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-927258782300066d2303876b (context), flemish-energy-decree-2009/p-83e0d08655584ec53710c2f2 (cited), flemish-energy-decree-2009/p-529410c9bf64c567f14a77e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0db511a2-727e-41f5-b144-526c6d900ecc","kind":"threshold","title":"Flemish Energy Decree, art. 4.6.4, first paragraph: the operator of a closed distribution network may supply or produce electricity and natural gas only if its network serves fewer than 100,000 downstream customers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"De beheerder van een gesloten distributienet kan activiteiten inzake levering of productie van elektriciteit en aardgas ondernemen, mits zijn net minder dan 100 000 achterliggende afnemers bedient."}],"actor":{"text":"Operator of a closed distribution network for electricity or natural gas","evidenceIds":["e1"]},"action":{"text":"May supply or produce electricity and natural gas, provided that its network serves fewer than 100,000 downstream customers.","evidenceIds":["e1"]},"conditions":[{"text":"The network serves fewer than 100,000 downstream customers.","evidenceIds":["e1"]}],"quantities":[{"text":"Fewer than 100,000 downstream customers.","evidenceIds":["e1"]}],"limitations":["The rule addresses the operator of a closed distribution network. A company that only builds or maintains such a network, or that only takes energy from it, is not addressed by it. Article 1.1.3, 56°/2 of the Energy Decree defines the network: it distributes electricity or natural gas within a geographically defined industrial or commercial location, or a location with shared services, serves no household customers except incidentally, and meets one of two further requirements (integrated operation or production process of the users, or mainly supplying the owner or operator of the network and its linked companies).","Other rules on supply, such as the supply licence of article 4.3.1 of the Energy Decree, are not covered by this record.","The start date is the version date of the archived Codex Vlaanderen text. The act that set this version was not checked.","Split on 24 December 2026 from lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4; this record states only supply and production of energy by the operator of a closed distribution network below 100,000 customers.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-06-07","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.6.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4","evidenceIds":["e1"],"note":"Atomic successor: supply and production of energy by the operator of a closed distribution network below 100,000 customers."}]}
```

## lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af

- inputSha256: `cdb78734e36c3f8041ebb4029c9dda6daf4a128654ae92e507b96d95d396735c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d66bafffb7190909ca0425c (context), flemish-energy-decree-2009/p-ae08539b4afa946bf68373d8 (cited), flemish-energy-decree-2009/p-2810816b518b890a08cd77e2 (context), flemish-energy-decree-2009/p-ce32ac96281cee46b8ea16df (context), flemish-energy-decree-2009/p-9f124988ab0396b28cfffa2f (cited), flemish-energy-decree-2009/p-64df17611362610e20d49c07 (context), flemish-energy-decree-2010/p-a1227713a1370f5d9372cfe3 (context), flemish-energy-decree-2010/p-0adcc1c07d759bae56b9c51c (cited), flemish-energy-decree-2010/p-a1aa2e84f527437f3e7728db (cited), flemish-energy-decree-2010/p-f160816f90d0a736ae0cac30 (cited), flemish-energy-decree-2010/p-c6d3f98ed4390595b6caeb72 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af","kind":"financial","title":"Flemish Energy Decree, art. 8.7.2 §2, first and second paragraphs: support for enterprises under title VIII is at most 50% (small and medium-sized) or 40% (large) of the eligible costs; other maxima apply to building improvement, greenhouse gas reduction and district heating or cooling","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"§ 2. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan kleine of middelgrote ondernemingen, kunnen maximaal 50 % van de in aanmerking komende kosten bedragen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"Als de onderneming een grote onderneming is, kunnen die tegemoetkomingen maximaal 40 % van de in aanmerking komende kosten bedragen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"De Vlaamse Regering past die maximumpercentages aan overeenkomstig de percentages die opgenomen zijn in de Europese kaderregeling inzake staatssteun ten behoeve van het milieu."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9f124988ab0396b28cfffa2f","versionId":"1135946","versionStart":"2011-01-01","quote":"De Vlaamse Regering beperkt de tegemoetkomingen in elk individueel geval dusdanig dat de cumulatie van de tegemoetkomingen die ter uitvoering van deze titel worden gegeven, met de overheidssteun die op grond van andere regelgevingen wordt toegekend, de maximale tegemoetkomingspercentages in artikel 8.7.2 niet overschrijdt."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-0adcc1c07d759bae56b9c51c","versionId":"1508312","versionStart":"2024-07-05","quote":"§2. In afwijking van artikel 8.7.2, § 2, eerste en tweede lid van het Energiedecreet van 8 mei 2009, kunnen de tegemoetkomingen voor de verbetering van de energie- en milieuprestaties van gebouwen die ter uitvoering van titel VIII van het voormelde decreet worden toegekend maximaal 30% van de in aanmerking komende kosten bedragen."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-a1aa2e84f527437f3e7728db","versionId":"1508312","versionStart":"2024-07-05","quote":"§3. In afwijking van artikel 8.7.2, §2, eerste en tweede lid, van het Energiedecreet van 8 mei 2009, worden voor tegemoetkomingen voor de reductie en verwijdering van broeikasgasemissies, die ter uitvoering van titel VIII van het voormelde decreet worden toegekend, de regels voor de evenredigheid van de steun, vermeld in punt 4.1.3.5 van de Richtsnoeren staatssteun ten behoeve van klimaat, milieubescherming en energie 2022 (2022/C 80/01) in acht genomen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-f160816f90d0a736ae0cac30","versionId":"1508312","versionStart":"2024-07-05","quote":"§4. In afwijking van artikel 8.7.2, §2, eerste en tweede lid, van het Energiedecreet van 8 mei 2009, worden voor tegemoetkomingen ten behoeve van stadsverwarming en stadskoeling die ter uitvoering van titel VIII van het voormelde decreet worden toegekend, de regels voor de evenredigheid van de steun, vermeld in punt 4.10.4 van de Richtsnoeren staatssteun ten behoeve van klimaat, milieubescherming en energie 2022 (2022/C 80/01) in acht genomen."}],"actor":{"text":"Authority that grants support to an enterprise under title VIII of the Energy Decree","evidenceIds":["e1","e2"]},"action":{"text":"Keep the support within the maximum share of the eligible costs for the size of the enterprise, unless the Flemish Government has set another maximum.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The support is granted to an enterprise under title VIII of the Energy Decree.","evidenceIds":["e1","e2"]},{"text":"Support under title VIII and public support under other rules together stay within the maximum. The Flemish Government limits the support in each individual case for that purpose.","evidenceIds":["e4"]}],"exceptions":[{"text":"Support for improving the energy and environmental performance of buildings: article 7.1.1 §2 of the Energy Decision replaces these maxima. The starting point there is at most 30% of the eligible costs.","evidenceIds":["e5"]},{"text":"Support for reducing and removing greenhouse gas emissions: the proportionality rules of point 4.1.3.5 of the European State aid guidelines 2022/C 80/01 apply instead.","evidenceIds":["e6"]},{"text":"Support for district heating and district cooling: the proportionality rules of point 4.10.4 of the same guidelines apply instead.","evidenceIds":["e7"]}],"quantities":[{"text":"At most 50% of the eligible costs for small and medium-sized enterprises.","evidenceIds":["e1"]},{"text":"At most 40% of the eligible costs for large enterprises.","evidenceIds":["e2"]}],"limitations":["This is a ceiling for the authority, not a premium that an enterprise can claim. The rules of each support scheme set the real amount and conditions (article 8.7.1). Other energy premiums, outside title VIII, have their own rules.","Do not use 50% or 40% for building works: see the exceptions.","The Flemish Government must adapt the maxima to the European State aid framework for the environment (article 8.7.2 §2, third paragraph). Article 7.1.1 §1 of the Energy Decision says that they are adapted, but gives no figure for support outside its §§2 to 4. Whether 50% and 40% still apply there unchanged is UNKNOWN.","Schemes can have their own lower or higher maxima, for example article 7.4.3 §3 of the Energy Decision for heat projects.","Size classes (article 1.1.3 of the Energy Decree): small is fewer than 50 employees and an annual turnover or balance sheet total of at most 10 million euro (75°); medium-sized is fewer than 250 employees and an annual turnover of at most 50 million euro or a balance sheet total of at most 43 million euro (86°); both must also be independent. Every other enterprise is large (62°).","Support for natural persons, non-commercial institutions and public bodies has its own maximum of 100% (article 8.7.2 §1).","The European guidelines on State aid for climate, environmental protection and energy 2022 (2022/C 80/01) and Directive 2010/31/EU, to which the text refers, are not archived. They were not read.","The start date is the version date of the archived Codex Vlaanderen text of the Energy Decision. A later Codex copy, for the version valid on 7 January 2027, shows the same article from 5 July 2024 with no end date. The act that set this version was not checked.","Split on 24 December 2026 from lk-5047a878-bea0-4798-b485-61fed7cef489; this record states only the general support ceilings for enterprises of 50% and 40% and where the Government departs from them.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-05","evidenceIds":["e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.1.1 of the Energy Decision, the latest version start among the quoted passages. An earlier version may have applied before this date. The archived version of article 8.7.2 of the Energy Decree, which holds the 50% and 40%, starts on 10 December 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5047a878-bea0-4798-b485-61fed7cef489","evidenceIds":["e1"],"note":"Atomic successor: the general support ceilings for enterprises of 50% and 40% and where the Government departs from them."}]}
```

## lk-589faf0f-8db4-4d20-95f9-9790de51c98f

- inputSha256: `614a889e65230f386f7168abfddd4983ddd9fbe3a3a09afe51de0004af56015b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-927258782300066d2303876b (context), flemish-energy-decree-2009/p-83e0d08655584ec53710c2f2 (cited), flemish-energy-decree-2009/p-529410c9bf64c567f14a77e5 (context), flemish-energy-decree-2009/p-6252877070c7aa6127bc6086 (context), flemish-energy-decree-2009/p-44849e3efcb7c61a2f614a21 (cited), flemish-energy-decree-2009/p-6a16ab1ee73d81c9cefec5a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-589faf0f-8db4-4d20-95f9-9790de51c98f","kind":"prohibition","title":"Flemish Energy Decree, art. 4.6.4, second paragraph: the operator of a closed distribution network may not own, develop, manage or operate electricity storage facilities, unless the regulator has exempted it (art. 4.6.1 §4, 6°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"Gesloten distributienetbeheerders mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-44849e3efcb7c61a2f614a21","versionId":"1507377","versionStart":"2025-01-01","quote":"§4. De Vlaamse Nutsregulator kan de beheerders van een gesloten distributienet van elektriciteit ontheffen van de plicht om de volgende taken en verplichtingen te vervullen. Dergelijke ontheffing wordt toegekend indien het gesloten distributienet van elektriciteit is gemeld conform paragraaf 1 of is toegelaten conform paragraaf 2:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-44849e3efcb7c61a2f614a21","versionId":"1507377","versionStart":"2025-01-01","quote":"6° de vereiste om geen elektriciteitsopslagfaciliteiten te bezitten, te ontwikkelen, te beheren of te exploiteren, vermeld in artikel 4.6.4, tweede lid."}],"actor":{"text":"Operator of a closed distribution network","evidenceIds":["e1"]},"action":{"text":"Must not own, develop, manage or operate electricity storage facilities.","evidenceIds":["e1"]},"exceptions":[{"text":"The Flemish Utilities Regulator may exempt the operator of a closed distribution network for electricity from this prohibition. The exemption is granted if the network was notified under article 4.6.1 §1 (network on the operator's own site) or authorised under §2 (network beyond the own site).","evidenceIds":["e2","e3"]}],"limitations":["The rule addresses the operator of a closed distribution network. A company that only builds or maintains such a network, or that only takes energy from it, is not addressed by it. Article 1.1.3, 56°/2 of the Energy Decree defines the network: it distributes electricity or natural gas within a geographically defined industrial or commercial location, or a location with shared services, serves no household customers except incidentally, and meets one of two further requirements (integrated operation or production process of the users, or mainly supplying the owner or operator of the network and its linked companies).","The text says that the regulator may exempt, and then that the exemption is granted if the network was notified or authorised. It does not say that the exemption applies automatically. The regulator's procedure and decisions are not archived, so whether a given operator is exempted is UNKNOWN.","The exemption of article 4.6.1 §4 is for electricity networks. Article 4.6.1 §5, on natural gas networks, does not list this prohibition.","The exception for private charging points for own use (article 4.6.4, third paragraph) does not cover storage.","The start date is the version date of the archived Codex Vlaanderen text. The act that set this version was not checked.","Split on 24 December 2026 from lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4; this record states only the ban on electricity storage facilities for the operator of a closed distribution network.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.6.1, the latest version start among the quoted passages. An earlier version may have applied before this date. The archived version of article 4.6.4, which holds the prohibition, starts on 7 June 2021."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4","evidenceIds":["e1"],"note":"Atomic successor: the ban on electricity storage facilities for the operator of a closed distribution network."}]}
```

## lk-6733a4fd-805b-458e-82de-a9de4349f4d0

- inputSha256: `1394c31eeabe33b866db76013103f56236a90eb498b632e3447ddb0a3d1ac55a`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-7424b8cb0225f1f5d562c4dd (context), arei-amendment-royal-decree-2026-07-20/p-b6db403200fb7de955e2c989 (cited), arei-amendment-royal-decree-2026-07-20/p-7da455f2ad6172d83b58a7a5 (context), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context), electrical-installations-book-3-2025-nl/p-f3582fc9841b941f41f82390 (context), electrical-installations-book-3-2025-nl/p-5cdbb51bf76a0e6569c83a70 (cited), electrical-installations-book-3-2025-nl/p-de6b702bcbb263318d0de40c (context), electrical-installations-book-3-2025-nl/p-163de6604b830f67bf4d09d3 (context), electrical-installations-book-3-2025-nl/p-e93ce65b2ae657aaaaac973b (cited), electrical-installations-book-3-2025-nl/p-78518074a30c1f232e1ecfe1 (context), arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20-gazette/p-d98e891945eb14fc361af3fe (cited), arei-amendment-royal-decree-2026-07-20-gazette/p-226a1e217a2fe787e9ba62ff (context), electrical-installations-book-3-2025-nl/p-e7892f7b644bffa3d1931edd (context), electrical-installations-book-3-2025-nl/p-c75010924bcb5af24624f945 (cited), electrical-installations-book-3-2025-nl/p-528c294136df55aebbe1b2b4 (context), arei-amendment-royal-decree-2026-07-20/p-5cca744d5272151192c9abab (context), arei-amendment-royal-decree-2026-07-20/p-5cfe9a0ecc7596d79f15260d (cited), arei-amendment-royal-decree-2026-07-20/p-2524cd2f109f4b3b3c2a05a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6733a4fd-805b-458e-82de-a9de4349f4d0","kind":"amendment","title":"AREI Book 3, point d.10 (royal decree of 20 July 2026, art. 28): from 1 October 2026 only one minimum of 1.25 for the stability coefficient against overturning of overhead line supports; the minimum of 1.00 for exceptional maximum wind force is dropped","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b6db403200fb7de955e2c989","quote":"In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide kracht."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b6db403200fb7de955e2c989","quote":"Art. 28. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.10., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:"},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b6db403200fb7de955e2c989","quote":"1° in de Nederlandse tekst, eerste alinea, worden de woorden \"moet berekend worden\" vervangen door de woorden \"wordt berekend\";"},{"id":"e5","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-5cdbb51bf76a0e6569c83a70","quote":"De stabiliteit van steunen tegen omvallen moet berekend worden rekening houdend met het grootste\nkipmoment en met de voor de stabiliteit gunstig tegenwerkende momenten.\nDie tegenwerkende momenten worden bepaald door:\n− het gewicht van het geheel;\n− de reacties van de gronden die het kantelen van de funderingen tegenwerken."},{"id":"e6","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-5cdbb51bf76a0e6569c83a70","quote":"De stabiliteitscoëfficiënt tegen omkantelen is de verhouding tussen de som van de tegenwerkende\nmomenten en het kantelmoment."},{"id":"e7","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-5cdbb51bf76a0e6569c83a70","quote":"In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan:\n− 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide\nkracht;\n− 1,00 wanneer de windbelasting berekend is voor zijn uitzonderlijke maximumkracht."},{"id":"e8","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit."},{"id":"e9","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit."},{"id":"e10","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-e93ce65b2ae657aaaaac973b","quote":"1e categorie 1000 < U  50000\nHoogspanning\n2e categorie U > 50000"},{"id":"e11","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e12","sourceId":"arei-amendment-royal-decree-2026-07-20-gazette","passageId":"p-d98e891945eb14fc361af3fe","quote":"BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE"},{"id":"e13","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-c75010924bcb5af24624f945","quote":"De windbelasting F, uitgedrukt in N, op de samenstellende elementen van de lijn moet worden\nberekend:\n− voor zijn normale maximumkracht en zijn herleide kracht in de elektrische hoogspanningsinstallaties\nvan 1e categorie;\n− voor zijn normale maximumkracht, zijn herleide kracht en zijn uitzonderlijke maximumkracht in de\nelektrische hoogspanningsinstallaties van 2e categorie."},{"id":"e14","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-5cfe9a0ecc7596d79f15260d","quote":"\"De windbelasting F, uitgedrukt in N, op de samenstellende elementen van de lijn wordt berekend voor zijn normale maximumkracht en zijn herleide kracht in de hoogspanningslijnen van 1e categorie."}],"actor":{"text":"The royal decree of 20 July 2026, which amends point d.10 of subsection 7.1.6.3 of AREI Book 3, a technical rule on the stability of overhead line supports. The article names no person who must act.","evidenceIds":["e3"]},"action":{"text":"Replaces the fourth paragraph of point d.10. The stability coefficient against overturning must still be at least 1.25 when the wind load is calculated for normal maximum force or reduced force. The separate minimum of 1.00 for exceptional maximum force is no longer in the text. The article also changes the Dutch wording of the first paragraph from \"must be calculated\" to \"is calculated\".","evidenceIds":["e1","e7","e4"]},"conditions":[{"text":"The coefficient is the sum of the counteracting moments divided by the overturning moment. The counteracting moments come from the weight of the whole and from the reactions of the ground that resist tilting of the foundations. Art. 28 does not change this definition.","evidenceIds":["e6","e5","e3"]},{"text":"The minimum applies in the case of the greatest overturning moment, with the wind load calculated for normal maximum force or reduced force.","evidenceIds":["e1"]},{"text":"Since the same date, points d.1 to d.10 apply only to supports of low-voltage overhead lines and of high-voltage overhead lines of the first category (art. 17).","evidenceIds":["e2"]},{"text":"New supports and changes to existing supports of second-category high-voltage lines follow the rules of good workmanship for their mechanical stability. Existing supports of those lines may follow the rules of good workmanship from the time they were installed.","evidenceIds":["e8","e9"]},{"text":"High voltage of the first category is above 1,000 V and up to 50,000 V alternating current; the second category is above 50,000 V.","evidenceIds":["e10"]}],"timing":[{"text":"Applies since 1 October 2026: the first day of the second month after the month of publication (10 August 2026).","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Stability coefficient against overturning: at least 1.25, within the scope of points d.1 to d.10 (low voltage and high voltage of the first category). The earlier text already had this value.","evidenceIds":["e1","e2","e6","e7"]},{"text":"Dropped: at least 1.00 when the wind load is calculated for exceptional maximum force. For high-voltage lines, the earlier point d.2 asked for a calculation at that force only for the second category; the new text of point d.2 (art. 20) no longer names it.","evidenceIds":["e7","e1","e13","e14"]}],"limitations":["The rule is about supports of overhead lines for the transmission and distribution of electricity (AREI Book 3, chapter 7.1). It is not about electrical installations in buildings or on construction sites.","Record lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7 holds the rule of art. 17. This record gives no coefficient for supports of second-category high-voltage lines.","The earlier text was read in version 05 of Book 3 (28 October 2024). The royal decree of 5 March 2023, which also changed Book 3, is not archived, and changes between that version and the decree of 20 July 2026 were not checked.","An official consolidated Book 3 with the text from 1 October 2026 is not archived. Whether a correction to the decree was published is UNKNOWN.","This record is not a design rule on its own. Design work needs the full text of Book 3 with its tables.","No executable rule. Empty collections do not imply absence.","Change on 24 December 2026: named the stability coefficient and its definition, the dropped minimum of 1.00, the scope of art. 17 and the start date of 1 October 2026."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e11","e12"],"note":"Art. 36, with publication in the Belgian Official Gazette of 10 August 2026. The Justel page shows 10 August 2026 as the start date, but that is the day of publication."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-90619c70-a9c9-454c-afb2-0fc26dcd3739

- inputSha256: `decd49cad19d811e1dcb7661184a34941bdc9d7564ce4a577455bec5874cfccc`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-8561c9d579ec47e868d24e1e (context), arei-amendment-royal-decree-2026-07-20/p-1733c44866731c63e4306ee3 (cited), arei-amendment-royal-decree-2026-07-20/p-e13d9cb3a07979bae0b41847 (context), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context), electrical-installations-book-3-2025-nl/p-163de6604b830f67bf4d09d3 (context), electrical-installations-book-3-2025-nl/p-e93ce65b2ae657aaaaac973b (cited), electrical-installations-book-3-2025-nl/p-78518074a30c1f232e1ecfe1 (context), arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20-gazette/p-d98e891945eb14fc361af3fe (cited), arei-amendment-royal-decree-2026-07-20-gazette/p-226a1e217a2fe787e9ba62ff (context), electrical-installations-book-3-2025-nl/p-528c294136df55aebbe1b2b4 (context), electrical-installations-book-3-2025-nl/p-ad0eb3901db285a83294aee8 (cited), electrical-installations-book-3-2025-nl/p-6fb4b40ba18b0e7e8222144c (cited), electrical-installations-book-3-2025-nl/p-6f4c67393bf7676b404aa15d (cited), arei-amendment-royal-decree-2026-07-20/p-5cca744d5272151192c9abab (context), arei-amendment-royal-decree-2026-07-20/p-5cfe9a0ecc7596d79f15260d (cited), arei-amendment-royal-decree-2026-07-20/p-2524cd2f109f4b3b3c2a05a5 (context), electrical-installations-book-3-2025-nl/p-f1ce09d63685d8c210626579 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90619c70-a9c9-454c-afb2-0fc26dcd3739","kind":"amendment","title":"AREI Book 3, point d.5 (royal decree of 20 July 2026, art. 23): one aerodynamic coefficient of 1.45 for conductors of overhead lines from 1 October 2026, without separate values for Z-shaped closed cables","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"- actieve geleiders, waakdraden en aardgeleiders:\nde waarde van de aerodynamische coëfficiënt bedraagt 1,45."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"het tweede streepje en de tabel 7.6. worden opgeheven;"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"de tabel 7.7. wordt vernummerd en wordt de tabel 7.6.;"},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"de tabel 7.8. wordt vernummerd en wordt de tabel 7.7."},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"Art. 23. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.5., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:"},{"id":"e6","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"1° de woorden \"Waarden van de aerodynamische coëfficiënt c bij:\" worden vervangen door de woorden \"De waarde van de aerodynamische coëfficiënt c:\";"},{"id":"e7","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"4° in de Nederlandse tekst van het derde streepje worden de woorden \"moeten worden gehanteerd\" vervangen door de woorden \"gehanteerd worden\";"},{"id":"e8","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."},{"id":"e9","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-e93ce65b2ae657aaaaac973b","quote":"1e categorie 1000 < U  50000\nHoogspanning\n2e categorie U > 50000"},{"id":"e10","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"arei-amendment-royal-decree-2026-07-20-gazette","passageId":"p-d98e891945eb14fc361af3fe","quote":"BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE"},{"id":"e12","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-ad0eb3901db285a83294aee8","quote":"de waarde van de aerodynamische coëfficiënt bedraagt 1,45 voor de actieve geleiders, waakdraden\nen aardgeleiders."},{"id":"e13","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-6fb4b40ba18b0e7e8222144c","quote":"Tabel 7.6. Waarden van de aërodynamische coëfficient voor de Z-vormige gesloten kabels\nKabel diameter d< 16 ≤ d < 22 ≤ d < 28 ≤ d < 31 ≤ d < 32 ≤ d 36 ≤\nin mm (d) 16 22 28 31 32 < 36 d\nDiepte groeven 0,8 0,8 0,7 0,7 0,6 0,5 0,5\nin mm\nAerodynamische 1,45 1,45 1,45 1,45 1,45 1,45 1,45\ncoëfficient voor\ndynamische\ndruk qmax. n\nAerodynamische 1,45 1,2 1,2 0,9 0,85 0,8 0,7"},{"id":"e14","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-5cfe9a0ecc7596d79f15260d","quote":"\"De windbelasting F, uitgedrukt in N, op de samenstellende elementen van de lijn wordt berekend voor zijn normale maximumkracht en zijn herleide kracht in de hoogspanningslijnen van 1e categorie."},{"id":"e15","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-6f4c67393bf7676b404aa15d","quote":"De Minister die de Energie onder zijn bevoegdheid heeft kan bij besluit andere waarden vastleggen\ndie moeten worden gehanteerd voor geleiders met een bijzondere structuur."}],"actor":{"text":"The royal decree of 20 July 2026, which amends point d.5 of subsection 7.1.6.3 of AREI Book 3, a technical rule for the calculation of overhead lines. The article names no person who must act.","evidenceIds":["e5"]},"action":{"text":"Keeps the aerodynamic coefficient of 1.45 for active conductors, guard wires and earth conductors of low-voltage lines and first-category high-voltage lines, and repeals the separate rule and table 7.6 for Z-shaped closed cables. It also renumbers tables 7.7 and 7.8 to 7.6 and 7.7, changes the introductory words, and changes the Dutch wording on values that the Minister may set for conductors with a special structure.","evidenceIds":["e1","e2","e3","e4","e6","e7","e12","e15","e8"]},"conditions":[{"text":"Since the same date, points d.1 to d.10 apply only to supports of low-voltage overhead lines and of high-voltage overhead lines of the first category (art. 17).","evidenceIds":["e8"]},{"text":"High voltage of the first category is above 1,000 V and up to 50,000 V alternating current; the second category is above 50,000 V.","evidenceIds":["e9"]}],"timing":[{"text":"Applies since 1 October 2026: the first day of the second month after the month of publication (10 August 2026).","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Aerodynamic coefficient of 1.45 for active conductors, guard wires and earth conductors, within the scope of points d.1 to d.10: low voltage and high voltage of the first category. The earlier text already set 1.45 for them.","evidenceIds":["e1","e8","e12"]},{"text":"The repealed table 7.6 gave Z-shaped closed cables 1.45 at normal maximum wind. At exceptional maximum wind it gave 1.45 to 0.7, lower as the cable is thicker. For first-category high-voltage lines, art. 20 of the same decree now requires a calculation only for normal maximum wind and reduced wind.","evidenceIds":["e13","e14"]}],"limitations":["The rule is about supports of overhead lines for the transmission and distribution of electricity (AREI Book 3, chapter 7.1). It is not about electrical installations in buildings or on construction sites.","New and changed supports of second-category high-voltage lines follow the rules of good workmanship (art. 17). This record gives no coefficient for them.","The Minister for Energy may set other values for conductors with a special structure. Whether such a decree exists is UNKNOWN.","The earlier text was read in version 05 of Book 3 (28 October 2024). The royal decree of 5 March 2023, which also changed Book 3, is not archived, and changes between that version and the decree of 20 July 2026 were not checked.","This record is not a design rule on its own. Design work needs the full text of Book 3 with its tables.","No executable rule. Empty collections do not imply absence.","Change on 24 December 2026: added the scope of art. 17, the effect on Z-shaped closed cables, the remaining points of art. 23 and the start date of 1 October 2026, and replaced a quotation with damaged characters."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e10","e11"],"note":"Art. 36, with publication in the Belgian Official Gazette of 10 August 2026. The Justel page shows 10 August 2026 as the start date, but that is the day of publication."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f

- inputSha256: `ff23eca0de5307fea54f3c98980b5445467272ab2fe421b93168799e8be7fef8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c3f613257eaab63d48fce4fa (context), flemish-energy-decree-2009/p-7acb51fee039c93c0d61c2e7 (cited), flemish-energy-decree-2009/p-6252877070c7aa6127bc6086 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f","kind":"obligation","title":"Flemish Energy Decree, art. 4.6.1 §2: a closed distribution network that goes beyond the own site may be laid only after authorisation by the Flemish Utilities Regulator, which counts as granted if the regulator does not decide within 60 days (90 after an extension)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De adviestermijn voor de betrokken netbeheerder bedraagt vijftien dagen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen na ontvangst van de aanvraag."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"Als de Vlaamse Nutsregulator oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de Vlaamse Nutsregulator aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"Bij gebrek aan beslissing binnen de voormelde termijn, wordt de toelating geacht stilzwijgend te zijn verleend."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator hanteert hierbij de criteria zoals vermeld in artikel 1.1.3, 56°/2, en houdt ook rekening met de risico's inzake inefficiëntie, de risico's inzake veiligheid, de impact op de nettarieven, de waarborg van de rechten van afnemers, de eventuele weigering van aansluiting op het net door de betrokken netbeheerder of een gebrek aan aanbod tot aansluiting of toegang op het net tegen redelijke economische of technische voorwaarden."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator kan de toelating opheffen zodra wordt vastgesteld dat niet meer aan de criteria van artikel 1.1.3, 56°/2, is voldaan."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"Als door de aanleg van een gesloten distributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De procedure kan door de beheerder van het gesloten distributienet pas worden aangevat als de toelating van de Vlaamse Nutsregulator, vermeld in het eerste lid, verworven is."}],"actor":{"text":"Applicant that wants to lay a closed distribution network beyond its own site","evidenceIds":["e1","e4"]},"action":{"text":"Obtain authorisation from the Flemish Utilities Regulator before the network is laid. The regulator asks the network operator concerned for advice.","evidenceIds":["e1"]},"conditions":[{"text":"The closed distribution network goes beyond the boundaries of the own site.","evidenceIds":["e1"]},{"text":"The network meets the criteria for a closed distribution network in article 1.1.3, 56°/2. The regulator also weighs inefficiency, safety, the effect on grid tariffs, the rights of customers, and any refusal or lack of a reasonable offer for connection or access by the network operator.","evidenceIds":["e7"]},{"text":"If the network must cross public domain or a municipal road, the procedure and conditions of articles 4.1.27 and 4.1.28 apply as well. That procedure can start only once this authorisation has been obtained.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"If the regulator does not decide in time, the authorisation is deemed to be granted tacitly. No express decision is then needed.","evidenceIds":["e6","e3","e4"]}],"timing":[{"text":"The authorisation is needed before the network is laid.","evidenceIds":["e1"]},{"text":"The regulator decides within 60 days after it receives the application.","evidenceIds":["e3"]},{"text":"If the application is hard to assess in time, the regulator can tell the applicant that the term becomes 90 days instead of 60. It must give its reasons.","evidenceIds":["e4","e5"]},{"text":"The network operator concerned has 15 days to give its advice.","evidenceIds":["e2"]},{"text":"The regulator can withdraw the authorisation as soon as it finds that the criteria of article 1.1.3, 56°/2 are no longer met.","evidenceIds":["e8"]}],"limitations":["A closed distribution network distributes electricity or natural gas within a geographically defined industrial or commercial location, or a location with shared services. It serves no household customers, except incidentally, and meets one of two further requirements: integrated operation or production process of the users for technical or safety reasons, or mainly supplying the owner or operator of the network and its linked companies (article 1.1.3, 56°/2).","A closed distribution network on the own site needs no authorisation, only prior notification to the regulator (article 4.6.1 §1).","The text does not name who must apply; it speaks of the applicant. A contractor that lays the network for a customer should check that the authorisation exists, or that the term has passed without a decision, before it starts.","The regulator can set further rules on notification, grant and withdrawal (article 4.6.1 §3). Those rules are not archived, so what a complete application must contain, and what happens to the term if it is incomplete, is UNKNOWN.","This authorisation is not an environmental permit and not a domain authorisation.","The start date is the version date of the archived Codex Vlaanderen text. The act that set this version was not checked.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Change on 24 December 2026: Added the decision and advice terms, the tacit authorisation, the assessment criteria, the withdrawal, the extra step for public domain and the start date, and settled the open notes on them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e3","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.6.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d4df1852-dff6-481a-b5a2-6c8e9a1d86f7

- inputSha256: `5ec68258c3af3f8103e34c9a4d73ab38deaf03df42fc6ac0ab2e2d17e3dcd1ae`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-927258782300066d2303876b (context), flemish-energy-decree-2009/p-83e0d08655584ec53710c2f2 (cited), flemish-energy-decree-2009/p-529410c9bf64c567f14a77e5 (context), flemish-energy-decree-2009/p-6252877070c7aa6127bc6086 (context), flemish-energy-decree-2009/p-44849e3efcb7c61a2f614a21 (cited), flemish-energy-decree-2009/p-6a16ab1ee73d81c9cefec5a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4df1852-dff6-481a-b5a2-6c8e9a1d86f7","kind":"prohibition","title":"Flemish Energy Decree, art. 4.6.4, third paragraph: the operator of a closed distribution network may not own, develop, manage or operate charging points for electric vehicles, except private ones only for its own use or if the regulator has exempted it (art. 4.6.1 §4, 5°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"Gesloten distributienetbeheerders mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen verbruik bestemd zijn."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-44849e3efcb7c61a2f614a21","versionId":"1507377","versionStart":"2025-01-01","quote":"§4. De Vlaamse Nutsregulator kan de beheerders van een gesloten distributienet van elektriciteit ontheffen van de plicht om de volgende taken en verplichtingen te vervullen. Dergelijke ontheffing wordt toegekend indien het gesloten distributienet van elektriciteit is gemeld conform paragraaf 1 of is toegelaten conform paragraaf 2:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-44849e3efcb7c61a2f614a21","versionId":"1507377","versionStart":"2025-01-01","quote":"5° de vereiste om geen oplaadpunten voor elektrische voertuigen te bezitten, te ontwikkelen, te beheren of te exploiteren, vermeld in artikel 4.6.4, derde lid;"}],"actor":{"text":"Operator of a closed distribution network","evidenceIds":["e1"]},"action":{"text":"Must not own, develop, manage or operate charging points for electric vehicles.","evidenceIds":["e1"]},"exceptions":[{"text":"Private charging points that the operator itself owns and that are intended only for its own consumption are allowed.","evidenceIds":["e1"]},{"text":"The Flemish Utilities Regulator may exempt the operator of a closed distribution network for electricity from this prohibition. The exemption is granted if the network was notified under article 4.6.1 §1 (network on the operator's own site) or authorised under §2 (network beyond the own site).","evidenceIds":["e2","e3"]}],"limitations":["The rule addresses the operator of a closed distribution network. A company that only builds or maintains such a network, or that only takes energy from it, is not addressed by it. Article 1.1.3, 56°/2 of the Energy Decree defines the network: it distributes electricity or natural gas within a geographically defined industrial or commercial location, or a location with shared services, serves no household customers except incidentally, and meets one of two further requirements (integrated operation or production process of the users, or mainly supplying the owner or operator of the network and its linked companies).","The text says that the regulator may exempt, and then that the exemption is granted if the network was notified or authorised. It does not say that the exemption applies automatically. The regulator's procedure and decisions are not archived, so whether a given operator is exempted is UNKNOWN.","The exemption of article 4.6.1 §4 is for electricity networks. Article 4.6.1 §5, on natural gas networks, does not list this prohibition.","A company with charging points on a site that is not a closed distribution network is not covered by this prohibition.","The start date is the version date of the archived Codex Vlaanderen text. The act that set this version was not checked.","Split on 24 December 2026 from lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4; this record states only the ban on charging points for electric vehicles for the operator of a closed distribution network.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.6.1, the latest version start among the quoted passages. An earlier version may have applied before this date. The archived version of article 4.6.4, which holds the prohibition, starts on 7 June 2021."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4","evidenceIds":["e1"],"note":"Atomic successor: the ban on charging points for electric vehicles for the operator of a closed distribution network."}]}
```

## lk-f2e10be3-5150-4a3e-9cf2-701cf0181448

- inputSha256: `96e20625079b80ab18d2e74bb6b314802755b99bc41822cce63e1339e539cdb9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3b2c95046670002285af0e04 (context), flemish-energy-decree-2009/p-a5f6bb7c19b6c336645e7c0b (cited), flemish-energy-decree-2009/p-78bd27882ef3bd0999971848 (context), flemish-energy-decree-2009/p-c3f8db692afae375b98edef8 (cited), flemish-energy-decree-2009/p-a8dac971950db921e6e7e752 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2e10be3-5150-4a3e-9cf2-701cf0181448","kind":"reference","title":"Flemish Energy Decree, art. 4.1.23 §3: the network operator may lay electricity lines or natural gas pipes over or under undeveloped private land if the Flemish Government has decided, for that case, that this is of public utility, and after two months' notice","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-c3f8db692afae375b98edef8","versionId":"1445178","versionStart":"2022-04-09","quote":"Behalve in hoogdringende gevallen waarbij de veiligheid imminent in het gedrang komt, mogen de werken, vermeld in paragraaf 1 tot en met 3/1, door de netbeheerder pas worden aangevangen na de rechtstreekse voorafgaande kennisgeving met een aangetekende brief aan de belanghebbende eigenaars, huurders, pachters, domeinbeheerder en iedere andere houder van een zakelijk recht op het bewuste onroerend goed. Die kennisgeving vindt minstens twee maanden voor de geplande start van de werken plaats."}],"actor":{"text":"Network operator (electricity or natural gas)","evidenceIds":["e1"]},"action":{"text":"May lay the electricity lines or natural gas pipes over or under the undeveloped private land, supervise them and carry out the necessary maintenance and repairs.","evidenceIds":["e2","e1"]},"conditions":[{"text":"The Flemish Government has decided, case by case, that laying these lines or pipes is of public utility. The conditions it sets in that decision apply.","evidenceIds":["e2","e1"]},{"text":"The land is private and undeveloped.","evidenceIds":["e2"]},{"text":"The network operator first gives notice directly by registered letter to the owners, tenants, leaseholders and domain manager concerned and to every other holder of a real right in the property.","evidenceIds":["e3"]}],"exceptions":[{"text":"The prior notice is not required in urgent cases where safety is in imminent danger.","evidenceIds":["e3"]}],"timing":[{"text":"The notice is given at least two months before the planned start of the works; the works may start only after it.","evidenceIds":["e3"]}],"limitations":["The right belongs to the network operator (article 1.1.3, 90° of the Energy Decree: the operator of an electricity or natural gas distribution network or of the local electricity transport network). A contractor does not get a right of access of its own from this text.","No decision of the Flemish Government for an individual case is archived. Whether one exists for a given plot, and on which conditions, is UNKNOWN.","The owner keeps the right to fence, demolish, alter, repair and build (article 4.1.25). On a request made at least six months before the planned works, the network operator removes, moves or adapts lines that are in the way. It bears the cost, but may recover it if the works have not started within three years after the request.","Article 4.1.24 §1 on compensation names the rights of article 4.1.23 §1, 1° and §3/1, not those of §3. Any compensation for §3 has to come from the Government decision or another rule; this was not checked.","The start date is the version date of the archived Codex Vlaanderen text. The act that set this version was not checked.","Split on 24 December 2026 from lk-380869e8-7604-4f99-88ca-de90b0932d39; this record states only the right of the network operator to lay lines or pipes over or under undeveloped private land (§3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-09","evidenceIds":["e2","e1","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.1.23, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-380869e8-7604-4f99-88ca-de90b0932d39","evidenceIds":["e2"],"note":"Atomic successor: the right of the network operator to lay lines or pipes over or under undeveloped private land (§3)."}]}
```

## lk-fcf9a78d-f55b-4a0e-8b88-bc47d828e364

- inputSha256: `0fdce879dd79e6b8303beb182b58a11a8622acdabc222602945c30750e9d7c21`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-ecdc97e70d28a2591f55cf0d (context), flemish-energy-decree-2010/p-a07e59abe6ce6a257cf4663e (cited), flemish-energy-decree-2010/p-a516c142be9f0ba47cdf26b0 (context), flemish-energy-decree-2009/p-3b2c95046670002285af0e04 (context), flemish-energy-decree-2009/p-a5f6bb7c19b6c336645e7c0b (cited), flemish-energy-decree-2009/p-78bd27882ef3bd0999971848 (context), flemish-energy-decree-2009/p-c3f8db692afae375b98edef8 (cited), flemish-energy-decree-2009/p-a8dac971950db921e6e7e752 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fcf9a78d-f55b-4a0e-8b88-bc47d828e364","kind":"reference","title":"Flemish Energy Decree, art. 4.1.23 §3/1 and Energy Decision, art. 3.1.41/1: the distribution network operator may place a grid installation in or on private property only if five conditions are all met (such as no suitable public space and failed attempts to agree with owners), and after two months' notice","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-a07e59abe6ce6a257cf4663e","versionId":"1508056","versionStart":"2024-07-05","quote":"Als voor de uitoefening van de taken van de distributienetbeheerder, vermeld in artikel 4.1.6 van het Energiedecreet van 8 mei 2009, de plaatsing van een installatie die deel uitmaakt van het elektriciteits- of aardgasdistributienet vereist is, is het voor de distributienetbeheerder onder de volgende cumulatieve voorwaarden van algemeen nut om een installatie in of op een privaat onroerend goed te plaatsen overeenkomstig artikel 4.1.23, §3/1 van het Energiedecreet van 8 mei 2009, voor zolang als dit voor de noodwendigheden van het distributienet vereist is:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:\n1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;\n2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;\n3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-a07e59abe6ce6a257cf4663e","versionId":"1508056","versionStart":"2024-07-05","quote":"1° er is in de omgeving van het privaat onroerend goed geen ruimte beschikbaar die voldoet aan de technische en operationele vereisten voor de installatie van de distributienetbeheerder op het openbaar domein van de gemeenten die enerzijds volledig of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn van de distributienetbeheerder, noch op de gemeentewegen, of er zijn gegronde redenen waarom dit openbaar domein niet in aanmerking komt;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-a07e59abe6ce6a257cf4663e","versionId":"1508056","versionStart":"2024-07-05","quote":"2° er is in de omgeving van het privaat onroerend goed geen ruimte beschikbaar die voldoet aan de technische en operationele vereisten van de distributienetbeheerder op het openbaar domein dat wordt beheerd door een andere domeinbeheerder dan de gemeenten die enerzijds volledig of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn van de distributienetbeheerder, of de distributienetbeheerder heeft voor deze ruimte niet de vereiste domeintoelating gekregen van die domeinbeheerder;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-a07e59abe6ce6a257cf4663e","versionId":"1508056","versionStart":"2024-07-05","quote":"3° de distributienetbeheerder heeft voldoende redelijke pogingen ondernomen, wat de distributienetbeheerder kan staven aan de hand van aangetekende schrijvens, om in de omgeving van het privaat onroerend goed die voldoet aan de technische en operationele vereisten van de distributienetbeheerder een minnelijk akkoord te sluiten over een aankoop of de verkrijging van een ander zakelijk gebruiksrecht op een privaat onroerend goed tegen aanvaardbare economische voorwaarden, maar die pogingen hebben niet geleid tot dergelijk minnelijk akkoord;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-a07e59abe6ce6a257cf4663e","versionId":"1508056","versionStart":"2024-07-05","quote":"4° de distributienetbeheerder heeft niet de mogelijkheid om met toepassing van artikel 75 van het decreet van 25 april 2014 betreffende de omgevingsvergunning een installatie in of op een privaat onroerend goed te plaatsen naar aanleiding van nieuwbouwprojecten, verkavelingen, bedrijventerreinen, bedrijvencomplexen, groepsbouw of de oprichting van een appartementsgebouw;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-a07e59abe6ce6a257cf4663e","versionId":"1508056","versionStart":"2024-07-05","quote":"5° de distributienetbeheerder motiveert op voldoende en redelijke wijze dat:\na) de installatie noodzakelijk is voor de uitoefening van zijn taken, vermeld in artikel 4.1.6 van het Energiedecreet van 8 mei 2009. Dat wordt bewezen aan de hand van objectieve elementen;\nb) de reden waarom het plaatsen van een installatie het meest aangewezen is op het private onroerend goed in kwestie. Dat wordt bewezen aan de hand van technische, operationele, financiële en veiligheidsargumenten."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-c3f8db692afae375b98edef8","versionId":"1445178","versionStart":"2022-04-09","quote":"Behalve in hoogdringende gevallen waarbij de veiligheid imminent in het gedrang komt, mogen de werken, vermeld in paragraaf 1 tot en met 3/1, door de netbeheerder pas worden aangevangen na de rechtstreekse voorafgaande kennisgeving met een aangetekende brief aan de belanghebbende eigenaars, huurders, pachters, domeinbeheerder en iedere andere houder van een zakelijk recht op het bewuste onroerend goed. Die kennisgeving vindt minstens twee maanden voor de geplande start van de werken plaats."}],"actor":{"text":"Distribution network operator (electricity or natural gas)","evidenceIds":["e1"]},"action":{"text":"May place an installation that is part of the electricity or natural gas distribution network in or on private property, supervise it and carry out the necessary maintenance and repairs.","evidenceIds":["e2","e3","e1"]},"conditions":[{"text":"The installation is needed for the tasks of the distribution network operator (article 4.1.6 of the Energy Decree). All the conditions below are met together.","evidenceIds":["e2","e1"]},{"text":"No suitable space is available nearby on municipal roads or on the public domain of the municipalities that are shareholders of the operator, or there are well-founded reasons why that public domain cannot be used.","evidenceIds":["e4"]},{"text":"No suitable space is available nearby on public domain managed by another body, or that body did not give the domain authorisation.","evidenceIds":["e5"]},{"text":"The operator made enough reasonable attempts, which it can prove with registered letters, to agree on a purchase or another real right of use on suitable private property nearby on acceptable economic terms, and these attempts failed.","evidenceIds":["e6"]},{"text":"The operator cannot place the installation through article 75 of the decree of 25 April 2014 on the environmental permit (charges attached to a permit) on the occasion of new-build projects, land subdivisions, business parks, business complexes, group housing or the building of a block of flats.","evidenceIds":["e7"]},{"text":"The operator gives sufficient and reasonable grounds that the installation is necessary for its tasks and why this property is the most suitable place.","evidenceIds":["e8"]},{"text":"The network operator first gives notice directly by registered letter to the owners, tenants, leaseholders and domain manager concerned and to every other holder of a real right in the property.","evidenceIds":["e9"]}],"exceptions":[{"text":"The prior notice is not required in urgent cases where safety is in imminent danger.","evidenceIds":["e9"]}],"timing":[{"text":"The notice is given at least two months before the planned start of the works; the works may start only after it.","evidenceIds":["e9"]},{"text":"The public utility lasts for as long as the needs of the distribution network require the installation.","evidenceIds":["e1"]}],"limitations":["The right belongs to the network operator (article 1.1.3, 90° of the Energy Decree: the operator of an electricity or natural gas distribution network or of the local electricity transport network). A contractor does not get a right of access of its own from this text.","The Energy Decision gives these cases only for the distribution network operator. For the operator of the local electricity transport network no such case was found in the archived text.","Compensation: under article 4.1.24 §§1 and 4 the operator compensates the owner and any tenant, leaseholder or other holder of a real right by amicable agreement for the disadvantage that may follow from §3/1. Without an agreement the dispute goes to the justice of the peace.","Unlike for lines on undeveloped land, article 4.1.25 does not protect the owner's right to fence, demolish, alter, repair or build against the rights of §3/1. A company that plans building works at such an installation should settle this with the operator first.","The start date is the version date of the archived Codex Vlaanderen text. The act that set this version was not checked.","Split on 24 December 2026 from lk-380869e8-7604-4f99-88ca-de90b0932d39; this record states only the right of the distribution network operator to place installations in or on private property (§3/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-05","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.1.41/1 of the Energy Decision, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-380869e8-7604-4f99-88ca-de90b0932d39","evidenceIds":["e2"],"note":"Atomic successor: the right of the distribution network operator to place installations in or on private property (§3/1)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-927258782300066d2303876b (context by lk-0db511a2-727e-41f5-b144-526c6d900ecc, lk-589faf0f-8db4-4d20-95f9-9790de51c98f, lk-d4df1852-dff6-481a-b5a2-6c8e9a1d86f7)

```text
De aanbieders van energiediensten, dienstverleners van flexibiliteit en aggregatoren verwerken technische gegevens, relationele gegevens en meetgegevens, waartoe zij via de netbeheerder of zijn werkmaatschappij overeenkomstig artikel 4.1.22/5 toegang hebben, met het oog op klantbeheer en het aanbieden van diensten.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, zijn de aanbieders van energiediensten de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-83e0d08655584ec53710c2f2 (cited by lk-0db511a2-727e-41f5-b144-526c6d900ecc, lk-589faf0f-8db4-4d20-95f9-9790de51c98f, lk-d4df1852-dff6-481a-b5a2-6c8e9a1d86f7)

```text
De beheerder van een gesloten distributienet kan activiteiten inzake levering of productie van elektriciteit en aardgas ondernemen, mits zijn net minder dan 100 000 achterliggende afnemers bedient.
Gesloten distributienetbeheerders mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren.
Gesloten distributienetbeheerders mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen verbruik bestemd zijn.
```

### flemish-energy-decree-2009 p-529410c9bf64c567f14a77e5 (context by lk-0db511a2-727e-41f5-b144-526c6d900ecc, lk-589faf0f-8db4-4d20-95f9-9790de51c98f, lk-d4df1852-dff6-481a-b5a2-6c8e9a1d86f7)

```text
De beheerder van het gesloten distributienet onthoudt zich van elke vorm van discriminatie tussen aardgasinvoerders, evenwichtsverantwoordelijken, bevrachters, leveranciers, aanbieders van energiediensten met inbegrip van aggregatoren en dienstverleners van flexibiliteit, tussenpersonen, achterliggende netgebruikers en categorieën van achterliggende netgebruikers.
```

### flemish-energy-decree-2009 p-1d66bafffb7190909ca0425c (context by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
§ 1. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan natuurlijke personen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen, kunnen maximaal 100 % van de in aanmerking komende kosten bedragen.
```

### flemish-energy-decree-2009 p-ae08539b4afa946bf68373d8 (cited by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
§ 2. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan kleine of middelgrote ondernemingen, kunnen maximaal 50 % van de in aanmerking komende kosten bedragen.
Als de onderneming een grote onderneming is, kunnen die tegemoetkomingen maximaal 40 % van de in aanmerking komende kosten bedragen.
De Vlaamse Regering past die maximumpercentages aan overeenkomstig de percentages die opgenomen zijn in de Europese kaderregeling inzake staatssteun ten behoeve van het milieu.
Alleen de extra investeringen die noodzakelijk zijn voor het verwezenlijken van de milieudoeleinden worden in aanmerking genomen, exclusief de voordelen van een eventuele capaciteitsverhoging, de kostenbesparingen gedurende de eerste vijf jaar van de gebruiksduur van de investeringen en de extra bijproducten gedurende diezelfde periode. Gestrande kosten komen niet in aanmerking.
```

### flemish-energy-decree-2009 p-2810816b518b890a08cd77e2 (context by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel.
De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-ce32ac96281cee46b8ea16df (context by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
§ 2. De Vlaamse Regering bepaalt de nadere regels van de oproep, en de nadere regels voor de monitoring en de bekendmaking van de resultaten van de marktintroductieprojecten.
```

### flemish-energy-decree-2009 p-9f124988ab0396b28cfffa2f (cited by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
De Vlaamse Regering beperkt de tegemoetkomingen in elk individueel geval dusdanig dat de cumulatie van de tegemoetkomingen die ter uitvoering van deze titel worden gegeven, met de overheidssteun die op grond van andere regelgevingen wordt toegekend, de maximale tegemoetkomingspercentages in artikel 8.7.2 niet overschrijdt.
```

### flemish-energy-decree-2009 p-64df17611362610e20d49c07 (context by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
Als er voor een gebouw volgens artikel 11.1.1, § 2, EPB-eisen gelden is de eigenaar van het gebouw de aangifteplichtige.
```

### flemish-energy-decree-2010 p-a1227713a1370f5d9372cfe3 (context by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
§1. Overeenkomstig artikel 8.7.2, §2, derde lid van het Energiedecreet van 8 mei 2009 worden de maximumpercentages voor tegemoetkomingen aan ondernemingen, vermeld in artikel 8.7.2, §2, van het voormelde decreet aangepast aan de Europese kaderregeling voor staatssteun ten behoeve van het milieu.
```

### flemish-energy-decree-2010 p-0adcc1c07d759bae56b9c51c (cited by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
§2. In afwijking van artikel 8.7.2, § 2, eerste en tweede lid van het Energiedecreet van 8 mei 2009, kunnen de tegemoetkomingen voor de verbetering van de energie- en milieuprestaties van gebouwen die ter uitvoering van titel VIII van het voormelde decreet worden toegekend maximaal 30% van de in aanmerking komende kosten bedragen.
In afwijking van het eerste lid bedraagt de steunintensiteit ten hoogste 25% als de investering bestaat in de installatie of vervanging van maar één type onderdeel van een gebouw als vermeld in artikel 2, punt 9, van richtlijn 2010/31/EU.
In afwijking van het eerste en tweede lid kan de steunintensiteit niet meer bedragen dan 15% van de in aanmerking komende kosten als de investering bestaat in de installatie of vervanging van maar één type onderdeel van een gebouw als vermeld in artikel 2, punt 9, van richtlijn 2010/31/EU, en niet meer dan 20% in alle andere gevallen, als de steun wordt verleend voor investeringen in gebouwen om te voldoen aan minimumnormen voor energieprestaties die als Unienormen zoals vermeld in punt 4.2.4.2 van de Europese Richtsnoeren staatssteun ten behoeve van klimaat, milieubescherming en energie 2022 (2022/C 80/01) kwalificeren, en de steun wordt verleend minder dan achttien maanden voor de inwerkingtreding van die Unienormen.
Voor steun voor het verbeteren van de energieprestaties van bestaande gebouwen kan de steunintensiteit met 15 procentpunten worden verhoogd als de verbeteringen van de energieprestaties resulteren in een daling van de vraag naar primaire energie met ten minste 40%. De voormelde verhoging van de steunintensiteit geldt niet als het project, hoewel het de vraag naar primaire energie met 40% of meer doet dalen, de energieprestaties van het gebouw niet verder verbetert dan het niveau dat wordt voorgeschreven door minimumnormen voor energieprestaties die als Unienormen zoals vermeld in punt 4.2.4.2 van de Europese Richtsnoeren staatssteun ten behoeve van klimaat, milieubescherming en energie 2022 (2022/C 80/01) kunnen worden aangemerkt en die Unienormen binnen minder dan achttien maanden te rekenen van de datum van de steunaanvraag van kracht worden.
De steunintensiteit kan voor de verbetering van de energie- en milieuprestaties van gebouwen met 20 procentpunten worden verhoogd voor steun aan kleine ondernemingen of met 10 procentpunten voor steun aan middelgrote ondernemingen.
De steunintensiteit kan met 15 procentpunten worden verhoogd voor investeringen in steungebieden die voldoen aan de voorwaarden van artikel 107, lid 3, punt a), van het Verdrag betreffende de werking van de Europese Unie, en met 5 procentpunten voor investeringen in steungebieden die voldoen aan de voorwaarden van artikel 107, lid 3, punt c), van het voormelde verdrag.
```

### flemish-energy-decree-2010 p-a1aa2e84f527437f3e7728db (cited by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
§3. In afwijking van artikel 8.7.2, §2, eerste en tweede lid, van het Energiedecreet van 8 mei 2009, worden voor tegemoetkomingen voor de reductie en verwijdering van broeikasgasemissies, die ter uitvoering van titel VIII van het voormelde decreet worden toegekend, de regels voor de evenredigheid van de steun, vermeld in punt 4.1.3.5 van de Richtsnoeren staatssteun ten behoeve van klimaat, milieubescherming en energie 2022 (2022/C 80/01) in acht genomen.
```

### flemish-energy-decree-2010 p-f160816f90d0a736ae0cac30 (cited by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
§4. In afwijking van artikel 8.7.2, §2, eerste en tweede lid, van het Energiedecreet van 8 mei 2009, worden voor tegemoetkomingen ten behoeve van stadsverwarming en stadskoeling die ter uitvoering van titel VIII van het voormelde decreet worden toegekend, de regels voor de evenredigheid van de steun, vermeld in punt 4.10.4 van de Richtsnoeren staatssteun ten behoeve van klimaat, milieubescherming en energie 2022 (2022/C 80/01) in acht genomen.
```

### flemish-energy-decree-2010 p-c6d3f98ed4390595b6caeb72 (context by lk-2b7a85b3-4b7a-431c-bb8d-24b4a45391af)

```text
§ 1 De ontvankelijke steunaanvragen worden door het VEKA individueel getoetst aan de hierna volgende criteria :
1° ...
2° de kwaliteit van het plan van aanpak en de projectplanning;
3° de deskundigheid en opgedane kennis van de promotor en de betrokken partners met betrekking tot energetische renovatie van noodkoopwoningen, evenals de manier waarop de samenwerking tussen de partners wordt georganiseerd;
4° ...
5° ...
6° ...
7° ...
```

### flemish-energy-decree-2009 p-6252877070c7aa6127bc6086 (context by lk-589faf0f-8db4-4d20-95f9-9790de51c98f, lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f, lk-d4df1852-dff6-481a-b5a2-6c8e9a1d86f7)

```text
§3. De Vlaamse Nutsregulator kan de nadere modaliteiten vastleggen voor de melding, de toekenning en de opheffing van de toelating, onverminderd wat bepaald is in paragraaf 2, eerste lid.
```

### flemish-energy-decree-2009 p-44849e3efcb7c61a2f614a21 (cited by lk-589faf0f-8db4-4d20-95f9-9790de51c98f, lk-d4df1852-dff6-481a-b5a2-6c8e9a1d86f7)

```text
§4. De Vlaamse Nutsregulator kan de beheerders van een gesloten distributienet van elektriciteit ontheffen van de plicht om de volgende taken en verplichtingen te vervullen. Dergelijke ontheffing wordt toegekend indien het gesloten distributienet van elektriciteit is gemeld conform paragraaf 1 of is toegelaten conform paragraaf 2:
1° de vereiste om de energie die ze gebruiken om energieverliezen te dekken en om in de niet-frequentiegerelateerde ondersteunende diensten in hun systeem te voorzien, te kopen volgens transparante, niet-discriminerende en marktgebaseerde procedures, vermeld in artikel 4.6.3, eerste lid, 14° ;
2° de vereiste dat de Vlaamse Nutsregulator de tarieven of de methodes om ze te berekenen, vermeld in artikel 4.6.10, tweede lid, goedkeurt vóór ze in werking treden;
3° de vereiste om flexibiliteitsdiensten te kopen, vermeld in artikel 4.6.3, eerste lid, 15° ;
4° de vereiste om het gesloten distributienet te ontwikkelen op basis van een investeringsplan, vermeld in artikel 4.6.3, eerste lid, 16° ;
5° de vereiste om geen oplaadpunten voor elektrische voertuigen te bezitten, te ontwikkelen, te beheren of te exploiteren, vermeld in artikel 4.6.4, derde lid;
6° de vereiste om geen elektriciteitsopslagfaciliteiten te bezitten, te ontwikkelen, te beheren of te exploiteren, vermeld in artikel 4.6.4, tweede lid.
```

### flemish-energy-decree-2009 p-6a16ab1ee73d81c9cefec5a6 (context by lk-589faf0f-8db4-4d20-95f9-9790de51c98f, lk-d4df1852-dff6-481a-b5a2-6c8e9a1d86f7)

```text
§5. De Vlaamse Nutsregulator kan de beheerders van een gesloten distributienet van aardgas ontheffen van de plicht om de volgende taken en verplichtingen te vervullen. Dergelijke ontheffing wordt toegekend indien het gesloten distributienet van aardgas is gemeld conform paragraaf 1 of is toegelaten conform paragraaf 2:
1° de vereiste dat de Vlaamse Nutsregulator de tarieven of de methodes om ze te berekenen, vermeld in artikel 4.6.10, tweede lid, goedkeurt vóór ze in werking treden;
2° de vereiste om het gesloten distributienet te ontwikkelen op basis van een investeringsplan, vermeld in artikel 4.6.3, eerste lid, 16°.
```

### arei-amendment-royal-decree-2026-07-20 p-7424b8cb0225f1f5d562c4dd (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 27. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.9., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "Houten palen moeten voldoen aan" vervangen door de woorden "Houten palen voldoen aan" en worden de woorden "moeten houten palen berekend worden" vervangen door de woorden "worden houten palen berekend".
```

### arei-amendment-royal-decree-2026-07-20 p-b6db403200fb7de955e2c989 (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 28. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.10., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de Nederlandse tekst, eerste alinea, worden de woorden "moet berekend worden" vervangen door de woorden "wordt berekend";
2° de vierde alinea wordt vervangen als volgt:
"In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide kracht.".
```

### arei-amendment-royal-decree-2026-07-20 p-7da455f2ad6172d83b58a7a5 (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 29. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt d.11. opgeheven.
```

### arei-amendment-royal-decree-2026-07-20 p-c6150b9715ee7f61d4ea7bac (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 16. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt c.3. aangevuld met een derde streepje, luidende:
"- bij gebruik van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-023941382c71827971e97f83 (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 17. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, worden vóór het punt d.1. drie alinea's ingevoegd, luidende:
"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie.
De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit.
In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit.".
```

### arei-amendment-royal-decree-2026-07-20 p-43a419b99cb925f7dee013ed (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 18. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.1., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten berekend worden" vervangen door de woorden "worden berekend".
```

### electrical-installations-book-3-2025-nl p-f3582fc9841b941f41f82390 (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
• voor gewone ruwe bouten: 2 maal de hierboven bepaalde schuifspanning.
Voor de met enkelvoudige afschuiving belaste bouten moeten de hierboven voorgeschreven
grenswaarden voor de gemiddelde druk op het diametrale contactoppervlak met 1/5
verminderd worden.
− Gelaste verbindingen moeten, voor de hoogste kracht waaraan zij worden onderworpen, een
veiligheidscoëfficiënt hebben die ten opzichte van hun trekweerstand ten minste gelijk is
aan 3 wanneer de kracht in het metaal van de verbonden staven berekend wordt met één
van de toegelaten spanningen.
d.7.2. Bij hoogspanning
De Minister die Energie onder zijn bevoegdheid heeft bepaalt bij besluit de berekeningswijze
van de samenstellende delen voor hoogspanningslijnen van 2e categorie met vakwerkpylonen.
d.8. Palen in gewapend beton
d.8.1. Algemeenheden
Palen in gewapend beton moeten voldoen aan de veiligheidsvoorschriften die voorkomen in de
desbetreffende, door de Koning gehomologeerde, norm of beantwoorden aan bepalingen die ten
minste een gelijkwaardig veiligheidsniveau bieden als dit bepaald in deze norm.
d.8.2. Bij hoogspanning
De hoogspanningslijnen van 2e categorie met een nominale spanning die niet groter is dan 70 kV
worden, voor wat betreft de windbelasting, gelijkgesteld met hoogspanningslijnen van 1e
categorie.
```

### electrical-installations-book-3-2025-nl p-5cdbb51bf76a0e6569c83a70 (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
d.9. Houten palen
Houten palen moeten voldoen aan de veiligheidsvoorschriften die voorkomen in de desbetreffende, door
de Koning gehomologeerde, norm of beantwoorden aan bepalingen die ten minste een gelijkwaardig
veiligheidsniveau bieden als dit bepaald in deze norm. Ten aanzien van de breukbelasting moeten houten
palen berekend worden met een veiligheidscoëfficiënt van 3,5.
d.10. Stabiliteit tegen omvallen
De stabiliteit van steunen tegen omvallen moet berekend worden rekening houdend met het grootste
kipmoment en met de voor de stabiliteit gunstig tegenwerkende momenten.
Die tegenwerkende momenten worden bepaald door:
− het gewicht van het geheel;
− de reacties van de gronden die het kantelen van de funderingen tegenwerken.
De stabiliteitscoëfficiënt tegen omkantelen is de verhouding tussen de som van de tegenwerkende
momenten en het kantelmoment.
In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan:
− 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide
kracht;
− 1,00 wanneer de windbelasting berekend is voor zijn uitzonderlijke maximumkracht.
d.11. Verankerings- en eindsteunen
De berekening van de mechanische stabiliteit van de verankerings- en eindsteunen moet bovendien
rekening houden met hun meer specifieke functie.
```

### electrical-installations-book-3-2025-nl p-de6b702bcbb263318d0de40c (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
TRANSMISSIE EN DISTRIBUTIE − DEEL 7 BIJZONDERE INSTALLATIES EN RUIMTEN | 208
BOEK 3 INSTALLATIES VOOR TRANSMISSIE EN DISTRIBUTIE VAN ELEKTRISCHE ENERGIE
Onderafdeling 7.1.6.4. Mechanische weerstand en diëlektrische eigenschappen van
isolatoren en isolatorkettingen
a. Algemeenheden
Wat betreft hun mechanische weerstand en hun diëlektrische eigenschappen moeten de isolatoren en de
isolatorkettingen voldoen aan de regels van goed vakmanschap.
b. Veiligheidsbevestiging voor blanke energiegeleiders van hoogspanningslijnen −
Veiligheidsinrichtingen bij hoogspanning
b.1. Principe
Principieel dienen veiligheidsinrichtingen om een eventuele breuk van de geleider ter hoogte van zijn
ophangpunt aan de isolator op te vangen, deze breuk kan onder andere te wijten zijn aan:
− de trilling van de geleider;
− de vorming van een bestendige boog op de geleider, waarbij deze boog het smelten van de geleider
zou kunnen veroorzaken.
Een toe te passen oplossing bestaat uit een ontdubbeling van de geleider ter hoogte van zijn
vasthechting aan de isolator, door middel van een geleider, bretel genoemd, en vastgemaakt aan
weerszijden van dit vasthechtingspunt.
b.2. Beschrijving van de verhoogde veiligheidsinrichtingen
Wanneer de energiegeleiders van de elektrische hoogspanningsluchtlijnen door middel van één van de
```

### electrical-installations-book-3-2025-nl p-163de6604b830f67bf4d09d3 (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
− in foutomstandigheden, met inbegrip van aardfouten in andere stroombanen,
tot deze van de absolute conventionele spanningsgrens bepaald in onderafdeling 2.4.1.1.
Zeer lage beschermingsspanning (ZLBS): zeer lage spanning waarvan de waarde beperkt blijft:
− in normale bedrijfsomstandigheden, en
− in foutomstandigheden, met uitzondering van aardfouten in andere stroombanen,
tot deze van de absolute conventionele spanningsgrens bepaald in onderafdeling 2.4.1.1.
De ZLBS verschilt van de ZLVS door het feit dat een punt van de stroombaan op ZLBS met de aarde mag worden
verbonden.
Zeer lage functionele spanning (ZLFS): zeer lage spanning waarvan de waarde beperkt blijft:
− in normale bedrijfsomstandigheden,
tot deze van de absolute conventionele spanningsgrens bepaald in onderafdeling 2.4.1.1.
Beschermingsscheiding op ZLS en LS: een scheiding tussen de actieve delen op ZLS en LS die een
isolatiedoorslagvastheid heeft gelijkwaardig aan deze van de dubbele isolatie.
Afdeling 2.3.2. Spanningsgebieden in wisselstroom
Voor wisselspanningen worden de effectieve waarden aangegeven.
De indeling van een elektrische installatie in één van de spanningsgebieden geschiedt in functie van haar
nominale spanning U tussen actieve geleiders volgens tabel 2.1.
Tabel 2.1. Spanningsgebieden in wisselstroom
Spanningsgebieden in
wisselstroom (V)
```

### electrical-installations-book-3-2025-nl p-e93ce65b2ae657aaaaac973b (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Zeer lage spanning U  50
1e categorie 50 < U  500
Laagspanning
2e categorie 500 < U  1000
1e categorie 1000 < U  50000
Hoogspanning
2e categorie U > 50000
Bovendien wordt, wanneer de spanning tussen een van de actieve geleiders en een vreemd geleidend deel de in
de tabel vermelde waarden overschrijdt, deze spanning gebruikt om de indeling van de elektrische installatie
te bepalen.
Afdeling 2.3.3. Spanningsgebieden in gelijkstroom
Voor gelijkspanningen worden de gemiddelde waarden aangegeven.
De indeling van een elektrische installatie in één van de spanningsgebieden geschiedt in functie van haar
nominale spanning U tussen actieve geleiders volgens tabel 2.2.
Tabel 2.2. Spanningsgebieden in gelijkstroom
Spanningsgebieden (V)
in gelijkstroom in gelijkstroom
met rimpel zonder rimpel
Zeer lage spanning U  75 U  120
1e categorie 75 < U  750 120 < U  750
```

### electrical-installations-book-3-2025-nl p-78518074a30c1f232e1ecfe1 (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Laagspanning
2e categorie 750 < U  1500 750 < U  1500
Hoogspanning U > 1500 U > 1500
TRANSMISSIE EN DISTRIBUTIE − DEEL 2 BEGRIPPEN EN DEFINITIES | 12
BOEK 3 INSTALLATIES VOOR TRANSMISSIE EN DISTRIBUTIE VAN ELEKTRISCHE ENERGIE
Bovendien wordt, wanneer de spanning tussen een van de actieve geleiders en een vreemd geleidend deel de in
de tabel vermelde waarden overschrijdt, deze spanning gebruikt om de indeling van de elektrische installatie
te bepalen.
Hoofdstuk 2.4. Bescherming tegen elektrische schokken
Afdeling 2.4.1. Algemene begrippen
Onderafdeling 2.4.1.1. Algemeenheden
Elektrische schok: fysiopathologisch verschijnsel veroorzaakt door een elektrische stroom in het menselijk
lichaam.
Rechtstreekse aanraking: aanraking door personen van actieve delen van elektrisch materieel.
Onrechtstreekse aanraking: aanraking door personen van toevallig onder spanning staande massa’s.
Schokstroom: de stroom die door het menselijk lichaam vloeit en die een elektrische schok veroorzaakt.
Actieve geleider: een geleider bestemd voor het overbrengen van elektrische energie. De nulgeleider bij
wisselstroom en de compensatorgeleider bij gelijkstroom, zelfs indien deze geleiders gebruikt worden als
beschermingsgeleider beantwoorden eveneens aan deze bepaling.
Actieve delen:
```

### arei-amendment-royal-decree-2026-07-20 p-3bcf1609e0e3e078d498675c (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de tweede alinea worden de woorden "tabel 7.14." vervangen door de woorden "tabel 7.13.";
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13.
```

### arei-amendment-royal-decree-2026-07-20 p-22a5f98a03a3ce1da345486c (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-07-20 p-41f5adf44e85955ebb5413f0 (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-07-20-gazette p-d98e891945eb14fc361af3fe (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE 42221
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/005788] [C − 2026/005788]
20 JULI 2026. — Koninklijk besluit tot wijziging van sommige delen 20 JUILLET 2026. — Arrêté royal modifiant certaines parties du
van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk chapitre 7.1. du Livre 3, introduit par l’arrêté royal du
besluit van 8 september 2019 tot vaststelling van Boek 1 betref- 8 septembre 2019 établissant le Livre 1 sur les installations
fende de elektrische installaties op laagspanning en op zeer lage électriques à basse tension et à très basse tension, le Livre 2 sur les
spanning, Boek 2 betreffende de elektrische installaties op hoog- installations électriques à haute tension et le Livre 3 sur les
spanning en Boek 3 betreffende de installaties voor transmissie en installations pour le transport et la distribution de l’énergie
distributie van elektrische energie électrique
RAAD VAN STATE CONSEIL D’ÉTAT
afdeling Wetgeving section de législation
Eerste kamer Première chambre
De door de Minister van Energie op 25 juni 2026 ingediende La demande d’avis introduite le 25 juin 2026 par le Ministre de
aanvraag om advies over een ontwerp van koninklijk besluit ‘tot l’Energie, sur un projet d’arrêté royal ‘modifiant certaines parties du
wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, chapitre 7.1 du Livre 3, introduit par l’arrêté royal du 8 septembre 2019
ingevoerd door het koninklijk besluit van 8 september 2019 tot établissant le Livre 1 sur les installations électriques à basse tension et
vaststelling van Boek 1 betreffende de elektrische installaties op à très basse tension, le Livre 2 sur les installations électriques à haute
laagspanning en op zeer lage spanning, Boek 2 betreffende de tension et le Livre 3 sur les installations pour le transport et la
```

### arei-amendment-royal-decree-2026-07-20-gazette p-226a1e217a2fe787e9ba62ff (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
elektrische installaties op hoogspanning en Boek 3 betreffende de distribution de l’énergie électrique’, portant le numéro 79.643/1 du rôle
installaties voor transmissie en distributie van elektrische energie’, de la section de législation du Conseil d’État, a été rayée du rôle le
ingeschreven op de rol van de afdeling Wetgeving van de Raad van 1er juillet 2026, conformément à l’article 84, § 5, des lois ‘sur le Conseil
State onder het nummer 79.643/1, werd op 1 juli 2026 van de rol d’État’, coordonnées le 12 janvier 1973.
afgevoerd, overeenkomstig artikel 84, § 5, van de wetten op de Raad
van State, gecoördineerd op 12 januari 1973.
20 JULI 2026. — Koninklijk besluit tot wijziging van sommige delen 20 JUILLET 2026. — Arrêté royal modifiant certaines parties du
van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk chapitre 7.1. du Livre 3, introduit par l’arrêté royal du
besluit van 8 september 2019 tot vaststelling van Boek 1 betref- 8 septembre 2019 établissant le Livre 1 sur les installations
fende de elektrische installaties op laagspanning en op zeer lage électriques à basse tension et à très basse tension, le Livre 2 sur les
spanning, Boek 2 betreffende de elektrische installaties op hoog- installations électriques à haute tension et le Livre 3 sur les
spanning en Boek 3 betreffende de installaties voor transmissie en installations pour le transport et la distribution de l’énergie
distributie van elektrische energie électrique
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 10 maart 1925 op de elektriciteitsvoorziening, Vu la loi du 10 mars 1925 sur les distributions d’énergie électrique,
```

### electrical-installations-book-3-2025-nl p-e7892f7b644bffa3d1931edd (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
tussengeschakeld wordt.
c.2. Bij laagspanning
Het tuien (opspannen) van steunen voor laagspanningslijnen is toegestaan.
c.3. Bij hoogspanning
Het tuien van steunen voor hoogspanningslijnen is toegestaan in de volgende gevallen:
− bij gebruik voor elektrische leidingen van «beschermde kabels» in de zin van onderafdeling 7.1.2.3.
die een geaarde beschermingsstroombaan bezitten;
− ten tijdelijken titel tijdens opbouw, herstellings- of voorlopige verstevigingswerken.
d. Mechanische stabiliteit
d.1. Principe
Alle samenstellende elementen van de luchtlijn, zoals steunen, verankeringen, draagijzers en eventuele
funderingen, moeten berekend worden rekening houdend met de belastingen voortvloeiend uit:
− de trekkracht van de actieve geleiders, de waakdraden en de aardgeleiders;
− het eigen gewicht van de actieve geleiders, de waakdraden en de aardgeleiders alsook van de
isolatoren, de draagijzers en de steun;
− de meest ongunstige combinatie van de uiterste belastingen die door de twee volgende
omstandigheden van wind en temperatuur worden veroorzaakt.
De wind waait uit de meest ongunstige horizontale richting in de volgende voorwaarden:
− bij een temperatuur van + 15 °C, met zijn normale of uitzonderlijke maximumkracht;
− bij een temperatuur van – 15 °C met beperkte kracht.
```

### electrical-installations-book-3-2025-nl p-c75010924bcb5af24624f945 (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
d.2. Windbelasting bij hoogspanning
De windbelasting F, uitgedrukt in N, op de samenstellende elementen van de lijn moet worden
berekend:
− voor zijn normale maximumkracht en zijn herleide kracht in de elektrische hoogspanningsinstallaties
van 1e categorie;
− voor zijn normale maximumkracht, zijn herleide kracht en zijn uitzonderlijke maximumkracht in de
elektrische hoogspanningsinstallaties van 2e categorie.
Zij wordt gegeven door volgende formule:
F = c∙q∙A
daarin is:
− c: de aerodynamische coëfficiënt van het geheel in de windrichting, waarvan de waarde afhankelijk
is van de vorm en soms van de afmetingen van het door de wind getroffen voorwerp;
− A: de oppervlakte in m² van de volle vlakken van het loodrecht door de wind getroffen onderdeel;
− q: de dynamische druk in pascal, die evenredig is met de dynamische basisdruk qb.
Tabel 7.5. geeft, in functie van de hoogte waarop het constructie-element zich bevindt, de
basiswaarden van de dynamische druk qb die overeenstemt met de normale maximum horizontale
TRANSMISSIE EN DISTRIBUTIE − DEEL 7 BIJZONDERE INSTALLATIES EN RUIMTEN | 203
BOEK 3 INSTALLATIES VOOR TRANSMISSIE EN DISTRIBUTIE VAN ELEKTRISCHE ENERGIE
windsnelheid v, gemeten met anemometers en die in aanmerking te nemen is voor het ontwerp van een
bouwonderdeel waarvan de grootste afmeting niet groter is dan 1 m.
```

### electrical-installations-book-3-2025-nl p-528c294136df55aebbe1b2b4 (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Tabel 7.5. Dynamische druk qb in functie van de hoogte
Hoogte boven de grond in Windsnelheid (v) in m/s Dynamische basisdruk
m (q b) in pascal
tot 25 35 750
van 25 tot 50 36,16 800
van 50 tot 75 37,27 850
van 75 tot 100 38,36 900
van 100 tot 125 39,41 950
van 125 tot 150 40,43 1000
van 150 tot 175 41,43 1050
van 175 tot 200 42,21 1100
De te beschouwen hoogte voor de actieve geleiders, de waakdraden en de aardgeleiders is de hoogte
van het bevestigingspunt aan de isolatoren of steunen.
d.3. Normale of uitzonderlijke horizontale maximum windbelasting
Voor de berekening van de windbelasting op steunen, armen, isolatoren moet de dynamische druk q
gelijk genomen worden aan:
− 0,8 qb voor normale horizontale maximumwind;
− 1,6 qb voor uitzonderlijke horizontale maximumwind.
Voor de berekening van de windbelasting op de actieve geleiders, de waakdraden en de aardgeleiders
wordt de dynamische druk q gelijk aan:
```

### arei-amendment-royal-decree-2026-07-20 p-5cca744d5272151192c9abab (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 19. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.1., tweede alinea, van hetzelfde besluit, worden de woorden "bij een temperatuur van +15 ° C, met zijn normale of uitzonderlijke maximumkracht;" vervangen door de woorden "bij een temperatuur van +15 ° C, met zijn normale maximumkracht;".
```

### arei-amendment-royal-decree-2026-07-20 p-5cfe9a0ecc7596d79f15260d (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 20. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.2., van hetzelfde besluit, wordt de eerste alinea vervangen als volgt:
"De windbelasting F, uitgedrukt in N, op de samenstellende elementen van de lijn wordt berekend voor zijn normale maximumkracht en zijn herleide kracht in de hoogspanningslijnen van 1e categorie.".
```

### arei-amendment-royal-decree-2026-07-20 p-2524cd2f109f4b3b3c2a05a5 (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 21. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt d.3. vervangen als volgt:
"d.3 Normale horizontale maximum windbelasting
Voor de berekening van de windbelasting op de steunen, armen, isolatoren wordt de dynamische druk q gelijk aan 0,8 qb voor normale horizontale maximumwind.
Voor de berekening van de windbelasting op de actieve geleiders, de waakdraden en de aardgeleiders wordt de dynamische druk q gelijk aan:
-voor spanwijdten kleiner of gelijk aan 100 m 0,7 qb voor normale horizontale wind;
- voor spanwijdten groter dan 100 m 0,5 qb voor normale horizontale wind.".
```

### arei-amendment-royal-decree-2026-07-20 p-8561c9d579ec47e868d24e1e (context by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 22. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.4., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet de in aanmerking te nemen effectieve dynamische druk gelijk genomen worden aan 0,25 qb" vervangen door de woorden "wordt de in aanmerking te nemen effectieve dynamische druk gelijk genomen aan 0,25 qb".
```

### arei-amendment-royal-decree-2026-07-20 p-1733c44866731c63e4306ee3 (cited by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 23. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.5., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° de woorden "Waarden van de aerodynamische coëfficiënt c bij:" worden vervangen door de woorden "De waarde van de aerodynamische coëfficiënt c:";
2° het eerste streepje wordt vervangen als volgt:
"- actieve geleiders, waakdraden en aardgeleiders:
de waarde van de aerodynamische coëfficiënt bedraagt 1,45.";
3° het tweede streepje en de tabel 7.6. worden opgeheven;
4° in de Nederlandse tekst van het derde streepje worden de woorden "moeten worden gehanteerd" vervangen door de woorden "gehanteerd worden";
5° de tabel 7.7. wordt vernummerd en wordt de tabel 7.6.;
6° de tabel 7.8. wordt vernummerd en wordt de tabel 7.7.
```

### arei-amendment-royal-decree-2026-07-20 p-e13d9cb3a07979bae0b41847 (context by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 24. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.6., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de eerste alinea worden de woorden "tabel 7.9." vervangen door de woorden "tabel 7.8.";
2° de tabel 7.9. wordt vernummerd en wordt de tabel 7.8.;
3° de tweede alinea wordt opgeheven.
```

### electrical-installations-book-3-2025-nl p-ad0eb3901db285a83294aee8 (cited by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
− voor spanwijdten kleiner of gelijk aan 100 m:
• 0,7 qb voor normale horizontale wind;
• 1,4 qb voor uitzonderlijke horizontale wind;
− voor spanwijdten groter dan 100 m:
• 0,5 qb voor normale horizontale wind;
• qb voor uitzonderlijke horizontale wind.
d.4. Beperkte horizontale windbelasting
Voor de berekening van de samenstellende delen van de lijn moet de in aanmerking te nemen effectieve
dynamische druk gelijk genomen worden aan 0,25 qb.
d.5. Aerodynamische coëfficiënt
Waarden van de aerodynamische coëfficiënt c bij:
− actieve geleiders, waakdraden en aardgeleiders:
de waarde van de aerodynamische coëfficiënt bedraagt 1,45 voor de actieve geleiders, waakdraden
en aardgeleiders.
− Z-vormige gesloten kabels:
Men verstaat onder Z-vormige gesloten kabels: geleiders waarvan ten minste de laatste laag draden
is samengesteld uit in Z-vorm geprofileerde draden die dakpansgewijs op elkaar liggen. Hierdoor
hebben ze een buitenoppervlakte die quasi cilindervormig is met spiraalvormige groeven welke een
kenmerkende diepte vertonen. De Z-vormige draden zijn uit aluminium of uit een legering die
hoofdzakelijk bestaat uit aluminium. De Z-vormige gesloten kabels worden in
```

### electrical-installations-book-3-2025-nl p-6fb4b40ba18b0e7e8222144c (cited by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
functie van hun diameter gekenmerkt door een specifieke diepte van hun spiraalvormige groeven.
Deze kenmerken, alsook de aard van het metaal waaruit de kabel is samengesteld, zijn vermeld in
tabel 7.6., aangeduid de waarden van de aërodynamische coëfficient in functie van de
kabeldiameter en van de diepte van de groeven, voor de windsnelheden die overeenstemmen met de
maximale normale dynamische druk qmax.n en de maximale uitzonderlijke dynamische druk qmax .exc..
TRANSMISSIE EN DISTRIBUTIE − DEEL 7 BIJZONDERE INSTALLATIES EN RUIMTEN | 204
BOEK 3 INSTALLATIES VOOR TRANSMISSIE EN DISTRIBUTIE VAN ELEKTRISCHE ENERGIE
Tabel 7.6. Waarden van de aërodynamische coëfficient voor de Z-vormige gesloten kabels
Kabel diameter d< 16 ≤ d < 22 ≤ d < 28 ≤ d < 31 ≤ d < 32 ≤ d 36 ≤
in mm (d) 16 22 28 31 32 < 36 d
Diepte groeven 0,8 0,8 0,7 0,7 0,6 0,5 0,5
in mm
Aerodynamische 1,45 1,45 1,45 1,45 1,45 1,45 1,45
coëfficient voor
dynamische
druk qmax. n
Aerodynamische 1,45 1,2 1,2 0,9 0,85 0,8 0,7
coëfficient voor
dynamische
druk
```

### electrical-installations-book-3-2025-nl p-6f4c67393bf7676b404aa15d (cited by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
qmax. uitz.
− De Minister die de Energie onder zijn bevoegdheid heeft kan bij besluit andere waarden vastleggen
die moeten worden gehanteerd voor geleiders met een bijzondere structuur.
− voor palen samengesteld uit één of twee profielijzers:
Tabel 7.7. Aerodynamische coëfficiënt c in functie van het profieltype
Aerodynamische Aerodynamische
Profieltype Schema Schema
coëfficiënt (c) coëfficiënt (c)
Grey profiel
1,57 1,87
(a = b)
Normaal
2,00 1,68
profiel (a < b)
Samengestelde
normale 1,25 1,51
profielen
x geeft de windrichting aan.
− voor masten in metalen vakwerk, samengesteld uit normale profielijzers, met vierkante of
rechthoekige basis met identieke overstaande zijden:
```

### electrical-installations-book-3-2025-nl p-f1ce09d63685d8c210626579 (context by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
de waarde van c voor de gehele mast, in de veronderstelling dat de wind loodrecht op een zijde van
de mast blaast, wordt gegeven door de formule:
A
c = 3,2 − 2,8
A'
waarin A de oppervlakte is van de volle delen, en A’ de oppervlakte begrensd door de buitenomtrek
van de beschouwde zijde van de mast, beide uitgedrukt in m².
Deze coëfficiënt c houdt rekening met de windbelasting op de vier zijden van de mast.
De formule is toepasselijk binnen de grenzen:
A
0,1   0,6
A'
− voor buisvormige metalen palen met een diameter van 0,20 m en meer:
de waarde van c is gelijk aan 0,5.
− voor masten in vakwerk, met vierkante of rechthoekige basis en identieke overstaande zijden,
TRANSMISSIE EN DISTRIBUTIE − DEEL 7 BIJZONDERE INSTALLATIES EN RUIMTEN | 205
BOEK 3 INSTALLATIES VOOR TRANSMISSIE EN DISTRIBUTIE VAN ELEKTRISCHE ENERGIE
− samengesteld uit metalen buizen:
de waarde van c is gelijk aan 7/10 van de waarde gegeven door de formule in het derde streepje
hiervoor:
```

### flemish-energy-decree-2009 p-c3f613257eaab63d48fce4fa (context by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§1. De aanleg en het beheer van een gesloten distributienet op eigen site is toegelaten na voorafgaande melding aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-7acb51fee039c93c0d61c2e7 (cited by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§2. De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint. De adviestermijn voor de betrokken netbeheerder bedraagt vijftien dagen. De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de Vlaamse Nutsregulator oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de Vlaamse Nutsregulator aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel. Bij gebrek aan beslissing binnen de voormelde termijn, wordt de toelating geacht stilzwijgend te zijn verleend.
De Vlaamse Nutsregulator hanteert hierbij de criteria zoals vermeld in artikel 1.1.3, 56°/2, en houdt ook rekening met de risico's inzake inefficiëntie, de risico's inzake veiligheid, de impact op de nettarieven, de waarborg van de rechten van afnemers, de eventuele weigering van aansluiting op het net door de betrokken netbeheerder of een gebrek aan aanbod tot aansluiting of toegang op het net tegen redelijke economische of technische voorwaarden.
De Vlaamse Nutsregulator kan de toelating opheffen zodra wordt vastgesteld dat niet meer aan de criteria van artikel 1.1.3, 56°/2, is voldaan.
Als door de aanleg van een gesloten distributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het gesloten distributienet pas worden aangevat als de toelating van de Vlaamse Nutsregulator, vermeld in het eerste lid, verworven is.
```

### flemish-energy-decree-2009 p-3b2c95046670002285af0e04 (context by lk-f2e10be3-5150-4a3e-9cf2-701cf0181448, lk-fcf9a78d-f55b-4a0e-8b88-bc47d828e364)

```text
§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat.
```

### flemish-energy-decree-2009 p-a5f6bb7c19b6c336645e7c0b (cited by lk-f2e10be3-5150-4a3e-9cf2-701cf0181448, lk-fcf9a78d-f55b-4a0e-8b88-bc47d828e364)

```text
§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren.
De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren.
De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:
1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;
2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;
3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-78bd27882ef3bd0999971848 (context by lk-f2e10be3-5150-4a3e-9cf2-701cf0181448, lk-fcf9a78d-f55b-4a0e-8b88-bc47d828e364)

```text
§ 4. De aangelegde installaties, kabels, lijnen, leidingen en de bijbehorende uitrustingen blijven eigendom van de netbeheerder. Hij is ertoe gemachtigd alle nodige instandhoudingswerken daarvoor uit te voeren.
```

### flemish-energy-decree-2009 p-c3f8db692afae375b98edef8 (cited by lk-f2e10be3-5150-4a3e-9cf2-701cf0181448, lk-fcf9a78d-f55b-4a0e-8b88-bc47d828e364)

```text
§ 5. Behalve in hoogdringende gevallen waarbij de veiligheid imminent in het gedrang komt, wordt het recht wortels in te korten of boomtakken af te hakken, vermeld in paragraaf 1, 3° en 4°, en het recht om te rooien, vermeld in paragraaf 2, afhankelijk gesteld van de expliciete weigering van de eigenaar of desgevallend de domeinbeheerder, pachter, huurder of een andere houder van een zakelijk recht op het bewuste onroerend goed om zelf binnen een redelijke termijn te kappen, in te korten of te rooien, of van het feit dat deze gedurende een maand het verzoek van de netbeheerder zonder gevolg heeft gelaten. In die gevallen kan de netbeheerder overgaan tot inkorten, afhakken of rooien op kosten van de eigenaar. Als de netbeheerder overgaat tot afhakken, inkorten of rooien wegens hoogdringendheid, gebeurt dat op kosten van de netbeheerder zelf.
Behalve in hoogdringende gevallen waarbij de veiligheid imminent in het gedrang komt, mogen de werken, vermeld in paragraaf 1 tot en met 3/1, door de netbeheerder pas worden aangevangen na de rechtstreekse voorafgaande kennisgeving met een aangetekende brief aan de belanghebbende eigenaars, huurders, pachters, domeinbeheerder en iedere andere houder van een zakelijk recht op het bewuste onroerend goed. Die kennisgeving vindt minstens twee maanden voor de geplande start van de werken plaats.
De Vlaamse Regering kan nadere regels bepalen voor de te volgen procedure bij de uitvoering van die rechten.
```

### flemish-energy-decree-2009 p-a8dac971950db921e6e7e752 (context by lk-f2e10be3-5150-4a3e-9cf2-701cf0181448, lk-fcf9a78d-f55b-4a0e-8b88-bc47d828e364)

```text
§ 1. De netbeheerder vergoedt bij minnelijke overeenkomst de eigenaars en de eventuele huurders, pachters of iedere andere houder van een zakelijk recht op het bewuste onroerend goed in de vorm van een vergoeding voor het nadeel dat mogelijk voortvloeit uit de toepassing van artikel 4.1.23, § 1, 1°, en § 3/1.
```

### flemish-energy-decree-2010 p-ecdc97e70d28a2591f55cf0d (context by lk-fcf9a78d-f55b-4a0e-8b88-bc47d828e364)

```text
Als niet-gereserveerde technische flexibiliteit wordt toegepast, ontvangen de netgebruiker en de gebruiker die aangesloten is op het plaatselijk vervoernet van elektriciteit geen compensatie, tenzij in een van de volgende gevallen:
1° het aansluitingscontract voorziet in garanties op injectie in onvoorziene uitzonderlijke netuitbatingsomstandigheden;
2° het aansluitingscontract voorziet niet in garanties op injectie in onvoorziene uitzonderlijke netuitbatingsomstandigheden, maar de modulatie houdt minstens vier uur aan.
De elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit berekenen de compensatie aan de hand van ten minste de elementen, vermeld in artikel 3.1.34/3, eerste en tweede lid.
```

### flemish-energy-decree-2010 p-a07e59abe6ce6a257cf4663e (cited by lk-fcf9a78d-f55b-4a0e-8b88-bc47d828e364)

```text
Als voor de uitoefening van de taken van de distributienetbeheerder, vermeld in artikel 4.1.6 van het Energiedecreet van 8 mei 2009, de plaatsing van een installatie die deel uitmaakt van het elektriciteits- of aardgasdistributienet vereist is, is het voor de distributienetbeheerder onder de volgende cumulatieve voorwaarden van algemeen nut om een installatie in of op een privaat onroerend goed te plaatsen overeenkomstig artikel 4.1.23, §3/1 van het Energiedecreet van 8 mei 2009, voor zolang als dit voor de noodwendigheden van het distributienet vereist is:
1° er is in de omgeving van het privaat onroerend goed geen ruimte beschikbaar die voldoet aan de technische en operationele vereisten voor de installatie van de distributienetbeheerder op het openbaar domein van de gemeenten die enerzijds volledig of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn van de distributienetbeheerder, noch op de gemeentewegen, of er zijn gegronde redenen waarom dit openbaar domein niet in aanmerking komt;
2° er is in de omgeving van het privaat onroerend goed geen ruimte beschikbaar die voldoet aan de technische en operationele vereisten van de distributienetbeheerder op het openbaar domein dat wordt beheerd door een andere domeinbeheerder dan de gemeenten die enerzijds volledig of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn van de distributienetbeheerder, of de distributienetbeheerder heeft voor deze ruimte niet de vereiste domeintoelating gekregen van die domeinbeheerder;
3° de distributienetbeheerder heeft voldoende redelijke pogingen ondernomen, wat de distributienetbeheerder kan staven aan de hand van aangetekende schrijvens, om in de omgeving van het privaat onroerend goed die voldoet aan de technische en operationele vereisten van de distributienetbeheerder een minnelijk akkoord te sluiten over een aankoop of de verkrijging van een ander zakelijk gebruiksrecht op een privaat onroerend goed tegen aanvaardbare economische voorwaarden, maar die pogingen hebben niet geleid tot dergelijk minnelijk akkoord;
4° de distributienetbeheerder heeft niet de mogelijkheid om met toepassing van artikel 75 van het decreet van 25 april 2014 betreffende de omgevingsvergunning een installatie in of op een privaat onroerend goed te plaatsen naar aanleiding van nieuwbouwprojecten, verkavelingen, bedrijventerreinen, bedrijvencomplexen, groepsbouw of de oprichting van een appartementsgebouw;
5° de distributienetbeheerder motiveert op voldoende en redelijke wijze dat:
a) de installatie noodzakelijk is voor de uitoefening van zijn taken, vermeld in artikel 4.1.6 van het Energiedecreet van 8 mei 2009. Dat wordt bewezen aan de hand van objectieve elementen;
b) de reden waarom het plaatsen van een installatie het meest aangewezen is op het private onroerend goed in kwestie. Dat wordt bewezen aan de hand van technische, operationele, financiële en veiligheidsargumenten.
```

### flemish-energy-decree-2010 p-a516c142be9f0ba47cdf26b0 (context by lk-fcf9a78d-f55b-4a0e-8b88-bc47d828e364)

```text
Er kan voor de uitvoering van de openbaredienstverplichtingen, vermeld in artikel 5.3.6/3 en 5.3.6/4, per kalenderjaar aan elke elektriciteitsdistributienetbeheerder door de minister een vergoeding worden toegekend. De vergoeding wordt verstrekt binnen de perken van de daarvoor op de algemene uitgavenbegroting van de Vlaamse Gemeenschap en het Energiefonds beschikbare middelen. De minister bepaalt jaarlijks het maximale bedrag van de totale vergoeding voor alle elektriciteitsdistributienetbeheerders op basis van de middelen die daarvoor beschikbaar gesteld zijn. De vergoeding is per kalenderjaar per elektriciteitsdistributienetbeheerder maximaal gelijk aan het totaal van de in dat kalenderjaar op grond van artikel 5.3.6/4 en artikel 5.3.6/5 door die elektriciteitsdistributienetbeheerder aan het OCMW uitbetaalde bedragen.
De vergoedingen, vermeld in het eerste lid, worden vanaf kalenderjaar 2022 en maximaal tot in het kalenderjaar 2032 toegekend. De totaliteit van de gecumuleerde vergoedingen kunnen voor iedere individuele elektriciteitsdistributienetbeheerder met toepassing van besluit 2012/21/EU echter nooit meer bedragen dan 15 miljoen euro per jaar. Het VEKA is belast met de uitbetaling van de vergoedingen, vermeld in het eerste lid. De minister kan nadere regels vastleggen voor de uitbetalingsprocedure.
```


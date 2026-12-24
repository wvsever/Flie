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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 }
]
```

## lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e

- inputSha256: `8e48b59e12595d274c09a3a9a0810167ec844d5537aa48f6cfa240edf635a6b5`
- dependencyDigests: `{}`
- passages: joint-committee-royal-decree-1973-05-18/p-a74c224de0380077f9dbcac7 (context), joint-committee-royal-decree-1973-05-18/p-44b867ececa1090eb17ca268 (cited), joint-committee-royal-decree-1973-05-18/p-6053895cd1aba1a1757b0c7a (cited), joint-committee-royal-decree-1973-05-18/p-4d46ac4c70ccc09d24e8b2dc (cited), joint-committee-royal-decree-1973-05-18/p-8326da865d05c730c1d7cff0 (context), joint-committee-royal-decree-1973-05-18/p-23ee5baef45aabfe2937b550 (cited), joint-committee-royal-decree-1973-05-18/p-f738530bc066ed30459a3480 (context), joint-committee-royal-decree-1973-05-18/p-c51e3a6f54f56908317daf9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e","kind":"definition","title":"Joint Committee for upholstery and woodworking: workers in general in furniture, wood-product and related branches","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :"},{"id":"e2","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen en afwerken van meubelen en van hun versiering, ongeacht de aangewende techniek, metalen meubelen uitgezonderd;"},{"id":"e3","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;"},{"id":"e4","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;"},{"id":"e5","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"in niet-metalen meubelen, met of zonder verdere afwerking, levering, plaatsing, onderhoud, herstelling"},{"id":"e6","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"van verpakkingen in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex"},{"id":"e7","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-23ee5baef45aabfe2937b550","quote":"Inwerkingtreding : 4 augustus 1973"},{"id":"e8","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"voor de bedienden van de ondernemingen die ressorteren onder het Paritair Comit"},{"id":"e9","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"en voor zover de onderneming niet ressorteert onder het Paritair Comit"},{"id":"e10","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comit"},{"id":"e11","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een productie- of handelsactiviteit.) <KB 2007-05-07/45, art. 2, 005; Inwerkingtreding : 10-06-2007>"},{"id":"e12","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"(1)<KB 2021-03-28/03, art. 1, 006; Inwerkingtreding : 01-04-2021>"},{"id":"e13","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"(2)<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>"},{"id":"e14","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen die tot het ressort van het Paritair Comit"},{"id":"e15","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"voor het bouwbedrijf behoren, van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;"},{"id":"e16","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>"}],"actor":{"text":"Joint Committee for upholstery and woodworking (Paritair Comité voor de stoffering en de houtbewerking).","evidenceIds":["e1"]},"action":{"text":"Is competent, since 1 April 2021 for employees in general (manual and white-collar), for the branches listed in art. 1, among them making and finishing non-metal furniture, panels, parquet tiles and plywood, frames and mouldings (including their fitting), wholesale and retail of non-metal furniture with delivery and fitting (unless the undertaking falls under the committee for large retail undertakings or for department stores), and wooden packaging; and making wooden objects intended for the building trade where making those objects is the undertaking's main activity, on the understanding that the working conditions valid for undertakings under the Joint Committee for the building trade apply to the workers employed in fitting those wooden objects (art. 1, 3°; the same rule is stated on its own in lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4).","evidenceIds":["e1","e2","e3","e4","e5","e6","e9","e14","e15"]},"exceptions":[{"text":"It is not competent for undertakings assimilated to undertakings that carry out exclusively logistics activities for third parties as defined in the scope of the Joint Committee for transport and logistics, unless those activities are an inseparable part of a production or trading activity (paragraph inserted by the royal decree of 7 May 2007, art. 2, in force 10 June 2007).","evidenceIds":["e10","e11"]},{"text":"Since 1 April 2021 it is not competent either for the white-collar staff of undertakings under the Joint Committee for independent retail or the Joint Committee for white-collar staff in international trade, transport and logistics (royal decree of 28 March 2021, art. 2).","evidenceIds":["e8","e13"]}],"timing":[{"text":"Entry into force of the decree 4 August 1973; the competence for employees in general was introduced by the royal decree of 28 March 2021, art. 1, in force 1 April 2021 (marked [1], footnote (1)).","evidenceIds":["e7","e1","e12"]}],"limitations":["Research package rq-b48ea48076a510a70a6594ec40e4b48f; reading of the royal decree of 18 May 1973 setting up the Joint Committee for upholstery and woodworking (Gazette 25 July 1973, numac 1973051807), Justel consolidated text updated to 1 April 2021.","Archived metadata: entry into force 4 August 1973; latest amendment shown in force 1 April 2021. Later changes not verified; current applicability is unverified. The committee number does not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. This decree names branches and undertakings and uses the main activity ('hoofdactiviteit') only in particular entries, such as art. 1, 3° (wooden objects for the building trade). According to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) the main activity decides in principle, with exceptions. The main activity alone does not settle the border with PC 124: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity. This text alone cannot establish the committee for a given company.","The reading that '[1 ...]1' marks the 2021 change follows the footnote markers in the archived page; confirm against the 2021 decree.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: the logistics exclusion now has its own quotes and states its proviso (not where the logistics activities are an inseparable part of a production or trading activity), dated 10 June 2007; the white-collar exclusion is a separate exception dated 1 April 2021 by footnote (2); the 2021 dating of the general competence is now quoted from footnote (1); art. 1, 3° (wooden objects for the building trade, main-activity condition, construction working conditions for fitters) is named in the action. The royal decree of 28 March 2021 itself is not archived; the dates rest on the Justel footnotes."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4

- inputSha256: `4bbc73dbd68b443c2820efd29900aa76cd9d148bbad19bc2159add987d2d870b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-d3080e58279770367262458f (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (cited), employment-contracts-act-1978/p-d9c9e135144d2300a0293d37 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4","kind":"financial","title":"Supplement on top of unemployment benefit for technical, weather and economic suspension: at least EUR 2 per day, paid by the employer unless a generally binding agreement charges the subsistence-security fund (a doubling without a training plan is enacted but not in force)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-9de24ea6979143c8b227761a","quote":"(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen."}],"actor":{"text":"Employer of manual workers suspended under arts. 49, 50 or 51.","evidenceIds":["e1","e4"]},"action":{"text":"Must pay a supplement per unworked day on top of unemployment benefit, unless a generally binding agreement charges the subsistence-security fund.","evidenceIds":["e1","e3","e4"]},"quantities":[{"text":"Minimum EUR 2 per day (the King may raise it).","evidenceIds":["e2","e9"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Art. 29, first paragraph (p-eca1716041c4fb19970a9bd4, context) grants the EUR 5 allowance per day covered by a temporary-unemployment benefit (index-linked, in force 1 January 2024) \"onverminderd\" the statutory or conventional supplements of art. 51, § 8, so both are due (see lk-82b067c1-a315-410e-8251-29fd9f09288d). For PC 124 the collective agreement of 5 February 2026 (199120/CO/124; in force 1 October 2025 to 30 September 2027; declared generally binding by the royal decree of 22 October 2026, archived as pc124-supplementary-unemployment-cao-binding-2026-10-22) arts. 13-14 has the payment bodies of Constructiv pay the art. 51 § 8 supplement (\"wettelijke vergoeding\"), included in the frost or construction allowance for card holders and for other workers up to 60 days per service year for economic, weather or technical unemployment; the employer pays it only for days for which Constructiv pays neither it nor a frost or construction allowance (art. 14 c; lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7), and art. 15 lets Constructiv recover it from the employer above set thresholds (lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6). That royal decree was published in the Belgian Official Gazette of 12 November 2026, more than a year after 1 October 2025, so under art. 32 of the Act of 5 December 1968 the agreement is generally binding only from 12 November 2025 (see lk-829a947b-1d97-4472-94db-ac9edd53818f).","No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-10: the doubling of the supplement without a training plan is not law in force. That paragraph (Act of 27 December 2012, art. 47) and art. 51ter carry \"Inwerkingtreding : onbepaald\" in the consolidated text (e6, e8); the doubling was removed from the title and the exceptions and is recorded under legalValidity.transitional as enacted but not in force, entry into force unknown. The entry into force of 1 January 2012 of the EUR 2 rule was added with its footnote (e7). The open limitation on art. 29 and PC 124 was replaced with what the archived texts say."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e7"],"note":"Art. 51 § 8, first to fifth paragraphs, inserted by the Act of 12 April 2011, art. 9 (footnote 1 of the consolidated text)."},"transitional":[{"text":"Enacted but not in force: the sixth paragraph of § 8 (Act of 27 December 2012, art. 47) would require the employer to pay at least double the minimum supplement for each unemployment day under arts. 49, 50 or 51 on which the worker had no right, from the employer, to the training of art. 51ter, second paragraph. Its entry into force is undetermined, as is that of art. 51ter itself (art. 48 of the same Act); entry into force is unknown and the doubling is not applicable law.","evidenceIds":["e5","e6","e8"]}],"verifiedOn":"2026-12-10"}}
```

## lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9

- inputSha256: `5069463cbb45e404141b49fe37339220dcdda1db2a87a50650b40476defb798f`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9","kind":"definition","title":"PC 124: works carried out by construction undertakings or assimilated to them","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :"},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen);"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- dakbedekkingen;"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;"},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- schilderen, stofferen en behangen;"},{"id":"e9","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;"},{"id":"e10","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- bekistings- en/of ontkistingswerkzaamheden;"},{"id":"e11","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- het plaatsen van afsluitingen;"},{"id":"e12","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- aanleggen van zwembaden;"},{"id":"e13","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>"},{"id":"e14","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :\na) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Its scope covers the works listed in art. 1 as carried out by, or assimilated to, construction undertakings; among others masonry and concrete, sewers, road and cycle-path works, demolition including asbestos removal, roofing, heating, ventilation and air-conditioning installation, sanitary installation including water treatment, painting and wallpapering, underground pipes and cables, formwork, fencing and swimming pools.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"The committee is competent for workers who mainly do manual work and their employers; under art. 1, a), these are in the first place undertakings whose usual ('gewone') activities are the construction, alteration, completion, upkeep, repair or demolition of construction works, with the further undertakings that point a) names.","evidenceIds":["e14"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Art. 1 attaches the committee to undertakings whose 'usual' (gewone) activities are of the listed kind and does not define that term; whether a given company has such an activity cannot be established from this text alone. That a normal activity need not be the main activity rests on FOD WASO guidance (see lk-32ead0a0-8118-493b-ad1b-e234c970064b).","The list in art. 1 is longer than summarised here (dredging, foundations, tiling, plastering, insulation, glazing, scaffolding, railway works, concrete plants and others); read the full article. Some listed works carry exclusions, recorded in lk-78649ed2-bfa6-45ec-8e24-992c787ced06. Being on the list does not by itself settle the committee: art. 1, a), attaches it to what the undertaking usually does, which need not be its main activity (FOD WASO guidance, see the previous limitation).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-03-16","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f

- inputSha256: `c3bcdbb5b9a7984d2596c205aab423204045fb19db8e9b88c33a81604be3deaa`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f","kind":"definition","title":"Scope of the Employment Contracts Act: manual workers, white-collar employees, sales representatives and domestic workers, including non-statutory staff of public bodies and subsidised free education","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"en wier toestand niet statutair geregeld is."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e5","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs"}],"actor":{"text":"Parties to employment contracts of manual workers, employees, sales representatives and domestic workers.","evidenceIds":["e1"]},"action":{"text":"The Act governs their employment contracts, also where they are employed by the State, provinces, municipalities, public institutions or State-subsidised free (non-public) education institutions and their position is not governed by a statutory regime.","evidenceIds":["e1","e6","e2"]},"exceptions":[{"text":"Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Construction manual workers are 'werklieden' under this Act.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3c3205df-d0b1-4d97-a559-66fc9e84750b

- inputSha256: `d0a6b050ad9e25519e3d365ae77202162d3c1737caf627cba491f1a381928743`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c3205df-d0b1-4d97-a559-66fc9e84750b","kind":"deadline","title":"Technical disruption: by the fourth day after the date of the disruption the employer informs the works council, or failing one the union delegation, of the nature of the disruption justifying the unemployment (Employment Contracts Act art. 49, section 1, ninth paragraph)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<KB254 1983-12-31/49, art. 1, 007>"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e10","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Employer of manual workers whose contracts are suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e4"]},"action":{"text":"Must communicate to the works council or, where there is no works council, to the union delegation, the nature of the technical disruption that justifies the period of unemployment.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e4","e5","e6","e10"]},{"text":"Art. 49 attaches its six-day wage sanction (section 1, eighth paragraph) only to the fourth- and fifth-paragraph communications to the RVA, not to this information duty.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest on the fourth day following the date of the technical disruption. The paragraph dates from royal decree 254 of 31 December 1983 (art. 1); its entry-into-force date is not shown in the consolidation.","evidenceIds":["e1","e2"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","Other sanctions (for example under the Social Penal Code) were not checked and stay unknown. The Act does not say what applies where the undertaking has neither a works council nor a union delegation; that stays unknown.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the works-council or union-delegation information.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1"],"note":"Atomic successor: art. 49, section 1, ninth paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e7","e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-52e54d13-5186-4829-b12f-bd72434efa10

- inputSha256: `9977062d85c76bb48d38b4322e9ebb24983e4612daa20d2ab7c7acda1b2c7e3a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52e54d13-5186-4829-b12f-bd72434efa10","kind":"obligation","title":"Bad weather: when the weather makes work possible again, the manual worker must be warned that work resumes (Employment Contracts Act art. 50)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e8","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Employer of a manual worker whose contract is suspended for bad weather under art. 50. The paragraph is worded in the passive and does not name who warns; the employer is the party to the suspended contract.","evidenceIds":["e1","e2","e3"]},"action":{"text":"When the weather makes work possible again, the worker must be warned that work resumes.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 50 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e3","e4","e5","e8"]}],"timing":[{"text":"When the weather makes work possible again; art. 50 sets no further deadline or form.","evidenceIds":["e1"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","The paragraph (placed after the monthly-communication exemption; it is not numbered here because the consolidation shows the training-plan sentence of undetermined entry into force on its own line, which leaves the count uncertain) carries no amendment footnote in the consolidation; its original entry into force was not read. Art. 50 states no form, time limit or sanction for this warning; these stay unknown. The paragraph that follows was repealed by the Act of 26 December 2013 (in force 1 January 2014) and is not stated here.","For Flie: an office message telling workers that work resumes may help, but Flie does not decide when work is possible and does not claim that a warning satisfies art. 50.","LR5 improvement 2026-12-16: split from the compound record lk-c158fddb-cc9f-4ff8-8615-b082d706c479, which joined several independently amendable rules of the same article. This successor states only the duty to warn the worker when work resumes.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c158fddb-cc9f-4ff8-8615-b082d706c479","evidenceIds":["e1"],"note":"Atomic successor: the art. 50 paragraph on resumption of work."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 50, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-67e95639-28d3-4660-bd83-c3159f4635fd

- inputSha256: `731180aecd0851f16d5dd45188a4acf44c12f246030b17ab0d7a0b7842709bc8`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67e95639-28d3-4660-bd83-c3159f4635fd","kind":"definition","title":"PC 124 also covers wooden fixtures fitted in buildings and occasional builders who hire construction workers to build for sale","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen."},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"De bevoegdheid van het paritair comit"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"is beperkt tot de duur van die bouwwerken en tot voormelde werklieden."},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Is also competent for undertakings that both make and fit, or only fit, wooden objects and products that become immovable by destination; and for undertakings or private persons not normally active in construction that occasionally build under their own management with specially hired construction workers, intending to sell all or part of the building.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For occasional builders the competence is limited to the duration of those works and to those workers.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Neither rule stated here uses a main-activity test: point b) names undertakings that engage in ('zich bezighouden met') making and fitting, or only fitting, and the rule on occasional builders covers those that normally have no activity in construction. Point a) of art. 1 attaches the committee to undertakings whose 'usual' (gewone) activities are of the listed kind; that a normal activity need not be the main activity rests on FOD WASO guidance (see lk-32ead0a0-8118-493b-ad1b-e234c970064b). Whether a given company meets one of these tests cannot be established from this text alone.","Point b) interacts with art. 1, 3° of the royal decree of 18 May 1973 (woodworking committee), which does use the main activity (making wooden objects for the construction industry): see lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1987-10-26","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03

- inputSha256: `b8e4e4ab2e4756a9bda06c0a6aaa6a5d8d792aad41e6291146b0fad9fdc0da82`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (cited), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03","kind":"financial","title":"Technical disruption in the undertaking suspends a manual worker's contract; the worker keeps the normal wage for seven days from the date of the disruption, the day interrupted and paid under art. 27 counting as the first, and loses it by refusing suitable replacement work (Employment Contracts Act art. 49, section 1, first to third paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Nochtans is die weigering op zichzelf geen dringende reden"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"<W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e13","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"moet eveneens worden verdaagd zolang"}],"actor":{"text":"Employer of a manual worker whose contract is suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e6"]},"action":{"text":"The performance of the contract is suspended in case of a technical disruption in the undertaking; for a period of seven days from the date of the disruption the worker keeps the right to the normal wage (art. 49, section 1, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e6","e7","e8","e13"]},{"text":"Art. 51bis (cumulative): a suspension under art. 49 is possible only once the worker has been granted all the full days of compensatory rest due, and, where art. 20bis of the Labour Act of 16 March 1971 applies, must also be postponed as long as the worker's hours exceed the average weekly working time over the period before the suspension (record lk-f7cb768c-bbd0-4c04-a624-bc6afec56219).","evidenceIds":["e5","e14"]}],"exceptions":[{"text":"The worker loses the seven days' wage if he refuses any replacement work that matches his physical and intellectual abilities and is compatible with his professional qualification; that refusal is not in itself an urgent reason justifying termination of the contract (art. 49, section 1, third paragraph).","evidenceIds":["e3","e4"]}],"timing":[{"text":"The seven days run from the date of the technical disruption; the working day interrupted by the disruption and paid to the worker under art. 27 counts as the first of the seven days (art. 49, section 1, second paragraph).","evidenceIds":["e1","e2"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","These paragraphs carry no amendment footnote in the consolidation (the section number '1' was added by the Act of 22 June 2012, in force 1 October 2012); their original entry into force was not read. Art. 49 does not say whether the seven days are calendar days or working days; that stays unknown here.","The notices to the RVA and their six-day wage sanction (record lk-9f951b8b-0e76-472d-a2ee-a0c01df27704), the director's refusal of recognition (lk-7823248d-f82c-451b-a357-277e5dd9182c), the works-council information (lk-3c3205df-d0b1-4d97-a559-66fc9e84750b) and the monthly first-day notice of section 2 (lk-5773e314-e4ff-483e-a247-4d7e4060ecfb; its sanction lk-fc92807d-2576-445a-a9fe-c919678c198a) are separate records. Sector agreements of PC 124 on technical disruption, if any, were not read.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the suspension and the seven days' normal wage with the art. 27 first day and the replacement-work exception.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1"],"note":"Atomic successor: suspension and seven days' normal wage under art. 49, section 1, first to third paragraphs."},{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e5"],"note":"Art. 51bis: a suspension under art. 49 is possible only after all full compensatory rest days due have been granted (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e9","e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 51bis, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7823248d-f82c-451b-a357-277e5dd9182c

- inputSha256: `82e172c5dc09aec06f344e71b7770da394374769c3d5b80b3b0d748566efc488`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7823248d-f82c-451b-a357-277e5dd9182c","kind":"financial","title":"Technical disruption: where the director of the RVA unemployment office refuses to recognise the circumstances relied on as a technical disruption, the worker's wage stays with the employer for the whole suspension (Employment Contracts Act art. 49, section 1, sixth and seventh paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e11","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Employer of a manual worker whose contract it treats as suspended for a technical disruption under art. 49, where the director of the RVA unemployment office of the place where the undertaking is established notifies a refusal to recognise the circumstances relied on.","evidenceIds":["e1","e5"]},"action":{"text":"The worker's wage remains payable by the employer for the whole duration of the suspension of the contract (art. 49, section 1, seventh paragraph).","evidenceIds":["e2"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e5","e6","e7","e11"]},{"text":"Trigger: the director notifies, under the conditions and detailed rules set by the King, his refusal to recognise the circumstances relied on as a technical disruption within the meaning of the Act (art. 49, section 1, sixth paragraph).","evidenceIds":["e1"]}],"timing":[{"text":"The sixth paragraph has its wording from the Act of 30 December 2001 (in force 18 November 2002); the seventh paragraph dates from the Act of 26 June 1992 (in force 10 July 1992).","evidenceIds":["e3","e4"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","The royal decree setting the conditions and rules for the director's refusal was not identified or read; the time limit and form of the refusal stay unknown here. 'Wage' (loon) is not further defined in this paragraph.","Art. 49, section 2, last paragraph, applies this seventh-paragraph consequence to a missing or late monthly first-day communication (record lk-fc92807d-2576-445a-a9fe-c919678c198a).","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the consequence of the director's refusal of recognition.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 49, section 1, sixth and seventh paragraphs."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e8","e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-78649ed2-bfa6-45ec-8e24-992c787ced06

- inputSha256: `18a8609b3e106cb03dfac9f8f686a6195d691d46f7ba242d4e124ddf7db5866e`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78649ed2-bfa6-45ec-8e24-992c787ced06","kind":"exception","title":"PC 124 borders: chemical-product know-how, quarry stone-cutting, gardening, metal trusses, logistics and seagoing dredging staff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken"},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- timmerwerk, met uitzondering van het monteren van metalen gebinten;"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comit"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comit"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comit"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren."},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"},{"id":"e9","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- injecteren van gevels en/of wanden, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;\n- aanbrengen van voegen aan bruggen en/of wegen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;\n- betonherstelling en/of betonhars, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;\n- verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;\n- bedekken en/of waterdichtmaken van bouwwerken en kunstwerken, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;"},{"id":"e10","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;"},{"id":"e11","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"<KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Its listed works carry stated exclusions; some of them point to other committees.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"Insulation, façade injection, joints, concrete repair, chemical-product processing and waterproofing exclude making the chemical products and their further application where it needs special knowledge of chemical processes or techniques.","evidenceIds":["e1","e9"]},{"text":"Carpentry excludes assembling metal trusses; wall and floor covering excludes wood.","evidenceIds":["e2","e7"]},{"text":"Preparing playgrounds, sports grounds, parks and gardens is excluded when it is the side activity of an undertaking under the committee for horticulture.","evidenceIds":["e3"]},{"text":"Stone-cutting is excluded where it falls under the committee for quarrying.","evidenceIds":["e4"]},{"text":"Since 10 June 2007 undertakings assimilated to those doing only logistics for third parties are excluded, unless the activities are an inseparable part of a trading activity.","evidenceIds":["e5","e10","e11"]},{"text":"Since 1 July 2014 the committee is not competent for seagoing staff of undertakings doing dredging at sea.","evidenceIds":["e6","e8"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Art. 1 attaches the committee to undertakings whose 'usual' (gewone) activities are of the listed kind and does not define that term; whether a given company has such an activity cannot be established from this text alone. That a normal activity need not be the main activity rests on FOD WASO guidance (see lk-32ead0a0-8118-493b-ad1b-e234c970064b).","The matching scope of the receiving committees (quarrying, merchant navy, chemicals) is in the royal decrees of 9 February 1971 and 5 July 1978, covered by separate propositions. Art. 1, a), has further exclusions that are not listed here: wholesalers in building materials whose workers fall under another committee because of the materials traded, and certain recovery and processing of plastic, chemical and other waste (see lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-805d9412-7638-4f5c-bc2a-66b157e7c063

- inputSha256: `3bb928e09c9d7d44a0654949a347d46f85fb6ea41eb8b9eae556f29fa134c43a`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (context), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (context), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-805d9412-7638-4f5c-bc2a-66b157e7c063","kind":"financial","title":"KB/WIB 92 art. 95/1 (version for income 2026): the part of payroll withholding tax on overtime that the employer need not pay over (art. 275/1 ITC 1992) is raised from 24.75% to 32.19% for an hour with a 20% statutory premium and to 41.25% for an hour with a 50 or 100% premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden."},{"id":"e2","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag."},{"id":"e3","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e4","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e5","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e6","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert."},{"id":"e7","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:"},{"id":"e8","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:"},{"id":"e9","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°."},{"id":"e10","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e11","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e12","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)"},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor"},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"treedt in werking op 01.01.2027"},{"id":"e15","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden."},{"id":"e16","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"}],"actor":{"text":"Employers that withhold payroll tax on the pay for overtime that gives a right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 of 26 September 1983 (construction joint committee), within the scope of art. 275/1 ITC 1992.","evidenceIds":["e1","e2"]},"action":{"text":"Need not pay over a part of the withholding tax, at a percentage of the gross pay used as the calculation base for the overtime premium that art. 95/1 raises above the 24.75% of the Code.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The payroll tax must be withheld in full on the pay concerned (art. 275/1, first paragraph, of the Code).","evidenceIds":["e15"]},{"text":"The raised rates apply within the hour ceilings of the Code, which the decree does not change: 180 hours per year and worker, 280 hours in the cases the Code lists, 360 hours under the hotel joint committee (not construction). The ceilings are recorded in lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7.","evidenceIds":["e6","e7","e16"]},{"text":"No construction-specific rate: the decree distinguishes only by the statutory overtime premium of the hour (20%, or 50 or 100%). Construction enters only through art. 7 of royal decree no. 213 as a source of a statutory premium and through the hour ceilings.","evidenceIds":["e4","e5","e1"]},{"text":"The rates are the maxima the Code allows the King to set (art. 275/1, fourth paragraph, which art. 95/1 cites).","evidenceIds":["e3","e8"]}],"exceptions":[{"text":"Not for overtime that qualifies for the exemption of art. 38, § 1, first paragraph, 29°/1 or 30° (exempt voluntary overtime).","evidenceIds":["e9"]}],"timing":[{"text":"Set by the royal decree of 3 June 2007 for overtime pay paid or granted from 1 April 2007, confirmed by the Act of 24 July 2008 (art. 12).","evidenceIds":["e10","e11"]},{"text":"In the version for income 2026 the overtime rates are the only paragraph left; the second paragraph was repealed for remuneration from 1 January 2022. The amendment history of art. 95/1 is recorded in lk-61fd2755-c590-4499-aa69-d5eb053452ee.","evidenceIds":["e12"]},{"text":"From 1 January 2027 the amount not paid over is reduced in proportion to the correction factor of art. 2750/2 ITC (version for income 2027; recorded in lk-711fc805-b672-4921-a249-07837543b912).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"32.19% for an overtime hour with a 20% statutory premium; 41.25% for an hour with a 50 or 100% premium; instead of 24.75%.","evidenceIds":["e4","e5","e2"]}],"limitations":["Source: FisconetPlus consolidated text of the royal decree implementing the Income Tax Code 1992 (KB/WIB 92), version for income 2026, read with the FisconetPlus versions of the Code and the Justel text of the royal decree of 3 June 2007. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs. Read 9 December 2026.","Which statutory premium an hour carries (20%, 50% or 100%), and therefore which rate applies, follows from the Labour Act and royal decree no. 213, not from this decree; not examined here.","For Flie: overtime hours recorded in approved time entries can be totalled per worker for payroll, but the tax reduction and the withholding exemption are computed by the employer or social secretariat; Flie must not compute or claim them.","Split on 23 December 2026 from lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7; this record states only the employer's withholding tax not paid over (art. 95/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7","evidenceIds":["e2"],"note":"Atomic successor: the employer's withholding tax not paid over (art. 95/1)."},{"type":"IMPLEMENTS","target":"lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7","evidenceIds":["e2"],"note":"Art. 95/1 implements art. 275/1 ITC 1992, whose hour ceilings that record holds."}]}
```

## lk-94810186-055a-4d8a-a7c7-746f658d6a32

- inputSha256: `24a4e93dd2ba7e1e7418ad300c4c3ca3958be650f388ebc35e20b01695a0b471`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-854a518a695a7dc0d9d63e83 (context), annual-holidays-laws-1971/p-236b7dc551bd03967a8ef356 (cited), annual-holidays-laws-1971/p-117e1743ebdb58517a591beb (context), decree-law-1944-12-28-social-security-workers-fr/p-12b2555e2867fd05ad9698a0 (context), decree-law-1944-12-28-social-security-workers-fr/p-cf85679bcf39073977dd561e (cited), decree-law-1944-12-28-social-security-workers-fr/p-0ab24d4b209466e0e18d27b6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-94810186-055a-4d8a-a7c7-746f658d6a32","kind":"financial","title":"Annual holidays laws art. 65, para. 2: the 10.27% part of the holiday contribution may be disapplied by the King for employers paying into the construction workers' subsistence fund, which then transfers the amounts to the holiday-pay institution","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"De Koning kan beslissen dat het deel van 10,27 %"},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek, het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek"},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"In dat geval stort het fonds voor bestaanszekerheid aan de instelling die belast is met het betalen van het vakantiegeld aan de werknemers die bij de aan dit fonds bijdrageplichtige werkgevers waren tewerkgesteld, het bedrag van de werkelijk ge"},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"De Koning kan beslissen dat een deel van 8 % of van 6 %, begrepen in de jaarlijkse bijdrage van 10,27 %"},{"id":"e5","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"Une part de 10,27 p.c. comprise dans la cotisation de 16,27 p.c."},{"id":"e6","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"c) de 6 p.c. dans le cas vis"},{"id":"e7","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"relatif aux employeurs devant cotiser au Fonds de s"},{"id":"e8","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"(1)<L 2023-11-05/04, art. 13, 069; En vigueur : 01-04-2015>"}],"actor":{"text":"The King; employers liable to contribute to the Subsistence Security Fund for construction workers (Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid).","evidenceIds":["e1","e2"]},"action":{"text":"The King may decide that the 10.27% contribution part (as a whole) does not apply to those employers; the subsistence fund then transfers the contributions actually collected for that part to the institution that pays holiday pay to their workers.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only when the contribution owed to the construction fund is intended to grant the double holiday pay for the second week, ordinary and double pay for the third and fourth weeks and pay for other assimilated days (other than military service and strike).","evidenceIds":["e2"]}],"quantities":[{"text":"The annual holiday contribution is 10.27%; para. 1 contains a parallel general mechanism for parts of 8% or 6% for employers contributing to any subsistence fund.","evidenceIds":["e1","e4"]},{"text":"Art. 3, § 1, of the decree-law of 28 December 1944 (French consolidated text) places the 10.27% share within the 16.27% contribution of art. 38, § 3, 8°, of the Act of 29 June 1981; by derogation, art. 3, § 2, c), sets that 16.27% at 6% in the case of art. 65, § 2, of the holiday laws for employers who must contribute to the construction workers' subsistence fund. Art. 3 in this wording was replaced by the Act of 5 November 2023 with effect from 1 April 2015.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Enabling provision; the royal decree by which the King exercised it for construction and the construction holiday fund's collection arrangements were not read. Art. 3, § 2, c), of the decree-law of 28 December 1944 does set a 6% rate for the art. 65, § 2, case, which presupposes the mechanism, but it is not itself the royal decree. Contribution figures may since have changed (Justel French text updated to 9 June 2026; Dutch text not obtained). For Flie this shows that blue-collar construction holiday pay is funded through sector funds and contributions, not computed by the employer; Flie's payroll export should pass worked and absence days, not holiday pay amounts (product inference).","Follow-up 2026-12-10: art. 3 of the decree-law of 28 December 1944 is now archived (decree-law-1944-12-28-social-security-workers-fr, French consolidated text updated to 9 June 2026) and read. It corrects the earlier reference: the 10.27% share sits in art. 3, § 1 (not § 4) as replaced by the Act of 5 November 2023 with effect from 1 April 2015, and § 2, c) sets the contribution at 6% for construction employers in the art. 65, § 2, case. The royal decree using the power remains unread."]}
```

## lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa

- inputSha256: `4c19a5c4eab3c2bd842f012f7114f53b9d27056606bbf44e60644bb7b02b9f56`
- dependencyDigests: `{"lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9": "5b3da5bb56f23e40c00f44296e84088661a13d4cc20f1d28a51ca3c0f84c6799", "lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209": "5295a53db98606e20b12ae5666e39daf8add9158aa02fc5bf366fadcd5edfa5c"}`
- passages: fps-employment-basic-safety-training-faq/p-f9c63edca8bf0522ed2c58ea (context), fps-employment-basic-safety-training-faq/p-d8594a10ac16e820cd511150 (cited), fps-employment-basic-safety-training-faq/p-ac1a001ed672470a87c056fc (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context), pc124-cao-2026-03-19-safety-refresher/p-c9c1dbb72ed187b97a391bc1 (context), pc124-cao-2026-03-19-safety-refresher/p-38c8db9108822a7fc4463fa5 (cited), pc124-cao-2026-03-19-safety-refresher/p-eb5fee3748cd0d2f04168e9f (context), pc124-cao-2026-03-19-safety-refresher/p-5493d6dd668d969204b44ab9 (cited), pc124-cao-2026-03-19-safety-refresher/p-9e1d23ab0625e152f92765f6 (cited), pc124-cao-2026-03-19-safety-refresher/p-0a46e497f255a8a6d76c7e5d (context), pc124-cao-2026-03-19-safety-refresher/p-0de4de82c43787c4fa7cfe2a (cited), pc124-cao-2026-03-19-safety-refresher/p-0456e8ae4afacef362f6435f (context), pc124-cao-2022-05-12-basic-safety/p-08c5b326d37ea8a81584a5f9 (cited), pc124-cao-2022-05-12-basic-safety/p-91124188e214001beb8fd084 (context), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), pc124-safety-cao-binding-2026-09-03/p-0ab7eb48116467c2e3840ec6 (cited), pc124-safety-cao-binding-2026-09-03/p-a794b47587c4b1359a0ba1e0 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa","kind":"reference","title":"Basic safety training FAQ (guidance, not law) on repetition: art. 50bis § 3 of the royal decree of 25 January 2001 has the training repeated at regular intervals unless the employer shows that its workers' knowledge stays current, without a fixed rhythm; per the FAQ, a company that regularly trains its workers in safety (toolbox meetings, a yearly safety day or other trainings) need not repeat the basic module as such; for manual workers (arbeiders) of PC 124 employers the CAO of 19 March 2026 (declared generally binding) adds a refresher every 10 years from 1 April 2026, for which a new VCA diploma is an alternative","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"Een ritme of termijn wordt daar niet expliciet opgeplakt maar het KB bepaalt wel het volgende: “De"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"werknemers regelmatig bijschoolt op het vlak van veiligheid (bv. via toolboxmeetings, een jaarlijkse"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"per se te laten herhalen."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-38c8db9108822a7fc4463fa5","quote":"\"Artil<el 11/1. § 1. Vanaf 1 april 2026 zijn de"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"(basis)veiligheidsopleiding moet elke 10 jaar"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"van de (basis) veiligheidsopleiding uiterlijk op 31"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"december 2035 plaatsvinden. Vervolgens"},{"id":"e10","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"§ 4. Het behalen van een nieuw VCA-diploma"},{"id":"e11","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"geldt eveneens als alternatief voor de verplichte"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"paragraaf die na 31 maart 2026 in de sector"},{"id":"e13","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"uiterlijk 10 jaar na hun intrede in de sector."},{"id":"e14","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-08c5b326d37ea8a81584a5f9","quote":"het Bouwbedrijf ressorteren en op de arbeiders die"},{"id":"e15","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-0ab7eb48116467c2e3840ec6","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e16","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e17","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers of workers who followed the basic safety training.","evidenceIds":["e1","e4"]},"action":{"text":"Per the FAQ, the decree sets no fixed rhythm or term for repeating the training; a company that regularly trains its workers in safety (for example toolbox meetings or a yearly safety day) need not repeat the basic module as such. Binding text (art. 50bis § 3, second paragraph): the training is repeated at regular intervals unless the employer can show that its workers' knowledge stays current through regular or continuous training and information and practical experience.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Art. 50ter keeps stricter sector rules in force. For manual workers (arbeiders) within art. 1 of the PC 124 basic safety training agreement of 12 May 2022, art. 11/1 inserted by the CAO of 19 March 2026 requires a refresher of the (basic) safety training every 10 years from 1 April 2026; obtaining a new VCA diploma also counts as an alternative to the mandatory refresher (art. 11/1 § 4). Workers exempted under art. 6 of the 2022 agreement have their first refresher by 31 December 2035 at the latest if they entered the sector before 1 April 2026, and at the latest 10 years after entering the sector if they enter after 31 March 2026 (details in the target record). The FAQ version of 2 June 2026 does not mention it, so the FAQ's 'no fixed rhythm' does not hold for these PC 124 workers.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"PC 124: a refresher every 10 years from the date on the training attestation, or a new VCA diploma instead; art. 6 workers: first refresher by 31 December 2035 at the latest if they entered the sector before 1 April 2026, at the latest 10 years after entry if they enter after 31 March 2026.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]},{"text":"General binding force: the agreement (199090/CO/124) was made generally binding by the royal decree of 3 September 2026 (Belgian Official Gazette of 28 September 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 April 2026, less than a year before 28 September 2026, so it is generally binding from 1 April 2026.","evidenceIds":["e15","e16","e17","e18"]}],"limitations":["Source of the repetition answer: Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","The PC 124 agreement of 19 March 2026 (199090/CO/124) was declared generally binding by royal decree of 3 September 2026 (archived as pc124-safety-cao-binding-2026-09-03, Official Gazette 28 September 2026); quotes come from the deposited copy, whose extraction keeps OCR errors such as 'Artil<el'. The start of the general binding force is in the timing claims.","For Flie: toolbox meetings and safety days could be recorded as training events per worker, and for PC 124 workers the attestation date could drive a refresher reminder for the office; Flie does not decide whether the evidence suffices and never blocks check-in on it.","LR5 improvement 2026-12-11: created as a successor of lk-8b0159bb-0596-4ddf-a20c-7eb2dc38bf74 after the initial reviews run-lr5-opus-w2-053a-a and run-lr5-opus-w2-053a-b (ATOMICITY); claims re-read against the original passages cited here.","LR5 improvement 2026-12-11: after the final reviews run-lr5-opus-w2-finF3-a and run-lr5-opus-w2-finF3-b (EXCEPTIONS, TIME) the PC 124 exception adds the new-VCA-diploma alternative of art. 11/1 § 4 (e10, e11), the first-refresher rule for art. 6 workers entering after 31 March 2026 (e12, e13) and the scope 'arbeiders' of art. 1 of the 2022 agreement (e14). The refresher's content and minimum duration (art. 11/2) are recorded in lk-56637bd9-12f9-4482-8997-b5c8009cb75e, not here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8b0159bb-0596-4ddf-a20c-7eb2dc38bf74","evidenceIds":["e1","e2","e3"],"note":"Independently amendable claim taken out of the historical composite record, with its original evidence."},{"type":"DEPENDS_ON","target":"lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9","evidenceIds":["e4"],"note":"The binding repetition rule of art. 50bis § 3, second paragraph, is recorded in the target; this record holds the FAQ's reading of it."},{"type":"DEPENDS_ON","target":"lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"],"note":"The PC 124 ten-yearly refresher, its start date and transitional deadline are recorded in the target."}]}
```

## lk-9f951b8b-0e76-472d-a2ee-a0c01df27704

- inputSha256: `78345b7b3290e1a993bd6380ffa93801d65d3bd4e48e003424b11572b27f4674`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), rva-communications-royal-decree-2011/p-2f9920b1d692f59a3ec504fc (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (cited), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f951b8b-0e76-472d-a2ee-a0c01df27704","kind":"deadline","title":"Technical disruption: the employer notifies the RVA electronically of the date and nature of the disruption and the start of the suspension by the first working day after it, and the list of suspended manual workers within six days; late or missing notices cost six days' normal wage (Employment Contracts Act art. 49, section 1, fourth, fifth and eighth paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"de datum en de aard van de technische stoornis;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>"},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49,"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>"},{"id":"e16","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e18","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Employer of manual workers whose contracts are suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e10","e11"]},"action":{"text":"Must communicate electronically to the National Employment Office (RVA), under the detailed rules set by the King: (1) by the first working day after the day of the disruption, the date and nature of the disruption and the date the suspension began; (2) within six days after the day of the disruption, a list with the name, first names and social-security identification number of the manual workers whose contracts are suspended (art. 49, section 1, fourth and fifth paragraphs).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e11","e12","e13","e18"]},{"text":"Sanction: an employer that does not comply with these two communication formalities, or complies late, must pay the worker his normal wage for six days starting on the first day of unemployment (art. 49, section 1, eighth paragraph). This sanction covers only the fourth- and fifth-paragraph communications.","evidenceIds":["e5"]},{"text":"The King sets the conditions under which these electronic communications may be replaced by a registered letter to the unemployment office of the place where the undertaking is established (art. 49, section 1, tenth paragraph); see record lk-3a59ab79-4eb5-4a28-91fa-f130da600156 for art. 3 of the royal decree of 14 November 2011.","evidenceIds":["e6"]}],"exceptions":[{"text":"For the first month of unemployment for technical disruption, the monthly first-day communication of art. 49, section 2, may also count as the fifth-paragraph list (royal decree of 14 November 2011, art. 1, second paragraph; record lk-5773e314-e4ff-483e-a247-4d7e4060ecfb).","evidenceIds":["e9"]}],"timing":[{"text":"First communication at the latest on the first working day after the day of the disruption; list within six days after the day of the disruption. Both paragraphs have their wording from the Act of 4 July 2011 (in force 1 October 2011); the six-day sanction dates from the Act of 26 June 1992 (in force 10 July 1992).","evidenceIds":["e1","e4","e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","Royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation with text updates to 20 July 2016; later amendments, if any, were not verified.","The detailed rules of the King on the content and channel of these communications beyond art. 1 and art. 3 of the royal decree of 14 November 2011 were not read for this record. Whether the six days of the list are calendar days is not stated in art. 49 and stays unknown.","For Flie: the RVA communications are official acts outside Flie; Flie never claims them made, and a missing communication is shown to the office as a warning, never as a block on a worker.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the first-working-day communication, the six-day list and their six-day wage sanction.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1","e4","e5"],"note":"Atomic successor: the two communications of art. 49, section 1, fourth and fifth paragraphs, and their sanction (eighth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f890a0ca-8581-4808-9127-ba506aff45c4

- inputSha256: `553af19315577f2809c7ecadef385aea2d7667193e0a69c81ac60b7b26f2260c`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-8462a02d0ef836167a2befdd (context), collective-agreements-act-1968/p-dd2d9e3842ad989d3b7346ad (cited), collective-agreements-act-1968/p-eeac7a0af724ca73ebcc1af7 (cited), collective-agreements-act-1968/p-773bce9afb1625f27c693bdb (context), association-work-act-2020-12-24/p-0bd272afcd481055e8b3e118 (context), association-work-act-2020-12-24/p-082d03eff04406c129fa0396 (cited), association-work-act-2020-12-24/p-b104184fe21b7ce18a03fd18 (context), association-work-act-2020-12-24/p-89ef36e921f5f043deb924a5 (context), association-work-act-2020-12-24/p-197194d4e7aa85d2b1366860 (cited), association-work-act-2020-12-24/p-cb6fb42224c3eaf0fd5165fc (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f890a0ca-8581-4808-9127-ba506aff45c4","kind":"definition","title":"Personal scope of the collective agreements act: employees, employers, organisations, assimilated persons and exclusions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"Deze wet is van toepassing op de werknemers en op de werkgevers alsook op de organisaties."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"1. werknemers : de personen die anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"3. Deze wet is niet van toepassing op :"},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"degenen die in dienst zijn van de Staat, de Gemeenschappen, de Gewesten, de Gemeenschapscommissies, de provincies, de gemeenten"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"(4. werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.)"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"De Koning kan evenwel, bij gemotiveerd en in Ministerraad overlegd besluit, de toepassing van deze wet geheel of gedeeltelijk uitbreiden"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"<W 2022-12-26/27, art. 3, 034; Inwerkingtreding : 06-02-2023>"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"behoudens de personen in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"(3)<W 2018-07-18/03, art. 32, 029; Inwerkingtreding : 20-02-2018>"},{"id":"e11","sourceId":"association-work-act-2020-12-24","passageId":"p-082d03eff04406c129fa0396","quote":"ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof"},{"id":"e12","sourceId":"association-work-act-2020-12-24","passageId":"p-197194d4e7aa85d2b1366860","quote":"behoudens de personen in de zin van de wet van 24 december 2020 betreffende het verenigingswerk voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet."},{"id":"e13","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"2. werkgevers : de personen die de onder 1 bedoelde personen te werk stellen;"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"degenen die in dienst zijn van buitenlandse openbare overheden, met uitzondering van de diplomatieke zendingen"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"(Degenen die tewerkgesteld zijn in centra voor beroepsopleiding met toepassing van de wetgeving betreffende de arbeidsbemiddeling of beroepsopleiding van werkzoekenden;)"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"(de door het Rijk gesubsidieerde personeelsleden die in dienst zijn van de gesubsidieerde inrichtingen van het vrij onderwijs.)"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"de personen die worden tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"in zoverre het overeenkomsten betreft die het recht op opleiding regelen of loontoeslagen voorzien voor avond-, nacht- en zondagsarbeid."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"De in het tweede lid bedoelde bevoegdheden van de Koning verstrijken de dag waarop de regeling, ingevoerd bij de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel toepasselijk wordt verklaard op de betrokken personen"}],"actor":{"text":"Employees, employers and organisations; persons working under the authority of another person other than under an employment contract are assimilated to employees, and those who employ them to employers.","evidenceIds":["e1","e2","e14"]},"action":{"text":"The Act applies to them; nullity of the employment contract cannot be invoked against its application in the cases listed in art. 2, para. 2.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 2, para. 3 excludes staff of the State, Communities, Regions, provinces, municipalities and their public institutions (with listed exceptions), staff of foreign public authorities (with exceptions), trainees in vocational training centres, State-subsidised staff of subsidised free education and PWA workers.","evidenceIds":["e4","e5","e15","e16","e17","e6"]},{"text":"Persons employed under art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, in compliance with all conditions of that article, are excluded only insofar as the agreements regulate the right to training or provide wage supplements for evening, night and Sunday work (art. 2, para. 3, 5°).","evidenceIds":["e4","e18","e19"]},{"text":"The King may extend the Act wholly or partly to excluded public-sector persons by reasoned decree deliberated in the Council of Ministers; that power lapses on the day the arrangement of the Act of 19 December 1974 on relations between the public authorities and the trade unions of their staff is declared applicable to the persons concerned.","evidenceIds":["e7","e20"]},{"text":"Exclusions from the assimilation that must not be relied on for current periods: (1) the consolidated text still prints an exclusion for persons covered by chapters 1 and 2 of title 2 of the Act of 18 July 2018 (meeting its art. 26 conditions) and for persons providing services for the allowance of art. 90, first paragraph, 1° bis of the Income Tax Code 1992 (footnote: Act of 18 July 2018, in force 20 February 2018), but the Constitutional Court annulled provisions of that Act by judgment 53/2020 (its extent and effect in time are in the limitations); (2) the exclusion for association work that art. 48 of the Act of 24 December 2020 added from 1 January 2021 (conditions of its art. 42) lost its object when that Act ceased to have effect on 31 December 2021 (its art. 72), so it only matters for work done in 2021.","evidenceIds":["e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","For a private construction employer the exclusions are unlikely to apply, but the employer's own category is not verified here. The consolidation no longer prints the words that art. 48 of the Act of 24 December 2020 added (footnote (5)); it shows a deletion there ('[7 ...]7'), whose footnote names the Act of 17 March 2022, art. 8, in force 1 January 2022.","Judgment 53/2020 of the Constitutional Court of 23 April 2020 is not archived. According to the Court's information note on its website (read on 24 December 2026), it annuls the Act of 18 July 2018, so also its art. 32, which inserted the first exclusion, and keeps the effects of the annulled provisions for activities performed up to and including 31 December 2020. The archived Act of 24 December 2020 confirms only that provisions inserted by the 2018 Act were annulled by that judgment; Justel's text of art. 2 does not mark the annulment.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-06","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fc92807d-2576-445a-a9fe-c919678c198a

- inputSha256: `5317c9523c875a13e13f0dae642e0a0c456aff59150e797aa21d8c9f7d67bdb9`
- dependencyDigests: `{"lk-5773e314-e4ff-483e-a247-4d7e4060ecfb": "a0162e8244fb2f8f8ec53191ed20c85f2e8cbd79f799e341e32cbb98ce51b9bc", "lk-7823248d-f82c-451b-a357-277e5dd9182c": "82e172c5dc09aec06f344e71b7770da394374769c3d5b80b3b0d748566efc488"}`
- passages: employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc92807d-2576-445a-a9fe-c919678c198a","kind":"financial","title":"Technical disruption: if the employer does not make, or makes late, the monthly first-day communication of art. 49, section 2, the seventh paragraph of section 1 applies, so the worker's wage stays with the employer for the whole suspension (Employment Contracts Act art. 49, section 2, last paragraph)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"1, zevende lid, van toepassing."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De Koning bepaalt de nadere regels betreffende deze mededeling."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e15","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Employer of a manual worker whose contract is actually suspended for a technical disruption under art. 49 and that has to communicate the first day of actual suspension in each calendar month (art. 49, section 2, first paragraph).","evidenceIds":["e1","e9"]},"action":{"text":"If the employer does not comply with the monthly first-day communication duty, or complies late, the provisions of art. 49, section 1, seventh paragraph, apply: the worker's wage remains payable by the employer for the whole duration of the suspension of the contract.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e9","e10","e11","e15"]},{"text":"The duty sanctioned is the communication, immediately and electronically, to the RVA of the first day of actual suspension under art. 49 in each calendar month (section 2, first paragraph); its day, window and content are set by art. 1 of the royal decree of 14 November 2011 (record lk-5773e314-e4ff-483e-a247-4d7e4060ecfb).","evidenceIds":["e1","e6"]},{"text":"Paragraph count: section 1 reads (1) suspension and seven days' wage, (2) interrupted day, (3) refusal of replacement work, (4) first-working-day communication with points 1° and 2°, (5) six-day list, (6) director's refusal, (7) 'In dat geval blijft het loon ... voor de volledige duur van de schorsing', (8) six-day sanction, (9) works council, (10) registered letter. The eighth paragraph itself calls the two communications the fourth and fifth paragraphs, which confirms this count; the reference therefore imports the seventh paragraph's consequence, not the six-day sanction.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"No monthly communication (and so no sanction for its absence) is due for a worker for whom a communication was already made in that calendar month under art. 50, third paragraph, or art. 51, section 3quater, first paragraph (art. 49, section 2, exemption paragraph).","evidenceIds":["e7"]}],"timing":[{"text":"Section 2 was inserted by the Act of 22 June 2012, in force 1 October 2012.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","The opening words of the seventh paragraph ('In dat geval') refer to the director's refusal; the cross-reference is read as importing only the consequence. The Belgian Official Gazette text of the Act of 22 June 2012 and its preparatory works are not archived; reading the reference as a drafting slip meaning the six-day sanction has no basis in the archived text. Art. 50 and art. 51, section 3quater, likewise sanction a missing monthly communication with wage for the days actually suspended.","The sentence of section 2 requiring the employer to state in the communication whether it has a training plan under art. 51ter (Act of 27 December 2012) is shown in the consolidation with an undetermined entry into force ('onbepaald') and is not stated here as in force.","The consequence itself is stated in record lk-7823248d-f82c-451b-a357-277e5dd9182c (art. 49, section 1, seventh paragraph).","For Flie: the RVA communications are official acts outside Flie; Flie never claims them made, and a missing communication is shown to the office as a warning, never as a block on a worker.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the wage consequence of a missing or late monthly first-day communication under section 2.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 49, section 2, last paragraph, with the exemption of section 2."},{"type":"DEPENDS_ON","target":"lk-5773e314-e4ff-483e-a247-4d7e4060ecfb","evidenceIds":["e1","e6"],"note":"Royal decree of 14 November 2011, art. 1, implementing section 2 ('De Koning bepaalt de nadere regels betreffende deze mededeling'): day and window of the monthly communication whose absence is sanctioned (target record)."},{"type":"DEPENDS_ON","target":"lk-7823248d-f82c-451b-a357-277e5dd9182c","evidenceIds":["e2","e3","e4"],"note":"The sanction applies the consequence of art. 49, section 1, seventh paragraph (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### joint-committee-royal-decree-1973-05-18 p-a74c224de0380077f9dbcac7 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Tekst
```

### joint-committee-royal-decree-1973-05-18 p-44b867ececa1090eb17ca268 (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Artikel 1.<KB 1987-03-11/30, art. 1, 003; Inwerkingtreding : 29-03-1987> Er wordt een paritair comité opgericht "Paritair Comité voor de stoffering en de houtbewerking" genaamd, [1 bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :
1° het vervaardigen en afwerken van meubelen en van hun versiering, ongeacht de aangewende techniek, metalen meubelen uitgezonderd;
onder "meubelen" wordt verstaan elk voorwerp dat of elke toerusting die deel uitmaakt van een woning of van om het even welk ander gebouw, ondermeer :
a) zetels,
b) kinder-, tuin-, school-, strand-, kampeer-, laboratorium-, kliniek-, kerk-, keuken-, kantoor-, radio- en T.V.-meubelen,
c) isothermische meubelen,
d) hakborden en meubelen voor slagerijen,
e) toonbanken,
f) piano's, orgels, harmoniums en andere houten muziekinstrumenten,
2° het ineenzetten en het afwerken van matrassen uit rubber of uit soortgelijke vervangingsstoffen wanneer deze activiteiten verricht worden in ondernemingen waar meubelen vervaardigd worden;
3° het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen die tot het ressort van het Paritair Comité voor het bouwbedrijf behoren, van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;
(4° het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
5° het vervaardigen van lijkkisten;
(6° het verhuren en/of het plaatsen van alle materieel, met uitzondering van geluids-, beeld-, signalisatie- en belichtingsinstallaties, voor het inrichten van beurzen, tentoonstellingen, feestelijkheden;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
(7° het vervaardigen, ongeacht de aangewende techniek, het verhuren en/of het plaatsen van stands, toneel-, feest- of televisiedecors, tribunes;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
8° de kistenmakerijen, de klompenmakerijen, de kuiperijen, het vaatwerk en de wagenmakerijen;
9° de mandenmakerijen, met inbegrip van elke vervaardiging uit teenwilg, rotan, riet of uit enig andere vervangingsstof;
10° het vervaardigen van brandhout;
11° het vervaardigen van voorwerpen uit kurk of uit kurkagglomeraat;
12° het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;
```

### joint-committee-royal-decree-1973-05-18 p-6053895cd1aba1a1757b0c7a (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
13° het vervaardigen van borstels en van penselen, met inbegrip van het bereiden van de vezels en van het haar;
14° het vervaardigen van sportartikelen, met inbegrip van duivensportartikelen, van turn- en visgereedschap, uit hout, rotan of uit enig andere vervangingsstof;
(15° de groot- en/of kleinhandel, met inbegrip van de in- en uitvoer, in niet-metalen meubelen, met of zonder verdere afwerking, levering, plaatsing, onderhoud, herstelling en voor zover de onderneming niet ressorteert onder het Paritair Comité voor de grote kleinhandelszaken of het Paritair Comité voor de warenhuizen.) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
16° het vervaardigen van speelgoed en van kinderwagens tenzij het geraamte hiervan uit metaal, plastiek of uit enig andere vervangingsstof is vervaardigd en de bewerking of de montage van voormelde voorwerpen een techniek of een vakkennis vereisen eigen aan de metaal-, machine- en electrische bouw;
17° de houtdraaierijen, ondermeer het vervaardigen van :
a) hakken en schoenleesten uit hout of uit vervangingsstoffen,
b) onderdelen uit hout of uit vervangingsstoffen voor de textielnijverheid,
c) houten pijpen,
d) ladders,
e) kapstokken,
f) houten modellen,
g) riemschijven,
h) andere kleine voorwerpen uit hout, houtmeel of uit enig andere vervangingsstof wanneer de bewerking hiervan een techniek of een vakkennis vereist eigen aan de houtbewerking,
18° het vervaardigen van stoppen, met uitzondering van deze in metaal of in plastiek;
19° het opslaan van meubelen, op voorwaarde dat die activiteit in ondergeschikte orde niet tot een vervoersactiviteit behoort (en deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit); <KB 2007-05-07/45, art. 1, 1°, 005; Inwerkingtreding : 10-06-2007>
20° het vervaardigen van houtvezels en houtwol;
21° het vervaardigen of het laten vervaardigen, ongeacht de aangewende techniek, of het verhandelen, en dit in alle stadia van de afwerking, van verpakkingen in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, ondermeer van kisten en kratten, fruit- en groentenkisten, laadborden, kabelhaspels, vaten, schotten en van enig ander voorwerp dat rechtstreeks of onrechtstreeks betrekking heeft op voormelde voorbeelden van verpakking;
voor de toepassing van het eerste lid wordt onder "ondernemingen die verpakkingen laten vervaardigen" verstaan, de ondernemingen waarvan de hoofdactiviteit bestaat in het vervaardigen van verpakkingen maar die daarvoor gedeeltelijk een beroep doen op onderaannemers;
het terugwinnen, het opslaan (op voorwaarde dat deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit), het herstellen [1 , het verhuren]1 of het verhandelen van de in het eerste lid bedoelde verpakkingen of het laten verrichten van voormelde activiteiten door derden; <KB 2007-05-07/45, art. 1, 2°, 005; Inwerkingtreding : 10-06-2007>
de ondernemingen, met uitsluiting van deze die tot het ressort van het Paritair Comité voor het havenbedrijf behoren, waarvan de werklieden in hoofdzaak tewerkgesteld zijn aan het vervaardigen, ongeacht de aangewende techniek en dit in alle stadia van de afwerking, van industriële verpakkingen, in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, met het oog op de opslag, het vervoer of de distributie van goederen.
```

### joint-committee-royal-decree-1973-05-18 p-4d46ac4c70ccc09d24e8b2dc (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
(22° het verhuren van ruimten voor tentoonstellingen, beurzen, feestelijkheden, het al dan niet bestendig uitstallen van koopwaar, manifestaties van welke aard ook;
23° het inrichten van stands, tentoonstellingen, beurzen.) <KB 1991-06-19/31, art. 2, 004; Inwerkingtreding : 1991-07-20>
(Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een productie- of handelsactiviteit.) <KB 2007-05-07/45, art. 2, 005; Inwerkingtreding : 10-06-2007>
[2 Het paritair comité is evenmin bevoegd voor de bedienden van de ondernemingen die ressorteren onder het Paritair Comité voor de zelfstandige kleinhandel of het Paritair Comité voor de bedienden uit de internationale handel, het vervoer en de logistiek.]2
----------
(1)<KB 2021-03-28/03, art. 1, 006; Inwerkingtreding : 01-04-2021>
(2)<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>
```

### joint-committee-royal-decree-1973-05-18 p-8326da865d05c730c1d7cff0 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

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
Dossiernummer : 1973051804
Naar boven
Naar boven
```

### joint-committee-royal-decree-1973-05-18 p-23ee5baef45aabfe2937b550 (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Titel
1973051807
18 MEI 1973. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking. (NOTA : Raadpleging van vroegere versies vanaf 26-07-1983 en tekstbijwerking tot 01-04-2021)
Publicatie: 25 juli 1973
Nummer: 1973051807
bladzijde: 8656
Dossiernummer: 1973-05-18/04
Inwerkingtreding : 4 augustus 1973
5 gearchiveerde versies
3 uitvoeringbesluiten
```

### joint-committee-royal-decree-1973-05-18 p-f738530bc066ed30459a3480 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Inhoudstafel
```

### joint-committee-royal-decree-1973-05-18 p-c51e3a6f54f56908317daf9c (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Art. 2. <Opheffingsbepaling>
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (context by lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4; excerpt; retrieve the complete passage with source.passages)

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

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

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

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (cited by lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (cited by lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-d9c9e135144d2300a0293d37 (context by lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4)

```text
Art. 52.� 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste ��n maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anci�nniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
� 2. Het in � 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij � 1 voorgeschreven loon.
Het in � 1 bedoelde loon is echter verschuldigd:
1� voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij � 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2� wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
� 3. Het in � 1 bedoelde loon is niet verschuldigd aan de werkman :
1� die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2� wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
� 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in � 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 � 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 � 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 � 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
Artikel 1.Er wordt een paritair comité opgericht, genaamd "Paritair Comité voor het bouwbedrijf", dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :
a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :
- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;
- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;
(- de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen; (Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>
- de ondernemingen in onroerende goederen). <KB 15-10-1982>
(- de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren.
Onder groothandel in bouwmaterialen wordt verstaan : aankopen, verkopen, vervoeren, op voorraad houden, verpakken en alle andere activiteiten die met handeldrijven in bouwmaterialen verband houden.
Onder bouwmaterialen wordt verstaan : de grondstoffen, afgewerkte materialen, benodigdheden voor het optrekken, onderhouden of herstellen van bouwwerken;
- de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen; en dit ongeacht de gebruikte technieken en ongeacht de gebruikte producten, met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;
- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :
- zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
- baggerwerken;
- (grondwerk en/of graafwerk, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand, reinigen van het grondwater dat ontstaat naar aanleiding van grond- en/of graafwerken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;
- de fabricage en tevens het plaatsen van prefabelementen, zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
- het plaatsen van prefabelementen;
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (cited by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-67e95639-28d3-4660-bd83-c3159f4635fd, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
- het restaureren, reinigen en wassen van gevels en monumenten;
- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen); <KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>
- asfalteren en bitumeren;
- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;
- stukadoors- en pleisterwerk;
- voegwerk;
- stuc- en staffwerk;
- (thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- dakbedekkingen;
- timmerwerk, met uitzondering van het monteren van metalen gebinten;
- glas-, spiegel- en glas-in-loodwerk en het verwerken van alle doorschijnende of doorzichtige materialen (benevens het inzetten van vensterglas, veiligheidsglas, spiegels, glas in lood en alle andere doorschijnende of doorzichtige materialen, het bouwen van wanden en daken van glasbeton, het voorbereidend en bijkomend werk dat voor de uitvoering ervan nodig is);
- schilderen, stofferen en behangen;
- marmerwerk;
- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;
- aanleggen en onderhoud van spoorwegen;
- oprichten van steigers;
- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;
- (...) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
```

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-67e95639-28d3-4660-bd83-c3159f4635fd, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
- (de betonbereiding in daartoe speciaal uitgeruste centrales en/of de levering van beton aan de verbruikers); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- het maken en/of het plaatsen van sierschoorstenen;
- het plaatsen van afsluitingen;
- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comité voor het groefbedrijf ressorteert;
- het vervoer te water eventueel door een der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
(- aanmaak van asfalt uitsluitend voor wegenbouw in daartoe speciaal uitgeruste centrales;
- bekistings- en/of ontkistingswerkzaamheden;
- aanleggen van zwembaden;
- injecteren van gevels en/of wanden, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- aanbrengen van voegen aan bruggen en/of wegen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- betonherstelling en/of betonhars, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bedekken en/of waterdichtmaken van bouwwerken en kunstwerken, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bodemsaneringswerken, waarvoor geen specifieke chemische procédés worden gebruikt, met inbegrip van ex situ en in situ reiniging, opslaan en/of behandelen van uitgegraven en getransporteerde grond;
- de verwerking van inerte en niet-gevaarlijke afvalstoffen in installaties die overwegend dienen voor afvalstoffen afkomstig van bouwwerken;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan.
(Tot de bevoegdheid van het paritair comité behoren eveneens, de ondernemingen, met name de natuurlijke personen of de rechtspersonen, of de particulieren, die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die bouwwerken en tot voormelde werklieden.) <KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>
[1 Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1
----------
(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>
```

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-67e95639-28d3-4660-bd83-c3159f4635fd, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### employment-contracts-act-1978 p-48eab8d35c32d2956da2dc21 (context by lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f, lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Tekst
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-13de1ec00a8c82ac093a302b (cited by lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f, lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Artikel 1.Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden.
Zij is ook van toepassing op de bij het eerste lid bedoelde werknemers, tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten, de gemeenten, de openbare instellingen welke eronder ressorteren, de instellingen van openbaar nut en de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs, en wier toestand niet statutair geregeld is.
[2 Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]2
----------
(1)<W 2018-07-18/03, art. 28, 088; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>
```

### employment-contracts-act-1978 p-1d0dee33366a42aeb74f36e9 (cited by lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f, lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f, lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-f890a0ca-8581-4808-9127-ba506aff45c4, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f, lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-f890a0ca-8581-4808-9127-ba506aff45c4, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 72.Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.
[1 In afwijking van het eerste lid, treden de artikelen 60 tot 66 in werking op 1 januari 2021 en zijn ze]1 van toepassing op de vanaf 1 januari 2021 behaalde of verkregen inkomsten.
[1 In afwijking van het eerste lid, treden de artikelen 67 en 68 in werking op 1 januari 2021.]1
In afwijking van het eerste en tweede lid :
- heeft artikel 64, 1°, uitwerking op de vanaf 1 juli 2016 betaalde of toegekende inkomsten;
- heeft artikel 64, 2°, uitwerking op de inkomsten die zijn verkregen of behaald vanaf 1 januari 2018.
----------
(1)<W 2022-01-21/03, art. 128, 003; Inwerkingtreding : 28-01-2022>
```

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-3b5446c7-72ab-472b-8bcc-e0d87956cd3f, lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-f890a0ca-8581-4808-9127-ba506aff45c4, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### employment-contracts-act-1978 p-93573d772f2e6fac88e0339b (context by lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (cited by lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 49.[2 � 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de be�indiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1� de datum en de aard van de technische stoornis;
2� de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 � 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, � 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van � 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-107ace6e3c66c1f716109fd1 (context by lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 46bis. <W 1985-07-17/41, art. 8, 010> De bepalingen van dit hoofdstuk zijn ook toepasselijk op de andere minderjarige werknemers dan die welke in deze wet beoogd zijn.
TITEL II. _ DE ARBEIDSOVEREENKOMST VOOR WERKLIEDEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-c07aba28dc0d33e9d4439f3f (cited by lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 47. De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden.
```

### employment-contracts-act-1978 p-072283fca7ba285c0ad65af6 (context by lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 2bis.<Ingevoegd bij W 2001-05-22/33, art. 34; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001> Voor de toepassing van deze wet, moeten niet als loon worden beschouwd : de uitkeringen in speci�n of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1, worden toegekend.
----------
(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-3c3205df-d0b1-4d97-a559-66fc9e84750b, lk-52e54d13-5186-4829-b12f-bd72434efa10, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-7823248d-f82c-451b-a357-277e5dd9182c, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (context by lk-52e54d13-5186-4829-b12f-bd72434efa10)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Inhoudstafel
```

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### annual-holidays-laws-1971 p-854a518a695a7dc0d9d63e83 (context by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 64. (Opgeheven) <W. 27-12-1973, art. 1>
```

### annual-holidays-laws-1971 p-236b7dc551bd03967a8ef356 (cited by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 65. <W 2001-05-22/36, art. 8, 019; Inwerkingtreding : 01-01-2001> § 1. De Koning kan beslissen dat een deel van 8 % of van 6 %, begrepen in de jaarlijkse bijdrage van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, niet verschuldigd is door de werkgevers die dienen bij te dragen in een fonds voor bestaanszekerheid, zo de aan dat fonds verschuldigde bijdrage respectievelijk dient tot het toekennen hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek en het gewoon vakantiegeld voor de vierde week, hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon of het dubbel vakantiegeld voor de derde week en het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek.
In dat geval stort het fonds voor bestaanszekerheid aan de instelling belast met de uitbetaling van het vakantiegeld aan de werknemers die tijdens het vakantiedienstjaar tewerkgesteld waren bij de werkgevers die dienen bij te dragen tot het Fonds, een bedrag gelijk aan het bij het eerste lid bedoelde deel van 8 % of van 6 %.
§ 2. De Koning kan beslissen dat het deel van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van voornoemde besluitwet van 28 december 1944 op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek, het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek en het gewoon en dubbel vakantiegeld voor (de andere gelijkgestelde dagen dan de dagen ingevolge militieverplichtingen en staking). In dat geval stort het fonds voor bestaanszekerheid aan de instelling die belast is met het betalen van het vakantiegeld aan de werknemers die bij de aan dit fonds bijdrageplichtige werkgevers waren tewerkgesteld, het bedrag van de werkelijk geïnde bijdragen van het in het eerste lid bedoelde gedeelte van 10,27 %. <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
```

### annual-holidays-laws-1971 p-117e1743ebdb58517a591beb (context by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 65bis. <ingevoegd bij W 1996-04-29/32, art. 137, Inwerkingtreding : 01-01-1999> De Rijksdienst voor Jaarlijkse vakantie neemt de bevoegdheden en taken over van het Nationaal Pensioenfonds voor mijnwerkers inzake de toepassing van de bepalingen betreffende de jaarlijkse vakantie, de bijkomende vakantie, het vakantiegeld en de kosteloze reisbiljetten van de mijnwerkers en gelijkgestelden.
```

### decree-law-1944-12-28-social-security-workers-fr p-12b2555e2867fd05ad9698a0 (context by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 2. (abrogé) <L 27-06-1969, art. 50, 1°>
```

### decree-law-1944-12-28-social-security-workers-fr p-cf85679bcf39073977dd561e (cited by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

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

### decree-law-1944-12-28-social-security-workers-fr p-0ab24d4b209466e0e18d27b6 (context by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 4.
<Abrogé par L 2023-11-05/04, art. 14, 069; En vigueur : 01-04-2015>
```

### fps-employment-basic-safety-training-faq p-f9c63edca8bf0522ed2c58ea (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 50quater van het KB TMB bepaalt dat de aannemers ervoor zorgen dat de
basisveiligheidsopleiding wordt gevolgd bij organisatoren die een kwaliteitsborgingssysteem
toepassen.
In het PC 124 wordt geëist dat het gaat om een fysieke opleiding. Dit is verkieslijk, omdat een fysieke
opleiding beter kan inspelen op de specifieke behoeften van de deelnemers. Het is echter wel
mogelijk om de opleiding online te volgen, voor zover een deel van de opleiding bestaat uit fysieke
contacturen.
Moet het opleidingsprogramma dat via een CAO in andere paritaire comités wordt vastgelegd
gelijk zijn aan het opleidingsprogramma vastgesteld in het paritair comité 124?
Elk paritair comité kan door middel van een CAO vorm geven aan het concrete opleidingsprogramma.
Het is immers mogelijk dat in een ander paritair comité andere accenten moeten worden gelegd en
andere risico’s en preventiemaatregelen moeten aan bod komen dan deze vastgesteld in de CAO van
het PC 124. Wel moet dit programma beantwoorden aan de vijf doelstellingen die werden
opgenomen in artikel 50bis van het KB TMB en moet de opleiding tenminste 8 uur omvatten.
Hoe kan de basisveiligheidsopleiding gevolgd worden door werknemers die een vreemde taal
spreken bv. Russisch, Albanees, Chinees etc…?
De bouwdirectie belast met de uitvoering of de aannemer moeten erover waken dat de werknemers
van (buitenlandse) aannemers wel degelijk over de kennis beschikken die voorzien is in de
basisveiligheidsopleiding. Indien dat niet het geval is moeten zij de (buitenlandse) aannemer weren.
Het is de verantwoordelijkheid van elke aannemer om ervoor te zorgen dat zijn werknemers over de
```

### fps-employment-basic-safety-training-faq p-d8594a10ac16e820cd511150 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
kennis bedoeld in de basisveiligheidsopleiding beschikken, ook als deze werknemers een vreemde
taal spreken.
Pagina 5 van 10
Versie 2/6/2026
De bij Constructiv uitgewerkte basisveiligheidsopleiding is momenteel beschikbaar in 8 talen:
Nederlands, Frans, Duits, Engels, Pools, Roemeens, Russisch en Oekraïens.
Geldt hier ook een jaarlijkse bijscholingsplicht?
Een ritme of termijn wordt daar niet expliciet opgeplakt maar het KB bepaalt wel het volgende: “De
basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan
aantonen dat de kennis van de werknemers actueel blijft d.m.v. regelmatige of continue opleiding en
informatieverstrekking en door praktijkervaring”. Met andere woorden: een bedrijf dat zijn
werknemers regelmatig bijschoolt op het vlak van veiligheid (bv. via toolboxmeetings, een jaarlijkse
veiligheidsdag of hen bepaalde opleidingen laat volgen, hoeft de basisveiligheidsmodule op zich niet
per se te laten herhalen.
OPLEIDINGSINSTITUUT EN INTERNE OPLEIDING
Kunnen enkel de bij CAO opgerichte sectorale opleidingsinstituten de basisveiligheidsopleiding
verstrekken?
De opleiding kan verstrekt worden door elke instelling die een kwaliteitsborgingssysteem toepast en
daardoor aantoont dat de opleiding een hoog kwalitatief niveau heeft. Ze is niet voorbehouden aan
de sectorale vormingsinstellingen.
```

### fps-employment-basic-safety-training-faq p-ac1a001ed672470a87c056fc (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Aan welke voorwaarden moet een opleidingscentrum voldoen, om de basisveiligheidsopleiding te
organiseren?
Het opleidingscentrum moet voor de organisatie van deze opleiding een kwaliteitsborgingssysteem
toepassen, waardoor het centrum kan aantonen dat de opleiding van een kwalitatief hoogstaand
niveau is. Dergelijk kwaliteitsborgingssysteem zal ook voorwaarden bevatten waaraan opleiders
moeten beantwoorden. In elk geval dienen deze opleiders vertrouwd te zijn met de regelgeving in
verband met tijdelijke of mobiele bouwplaatsen en de praktische toepassing ervan evenals met de
risico’s en preventiemaatregelen van toepassing op tijdelijke of mobiele bouwplaatsen. De
regelgeving voorziet enkel dat dergelijk kwaliteitsborgingssysteem moet worden toegepast, maar
voorziet noch in een certificering noch in een erkenning. De inhoud van de cursus moet ook niet
gevalideerd worden door de overheid of een andere instantie.
Kan de basisveiligheidsopleiding in de onderneming zelf worden gevolgd?
Het KB tijdelijke of mobiele bouwplaatsen maakt geen onderscheid tussen bouwplaatsen met
verplichte veiligheidscoördinatie en deze zonder coördinatie zoals in de CAO van PC 124 wordt
voorzien. Dit betekent dat de opleiding steeds dient gevolgd te worden bij een extern
opleidingsinstituut. Een bedrijfsinterne opleiding is slechts mogelijk voor zover de werkgever
gecertificeerd is volgens een kwaliteitsmanagementsnorm, zoals de ISO 9001.
Pagina 6 van 10
Versie 2/6/2026
GELIJKGESTELDE OPLEIDINGEN
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### pc124-cao-2026-03-19-safety-refresher p-c9c1dbb72ed187b97a391bc1 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
bestaanszekerheid opgericht voor de d'existence institué pour le secteur de la
bouwsector (PC 124). construction (CP 124).
Artikel2. § 1. Deze overeenkomst heeft tot doel Article 2. § 1er• Cette convention a pour but de
de collectieve arbeidsovereenkomst van 12 mei modifier la convention collective de travail du
2022 over de basisveiligheidsopleidingen te 12 mai 2022 sur les formations de base en
wijzigen (registratienummer 174204/CO/124) sécurité de base (numéro d'enregistrement
om daarin een nieuwe verplichting op te nemen 174204/CO/ 124) afin d'y intégrer une nouvelle
tot opfrissing van de basisveiligheidsopleiding obligation de remise à niveau de la formation
zoals geregeld in deze collectieve de base en sécurité organisée par cette
arbeidsovereenkomst van 12 mei 2022. convention collective de travail du 12 mai 2022.
```

### pc124-cao-2026-03-19-safety-refresher p-38c8db9108822a7fc4463fa5 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 2. Deze overeenkomst is gesloten § 2. Cette convention est conclue en exécution
overeenkomstig de wet van 4 augustus 1996 de la loi du 4 août 1996 relative au bien-être des
betreffende het welzijn van de werknemers bij travailleurs lors de l'exécution de leurtravail, loi
de uitvoering van hun werk, die de kaderrichtlijn qui transpose en droit belge de la directive
89/391/EEG van de Raad van 12 juni 1989 cadre 89/391/CEE du Conseil du 12 juin 1989
betreffende de tenuitvoerlegging van concernant la mise en œuvre des mesures
maatregelen ter bevordering van de verbetering visant à promouvoir l'amélioration de la
van de veiligheid en de gezondheid van de sécurité et de la santé des travailleurs au
werknemers op het werk, in Belgisch recht travail.
omzet.
Opfrissing basisveiligheidsopleiding cao - 19/03/2026 - CCT - Remise à jour formation à la sécurité de base-1
Artil<el3. Een nieuw hoctdstuk 4bis met de titel Article 3. Un nouveau Chapitre 4bis intitulé
"Verplichte opfrissing van de « Remise à jour obligatoire de la formation (de
(basis)veiligheidsopleiding" wordt tcegevoegd base) en sécurité » est ajouté dans la
aan de bovengenoemde collectieve convention collective de travail précitée du 12
arbeidsovereenkomst van 12 mei 2022. mai 2022.
Artil<el4. In dit nieuwe hoofdstuk 4bis worden Article 4. Dans ce nouveau Chapitre 4bis, les
de artikelen 11/1, 11/2 en 11/3 toegevoegd, die articles 11/1, 11/2 et 11/3 sont ajoutés, rédigés
als volgt luiden: comme suit:
"Artil<el 11/1. § 1. Vanaf 1 april 2026 zijn de "Article 11/1. § 1. A partir du 1er avril 2026, les
```

### pc124-cao-2026-03-19-safety-refresher p-eb5fee3748cd0d2f04168e9f (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
arbeiders bedoeld in artikel 1 van deze ouvriers visés à l'article 1er de cette convention
collectieve overeenkomst verplicht orn, naar collective sont tenus, à l'instar du
analogie met de verplichte hernieuwing van renouvellement obligatoire des diplômes VCA,
VCA-diploma's, een opfrissing van de de suivre une remise à jour de la formation (de
(basis)veiligheidsopleiding te volgen. base) en sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-5493d6dd668d969204b44ab9 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 2. Deze verplichte opfrissing van de § 2. Cette remise a Jour obligatoire de la
(basis)veiligheidsopleiding moet elke 10 jaar formation (de base) en sécurité doit avoir lieu
plaatsvinden. De eerste maal 10 jaar nadat de tous les 10 ans. La première fois 10 ans après
verplichte basisopleiding op het gebied van que la formation de base obligatoire en matière
veiligheid is gevolgd. Deze termijn van 10 jaar de sécurité a été suivie. Ce délai de 10 ans
gaat in op de datum die vermeld staat op het prend cours à la date figurant sur l'attestation
attest dat is afgegeven bij het volgen van de délivrée lors du suivi de la formation de base en
basisveiligheidsopleiding bedoeld in sécurité visée par le Chapitre 2 de cette
hoofdstuk 2 van deze collectieve arbeids- convention collective de travail. Ensuite, tous
overeenkomst. Vervolgens moet elke 10 jaar les 10 ans, une nouvelle remise à jour
een nieuwe verplichte opfrissing van de obligatoire de la formation (de base) en
(basis)veiligheidsopleiding gevolgd worden. sécurité doit être suivie.
```

### pc124-cao-2026-03-19-safety-refresher p-9e1d23ab0625e152f92765f6 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 3. Het volgen van een verplichte opfrissing van § 3. La remise à jour obligatoire de la formation
de (basis)veiligheidsopleiding geldt ook voor de (de base) en sécurité s'applique également aux
arbeiders bedoeld in artikel 1 van deze ouvriers visés à l'article 1er de cette convention
overeenkomst die overeenkomstig artikel 6 collective de travail qui, conformément à
voldoen aan de verplichting een l'article 6, répondent à l'obligation d'avoir suivi
basisveiligheidsopleiding te hebben gevolgd. une formation de base en sécurité.
Voor de arbeiders bedoeld in het 1e lid van deze Pour les ouvriers visés à l'alinéa 1er de ce
paragraaf die vcor 1 april 2026 in de sector zijn paragraphe qui sont entrés dans le secteur
getreden moet de eerste verplichte opfrissing avant le 1er avril 2026, la première remise à jour
van de (basis) veiligheidsopleiding uiterlijk op 31 obligatoire de la formation (de base) en
december 2035 plaatsvinden. Vervolgens sécurité doit avoir lieu au plus tard le 31
moeten zij elke 10 jaar een nieuwe verplichte décembre 2035. Ils doivent ensuite suivre tous
opfrissing van de (basis) veiligheidsopleiding les 10 ans une nouvelle remise à jour
volgen. obligatoire de la formation (de base) en
sécurité.
Voor de arbeiders bedoeld in het 1e lid van deze Pour les ouvriers vises à l'alinéa 'l " de ce
paragraaf die na 31 maart 2026 in de sector paragraphe qui entrent dans le secteur après le
treden moeten een eerste verplichte opfrissing 31 mars 2026, la première remise à jour
van de (basis) veiligheidsopleiding plaatsvinden obligatoire de la formation (de base) en
uiterlijk 10 jaar na hun intrede in de sector. sécurité doit avoir lieu au plus tard 10 ans après
```

### pc124-cao-2026-03-19-safety-refresher p-0a46e497f255a8a6d76c7e5d (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Vervolgens moeten zij elke 10 jaar een nieuwe leur entrée dans le secteur. Ils doivent ensuite
suivre tous les 10 ans une nouvelle remise à
Opfrissing basisveiligheidsopleiding - cao -19/03/2026 - CCT - Remise à jour formation à la sécurité de base - 2
verplichte opfrissing van de (basis) jour obligatoire de la formation (de base) en
veiligheidsopleiding volgen. sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-0de4de82c43787c4fa7cfe2a (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 4. Het behalen van een nieuw VCA-diploma § 4. L'obtentiond'un nouveau diplôme VCA est
geldt eveneens als alternatief voor de verplichte également une alternative valable à la remise à
opfrissing van de (basis)veiligheidsopleiding jour obligatoire de la formation (de base) en
bedoeld in dit hoofdstuk. sécurité visée par le présent chapitre.
Artikel11/2. § 1. De in artikel 11/1 van deze "Article 11/2. § 1. La formation de recyclage
overeenkomst bedoelde herhalingsopleiding visée à l'article 11/1 de cette convention aura
duurt minstens 8 uur. Ze zal voor de helft une durée d'au moins 8 heures. Elle sera
worden gewijd aan de opfrissing van de consacrée pour moitié à la remise à jour des
belangrijkste algemene preventiemaatregelen mesures générales de prévention les plus
en voor de andere helft aan thema's die zijn importantes et pour l'autre moitié à des thèmes
opgenomen in de welzijnswetgeving of te maken qui sont repris dans la législation sur le bien-
hebben met de risico's van het specifiek être ou qui sont liés aux risques de la
uitgeoefende beroep. profession spécifiquement exercée."
```

### pc124-cao-2026-03-19-safety-refresher p-0456e8ae4afacef362f6435f (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 2. Het beheerscomité bedoeld in artikel23 van § 2. Le comité de gestion visé à l'article 23 des
de statuten van Constructiv, op advies van zijn statuts de Constructiv, sur avis de son groupe
technische stuurgroep, is verantwoordelijk voor de pilotage technique, est chargé d'élaborer le
het opstellen van de inhoud van een half contenu d'une demi-journée de ce cours de
dagdeel van deze opfrissingscursus en kunnen remise à niveau et peuvent développer
verschillende leerinhouden in functie van différents contenus de formation en fonction
subsectoren ontwikkelen. Onder subsectoren des sous-secteurs. Par sous-secteurs, il y a lieu
worden verstaan de activiteiten die worden d'entendre les activités énumérées à l'article 9
opgesomd in artikel 9 van deze overeenkomst. de la présente convention. Le comité de
Het beheerscomité bedoeld in artikel 23 van de gestion visé à l'article 23 des statuts de
statuten van Constructiv kan als nodig andere Constructiv peut si nécessaire rajouter
act~~e~entoevoegen. d'autres activités.
Artlkel 11/3. Het beheerscomité bedoeld in Article 11/3. Le comité de gestion vise a
```

### pc124-cao-2022-05-12-basic-safety p-08c5b326d37ea8a81584a5f9 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Neerlegging-Dépôt: 20/05/2022
Regist.-Enregistr.: 18/07/2022
W: 174204/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 12 mei 2022 CCT du 12 mai 2022
Basisveiligheidsopleidingen Formations à la sécurité de base
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artikel1. Deze collectieve arbeidsovereenkomst is Article 1er. Cette convention collective de travail
van toepassing op de werkgevers van de s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la
het Bouwbedrijf ressorteren en op de arbeiders die construction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
In deze CAO verstaat men onder: Dans cette CCT, on entend par:
• arbeiders: de arbeiders en arbeidsters; • ouvriers: les ouvriers et les ouvrières;
• Constructiv: het fonds voor bestaanszekerheid • Constructiv: le fonds de sécurité d'existence
opgericht voor de bouwsector (PC 124). institué pour le secteur de la construction (CP
124).
```

### pc124-cao-2022-05-12-basic-safety p-91124188e214001beb8fd084 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Artikel 2. § 1. Deze overeenkomst heeft tot doel de Article 2. § 1er. Cette convention a pour but de
bijzondere regelgevingsbepalingen vast te stellen fixer les dispositions réglementaires particulières
betreffende de basisveiligheidsopleidingen voor de relatives aux formations à la sécurité de base pour
arbeiders bedoeld bij artikel 1 van deze les ouvriers visés à l'article 1er de cette convention.
overeenkomst.
```

### pc124-safety-cao-binding-2026-09-03 p-580f556e467b26436cc9acf9 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-safety-cao-binding-2026-09-03 p-0ab7eb48116467c2e3840ec6 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-safety-cao-binding-2026-09-03 p-a794b47587c4b1359a0ba1e0 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199090/CO/124)
```

### pc124-safety-cao-binding-2026-09-03 p-09950557de83032859c83924 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2026202192
Publicatie van 28 september 2026
2026202192
```

### pc124-safety-cao-binding-2026-09-03 p-5dabd3bbccf46c2a792afb9f (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 11/3. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is belast met de taak om te analyseren hoe gedetacheerde werknemers kunnen worden geïntegreerd in deze verplichte bijscholings- of opfrissingscursus.".
```

### pc124-safety-cao-binding-2026-09-03 p-c5490138f5b76d2b59951341 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 5. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april 2026. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-safety-cao-binding-2026-09-03 p-49ad5a807ce57d98bbe5bb28 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-09-28&lg_txt=N&numac_search=2026202192 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 28 september 2026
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### rva-communications-royal-decree-2011 p-2f9920b1d692f59a3ec504fc (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Tekst
```

### rva-communications-royal-decree-2011 p-f76744394b2b52d6650bacea (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Artikel 1.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 49, § 2, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van deze wet, in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
Voor wat betreft de eerste maand waarin de werknemer werkloos wordt gesteld in geval van technische stoornis, kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49, § 1, vijfde lid, van de voornoemde wet van 3 juli 1978.
De mededeling bedoeld bij het eerste lid vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt in geval van technische stoornis, in voorkomend geval na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van de voornoemde wet van 3 juli 1978;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de aard van de technische stoornis.]1
----------
(1)<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 1, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 1bis.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden.]1
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 2, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>
```

### collective-agreements-act-1968 p-8462a02d0ef836167a2befdd (context by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Artikel 1. In deze wet wordt verstaan onder :
1. de overeenkomst : de collectieve arbeidsovereenkomst;
2. de Minister : de Minister tot wiens bevoegdheid de arbeid behoort;
3. paritair orgaan : de Nationale Arbeidsraad, de paritaire comités en de paritaire subcomités;
4. organisatie : de in artikel 3 bedoelde representatieve werknemers- en werkgeversorganisaties.
```

### collective-agreements-act-1968 p-dd2d9e3842ad989d3b7346ad (cited by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 2.§ 1. Deze wet is van toepassing op de werknemers en op de werkgevers alsook op de organisaties.
Voor de toepassing van deze wet worden gelijkgesteld met :
1. werknemers : de personen die anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon [3 , behoudens de personen in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]3 [7 ...]7;
2. werkgevers : de personen die de onder 1 bedoelde personen te werk stellen;
3. een arbeidsovereenkomst : de arbeidsverhoudingen tussen de met werknemers en werkgevers gelijkgestelde personen;
4. een bedrijfstak : de groepen van met werkgever gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
5. een onderneming : de inrichtingen van de met werkgevers gelijkgestelde personen;
[4 6. de handtekening : [8 de gekwalificeerde elektronische handtekening]8, in de zin van artikel 3, § 12, van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG.]4
§ 2. De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet, wanneer arbeid wordt verricht :
1. ingevolge een arbeidsovereenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2. in speelzalen;
[6 3° door een werknemer die zich prostitueert.]6
§ 3. Deze wet is niet van toepassing op :
1. [9 degenen die in dienst zijn van de Staat, de Gemeenschappen, de Gewesten, de Gemeenschapscommissies, de provincies, de gemeenten, de daaronder ressorterende openbare instellingen en de instellingen van openbaar nut met uitzondering van de hieronder opgesomde rechtspersonen:
a) Federale Participatie- en Investeringsmaatschappij, Autoriteit voor Financiële Diensten en Markten, Delcredere en Nationale Bank van België;
b) N.V. Nationale Loterij;
c) Vlaamse Instelling voor Technologisch Onderzoek en de maatschappijen voor sociale huisvesting erkend overeenkomstig de huisvestingscodes van de Gewesten;
d) naamloze vennootschappen van publiek recht "Brussels South Charleroi Airport-Security" en "Liège-Airport-Security";
e) "Société Wallonne des Aéroports", "B.E.FIN", "Société wallonne de Financement complémentaire des Infrastructures", "Société publique d'aide à la qualité de l'environnement", "Société Publique de Gestion de l'Eau", "NewCO", New Samusocial et finance&invest.brussels.]9
De Koning kan evenwel, bij gemotiveerd en in Ministerraad overlegd besluit, de toepassing van deze wet geheel of gedeeltelijk uitbreiden tot die personen of bepaalde categorieën ervan;
```

### collective-agreements-act-1968 p-eeac7a0af724ca73ebcc1af7 (cited by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
(De in het tweede lid bedoelde bevoegdheden van de Koning verstrijken de dag waarop de regeling, ingevoerd bij de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel toepasselijk wordt verklaard op de betrokken personen, die in dienst zijn van de Staat, de provincies, de gemeenten, de openbare instellingen en de instellingen van openbaar nut.) <KB 1984-09-28/30, art. 94, 002>
[2 1/1. degenen die in dienst zijn van buitenlandse openbare overheden, met uitzondering van de diplomatieke zendingen, de missies bij internationale organisaties die hun zetel hebben in België, de consulaire posten en de buitenlandse diplomatieke of consulaire ambtenaren, wat betreft hun personeel dat niet geniet van een geprivilegieerd statuut krachtens de Verdragen van Wenen van 18 april 1961 inzake diplomatiek verkeer en van 24 april 1963 inzake consulair verkeer of ieder ander toepasselijk internationaal instrument.]2
2. (Degenen die tewerkgesteld zijn in centra voor beroepsopleiding met toepassing van de wetgeving betreffende de arbeidsbemiddeling of beroepsopleiding van werkzoekenden;) <W 1989-12-22/31, art. 235, 003; Inwerkingtreding : 01-08-1990> <Volgens het art. 238, " De Koning bepaalt de datum van inwerkingtreding van dit hoofdstuk. " cfr. CN : 1990-03-26/32>
3. (de door het Rijk gesubsidieerde personeelsleden die in dienst zijn van de gesubsidieerde inrichtingen van het vrij onderwijs.) <W 11-7-1973, art. 18>
(4. werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.)
[7 5° de personen die worden tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, in zoverre het overeenkomsten betreft die het recht op opleiding regelen of loontoeslagen voorzien voor avond-, nacht- en zondagsarbeid.]7 <W 1999-04-07/32, art. 24, 012; Inwerkingtreding : 01-01-2000>
----------
(1)<W 2012-03-29/01, art. 54, 025; Inwerkingtreding : 09-04-2012>
(2)<W 2018-01-15/02, art. 2, 028; Inwerkingtreding : 15-02-2018>
(3)<W 2018-07-18/03, art. 32, 029; Inwerkingtreding : 20-02-2018>
(4)<KB 37 2020-06-24/10, art. 1, 030; Inwerkingtreding : 01-03-2020>
(5)<W 2020-12-24/08, art. 48, 031; Inwerkingtreding : 01-01-2021>
(6)<W 2022-02-21/06, art. 4, 032; Inwerkingtreding : 31-03-2022>
(7)<W 2022-03-17/11, art. 8, 033; Inwerkingtreding : 01-01-2022>
(8)<W 2022-12-26/27, art. 2, 034; Inwerkingtreding : 06-02-2023>
(9)<W 2022-12-26/27, art. 3, 034; Inwerkingtreding : 06-02-2023>
```

### collective-agreements-act-1968 p-773bce9afb1625f27c693bdb (context by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 3.Voor de toepassing van deze wet worden als representatieve werknemers- en werkgeversorganisaties aangemerkt :
1. de interprofessionele organisaties van werknemers en van werkgevers, die voor het gehele land zijn opgericht en die in de Centrale Raad voor het bedrijfsleven en in de Nationale Arbeidsraad vertegenwoordigd zijn; [1 ...]1;
2. de vakorganisaties die aangesloten zijn bij of deel uitmaken van een onder 1 genoemde interprofessionele organisatie;
3. de vakorganisaties van werkgevers die de Koning, op advies van de Nationale Arbeidsraad, als representatief in een bepaalde bedrijfstak erkent.
[2 Worden bovendien als representatieve werkgeversorganisaties aangemerkt de overeenkomstig de wet van 24 april 2014 betreffende de organisatie van de vertegenwoordiging van de zelfstandigen en de kmo's erkende interprofessionele organisaties en beroepsorganisaties die representatief zijn voor de zelfstandigen, de kleine en middelgrote ondernemingen, het ambachtswezen en de vrije en intellectuele beroepen.]2
----------
(1)<W 2009-12-30/01, art. 93, 022; Inwerkingtreding : 01-01-2010>
(2)<W 2018-01-15/02, art. 3, 028; Inwerkingtreding : 15-02-2018>
```

### association-work-act-2020-12-24 p-0bd272afcd481055e8b3e118 (context by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 60. In artikel 37bis, van het Wetboek van de inkomstenbelastingen 1992, wordt in de plaats van paragraaf 2, ingevoegd bij de wet van 1 juli 2016, vervangen bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de als volgt luidende paragraaf 2 ingevoegd :
" § 2. Alle in artikel 90, eerste lid, 1°ter, vermelde inkomsten die voor een bepaalde kalendermaand zijn geregistreerd, worden als beroepsinkomsten aangemerkt wanneer het bruto bedrag van deze inkomsten, dat voor diezelfde kalendermaand is geregistreerd, meer bedraagt dan één twaalfde van het in het tweede lid vermelde bedrag, in voorkomend geval verhoogd voor specifieke categorieën van het verenigingswerk bij toepassing van artikel 27, § 3, tweede en derde lid, van de wet van 24 december 2020 betreffende het verenigingswerk.
De in artikel 90, eerste lid, 1°bis en 1°ter, vermelde inkomsten worden, behoudens tegenbewijs, als beroepsinkomsten aangemerkt wanneer het totale bruto bedrag van die inkomsten, met inbegrip van het bruto bedrag van de inkomsten die bij toepassing van het eerste lid als beroepsinkomsten worden aangemerkt, in het kalenderjaar of in het vorige kalenderjaar meer bedraagt dan 3 830 euro.
Wat de in artikel 90, eerste lid, 1°ter, vermelde inkomsten betreft, worden de in artikel 20 van de wet van 24 december 2020 betreffende het verenigingswerk bedoelde verbrekingsvergoedingen niet in rekening gebracht om te bepalen of de in het eerste en tweede lid bedoelde grenzen worden overschreden.".
```

### association-work-act-2020-12-24 p-082d03eff04406c129fa0396 (cited by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 61. In artikel 90 van het Wetboek van de inkomstenbelastingen 1992, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, laatstelijk gewijzigd bij de wet 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, worden de woorden "1°ter," ingevoegd tussen de woorden "onverminderd het bepaalde in 1°bis, "en de woorden "8° en 10°, winst of baten,";
2° in het eerste lid, 1°bis, worden in de bepaling onder b), ingevoegd bij de wet van 1 juli 2016, gewijzigd bij de wet van 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de woorden "of een elektronisch platform dat door een overheid wordt georganiseerd" opgeheven;
3° in het eerste lid wordt in de plaats van de bepaling onder 1°ter, ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de volgende bepaling onder 1°ter ingevoegd :
"1°ter de vergoedingen voor verenigingswerk als bedoeld in hoofdstuk 8 van de wet van 24 december 2020 betreffende het verenigingswerk, wanneer aan alle onderstaande voorwaarden is voldaan :
a) het betreft vergoedingen die de belastingplichtige, die gewoonlijk en hoofdzakelijk een beroepsactiviteit uitoefent overeenkomstig één van de in artikel 4, § § 1 en 2, van de voormelde wet vermelde voorwaarden of bij toepassing van artikel 4, § § 3 en 4, van diezelfde wet van die tewerkstellingsvoorwaarde is vrijgesteld, verkrijgt van een organisatie als bedoeld in artikel 2, 3°, van diezelfde wet voor prestaties als bedoeld in artikel 3 van diezelfde wet en die vergoedingen beantwoorden aan de in artikel 27, § 1, derde lid, van dezelfde wet vastgelegde voorwaarde inzake de minimumvergoeding;
b) voor de prestaties is een schriftelijke overeenkomst gesloten overeenkomstig artikel 6 van de voormelde wet;
c) alle prestaties evenals de voor de prestaties overeengekomen vergoeding worden elektronisch geregistreerd overeenkomstig artikel 35 van de voormelde wet;".
```

### association-work-act-2020-12-24 p-b104184fe21b7ce18a03fd18 (context by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 62. In hetzelfde Wetboek, wordt een artikel 97/2 ingevoegd, luidende :
"Art. 97/2. De in artikel 90, eerste lid, 1°ter, vermelde inkomsten worden naar het netto bedrag ervan in aanmerking genomen, dit is het bruto bedrag verminderd met 50 pct. forfaitaire kosten.
Het brutobedrag van de in artikel 90, eerste lid, 1°ter, vermelde inkomsten omvat elk bedrag dat ten voordele van de belastingplichtige is geregistreerd overeenkomstig artikel 35 van de wet van 24 december 2020 betreffende het verenigingswerk, [evenals] [met inbegrip van] het bedrag van de in artikel 19 van de voormelde wet vermelde verbrekingsvergoedingen.".
```

### association-work-act-2020-12-24 p-89ef36e921f5f043deb924a5 (context by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 47. In artikel 1bis van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, ingevoegd bij de wet van 7 april 1999, wordt het eerste lid aangevuld met de woorden :
", noch op de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.".
```

### association-work-act-2020-12-24 p-197194d4e7aa85d2b1366860 (cited by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 48. In artikel 2, § 1, van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wordt de bepaling onder 1° aangevuld met de woorden :
"behoudens de personen in de zin van de wet van 24 december 2020 betreffende het verenigingswerk voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.".
```

### association-work-act-2020-12-24 p-cb6fb42224c3eaf0fd5165fc (context by lk-f890a0ca-8581-4808-9127-ba506aff45c4)

```text
Art. 49. In artikel 1, tweede lid, van de Arbeidswet van 16 maart 1971 wordt de bepaling onder 1° aangevuld met de woorden :
", behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.".
```


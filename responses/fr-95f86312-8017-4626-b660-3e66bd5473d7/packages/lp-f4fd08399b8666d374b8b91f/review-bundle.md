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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 647d06f8abf2a82effbb0cd56002d45d0dbb03a8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 647d06f8abf2a82effbb0cd56002d45d0dbb03a8"
 }
]
```

## lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c

- inputSha256: `ba99ca09611dcd3f6a353bfea717447899eafed1e206555aa9d04102b524ffda`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5fe265e27ad2c0fee6a192e8 (context), flemish-energy-decree-2009/p-9db00e05cf8d7cf30f223c69 (cited), flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c","kind":"reference","title":"Statutory grant portal applicant and building data categories","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) het huidige adres en de vorige adressen en de contactgegevens;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de burgerlijke staat;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) het gezamenlijk belastbaar inkomen;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) het afzonderlijk belastbaar inkomen;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) het leefloon;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de inkomensvervangende tegemoetkoming aan personen met een handicap;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) de aard;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) de ligging;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) de ouderdom;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de eigendom of zakelijke rechten die erop zijn gevestigd;"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"e) de EAN-code van het toegangspunt;"},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"f) het energieprestatiecertificaat;"}],"actor":{"text":"Statutory grant portal processing actors","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"action":{"text":"May request and process specified applicant/household data, income data where income limit applies, property rights and building or generation-installation attributes, including EAN and EPC.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"conditions":[{"text":"Relevant grant application and statutory processing scope; income categories only for grants subject to income limit.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]}],"limitations":["Article 12.6.1 §3 points 1–4. Read with points 5–6 and statutory limitations on disability status, necessity, authorised personnel, legal basis and security. No private collection right inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8

- inputSha256: `4982a2bb9e8dc5001728319cbb38e68edd70fa9fdd9cdb60fb03bef73798d1ed`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","kind":"reference","title":"Flemish renovation obligations after property transactions and succession","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid."}],"actor":{"text":"Owners, building-right holders and emphyteutic lessees under applicable renovation obligations.","evidenceIds":["e1"]},"action":{"text":"Article 11.2/2.1(1), version effective 1 September 2026, enables minimum energy-performance and renovation requirements after specified transactions. An existing duty follows inheritance or qualifying transfer within the remaining original period; a tightened target may create an additional duty with its own term. Merger, split or takeover creates no new duty by itself, but existing obligations survive. Specified co-owner, relationship and expropriation exceptions apply.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","The decree enables requirements; check implementing measures for actual labels, building categories, transaction dates, deadlines, group compliance and exact exception conditions. No universal renovation deadline inferred.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-380869e8-7604-4f99-88ca-de90b0932d39

- inputSha256: `6e6a84083b5d7da33ace37c9a38b4c5e717501bf8b40642494373f488fcce358`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3b2c95046670002285af0e04 (context), flemish-energy-decree-2009/p-a5f6bb7c19b6c336645e7c0b (cited), flemish-energy-decree-2009/p-78bd27882ef3bd0999971848 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-380869e8-7604-4f99-88ca-de90b0932d39","kind":"reference","title":"Delegated public-utility rights for lines and equipment on private property","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren."}],"actor":{"text":"Flemish Government and network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Government may determine public-utility cases and conditions for laying lines on undeveloped private land or placing distribution equipment on private property; operator then has the specified installation, supervision, maintenance and repair rights.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Relevant government public-utility determination and conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.23 §§3 and 3/1. Distinguish the two property categories; verify applicable decision and land rights.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3c5a893f-265b-48c6-823d-5583be6d2077

- inputSha256: `9eacb51707b6b7b2090b4f3b6c8f13281bc975a9e3274c9179c04c70c5dc5836`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-71790c4164a455d6318b777b (context), flemish-energy-decree-2009/p-4d75801e13e1667bd954725a (cited), flemish-energy-decree-2009/p-0762a7d99d7c7b4f4bcbe22c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3c5a893f-265b-48c6-823d-5583be6d2077","kind":"financial","title":"Payment of energy expert or EPB reporter fee","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4d75801e13e1667bd954725a","versionId":"1410207","versionStart":"2011-12-15","quote":"§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers."}],"actor":{"text":"EPB reporter or energy expert","evidenceIds":["e1"]},"action":{"text":"Pay the applicable fee, for which the reporter or expert is jointly and severally liable, to the designated recipients within the government-set period.","evidenceIds":["e1"]},"conditions":[{"text":"Fee applicable under article 11.3.1.","evidenceIds":["e1"]}],"timing":[{"text":"Within period determined by Flemish Government.","evidenceIds":["e1"]}],"limitations":["Article 11.3.1 §3. Only assigned passage cited; verify paragraphs 1–2, fee triggers and tariff.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3d057073-1418-4cb0-9969-c4b6552b126e

- inputSha256: `e9610f674b9d34c826fa1a7e00249b663f2b1a3f9f20ee7615ea22c98b693479`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dfe2f351bd4dd0d3d8658448 (context), flemish-energy-decree-2009/p-ad8261f934ec6cc278ea44e9 (cited), flemish-energy-decree-2009/p-c6cf87c17d29888d8de1e246 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d057073-1418-4cb0-9969-c4b6552b126e","kind":"financial","title":"Access holder levy bad-debt allowance and reconciliation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."}],"actor":{"text":"Access holder","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May retain flat-rate allowance for potentially unpaid levies; report accounting-recorded uncollectible receivables to Flemish Tax Service and reconcile difference against next levy remittance.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Report at annual account closing, no later than six months afterwards.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Flat-rate allowance 0.5% of levies billed on settlement and final invoices.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14.2.2 §3. Verify accounting treatment, applicable levy and settlement schedule.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f

- inputSha256: `b6e06fd83260386a7428a2a8daad8dbf7ce90c88b8e5167e58cd023d4231a983`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d06b8c690b1acb1dc54d9d40 (context), flemish-energy-decree-2009/p-7acc1a3e724198ec865859e6 (cited), flemish-energy-decree-2009/p-3e5505f251e9dc77a03a603d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f","kind":"prohibition","title":"Electricity and gas disconnection restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"§ 1. De netbeheerder kan de toevoer van elektriciteit of aardgas alleen in de volgende gevallen afsluiten :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"3° bij energiefraude als vermeld in artikel 1.1.3, 40° /1, a), b), c), d) en g) van de huishoudelijke afnemer, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"4° als de huishoudelijke afnemer geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"5° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de elektriciteitsmeter, inclusief de budgetmeter voor elektriciteit en de stroombegrenzer of van de aardgasmeter, inclusief de budgetmeter voor aardgas of voor werken aan de aansluiting;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"6° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de budgetmeter voor elektriciteit is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor technische ingrepen aan de meter die nodig zijn om de opgelegde regelingen in het kader van de sociale openbaredienstverplichtingen mogelijk te maken en die niet vanop afstand uitgevoerd kunnen worden;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"7° als de huishoudelijke afnemer weigert om met de netbeheerder een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan met de netbeheerder niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"8° als het leveringscontract van de huishoudelijke afnemer werd opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer kan aantonen dat hij geen leveringscontract heeft kunnen sluiten."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"In de gevallen, vermeld in 5°, 6°, 7° en 8°, van het eerste lid, kan de Vlaamse Regering de afsluiting van de elektriciteits- of aardgastoevoer in bepaalde periodes beperken of verbieden."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"De netbeheerder kan alleen in het voordeel van de huishoudelijke afnemer afwijken van het advies van de lokale adviescommissie."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"action":{"text":"Disconnect electricity or gas only in the listed cases and observe the applicable procedures; depart from local advisory committee advice only in favour of household customer.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applicable statutory case and case-specific safeguards.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Government may restrict or prohibit disconnection during specified periods in cases 5–8; case 8 exception where customer proves inability to conclude supply contract.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Article 6.1.2 §1. Archived text contains a provision annulled by Constitutional Court judgment 5/2021; do not reconstruct annulled requirement. Verify current law and all procedural safeguards.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3d7e5b10-34c7-4af0-9d8b-479ece923758

- inputSha256: `4f4c16429b88b842ec6a99a7781045691e804f90efa910c8cf5fb4b852b143ce`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7cf65eddd6ef23384d538859 (context), flemish-energy-decree-2009/p-915fff20ce85f1ea509c6954 (cited), flemish-energy-decree-2009/p-eb020533096177daaadc3140 (cited), flemish-energy-decree-2009/p-7aa588bc5ffbf8b49bffbcea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d7e5b10-34c7-4af0-9d8b-479ece923758","kind":"reference","title":"Flemish energy database access and third-party authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"§ 2. De gegevens in de databank voor energiegebruik en energieproductie zijn alleen toegankelijk voor de diensten van de Vlaamse overheid, de betrokken gemeente, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"In afwijking van het eerste lid, zijn de gegevens die in de databank worden verwerkt voor de doelstelling, vermeld in paragraaf 1, tweede lid, 8°/1, alleen toegankelijk voor het VEKA, de Vlaamse Belastingdienst, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan nadere voorwaarden bepalen voor de gegevens die worden vrijgegeven en met betrekking tot welke gegevens de personen of instellingen, vermeld in het eerste en tweede lid, toegang hebben. De Vlaamse Regering bepaalt de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt de categorieën van persoonsgegevens die in de databank voor energiegebruik en energieproductie worden verwerkt."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-eb020533096177daaadc3140","versionId":"1540864","versionStart":"2026-03-21","quote":"§ 3. In afwijking van paragraaf 2 kan het VEKA in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor energiegebruik en energieproductie ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt de voorwaarden voor het gebruik van die gegevens."}],"actor":{"text":"VEKA as controller; statutory public bodies, building owners and holders of real rights.","evidenceIds":["e1"]},"action":{"text":"Article 12.5.1(2) restricts database access to listed actors, with a narrower group for the specified paragraph 1(8/1) purpose. A real-right holder may authorise a third party to consult and supplement data. Government sets data access, use and technical/organisational safeguards. Paragraph 3 permits VEKA to provide anonymised data for statistical or scientific purposes under its conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","No direct database integration right for Flie; verify authorisation, access conditions and purpose. Anonymised research data are not unrestricted personal data.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-3ef57c36-b542-4608-9bf0-152fc2bd957e

- inputSha256: `135c63e8b333107da832eebc0312d64479820c0475820518dafaa3def19f6098`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-553a7ed8152b28d177ff3e60 (context), flemish-energy-decree-2009/p-1e0688b13ba2a1b6b3934277 (cited), flemish-energy-decree-2009/p-8f6f6c633dc94ef6445b7321 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3ef57c36-b542-4608-9bf0-152fc2bd957e","kind":"reference","title":"Delegated quality controls for contractors and service providers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1e0688b13ba2a1b6b3934277","versionId":"1356275","versionStart":"2018-12-24","quote":"De Vlaamse Regering kan in het kader van de uitvoering van de verplichtingen die worden opgelegd door of krachtens dit decreet, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May impose quality requirements and quality controls on contractors of works and services implementing obligations under the decree; may define execution and inspector requirements.","evidenceIds":["e1"]},"limitations":["Article 10.1.6. Does not itself establish a specific contractor certification, inspection or testing frequency.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69

- inputSha256: `ec24e2750bc4c4e27301e36213591906e4e23b53ebec2defca4d4af5eb407997`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c867e7873f042048fe7b4aaa (context), flemish-energy-decree-2009/p-4401169bac2bcbdf9ef1d677 (cited), flemish-energy-decree-2009/p-0685277ae76d36fe52e451f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69","kind":"reference","title":"Data subject control over meter personal data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4401169bac2bcbdf9ef1d677","versionId":"1375229","versionStart":"2019-06-21","quote":"De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet."}],"actor":{"text":"Data subject","evidenceIds":["e1"]},"action":{"text":"Retains control over personal data from digital, electronic and analogue meters in accordance with statutory rights and duties.","evidenceIds":["e1"]},"exceptions":[{"text":"Cases, conditions and safeguards provided by or under law or decree.","evidenceIds":["e1"]}],"limitations":["Article 4.1.22/4. Not a declaration of absolute ownership or consent as sole lawful basis.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2

- inputSha256: `e65bf969e10ab800c5fdf77e2bb67995a2717428b4f7486bc88af0a9a8101b9a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d5c82ed5fd442602084840ce (context), flemish-energy-decree-2009/p-f68f775fc1403a16980687f1 (cited), flemish-energy-decree-2009/p-09acae613b1fe848935666e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2","kind":"reference","title":"Delegated levy collection and information procedures","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f68f775fc1403a16980687f1","versionId":"1327752","versionStart":"2018-01-01","quote":"§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May determine detailed procedures and modalities for access-holder collection, payment to Energy Fund and enforcement; determines information to report to Flemish Tax Service and needed for control and collection.","evidenceIds":["e1"]},"limitations":["Article 14.2.3 §1.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-5fe265e27ad2c0fee6a192e8 (context by lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

```text
§ 2. De diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, worden belast met de behandeling van premieaanvragen in het kader van het unieke loket, vermeld in het paragraaf 1. De Vlaamse Regering bepaalt welke premies onder dat unieke loket vallen.
In het kader van het unieke loket, vermeld in paragraaf 1, kan de Vlaamse Regering de distributienetbeheerder of zijn werkmaatschappij bepaalde taken toekennen die verband houden met de behandeling en de verwerking van premieaanvragen en die verband houden met de uitbetaling van premies voor werkzaamheden aan gebouwen, om rationeel energiegebruik te bevorderen of voor energieopwekkingsinstallaties. De Vlaamse Regering bepaalt voor welke type premies dat van toepassing is en wijst de diensten van de Vlaamse overheid of de energiehuizen aan die daarbij worden betrokken. De distributienetbeheerder of zijn werkmaatschappij kan voor zijn taken in het kader van het unieke loket een vergoeding krijgen die de Vlaamse Regering bepaalt.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten vastleggen voor de gegevensuitwisseling tussen de diensten van de Vlaamse overheid, vermeld in het eerste lid, en de distributienetbeheerder of zijn werkmaatschappij, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-9db00e05cf8d7cf30f223c69 (cited by lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

```text
§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:
1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:
a) het huidige adres en de vorige adressen en de contactgegevens;
b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
d) de burgerlijke staat;
2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:
a) het gezamenlijk belastbaar inkomen;
b) het afzonderlijk belastbaar inkomen;
c) het leefloon;
d) de inkomensvervangende tegemoetkoming aan personen met een handicap;
e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;
3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;
4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:
a) de aard;
b) de ligging;
c) de ouderdom;
d) de eigendom of zakelijke rechten die erop zijn gevestigd;
e) de EAN-code van het toegangspunt;
f) het energieprestatiecertificaat;
```

### flemish-energy-decree-2009 p-35218e4af3ce3dedd082daad (context by lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

```text
5° de gegevens over de uitgevoerde werken waarvoor een premie wordt aangevraagd, met inbegrip van facturen;
6° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 5°, die verband houden met de premievoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de premie toe te kennen.
Om na te gaan of de persoon namens wie de premie wordt aangevraagd, recht heeft op de premie, doet de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, de distributienetbeheerder of de werkmaatschappij conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op de lokale besturen en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
De vastgestelde handicap van de persoon namens wie de premie wordt aangevraagd, of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens met betrekking tot een handicap worden opgevraagd en verwerkt om te bepalen of de aanvrager of de persoon namens wie de premie wordt aangevraagd in aanmerking komt voor een specifieke premieverhoging. Enkel het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van de automatische verwerking van de gegevens, vermeld in het eerste lid.
De Vlaamse Dienstenintegrator en de Kruispuntbank van de Sociale Zekerheid staan mee in voor de organisatie en coördinatie van de gegevensstromen. Alleen de personeelsleden van de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, van de distributienetbeheerder of van de werkmaatschappij die belast zijn met de beoordeling van de aanvragen van een tegemoetkoming, kunnen de gegevens, vermeld in het eerste lid, opvragen en verwerken. De dienst die de Vlaamse Regering conform paragraaf 2 aanwijst, de distributienetbeheerder of de werkmaatschappij houdt een lijst van die personeelsleden ter beschikking en zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de dienst die de Vlaamse Regering, conform paragraaf 2, eerste lid, aanwijst, de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die conform paragraaf 2, eerste lid, aan die dienst worden toegekend.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de distributienetbeheerder of zijn werkmaatschappij de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die aan de distributienetbeheerder of zijn werkmaatschappij conform paragraaf 2, tweede lid, worden toegekend.
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2009 p-3b2c95046670002285af0e04 (context by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat.
```

### flemish-energy-decree-2009 p-a5f6bb7c19b6c336645e7c0b (cited by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren.
De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren.
De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:
1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;
2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;
3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-78bd27882ef3bd0999971848 (context by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 4. De aangelegde installaties, kabels, lijnen, leidingen en de bijbehorende uitrustingen blijven eigendom van de netbeheerder. Hij is ertoe gemachtigd alle nodige instandhoudingswerken daarvoor uit te voeren.
```

### flemish-energy-decree-2009 p-71790c4164a455d6318b777b (context by lk-3c5a893f-265b-48c6-823d-5583be6d2077)

```text
§ 2. Met inachtneming van de ter zake geldende grondwettelijke regelen bepaalt de Vlaamse Regering het tarief van de retributie alsook de wijze waarop en de instantie waardoor de retributie wordt geïnd.
```

### flemish-energy-decree-2009 p-4d75801e13e1667bd954725a (cited by lk-3c5a893f-265b-48c6-823d-5583be6d2077)

```text
§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers.
```

### flemish-energy-decree-2009 p-0762a7d99d7c7b4f4bcbe22c (context by lk-3c5a893f-265b-48c6-823d-5583be6d2077)

```text
§ 1. Het VEKA berekent en actualiseert minstens jaarlijks de onrendabele toppen volgens een procedure en methode die door de Vlaamse Regering wordt vastgelegd, als vermeld in § 3. De Vlaamse Regering bepaalt in dit kader de verschillende categorieën waarvoor een onrendabele top wordt berekend en houdt daarbij minstens rekening met de gehanteerde technologievorm, de vermogensklasse en de gebruikte brandstof.
De onrendabele toppen worden berekend voor representatieve projectcategorieën. De Vlaamse Regering legt deze representatieve projectcategorieën vast. De Vlaamse Regering kan ook niet-representatieve projectcategorieën vastleggen waarvoor per project een specifieke onrendabele top wordt bepaald.
De onrendabele toppen worden berekend voor nieuwe projecten die certificaten kunnen ontvangen op grond van artikel 7.1.1, § 2, of artikel 7.1.2, § 2, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
De onrendabele toppen worden ook berekend voor lopende projecten voor de periode dat ze certificaten kunnen ontvangen op grond van artikel 7.1.1, § 1, vierde en vijfde lid, en § 2 of § 3 of artikel 7.1.2, § 2 of § 3, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
Op basis van de onrendabele toppen berekent het VEKA telkens ook de overeenstemmende bandingfactoren.
De bandingfactoren die van toepassing zijn worden zowel voor nieuwe als voor lopende projecten aangepast als de geactualiseerde bandingfactor meer dan 2 % afwijkt van de bandingfactor die van toepassing is.
De geactualiseerde bandingsfactoren voor lopende projecten en voor nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar zijn één maand na de actualisering van toepassing.
Het VEKA deelt minstens een keer per jaar en dit in elk geval voor 30 juni het rapport met de berekening van de onrendabele toppen en overeenstemmende bandingfactoren voor de representatieve en niet-representatieve projectcategorieën, bedoeld in het tweede lid mee aan de Vlaamse Regering en aan de minister.
De Vlaamse Regering legt de procedure vast voor aanpassing van de nieuwe banding factoren op basis van het rapport, meegedeeld aan de Vlaamse Regering en de minister.
Voor relevante technologieën en projecten die buiten de vastgestelde representatieve projectcategorieën vallen, legt het VEKA ook een voorstel voor op basis van een berekening van de onrendabele top en de bandingfactor. Daarbij legt het VEKA op basis van het verwachte aantal toe te kennen certificaten een analyse voor van de verwachte impact op de certificatenmarkt en de certificatenverplichting.
```

### flemish-energy-decree-2009 p-dfe2f351bd4dd0d3d8658448 (context by lk-3d057073-1418-4cb0-9969-c4b6552b126e)

```text
§ 2. Elke toegangshouder bezorgt uiterlijk de twintigste dag van elke maand aan de Vlaamse Belastingdienst een overzicht van de ten laste van de afnemers aangerekende heffingen die hij in de loop van de vorige maand heeft geboekt.
Het model en de wijze van indienen van dit overzicht wordt door de Vlaamse Regering vastgesteld maar bevat minstens:
1° de benaming van de toegangshouder;
2° zijn maatschappelijke zetel en exploitatiezetel;
3° de personalia van de persoon die instaat voor de inning en de storting van de heffing.
De toegangshouder stort uiterlijk de dertigste dag van elke maand de in de vorige maand geïnde heffingen ten gunste van het Energiefonds op de rekening van de Vlaamse Belastingdienst.
```

### flemish-energy-decree-2009 p-ad8261f934ec6cc278ea44e9 (cited by lk-3d057073-1418-4cb0-9969-c4b6552b126e)

```text
§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen.
Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
```

### flemish-energy-decree-2009 p-c6cf87c17d29888d8de1e246 (context by lk-3d057073-1418-4cb0-9969-c4b6552b126e)

```text
§ 1. Het VEKA houdt een databank voor premies en subsidies bij. In die databank worden gegevens bewaard en verwerkt die noodzakelijk zijn voor de voorbereiding, ondersteuning, monitoring en evaluatie van het Vlaamse energie- en klimaatbeleid, voor de aanvraag, toekenning of weigering, uitbetaling en terugvordering van de door of krachtens dit decreet ingevoerde premies en subsidies, voor de correcte toepassing van de voorschriften die op die premies en subsidies van toepassing zijn, voor het voorkomen, detecteren en vaststellen van energiefraude, en om te voldoen aan de rapporteringsverplichtingen die op de diensten van de Vlaamse overheid rusten. Die gegevens omvatten persoons- en identificatiegegevens van natuurlijke personen en rechtspersonen die een dergelijke premie of subsidie aanvragen of hebben aangevraagd, en gegevens over de investeringen waarvoor een premie of subsidie werd aangevraagd en verkregen. De Vlaamse Regering bepaalt binnen die grenzen welke gegevens van welke natuurlijke personen en rechtspersonen in de databank worden bijgehouden, verwerkt, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het BIS-nummer opgevraagd en verwerkt worden in het kader van de behandeling van premie- of subsidieaanvragen.
De databank, vermeld in het eerste lid, heeft de volgende doelstellingen:
1° de voorbereiding en uitvoering van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° voldoen aan de rapporteringsvereisten voor energie en klimaat die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen voor energie- en klimaatbeleid monitoren;
4° data over energie en klimaat voor communicatie en sensibilisering ter beschikking stellen;
5° data aanleveren voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat;
6° informatie ter beschikking stellen om informatievragen rond energie, klimaat, premies en subsidies te beantwoorden;
7° aangevraagde en toegekende premies en subsidies controleren;
8° informatie ter beschikking stellen om natuurlijke personen en rechtspersonen actief te kunnen informeren over premies en subsidies;
9° energiefraude opsporen en detecteren.
```

### flemish-energy-decree-2009 p-d06b8c690b1acb1dc54d9d40 (context by lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f)

```text
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
```

### flemish-energy-decree-2009 p-7acc1a3e724198ec865859e6 (cited by lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f)

```text
§ 1. De netbeheerder kan de toevoer van elektriciteit of aardgas alleen in de volgende gevallen afsluiten :
1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;
2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
3° bij energiefraude als vermeld in artikel 1.1.3, 40° /1, a), b), c), d) en g) van de huishoudelijke afnemer, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
4° als de huishoudelijke afnemer geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
5° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de elektriciteitsmeter, inclusief de budgetmeter voor elektriciteit en de stroombegrenzer of van de aardgasmeter, inclusief de budgetmeter voor aardgas of voor werken aan de aansluiting;
6° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de budgetmeter voor elektriciteit is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor technische ingrepen aan de meter die nodig zijn om de opgelegde regelingen in het kader van de sociale openbaredienstverplichtingen mogelijk te maken en die niet vanop afstand uitgevoerd kunnen worden;
7° als de huishoudelijke afnemer weigert om met de netbeheerder een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan met de netbeheerder niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
8° als het leveringscontract van de huishoudelijke afnemer werd opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer kan aantonen dat hij geen leveringscontract heeft kunnen sluiten.
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
In de gevallen, vermeld in 5°, 6°, 7° en 8°, van het eerste lid, kan de Vlaamse Regering de afsluiting van de elektriciteits- of aardgastoevoer in bepaalde periodes beperken of verbieden.
De netbeheerder kan alleen in het voordeel van de huishoudelijke afnemer afwijken van het advies van de lokale adviescommissie.
```

### flemish-energy-decree-2009 p-3e5505f251e9dc77a03a603d (context by lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f)

```text
§ 2. In het geval, vermeld in § 1, 1°, komen alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer, ten laste van de netbeheerder, tenzij de netbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer of aan de eigenaar van de woning.
In de gevallen, vermeld in § 1, 2°, komen alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning.
In de gevallen, vermeld in § 1, 3°, 4°, 5°, 6°, 7° en 8°, komen alle kosten die verbonden zijn aan de afslui-ting en de heraansluiting van de huishoudelijke afnemer, ten laste van die huishoudelijke afnemer.
In afwijking van de vorige leden vallen de kosten die verbonden zijn aan de heraansluiting steeds ten laste van de netbeheerder als blijkt dat de huishoudelijke afnemer ten onrechte werd afgesloten.
```

### flemish-energy-decree-2009 p-7cf65eddd6ef23384d538859 (context by lk-3d7e5b10-34c7-4af0-9d8b-479ece923758)

```text
§ 1. Het VEKA houdt een databank voor energiegebruik en energieproductie bij. De databank bevat gegevens met betrekking tot de gebouwen in het Vlaamse Gewest, hun ligging, hun verwarmingsinstallaties, de bijhorende energieopwekkingsinstallaties, en de energieproductie en het energieverbruik bij die gebouwen. De Vlaamse Regering bepaalt welke gegevens in die databank worden bijgehouden, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokken gebouweigenaars, huurders en houders van een zakelijk recht en van de personen op wie in het kader van deze databank verplichtingen rusten, kunnen de identificatiegegevens waaronder het ondernemingsnummer, het rijksregisternummer of het BIS-nummer, de naam en het adres opgevraagd en verwerkt worden.
De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° aan de rapporteringsvereisten inzake energie- en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen inzake energieen klimaatbeleid volgen;
4° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
5° data voor communicatie en sensibilisering ter beschikking stellen;
6° informatievragen van derden over energie en klimaat beantwoorden;
7° de evolutie van de verduurzaming van de verwarming van het gebouwenpark volgen;
8° het volgen en handhaven van verplichtingen die aan installateurs, gebouweigenaars, huurders en houders van een zakelijk recht worden opgelegd voor de verwarmingsinstallaties in het gebouw;
8°/1 het volgen en handhaven van verplichtingen die aan afnemers, gebouweigenaars, erfpachters of opstalhouders worden opgelegd door of krachtens artikel 7.7.3;
8°/2 de verplichtingen volgen en handhaven die aan ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen wor-den opgelegd krachtens artikel 7.7.2;
9° energiefraude opsporen en detecteren;
10° de evolutie van hernieuwbaar en niet-hernieuwbaar energiegebruik van het residentiële en niet-residentiële gebouwenpark volgen;
11° de evolutie van hernieuwbare energieproductie van het residentiële en niet-residentiële gebouwenpark volgen;
12° gegevens ter beschikking stellen voor het opmaken van een energieprestatiecertificaat voor residentiële en niet-residentiële gebouwen;
13° de renovatieverplichting die aan gebouweigenaars, erfpachters of opstalhouders van residentiële en niet-residentiële gebouwen wordt opgelegd, volgen en handhaven;
14° de minimale eis voor het energieprestatielabel die aan gebouweigenaars, erfpachters of opstalhouders van residentiële en niet-residentiële gebouwen wordt opgelegd, bijsturen;
15° de verplichtingen volgen en handhaven voor energiedeskundigen, die gel-den bij de opmaak van een energieprestatiecertificaat voor niet-residenti-ele gebouwen.
```

### flemish-energy-decree-2009 p-915fff20ce85f1ea509c6954 (cited by lk-3d7e5b10-34c7-4af0-9d8b-479ece923758)

```text
§ 2. De gegevens in de databank voor energiegebruik en energieproductie zijn alleen toegankelijk voor de diensten van de Vlaamse overheid, de betrokken gemeente, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen.
In afwijking van het eerste lid, zijn de gegevens die in de databank worden verwerkt voor de doelstelling, vermeld in paragraaf 1, tweede lid, 8°/1, alleen toegankelijk voor het VEKA, de Vlaamse Belastingdienst, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen.
De Vlaamse Regering kan nadere voorwaarden bepalen voor de gegevens die worden vrijgegeven en met betrekking tot welke gegevens de personen of instellingen, vermeld in het eerste en tweede lid, toegang hebben. De Vlaamse Regering bepaalt de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen.
De Vlaamse Regering bepaalt de categorieën van persoonsgegevens die in de databank voor energiegebruik en energieproductie worden verwerkt.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-eb020533096177daaadc3140 (cited by lk-3d7e5b10-34c7-4af0-9d8b-479ece923758)

```text
§ 3. In afwijking van paragraaf 2 kan het VEKA in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor energiegebruik en energieproductie ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt de voorwaarden voor het gebruik van die gegevens.
```

### flemish-energy-decree-2009 p-7aa588bc5ffbf8b49bffbcea (context by lk-3d7e5b10-34c7-4af0-9d8b-479ece923758)

```text
§ 4. Met het oog op de wetenschappelijke en statistische verwerking ervan worden de gegevens gedurende een periode van vijftig jaar bewaard. Na die periode worden de persoonsgegevens geanonimiseerd.
In afwijking van het eerste lid wordt het rijksregisternummer of het BIS-nummer, vermeld in paragraaf 1, eerste lid, niet langer bewaard dan noodzakelijk voor de uitvoering en afwerking van de taken waarvoor het werd verzameld en verwerkt.
```

### flemish-energy-decree-2009 p-553a7ed8152b28d177ff3e60 (context by lk-3ef57c36-b542-4608-9bf0-152fc2bd957e)

```text
De Vlaamse Regering kan de medewerking van de gemeenten en de openbare centra voor maatschappelijk welzijn opleggen voor taken die door of krachtens dit decreet aan de energiehuizen zijn opgedragen. De Vlaamse Regering bepaalt de vorm waarin die medewerking bestaat.
```

### flemish-energy-decree-2009 p-1e0688b13ba2a1b6b3934277 (cited by lk-3ef57c36-b542-4608-9bf0-152fc2bd957e)

```text
De Vlaamse Regering kan in het kader van de uitvoering van de verplichtingen die worden opgelegd door of krachtens dit decreet, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2009 p-8f6f6c633dc94ef6445b7321 (context by lk-3ef57c36-b542-4608-9bf0-152fc2bd957e)

```text
De houder van de erkenning als regelluwe zone rapporteert op regelmatige basis aan de Vlaamse overheid over de voortgang en de resultaten van zijn project. De Vlaamse Regering kan nadere regels bepalen voor de vorm, de inhoud en de regelmaat van die rapportering, en kan bepalen bij wie die rapportering wordt ingediend.
```

### flemish-energy-decree-2009 p-c867e7873f042048fe7b4aaa (context by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69)

```text
Onverminderd de toepassing van artikel 82 van de algemene verordening gegevensbescherming is de netbeheerder aan de betrokkene vergoeding verschuldigd van de schade die de betrokkene lijdt als gevolg van een inbreuk in verband met de persoonsgegevens die de netbeheerder beheert, valideert en bewaart. De betrokkene dient hiervoor enkel de schade en het oorzakelijk verband tussen de inbreuk en de schade te bewijzen.
De netbeheerder wordt in de rechten van de betrokkene gesteld ten opzichte van de veroorzaker van de inbreuk, voor de vergoeding die hij heeft betaald met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-4401169bac2bcbdf9ef1d677 (cited by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69)

```text
De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet.
```

### flemish-energy-decree-2009 p-0685277ae76d36fe52e451f7 (context by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69)

```text
De netbeheerder of zijn werkmaatschappij beheert, verwerkt, beveiligt en bewaart de technische, relationele en meetgegevens met betrekking tot de toegangspunten tot zijn net, met het oog op de uitvoering van de taken inzake databeheer die hem worden opgelegd in artikel 4.1.8/2.
De netbeheerder of zijn werkmaatschappij beheert, verwerkt, beveiligt en bewaart de technische, relationele en meetgegevens met betrekking tot de toegangspunten tot zijn net, met het oog op de uitvoering van de taken als beheerder van het distributienet en het plaatselijk vervoernet van elektriciteit, die hem worden opgelegd in de artikelen 4.1.6 en 4.1.22, eerste lid, 2° en 4°.
De technische gegevens, de relationele gegevens en de meetgegevens, vermeld in het eerste en tweede lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste, tweede en derde lid, is de netbeheerder de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De personeelsleden van de netbeheerder die zijn aangesteld als functionaris voor gegevensbescherming ontvangen bij de uitvoering van de aan hen of hun werkmaatschappij in het kader van de algemene verordening gegevensbescherming opgelegde verplichtingen geen directe instructies van de raad van bestuur van de netbeheerder, de Vlaamse overheid of van de publieke of particuliere rechtspersonen, vermeld in artikelen 4.1.22/7 tot en met 4.1.22/12.
```

### flemish-energy-decree-2009 p-d5c82ed5fd442602084840ce (context by lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2)

```text
Het tarief, vermeld in artikel 14.1.2, 1°, van dit decreet, wordt verminderd tot 0,00 euro als residentiële afnemer, vermeld in artikel 14.1.1, § 2, een beschermde afnemer is als vermeld in artikel 1.1.1, § 2, 7°, van het Energiebesluit van 19 november 2010.
Deze vermindering wordt toegepast pro rata temporis voor de periode dat de afnemer of het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort.
```

### flemish-energy-decree-2009 p-f68f775fc1403a16980687f1 (cited by lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2)

```text
§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing.
```

### flemish-energy-decree-2009 p-09acae613b1fe848935666e4 (context by lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2)

```text
§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden.
```


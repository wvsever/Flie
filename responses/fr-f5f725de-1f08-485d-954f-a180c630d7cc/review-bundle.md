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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 }
]
```

## lk-35e6632a-8382-4615-93ea-23d3f29f188b

- inputSha256: `536b9570137c9ac52712058ce4f24e8b4f349beffc6259150a0239808780244c`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-2810d4244fa75833f90fb5bd (context), royal-decree-2024-07-17/p-b9d6773462014da9695788aa (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (context), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (cited), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-contractors-clients-notice/p-3607327f989652af0f0cda81 (context), rsz-withholding-contractors-clients-notice/p-45b42e3806f7a33108c54560 (cited), rsz-withholding-contractors-clients-notice/p-85f1c8ef13552b5c7be1d1cf (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (cited), royal-decree-2024-07-17/p-125f455513a26d5cf6a4e462 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), rsvz-withholding/p-c3fc03a5300664c21c6d5630 (context), rsvz-withholding/p-1240245f018e3618a0ddb72c (cited), rsvz-withholding/p-9bddda8c5a96cc9e748a5eaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35e6632a-8382-4615-93ea-23d3f29f188b","kind":"obligation","title":"Data that must accompany a withholding transfer to RSVZ: enterprise number, invoice date, number, amount excluding VAT and an invoice copy","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:"},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;"},{"id":"e3","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en"},{"id":"e4","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- een afschrift van de factuur waarop de inhouding betrekking heeft."},{"id":"e5","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen"},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter"},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Vermeld deze gestructureerde mededeling bij de betaling van de inhouding"},{"id":"e8","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-45b42e3806f7a33108c54560","quote":"moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,"},{"id":"e9","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e10","sourceId":"royal-decree-2024-07-17","passageId":"p-f0991cc899676379ce52ffa8","quote":"Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023."},{"id":"e11","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e12","sourceId":"rsvz-withholding","passageId":"p-1240245f018e3618a0ddb72c","quote":"De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026."}],"actor":{"text":"The party that must apply the withholding (art. 53bis/2, second paragraph).","evidenceIds":["e1"]},"action":{"text":"Provides RSVZ with the information needed to allocate the transfer: the contractor's or subcontractor's enterprise number, the invoice date, number and amount excluding VAT, and a copy of the invoice.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"RSVZ may, where appropriate, ask for additional information or documents showing that the withholding was applied correctly (third paragraph).","evidenceIds":["e5"]},{"text":"Guidance (RSZ notice, INSTRUCTION; differs from this law text): for the social part, which in the notice includes RSVZ debts, the payer prepares the payment in Check Inhoudingsplicht or BillRetainment and states the structured communication obtained with the payment; the notice does not mention sending invoice data or an invoice copy to RSVZ.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Simultaneously with the transfer of the withheld amount.","evidenceIds":["e1"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Art. 3 of the decree ties its entry into force to chapter 1 of title 5 of the Programme Act of 22 December 2023, which starts on 1 July 2024 at the latest (art. 77 of that Act); the Justel header states 1 July 2024. That is the legal start. In practice, the RSVZ website (`rsvz-withholding`, guidance) says that the withholding applies from 30 October 2026.","The decree states no channel or format for sending this information. RSZ guidance (`rsz-withholding-contractors-clients-notice`, INSTRUCTION) routes the RSVZ part through RSZ's payment preparation and structured communication (new condition). The OpenAPI description v2.1 (`rsz-withholding-billretainment-rest-openapi-v2`, INSTRUCTION) is archived but its YAML member is not indexed, so it cannot be quoted; read directly, it describes a search for 1 to 200 enterprise identifiers and a payment preparation that takes the orderer, the contractor and invoice data (identifier, date, amount in eurocents) and returns a structured communication with the social withholding percentage. No saved text says that this preparation fulfils art. 53bis/2, and none mentions the invoice copy. RSVZ's own guidance was not checked for the channel.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: RSZ's notice and the (unquoted) BillRetainment OpenAPI v2.1 were read for the channel; they cover invoice number, date and amount through the payment preparation but not the invoice copy, and they send the payment to RSZ's account (register conflict 24). The legal start and the later start that RSVZ applies are given in the date note. Claims from the decree unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e9","e10","e11","e12"],"note":"Legal start of the decree. Art. 3 lets it start on the same day as title 5, chapter 1, of the Programme Act of 22 December 2023, and art. 77 of that Act sets 1 July 2024 as the latest date; Justel shows 1 July 2024. The archived copy shows no later amendment for the quoted parts of Art. 2. Guidance: the RSVZ website says that the withholding applies from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f

- inputSha256: `f2d7b036fa3ce45c5f5c852a1836f6df8ecfcbfec6afc4d0e8e9268ccfb26bf2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e8b754d48c2aa852b8571177 (context), wellbeing-at-work-code-2017/p-590d811bb7f959bea4015f85 (cited), wellbeing-at-work-code-2017/p-d4c4dcb1394b6e86249d2113 (cited), wellbeing-at-work-code-2017/p-5de9fe4d88a0d065c5d71d32 (cited), wellbeing-at-work-code-2017/p-0792e1ebd0bf8b133f3d053e (cited), wellbeing-at-work-code-2017/p-095414f025812e544cda3f0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f","kind":"obligation","title":"The report of an expert investigating a serious work accident follows the methodology of annex I.6-4: victim identification data appear only in rubric III and nowhere else in the report, causes are classified as primary, secondary and tertiary, the expert keeps to the facts and may not use the analysis to designate culprits, recommendations are split into material and organisational measures in the prevention hierarchy, with a cost estimate for the material measures, and the report may not be disclosed beyond the recipients named by the Welfare Act (Codex annex I.6-4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"Lastenboek houdende methodiek tot invullen van het verslag bedoeld in artikel I.6-10, eerste lid]1"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"In het verslag mogen de overige rubrieken geen gegevens bevatten die de identificatie van de slachtoffers mogelijk maken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Gedetailleerde beschrijving van de plaats van het EAO, liefst met bijhorend fotomateriaal"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Deze rubriek bevat de primaire, secundaire, tertiaire en eventueel verdere oorzaken van het ongeval."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"De deskundige dient zich bij de analyse louter aan de feiten te houden en mag zijn analyse niet gebruiken om schuldigen aan te wijzen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"De deskundige dient bij het formuleren van zijn aanbevelingen deze op te splitsen in twee groepen : materi"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"le maatregelen betreft, dient de deskundige een kostenraming voor de werkgever(s) toe te voegen. Voor deze kostenraming volstaat een orde van grootte."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"houden in dat het de deskundige verboden is het verslag of delen ervan mee te delen aan derden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"de deskundige verifieert of er voorafgaand aan het ernstig arbeidsongeval zich soortgelijke - al dan niet ernstige - arbeidsongevallen en/of incidenten hebben voorgedaan"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"hiermee wordt bedoeld het nummer waaronder de externe deskundige bij de algemene directie TWW geregistreerd is."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"in de volgorde van de hi"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"rarchie zoals vastgelegd in artikel I.2-7 en conform de algemene preventiebeginselen, zoals die zijn vastgesteld in de wet."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Hierbij hoort ook een overzichtsplan of schets van de ongevalplaats"}],"actor":{"text":"The expert who drafts the report on a serious work accident referred to in art. I.6-10 (an external expert registered with the general directorate TWW).","evidenceIds":["e1","e11"]},"action":{"text":"Fill in the report following annex I.6-4: identify victims only in rubric III; describe the accident place (preferably with photos) and add an overview plan or sketch; check for earlier similar accidents or incidents; list primary, secondary and tertiary causes; stick to facts without designating culprits; give material and organisational recommendations in the order of the prevention hierarchy of art. I.2-7, with an order-of-magnitude cost estimate for the material measures; do not disclose the report to third parties other than those named in art. 94quater, 3° of the Welfare Act.","evidenceIds":["e2","e3","e4","e5","e6","e12","e13","e7","e8","e9","e15"]},"timing":[{"text":"The annex heading was replaced by the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e10"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-590d811bb7f959bea4015f85, p-d4c4dcb1394b6e86249d2113, p-5de9fe4d88a0d065c5d71d32, p-0792e1ebd0bf8b133f3d053e.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Welfare Act arts. 94ter to 94quinquies were not read; arts. I.6-9 and I.6-10 were read as context (the inspector appoints the expert from a list; the expert investigates and reports following annex I.6-4); who must call in an expert and when was not established here. Existing proposition lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2 covers the duty to report and investigate serious accidents. For Flie: an incident record should keep the victim's identity apart from the cause analysis and photos, matching this design.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NI.6-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a8083196-fa39-4ddb-96a2-7539c692c2e4

- inputSha256: `1b1e2fde8ff062472b98b673e08059a6d087fb29e39ee8492085c6174aa5494d`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (context), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (cited), flemish-heritage-government-decree-2014/p-35bf5c0cb421b99248dfff61 (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-government-decree-2014/p-25031aee02581756effd238e (context), flemish-heritage-government-decree-2014/p-49750c41df18e486690dea3e (cited), flemish-heritage-government-decree-2014/p-7286bd402b1b79438f205a89 (context), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (cited), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (context), flemish-heritage-government-decree-2014/p-365b2b3df60c98bd525e365a (context), flemish-heritage-government-decree-2014/p-35603d55157c07652413cd83 (cited), flemish-heritage-government-decree-2014/p-bbfab584d3e0c34ec645c751 (context), flemish-heritage-government-decree-2014/p-1630428b25bdd5e30024f680 (context), flemish-heritage-government-decree-2014/p-fd3df827c718ed3bbcfbb248 (cited), flemish-heritage-government-decree-2014/p-80c3fbcd1070b220773e85f6 (context), klip-gigabit-decree-2026/p-e2c4c38664bfc0d70bee3723 (context), klip-gigabit-decree-2026/p-cb4820bfce490430577c17b2 (cited), klip-gigabit-decree-2026/p-2ae59d89dfe9c12d33e81543 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8083196-fa39-4ddb-96a2-7539c692c2e4","kind":"prohibition","title":"Protected cultural landscape construction threshold","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c82bf749c3857115034677b","versionId":"1455975","versionStart":"2023-01-01","quote":"De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c82bf749c3857115034677b","versionId":"1455975","versionStart":"2023-01-01","quote":"1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:\n1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-49750c41df18e486690dea3e","versionId":"1303348","versionStart":"2017-01-01","quote":"Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:\n1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;\n2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;\n3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:\n1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;\n2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;\n3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e10","sourceId":"klip-gigabit-decree-2026","passageId":"p-cb4820bfce490430577c17b2","versionId":"1546562","versionStart":"2026-07-23","quote":"In artikel 6.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, gewijzigd bij de decreten van 25 april 2014, 10 november 2017 en 10 juni 2022, wordt paragraaf 4 opgeheven."},{"id":"e11","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-ef22941f26e87e0ccd86ac9a","quote":"Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023"}],"actor":{"text":"Person carrying out works in a protected cultural landscape","evidenceIds":["e1","e2"]},"action":{"text":"Do not start placing a qualifying structure in or on a protected cultural landscape without the standalone authorization of the agency or, where applicable, the recognized heritage municipality.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Both the minimum footprint and minimum height are met; the structure is placed in or on a protected cultural landscape.","evidenceIds":["e1","e2"]},{"text":"The standalone authorization route applies when no other permit, authorization, power, exemption or derogation listed in decree art. 6.4.4 §1 and implementing art. 6.3.1 is required.","evidenceIds":["e3","e5"]},{"text":"The protection decision of the landscape has no list of its own of acts that need authorisation (art. 6.2.1). If it has such a list, subsections 2 to 7, among them art. 6.2.6 with this threshold, do not apply to that landscape. The list in the protection decision then determines which acts need authorisation (decree art. 6.4.4 §1).","evidenceIds":["e6","e3"]}],"exceptions":[{"text":"Non-permanent and movable structures within a radius of 30 metres of a permitted or deemed-permitted building are excepted from this item.","evidenceIds":["e2"]},{"text":"A specific act expressly exempted by the list accompanying a management plan approved under decree art. 8.1.1 does not require the separate heritage authorization.","evidenceIds":["e3","e4"]},{"text":"Where another listed permit is required, the authorization application is dealt with by the integrated procedure under decree art. 6.4.4 §§2–3, rather than the standalone procedure.","evidenceIds":["e5"]},{"text":"No authorisation is required to take appropriate consolidation and safety measures immediately in an emergency (art. 6.1.3, first paragraph).","evidenceIds":["e7"]},{"text":"No authorisation is required for acts imposed in a warning (waarschuwing, art. 10 §2 of the Framework Decree on Flemish Enforcement of 14 July 2023) or in a formal notice (aanmaning, art. 49 of that decree), if all conditions of art. 6.1.3 are met: it was given by an authority that art. 6.1.3 names; the acts are carried out under the conditions and within the periods it sets; and it has not been withdrawn and its subject does not conflict with public remedial measures or security measures.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"Minimum ground area 6 m² AND minimum height 4 m; both inclusive.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 6.2.6. (Codex version 1455975; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","2026-12-14 targeted correction: arts. 6.2.6(1), 6.2.2, 6.3.1 and decree 6.4.4 read together. Below one threshold or qualifying for this exception does not establish permission under other list items, the protection decision or other planning/environmental legislation. Applicable property-specific plan and permit status must be checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-06","evidenceIds":["e7","e8","e9","e1","e2","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.1.3 (acts imposed in a warning or formal notice), the latest change to the rules stated here. The prohibition itself has the archived version start 1 January 2023 (Art. 6.2.6). Art. 6.4.4 of the Heritage Decree is quoted in its version of 23 July 2026, but the decree of 3 July 2026 (art. 8) only repealed § 4; the quoted § 1 was last changed by the decree of 10 June 2022, in force since 1 January 2023. An earlier version may have applied before 6 February 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8

- inputSha256: `cfb0a2d92fff88c99e9653bdf6ac34f5855a5d240aeec8ed5f26d74f03c1f0ac`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-f54fceb7d24861307d2d9d17 (context), flemish-materials-decree-2011/p-78d76ba647a522155085c801 (cited), flemish-materials-decree-2011/p-5c65aaadc59b61c5ba114016 (context), flemish-materials-decree-2011/p-5c2da223b17177e19e138b40 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (cited), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8","kind":"obligation","title":"Materials Decree art. 24 with art. 3 § 1, 4°: a producer of business waste (bedrijfsafvalstoffen) must recover or dispose of that waste at its own cost, unless the Flemish Government provides otherwise under art. 10","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-78d76ba647a522155085c801","versionId":"1185463","versionStart":"2012-06-01","quote":"Producenten van bedrijfsafvalstoffen moeten op hun kosten de afvalstoffen een nuttige toepassing geven of verwijderen, tenzij het anders bepaald is door de Vlaamse Regering overeenkomstig artikel 10."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;"}],"actor":{"text":"The producer of business waste: the person whose activities generate the waste (the first waste producer) or who changes its nature or composition.","evidenceIds":["e1","e2"]},"action":{"text":"Has the business waste recovered or disposed of at its own cost.","evidenceIds":["e1"]},"conditions":[{"text":"The waste is business waste (bedrijfsafvalstoffen, defined in art. 3 § 1, 6°). The quoted definition, waste arising from an industrial, craft or scientific activity or waste assimilated to it by government decree, comes from the archived version of 20 August 2026. According to the Codex Vlaanderen website it no longer applies from 24 December 2026; see the limitations.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"The Flemish Government may provide otherwise under art. 10.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 24 is shown in its version from 1 June 2012 and art. 3 § 1 in its version from 20 August 2026. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","New definition, not archived and therefore unverified: according to the Codex Vlaanderen website, read on 24 December 2026, art. 4, 2°, of the decree of 13 November 2026 replaced art. 3 § 1, 6°, from 24 December 2026. Business waste is now waste that is not household waste, or waste that a decree of the Flemish Government assimilates to business waste. From that date, do not use the archived definition to decide whether waste is business waste. The website shows no change to art. 24 or to the definition of producer in art. 3 § 1, 4°.","Whether a contractor or its client is the producer of construction and demolition waste on a given site is not settled by these passages; art. 10 and the VLAREMA implementing rules were not read for this proposition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 3, the latest version start among the quoted passages. The duty itself is in Art. 24, whose archived version starts on 1 June 2012. An earlier version of the definitions may have applied before 20 August 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 24 shows no end date, so the duty is open-ended. According to the Codex Vlaanderen website (read on 24 December 2026, not archived), the quoted definition of business waste in Art. 3 § 1, 6°, was replaced from 24 December 2026; see the limitations."},"verifiedOn":"2026-12-24"}}
```

## lk-677c1046-23cf-4c04-a947-a2af4639bcd8

- inputSha256: `3e506f38dea9bd32349fe5c69dcc5c7941f584f9376ca3b13a7d67fdcb3d0e2f`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-5cc40fe1501d0f3f76e969af (context), flemish-permit-decree-2014/p-45b4f911689dbc9966624b79 (cited), flemish-permit-decree-2014/p-65c7232e9460c88cb012e0cc (context), flemish-permit-decree-2014/p-353f4bf25bd0467f8fafcd48 (context), flemish-permit-decree-2014/p-bc34a601f20217a7a3181332 (cited), flemish-permit-decree-2014/p-efea9edaa553b4aeee1ad8b9 (cited), flemish-permit-decree-2014/p-260c36db8dde7ea98da82e37 (context), flemish-permit-decree-2014/p-d76319c98927bbee9ebd08b4 (context), flemish-permit-decree-2014/p-490658e7c258269326a52f8c (cited), flemish-permit-decree-2014/p-64913ff77d847c8af5c24eb5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-677c1046-23cf-4c04-a947-a2af4639bcd8","kind":"financial","title":"Environmental Permit Decree art. 77, §§ 1, 4 and 5 (version from 20 August 2026): for charges in kind under art. 75, § 3, 1° to 3°, the permit holder provides a financial guarantee before the works start (not for subdivision permits; for those applied for before 20 August 2026, see the limitations); it covers the full estimated cost of the charges unless the authority lowers it for the beneficiary's financial situation, never below half; it can be provided through the Deposit and Consignment Office or a financial institution's surety, is released pro rata up to 60 % as the charge works are carried out and in full only after provisional acceptance, becomes claimable if the deadlines for the charges are missed or the permit lapses after partial execution, and is released without execution only if the permit lapsed and nothing was carried out","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-45b4f911689dbc9966624b79","versionId":"1548806","versionStart":"2026-08-20","quote":"§ 1. Voor de lasten in natura, vermeld in artikel 75, § 3, 1° tot en met 3°, verleent de houder van de vergunning die daarop betrekking heeft, een financiële waarborg vóór er met de werken gestart wordt. Deze verplichting geldt niet voor omgevingsvergunningen voor het verkavelen van gronden, vermeld in artikel 5, 1°, b)."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-45b4f911689dbc9966624b79","versionId":"1548806","versionStart":"2026-08-20","quote":"De waarborg dekt de volledige geraamde kostprijs van de lasten, vermeld in het eerste lid, behalve als kan worden vastgesteld dat de financiële toestand van de begunstigde van de vergunning dat niet toelaat. De bevoegde overheid kan die dekking verminderen tot een niveau dat aanvaardbaar is voor de financiële toestand van de begunstigde van de vergunning, maar de waarborg mag niet kleiner zijn dan de helft van de geraamde kosten van de lasten."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-45b4f911689dbc9966624b79","versionId":"1548806","versionStart":"2026-08-20","quote":"De waarborg kan worden geleverd met een borgstelling via een overschrijving op de Deposito- en Consignatiekas of door een financiële instelling borg te laten staan voor het bedrag van het project."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-45b4f911689dbc9966624b79","versionId":"1548806","versionStart":"2026-08-20","quote":"De waarborg kan worden vrijgemaakt naarmate de als lasten opgelegde handelingen en werken worden uitgevoerd, in verhouding tot de investeringen die in het kader van de lasten al zijn verricht, tegen maximaal 60% van de totale waarde, waarbij het saldo pas wordt vrijgemaakt als de bevoegde overheid of haar gemachtigde die handelingen en werken voorlopig opgeleverd heeft."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-bc34a601f20217a7a3181332","versionId":"1548806","versionStart":"2026-08-20","quote":"§ 4. De waarborg is in de volgende gevallen opeisbaar of van rechtswege door de bevoegde overheid verworven ten belope van de waarde van de lasten die nog niet uitgevoerd zijn:\n1° bij niet-naleving van de uitvoeringstermijnen voor de lasten, vermeld in de definitief uitvoerbare vergunning, waartegen geen beroep meer mogelijk is bij de Raad voor Vergunningsbetwistingen;\n2° als de vergunning waarvoor lasten werden opgelegd, vervalt na gedeeltelijk te zijn uitgevoerd."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-efea9edaa553b4aeee1ad8b9","versionId":"1548806","versionStart":"2026-08-20","quote":"§ 5. De waarborg kan zonder uitvoering van de lasten alleen worden vrijgemaakt als de vergunning waarvoor de lasten werden opgelegd, vervallen is en het project niet of zelfs niet gedeeltelijk werd uitgevoerd."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-490658e7c258269326a52f8c","versionId":"1548805","versionStart":"2026-08-20","quote":"1° de verwezenlijking of de renovatie van groene ruimten, ruimten voor openbaar nut, openbare gebouwen, infrastructuur om de mobiliteit, nutsvoorzieningen of woningen op kosten van de vergunninghouder te verbeteren."}],"actor":{"text":"Holder of an environmental permit with charges in kind under art. 75, § 3, 1° to 3° (for example green spaces, public buildings, mobility infrastructure, utilities or housing at the holder's cost).","evidenceIds":["e1","e7"]},"action":{"text":"Provides a financial guarantee covering the estimated cost of the charges before the works start.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The guarantee can take the form of a surety through a transfer to the Deposit and Consignment Office (Deposito- en Consignatiekas) or a financial institution standing surety.","evidenceIds":["e3"]}],"exceptions":[{"text":"In this version of art. 77, from 20 August 2026: not required for environmental permits for the subdivision of land (art. 5, 1°, b)). For subdivision permits applied for before that date, see the limitations.","evidenceIds":["e1"]},{"text":"The authority can lower the coverage to a level acceptable for the beneficiary's financial situation.","evidenceIds":["e2"]}],"timing":[{"text":"The guarantee must be provided before the works start (vóór er met de werken gestart wordt).","evidenceIds":["e1"]},{"text":"Release pro rata as the charge works are carried out; the balance only after provisional acceptance (voorlopige oplevering) by the authority or its delegate.","evidenceIds":["e4"]},{"text":"Claimable for the value of unexecuted charges if the execution deadlines in the final permit are missed or the permit lapses after partial execution; released without execution only if the permit lapsed and the project was not even partly carried out.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Coverage: full estimated cost of the charges, never less than half of it.","evidenceIds":["e2"]},{"text":"Pro rata release up to at most 60 % of the total value.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 77 is shown in its version from 20 August 2026 (Codex version 1548806, no end date given); art. 75, § 3 (p-490658e7c258269326a52f8c) is outside this batch and cited as context; §§ 2 (one guarantee for several charges) and 3 ('...') of art. 77 were read. Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The exemption for subdivision permits is new. According to arts. 124 and 140 of the amending decree of 26 June 2026 (Gazette 10 August 2026), read in Codex Vlaanderen on 24 December 2026 but not archived, it applies only to subdivision permits applied for from 20 August 2026. This record therefore does not state that no guarantee is due for subdivision permits applied for earlier; the earlier version of art. 77 is not archived.","Art. 75 itself (which charges may be imposed, in which cases) was not researched in full.","For Flie: a project may record that a permit imposes charges and whether the guarantee was provided, as office data the company enters; a start-of-works checklist may remind the office, but Flie must not block workers or claim that the guarantee condition is met.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen versions of arts. 75 and 77, the latest version start among the quoted passages. An earlier version may have applied before this date, and may still apply to subdivision permits applied for before it (see the limitations)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2024-07-17 p-2810d4244fa75833f90fb5bd (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Artikel 1. Artikel 42, derde lid, van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen wordt aangevuld met een bepaling, luidende:
"- in geval van de toepassing van de inhoudingsplicht conform artikel 15/1 van het koninklijk besluit nr. 38: de dag waarop het bedrag bedoeld in artikel 15/1, § 6, van het koninklijk besluit nr. 38 op het krediet van de bankrekening van het Rijksinstituut werd gebracht.".
```

### royal-decree-2024-07-17 p-b9d6773462014da9695788aa (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 2. Hoofdstuk IIbis van hetzelfde besluit, opgeheven bij besluit van 15 december 2019, wordt hersteld als volgt:
"HOOFDSTUK IIbis. Bepalingen omtrent de inhoudingsplicht en de gegevensverwerking in de strijd tegen sociale fraude.
Afdeling 1. - Inleidende bepaling
Art. 53bis/1. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° "de aannemer": de aannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
2° "de onderaannemer": de onderaannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
3° "sociale schulden": de sociale schulden bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38.
Afdeling 2. - Inhoudingsplicht
Onderafdeling 1. - Modaliteiten van de overschrijving
Art. 53bis/2. De betaling van het bedrag dat conform artikel 15/1, § 6, van het koninklijk besluit nr. 38 wordt ingehouden, gebeurt op hetzelfde tijdstip als de betaling aan de aannemer of onderaannemer en uitsluitend door overschrijving op de bankrekening van het Rijksinstituut.
Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:
- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en
- een afschrift van de factuur waarop de inhouding betrekking heeft.
Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit moet blijken dat het bepaalde in artikel 15/1, § 6, van het koninklijk besluit nr. 38 correct werd toegepast.
Onderafdeling 2. - Toewijzing aan en verdeling onder de sociale verzekeringsfondsen van het overgeschreven bedrag
Art. 53bis/3. § 1. Indien het overgeschreven bedrag gelijk is aan of meer bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving naar dat sociaal verzekeringsfonds, ten belope van het bedrag van de sociale schulden.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds ten belope van het bedrag van de sociale schulden bij dat sociaal verzekeringsfonds.
§ 2. Indien het overgeschreven bedrag minder bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
```

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving van het ontvangen bedrag naar dat sociaal verzekeringsfonds.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering.
§ 3. De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid. Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt overeenkomstig artikel 53bis/2, derde lid.
Onderafdeling 3. - Teruggave van het overgeschreven bedrag
Art. 53bis/4. § 1. Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid.
Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen.
De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut.
Het formulier vermeldt:
- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had.
§ 2. Het in de eerste paragraaf bedoelde bedrag wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is.
Afdeling 3. - Gegevensverwerking
Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, § § 1ter, 1quater en 1quinquies, 23bis/1, 23bis/2 en 23bis/3, van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679 van het Europees parlement en de raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, § 1, van dezelfde verordening.".
```

### rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Fiscaal luik FOD Financiën 15% Het bedrag van de
inhouding op een factuur
RSZ en/of Fonds
35% (excl. btw) is beperkt tot
Sociaal luik (PDOK/FBZB)
maximaal 50% voor beide
RSVZ 15% luiken.
U kunt deze gegevens ook op een grotere schaal, voor een lijst van ondernemingen, raadplegen via
de webservice BillRetainment.
De controle van de sociale en fiscale situatie van een onderneming voor geviseerde activiteiten moet
worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van
een factuur.
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden
• Groen scherm/noObligation: de situatie is in orde, dus er moet geen inhouding op de factuur
worden toegepast;
• Rood scherm/Obligation: de situatie is niet in orde, dus de inhouding op de factuur moet worden
toegepast volgens het weergegeven percentage;
• Grijs scherm/NotInDomain: de informatie wordt opgevraagd voor een onderneming die niet onder
het toepassingsgebied valt, er moet dus geen inhouding op de factuur worden toegepast;
• Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens,
```

### rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
probeer het later opnieuw.
6 De administratieve boetes voor laattijdige en valse aansluiting en de eventueel gemaakte kosten zullen in een latere fase worden behandeld.
5
c. Voorbereiding van de inhouding en betaling
Voor het sociale luik:
Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter
verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale
schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde
mededeling. Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de
betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller
bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk, op hetzelfde moment als de betaling
van de factuur, gestort worden op de daarvoor bedoelde rekening ‘Inhoudingen’: BE76 6790 0001 9295;
BIC: GEBABEBB. De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-
Box Enterprise of per post een melding van uw inhouding op factuur.
Voor het fiscale luik:
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een
inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks
worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering,
Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
```

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van
fiscale schulden kan u terugvinden op de website van de FOD Financiën. Gebruik de mededeling
vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
d. Geldigheidsduur en bijwerking van het statuut
De gepubliceerde statuten voor sociale en fiscale schulden worden maandelijks bijgewerkt op elke
vrijdag die volgt op de laatste donderdag van de maand.
Het statuut dat aangeeft dat de inhouding niet verplicht is (groen/noObligation) en het statuut dat
aangeeft dat de onderneming niet onder het toepassingsgebied valt (grijs/NotInDomain) worden
steeds vergezeld van een geldigheidsdatum die verstrijkt bij de volgende maandelijkse bijwerking.
Het statuut dat aangeeft dat de inhouding wel verplicht is (rood/Obligation), is steeds geldig op het
moment van de consultatie. Ondernemingen die sociale of fiscale schulden hebben, kunnen deze
namelijk op gelijk welk ogenblik vereffenen of een uitstel van betaling verkrijgen dat nauwkeurig
nageleefd wordt.
e. Attest voor het beperken van de inhouding op factuur
Voor het sociale luik:
De artikelen 30bis en 30ter § 4 lid 6 en 7 bepalen dat wanneer er een inhoudingsplicht is op de factuur
en het bedrag van deze factuur hoger ligt dan of gelijk is aan € 7.143,00, de betrokken aannemer of
onderaannemer van de RSZ een attest kan verkrijgen waarin verduidelijkt wordt wat het bedrag van
de sociale schulden is zodat desgevallend de inhouding beperkt wordt tot het bedrag van de sociale
schulden die bestaan op het ogenblik van de betaling van de factuur.
```

### rsz-withholding-contractors-clients-notice p-3607327f989652af0f0cda81 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
volgnummer voor het contract) de onderaannemers via de webapplicatie kunnen toevoegen.
Een handleiding voor het aanmaken, invullen, of raadplegen van de ‘Aangifte van Werken’ is
beschikbaar op de portaalsite van de Sociale Zekerheid.
b. Sancties bij het niet of laattijdig aangeven van werken
De aannemer die de verplichting om werken te melden niet naleeft, is aan de RSZ een som verschuldigd
die gelijk is aan 5% van het totale bedrag van de werken, exclusief btw, die niet gemeld werden.
De onderaannemer die nalaat om aan de aannemer schriftelijk te signaleren dat hij een beroep doet
op één of meerdere onderaannemers is zelf aan de RSZ een som verschuldigd die gelijk is aan 5% van
het totale bedrag van de werken, exclusief btw, die hij toevertrouwd heeft aan de eigen
onderaannemer(s).
Indien de som die van de aannemer gevorderd wordt, veroorzaakt werd door een fout van een
onderaannemer, wordt deze som verminderd met het bedrag dat door de betrokken onderaannemer
voor deze fout daadwerkelijk betaald werd aan de RSZ.
4Indien het om werken gaat die oorspronkelijk aan de voorwaarden voor de vrijstelling van melding beantwoordden maar in de loop van de uitvoering van
de werken één van de voorwaarden voor de uitzondering aangeduid in punt II) niet meer wordt nageleefd, moet de aannemer de RSZ onmiddellijk van het
bestaan van deze werken op de hoogte brengen. De elektronische aangifte biedt de mogelijkheid om aan te duiden dat bij de aanvang der werken de
beide voorwaarden om van de aangifte der werken te worden vrijgesteld, vervuld waren. Deze procedure zal het mogelijk maken om de aangifte van
werken niet te beschouwen als zijnde te laat gebeurd.
3
III. Verplichting tot inhouding op factuur
```

### rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
1. Begrippen
a. Verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de geviseerde activiteiten (laten) uitvoeren,
moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,
of RSVZ) of fiscale schulden (bij FOD Financiën). Als dat het geval is, moeten zij een bepaald
percentage van het bedrag van hun facturen inhouden en storten, respectievelijk, op de daarvoor
bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor
bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
b. Sociale schulden
Er is sprake van ‘sociale schulden’:
➢ Ten aanzien van de Rijksdienst voor Sociale Zekerheid (RSZ)
• De onderneming heeft niet alle vereiste DmfA-aangiften ingediend, tot en met die voor het
voorlaatste afgelopen kwartaal (30bis en 30ter);
en/of
• De onderneming is de RSZ een bedrag van meer dan 2.500 euro schuldig in de vorm van
bijdragen, opslagen, forfaitaire vergoedingen, verwijlintresten of gerechtskosten (30bis en 30ter);
en/of
• De werkgever die onder de bevoegdheid van het Paritair Comité van het Bouwbedrijf (PC 124)
valt en die in het overeenkomstig kwartaal van het voorgaande kalenderjaar geen bijdragen
verschuldigd was, heeft de voorschotten, voorzien in artikel 34bis, §1 en 2 van het koninklijk besluit
```

### rsz-withholding-contractors-clients-notice p-85f1c8ef13552b5c7be1d1cf (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
van 28 november 1969, niet correct betaald5 (30bis – bouw);
en/of
• De onderneming (al dan niet geïdentificeerd bij de RSZ als werkgever) is hoofdelijk aansprakelijk
gesteld in toepassing van §3 en 4 van artikel 30bis of §2 en 4 van artikel 30ter en heeft de
gevorderde bedragen niet betaald binnen de 30 dagen na het verzenden van een aangetekende
ingebrekestelling (30bis en 30ter).
➢ Ten aanzien van de Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels
(PDOK)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC
124)
• voor dewelke niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot
en met het voorlaatste vervallen kwartaal in het bezit zijn van het PDOK;
en/of
• die meer dan € 70,00 aan bijdragen verschuldigd is in het stelsel van weerverlet- en
getrouwheidszegels.
• Een buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die
een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt
wat betreft de betaling van een bijdrage voor weerverlet – en de getrouwheidszegels.
➢ Ten aanzien van het Fonds voor Bestaanszekerheid van de Bewaking (FBZB)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité voor de bewakings- en/of
```

### royal-decree-2024-07-17 p-766c0766bd9dd4bf0b59f471 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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
Dossiernummer : 2024071709
Naar boven
Naar boven
```

### royal-decree-2024-07-17 p-2dd29c1cbcebe8f1d9358d0a (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Titel
2024203814
17 JULI 2024. - Koninklijk besluit tot wijziging van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen
Bron: Sociale Zekerheid
Publicatie: 26 juli 2024
Nummer: 2024203814
bladzijde: 88719
Dossiernummer: 2024-07-17/09
Inwerkingtreding : 1 juli 2024
Deze tekst wijzigt de volgende tekst:
1967121910
```

### royal-decree-2024-07-17 p-add1de60db2972367b73b541 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudstafel
```

### royal-decree-2024-07-17 p-f0991cc899676379ce52ffa8 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 3. Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023.
```

### royal-decree-2024-07-17 p-125f455513a26d5cf6a4e462 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 4. De minister bevoegd voor Zelfstandigen en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### rsvz-withholding p-c3fc03a5300664c21c6d5630 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudingsplicht in het sociaal statuut van de zelfstandigen
```

### rsvz-withholding p-1240245f018e3618a0ddb72c (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudingsplicht vanaf 30 oktober 2026
De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026.
De inhoudingsplicht is een verplichting voor de opdrachtgevers en aannemers die activiteiten (laten) uitvoeren in de bouw- en schoonmaaksectoren om - op het ogenblik van de betaling - 15% van het factuurbedrag (exclusief btw) van de aannemer of onderaannemer waarop ze een beroep doen, in te houden als blijkt dat die laatste sociale schulden heeft in het kader van het sociaal statuut van de zelfstandigen.
Opgelet! Er bestaat ook een inhoudingsplicht voor de RSZ en de FOD Financiën.
```

### rsvz-withholding p-9bddda8c5a96cc9e748a5eaf (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Wat is de inhoudingsplicht?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt voor alle opdrachtgevers, aannemers en onderaannemers die:
werken in onroerende staat (laten) uitvoeren zoals bedoeld in artikel 30bis, §1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) en;
waarvan de medecontractant sociale schulden heeft in het sociaal statuut van de zelfstandigen.
Opgelet! De inhoudingsplicht geldt niet voor particulieren die werken laten uitvoeren uitsluitend voor privédoeleinden.
```

### wellbeing-at-work-code-2017 p-e8b754d48c2aa852b8571177 (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-3. BIJLAGE I.6-3
Lijst van letsels bedoeld in artikel I.6-2, 2�, b)
(de letsels zijn gedefinieerd en gecodeerd overeenkomstig het Europees registratiesysteem voor oorzaken en omstandigheden van arbeidsongevallen in Europa en aangevuld met Belgische codes, aangeduid met * na de code - zie ook tabel E van de bijlage II.1-4)
- vleeswonden met verlies van weefsel die aanleiding geven tot een meerdaagse arbeidsongeschiktheid (code 013*);
- botbreuken (codes 020 tot 029);
- traumatische amputaties (verlies van ledematen - code 040);
- afzettingen (code 041*);
- schuddingen en inwendige letsels die in afwezigheid van behandeling levensbedreigend kunnen zijn (code 053*);
- schadelijke effecten van elektriciteit die aanleiding geven tot meerdaagse arbeidsongeschiktheid (code 054*);
- brandwonden die aanleiding geven tot meerdaagse arbeidsongeschiktheid of chemische of inwendige verbrandingen of bevriezingen (codes 060 tot 069);
- acute vergiftigingen (codes 071 en 079);
- verstikkingen en verdrinkingen (codes 081 tot 089);
- effecten van straling (niet thermische) die aanleiding geven tot meerdaagse arbeidsongeschiktheid (code 102).
```

### wellbeing-at-work-code-2017 p-590d811bb7f959bea4015f85 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-4. BIJLAGE I.6-4
[1 Lastenboek houdende methodiek tot invullen van het verslag bedoeld in artikel I.6-10, eerste lid]1
Voor het invullen van het [1 ...]1 verslag wordt rekening gehouden met de volgende elementen en verwijzingen :
Rubriek I
In deze rubriek worden de identificatiegegevens van de deskundige vermeld.
Punt (d) Dossiernummer TWW : hiermee wordt bedoeld het nummer waaronder de externe deskundige bij de algemene directie TWW geregistreerd is.
Rubriek II
Adres : straat, nummer, postcode en gemeente - of de exacte en ��nduidige plaatsbepaling bij middel van geografische co�rdinaten met vermelding van alle plan en/of kaartgegevens.
Rubriek III
De gegevens in deze rubriek zijn NIET bestemd voor de verzekeringsonderneming(en) of de instelling die instaat voor de betaling van (een deel van) het honorarium, bedoeld in artikel 94quater, 3�, c) van de wet.
In het verslag mogen de overige rubrieken geen gegevens bevatten die de identificatie van de slachtoffers mogelijk maken.
Punt c) : indien geen rijksregisternummer, dan een ander identificatienummer met vermelding van het type.
Rubriek IV
Deze gegevens worden ingevuld in de situaties bedoeld bij artikel 94ter, �� 1 en 2 van de wet.
Deze rubriek moet opgesplitst worden in evenveel delen als er werkgevers met slachtoffers zijn.
Punt j) : indien ervaring of statuut relevant zijn voor het ongeval en de te nemen preventiemaatregelen, dan moet de deskundige dit in zijn verslag vermelden.
Rubriek V
Deze gegevens zijn bedoeld voor de situatie bedoeld in artikel 94ter, � 2, van de wet en betreffen de andere betrokken personen dan de werkgever van het/de slachtoffer(s).
Punt (e) : bevat desgevallend gegevens betreffende de preventieadviseur(s) en de externe preventiedienst(en).
Rubriek VI
```

### wellbeing-at-work-code-2017 p-d4c4dcb1394b6e86249d2113 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
De gegevens in deze rubriek betreffen de identificatie van de arbeidsongevallenverzekeraar(s) aan wie het verslag moet meegedeeld worden conform artikel 94quater, 3�, c) van de wet en die conform artikel 94quinquies van de wet moeten instaan voor de betaling van het honorarium (of de deelhonoraria) van de deskundige.
Rubriek VII
In deze rubriek worden de gegevens vermeld met betrekking tot de ter plaatse afgelegde bezoeken (aantal, data, uur, aard van het bezoek : interview, onderzoek ter plaatse ...).
Rubriek VIII
In deze rubriek wordt vermeld met wie de deskundige in het kader van zijn onderzoek contact heeft opgenomen (met vermelding van naam, functie, ...).
Punt c) betreft inzonderheid de EDPB en de leidinggevende van het slachtoffer.
Rubriek IX
Deze rubriek bevat gedetailleerde gegevens betreffende het ongeval.
Gedetailleerde beschrijving van de plaats van het EAO, liefst met bijhorend fotomateriaal (��nduidig te nummeren en als bijlage toe te voegen). Hierbij hoort ook een overzichtsplan of schets van de ongevalplaats, waarvan de gedetailleerdheid moet toelaten de omstandigheden van het EAO juist in te schatten.
De deskundige onderzoekt de volledige werkpost van het slachtoffer van het EAO rekening houdend met de welzijnsreglementering.
Punt c) : de deskundige verifieert of er voorafgaand aan het ernstig arbeidsongeval zich soortgelijke - al dan niet ernstige - arbeidsongevallen en/of incidenten hebben voorgedaan. Zo ja, maakt hij in het verslag melding van deze gebeurtenissen en de gevolgen hiervan voor de onderneming waar het ongeval gebeurd is.
Punt d) : de deskundige maakt een betrouwbare schatting (en legt uit hoe hij het gedaan heeft) van de ernstgraad van het onderzocht ernstig arbeidsongeval, m.a.w. hij dient aan te geven hoeveel werknemers per jaar dergelijk ernstig arbeidsongeval zouden hebben, mochten er bij die werkgever 100.000 werknemers onder dezelfde welzijnsomstandigheden werken.
De deskundige formuleert duidelijke richtlijnen voor het voeren van een uitgebreid onderzoek in de ganse organisatie(s) van het/de slachtoffer(s); de deskundige somt afzonderlijk de oorzakelijke factoren op dewelke vermoedelijk elders in de betrokken organisatie(s) aanwezig zijn teneinde ze te doen opsporen door de IDPB's van die organisatie(s).
Rubriek X
Deze rubriek bevat de primaire, secundaire, tertiaire en eventueel verdere oorzaken van het ongeval.
a) Primaire oorzaken :
1. ontbrekend of niet correct gebruikt collectief beschermingsmiddel;
2. ontbrekend of niet correct gebruikt persoonlijk beschermingsmiddel;
3. ontbrekende of kortgesloten beveiliging van een machine;
4. andere.
```

### wellbeing-at-work-code-2017 p-5de9fe4d88a0d065c5d71d32 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
b) secundaire oorzaken :
1. niet uitgevoerde risico-evaluatie(s);
2. ontbrekende instructie(s);
3. gebrekkig toezicht op de naleving van de instructies of het niet of niet voldoende gevolg geven aan het advies van de IDPB, de EDPB of de EDTC;
4. niet correct functionerende IDPB.
c) tertiaire oorzaken :
1. ontwerp- of fabricagefout aan een van buitenaf betrokken arbeidsmiddel;
2. niet correct advies geformuleerd door een EDPB;
3. niet correct advies geformuleerd door een EDTC.
De deskundige dient zich bij de analyse louter aan de feiten te houden en mag zijn analyse niet gebruiken om schuldigen aan te wijzen.
Rubriek XI
De deskundige wendt de gepaste analysetechnieken aan, met dien verstande dat :
- het om een gestructureerde verwerkingsmethode van de verzamelde gegevens dient te gaan;
- hij motiveert waarom de gebruikte analysetechniek de gepaste is.
Rubriek XII
De deskundige dient bij het formuleren van zijn aanbevelingen deze op te splitsen in twee groepen : materi�le en organisatorische maatregelen.
Bij de formulering van de materi�le en organisatorische aanbevelingen dient de deskundige dit te doen in de volgorde van de hi�rarchie zoals vastgelegd in artikel I.2-7 en conform de algemene preventiebeginselen, zoals die zijn vastgesteld in de wet.
Voor wat de materi�le maatregelen betreft, dient de deskundige een kostenraming voor de werkgever(s) toe te voegen. Voor deze kostenraming volstaat een orde van grootte.
Rubriek XIII
De deskundige maakt in deze rubriek melding van alle bestemmelingen van zijn verslag.
```

### wellbeing-at-work-code-2017 p-0792e1ebd0bf8b133f3d053e (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Rubriek XIV
De deskundige eindigt zijn verslag met de clausule : "Wat dit arbeidsongevallenonderzoek betreft, verklaar ik het persoonlijk te hebben uitgevoerd, het geheim ervan niet te schenden en niet het voorwerp van enig belangenconflict uit te maken", gevolgd door een plaats- en tijdsbepaling en zijn handtekening.
De woorden "het geheim ervan niet te schenden" houden in dat het de deskundige verboden is het verslag of delen ervan mee te delen aan derden, andere dan deze bedoeld in artikel 94quater, 3�, van de wet.
Lijst van de gebruikte afkortingen :
CPB : comit� preventie en bescherming op het werk
EAO : ernstig arbeidsongeval
EDPB : externe dienst preventie en bescherming op het werk
EDTC : externe dienst voor technische controle op de werkplaats
GPP : globaal preventieplan
IDPB : interne dienst preventie en bescherming op het werk
JAP : jaarlijks actieplan
KBO : kruispuntenbank ondernemingen
Tf : telefoon
TWW : Toezicht Welzijn op het Werk.
----------
(1)<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-095414f025812e544cda3f0c (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-5.
<Opgeheven bij KB 2024-05-12/20, art. 132, 029; Inwerkingtreding : 20-06-2024>
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-government-decree-2014 p-35bf5c0cb421b99248dfff61 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente maakt de beslissing binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.5, eerste lid, als volgt bekend:
1° het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;
2° als het gaat om een beslissing van het agentschap wordt een afschrift van die uitdrukkelijke beslissing of een kennisgeving van de stilzwijgende beslissing gelijktijdig en schriftelijk aan de gemeente bezorgd, en wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1;
3° als het gaat om een beslissing van het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-government-decree-2014 p-25031aee02581756effd238e (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De nota, opgemaakt overeenkomstig artikel 5.4.16 van het Onroerenderfgoeddecreet van 12 juli 2013, bevat, naast de gegevens, vermeld in het voormelde artikel, de volgende bijkomende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° een gegeorefereerd plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de doelstellingen en de te beantwoorden onderzoeksvragen van het archeologisch vooronderzoek;
7° de uitvoeringswijze van het archeologisch vooronderzoek;
8° de naam van de andere personen dan de erkende archeoloog die bij het archeologisch vooronderzoek betrokken zijn;
9° de resultaten van het archeologisch vooronderzoek, overeenkomstig de bepalingen daarover in de code van goede praktijk;
10° de volgende gegevens van de zakelijkrechthouder en de gebruiker van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek:
a) de naam;
b) het adres of de maatschappelijke zetel;
11° de bewaarplaats van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek;
12° plannen, kaarten, tekeningen, foto's, lijsten, formulieren en ander illustratief materiaal, noodzakelijk voor een goed begrip van de archeologienota.
```

### flemish-heritage-government-decree-2014 p-49750c41df18e486690dea3e (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort.
Als een toelating vereist is voor de uitvoering van handelingen aan of in beschermde goederen die niet uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 of artikel 8.1.3 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort, is een motivering die voortbouwt op het goedgekeurde beheersplan verplicht.
```

### flemish-heritage-government-decree-2014 p-7286bd402b1b79438f205a89 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
...
```

### flemish-heritage-government-decree-2014 p-e60c57b5c54c6146e56e8d18 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Het beroepschrift wordt schriftelijk ingediend binnen een termijn van dertig dagen, die ingaat op de dag na de kennisgeving van de beslissing van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente over:
1° het weigeren van een toelating voor archeologisch vooronderzoek met ingreep in de bodem of het koppelen van voorwaarden daaraan;
2° het akte nemen van de archeologienota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
3° het akte nemen van de nota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
4° het weigeren van een toelating voor een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen of het koppelen van voorwaarden daaraan.
Het beroepschrift bestaat minstens uit een gemotiveerd verzoekschrift met vermelding van de datum en het referentienummer van de bestreden beslissing.
Het beroepschrift wordt gedagtekend en ondertekend door de indiener van het beroep of door zijn raadsman. Als de woonplaatskeuze wordt gedaan bij de raadsman van de indiener van het beroep, wordt dat ook in het beroepschrift aangegeven.
De indiener van het beroep kan bij het beroepschrift de bewijsstukken voegen die hij nodig acht. De bewijsstukken worden door de indiener van het beroep gebundeld en op een inventaris ingeschreven.
```

### flemish-heritage-government-decree-2014 p-0e5a990d3a474372ddb8b232 (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013.
Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-366c27092409ec55fde17112 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14.
```

### flemish-heritage-government-decree-2014 p-365b2b3df60c98bd525e365a (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermde orgels, beiaarden, klokken, klokkenspelen en uurwerken zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° gerestaureerde, bespeelbare orgels regelmatig te bespelen;
2° gerestaureerde, bespeelbare beiaarden regelmatig te bespelen;
3° gerestaureerde klokken en klokkenspelen regelmatig in werking te stellen volgens de regels van de kunst;
4° gerestaureerde uurwerken regelmatig in werking stellen volgens de regels van de kunst.
```

### flemish-heritage-government-decree-2014 p-35603d55157c07652413cd83 (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-bbfab584d3e0c34ec645c751 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De volgende handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde archeologische sites kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° de aanmerkelijke reliëfwijziging van de bodem;
2° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-1630428b25bdd5e30024f680 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
...
```

### flemish-heritage-government-decree-2014 p-fd3df827c718ed3bbcfbb248 (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood.
Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:
1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;
2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;
3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet.
Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:
1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;
2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;
3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet.
```

### flemish-heritage-government-decree-2014 p-80c3fbcd1070b220773e85f6 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Toezichthouders sturen een afschrift van hun processen-verbaal en verslagen van vaststelling naar het agentschap en de gemeente op het grondgebied waarvan de vaststellingen betrekking hebben.
Toezichthouders sturen een afschrift van de waarschuwing, vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, naar het agentschap en de bevoegde herstelinstanties.
```

### klip-gigabit-decree-2026 p-e2c4c38664bfc0d70bee3723 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
In artikel 20 van hetzelfde decreet, gewijzigd bij de decreten van 17 januari 2014 en 10 november 2017, wordt het tweede lid opgeheven.
```

### klip-gigabit-decree-2026 p-cb4820bfce490430577c17b2 (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
In artikel 6.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, gewijzigd bij de decreten van 25 april 2014, 10 november 2017 en 10 juni 2022, wordt paragraaf 4 opgeheven.
```

### klip-gigabit-decree-2026 p-2ae59d89dfe9c12d33e81543 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
In artikel 2 van het GIPOD-decreet van 4 april 2014, gewijzigd bij het decreet van 10 november 2017, wordt het tweede lid opgeheven.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3cf81165dfd58070517cc72a (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Artikel 92. ( 01/01/2023 - ... )
Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-materials-decree-2011 p-f54fceb7d24861307d2d9d17 (context by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
De producenten van bedrijfsafvalstoffen houden een chronologisch afvalstoffenregister bij waarin onder meer de aard, oorsprong, samenstelling, hoeveelheid, bestemming en wijze van nuttige toepassing of verwijdering van de afvalstoffen worden vermeld. De Vlaamse Regering stelt de nadere regels vast voor de inhoud en de structuur van het afvalstoffenregister.
De producenten van bedrijfsafvalstoffen melden sommige gegevens uit het afvalstoffenregister aan de OVAM. De Vlaamse Regering bepaalt welke gegevens op welke wijze gemeld worden. Ze kan de melding laten doen via het integraal milieujaarverslag, vermeld in artikel 3.5.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
De Vlaamse Regering kan bepaalde categorieën van producenten ontslaan van de verplichtingen, vermeld in het eerste en het tweede lid, wegens de geringe hoeveelheden en de geringe schadelijkheidsgraad van de door hen voortgebrachte afvalstoffen.
```

### flemish-materials-decree-2011 p-78d76ba647a522155085c801 (cited by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
Producenten van bedrijfsafvalstoffen moeten op hun kosten de afvalstoffen een nuttige toepassing geven of verwijderen, tenzij het anders bepaald is door de Vlaamse Regering overeenkomstig artikel 10.
```

### flemish-materials-decree-2011 p-5c65aaadc59b61c5ba114016 (context by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
De gemeenten en verenigingen van gemeenten kunnen met de OVAM overeenkomsten sluiten om de organisatie van de selectieve ophaling of inzameling van huishoudelijke afvalstoffen te bevorderen of te begeleiden.
De provincies kunnen, binnen het kader van het Vlaamse afvalstoffenbeleid, ondersteunende initiatieven en acties aanbieden die gericht zijn op concrete realisaties op het terrein.
```

### flemish-materials-decree-2011 p-5c2da223b17177e19e138b40 (context by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
§ 8. Vanaf 1 januari 2019 worden de bedragen, vermeld in paragraaf 1, 16°, 16° /1, 17° en 17° /1, en geïndexeerd overeenkomstig de bepalingen van paragraaf 5, met 4 euro per ton verminderd, meer bepaald in de gevallen dat de betreffende afvalstoffen per trein worden aangevoerd. Vanaf 1 januari 2023 wordt in dezelfde gevallen de heffing met 12 euro per ton verminderd. Het bedrag van 12 euro per ton word aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2022, basis 1996. Het bedrag wordt jaarlijks automatisch geïndexeerd op 1 januari van elk jaar.
```

### flemish-materials-decree-2011 p-ad1f9981b8ee2565b67030a9 (cited by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
§ 1. In dit decreet wordt verstaan onder :
1° afvalstof : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen. Worden niet als afvalstoffen beschouwd :
a) gasvormige effluenten die in de atmosfeer worden uitgestoten, en koolstofdioxide dat wordt afgevangen en getransporteerd met het oog op geologische opslag, en dat geologisch is opgeslagen overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond, dan wel op grond van artikel 37, tweede lid, van het decreet van 8 mei 2009 betreffende de diepe ondergrond buiten het toepassingsgebied van dit laatstgenoemde decreet valt;
b) dierlijke mest als vermeld in het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen;
c) afvalwater dat voldoet aan de geldende lozingsvoorwaarden zoals opgenomen in, hetzij de omgevingsvergunning van de producent van het afvalwater, hetzij in de van toepassing zijnde algemene of sectorale voorwaarden inzake lozing van dat afvalwater in oppervlaktewater, zoals vermeld in het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, en dat nuttig wordt gebruikt in een productieproces;
d) huishoudelijk en bedrijfsafvalwater dat overeenkomstig de bepalingen van het decreet van 24 januari 1984 inzake het grondwaterbeheer en van het decreet van 25 april 2014 betreffende de omgevingsvergunning indirect wordt geloosd in het grondwater;
e) onuitgegraven bodem, met inbegrip van duurzaam met de bodem verbonden gebouwen;
f) radioactieve afvalstoffen, voor zover ze niet als vrijgegeven afvalstoffen worden beschouwd als vermeld in het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
g) stoffen die bestemd zijn voor gebruik als voedermiddelen als vermeld in artikel 3, lid 2, g), van verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad van 13 juli 2009 betreffende het in de handel brengen en het gebruik van diervoeders, tot wijziging van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad en tot intrekking van Richtlijn 79/373/EEG van de Raad, Richtlijn 80/511/EEG van de Commissie, Richtlijnen 82/471/EEG, 83/228/EEG, 93/74/EEG, 93/113/EG en 96/25/EG van de Raad en Beschikking 2004/217/EG van de Commissie, en die geen dierlijke bijproducten bevatten of daaruit bestaan;
h) het gebruik van teruggewonnen water waarvoor een toelating voor gebruik werd afgeleverd of waarvoor een melding met aktename gebeurde overeenkomstig het besluit van de Vlaamse regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water;
i) ongezuiverd afvalwater, uitgezonderd afvalwater van afvalverwerkende activiteiten, dat met het oog op de zuivering en lozing ervan, vervoerd wordt tussen twee bedrijven die behoren tot dezelfde vennootschapsgroep;
j) het al dan niet verontreinigde water dat wordt geloosd in een oppervlaktewater of in de openbare waterzuiveringsstructuur. In deze context wordt de in-situbehandeling, met inbegrip van de ontwatering van het ter plaatse geproduceerde slib, die bedoeld is om dat water in overeenstemming te brengen met de milieuvoorwaarden die gelden voor de lozing, niet als een afvalstoffenverwerking aanzien;
k) bemalingswater zoals gedefinieerd in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne dat terug in de ondergrond gebracht of nuttig gebruikt wordt overeenkomstig de bepalingen van titel II van VLAREM;
2° afvalstoffenhandelaar : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
3° afvalstoffenmakelaar : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
5° afvalstoffenverwerking : nuttige toepassing of verwijdering, met inbegrip van voorbereidende handelingen die aan nuttige toepassing of verwijdering voorafgaan;
5° /1 asbesthoudende materialen:
a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;
b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;
```

### flemish-materials-decree-2011 p-38fbca2c18b9de426f196c14 (cited by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;
6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen, met inbegrip van het houden van toezicht op die handelingen en het uitvoeren van de nazorg voor de stortplaatsen na sluiting, en met inbegrip van activiteiten van afvalstoffenhandelaars of -makelaars;
8° beste beschikbare technieken: beste beschikbare technieken als vermeld bij of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning;
9° bijzondere afvalstoffen : huishoudelijke, gevaarlijke, bedrijfsafvalstoffen of andere afvalstoffen die wegens hun aard, samenstelling, herkomst of verwerking een bijzondere regeling behoeven. De Vlaamse Regering kan bepalen welke afvalstoffen als bijzondere afvalstoffen worden beschouwd;
9° /1 bioafval: biologisch afbreekbaar tuin-en plantsoenafval, levensmiddelen-en keukenafval van huishoudens, kantoren, restaurants en andere voedingsdiensten, groothandels, kantines, cateringfaciliteiten en winkels, en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
10° de OVAM : de Openbare Vlaamse Afvalstoffenmaatschappij, vermeld in artikel 10.3.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11° gemengd stedelijk afval : huishoudelijk afval, alsmede bedrijfs-, industrieel en institutioneel afval dat qua aard en samenstelling te vergelijken is met huishoudelijk afval, behoudens de in bijlage van beschikking 2000/532/EG onder 20 01 genoemde fracties die afzonderlijk aan de bron worden ingezameld, en de onder 20 02 van die bijlage genoemde andere afvalstoffen;
12° gescheiden inzameling : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;
14° grondstofverklaring : een verklaring afgeleverd door de Vlaamse overheid waarin wordt gesteld dat een bepaald materiaal niet of niet meer als een afvalstof moet worden beschouwd, eventueel gekoppeld aan een aantal randvoorwaarden;
15° hergebruik : elke handeling waarbij voorwerpen of componenten van voorwerpen die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;
17° huishoudelijke afvalstoffen : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding en afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
18° inzameling : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om deze daarna te vervoeren naar een afvalverwerkingsinstallatie;
19° levenscyclusdenken : een benadering waarbij wordt gekeken naar de effecten die optreden tijdens de hele levenscyclus van een materiaal;
19° /1 levensmiddelenafval: alle levensmiddelen als vermeld in artikel 2 van verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden, die afvalstoffen zijn geworden;
20° lokale besturen : provincies, provinciebedrijven, gemeenten, gemeentebedrijven en intergemeentelijke samenwerkingsverbanden;
21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;
22° materiaalkringloop : het geheel van opeenvolgende handelingen in een levenscyclus of stofstroom, gaande van de ontginning of winning en teelt, over de verwerking, de productie, de distributie, de opslag of overslag, het transport, het gebruik en hergebruik, de afdanking, de verwijdering en het eventueel opnieuw inzetten waarbij een of meer materialen, bedoeld of onbedoeld, worden doorgegeven van de ene fase in de levenscyclus naar een andere;
```

### flemish-materials-decree-2011 p-32df2c1b2328b7b230b4999b (context by lk-05cd329e-7be4-4b26-9270-fd7fa188f5c8)

```text
22° /1 niet-gevaarlijke afvalstof: een afvalstof die geen gevaarlijke afvalstof is;
23° nuttige toepassing : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
24° preventie : maatregelen die worden genomen voordat een stof of voorwerp afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van voorwerpen of de verlenging van de levensduur van voorwerpen;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid;
c) het gehalte aan schadelijke stoffen in materialen;
25° recyclage : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dat omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
25° /1 regeling voor uitgebreide producentenverantwoordelijkheid: een reeks maatregelen die de Vlaamse Regering conform artikel 21 vaststelt om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase in de levenscyclus van een product;
25° /2 stedelijk afval: gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakkingen, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, grofvuil, met inbegrip van matrassen en meubels, en gemengd afval en gescheiden ingezameld afval uit andere bronnen dan de voormelde bronnen als de aard en samenstelling van dat afval vergelijkbaar zijn met de aard en samenstelling van afval van huishoudens. Stedelijk afval omvat geen afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval;
26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
27° voorbereiding voor hergebruik : elke nuttige toepassing die bestaat uit het controleren, schoonmaken of repareren, waarbij voorwerpen of componenten van voorwerpen die afvalstoffen zijn geworden, worden klaargemaakt zodat ze kunnen worden hergebruikt zonder dat verdere voorbehandeling nodig is.
De definitie, vermeld in het eerste lid, 25° /2, doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer aan publieke of private actoren.
```

### flemish-permit-decree-2014 p-5cc40fe1501d0f3f76e969af (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 5. ...
```

### flemish-permit-decree-2014 p-45b4f911689dbc9966624b79 (cited by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 1. Voor de lasten in natura, vermeld in artikel 75, § 3, 1° tot en met 3°, verleent de houder van de vergunning die daarop betrekking heeft, een financiële waarborg vóór er met de werken gestart wordt. Deze verplichting geldt niet voor omgevingsvergunningen voor het verkavelen van gronden, vermeld in artikel 5, 1°, b).
De waarborg dekt de volledige geraamde kostprijs van de lasten, vermeld in het eerste lid, behalve als kan worden vastgesteld dat de financiële toestand van de begunstigde van de vergunning dat niet toelaat. De bevoegde overheid kan die dekking verminderen tot een niveau dat aanvaardbaar is voor de financiële toestand van de begunstigde van de vergunning, maar de waarborg mag niet kleiner zijn dan de helft van de geraamde kosten van de lasten.
De waarborg kan worden geleverd met een borgstelling via een overschrijving op de Deposito- en Consignatiekas of door een financiële instelling borg te laten staan voor het bedrag van het project.
De waarborg kan worden vrijgemaakt naarmate de als lasten opgelegde handelingen en werken worden uitgevoerd, in verhouding tot de investeringen die in het kader van de lasten al zijn verricht, tegen maximaal 60% van de totale waarde, waarbij het saldo pas wordt vrijgemaakt als de bevoegde overheid of haar gemachtigde die handelingen en werken voorlopig opgeleverd heeft.
```

### flemish-permit-decree-2014 p-65c7232e9460c88cb012e0cc (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 2. Als de uitvoering van diverse lasten financieel wordt gewaarborgd, hanteert de bevoegde overheid één waarborg voor de totaliteit van de lasten in kwestie, waarbij aangegeven wordt welk waarborggedeelte betrekking heeft op elke last afzonderlijk.
```

### flemish-permit-decree-2014 p-353f4bf25bd0467f8fafcd48 (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 3. ...
```

### flemish-permit-decree-2014 p-bc34a601f20217a7a3181332 (cited by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 4. De waarborg is in de volgende gevallen opeisbaar of van rechtswege door de bevoegde overheid verworven ten belope van de waarde van de lasten die nog niet uitgevoerd zijn:
1° bij niet-naleving van de uitvoeringstermijnen voor de lasten, vermeld in de definitief uitvoerbare vergunning, waartegen geen beroep meer mogelijk is bij de Raad voor Vergunningsbetwistingen;
2° als de vergunning waarvoor lasten werden opgelegd, vervalt na gedeeltelijk te zijn uitgevoerd.
```

### flemish-permit-decree-2014 p-efea9edaa553b4aeee1ad8b9 (cited by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 5. De waarborg kan zonder uitvoering van de lasten alleen worden vrijgemaakt als de vergunning waarvoor de lasten werden opgelegd, vervallen is en het project niet of zelfs niet gedeeltelijk werd uitgevoerd.
```

### flemish-permit-decree-2014 p-260c36db8dde7ea98da82e37 (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 6. Als een last als vermeld in artikel 75 niet is uitgevoerd binnen de daartoe gestelde termijn, kan de bevoegde overheid aan de schuldenaar van de last een beslissing tot toepassing van bestuursdwang betekenen, per beveiligde zending. De beslissing vermeldt dat de toepassing van bestuursdwang op kosten van de schuldenaar plaatsvindt. In de beslissing wordt een termijn gesteld waarbinnen de schuldenaar de tenuitvoerlegging kan voorkomen door de last alsnog uit te voeren. Als niet tot tijdige uitvoering wordt overgegaan, kan de bevoegde overheid ambtshalve in de uitvoering van de lasten voorzien. De schuldenaar is verplicht alle uitvoeringskosten te vergoeden, op voorlegging van een staat, opgesteld door de bevoegde overheid.
```

### flemish-permit-decree-2014 p-d76319c98927bbee9ebd08b4 (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 2. Die lasten vinden hun oorsprong in het voordeel dat de begunstigde van de omgevingsvergunning uit die vergunning haalt en in de bijkomende taken die de overheid door de uitvoering van de vergunning op zich neemt.
De lasten zijn redelijk in verhouding tot het vergunde project. Ze kunnen worden verwezenlijkt door toedoen van de aanvrager.
De bevoegde overheid kan een gefaseerde uitvoering van de lasten voorschrijven.
```

### flemish-permit-decree-2014 p-490658e7c258269326a52f8c (cited by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 3. De lasten, vermeld in paragraaf 1, kunnen betrekking hebben op:
1° de verwezenlijking of de renovatie van groene ruimten, ruimten voor openbaar nut, openbare gebouwen, infrastructuur om de mobiliteit, nutsvoorzieningen of woningen op kosten van de vergunninghouder te verbeteren. Vóór er lasten voor nutsvoorzieningen worden opgelegd, vraagt de bevoegde overheid, de ambtenaar die ze gemachtigd heeft of in voorkomend geval de gemeentelijke omgevingsambtenaar advies aan de nutsmaatschappijen die actief zijn in de gemeente waarin het voorwerp van de vergunning ligt. Daarbij wordt gestreefd naar het gelijktijdig aanleggen van nutsvoorzieningen, waardoor de hinder ten gevolge van die aanleg zo veel mogelijk wordt beperkt;
2° de bewerkstelliging van een vermenging van kavels die tegemoetkomen aan de behoeften van diverse maatschappelijke groepen op grond van de grootte van de kavels, respectievelijk de typologie, de kwaliteit, de vloeroppervlakte, het volume of de lokalenindeling van de woningen die erop opgericht worden, of van de op te stellen vaste of verplaatsbare constructies die voor bewoning kunnen worden gebruikt;
3° de gratis, vrij en onbelaste grondafstand bij eigendomsoverdracht van de in de vergunningsaanvraag vermelde openbare wegen, groene of verharde ruimten, openbare gebouwen, nutsvoorzieningen, of de gronden waarop die worden of zullen worden aangelegd;
4° de storting van een geldwaarde, bestemd voor het ruimtelijk beleid, op voorwaarde dat dit geregeld wordt in een stedenbouwkundige verordening als vermeld in artikel 2.3.1 en 2.3.2 van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-permit-decree-2014 p-64913ff77d847c8af5c24eb5 (context by lk-677c1046-23cf-4c04-a947-a2af4639bcd8)

```text
§ 4. De lasten in natura, vermeld in paragraaf 3, 1° tot en met 3°, bevinden zich in of in de nabijheid van projecten die de lasten doen ontstaan. Ze worden in de vergunning bepaald op basis van de aard en de te verwachten gevolgen van het project.
De inkomsten van de financiële lasten, vermeld in paragraaf 3, 4°, worden door de bevoegde overheid aangewend voor het ruimtelijk beleid. De bevoegde overheid bewerkstelligt bij de opmaak van haar begrotingen dat ten minste een equivalent van de in het vorige begrotingsjaar doorgestorte inkomsten bestemd wordt binnen het ruimtelijke beleid, zoals in het bijzonder het voldoen van planschadevergoedingen en de aanwending van het instrument planologische ruil. Onder planologische ruil wordt verstaan: de omwisseling van gebiedsbestemmingen vanuit een samenhangende visie op de duurzame ruimtelijke ordening van het volledige plangebied.
De bevoegde overheid kan beslissen om de bedragen van de lasten van meerdere vergunningen aan te wenden om gelijke handelingen en werken te verwezenlijken, als geen enkele bijdrage afzonderlijk zou volstaan om de verwezenlijking ervan volledig te financieren.
```


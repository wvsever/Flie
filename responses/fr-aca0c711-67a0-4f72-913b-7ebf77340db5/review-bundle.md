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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-a4fcd50b-2407-458d-b015-1f6d79b44654

- inputSha256: `07d67d312832385ace16e619773b1aadceb45a635bb0c7dc7e021c40bf5a0522`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1971-02-09/p-8e206164221ad5974cb5c594 (context), joint-committees-royal-decree-1971-02-09/p-1efa65323f79994d3c7b4805 (cited), joint-committees-royal-decree-1971-02-09/p-2fa0354bc9dbc31022e7df61 (context), joint-committees-royal-decree-1971-02-09/p-29618799dc83ee81b364ccd3 (context), joint-committees-royal-decree-1971-02-09/p-10435762d4155c792932ce97 (cited), joint-committees-royal-decree-1971-02-09/p-e8ae0cc866ad5ae87b0a1f9c (context), joint-committees-royal-decree-1971-02-09/p-22cbb9da7165a6ebeec5af82 (context), joint-committees-royal-decree-1971-02-09/p-5feda3ab75ad2fc7d05b295a (cited), joint-committees-royal-decree-1971-02-09/p-a54b64c1db6b19002c7c7766 (context), joint-committees-royal-decree-1971-02-09/p-a995f59d0293ebe199f26c5b (cited), joint-committees-royal-decree-1971-02-09/p-0c3989b4673993f901ad34be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4fcd50b-2407-458d-b015-1f6d79b44654","kind":"definition","title":"Royal decree of 9 February 1971: committees grouped by manual workers, intellectual workers and workers in general","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-1efa65323f79994d3c7b4805","quote":"Inwerkingtreding : 29 maart 1971"},{"id":"e2","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-10435762d4155c792932ce97","quote":"Voor de werknemers die hoofdzakelijk handenarbeid verrichten en hun werkgevers of, voor zover dit uitdrukkelijk bepaald wordt, voor de werknemers in het algemeen en hun werkgevers:]10"},{"id":"e3","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-5feda3ab75ad2fc7d05b295a","quote":"2. Voor de werknemers die hoofdzakelijk intellectuele arbeid verrichten en hun werkgevers :"},{"id":"e4","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-5feda3ab75ad2fc7d05b295a","quote":"3. Voor de werknemers in het algemeen en hun werkgevers :"},{"id":"e5","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-a995f59d0293ebe199f26c5b","quote":"<KB 2022-11-22/03, art. 1, 034; Inwerkingtreding : 01-01-2023>"}],"actor":{"text":"Art. 1 of the royal decree of 9 February 1971.","evidenceIds":["e2"]},"action":{"text":"Sets up joint committees in three groups: § 1 for employees who mainly do manual work (or, where expressly stated, employees in general), § 2 for employees who mainly do intellectual work, § 3 for employees in general.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"Decree in force 29 March 1971.","evidenceIds":["e1"]}],"limitations":["Research package rq-1e3be8de69376c7e4f07a5c94167581d; reading of the royal decree of 9 February 1971 setting up certain joint committees (Gazette 19 March 1971, numac 1971020903), Justel consolidated text updated to 29 June 2023.","Archived metadata: entry into force 29 March 1971; 34 archived versions. Later changes not verified; current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Most committees in this decree (iron and steel, ceramics, paper, tobacco, agriculture, banks, insurance, film, aviation, diamonds) are outside construction and were read only for structure and borders.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2072409-c6fe-4a83-93d1-021af40a2c79

- inputSha256: `314d6929a3cc9d2e40267abd1dae8c4a83b56d8c0427e1ce72ce1da4afceb157`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1971-02-09/p-e8ae0cc866ad5ae87b0a1f9c (context), joint-committees-royal-decree-1971-02-09/p-22cbb9da7165a6ebeec5af82 (cited), joint-committees-royal-decree-1971-02-09/p-5feda3ab75ad2fc7d05b295a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2072409-c6fe-4a83-93d1-021af40a2c79","kind":"exception","title":"Cleaning committee excludes activities under the construction committee and container collection other than door-to-door","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"De ophaling van andere dan hierboven bedoelde containers behoort niet tot de bevoegdheid van het Paritair Comit"},{"id":"e2","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"van het Paritair Comit"},{"id":"e3","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"voor het bouwbedrijf, van het Paritair Comit"},{"id":"e4","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"Onder huis-aan-huis ophaling wordt verstaan, een activiteit van ophaling die uitgevoerd wordt met een bepaalde frequentie, volgens een kalender die is vastgesteld door de Staat, een parastataal, een provincie, een intercommunale, een stad of een gemeente en dus niet op verzoek van de particulieren of ondernemingen."},{"id":"e5","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"<KB 2007-05-07/43, art. 1, 022; Inwerkingtreding : 10-06-2007>"}],"actor":{"text":"Joint Committee for cleaning.","evidenceIds":["e1"]},"action":{"text":"Is not competent for activities within the competence of the committees for textile care, metal, machine and electrical construction, garages, chemical industry, construction, transport, recovered raw materials and the socio-cultural sector; nor for collecting containers other than door-to-door collection.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Door-to-door collection means collection at a set frequency on a calendar fixed by a public authority, not at the request of private persons or undertakings.","evidenceIds":["e4"]}],"limitations":["Research package rq-1e3be8de69376c7e4f07a5c94167581d; reading of the royal decree of 9 February 1971 setting up certain joint committees (Gazette 19 March 1971, numac 1971020903), Justel consolidated text updated to 29 June 2023.","Archived metadata: entry into force 29 March 1971; 34 archived versions. Later changes not verified; current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The quotes are split around U+FFFD characters in 'Comité'; the full sentence is block 73 of the original. Container collection for construction sites at a customer's request is therefore outside this committee per the wording; which committee covers it is not stated here.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-06-10","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d867e537-11e1-4dff-b4f9-effeb267a46c

- inputSha256: `82cccf2d87885127ed7d99c46ee5c707758b475f999d27455cfdfc44944271fe`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1971-02-09/p-29618799dc83ee81b364ccd3 (context), joint-committees-royal-decree-1971-02-09/p-10435762d4155c792932ce97 (cited), joint-committees-royal-decree-1971-02-09/p-e8ae0cc866ad5ae87b0a1f9c (context), joint-committees-royal-decree-1971-02-09/p-5feda3ab75ad2fc7d05b295a (context), joint-committees-royal-decree-1971-02-09/p-a54b64c1db6b19002c7c7766 (cited), joint-committees-royal-decree-1971-02-09/p-a995f59d0293ebe199f26c5b (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committees-royal-decree-1971-02-09/p-0c3989b4673993f901ad34be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d867e537-11e1-4dff-b4f9-effeb267a46c","kind":"reference","title":"1971 decree borders with construction: quarry stone-cutting and seagoing dredging staff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-10435762d4155c792932ce97","quote":"het steenkapperswerk verricht hetzij op de werven die in de onmiddellijke aanhorigheid van de ontginningen gelegen zijn, hetzij op de werven die er aan grenzen, hetzij in de ondernemingen die slechts steen bewerken en in een bepaalde straal van de plaats of plaatsen van ontginning gelegen zijn"},{"id":"e2","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-a54b64c1db6b19002c7c7766","quote":"b) het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]4"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comit"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren."},{"id":"e5","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-a995f59d0293ebe199f26c5b","quote":"<KB 2014-08-04/08, art. 1, 029; Inwerkingtreding : 01-07-2014>"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"}],"actor":{"text":"Joint committees for quarrying and for the merchant navy (royal decree of 9 February 1971).","evidenceIds":["e1","e2"]},"action":{"text":"The quarry committee covers stone-cutting on sites next to or adjoining the extraction, or in undertakings that only work stone within a certain radius of the extraction; the merchant navy committee covers seagoing staff of undertakings doing dredging at sea. Both are the counterparts of exclusions in the construction committee's scope.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Research package rq-1e3be8de69376c7e4f07a5c94167581d; reading of the royal decree of 9 February 1971 setting up certain joint committees (Gazette 19 March 1971, numac 1971020903), Justel consolidated text updated to 29 June 2023.","Archived metadata: entry into force 29 March 1971; 34 archived versions. Later changes not verified; current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The 'certain radius' is not quantified in the text.","Also cites joint-committee-pc124-royal-decree-1975 (research package rq-73709c455b6a78baffa20f52bb4e9ea3).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-972c3047-b518-4d5f-8afe-192a94863fa6

- inputSha256: `41f429a0e9bf23664bd235ed3812c92ad0a805b2163ff98ac542605417240889`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-committees-royal-decree-1978-07-05/p-cd252bf94ee90b30bcd5f586 (cited), joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (cited), joint-committees-royal-decree-1978-07-05/p-7261c85e9c68e6560900f98c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-972c3047-b518-4d5f-8afe-192a94863fa6","kind":"exception","title":"Lifting work and hire of lifting services: metal committee, except undertakings under the construction committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comit"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comit"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"<KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>"}],"actor":{"text":"Undertakings whose main activity is hiring out services or equipment for lifting work, or carrying out lifting work.","evidenceIds":["e2","e4"]},"action":{"text":"Fall under the metal committee (manual workers, added in force 30 December 1991) and the white-collar metal committee (added in force 31 January 1992).","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Except undertakings under the construction committee (manual) or whose manual workers fall under it (white-collar).","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The quotes break at U+FFFD in 'Comité voor het bouwbedrijf'; the full wording is in blocks 77 and 162 of the original.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1992-01-31","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5d4005b8-410b-4fc2-af63-613b833769fa

- inputSha256: `6725a883488b38b095da11bf6b13ed3eaef6fa5278e28bd060b7ec9336e46784`
- dependencyDigests: `{}`
- passages: judicial-code-part-5-seizure-1967/p-5c2fb5b5be282664ca75eeae (context), judicial-code-part-5-seizure-1967/p-a91bc3fc6b273bd6d843e301 (cited), judicial-code-part-5-seizure-1967/p-fa421cbd0164e47cb298d7c8 (cited), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), protected-income-code-royal-decree-2006-07-04/p-f79da04446e805b5521cbadf (context), protected-income-code-royal-decree-2006-07-04/p-7d031fe6973dd84dd1c9c912 (cited), protected-income-code-royal-decree-2006-07-04/p-92a6634f1aa4fb02c991b4e3 (context), protected-income-code-royal-decree-2006-07-04/p-d807ba2d8cb6bcddd5d22181 (cited), protected-income-code-royal-decree-2006-07-04/p-11a36fafd1f77dd5ebcd1f1b (cited), protected-income-code-royal-decree-2006-07-04/p-d0913673003060d6c5d68ba5 (context), protected-income-code-royal-decree-2006-07-04/p-1ea3632910de7047a6b9c9be (context), protected-income-code-royal-decree-2006-07-04/p-f4f9245b1260408373440ad2 (cited), protected-income-code-royal-decree-2006-07-04/p-cc091d9cf916bf43a1c0d66e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d4005b8-410b-4fc2-af63-613b833769fa","kind":"obligation","title":"An employer paying wages or other protected income into a current account gives its bank the special protected-income code, so the account statement shows it; omitting the code is a level-1 offence with a fine of at most EUR 40,000 (Judicial Code art. 1411bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410,"},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt."},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening."},{"id":"e4","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening."},{"id":"e5","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financi"},{"id":"e6","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt"},{"id":"e7","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met"},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410,"},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening"},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht"},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>"},{"id":"e12","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fa421cbd0164e47cb298d7c8","quote":"gelden de beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien gedurende een periode van dertig dagen vanaf de inschrijving van deze bedragen op de creditzijde van de zichtrekening."},{"id":"e13","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"vermeldt de opdrachtgever de volgende codes in de overschrijvingsopdracht wanneer een bedrag bedoeld in de artikelen 1409, 1409bis en 1410 van hetzelfde Wetboek gecrediteerd wordt op een zichtrekening bij een kredietinstelling door middel van een overschrijving"},{"id":"e14","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"de drie tekens /A/ voor de bedragen beoogd in de artikelen 1409,"},{"id":"e15","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"de drie tekens /B/ voor de bedragen beoogd in de artikelen 1409,"},{"id":"e16","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"de drie tekens /C/ voor de bedragen beoogd in artikel 1410,"},{"id":"e17","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"De letters A, B, C moeten steeds een hoofdletter zijn."},{"id":"e18","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"De opdrachtgever vermeldt de code, gevolgd door een spatie, in de eerste vakjes van de ruimte voor vrije mededelingen, voor enige andere mededeling."},{"id":"e19","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-d807ba2d8cb6bcddd5d22181","quote":"krijgen de bedragen, die de werkgever van de schuldenaar door middel van een overschrijving of in contanten betaalt op een zichtrekening van de schuldenaar, de code /A/."},{"id":"e20","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-11a36fafd1f77dd5ebcd1f1b","quote":"Op 1 januari 2007 treden in werking :"},{"id":"e21","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>"},{"id":"e22","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fa421cbd0164e47cb298d7c8","quote":"<Ingevoegd bij W 2005-12-27/31, art. 5; Inwerkingtreding : 01-01-2007>"},{"id":"e23","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-f4f9245b1260408373440ad2","quote":"Inwerkingtreding : 1 januari 2007"}],"actor":{"text":"The payer (opdrachtgever) of wages or other amounts protected by Judicial Code arts. 1409 and 1410 paid into a current account, typically the employer paying wages.","evidenceIds":["e1"]},"action":{"text":"Gives the special code, set by royal decree, to its own financial institution, which passes it on to the credit institution holding the account, so that the code appears with the credit on the account statement.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The protection of arts. 1409 and 1410 continues when the amounts are credited to a current account, for thirty days from the credit; amounts an employer pays into the debtor’s account are presumed, until the contrary is proven, to be partly protected.","evidenceIds":["e9","e12","e10"]},{"text":"The royal decree of 4 July 2006 sets the code: in the transfer order the payer puts the three characters /A/ (amounts of arts. 1409 § 1 and 1409bis), /B/ (arts. 1409 § 1bis and 1410 § 1) or /C/ (art. 1410 § 2), with a capital letter and followed by a space, at the very start of the free-communication field, before any other text; amounts an employer pays into the debtor’s current account get code /A/.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19"]}],"exceptions":[{"text":"The penalty for omitting the code does not apply to payers of amounts under art. 1409bis and art. 1410 § 1, 1° (court-awarded maintenance).","evidenceIds":["e8"]}],"timing":[{"text":"The current penalty wording (level 1, fine of at most EUR 40,000) was inserted by the Act of 30 March 2026, in force 1 September 2026.","evidenceIds":["e11"]},{"text":"The royal decree of 4 July 2006 and arts. 4 to 8 of the Act of 27 December 2005 (which inserted art. 1411bis) entered into force on 1 January 2007.","evidenceIds":["e20"]}],"quantities":[{"text":"Omitting to assign the code or to pass it to the financial institution, and fraudulently assigning it to other amounts, are each punished with a level-1 penalty, the fine being at most EUR 40,000.","evidenceIds":["e5","e6","e7"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: Judicial Code Part V (judicial-code-part-5-seizure-1967), Justel consolidated Dutch text; the latest amendment seen in the passages read takes effect on 1 September 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","The extracted Justel text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-phrase. Read the original before relying on the wording.","Second reading of 9 December 2026: the royal decree of 4 July 2006 that defines the code is archived (protected-income-code-royal-decree-2006-07-04, Justel text, which lists one amending decree of 13 December 2006 for art. 5) and its arts. 1, 3 and 4 were read and added; the paragraph signs after \"1409\" and \"1410\" in the quoted code lines are replacement characters in the extract. Art. 2 (cash payments) and later amendments were not analysed. What a level-1 penalty means under the Criminal Code was not read.","For Flie: Flie makes no payments and its payroll file goes to a payroll provider; if Flie ever produced wage payment files, the protected-income code (/A/ for wages under the royal decree of 4 July 2006) would be needed at the start of the free communication. Flie must not claim that a payment file meets this article. This is an interpretation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e21","e22","e23"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1411bis, Art. 1411ter, Art. 1, Art. 3, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-03457308-3e95-4256-86b9-7162b3060927

- inputSha256: `1a0d16611a86ede231b1f870637dc20e53b168b0ae90abb5de99e94c041998fd`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (cited), labour-act-1971/p-c3741880a08baa1469c4a2ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03457308-3e95-4256-86b9-7162b3060927","kind":"exception","title":"Labour Act art. 20bis/1: four-day full-time week with up to 9.5 hours a day on the worker's written request and a written agreement (max 6 months, renewable)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Na akkoord van de werkgever bepaalt een overeenkomst tussen werkgever en werknemer de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Deze overeenkomst wordt schriftelijk gesloten, ten laatste op het ogenblik waarop de werknemer begint te werken in de arbeidsregeling die op grond van dit artikel wordt ingevoerd."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>"}],"actor":{"text":"Full-time employee who asks to work the normal full-time hours over four days a week, and the employer who accepts.","evidenceIds":["e1","e2"]},"action":{"text":"Where the work rules allow it, the daily limit may be raised to 9.5 hours, applied only after the worker's prior written request and a written agreement fixing start and end of the working day, rest breaks and regular days off, and the period's start and end dates.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Written agreement concluded at the latest when the worker starts working in the regime.","evidenceIds":["e4"]},{"text":"Where the effective weekly working time exceeds 38 hours (max 40), only a collective agreement can allow a daily limit equal to weekly hours divided by four.","evidenceIds":["e5"]}],"exceptions":[{"text":"A worker in this four-day regime cannot perform voluntary overtime under art. 25bis on the other days of the week.","evidenceIds":["e6"]}],"timing":[{"text":"Request covers at most six months and is renewable; agreement signed no later than the start of the regime; provision inserted with effect from 20 November 2022.","evidenceIds":["e2","e4","e7"]}],"quantities":[{"text":"9.5 hours per day; four days per week; maximum six months per request.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Document-retention, refusal and protection duties of the same article are in a separate proposition.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 20bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3

- inputSha256: `32d34477c2e0cbfb1d190b75c3a08b46d91e30745e756d08a49f36bb5a236c9d`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-56896541c7333c44d793c993 (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3","kind":"obligation","title":"Labour Act art. 16: catch-up rest within six days after Sunday work (full day above four hours, at least half a day otherwise)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"en op die dag mag niet langer dan vijf uur arbeid worden verricht."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"actor":{"text":"Employee who performs Sunday work under arts. 12 to 15 of the Labour Act (and the employer granting the rest).","evidenceIds":["e1"]},"action":{"text":"Is entitled to catch-up rest within the six days following that Sunday.","evidenceIds":["e1"]},"conditions":[{"text":"Sunday work performed under one of the derogations of arts. 12, 13, 14 or 15.","evidenceIds":["e1"]}],"exceptions":[{"text":"The King may prescribe a different catch-up rest arrangement, but may not change the duration except to align it with the actual duration of the Sunday work.","evidenceIds":["e4"]}],"timing":[{"text":"Within the six days following the Sunday concerned.","evidenceIds":["e1"]}],"quantities":[{"text":"A full day of rest if the Sunday work lasted more than four hours; at least half a day if it lasted four hours or less, in which case the half day is granted before or after 13:00 (the extracted text has a damaged character in \"voor\") and no more than five hours of work may be performed on that day.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Arts. 11 to 15 (Sunday rest and its derogations) are not in this package and were not cited; whether a given Sunday work falls under them must be checked.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3494d022-062a-4e4d-89a4-df65c02cabec

- inputSha256: `07e5f83330c5422e7cc530c27d472970b8fc91f7f7eb4f3dc2388d55f80a73b6`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (cited), labour-act-1971/p-56896541c7333c44d793c993 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3494d022-062a-4e4d-89a4-df65c02cabec","kind":"exception","title":"Labour Act art. 15: the King may allow Sunday work twelve times a year, at most four consecutive weeks, in seasonal undertakings and in open-air undertakings hampered by bad weather","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"actor":{"text":"The King (by royal decree); the permission then covers employers in the undertakings named.","evidenceIds":["e1"]},"action":{"text":"May allow employees to be employed on Sunday, as an exception to the art. 11 Sunday-work prohibition.","evidenceIds":["e1"]},"conditions":[{"text":"Only in undertakings that work only part of the year or work more intensely in certain seasons (1°), or undertakings carried on in the open air where work can be hampered by bad weather (2°).","evidenceIds":["e2","e3"]}],"timing":[{"text":"The right may not be used for more than four consecutive weeks.","evidenceIds":["e1"]}],"quantities":[{"text":"Twelve times (Sundays) per year.","evidenceIds":["e1"]}],"limitations":["Added 9 December 2026 outside the research queue: the Fable check of the P1-035 Labour Act propositions found arts. 15 and 16 uncovered. Reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026; the Act of 18 May 2026 amends only arts. 35 to 38, so these articles are unchanged by it.","Art. 15 does not itself permit Sunday work: it needs a royal decree. No royal decree under art. 15 for construction (PC 124) or open-air work is archived, so whether construction employers may use these twelve Sundays is unverified. Flie may warn but must not treat a Sunday entry as permitted on this basis.","The link to the art. 11 prohibition is drawn from the Act's structure (chapter III, section 1); art. 11 is in proposition lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1. Catch-up rest under art. 16 is a separate proposition.","Second-reader check 2026-12-09: claims and quotes unchanged; context added. The archive was searched for a royal decree under art. 13 or art. 15 and for a PC 124 agreement on Sunday work: none found. For construction two archived texts stand next to art. 15 and are not part of this proposition: the Act of 6 April 1960 on the execution of construction works forbids the listed works on Sunday (construction-works-act-1960, art. 4, 3°) and keeps the working-time and rest-day derogations only with notice to the Minister and with work rules available on site (art. 5); and the PC 124 working-time agreement of 22 December 2005 spreads the week over the first five days with compulsory rest on Saturday and Sunday (pc124-cao-2005-12-22-working-time, art. 8; its current force is not checked). Art. 3 of the Labour Act excludes certain persons from chapter III, section 1.","The archived Justel HTML contains legacy-encoded characters rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","Update 2026-12-10: two royal decrees on Sunday work are now archived, and neither implements art. 15. The royal decree of 3 December 1987 (sunday-work-distribution-royal-decree-1987-12-03) cites arts. 13 and 14, § 1 and covers five distribution-sector joint committees; the royal decree of 9 November 1979 (sunday-work-education-boarding-royal-decree-1979-11-09) cites arts. 13, 19 and 23 and covers the joint committee for education and boarding homes. Neither covers construction (PC 124). The limitation that no art. 15 royal decree for construction or open-air work is archived stands; only the statement of the 2026-12-09 check that no art. 13 decree was found is superseded (two are archived, none for PC 124).","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 15."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-35f4a1c8-19bc-40e0-a120-f16e7dff71eb

- inputSha256: `5e310791feec46271662308aec74d1f4cd797aab0810d6077ac3b644c9f4541c`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (cited), labour-act-1971/p-c3741880a08baa1469c4a2ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35f4a1c8-19bc-40e0-a120-f16e7dff71eb","kind":"obligation","title":"Labour Act art. 20bis/1: four-day week request and agreement kept 5 years, refusal reasoned in writing within a month, and protection of the requesting worker","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Nadien moet het door de werkgever worden bewaard gedurende een periode van 5 jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Nadien moet ze gedurende een periode van 5 jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Een afschrift van de overeenkomst bedoeld in het vierde lid wordt overgemaakt aan de werknemer."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De werkgever die weigert in te gaan op het verzoek, bedoeld in het tweede lid, moet deze weigering binnen de maand schriftelijk motiveren en aan de werknemer bezorgen."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"behalve om redenen die vreemd zijn aan het verzoek."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>"}],"actor":{"text":"Employer that receives a request for the four-day week under art. 20bis/1.","evidenceIds":["e1","e5"]},"action":{"text":"Keeps the request and the agreement (or copies) where the work rules can be consulted during the period, then keeps them for five years; gives the worker a copy of the agreement; reasons any refusal in writing within a month.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The request may not lead to detrimental treatment, and the employer may not act to unilaterally end the employment because of it.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Termination is allowed for reasons unrelated to the request.","evidenceIds":["e8"]}],"timing":[{"text":"Retention: five years from the end of the requested period (request) or from the agreement's end date (agreement); refusal reasoned within one month.","evidenceIds":["e2","e3","e5"]}],"quantities":[{"text":"5 years retention.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","A copy of the agreement also goes to the prevention committee or union delegation on request (same passage, not quoted). This concerns document retention a scheduling or HR feature could support; Flie retention rules must be checked separately.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 20bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b

- inputSha256: `b8f2355f2ac697ef44f32e0570f40f02df532e8482a3ac805b6ad4443430fefc`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-9489352f5707f2246a382bf7 (context), labour-act-1971/p-ad623f544f59068205dde56b (cited), labour-act-1971/p-3187d811727ce7eb439c21fa (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b","kind":"exception","title":"Labour Act art. 20: daily limit raised to 9 hours (weekly rest day besides Sunday) or 10 hours for workers who cannot return home every day","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"actor":{"text":"Employees (and their employers) whose weekly schedule includes a rest day besides Sunday, or who cannot return home every day because of the distance to the workplace.","evidenceIds":["e1","e2"]},"action":{"text":"The daily working-time limit of art. 19 may be raised to nine hours, or to ten hours for workers who cannot return home daily.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Nine hours: the weekly schedule includes a half, a full or more than one rest day besides Sunday.","evidenceIds":["e1"]},{"text":"Ten hours: the worker must be away from home for more than fourteen hours, calculated from the home on the basis of public transport timetables available to the worker.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"The King may change the ten-hour limit and extend the arrangement to all workers of a site (werf) or workshop where the majority cannot return home every day.","evidenceIds":["e5"]}],"quantities":[{"text":"9 hours; 10 hours; absence of more than 14 hours.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Relevant to construction sites far from home; whether a royal decree extends it to a particular site was not checked.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1

- inputSha256: `32ada9d10eb0bee008ee1abe78a6ba4dac195deb4a9b60aaaef5a3def6fd2f7d`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-436105e921b38c5a30d79880 (context), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (cited), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1","kind":"prohibition","title":"Sunday work is prohibited, with limited exceptions for upkeep, accidents, urgent work and royally designated works","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a78e32927b256e29166ba5f4","quote":"De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"toezicht op de bedrijfsruimte;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"actor":{"text":"Employers covered by chapter III, section 1 (Sunday rest).","evidenceIds":["e1"]},"action":{"text":"Must not employ employees on Sunday.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 12: supervision of premises; cleaning, repair and maintenance needed for regular continuation or next-day restart; work to deal with an accident that happened or threatens; urgent work on machines or equipment or work required by an unforeseen necessity; work to prevent damage to raw materials or products; only insofar as normal operation does not allow another weekday.","evidenceIds":["e2","e3","e4","e6","e7","e8"]},{"text":"Art. 13: Sunday work in undertakings or for works designated by the King.","evidenceIds":["e5"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Arts. 14 and following (retail and other cases) are covered separately or not at all. Art. 16 (catch-up rest within six days) and the notification of a Saturday/Sunday derogation to the social inspection under the royal decree of 30 May 1960 are outside the quoted passages. Flie may warn but must not block a Sunday entry on this basis.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Opus review 2026-12-10: added e6 to e8 for the art. 12 items (supervision of premises; cleaning, repair and maintenance; preventing damage to raw materials or products) that the exception named without a quote. For construction works the Act of 6 April 1960 (construction-works-act-1960, art. 4) has its own Sunday ban, not cited here; art. 3 of the Labour Act excludes some persons from this section.","Update 2026-12-10: two royal decrees designating Sunday work under art. 13 are now archived: the royal decree of 3 December 1987 (sunday-work-distribution-royal-decree-1987-12-03, citing arts. 13 and 14, § 1; five distribution-sector joint committees: food trade, independent retail, food chains, large retail, department stores) and the royal decree of 9 November 1979 (sunday-work-education-boarding-royal-decree-1979-11-09, citing arts. 13, 19 and 23; staff needed for the upkeep, education and care of residents in establishments of the joint committee for education and boarding homes). Neither covers construction (PC 124): for a construction employer the art. 13 exception still rests on no archived decree, and Sunday site work remains under the art. 11 prohibition, the art. 12 exceptions and the Act of 6 April 1960."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e9"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 11, Art. 12, Art. 13."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5

- inputSha256: `117780272eb4edd731fccdcacb31620d4355358f606ad9abe9760cf69126bd99`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0edf69d42f51f0d2803f1d5b (cited), labour-act-1971/p-0e1bab590e7724cb8fa67aa9 (cited), labour-act-1971/p-1c1aa5f9cdfd7bbb7db4ce61 (context), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5","kind":"prohibition","title":"Child labour is prohibited: no work by children under 15 or still in full-time compulsory schooling","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0e1bab590e7724cb8fa67aa9","quote":"Het is verboden kinderen arbeid te doen of laten verrichten of enige werkzaamheid buiten het kader van hun opvoeding of vorming te doen of laten uitvoeren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0e1bab590e7724cb8fa67aa9","quote":"Het is in ieder geval verboden kinderen enige werkzaamheid te doen of laten uitvoeren die een nadelige invloed kan hebben op de ontwikkeling van het kind"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-0edf69d42f51f0d2803f1d5b","quote":"\" kinderen \" : minderjarigen beneden 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-0e1bab590e7724cb8fa67aa9","quote":"<W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993>"}],"actor":{"text":"Anyone who has a child work (employers included).","evidenceIds":["e1"]},"action":{"text":"Must not have children work or perform any activity outside their education or training, and in any case no activity that may harm the child's development or endanger its integrity or well-being.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Children' are minors under 15 or still subject to full-time compulsory schooling (art. 6).","evidenceIds":["e3"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Individual derogations for artistic, media and modelling activities (art. 7.2 ff.) and light work by 15-year-olds (art. 7.15) are covered by separate propositions.","Students over 15 no longer in full-time compulsory schooling are 'young workers', not children; their rules are in arts. 8 to 10 and royal decrees not read here.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-02-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 7.1, Art. 6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9

- inputSha256: `a84e27adb656ef271f7a9deb6f2b88a646208b8c53c0d4851626fa9dab3e6846`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), labour-act-1971/p-c3741880a08baa1469c4a2ee (cited), labour-act-1971/p-1e130b79a7a83599013f3b5a (cited), labour-act-1971/p-ee216fdfa4c29a5937de6588 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9","kind":"obligation","title":"Labour Act art. 20ter § 5: time-tracking system for flexible hours (identity, daily duration; start, end and breaks of fixed-schedule part-timers), kept five years","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"- de identiteit van de werknemer;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"- per dag de duur van zijn arbeidsprestaties;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-1e130b79a7a83599013f3b5a","quote":"<Ingevoegd bij W 2017-03-05/03, art. 68, 038; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"Employer applying a flexible-hours schedule under art. 20ter.","evidenceIds":["e1"]},"action":{"text":"Provides a time-tracking system recording, per worker, identity and daily duration of work, and for part-time workers with a fixed schedule start, end and rest breaks; the worker can see the exact surplus or deficit of hours in the reference period.","evidenceIds":["e1","e2","e3","e4","e7"]},"conditions":[{"text":"Applies only where a flexible-hours schedule (glijdend uurrooster) is used.","evidenceIds":["e1"]}],"timing":[{"text":"Data held during the current reference period and accessible to the workers concerned and to the designated inspector; kept for five years after the day to which the data relate.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Retention five years.","evidenceIds":["e6"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Directly relevant to Flie attendance and time records: whether Flie records can serve as such a system depends on the employer's schedule and is not established. Personal-data retention must be reconciled with privacy rules (REG-5a30188b not linked because this proposition only records the labour-law duty).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6

- inputSha256: `8ffd56c611392c553161b57533457c358c8da2b062ddebdd2a5b131836f996dd`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (cited), labour-act-1971/p-56896541c7333c44d793c993 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6","kind":"obligation","title":"Labour Act art. 15: an employer who has Sunday work done under the twelve-Sundays permission notifies the official designated by the King within 24 hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"actor":{"text":"An employer who has Sunday work done under art. 15, first paragraph.","evidenceIds":["e1"]},"action":{"text":"Must notify the official designated by the King.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to Sunday work done under art. 15, first paragraph (the royal permission for seasonal or open-air undertakings).","evidenceIds":["e1"]}],"timing":[{"text":"Within twenty-four hours.","evidenceIds":["e1"]}],"limitations":["Added 9 December 2026 outside the research queue: the Fable check of the P1-035 Labour Act propositions found arts. 15 and 16 uncovered. Reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026; the Act of 18 May 2026 amends only arts. 35 to 38, so these articles are unchanged by it.","The text does not say whether the 24 hours run from the start or the end of the Sunday work, nor the form of the notice; the designated official and any form are set by royal decree, which is not archived (the social inspection is the likely recipient, unverified).","Second-reader check 2026-12-09: claims and quotes unchanged; context added. No royal decree designating the art. 15 official is archived (searched). Do not confuse this notice with the separate construction notice: under the Act of 6 April 1960 art. 5 and the royal decree of 30 May 1960 art. 2 (construction-works-royal-decree-1960-05-30), use of a working-time or rest-day derogation outside the art. 4 limits is notified in writing to the social inspector of the district at the latest the day before, or within twenty-four hours after the start of the works when that was not possible, unless the work schedule is in the work rules; that is a different duty with a different deadline. The Social Penal Code art. 141 (social-penal-code-2010) sanctions at level 2 unlawful Sunday work and failure to grant the catch-up rest; it does not name the art. 15 notice.","The archived Justel HTML contains legacy-encoded characters rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 15."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7

- inputSha256: `6ace75845606150edfd75f238e9c27ec8c6fdc646701978e2880705de7747629`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-749285490916bb6982d3e34d (cited), labour-act-1971/p-6a2b66894f96f54910a726e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7","kind":"prohibition","title":"Labour Act art. 45/1 (from 28 April 2024): no dismissal for two months after medical notice of fertility treatment or assisted reproduction, except for unrelated reasons; six months' pay indemnity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"geen handeling verrichten die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking, vanaf het ogenblik dat hij daarvan via een medisch attest in kennis wordt gesteld, tot het verstrijken van een termijn van twee maanden."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"Behalve om redenen die geen verband houden met de afwezigheid van de werknemer of de werkneemster om een vruchtbaarheidsbehandeling of een programma voor medisch begeleide voortplanting"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"Het bestaan van dergelijke redenen moet door de werkgever worden bewezen."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"betaalt de werkgever aan de werkneemster of werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"<Ingevoegd bij W 2024-03-24/09, art. 1, 048; Inwerkingtreding : 28-04-2024>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"<Ingevoegd bij W 2024-03-24/09, art. 1, 048; Inwerkingtreding : 28-04-2024>"}],"actor":{"text":"Employer of an employee following fertility treatment or medically assisted reproduction who has notified it by medical certificate.","evidenceIds":["e1","e2"]},"action":{"text":"May not act to unilaterally end the employment from that notice until two months have passed, except for reasons unrelated to the absence for the treatment, which the employer must prove.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Two months from notice by medical certificate; in force 28 April 2024.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Six months' gross pay indemnity.","evidenceIds":["e4"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Health information; Flie should not record the reason for such absences.","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-28","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 45/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c2a07cea-bd53-4ccc-853c-c4f49ecbea73

- inputSha256: `90ca255628b46d911f264cae116b5ac2b20895fb780ae799292b0a09f9cec44a`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-24b8107523ffe4cde0dd8232 (context), labour-act-1971/p-0465b9ea7747191e34329882 (cited), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2a07cea-bd53-4ccc-853c-c4f49ecbea73","kind":"obligation","title":"Labour Act art. 40bis: when the employer knows of the pregnancy or birth (§ 1) or was notified of converted maternity leave (§ 2), non-renewal of a fixed-term or temporary-work contract is presumed linked to it; written reasons on request, burden of proof on the employer, three months' gross pay indemnity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"haar arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of dienstbetrekking voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de zwangerschap of bevalling."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de zwangerschap of de bevalling."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"wordt deze niet-hernieuwing geacht verband te houden met de opname van het omgezet moederschapsverlof."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"Voor de toepassing van dit artikel wordt de gebruiker van een uitzendkracht beschouwd als de werkgever."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"<Ingevoegd bij W 2022-10-07/08, art. 5, 046; Inwerkingtreding : 10-11-2022>"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"Wanneer de werkneemster wiens werkgever op de hoogte is van haar zwangerschap of bevalling,"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"Wanneer de werknemer die zijn werkgever in kennis heeft gesteld van de omzetting van het moederschapsverlof bedoeld in artikel 39, zesde lid,"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"Op verzoek van de werkneemster stelt de werkgever haar schriftelijk in kennis van de redenen voor de niet-hernieuwing."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de opname van het omgezet moederschapsverlof."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"<Ingevoegd bij W 2022-10-07/08, art. 5, 046; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employer (including the user undertaking of an agency worker, § 3) that does not renew the temporary-work or fixed-term contract of a worker covered by § 1 or § 2.","evidenceIds":["e1","e4","e5"]},"action":{"text":"The non-renewal is presumed linked to the pregnancy or birth (§ 1) or to the taking of converted maternity leave (§ 2). At the worker's request the employer informs the worker in writing of the reasons for the non-renewal, and the employer must prove that the non-renewal is unrelated to the pregnancy, birth or converted leave. The article does not expressly prohibit non-renewal.","evidenceIds":["e1","e2","e4","e9","e10","e11"]},"conditions":[{"text":"§ 1: the employer knows of the worker's pregnancy or birth.","evidenceIds":["e7"]},{"text":"§ 2: the worker has notified the employer of the conversion of maternity leave referred to in art. 39, sixth paragraph.","evidenceIds":["e8"]}],"timing":[{"text":"Inserted with effect from 10 November 2022.","evidenceIds":["e6"]}],"quantities":[{"text":"Lump-sum indemnity equal to three months' gross pay when the reason given is not unrelated to the pregnancy, birth or converted leave, or when no reason is given (§ 1 and § 2).","evidenceIds":["e3","e12"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Relevant to construction user undertakings that use agency workers: the user is treated as the employer for this article.","No executable rule; empty collections do not imply absence. Not legal advice.","LR5 improvement 2026-12-11: added the triggers of § 1 (employer knows of the pregnancy or birth) and § 2 (worker notified the employer of the conversion of maternity leave) as conditions; quoted the written-reasons sentences and the § 2 burden-of-proof and indemnity sentences; changed kind from prohibition to obligation because the article creates a presumption, a duty to give reasons, a burden of proof and an indemnity, not an express ban on non-renewal."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 40bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-db446cc7-9391-4144-9873-c8fdbe55272a

- inputSha256: `027ca96eb55ac9c7a9baae9815248fd6acef6739062eef6b0a4630e6d95c243d`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-5b67f18852dfb00ca8b013dd (cited), labour-act-1971/p-9b2d06475906bdde298fe879 (cited), labour-act-1971/p-c41018141022578d322ead46 (cited), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-a456173ae86363327de67984 (context), labour-act-1971/p-436105e921b38c5a30d79880 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db446cc7-9391-4144-9873-c8fdbe55272a","kind":"prohibition","title":"Labour Act art. 9: young workers may not do work beyond their strength, threatening their health or endangering their morality","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-9b2d06475906bdde298fe879","quote":"Jeugdige werknemers mogen geen arbeid verrichten die hun krachten te boven gaat, hun gezondheid bedreigt of hun zedelijkheid in gevaar brengt. De Koning kan bepalen welke arbeid in elk geval als zodanig moet worden aangemerkt."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-5b67f18852dfb00ca8b013dd","quote":"De jeugdige werknemers mogen geen ondergrondse arbeid verrichten in mijnen, groeven en graverijen."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-c41018141022578d322ead46","quote":"De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-5b67f18852dfb00ca8b013dd","quote":"<W 2010-04-28/01, art. 115, 029; Inwerkingtreding : 20-05-2010>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-c41018141022578d322ead46","quote":"<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"<W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993>"}],"actor":{"text":"Employer of a young worker: a minor aged 15 or over no longer subject to full-time compulsory schooling (art. 2).","evidenceIds":["e2"]},"action":{"text":"Must not have the young worker do work that exceeds their strength, threatens their health or endangers their morality; the King may list such work.","evidenceIds":["e1"]},"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","The royal decrees listing prohibited work for young workers (including welfare-at-work rules on young people at work) are not in this source; construction tasks permitted to students and apprentices must be checked there. The King may extend young-worker rules to workers aged 18 to 21 (art. 2).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: art. 8 (underground work in mines, quarries and pits) and art. 10 (King's power over dangerous or unhealthy work) were recorded as a condition, but neither is a prerequisite of the art. 9 ban, which applies to every young worker. Conditions emptied; art. 8 is kept as a scope limit under applicability and art. 10 as an unresolved dependency, with their quotes kept; schema 1.2.0; article number added to the title."],"applicability":{"status":"PARTIAL","jurisdiction":"BE","actors":["Employer of a young worker (Labour Act art. 2)"],"evidenceIds":["e2","e3"],"limits":"Covers only the general ban of art. 9 for every young worker as defined in art. 2. Underground work in mines, quarries and pits is banned separately and without further condition by art. 8, which this record does not state as its own rule. The royal decrees listing prohibited work were not read."},"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Labour Act art. 10 and the royal decrees made under arts. 9 and 10 that list work prohibited for young workers or make it subject to protective measures","sourceId":"labour-act-1971","evidenceIds":["e1","e4"],"note":"Not a condition of the art. 9 ban. Which work counts in any case as prohibited (art. 9, second sentence) and which dangerous or unhealthy work is prohibited or conditioned (art. 10) depends on royal decrees that are not archived; no proposition records art. 10 yet."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-20","evidenceIds":["e5","e6","e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 8, Art. 10, Art. 9, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### joint-committees-royal-decree-1971-02-09 p-8e206164221ad5974cb5c594 (context by lk-a4fcd50b-2407-458d-b015-1f6d79b44654)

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
Dossiernummer : 1971020902
Naar boven
Naar boven
```

### joint-committees-royal-decree-1971-02-09 p-1efa65323f79994d3c7b4805 (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654)

```text
Titel
1971020903
9 FEBRUARI 1971. - Koninklijk besluit tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid. (NOTA : Raadpleging van vroegere versies vanaf 09-02-1983 en tekstbijwerking tot 29-06-2023)
Publicatie: 19 maart 1971
Nummer: 1971020903
bladzijde: 3461
Dossiernummer: 1971-02-09/02
Inwerkingtreding : 29 maart 1971
34 gearchiveerde versies
40 uitvoeringbesluiten
```

### joint-committees-royal-decree-1971-02-09 p-2fa0354bc9dbc31022e7df61 (context by lk-a4fcd50b-2407-458d-b015-1f6d79b44654)

```text
Inhoudstafel
```

### joint-committees-royal-decree-1971-02-09 p-29618799dc83ee81b364ccd3 (context by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
Tekst
```

### joint-committees-royal-decree-1971-02-09 p-10435762d4155c792932ce97 (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. [10 Voor de werknemers die hoofdzakelijk handenarbeid verrichten en hun werkgevers of, voor zover dit uitdrukkelijk bepaald wordt, voor de werknemers in het algemeen en hun werkgevers:]10
[Paritair Comité voor het groefbedrijf, te weten de leisteengroeven, coticulegroeven en groeven van slijpsteen voor scheermessen; marmergroeven en -zagerijen; hardsteengroeven en groeven van uit te houwen kalksteen; porfiergroeven; zandsteen- en kwartsietgroeven; graverijen en groeven van niet uit te houwen kalksteen; bitterspaatsteengroeven en bitterspaatovens; porseleinaardegroeven; steengroeven, cementfabrieken en kalkovens van het administratief arrondissement Doornik met uitzondering van de cementfabrieken die deel uitmaken van ondernemingen uit het cementbedrijf waarvan de activiteiten en de tewerkstelling hoofdzakelijk buiten het administratief arrondissement Doornik plaatsgrijpen; exploitaties van grint en van zand; exploitaties van vuurstenen, uitgenomen de vuursteengroeven afhangende van en gelegen in de onmiddellijke nabijheid van een ceramiekbedrijf; het steenkapperswerk verricht hetzij op de werven die in de onmiddellijke aanhorigheid van de ontginningen gelegen zijn, hetzij op de werven die er aan grenzen, hetzij in de ondernemingen die slechts steen bewerken en in een bepaalde straal van de plaats of plaatsen van ontginning gelegen zijn; de ondernemingen waar steenkoolafval wordt teruggewonnen, die niet ressorteren onder een ander paritair comité] <KB 1992-01-08/32, art. 1, 012; Inwerkingtreding : 31-01-1992>
Paritair Comité voor de ijzernijverheid, te weten voor de ondernemingen die als hoofdactiviteit een of meerdere van volgende bedrijvigheden uitoefenen :
klaarmaken en agglomereren van ijzererts;
voortbrenging van gietijzer;
voortbrenging van ruw staal en ruw ijzer in staven of in half-fabrikaten door middel van voortdurend gieten;
warmwalsen;
koudwalsen van plaatijzer;
koudwalsen van bandijzer voor de fabricage van blik;
fabricage van ongelaste buizen;
laboratoria voor controle en navorsing op het gebied van de ijzernijverheid.
De bevoegdheid van het comité strekt zich eveneens uit tot al de bedrijvigheden uitgeoefend door ondernemingen, zowel optredend afzonderlijk als onderling gegroepeerd, en die het bijkomstig uitmaken van een van die welke in het eerste lid werden beoogd. Maken dergelijke nevenbedrijvigheden uit :
de voortbrenging van cokes, elektrische drijfkracht en zuurstof;
de behandeling van bijprodukten der cokesfabrieken, hoogovens, staalfabrieken en walserijen;
de onderhoudswerkplaatsen van de ijzernijverheidsinstallaties;
fabricage van vormen in gietijzer en van vormen in staal;
het smeden, persen en fabricage van schroefdraadartikelen;
het koudwalsen en het plooien van ander bandijzer dan dat wat voor de blikfabricage is bestemd;
de metallieke of chemische bekleding van plaatijzer en van bandijzer;
```

### joint-committees-royal-decree-1971-02-09 p-e8ae0cc866ad5ae87b0a1f9c (context by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-b2072409-c6fe-4a83-93d1-021af40a2c79, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
het draadtrekken van machinedraad en de aanverwante bedrijvigheden;
fabricage van gelaste buizen.
[Paritair Comité voor de non-ferro metalen, te weten voor de ondernemingen die als hoofdactiviteit hebben , de voortbrenging van non-ferro metalen of de eerste activiteiten van hun verwerking tot half-fabrikaten.] <KB 1984-07-09/31, art. 1, 005>
[Paritair Comité voor het ceramiekbedrijf, te weten de volgende bedrijfssectoren : vaatwerk in faience en in porselein of in andere ceramiekprodukten; fantasieartikelen in ceramiek; elektrotechnisch en industrieel porseleinwerk; ceramiekbekleding in faience en in zandsteen; vloertegels in fijn aardwerk en in half-zandsteen; sanitaire artikelen in ceramiek, vuurvaste bakstenen in kiezelachtige aluinaarde, in silicium en andere vuurvaste produkten, de isolerende vuurvaste produkten inbegrepen; smeltkroezen in grafiet- en potlooderts; vloerstenen voor fabrieken; pannen en bijprodukten; slijpstenen, schuurlinnen en schuurpapier; [...]; bouwkundige stukken voor de bekleding van binnen- en buitenmuren, muurbekleding; [...]; emaillering op een steunmiddel in ceramiek, daarin het steunmiddel in gebakken aarde begrepen; ontginning van grondstoffen voor het ceramiekbedrijf zoals potaarde, kwarts, strandkeitjes, veldspaat; veldsteengroeven afhangend van en gelegen in de onmiddellijke nabijheid van een ceramiekbedrijf; ondergrondse ontginningen van vormaarde van het Condrozgebied en openluchtexploitaties tussen Samber en Maas en van de oude gemeenten Baudour, Hautrage, Sirault en Villerot die thans van de stad Saint-Ghislain afhangen;] [de versiering van ceramiekprodukten;] [potten als gebruiks- en siervoorwerp.] [1 NOTA : het KB 2010-02-10/07 tot wijziging van onderhavig besluit wat betreft het Paritair Comité voor gewoon pottengoed in potaarde, art. 1, beschikt dat in onderhavig § 1, gewijzigd bij KB van 20 september 2009 (wijziging waarvan Justel geen kennis heeft), het lid 6 opgeheven wordt.]1 <KB 20-12-1978> <KB 1983-07-06/32, art. 1, 003> <KB 1993-08-27, art. 1, 014; Inwerkingtreding : 24-09-1993>
[Het Paritair Comité voor de schoonmaak, te weten de ondernemingen die voor rekening van derden hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders schoonmaakactiviteiten verrichten.
Onder schoonmaakactiviteiten worden verstaan : alle activiteiten die tot finaliteit hebben schoon te maken, en waarbij geen herstellingsarbeid wordt verricht en/of stukken worden vervangen (met uitzondering van droge technische filters (filterdoeken) en/of roosters), noch herstellings-, toezichts- of regelarbeid, noch montage of demontage, met uitzondering van de activiteiten die in een voorbehandeling of nabehandeling noodzakelijk zijn om machines toestellen of installaties schoon te maken of na de schoonmaak opnieuw bedrijfsklaar te maken en voor zover dat de voor- en nabehandelingstijd ondergeschikt is aan de behandelingstijd die aan schoonmaak besteed wordt.
Worden, bij wijze van voorbeeld, als schoonmaakactiviteiten beschouwd, de volgende activiteiten :
1° de binnen- of buitenschoonmaak van roerende of onroerende goederen of installaties;
2° het wassen van rollend materieel;
3° het schoorsteenvegen;
4° het verwijderen van graffiti.
Onder de bevoegdheid van het Paritair Comité voor de schoonmaak vallen eveneens de ondernemingen die hoofdzakelijk een van de volgende activiteiten uitoefenen :
1° de ontsmetting van roerende of onroerende goederen;
2° de verdelging van ratten of ander ongedierte;
3° de uitbating van zwembaden, met uitzondering van bijkomstige hotel-, restaurant- en café-activiteiten, de uitbating van baden, douches of toiletten;
4° de activiteiten inzake het in orde of bedrijfsklaar houden of de optimalisatie van de werkomgeving in ondernemingen, scholen, ziekenhuizen, overheidsinstellingen en gelijksoortige inrichtingen, behalve wanneer voornoemde activiteiten worden uitgeoefend naar aanleiding van een verhuizing;
5° de activiteiten inzake het in orde of bedrijfsklaar houden van kamers of publieke ruimten in hotels, restaurants en gelijksoortige inrichtingen, behalve wanneer voornoemde activiteiten worden uitgeoefend naar aanleiding van een verhuizing;
6° het uitbaten van afvalverbrandingsinstallaties;
7° het uitbaten van voor particulieren toegankelijke containerparken, uitgezonderd het vervoer van de containers;
8° het uitbaten van stortplaatsen, uitgezonderd het vervoer van de containers.
```

### joint-committees-royal-decree-1971-02-09 p-22cbb9da7165a6ebeec5af82 (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-b2072409-c6fe-4a83-93d1-021af40a2c79)

```text
Onder de bevoegdheid van het Paritair Comité voor de schoonmaak vallen eveneens de ondernemingen die hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders, al dan niet gesorteerd afval in bulk of in recipiënt, zoals huishoudelijk afval, grof huisvuil, papier, karton, Plastieken / Metalen / Drankkartons verpakkingen, organisch en ander afval, huis aan huis ophalen, inclusief de inontvangstneming, het laden en het wegbrengen tot het lospunt.
Onder huis-aan-huis ophaling wordt verstaan, een activiteit van ophaling die uitgevoerd wordt met een bepaalde frequentie, volgens een kalender die is vastgesteld door de Staat, een parastataal, een provincie, een intercommunale, een stad of een gemeente en dus niet op verzoek van de particulieren of ondernemingen.
De ophaling van andere dan hierboven bedoelde containers behoort niet tot de bevoegdheid van het Paritair Comité voor de schoonmaak.
Het Paritair Comité voor de schoonmaak is niet bevoegd voor de activiteiten die vallen onder de bevoegdheid van het Paritair Comité voor het textielverzorging, van het Paritair Comité voor de metaal-, machine- en elektrische bouw, van het Paritair Comité voor het garagebedrijf, van het Paritair Comité voor de scheikundige nijverheid, van het Paritair Comité voor het bouwbedrijf, van het Paritair Comité voor het vervoer, van het Paritair Comité voor de ondernemingen waar teruggewonnen grondstoffen opnieuw ter waarde worden gebracht en van het Paritair Comité voor de socio-culturele sector.] <KB 2007-05-07/43, art. 1, 022; Inwerkingtreding : 10-06-2007>
Paritair Comité voor gewoon pottengoed in potaarde, voor gewoon pottengoed in potaarde.
[Lid 7 opgeheven] <KB 1999-06-04/58, art. 2, 018; Inwerkingtreding : 01-01-2000>
Paritair Comité voor de voortbrenging van papierpap, papier en karton, te weten volgende bedrijfssectoren : de papierpap-, papier- en kartonfabricage.
Paritair Comité voor het tabaksbedrijf, te weten het sigaren-, sigarillos- en sigarettenbedrijf, alsmede het rook-, kauw- en snuiftabakbedrijf.
[.....] <KB 1985-06-17/30, art. 3, 006>
De elektrische centrales en de gasfabrieken, welke aan een onderneming gehecht zijn, die een andere hoofdbedrijvigheid heeft dan het produceren van gas en elektriciteit, ressorteren onder het paritair comité waarvan de onderneming afhangt.
[elfde lid opgeheven] <KB 1995-09-19/32, art. 1, 017; Inwerkingtreding : 27-10-1995>
[Lid 12 opgeheven] <KB 1999-06-04/58, art. 2, 018; Inwerkingtreding : 01-01-2000>
[lid opgeheven.] <KB 1992-12-15/32, art. 2, 013; Inwerkingtreding : onbepaald >
[5 Paritair Comité voor de landbouw, [11 bevoegd voor de werknemers in het algemeen en hun werkgevers,]11 te weten :
1. de eigenlijke landbouwondernemingen;
2. de grasteelt en weideboomgaarden, de tabaksteelt en -drogerij, de hopteelt en -drogerij, de teelt van geneeskrachtige kruiden, de teelt van suikerbieten, de teelt van cichoreiwortels, de teelt van landbouwzaad en pootaardappelen, de teelt van teenwilg;
3. de fokkerij, de pluimveeteelt, de bijenteelt, de visteelt, de mosselteelt, de oesterteelt, de kunstmatige bevruchting, met inbegrip van de geheel of gedeeltelijk uitgeoefende activiteiten voor rekening van derden;
4. het onderhouden en verzorgen van paarden, het verhuren van paardenboxen, stallingen en het onderhoud ervan, het geven van instructies in verband met paardrijden, met uitzondering van de werknemers tewerkgesteld aan activiteiten ressorterende onder de bevoegdheid van het Paritair Comité voor het hotelbedrijf;
5. de door de bevoegde overheid erkende diensten voor bedrijfsverzorging in de landbouw;]5
[9 6. de vlasteelt, de hennepteelt, de eerste verwerking van vlas en/of hennep. Onder eerste verwerking wordt verstaan: het scheiden van de verschillende onderdelen van de plant.]9
```

### joint-committees-royal-decree-1971-02-09 p-5feda3ab75ad2fc7d05b295a (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-b2072409-c6fe-4a83-93d1-021af40a2c79, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
[12 Het Paritair Comité voor de landbouw is niet bevoegd voor de bedienden die ressorteren onder een specifiek bevoegd paritair comité of onder het Aanvullend Paritair Comité voor de non-profitsector.]12
[3 ...]3
Paritair Comité voor het bont en kleinvel, te weten het bereiden en verven der konijnenvellen en andere vellen; de haarsnijderijen, de fabricage van industrieel bontwerk, het ambachtelijk bontwerk; het bereiden en verven tegen maakloon van pelterijen.
[.....] <KB 1983-01-04/30, art. 2, 002>
§ 2. Voor de werknemers die hoofdzakelijk intellectuele arbeid verrichten en hun werkgevers :
Paritair Comité voor de bedienden uit de hardsteengroeven, te weten de ondernemingen voor exploitatie van hardsteengroeven.
[2 ...]2
[.....] <KB 1985-06-17/30, art. 3, 006>
[Lid opgeheven.] <KB 1992-12-15/32, art. 2, 013; Inwerkingtreding : onbepaald >
[Vijfde lid opgeheven] <KB 1995-04-06/36, art. 2, 016; Inwerkingtreding : 07-05-1995>
Paritair Comité voor de notarisbedienden, alsmede voor degenen die tewerkgesteld zijn in elk organisme met eigen notarieel karakter zoals :
Koninklijke Federatie van Belgische Notarissen en de diensten ervan;
Tuchtkamers;
Huizen van notarissen.
§ 3. Voor de werknemers in het algemeen en hun werkgevers :
Paritair Comité voor het filmbedrijf, [te weten de ondernemingen voor de productie of de verdeling van langspeelfilms, de bioscoopzalen en de ondernemingen voor de technische filmbedrijvigheid]. <KB 2001-05-31/40, art. 1, 020; Inwerkingtreding : onbepaald >
Paritair Comité voor het verzekeringswezen, te weten de verzekeringsmaatschappijen met vaste premie en de onderlinge verzekeringsmaatschappijen, zowel de in België gevestigde zetels van buitenlandse maatschappijen als de Belgische maatschappijen.
Paritair Comité voor de makelarij en verzekeringsagentschappen, voor de makelarij en de verzekeringsagentschappen.
[8 ...]8
[13 ...]13
```

### joint-committees-royal-decree-1971-02-09 p-a54b64c1db6b19002c7c7766 (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
Paritair Comité voor de banken, [14 voor de banken, de spaarbanken en de beursvennootschappen]14.
Paritair Comité voor de apotheken en tarificatiediensten, voor de apotheken en tarificatiediensten.
Paritair Comité voor de handelsluchtvaart, voor de handelsluchtvaart.
[Maken deel uit van de handelsluchtvaart, de luchtvaartmaatschappijen en de ondernemingen waarvan de hoofdactiviteit gericht is op de handelsluchtvaart en voor zover een luchtvaartmaatschappij in deze ondernemingen een meerderheidsparticipatie heeft [, alsmede de ondernemingen die een van de volgende activiteiten uitoefenen :
1° herstelling, technische bijstand, technisch onderhoud of revisie van luchtvaartuigen indien de activiteit hoofdzakelijk wordt uitgevoerd voor rekening van luchtvaartmaatschappijen;
2° herstelling of revisie van componenten of motoren van luchtvaartuigen indien de activiteit hoofdzakelijk wordt uitgevoerd voor rekening van luchtvaartmaatschappijen;
3° opleiding voor onderhoud, herstelling, revisie, besturing of dienstverlening aan boord van luchtvaartuigen volgens de internationale luchtvaartvoorschriften en binnen de vooropgestelde kwaliteitsnormen].] <KB 1983-08-11/31, art. 1, 004> <KB 2008-02-10/33, art. 1, 024; Inwerkingtreding : 28-02-2008>
[4° Ondernemingen die luchthavens beheren, uitgezonderd de activiteit voor de grondafhandeling, ongeacht of de grondafhandeling al dan niet de hoofdactiviteit is van de onderneming.
Onder luchthavens wordt begrepen elk bepaald grond- of wateroppervlak [met gebouwen, installaties en materiaal] in hoofdzaak bestemd om, geheel of gedeeltelijk, door derden te worden gebruikt voor de aankomst, het vertrek en de bewegingen van vliegtuigen op het oppervlak.] <KB 2008-10-28/32, art. 1, 025; Inwerkingtreding : 01-06-2008>
[4 Paritair Comité voor de koopvaardij, te weten voor :
a) het varend personeel en het personeel dat werk aan boord van de schepen verricht gedurende de aanwezigheid in een Belgische haven (shoregangers), met uitzondering van de werknemers wier activiteit ressorteert onder het Paritair Comité voor de zeevisserij of onder het Paritair Comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
b) het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]4
[Paritair comité voor de diamantnijverheid en -handel, te weten voor de ondernemingen die als hoofdzakelijke of als bijkomstige activiteit :
1° ofwel diamant bewerken onder welke vorm ook, ongeacht de toegepaste techniek, en voor hun werklieden, leerlingen en technische bedienden;
2° ofwel gekleurde edelstenen bewerken en voor hun werklieden, leerlingen en technische bedienden;
3° ofwel handel drijven in diamant, en voor hun werklieden en leerlingen.]
Voor de toepassing van vorenstaande bepalingen wordt verstaan onder :
_ "onderneming" : de natuurlijke of de rechtspersoon die één of meer werknemers tewerkstelt;
_ "technische bedienden" : de bedienden die tewerkgesteld worden aan het bewerken van diamant onder welke vorm ook en aan het bewerken van gekleurde edelstenen;
_ "bewerken van diamant onder welke vorm ook" : zowel het eigenlijk bewerken van diamant, zijnde het klieven, het zagen, het snijden, het slijpen, het verstellen van diamant, het schijvenschuren als de met de voornoemde bewerkingen in verband staande handelingen zoals het tekenen van diamant, het afkoken van diamant, het sorteren van diamant en dergelijke;
```

### joint-committees-royal-decree-1971-02-09 p-a995f59d0293ebe199f26c5b (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
_ "bewerken van gekleurde edelstenen" : alle handelingen tijdens de fabrikatie van ruw tot afgewerkt produkt;
_ "handel drijven in diamant" : de invoer en de uitvoer van ruwe en geslepen diamant, de verkoop zowel in het groot als in het klein en dit zowel voor eigen rekening als voor rekening van derden;
_ "gekleurde edelstenen" : robijnen, safieren en smaragden.
[Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek en in het Paritair Comité voor de bedienden uit de internationale handel, het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een productie- of handelsactiviteit.] <KB 2007-05-07/42, art. 1, 023; Inwerkingtreding : 10-06-2007>
----------
(1)<KB 2010-02-10/07, art. 1, 026; Inwerkingtreding : 01-01-2010>
(2)<KB 2011-03-13/24, art. 1, 027; Inwerkingtreding : 11-04-2011>
(3)<KB 2014-07-21/08, art. 1, 028; Inwerkingtreding : 15-08-2014>
(4)<KB 2014-08-04/08, art. 1, 029; Inwerkingtreding : 01-07-2014>
(5)<KB 2015-09-03/05, art. 1, 030; Inwerkingtreding : 02-10-2015>
(6)<KB 2017-06-08/11, art. 1, 031; Inwerkingtreding : 01-07-2017>
(7)<KB 2017-06-08/11, art. 2, 031; Inwerkingtreding : 01-07-2017>
(8)<KB 2017-09-14/07, art. 1, 032; Inwerkingtreding : 01-10-2017>
(9)<KB 2019-06-23/10, art. 1, 033; Inwerkingtreding : 01-07-2019>
(10)<KB 2022-11-22/03, art. 1, 034; Inwerkingtreding : 01-01-2023>
(11)<KB 2022-11-22/03, art. 2, 034; Inwerkingtreding : 01-01-2023>
(12)<KB 2022-11-22/03, art. 3, 034; Inwerkingtreding : 01-01-2023>
(13)<KB 2023-06-18/01, art. 1, 035; Inwerkingtreding : 01-07-2023>
(14)<KB 2023-06-18/01, art. 2, 035; Inwerkingtreding : 01-07-2023>
```

### joint-committees-royal-decree-1971-02-09 p-0c3989b4673993f901ad34be (context by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
Art. 2. <Wijzigingsbepaling>
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (context by lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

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

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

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

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (context by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

```text
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrisch materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing, van gloei, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, electronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen; metaalkleuren, overschilderen en verlakken in de oven; bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine- en elektrische bouw volgens technieken eigen aan de metaalverwerking;
```

### joint-committees-royal-decree-1978-07-05 p-cd252bf94ee90b30bcd5f586 (cited by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

```text
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [1 wapens en munitie]1;
_ studiebureaus betreffende voornoemde bedrijfssectors.
(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;
- het uitvoeren van allerlei hijswerken.) <KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>
(2. Paritair Comité voor de scheikundige nijverheid te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de apotheken en de tarificatiediensten of onder het Paritair Comité voor de groothandelaars-verdelers in geneesmiddelen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.) <KB 1981-06-05/02, art. 1, 002>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle chemische produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische chemie : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie, elektrothermie;
_ organische chemie en petrochemie;
_ produktie, synthese, biosynthese, cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde, met inbegrip van de produktie tegen maakloon en de verpakking;
```

### joint-committees-royal-decree-1978-07-05 p-c93f1bff823d20c04497c800 (context by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

```text
_ produktie van pesticiden, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten, verglaasde brandverf;
_ verf, vernis, email, plamuur, stopverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen, produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences, additieprodukten voor de menselijke voeding en voor het veevoeder, voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwater, kosmetische produkten, produkten voor de hygiëne en toiletprodukten, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, logen, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen, kleefmiddelen;
_ kruit, springstoffen, vuurwerk, met inbegrip van de bijbenodigdheden, lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen, met inbegrip van de cellulosederivaten, doch met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden, zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en de verontreiniging;
```

### joint-committees-royal-decree-1978-07-05 p-2155914f90f631dbfe8fa142 (context by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

```text
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriële fabricage van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriële technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken, lichte machinebouw;
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 2, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrische materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing van gloei-, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, elektronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
```

### joint-committees-royal-decree-1978-07-05 p-2d256f3b52ab01cb9aee596a (cited by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

```text
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen, metaalkleuren, overschilderen en verlakken in de oven, bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine en elektrische bouw volgens technieken eigen aan de metaalverwerking;
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [2 wapens en munitie]2;
_ studiebureaus betreffende voornoemde bedrijfssectoren). <KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>
(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;
_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>
(2. Paritair Comité voor de bedienden uit de scheikundige nijverheid, te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.
De volgende bedrijfssectoren worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden;
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle scheikundige produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische scheikunde : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
```

### joint-committees-royal-decree-1978-07-05 p-7261c85e9c68e6560900f98c (context by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

```text
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie en elektrothermie;
_ organische scheikunde en petrochemie;
_ produktie, synthese, biosynthese en cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde met inbegrip van de produktie tegen maakloon en van de verpakking;
_ produktie van pesticiden met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten en verglaasde brandverf;
_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences en additieprodukten voor de menselijke voeding en voor het veevoeder voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwaters, kosmetische produkten, produkten voor de hygiëne en toiletprodukten met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, waspoeders, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen en kleefmiddelen;
_ kruit, springstoffen, vuurwerk met inbegrip van de bijbenodigdheden en lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen met inbegrip van de cellulosederivaten, maar met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
```

### judicial-code-part-5-seizure-1967 p-5c2fb5b5be282664ca75eeae (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 1411. Komen iemand tegelijk de bedragen toe bedoeld ((in de artikel 1409 en 1409bis)) en pensioenen, gelden, uitkeringen, vergoedingen, (renten of rentebijslagen) als bedoeld in artikel 1410, § 1, dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte (zoals bedoeld in artikel 1409, § 1). <W 12-05-1971, art. 10> <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02> <W 2000-03-24/50, art. 5, 034; Inwerkingtreding : 14-05-2000>
Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid, en krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid.
```

### judicial-code-part-5-seizure-1967 p-a91bc3fc6b273bd6d843e301 (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 1411bis.<Ingevoegd bij W 2005-12-27/31, art. 4; Inwerkingtreding : 01-01-2007> § 1. De beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien, zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening, geopend bij een kredietinstelling als bedoeld in artikel 1 van de wet van 22 maart 1993 op het statuut van en het toezicht op de kredietinstellingen.
§ 2. De schuldenaar mag met alle wettelijke middelen bewijzen dat overeenkomstig de artikelen 1409, 1409bis en 1410 niet voor beslag of overdracht vatbare bedragen gecrediteerd werden op een zichtrekening die het voorwerp uitmaakt van beslag of overdracht.
Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht overeenkomstig artikel 1409, § 1. Dit vermoeden geldt alleen bij de verhoudingen tussen de schuldenaar en zijn schuldeisers.
§ 3. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening. Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening.
Deze laatste verplichting geldt niet voor inschrijvingen op de creditzijde van de zichtrekening ten gevolge van een storting in contanten, behalve in de door de Koning bepaalde gevallen en volgens de door Hem vastgelegde nadere regels.
§ 4. De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410, §§ 1, 2° tot 8°, en 2, deelt de in § 3 bedoelde code mee aan zijn financiële instelling, die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt.
§ 5. De opdrachtgever van een betaling bedoeld in § 4, die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financiële instelling waarvan sprake in § 4, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410, § 1, 1°.
De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
[1 ...]1
§ 6. De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, en die daartoe voor de beslagrechter wordt opgeroepen, kan geheel of ten dele schuldenaar worden verklaard van de oorzaken en de kosten van het beslag of de overdracht, onverminderd schadevergoeding ten aanzien van de partij, indien daartoe grond bestaat.
----------
(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>
```

### judicial-code-part-5-seizure-1967 p-fa421cbd0164e47cb298d7c8 (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 1411ter. <Ingevoegd bij W 2005-12-27/31, art. 5; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag of overdracht van de in artikel 1411bis, § 1, bedoelde bedragen, gelden de beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien gedurende een periode van dertig dagen vanaf de inschrijving van deze bedragen op de creditzijde van de zichtrekening.
Wanneer niettemin de beschermde sommen het voorwerp zijn van een globale storting op een zichtrekening, terwijl ze betrekking hebben op een duur van meer dan één maand, is de bescherming van toepassing gedurende een overeenstemmende periode, vanaf de datum van inschrijving op de creditzijde van de zichtrekening. Voor de toepassing van dit lid telt een maand dertig dagen.
§ 2. De berekening van het niet voor beslag of overdracht vatbare gedeelte van het saldo op de zichtrekening gebeurt naar evenredigheid van de dagen van de in § 1 bedoelde periode die overblijven sinds de inschrijving van de niet voor beslag of overdracht vatbare bedragen op de creditzijde van de zichtrekening.
§ 3. Artikel 1411 wordt niet toegepast op de gevallen bedoeld in dit artikel.
```

### judicial-code-part-5-seizure-1967 p-cc78ab7e40943ef9b729fcf5 (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 1411quater. <Ingevoegd bij W 2005-12-27/31, art. 6; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag op een zichtrekening, deelt de kredietinstelling in de in artikel 1452 bedoelde verklaring een lijst mee van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die aan de datum van het beslag voorafgaat.
In geval van overdracht van een bedrag dat op een zichtrekening gecrediteerd is, deelt de kredietinstelling bij ter post aangetekende brief aan de gerechtsdeurwaarder, de overnemer of de schuldeiser, binnen vijftien dagen vanaf de ontvangst van de kennisgeving de overdracht, het saldo op de zichtrekening mee evenals een lijst van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die de datum van de overdracht voorafgaat alsook de datum waarop die bedragen voorzien van een code gecrediteerd werden.
§ 2.
1. Indien het beslag of de overdracht werd betekend door een gerechtsdeurwaarder maakt deze de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt de gerechtsdeurwaarder deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
2. Indien het beslag of de overdracht niet werd betekend door een gerechtsdeurwaarder, maakt de overnemer of de schuldeiser de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
3. Op straffe van nietigheid van het beslag of van de overdracht wordt bij de ter post aangetekende brief met bericht van ontvangst aan de schuldenaar, een antwoordformulier gevoegd waarvan de Koning het model bepaalt.
4. Op straffe van verval deelt de schuldenaar, binnen acht dagen vanaf de aanbieding aan zijn woonplaats van de ter post aangetekende brief met bericht van ontvangst, zijn opmerkingen op het antwoordformulier mee aan de afzender bij ter post aangetekende brief met bericht van ontvangst.
5. Op straffe van verval legt de gerechtsdeurwaarder, de schuldeiser of de overnemer, binnen vijf dagen vanaf de aanbieding aan het op het antwoordformulier vermelde adres van de ter post aangetekende brief met bericht van ontvangst die de opmerkingen van de schuldenaar bevat, ter griffie van de beslagrechter een afschrift van de berekening en van het gestandaardiseerd antwoordformulier met de opmerkingen van de schuldenaar neer.
De beslagrechter bepaalt dag en uur van het onderzoek en de regeling van de moeilijkheden, na de schuldeiser of de overnemer en de schuldenaar te hebben gehoord of opgeroepen.
De griffier roept de partijen op en verwittigt, in voorkomend geval, de instrumenterende gerechtsdeurwaarder.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen.
Zijn beschikking is niet vatbaar voor verzet of hoger beroep.
```

### protected-income-code-royal-decree-2006-07-04 p-f79da04446e805b5521cbadf (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Tekst
```

### protected-income-code-royal-decree-2006-07-04 p-7d031fe6973dd84dd1c9c912 (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Artikel 1. Teneinde te beantwoorden aan het bepaalde in artikel 1411bis, § 3, eerste lid, van het Gerechtelijk Wetboek, vermeldt de opdrachtgever de volgende codes in de overschrijvingsopdracht wanneer een bedrag bedoeld in de artikelen 1409, 1409bis en 1410 van hetzelfde Wetboek gecrediteerd wordt op een zichtrekening bij een kredietinstelling door middel van een overschrijving :
1° de drie tekens /A/ voor de bedragen beoogd in de artikelen 1409, § 1, en 1409bis van hetzelfde Wetboek;
2° de drie tekens /B/ voor de bedragen beoogd in de artikelen 1409, § 1bis, en 1410, § 1, van hetzelfde Wetboek;
3° de drie tekens /C/ voor de bedragen beoogd in artikel 1410, § 2, van hetzelfde Wetboek;
De letters A, B, C moeten steeds een hoofdletter zijn.
De opdrachtgever vermeldt de code, gevolgd door een spatie, in de eerste vakjes van de ruimte voor vrije mededelingen, voor enige andere mededeling.
```

### protected-income-code-royal-decree-2006-07-04 p-92a6634f1aa4fb02c991b4e3 (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 2. Teneinde te beantwoorden aan het bepaalde in artikel 1411bis, § 3, tweede lid, van hetzelfde Wetboek, deelt de opdrachtgever, ingeval hij niet de rekeninghouder is, de in artikel 1 bedoelde code mee aan de kredietinstelling overeenkomstig de door dit artikel bepaalde modaliteiten, wanneer een bedrag bedoeld in de artikelen 1409, 1409bis en 1410 van hetzelfde Wetboek in contanten wordt betaald op een zichtrekening bij een kredietinstelling. De kredietinstelling levert aan de opdrachtgever een document waarop de betaling en de meegedeelde code wordt vermeldt. De kredietinstelling vermeldt eveneens de code tegenover het gecrediteerde bedrag.
```

### protected-income-code-royal-decree-2006-07-04 p-d807ba2d8cb6bcddd5d22181 (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 3. Teneinde te beantwoorden aan het bepaalde in artikel 1411bis, § 2, tweede lid, van hetzelfde Wetboek, krijgen de bedragen, die de werkgever van de schuldenaar door middel van een overschrijving of in contanten betaalt op een zichtrekening van de schuldenaar, de code /A/. Het bepaalde in de artikelen 1 en 2 is van overeenkomstige toepassing.
```

### protected-income-code-royal-decree-2006-07-04 p-11a36fafd1f77dd5ebcd1f1b (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 4. Op 1 januari 2007 treden in werking :
1° de artikelen 4 tot 8 van de wet van 27 december 2005 houdende diverse bepalingen;
2° dit besluit.
```

### protected-income-code-royal-decree-2006-07-04 p-d0913673003060d6c5d68ba5 (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 5. <ingevoegd bij KB 2006-12-13/38, art. 3, 002; Inwerkingtreding : 01-01-2007> Onze Minister van Justitie is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 4 juli 2006.
ALBERT
Van Koningswege :
De Minister van Justitie,
Mevr. L. ONKELINX.
```

### protected-income-code-royal-decree-2006-07-04 p-1ea3632910de7047a6b9c9be (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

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
Dossiernummer : 2006070432
Naar boven
Naar boven
```

### protected-income-code-royal-decree-2006-07-04 p-f4f9245b1260408373440ad2 (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Titel
2006009525
4 JULI 2006. - Koninklijk besluit houdende uitvoering van het artikel 1411bis, § 2 en § 3, van het Gerechtelijk Wetboek en tot vaststelling van de inwerkingtreding van de artikelen 4 tot 8 van de wet van 27 december 2005 houdende diverse bepalingen.
Bron: Justitie
Publicatie: 14 juli 2006
Nummer: 2006009525
bladzijde: 35379
Dossiernummer: 2006-07-04/32
Inwerkingtreding : 1 januari 2007
1 uitvoeringbesluit
```

### protected-income-code-royal-decree-2006-07-04 p-cc091d9cf916bf43a1c0d66e (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Inhoudstafel
```

### labour-act-1971 p-ad623f544f59068205dde56b (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-35f4a1c8-19bc-40e0-a120-f16e7dff71eb, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-35f4a1c8-19bc-40e0-a120-f16e7dff71eb, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b; excerpt; retrieve the complete passage with source.passages)

```text
[... 1551 characters before]
we uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreglement, kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week. Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week.
De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Nadien moet het door de werkgever worden bewaard gedurende een periode van 5 jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Na akkoord van de werkgever bepaalt een overeenkomst tussen werkgever en werknemer de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid die tijdens de arbeidsregeling, bedoeld in dit artikel, van toepassing zijn. De overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke de arbeidsregeling, bedoeld in dit artikel, wordt toegepast zonder de maximale duur van zes maanden bedoeld in het tweede lid te overschrijden. Deze overeenkomst wordt schriftelijk gesloten, ten laatste op het ogenblik waarop de werknemer begint te werken in de arbeidsregeling die op grond van dit artikel wordt ingevoerd.
Een afschrift van de overeenkomst bedoeld in het vierde lid wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in het vierde lid, of een afschrift ervan, moet zich, gedurende de periode waarop ze betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende een periode van 5 jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum.
De werkgever die weigert in te gaan op het verzoek, bedoeld in het tweede lid, moet deze weigering binnen de maand schriftelijk motiveren en aan de werknemer bezorgen.
§ 2. Het verzoek van de werknemer, bedoeld in § 1, tweede lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever.
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-35f4a1c8-19bc-40e0-a120-f16e7dff71eb, lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-c3741880a08baa1469c4a2ee (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-35f4a1c8-19bc-40e0-a120-f16e7dff71eb, lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9)

```text
Art. 20ter. [1 § 1. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat.
Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest, zonder afbreuk te doen aan een effectieve arbeidsorganisatie.
§ 2. De collectieve arbeidsovereenkomst of, in voorkomend geval, het arbeidsreglement vermelden minstens :
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;
2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;
3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt. De dagelijkse arbeidsduur kan negen uur niet overschrijden;
4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;
5° het aantal uren dat meer of minder werd gepresteerd dan de gemiddelde wekelijkse arbeidsduur en dat op het einde van de referteperiode het voorwerp kan uitmaken van een overdracht, zonder dat dit aantal hoger mag zijn dan twaalf uren.
De twaalf uren bedoeld in de bepaling onder 5° kunnen worden verhoogd bij collectieve arbeidsovereenkomst.
§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;
§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken, zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode.
§ 5. Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :
- de identiteit van de werknemer;
- per dag de duur van zijn arbeidsprestaties;
- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes.
Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning.
De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben.
De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode bedoeld in § 2, 1°, op basis van een glijdend rooster, meer of minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur van het glijdend rooster.]1
----------
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (cited by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-56896541c7333c44d793c993 (cited by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-db446cc7-9391-4144-9873-c8fdbe55272a)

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
Dossiernummer : 1971031602
Naar boven
Naar boven
```

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Titel
1971031602
16 MAART 1971. - Arbeidswet(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 30 maart 1971
Nummer: 1971031602
bladzijde: 3931
Dossiernummer: 1971-03-16/02
Inwerkingtreding : 9 april 1971
Erratum :Publicatie van 12 oktober 1971, nummer 1971031605, ERRATUM
50 gearchiveerde versies
586 uitvoeringbesluiten
```

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### labour-act-1971 p-fc1c4325b62d3bf7b7bdc380 (context by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Art. 14.§ 1.In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld.
Nochtans kan de Koning in bepaalde gemeenten :
1° deze tewerkstelling op zondag verbieden of de duur ervan beperken;
2° deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen.
§ 2. [1 In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar.
De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1
----------
(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>
```

### labour-act-1971 p-9489352f5707f2246a382bf7 (context by lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Art. 19bis. <W 1985-01-22/30, art. 145, 002> De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd.
```

### labour-act-1971 p-436105e921b38c5a30d79880 (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-0edf69d42f51f0d2803f1d5b (cited by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 6. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder :
" kinderen " : minderjarigen beneden 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht.
Onderafdeling 2. - Verbod van kinderarbeid.
```

### labour-act-1971 p-0e1bab590e7724cb8fa67aa9 (cited by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 7.1. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden kinderen arbeid te doen of laten verrichten of enige werkzaamheid buiten het kader van hun opvoeding of vorming te doen of laten uitvoeren.
2. Het is in ieder geval verboden kinderen enige werkzaamheid te doen of laten uitvoeren die een nadelige invloed kan hebben op de ontwikkeling van het kind op pedagogisch, intellectueel of sociaal vlak, zijn fysieke, psychische of morele integriteit in gevaar brengt of die schadelijk is voor enig aspect van zijn welzijn.
Onderafdeling 3. - Individuele afwijking.
```

### labour-act-1971 p-1c1aa5f9cdfd7bbb7db4ce61 (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 7.2. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Individuele afwijkingen van het verbod van het doen of laten uitvoeren van werkzaamheden door kinderen kunnen enkel worden toegestaan voor de medewerking van kinderen :
1.1. als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard, zoals onder andere :
a) toneel, opera, operette, ballet of circus;
b) dans-, muziek- of zangwedstrijden of enige andere podiumwedstrijd of -activiteit;
1.2. als acteur, figurant, zanger, muzikant of model aan beeld- of klankregistraties of rechtstreekse uitzendingen voor radio of televisie, al dan niet voor reclamedoeleinden;
1.3. als figurant of model aan fotosessies, al dan niet voor reclamedoeleinden;
1.4. als model of figurant aan modeshows en voorstellingen van collecties klederen.
2. De Koning kan, bij een in Ministerraad overlegd besluit, de opsomming van de gevallen waarin individuele afwijkingen kunnen worden toegestaan beperken of uitbreiden.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### labour-act-1971 p-1e130b79a7a83599013f3b5a (cited by lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9)

```text
(1)<Ingevoegd bij W 2017-03-05/03, art. 68, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-ee216fdfa4c29a5937de6588 (context by lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9)

```text
Art. 20quater. [1 § 1. Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst, bedoeld in het tweede lid, 2°, volgens de voorschriften bepaald in paragraaf 5, een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Voor de toepassing van dit artikel wordt verstaan onder:
1° wisselend weekregime: een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week, teneinde de normale wekelijkse arbeidsduur gemiddeld na te leven. In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken tijdens dewelke de normale wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
2° cyclus: de opeenvolging van dagelijkse werkroosters in een vaste volgorde die bepaald wordt in een schriftelijke overeenkomst tussen de werkgever en werknemer en waarvan de prestaties zich situeren binnen het kader dat voor de toepassing van het wisselend weekregime is vastgesteld in het arbeidsreglement;
3° week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag.
§ 2. In afwijking van paragraaf 1, tweede lid, 1°, en ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken. In dergelijk geval zal de normale wekelijkse arbeidsduur gemiddeld nageleefd moeten worden tijdens deze cyclus van vier weken. Deze afwijking dient het voorwerp uit te maken van een geschreven en gemotiveerd verzoek vanwege de werknemer waarin de onvoorzienbare gebeurtenis in diens hoofde opgenomen is en van een schriftelijke overeenkomst tussen de werkgever en de werknemer die als bijlage gaat bij de overeenkomst bedoeld in paragraaf 1, tweede lid, 2°. Deze overeenkomst vermeldt de overeengekomen cyclus gespreid over een periode van vier opeenvolgende weken, alsook de periode gedurende welke deze van toepassing is en moet uiterlijk worden afgesloten op het ogenblik dat de werknemer begint te werken in het kader van deze afwijking.
§ 3. Het arbeidsreglement vermeldt minstens het volgende:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
5° de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden.
§ 4. De werkgever die weigert in te gaan op het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, moet deze weigering schriftelijk motiveren en binnen de maand aan de werknemer bezorgen.
§ 5. Indien de werkgever ingaat op het verzoek van de werknemer, wordt de schriftelijke overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, uiterlijk gesloten op het tijdstip waarop de werknemer de arbeidsprestaties binnen de in het kader van het wisselend weekregime overeengekomen cyclus aanvangt. Deze overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke het wisselend weekregime wordt toegepast, zonder de maximale duur van zes maanden, bedoeld in paragraaf 1, eerste lid, te overschrijden.
Bij toepassing van een wisselend weekregime moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint.
De werknemer heeft het recht om het wisselend weekregime vroegtijdig stop te zetten ten einde zijn oorspronkelijke arbeidsregeling te hervatten, mits hij de werkgever hiervan twee weken voor de start van een nieuwe cyclus op de hoogte brengt.
§ 6. Het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet het door de werkgever worden bewaard gedurende vijf jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Een afschrift van de overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, of een afschrift ervan, moet zich, gedurende de periode waarop zij betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende vijf jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum.
Indien de partijen overeengekomen zijn om een aangepast weekregime toe te passen als bedoeld in paragraaf 2, moet de overeenkomst bedoeld in paragraaf 2 of een afschrift ervan, zich bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd in uitvoering van artikel 15 van voormelde wet van 8 april 1965 gedurende de hele periode tijdens dewelke deze van toepassing is. Nadien moet zij gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop de erin opgenomen uurroosters niet langer van toepassing zijn.
```

### labour-act-1971 p-203d21970c6b22301ebedd20 (context by lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7)

```text
Art. 45. (opgeheven) <W 1995-04-03/44, art. 8, 014; Inwerkingtreding : 15-05-1995>
HOOFDSTUK IVbis. [1 - Bescherming van de werkneemster en de werknemer die een vruchtbaarheidsbehandeling of een programma van medisch begeleide voortplanting volgt.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 2, 048; Inwerkingtreding : 28-04-2024>
```

### labour-act-1971 p-749285490916bb6982d3e34d (cited by lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7)

```text
Art. 45/1. [1 Behalve om redenen die geen verband houden met de afwezigheid van de werknemer of de werkneemster om een vruchtbaarheidsbehandeling of een programma voor medisch begeleide voortplanting als bepaald in artikel 2 van de wet van 6 juli 2007 betreffende de medisch begeleide voortplanting en de bestemming van de overtallige embryo's en de gameten te volgen, mag de werkgever bij wie de werkneemster of de werknemer die een vruchtbaarheidsbehandeling of een programma voor medisch begeleide voortplanting volgt in dienst is, geen handeling verrichten die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking, vanaf het ogenblik dat hij daarvan via een medisch attest in kennis wordt gesteld, tot het verstrijken van een termijn van twee maanden.
Het bestaan van dergelijke redenen moet door de werkgever worden bewezen. Zo de werkneemster of de werknemer daarom verzoekt, stelt de werkgever haar of hem daarvan schriftelijk in kennis.
Indien de tot staving van het ontslag ingeroepen reden niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werkneemster of werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen die aan de werkneemster of de werknemer zijn verschuldigd in geval van verbreking van de arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 1, 048; Inwerkingtreding : 28-04-2024>
HOOFDSTUK V. - Algemene bepalingen.
Afdeling 1. - Schorsing van de toepassing van de wet.
```

### labour-act-1971 p-6a2b66894f96f54910a726e9 (context by lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7)

```text
Art. 46. De Koning kan de toepassing van de bepalingen van hoofdstuk III, afdeling 2, die de arbeidsduur betreffen, alsmede van artikel 37, geheel of gedeeltelijk schorsen:
1° in geval van oorlog of bij gebeurtenissen die een gevaar opleveren voor 's lands veiligheid;
2° om economische redenen van nationale aard, op eensluidend advies van de Nationale Arbeidsraad.
Afdeling 2. - Advies.
```

### labour-act-1971 p-24b8107523ffe4cde0dd8232 (context by lk-c2a07cea-bd53-4ccc-853c-c4f49ecbea73)

```text
Art. 40.(Behalve om redenen die vreemd zijn aan de lichamelijke toestand als gevolg van de zwangerschap of van de bevalling, mag een werkgever die een zwangere werkneemster tewerkstelt, geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking vanaf het ogenblik waarop hij werd ingelicht omtrent de zwangerschap tot een maand na het einde van de postnatale rustperiode, de periode van acht weken gedurende dewelke de werkneemster in voorkomend geval haar verlofdagen van postnatale rust moet opnemen inbegrepen.) <W 2008-12-22/32, art. 130, 027; Inwerkingtreding : 01-04-2009; zie ook art. 132>
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. (Op verzoek van de werkneemster stelt de werkgever haar er schriftelijk van in kennis.) <W 1995-04-03/44, art. 2, 014; Inwerkingtreding : 10-05-1995>
(Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen aan de werkneemster verschuldigd in geval van verbreking van de arbeidsovereenkomst.) <W 1995-04-03/45, art. 1, 013; Inwerkingtreding : 20-05-1995>
[1 Voor de toepassing van dit artikel wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 4, 046; Inwerkingtreding : 10-11-2022>
```

### labour-act-1971 p-0465b9ea7747191e34329882 (cited by lk-c2a07cea-bd53-4ccc-853c-c4f49ecbea73)

```text
Art. 40bis. [1 § 1. Wanneer de werkneemster wiens werkgever op de hoogte is van haar zwangerschap of bevalling, haar arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of dienstbetrekking voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de zwangerschap of bevalling.
Op verzoek van de werkneemster stelt de werkgever haar schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de zwangerschap of de bevalling.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking niet vreemd is aan de zwangerschap of de bevalling, of bij ontstentenis van reden, zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
§ 2. Wanneer de werknemer die zijn werkgever in kennis heeft gesteld van de omzetting van het moederschapsverlof bedoeld in artikel 39, zesde lid, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of dienstbetrekking voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het omgezet moederschapsverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de opname van het omgezet moederschapsverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking niet vreemd is aan de opname van het omgezet moederschapsverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
§ 3. Voor de toepassing van dit artikel wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]1
----------
(1)<Ingevoegd bij W 2022-10-07/08, art. 5, 046; Inwerkingtreding : 10-11-2022>
```

### labour-act-1971 p-334bcb8a1bdca3ad7ce53505 (context by lk-c2a07cea-bd53-4ccc-853c-c4f49ecbea73)

```text
Art. 41. <W 1995-04-03/44, art. 3, 014; Inwerkingtreding : 15-05-1995> Voor alle werkzaamheden waarbij zich een specifiek risico kan voordoen van blootstelling aan agentia, procédés of arbeidsomstandigheden, inzonderheid deze waarvan de lijst is vastgesteld door de Koning, evalueert de werkgever de aard, de mate en de duur van deze blootstelling ten einde ieder risico voor de veiligheid of de gezondheid, alsmede iedere terugslag op de zwangerschap of de lactatie van de werkneemster alsmede de gezondheid van het kind te beoordelen en teneinde vast te stellen welke algemene maatregelen moeten worden genomen.
De diensten waaraan met toepassing van de wet van 10 juni 1952 betreffende de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen opdrachten inzake arbeidsveiligheid en -gezondheid zijn toevertrouwd worden betrokken bij de in het eerste lid bedoelde evaluatie.
De Koning bepaalt de voorwaarden en de nadere regels volgens welke de in dit artikel bedoelde evaluatie gebeurt.
```

### labour-act-1971 p-5b67f18852dfb00ca8b013dd (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 8.[1 De jeugdige werknemers mogen geen ondergrondse arbeid verrichten in mijnen, groeven en graverijen.]1
De Koning kan het verrichten van ondergrondse arbeid die niet in de mijnen, graverijen en groeven wordt verricht, aan jeugdige werknemers verbieden, of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 115, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-9b2d06475906bdde298fe879 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 9. Jeugdige werknemers mogen geen arbeid verrichten die hun krachten te boven gaat, hun gezondheid bedreigt of hun zedelijkheid in gevaar brengt. De Koning kan bepalen welke arbeid in elk geval als zodanig moet worden aangemerkt.
```

### labour-act-1971 p-c41018141022578d322ead46 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-a456173ae86363327de67984 (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 7.15. [1 In afwijking van artikel 7.1.1 mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt.
Wanneer in toepassing van dit artikel arbeid wordt verricht door minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, moeten de volgende arbeids- en tewerkstellingsvoorwaarden worden nageleefd:
1° de arbeidsduur is beperkt tot 2 uur per schooldag en 12 uur per week voor arbeid buiten schooltijd tijdens de schoolperiode; in geen geval mag per dag langer dan 8 uur worden gewerkt.
Tijdens een periode van minstens een week zonder schoolactiviteit mag acht uur per dag en veertig uur per week gewerkt worden.
Wanneer de betrokken minderjarige bij meerdere werkgevers in dienst is, worden de arbeidsdagen en arbeidsuren bij elkaar opgeteld;
2° het is verboden om de betrokken minderjarige overwerk te doen verrichten;
3° het is verboden om de betrokken minderjarige arbeid te laten verrichten tussen 20 uur en 6 uur;
4° de betrokken minderjarige mag niet meer dan vier en een half uur ononderbroken arbeid verrichten. Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen;
5° de tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste veertien opeenvolgende uren rust bestaan;
6° het is verboden om de betrokken minderjarige te werk te stellen op zon- of feestdagen;
7° buiten de zondagsrust moet aan de betrokken minderjarige een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>
Afdeling 2. _ Verbod om bepaalde arbeid te verrichten.
```


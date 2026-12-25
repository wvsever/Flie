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
  "seconds": 15.5,
  "detail": "run by the remote factory executor at b52a12575c4cbe4143df14732ad8348bc4f14f62"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.0,
  "detail": "run by the remote factory executor at b52a12575c4cbe4143df14732ad8348bc4f14f62"
 }
]
```

## lk-023ac60b-e625-4a63-b283-42f4746ff94f

- inputSha256: `58b958f708d923146844902a79f11f43580bde0413330e5e000c2c616c0dbf90`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-7eb1199216a753d7f235b582 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-1ebc83d321beb25e785d3f86 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-d27c977a2832a0bf3b76b3ec (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-adbdf462562092fc5e906909 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-023ac60b-e625-4a63-b283-42f4746ff94f","kind":"obligation","title":"Brussels Planning Code art. 98 § 1: no one may, without a prior written and express urban planning permit, build or place fixed installations, alter an existing building (other than conservation and maintenance work), lay out or change the profile of a road, demolish, rebuild, change the designated use or a listed use, significantly change the soil relief, fell tall trees, habitually use land for storing materials or waste, work on protected heritage or change the number of dwellings","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"Niemand mag zonder voorafgaande schriftelijke en uitdrukkelijke [6 stedenbouwkundige]6 vergunning [6 die is afgeleverd overeenkomstig de bepalingen van onderhavig Wetboek]6 :\n1° bouwen, een grond gebruiken voor het plaatsen van één of meer vaste inrichtingen, reclame-inrichtingen en uithangborden inbegrepen;"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"verbouwen van een bestaand bouwwerk met uitzondering van instandhoudings- en onderhoudswerken; onder verbouwen wordt verstaan de wijziging - binnen of buiten - van een gebouw, kunstwerk of een inrichting, door onder meer toevoeging of afschaffing van een plaats, een dak, [1 wijziging van het uitzicht van het bouwwerk]1 of het gebruik van andere materialen, zelfs als deze werken de omvang van het bestaande gebouw niet wijzigen;"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"aanleg of het profiel van een weg wijzigen;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"een bouwwerk afbreken;"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"het reliëf van de bodem aanzienlijk wijzigen;"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"hoogstammige bomen vellen, verplaatsen of ze onderwerpen aan elke ingreep die de overleving van de bomen in het gedrang kan brengen. De Regering bepaalt wat in de zin van deze bepaling moet worden verstaan onder \" hoogstammige boom \";"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"een grond gewoonlijk gebruiken voor :\na) het opslaan van één of meer gebruikte voertuigen, van schroot, van materialen of afval;"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"handelingen en werken ondernemen of laten ondernemen voor de restauratie, de uitvoering van opgravingen of wijziging van het uitzicht van delen of van het geheel van een goed dat is beschermd of ingeschreven op de bewaarlijst, of waarvoor de inschrijvings- of beschermingsprocedure geopend is of over te gaan tot het verplaatsen van een dergelijk goed."},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d27c977a2832a0bf3b76b3ec","quote":"het aantal woningen in een bestaand bouwwerk wijzigen."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"wijzigen, zelfs als deze wijziging geen werken vereist, voor het geheel of een deel van een bebouwd of onbebouwd goed, van :\na) de bestemming ervan, d.w.z. de functie waarvoor het goed moet worden gebruikt volgens de bouwvergunning of de stedenbouwkundige vergunning die erop betrekking heeft. Bij ontstentenis van een vergunning of inlichtingen dienaangaande in de vergunning, is de bestemming die welke aan het goed werd gegeven door de plannen waaraan titel II van het Wetboek verordenende waarde toekent;"},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"onder bouwen en plaatsen van vaste inrichtingen wordt verstaan het oprichten van een gebouw of een kunstwerk of het plaatsen van een inrichting, zelfs uit niet duurzame materialen, die in de grond is ingebouwd, op de grond of op een bestaand bouwwerk is bevestigd of op de grond steun vindt ten behoeve van de stabiliteit en bestemd is om ter plaatse te blijven staan, al kan zij ook uit elkaar genomen of verplaatst worden;"},{"id":"e12","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"herbouwen;"},{"id":"e13","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1ebc83d321beb25e785d3f86","quote":"het gebruik ervan, in de gevallen waarvan de Regering de lijst heeft opgesteld teneinde de verenigbaarheid van het geplande gebruik met de omgeving te controleren. Het gebruik betreft, binnen de bestemming bedoeld in het vorige punt, de welbepaalde activiteit die wordt uitgevoerd in of op het goed."},{"id":"e14","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d27c977a2832a0bf3b76b3ec","quote":"(6)<ORD 2017-11-30/19, art. 78, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Anyone, including the building owner and a contractor who carries out or has works carried out (\"ondernemen of laten ondernemen\" for heritage works).","evidenceIds":["e1","e8"]},"action":{"text":"Must hold a prior, written and express urban planning permit before carrying out any of the acts and works listed in art. 98 § 1.","evidenceIds":["e1"]},"conditions":[{"text":"Building and placing fixed installations, including advertising installations and signs; 'building' covers any structure fixed to or resting on the ground and intended to stay, even if made of non-durable materials or removable.","evidenceIds":["e1","e11"]},{"text":"Altering an existing building inside or outside, including adding or removing a room or roof, changing its appearance or using other materials, even without changing its volume.","evidenceIds":["e2"]},{"text":"Laying out or changing the profile of a road; demolishing a building; rebuilding.","evidenceIds":["e3","e4","e12"]},{"text":"Significantly changing the soil relief; felling, moving or endangering tall trees (as defined by the Government).","evidenceIds":["e5","e6"]},{"text":"Habitually using land to store used vehicles, scrap, materials or waste.","evidenceIds":["e7"]},{"text":"Restoration, excavation or change of appearance of a protected or listed property, or one in the protection procedure.","evidenceIds":["e8"]},{"text":"Changing the number of dwellings in an existing building; changing, even without works, the designated use (the function under the building or planning permit or, failing that, under the plans) or, in the cases listed by the Government, the use (the specific activity carried out within that designated use).","evidenceIds":["e9","e10","e13"]}],"exceptions":[{"text":"Conservation and maintenance work (instandhoudings- en onderhoudswerken) is excluded from 'altering'.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Paragraph 2 of the same article lets the Government list minor works exempt from a permit (separate proposition lk-dd05f7d5). That list, the government decree of 13 November 2008, is archived as source brussels-permit-architect-exemption-decree-2008-11-13 and was not re-read for this proposition. Deforestation (7°), changing the silhouette of a listed tree (8°/1), protected vegetation (9°) and parking and caravans (10° b and c) are in the passage but not quoted.","Whether a given job needs a permit depends on the exemption decree, plans, regulations and heritage status; Flie must not decide that a job is permit-free. A site record could hold the permit reference before works start.","Most of the wording was amended by the ordinance of 30 November 2017 (in force 1 September 2019); the change-of-appearance words in 2° and 12° (number of dwellings) come from the ordinance of 14 May 2009 (in force 1 January 2010), per the Justel notes.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e14"],"note":"Start that Justel shows for Art. 98 § 1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. Parts of it are older (1 January 2010 or original). The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0ab0bfaa-9cee-40e7-86a7-0d0755f808f0

- inputSha256: `e66260a9a9cecc6e2859fcc24e53a6a70fd2eee6f2edd0bb057ee570bfed2ea4`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-adbdf462562092fc5e906909 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-5b08f6d9f35ba75000d0b13d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-4a28efb6188f1464ccc075eb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ab0bfaa-9cee-40e7-86a7-0d0755f808f0","kind":"financial","title":"Brussels Planning Code art. 100 §§ 1-2: the college of mayor and aldermen, the delegated official and the Government may attach urban planning charges (stedenbouwkundige lasten) to a permit, with the financial guarantees needed for their execution: free construction or renovation of roads, green spaces, public buildings, utilities or housing, or a sum of money instead; the charges are stated in the permit","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5b08f6d9f35ba75000d0b13d","quote":"Het college van burgemeester en schepenen, de gemachtigde ambtenaar [1...]1 en de Regering kunnen, in naleving van het evenredigheidsbeginsel, aan de afgifte van de vergunningen lasten verbinden die zij aan de aanvrager menen te moeten opleggen. Deze lasten bevatten onder meer, buiten de nodige financiële waarborgen voor de uitvoering ervan, de kosteloze verwezenlijking, verbouwing of renovatie van wegen, groene ruimten, openbare gebouwen, nutsvoorzieningen en woongebouwen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5b08f6d9f35ba75000d0b13d","quote":"Zij kunnen, in de plaats van of als aanvulling op de uitvoering van de hogerop vermelde lasten en met inachtneming van het evenredigheidsbeginsel, de afgifte van de vergunning afhankelijk maken van een storting van een geldsom tot financiering van handelingen en werken die zij bepalen en die de verwezenlijking, de verbouwing en de renovatie van wegen, groene ruimten, openbare gebouwen, nutsvoorzieningen of woningen tot doel heeft."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5b08f6d9f35ba75000d0b13d","quote":"De lasten worden vermeld in de stedebouwkundige vergunning."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5b08f6d9f35ba75000d0b13d","quote":"De Regering kan de financiële waarborgen vaststellen die opgelegd worden om de uitvoering van de stedenbouwkundige lasten te garanderen, het bedrag ervan en de regels betreffende hun samenstelling en vrijmaking, alsook wat er met de lasten gebeurt in het geval dat de vergunning wordt overgedragen, de garanties waarvoor de partij die de vergunning overdraagt borg blijft staan ten aanzien van de vergunnende overheid en de gevallen waarin de garanties van rechtswege toekomen aan de vergunnende overheid."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5b08f6d9f35ba75000d0b13d","quote":"Er wordt een voor het publiek toegankelijk en door het bestuur beheerd register van de stedenbouwkundige lasten opgericht."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-5b08f6d9f35ba75000d0b13d","quote":"(2)<ORD 2010-05-06/05, art. 4, 006; Inwerkingtreding : 19-05-2010>"}],"actor":{"text":"Permitting authorities; the permit applicant/holder who bears the charges.","evidenceIds":["e1"]},"action":{"text":"May attach charges to the permit, in line with proportionality, including financial guarantees and the free construction, alteration or renovation of public infrastructure, or a payment of money instead of or in addition to them.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The charges must be stated in the urban planning permit.","evidenceIds":["e3"]},{"text":"The Government may set the financial guarantees, their amount, constitution and release, and what happens on transfer of the permit.","evidenceIds":["e4"]},{"text":"§ 4: a public register of urban planning charges is kept by the administration.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Under art. 101 § 1 failure to carry out imposed charges is also a ground for the permit to lapse (separate proposition). Amounts and cases of compulsory charges are in a government decree not read here. Art. 112 (p-cfc6e5f0e44172728999a86c) has the parallel rule for subdivision permits.","Mainly a developer or owner obligation; a contractor is concerned where it is the permit holder or the charges are works it executes.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-19","evidenceIds":["e6"],"note":"Start that Justel shows for Art. 100 § 2 of the Brussels Planning Code (CoBAT/BWRO) on financial guarantees, changed by the ordinance of 6 May 2010: the latest start among the quoted parts. The changes of 2013 and of 1 September 2019 in the same article concern other paragraphs, which the record does not state. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-14f48186-3d96-4960-8e1f-f030e843d6c8

- inputSha256: `6ee84310ea8fe829cf8a7ed72d5cb38f06567596f30b35460706d8622405d176`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-725393f63737a115a2e2d6b6 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-94a9105c87b7c77cfb1a4db6 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-fb315d43a5e8faecf09c0c46 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-2c5890565f28d0e208021f5d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-5f9d7dd184854ffa8b4e337b (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ba07a35df2e7beff7df81491 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ea2542d610460097593de8f0 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-ffd356074a94e32e196a4d7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14f48186-3d96-4960-8e1f-f030e843d6c8","kind":"exception","title":"Brussels CoBAT art. 245 § 3, fourth paragraph: after the Government declares an extension of archaeological surveys or excavations of public utility, urban planning or subdivision permits whose execution threatens to destroy the archaeological goods in whole or in part are suspended during the additional surveys or excavations or for the duration of the procedure to list or protect the site, and they lapse when the site is listed or protected; damage from the suspension or lapse must be compensated (art. 247)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94a9105c87b7c77cfb1a4db6","quote":"De stedenbouwkundige vergunningen of verkavelingsvergunningen waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, worden opgeschort tijdens de aanvullende peilingen of opgravingen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervallen zij."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94a9105c87b7c77cfb1a4db6","quote":"Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder § 2 bedoelde verrichtingen te verlengen, voor periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-2c5890565f28d0e208021f5d","quote":"Schade voortvloeiend uit bij toepassing van de artikelen 244, 245, § 3, en 246, § 2, van openbaar nut verklaarde archeologische opgravingen en peilingen of uit het opschorten en het vervallen van de in de artikelen 245, § 3, en 246, § 3, bedoelde stedenbouwkundige vergunning of verkavelingsvergunning moet worden vergoed."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-2c5890565f28d0e208021f5d","quote":"De Regering bepaalt de vergoeding, en kent ze toe nadat de reclamant het bewijs van de opgelopen schade geleverd heeft."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-ea2542d610460097593de8f0","quote":"Inwerkingtreding : 5 juni 2004"}],"actor":{"text":"Holder of an urban planning or subdivision permit whose execution threatens the archaeological goods found; the contractor executing it.","evidenceIds":["e1"]},"action":{"text":"The permit is suspended, so the works it authorises cannot be carried out under it, during the additional surveys or excavations or the listing or protection procedure; it lapses if the site is listed or protected.","evidenceIds":["e1"]},"conditions":[{"text":"Only permits whose execution threatens the full or partial destruction of the archaeological goods.","evidenceIds":["e1"]},{"text":"Follows a Government decision declaring of public utility the extension of the operations, for additional surveys or excavations and/or to start the listing or protection procedure of the site.","evidenceIds":["e2"]},{"text":"Damage resulting from the suspension or lapse of the permit must be compensated; the Government sets and grants the compensation once the claimant has proven the damage (art. 247).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Suspended during the additional surveys or excavations or for the duration of the listing or protection procedure; lapse on listing or protection of the site.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Art. 245 carries no amendment note in the consolidation. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The article states the suspension and lapse without requiring a separate decision; how the permit holder learns of them is through the notice of the Government decision (record lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6). Damage from the suspension or lapse must be compensated; the Government sets and grants the compensation once the claimant proves the damage (art. 247); implementing rules were not read. Art. 101 suspends the permit's own lapse period while the permit is suspended (record lk-20f7ec38-d913-4036-8706-0a565ddbb74e; not re-read for this record).","Chance finds during works follow art. 246 instead (record lk-665cc7d6-cf86-4002-9656-25239d64fd12 for the finder's report; not re-read for this record).","LR5 improvement 2026-12-16: split from the compound record lk-2ad7c532-8559-4778-bba3-cda998627889, which two blind Opus initial reviews (run-lr5-opus-w20-d51c-a and -b) (package lp-d51c468f27996c4bd92aa56e) found bundled separate rules; this record states the art. 245 § 3 suspension and lapse of permits threatening the archaeological goods, with the art. 247 compensation. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2004-06-05","evidenceIds":["e5"],"note":"Entry into force that the Justel header shows for the Brussels Planning Code (CoBAT/BWRO) of 9 April 2004. Arts. 245 and 247 carry no amendment marker, so they are read as original text. The Code brought together older ordinances, so the rule may be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2ad7c532-8559-4778-bba3-cda998627889","evidenceIds":["e1"],"note":"Atomic successor: art. 245 § 3, fourth paragraph (suspension and lapse of the permit), with art. 247 compensation."}]}
```

## lk-1846c63d-bf60-4aad-995c-900348398241

- inputSha256: `832b5b217ee1036bfee7e9352285a103466d38b7da1c124a5e56f1d5ea94b9b1`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-88820ae825fec67b1aa6d638 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-29a4cff3653c13acc403a7fa (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-86422369fef190411ea81fc5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1846c63d-bf60-4aad-995c-900348398241","kind":"deadline","title":"Brussels Planning Code art. 157 § 1: a permit issued by the college of mayor and aldermen may only be used if the delegated official has not notified a reasoned suspension within twenty days of its notification (for a mixed project, counted from the end of the art. 101 § 7 suspension); this text must be stated in the permit","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29a4cff3653c13acc403a7fa","quote":"Van de met toepassing van [2 artikel 156]2 afgegeven vergunning mag gebruik worden gemaakt indien de gemachtigde ambtenaar binnen twintig dagen te rekenen vanaf de kennisgeving ervan, geen met redenen omklede beslissing tot schorsing van de vergunning ter kennis van de aanvrager heeft gebracht."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29a4cff3653c13acc403a7fa","quote":"De in het eerste lid bedoelde termijn begint te lopen op de dag waarop de schorsing bedoeld in [2 artikel 101, § 7]2 opgeheven wordt."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29a4cff3653c13acc403a7fa","quote":"De tekst van het eerste lid moet in de vergunning worden opgenomen."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29a4cff3653c13acc403a7fa","quote":"(2)<Ingevoegd bij ORD 2017-11-30/19, art. 140, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Holder of an urban planning permit issued by the college of mayor and aldermen (and a contractor engaged to execute it).","evidenceIds":["e1"]},"action":{"text":"May not use the permit (start the works) until twenty days after its notification have passed without a reasoned suspension decision of the delegated official.","evidenceIds":["e1"]},"conditions":[{"text":"For a mixed project the twenty days start when the art. 101 § 7 suspension (pending final environmental permit) is lifted.","evidenceIds":["e2"]}],"timing":[{"text":"Twenty days from notification of the permit.","evidenceIds":["e1"]},{"text":"The permit must reproduce this rule.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Combined with art. 194/2 (notice to the municipality and delegated official at least eight days before starting, separate proposition), a site planner could show the earliest start date; it should use the permit's own notification date and not assume the absence of a suspension.","Permits issued by the delegated official or the Government are not covered by this article.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e4"],"note":"Start that Justel shows for Art. 157 § 1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. An earlier wording may have applied before. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54

- inputSha256: `d779575d67a9fe17c9bee46777694042f77b810ffb3d7db753010b3600c14963`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-2990ba9189feb9dae10cdd1e (context), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context), brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54","kind":"exception","title":"Brussels LEZ decree of 25 January 2018 art. 5 §§ 2-3 and art. 8 (consolidated to 9 July 2026): considering the nature, type or use of the vehicle, Brussel Fiscaliteit may grant a derogation giving LEZ access to, among others, vehicles used in emergencies or rescue work at the request of the fire service, police, army, civil protection or road authorities, vehicles specially equipped for maintenance and inspection of public-utility infrastructure and installations, exceptional transport with a valid permit, and mobile cranes; for these categories the derogation must be requested beforehand with an electronic form","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:"},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:"},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"8° de voertuigen die in noodsituaties of bij reddingswerken worden gebruikt op verzoek van de brandweer, de politie, het leger, de civiele bescherming of de wegenautoriteiten;\n9° de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;"},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"8° de voertuigen die in noodsituaties of bij reddingswerken worden gebruikt op verzoek van de brandweer, de politie, het leger, de civiele bescherming of de wegenautoriteiten;\n9° de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;"},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"11° uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;\n12° mobiele kranen, zoals bedoeld in artikel 1, § 1, 9 van het koninklijk besluit van 15 maart 1968;"},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"11° uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;\n12° mobiele kranen, zoals bedoeld in artikel 1, § 1, 9 van het koninklijk besluit van 15 maart 1968;"},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8."},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8."},{"id":"e11","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier."},{"id":"e12","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier."}],"actor":{"text":"Keepers of vehicles in the listed use categories, applying to Brussel Fiscaliteit.","evidenceIds":["e9","e10","e11","e12"]},"action":{"text":"May obtain LEZ access on a derogation granted by Brussel Fiscaliteit under the art. 8 procedure, without meeting the art. 5 § 1 Euro criteria.","evidenceIds":["e3","e4","e9","e10"]},"conditions":[{"text":"For a derogation under art. 5 § 2, 2°, 2°/1, 3°, 4° and 7° to 14° (so including 8°, 9°, 11° and 12°), and 1° for vehicles not registered in Belgium, the request is made beforehand with an electronic form to Brussel Fiscaliteit, on paper only in case of a technical problem or any other impediment to electronic communication.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Listed in art. 5 § 2 among others: 8° vehicles used in emergencies or rescue work at the request of the fire service, police, army, civil protection or road authorities; 9° vehicles specially equipped for maintenance and inspection of infrastructures and installations of general interest; 11° exceptional transport with a valid exceptional-transport permit from the competent authority; 12° mobile cranes as defined in art. 1, § 1, 9 of the royal decree of 15 March 1968.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e1","e2"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","The remaining derogation categories (campers, disability, carers, old-timers, markets, school transport, priority, military and agricultural vehicles, and the 18° transitional derogation) are not summarised here. The art. 8 procedure, deadlines and validity are in a separate proposition from the same batch.","'Specially equipped for the maintenance and inspection of infrastructures and installations of general interest' is not defined in the passage; whether a contractor's utility-works van qualifies is for Brussel Fiscaliteit to decide. Art. 1, § 1, 9 of the royal decree of 15 March 1968 was not read here; docs/legal-sources.md cites a mobile-crane definition in art. 1, § 2, 74 of that decree.","Flie could keep the derogation reference and expiry date of a fleet vehicle as company data and remind the office; it must not tell users a vehicle is admitted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-lez-decree-2018 now cite the fresh official Justel copy archived as brussels-lez-decree-2018-consolidated-2026-11, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-lez-decree-2018-consolidated-2026-11 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b

- inputSha256: `c036550322d96afd60d30abe13fe6f2ff205915be851918746c90f4b95196ae7`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-6824bbe639d1df3c541d2474 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-550b20685396844a876f436d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-059115d72cf63d9696d7f169 (context), brussels-lez-decree-2018-consolidated-2026-11/p-0201175b6ba69f80658a85c4 (context), brussels-air-climate-energy-code-2013/p-1477b75a5bf145cb2606f0dc (context), brussels-air-climate-energy-code-2013/p-81a1b3e07d000963097c155b (cited), brussels-air-climate-energy-code-2013/p-d13143edbf86ea94470ccf25 (context), brussels-lez-postponement-ordinance-2024-10-17/p-877546c31862994a74bdc3ec (context), brussels-lez-postponement-ordinance-2024-10-17/p-499b552dfe31a0d2e8662ddf (cited), brussels-lez-postponement-ordinance-2024-10-17/p-9d255a26f8fabfe444bfeeb7 (cited), brussels-lez-postponement-ordinance-2024-10-17/p-55525d5a8dae4508ffb033e6 (context), constitutional-court-2025-174/p-65a3e5b300cb4a38a3d961ec (context), constitutional-court-2025-174/p-dd1f8558cdecd411b99ba9a9 (cited), constitutional-court-2025-174/p-395aca3b886c5ccf844cb3b5 (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b","kind":"exception","title":"Brussels LEZ decree of 25 January 2018 art. 20 (consolidated to 9 July 2026): no administrative fine is imposed during the transition periods; for vehicles excluded by the tightened criteria from 2025 or later years, the transition period ends per vehicle on the first day an infringement is established for that vehicle","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een overgangsperiode van 3 maanden voorzien."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een overgangsperiode van 3 maanden voorzien."},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, § 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, § 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2."},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen."},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen."},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-6824bbe639d1df3c541d2474","quote":"Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.\nDeze periode bedraagt drie maanden."},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-6824bbe639d1df3c541d2474","quote":"Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.\nDeze periode bedraagt drie maanden."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Er worden nog steeds controles uitgevoerd tijdens deze periodes, maar de bestuurders en/of eigenaars van de voertuigen in overtreding krijgen een verwittiging in plaats van een boete."},{"id":"e12","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026."},{"id":"e13","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-9d255a26f8fabfe444bfeeb7","quote":"Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025."},{"id":"e14","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd\ndoorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-\nemissiezone."},{"id":"e15","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van\n30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025."},{"id":"e16","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025"}],"actor":{"text":"Keepers of vehicles newly excluded by a stricter stage of the LEZ criteria.","evidenceIds":["e5","e6"]},"action":{"text":"Are not fined during the transition period.","evidenceIds":["e7","e8"]},"timing":[{"text":"Vehicles excluded from 2019, 2020 and 2022: three months' transition. Vehicles excluded from 2025 or later: the transition ends, per vehicle, on the first day an infringement is established for it.","evidenceIds":["e3","e4","e5","e6"]},{"text":"During a transition period checks continue and the driver or owner of a vehicle in breach gets a warning instead of a fine (Code art. 3.4.1/1, § 3). Art. 19 of the decree adds a tolerance period of three months, uninterrupted, counted from the infringement for which a fine, or a warning during an art. 20 transition period, was imposed.","evidenceIds":["e11","e9","e10"]},{"text":"Text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e1","e2"]},{"text":"Disputed 2025 stage: the ordinance of 17 October 2024 (in force 1 January 2025) added art. 3.2.16, § 6 to the Brussels Air, Climate and Energy Code, admitting until 31 December 2026 the vehicles that meet the standards of the third column of the art. 5 § 1, 3° table (the 2025 column) or higher standards. The Constitutional Court (ruling 174/2025 of 11 December 2025, B.1.4 and B.1.5) reads that paragraph as changing nothing for the vehicles admitted and banned from 2025, holds that the timetable of the decree of 30 June 2022 entered into force on 1 January 2025, and annuls the ordinance of 21 March 2025.","evidenceIds":["e12","e13","e14","e15","e16"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","Art. 20, first paragraph (nine months' transition from 1 January 2018 for the vehicles excluded in 2018) is not part of this proposition.","The first detected entry of a vehicle excluded from 2025 or later therefore leads to a warning, not a fine, and starts the three-month tolerance period of art. 19 (quoted above; checked against art. 3.4.1/1, §§ 2 and 3 of the Code in the archived copy brussels-air-climate-energy-code-2013, updated to 28 March 2025). The earlier wording of this limitation, that entries after the first day can be fined, left out that tolerance period; a fine becomes possible only once it has run. How Brussel Fiscaliteit applies the two periods together in practice was not verified. The fine after the transition period is 350 euro under art. 3.4.1/1, § 1 of the same copy of the Code.","The texts on the disputed 2025 stage are archived and were read on 10 December 2026: the ordinance of 17 October 2024 (brussels-lez-postponement-ordinance-2024-10-17), the ordinance of 21 March 2025 (brussels-lez-ordinance-2025-03-21), which replaced art. 3.2.16, § 6 of the Code with retroactive effect to 1 January 2025 and re-admitted until 31 December 2026 M and N1 vehicles with a Euro 5 diesel or Euro 2 petrol or gas engine and all N2, N3 and L vehicles, and Constitutional Court rulings 115/2025 (suspension) and 174/2025 (annulment, no effects maintained in the operative part); see propositions lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40 and lk-33a546b7-bec6-41cf-934f-40b783a71a78. The archived copy of the Code (brussels-air-climate-energy-code-2013) is updated only to 28 March 2025 and still prints the annulled § 6. Whether an ordinance or decree adopted after 11 December 2025 changed the timetable, or what follows from the 31 December 2026 date in the 2024 ordinance, cannot be told from the archive; check this before the table is shown as the current criteria.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-lez-decree-2018 now cite the fresh official Justel copy archived as brussels-lez-decree-2018-consolidated-2026-11, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-lez-decree-2018-consolidated-2026-11, brussels-lez-postponement-ordinance-2024-10-17 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-aa61d969-30ad-4aec-8338-6f8ca0e23ea6

- inputSha256: `91e14bc22a3b7a38c10c9521cf3662beda8da1ba44556ba2b2555c72c4906d44`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (context), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a6b82fa335a36bfda09cac26 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa61d969-30ad-4aec-8338-6f8ca0e23ea6","kind":"obligation","title":"Brussels LEZ decree of 25 January 2018 art. 9 (consolidated to 9 July 2026): vehicles with a foreign number plate must be registered with Brussel Fiscaliteit by electronic form, with the registration certificate and other supporting documents, before entering the zone (or, if impossible, at the latest on the fifth day after); the registration is valid five years as long as the plate does not change; registration is not required for plates of countries whose data Brussel Fiscaliteit already has, and incorrect or incomplete information leads to a fine","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat"},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat"},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"Deze registratie gebeurt op basis van de volgende documenten:\n1° Het inschrijvingsbewijs;\n2° [1 ...]1\n3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"Deze registratie gebeurt op basis van de volgende documenten:\n1° Het inschrijvingsbewijs;\n2° [1 ...]1\n3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren."},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4."},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4."},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.\nDe registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie."},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.\nDe registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie."},{"id":"e11","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek."},{"id":"e12","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek."}],"actor":{"text":"Keeper or driver of a vehicle with a foreign number plate, for example a foreign subcontractor's van or lorry.","evidenceIds":["e3","e4"]},"action":{"text":"Registers the vehicle with Brussel Fiscaliteit through the electronic form, attaching the registration certificate and any document that allows the data to be checked.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Incorrect or incomplete registration information leads to a fine under art. 3.2.21 of the Code.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Not required for plates registered in countries for which Brussel Fiscaliteit has the data needed to check the access criteria, for instance under international agreements; these countries are listed in the registration portal.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Before the vehicle drives in the zone; if registration beforehand was impossible, at the latest on the fifth day after the day of entry; on a mobile check, on the spot.","evidenceIds":["e7","e8"]},{"text":"Valid for five years as long as the number plate does not change.","evidenceIds":["e9","e10"]},{"text":"Text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e1","e2"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","Registration does not admit a vehicle that fails the art. 5 criteria; it only lets the authority check them. Which countries are exempt is published in the portal, not in the decree.","An earlier proposition on the amending decree of 14 March 2024 (registration up to the fifth day after) exists; this one restates the consolidated article.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-lez-decree-2018 now cite the fresh official Justel copy archived as brussels-lez-decree-2018-consolidated-2026-11, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-lez-decree-2018-consolidated-2026-11 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26

- inputSha256: `c45ddf90bc163c140dfef0e14cb2d92d0d240b290a34285cc94fe21b6d16045a`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-c28df3c770d3515c0e11235b (context), brussels-lez-decree-2018-consolidated-2026-11/p-c92ddc9bf5e3fe842256af00 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-3929148ea663350266c4f04d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (context), brussels-lez-decree-2018-consolidated-2026-11/p-2990ba9189feb9dae10cdd1e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (context), brussels-lez-postponement-ordinance-2024-10-17/p-877546c31862994a74bdc3ec (context), brussels-lez-postponement-ordinance-2024-10-17/p-499b552dfe31a0d2e8662ddf (cited), brussels-lez-postponement-ordinance-2024-10-17/p-9d255a26f8fabfe444bfeeb7 (cited), brussels-lez-postponement-ordinance-2024-10-17/p-55525d5a8dae4508ffb033e6 (context), constitutional-court-2025-174/p-65a3e5b300cb4a38a3d961ec (context), constitutional-court-2025-174/p-dd1f8558cdecd411b99ba9a9 (cited), constitutional-court-2025-174/p-395aca3b886c5ccf844cb3b5 (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26","kind":"threshold","title":"Brussels LEZ decree of 25 January 2018 arts. 4 and 5 § 1 (consolidated to 9 July 2026): the low-emission zone covers the Brussels-Capital Region except the Ring and applies permanently to Belgian and foreign vehicles; besides zero-emission vehicles, from 1 January 2025 M1 and N1 class I diesels need at least Euro 6 (Euro 6d from 2028, banned from 2030), N1 classes II and III and M2 diesels Euro 6 (6d-TEMP from 2028, 6d from 2030, banned from 2035), and petrol, LPG or CNG M1, M2 and N1 at least Euro 3 (Euro 4 from 2028, 6d from 2030, banned from 2035)","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-c92ddc9bf5e3fe842256af00","quote":"wordt op het grondgebied van het Brussels Hoofdstedelijk Gewest een lage-emissiezone in de zin van onderhavig besluit gecreëerd die het grondgebied van het administratief arrondissement \"Brussel-Hoofdstad\" omvat,[1 ...]1 afgezien van de weggedeelten die aangeduid zijn als \"de Ring\" in het Brussels Hoofdstedelijk Gewest."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-c92ddc9bf5e3fe842256af00","quote":"wordt op het grondgebied van het Brussels Hoofdstedelijk Gewest een lage-emissiezone in de zin van onderhavig besluit gecreëerd die het grondgebied van het administratief arrondissement \"Brussel-Hoofdstad\" omvat,[1 ...]1 afgezien van de weggedeelten die aangeduid zijn als \"de Ring\" in het Brussels Hoofdstedelijk Gewest."},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-c92ddc9bf5e3fe842256af00","quote":"is deze lage-emissiezone overeenkomstig artikel 3.2.16, § 1 van het Wetboek, permanent en van toepassing op elk voertuig, ingeschreven in België of in het buitenland, dat de openbare weg in de voornoemde zone gebruikt."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-c92ddc9bf5e3fe842256af00","quote":"is deze lage-emissiezone overeenkomstig artikel 3.2.16, § 1 van het Wetboek, permanent en van toepassing op elk voertuig, ingeschreven in België of in het buitenland, dat de openbare weg in de voornoemde zone gebruikt."},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"6° Motorvoertuigen van categorie N1-I: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa minder is dan of gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I;\n7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend met gewichtsklassen N1-II;\n8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.760 kg, overeenstemmend met gewichtsklassen N1-III;"},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"6° Motorvoertuigen van categorie N1-I: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa minder is dan of gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I;\n7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend met gewichtsklassen N1-II;\n8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.760 kg, overeenstemmend met gewichtsklassen N1-III;"},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"is de toegang tot de lage-emissiezone enkel toegelaten voor:\n1° de gemotoriseerde voertuigen waarvan de motor geen luchtverontreinigende stoffen uitstoot, zoals elektrische voertuigen en de voertuigen die werken op waterstof;"},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"is de toegang tot de lage-emissiezone enkel toegelaten voor:\n1° de gemotoriseerde voertuigen waarvan de motor geen luchtverontreinigende stoffen uitstoot, zoals elektrische voertuigen en de voertuigen die werken op waterstof;"},{"id":"e11","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:\nCategorieën van voertuigen/\nCatégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036"},{"id":"e12","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:\nCategorieën van voertuigen/\nCatégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036"},{"id":"e13","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"M1 Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction"},{"id":"e14","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"M1 Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction"},{"id":"e15","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2990ba9189feb9dae10cdd1e","quote":"N1-I Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction"},{"id":"e16","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2990ba9189feb9dae10cdd1e","quote":"N1-I Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction"},{"id":"e17","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2990ba9189feb9dae10cdd1e","quote":"N1-II; N1-III; M2 Diesel Minimum Euro 6 Minimum Euro 6d- TEMP Minimum Euro 6d Verbod Interdiction Verbod Interdiction"},{"id":"e18","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2990ba9189feb9dae10cdd1e","quote":"N1-II; N1-III; M2 Diesel Minimum Euro 6 Minimum Euro 6d- TEMP Minimum Euro 6d Verbod Interdiction Verbod Interdiction"},{"id":"e19","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2990ba9189feb9dae10cdd1e","quote":"Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction"},{"id":"e20","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2990ba9189feb9dae10cdd1e","quote":"Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction"},{"id":"e21","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-c92ddc9bf5e3fe842256af00","quote":"De toegangswegen tot bepaalde overstapparkings, alsook deze die de bereikbaarheid verzekeren tot de Ring voor het vekeer dat van buiten de zone komt, zoals opgenomen in bijlage 2, zijn uitgesloten van de lage-emissiezone."},{"id":"e22","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-c92ddc9bf5e3fe842256af00","quote":"De toegangswegen tot bepaalde overstapparkings, alsook deze die de bereikbaarheid verzekeren tot de Ring voor het vekeer dat van buiten de zone komt, zoals opgenomen in bijlage 2, zijn uitgesloten van de lage-emissiezone."},{"id":"e23","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026."},{"id":"e24","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-9d255a26f8fabfe444bfeeb7","quote":"Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025."},{"id":"e25","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd\ndoorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-\nemissiezone."},{"id":"e26","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van\n30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025."},{"id":"e27","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025"}],"actor":{"text":"Drivers and keepers of motor vehicles registered in Belgium or abroad using public roads in the Brussels-Capital Region, including company vans and cars.","evidenceIds":["e5","e6"]},"action":{"text":"Only zero-emission vehicles and vehicles meeting the minimum Euro standard of the art. 5 § 1, 3° table for their category and fuel may enter the zone, unless a derogation, day pass or other exception applies.","evidenceIds":["e9","e10","e11","e12"]},"conditions":[{"text":"The zone is the territory of the administrative district Brussels-Capital except the road sections designated as the Ring, and applies permanently to every vehicle registered in Belgium or abroad that uses the public road there.","evidenceIds":["e3","e4","e5","e6"]},{"text":"N1 classes follow the reference mass: N1-I up to 1,305 kg, N1-II above 1,305 kg up to 1,760 kg, N1-III above 1,760 kg.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Not part of the zone (art. 4 § 2): the access roads to certain park-and-ride car parks and the roads that give access to the Ring for traffic from outside the zone, as listed in annex 2.","evidenceIds":["e21","e22"]}],"timing":[{"text":"Table columns 2025, 2028, 2030, 2035 and 2036: M1 and N1-I diesel Euro 6 / Euro 6d / banned from 2030; N1-II, N1-III and M2 diesel Euro 6 / Euro 6d-TEMP / Euro 6d / banned from 2035; petrol, LPG and CNG (rows for M1, N1-I and N1-II/N1-III/M2) Euro 3 / Euro 4 / Euro 6d / banned from 2035.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"Text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e1","e2"]},{"text":"Disputed 2025 stage: the ordinance of 17 October 2024 (in force 1 January 2025) added art. 3.2.16, § 6 to the Brussels Air, Climate and Energy Code, admitting until 31 December 2026 the vehicles that meet the standards of the third column of the art. 5 § 1, 3° table (the 2025 column) or higher standards. The Constitutional Court (ruling 174/2025 of 11 December 2025, B.1.4 and B.1.5) reads that paragraph as changing nothing for the vehicles admitted and banned from 2025, holds that the timetable of the decree of 30 June 2022 entered into force on 1 January 2025, and annuls the ordinance of 21 March 2025.","evidenceIds":["e23","e24","e25","e26","e27"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","The petrol row for M1 is split across two passages in the extraction: the label 'Benzine, LPG, CNG' ends the art. 5 § 1 passage and the values ('Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod ...') open the next; the same value line is repeated for N1-I and N1-II/N1-III/M2 and was quoted once. In the Justel copies the table rows are read from the extracted line order. The Gazette text of the decree of 30 June 2022 (brussels-lez-gazette-2022-07-11, passages p-346d6806cf8436039271cea5, p-d14b4cc1785c0b165de48666 and p-feb6a00afdcf7dccf53a5fa0) prints the same table with each row split over two lines; the rows quoted here were compared with it cell by cell on 10 December 2026 and match.","The texts on the disputed 2025 stage are archived and were read on 10 December 2026: the ordinance of 17 October 2024 (brussels-lez-postponement-ordinance-2024-10-17), the ordinance of 21 March 2025 (brussels-lez-ordinance-2025-03-21), which replaced art. 3.2.16, § 6 of the Code with retroactive effect to 1 January 2025 and re-admitted until 31 December 2026 M and N1 vehicles with a Euro 5 diesel or Euro 2 petrol or gas engine and all N2, N3 and L vehicles, and Constitutional Court rulings 115/2025 (suspension) and 174/2025 (annulment, no effects maintained in the operative part); see propositions lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40 and lk-33a546b7-bec6-41cf-934f-40b783a71a78. The archived copy of the Code (brussels-air-climate-energy-code-2013) is updated only to 28 March 2025 and still prints the annulled § 6. Whether an ordinance or decree adopted after 11 December 2025 changed the timetable, or what follows from the 31 December 2026 date in the 2024 ordinance, cannot be told from the archive; check this before the table is shown as the current criteria.","Annex 2 (the excluded access roads) is not in the Justel text ('Beeld niet opgenomen om technische redenen'); it was replaced by the decree of 30 June 2022 with effect from 1 April 2021 and must be read in the Gazette of 11 July 2022 (brussels-lez-gazette-2022-07-11, page images).","Whether a given vehicle meets a Euro class depends on registration data (art. 5 §§ 4-5); Flie should show the class from the registration document and let the office check it, not decide admission.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-lez-decree-2018 now cite the fresh official Justel copy archived as brussels-lez-decree-2018-consolidated-2026-11, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-lez-decree-2018-consolidated-2026-11, brussels-lez-postponement-ordinance-2024-10-17 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d

- inputSha256: `e8ae640086739ccd358bcfce802404259e0820f15bde85477bd5eb7dd39f0958`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (context), brussels-lez-decree-2018-consolidated-2026-11/p-c92ddc9bf5e3fe842256af00 (context), brussels-lez-decree-2018-consolidated-2026-11/p-3929148ea663350266c4f04d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-2990ba9189feb9dae10cdd1e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context), brussels-lez-postponement-ordinance-2024-10-17/p-877546c31862994a74bdc3ec (context), brussels-lez-postponement-ordinance-2024-10-17/p-499b552dfe31a0d2e8662ddf (cited), brussels-lez-postponement-ordinance-2024-10-17/p-9d255a26f8fabfe444bfeeb7 (cited), brussels-lez-postponement-ordinance-2024-10-17/p-55525d5a8dae4508ffb033e6 (context), constitutional-court-2025-174/p-65a3e5b300cb4a38a3d961ec (context), constitutional-court-2025-174/p-dd1f8558cdecd411b99ba9a9 (cited), constitutional-court-2025-174/p-395aca3b886c5ccf844cb3b5 (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d","kind":"threshold","title":"Brussels LEZ decree of 25 January 2018 art. 5 (consolidated to 9 July 2026): from 1 January 2025 lorries of categories N2 and N3 need at least Euro VI with a diesel engine (Euro VI in 2028, VId from 2030, VIe from 2035 and 2036) and Euro III with petrol, LPG or CNG (Euro IV from 2028, VId from 2030, VIe from 2035), the VIe step applying only to N2 above 2,610 kg reference mass and to N3; until 31 December 2024 motor vehicles outside categories M1-M3 and N1 (and N1 with body code BC) could enter on a derogation","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk besluit van 15 maart 1968;"},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk besluit van 15 maart 1968;"},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie; het betreft de massa van het voertuig in rijklare toestand, verminderd met een massa van 75 kg voor de bestuurder en vermeerderd met een massa van 100 kg;"},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie; het betreft de massa van het voertuig in rijklare toestand, verminderd met een massa van 75 kg voor de bestuurder en vermeerderd met een massa van 100 kg;"},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:\nCategorieën van voertuigen/\nCatégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036"},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:\nCategorieën van voertuigen/\nCatégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036"},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2990ba9189feb9dae10cdd1e","quote":"N2; N3 Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*"},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2990ba9189feb9dae10cdd1e","quote":"N2; N3 Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*"},{"id":"e11","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2990ba9189feb9dae10cdd1e","quote":"Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*"},{"id":"e12","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2990ba9189feb9dae10cdd1e","quote":"Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*"},{"id":"e13","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"*alleen voor N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt en voor N3/"},{"id":"e14","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"*alleen voor N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt en voor N3/"},{"id":"e15","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"18° tot en met 31 december 2024, de motorvoertuigen die niet beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen van categorie N1 met carrosseriecode BC zoals opgenomen in artikel 1.2. van het Koninklijk Besluit van 15 maart 1968."},{"id":"e16","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"18° tot en met 31 december 2024, de motorvoertuigen die niet beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen van categorie N1 met carrosseriecode BC zoals opgenomen in artikel 1.2. van het Koninklijk Besluit van 15 maart 1968."},{"id":"e17","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026."},{"id":"e18","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-9d255a26f8fabfe444bfeeb7","quote":"Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025."},{"id":"e19","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd\ndoorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-\nemissiezone."},{"id":"e20","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van\n30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025."},{"id":"e21","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025"}],"actor":{"text":"Drivers and keepers of lorries of categories N2 and N3 (for example tippers, truck-mounted equipment and delivery lorries) entering the Brussels low-emission zone.","evidenceIds":["e3","e4","e9","e10"]},"action":{"text":"From 1 January 2025 an N2 or N3 lorry may enter only if it meets the minimum Euro standard in the art. 5 § 1, 3° table for its fuel, unless a derogation, day pass or other exception applies.","evidenceIds":["e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"The Euro VIe step (marked *) applies only to N2 with a reference mass above 2,610 kg and to N3; reference mass is the mass in running order minus 75 kg for the driver plus 100 kg.","evidenceIds":["e13","e14","e5","e6"]}],"exceptions":[{"text":"Up to and including 31 December 2024, motor vehicles not in categories M1, M2, M3 (classes I, II, III, A, B) or N1-I to N1-III, and N1 vehicles with body code BC, could be admitted on a derogation (art. 5 § 2, 18°).","evidenceIds":["e15","e16"]}],"timing":[{"text":"Diesel N2 and N3: Euro VI (2025), Euro VI (2028), Euro VId (2030), Euro VIe (2035 and 2036). Petrol, LPG or CNG: Euro III (2025), Euro IV (2028), Euro VId (2030), Euro VIe (2035 and 2036).","evidenceIds":["e7","e8","e9","e10","e11","e12"]},{"text":"Text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e1","e2"]},{"text":"Disputed 2025 stage: the ordinance of 17 October 2024 (in force 1 January 2025) added art. 3.2.16, § 6 to the Brussels Air, Climate and Energy Code, admitting until 31 December 2026 the vehicles that meet the standards of the third column of the art. 5 § 1, 3° table (the 2025 column) or higher standards. The Constitutional Court (ruling 174/2025 of 11 December 2025, B.1.4 and B.1.5) reads that paragraph as changing nothing for the vehicles admitted and banned from 2025, holds that the timetable of the decree of 30 June 2022 entered into force on 1 January 2025, and annuls the ordinance of 21 March 2025.","evidenceIds":["e17","e18","e19","e20","e21"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","The petrol row label 'Benzine, LPG, CNG' and the values line are separate lines in the extraction; assigning the quoted values line to the N2/N3 petrol row follows line order. The footnote marker '*' is read as attached to the 2035 and 2036 cells only. The text does not say which standard applies in 2035 and 2036 to an N2 lorry with a reference mass of 2,610 kg or less. The Gazette text of the decree of 30 June 2022 (brussels-lez-gazette-2022-07-11, passages p-346d6806cf8436039271cea5, p-d14b4cc1785c0b165de48666 and p-feb6a00afdcf7dccf53a5fa0) prints the same table with each row split over two lines; the rows quoted here were compared with it cell by cell on 10 December 2026 and match.","The table rows for categories M3 and L (buses, mopeds and motorcycles) and for other categories are not covered here.","The texts on the disputed 2025 stage are archived and were read on 10 December 2026: the ordinance of 17 October 2024 (brussels-lez-postponement-ordinance-2024-10-17), the ordinance of 21 March 2025 (brussels-lez-ordinance-2025-03-21), which replaced art. 3.2.16, § 6 of the Code with retroactive effect to 1 January 2025 and re-admitted until 31 December 2026 M and N1 vehicles with a Euro 5 diesel or Euro 2 petrol or gas engine and all N2, N3 and L vehicles, and Constitutional Court rulings 115/2025 (suspension) and 174/2025 (annulment, no effects maintained in the operative part); see propositions lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40 and lk-33a546b7-bec6-41cf-934f-40b783a71a78. The archived copy of the Code (brussels-air-climate-energy-code-2013) is updated only to 28 March 2025 and still prints the annulled § 6. Whether an ordinance or decree adopted after 11 December 2025 changed the timetable, or what follows from the 31 December 2026 date in the 2024 ordinance, cannot be told from the archive; check this before the table is shown as the current criteria.","The decree does not say what 'Euro VId' and 'Euro VIe' mean; docs/legal-sources.md notes that Regulations 595/2009 and 582/2011 do not use these labels, so mapping a lorry's registration data to them needs separate research.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-lez-decree-2018 now cite the fresh official Justel copy archived as brussels-lez-decree-2018-consolidated-2026-11, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-lez-decree-2018-consolidated-2026-11, brussels-lez-postponement-ordinance-2024-10-17 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-planning-code-cobat-2004-recopy-2026-12 p-7eb1199216a753d7f235b582 (context by lk-023ac60b-e625-4a63-b283-42f4746ff94f)

```text
Art. 97.De regels met betrekking tot het opstellen van de gewestelijke en gemeentelijke verordeningen zijn van toepassing op de wijziging [1 en de opheffing ervan]1. (212)
----------
(1)<ORD 2017-11-30/19, art. 75, 025; Inwerkingtreding : 30-04-2018>
TITEL IV. [1 - Vergunning [2 en attesten]2]1
----------
(1)<ORD 2014-05-08/48, art. 4, 017; Inwerkingtreding : 01-07-2014>
(2)<ORD 2017-11-30/19, art. 76, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK I. [1 - Verschillende soorten vergunningen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 76, 025; Inwerkingtreding : 01-09-2019>
[1 Afdeling I.] 1 - Stedenbouwkundige vergunning.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling I.]1 - Handelingen en werken onderworpen aan een stedenbouwkundige vergunning.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1ebc83d321beb25e785d3f86 (cited by lk-023ac60b-e625-4a63-b283-42f4746ff94f)

```text
Art. 98.§ 1. Niemand mag zonder voorafgaande schriftelijke en uitdrukkelijke [6 stedenbouwkundige]6 vergunning [6 die is afgeleverd overeenkomstig de bepalingen van onderhavig Wetboek]6 :
1° bouwen, een grond gebruiken voor het plaatsen van één of meer vaste inrichtingen, reclame-inrichtingen en uithangborden inbegrepen;
onder bouwen en plaatsen van vaste inrichtingen wordt verstaan het oprichten van een gebouw of een kunstwerk of het plaatsen van een inrichting, zelfs uit niet duurzame materialen, die in de grond is ingebouwd, op de grond of op een bestaand bouwwerk is bevestigd of op de grond steun vindt ten behoeve van de stabiliteit en bestemd is om ter plaatse te blijven staan, al kan zij ook uit elkaar genomen of verplaatst worden;
2° verbouwen van een bestaand bouwwerk met uitzondering van instandhoudings- en onderhoudswerken; onder verbouwen wordt verstaan de wijziging - binnen of buiten - van een gebouw, kunstwerk of een inrichting, door onder meer toevoeging of afschaffing van een plaats, een dak, [1 wijziging van het uitzicht van het bouwwerk]1 of het gebruik van andere materialen, zelfs als deze werken de omvang van het bestaande gebouw niet wijzigen;
[6 2° /1 " aanleg of het profiel van een weg wijzigen;]6
3° een bouwwerk afbreken;
4° herbouwen;
5° [6 wijzigen, zelfs als deze wijziging geen werken vereist, voor het geheel of een deel van een bebouwd of onbebouwd goed, van :
a) de bestemming ervan, d.w.z. de functie waarvoor het goed moet worden gebruikt volgens de bouwvergunning of de stedenbouwkundige vergunning die erop betrekking heeft. Bij ontstentenis van een vergunning of inlichtingen dienaangaande in de vergunning, is de bestemming die welke aan het goed werd gegeven door de plannen waaraan titel II van het Wetboek verordenende waarde toekent;
b) het gebruik ervan, in de gevallen waarvan de Regering de lijst heeft opgesteld teneinde de verenigbaarheid van het geplande gebruik met de omgeving te controleren. Het gebruik betreft, binnen de bestemming bedoeld in het vorige punt, de welbepaalde activiteit die wordt uitgevoerd in of op het goed. Bij ontstentenis van inlichtingen dienaangaande in de vergunning, wordt het eerste gebruik beschouwd als een wijziging van het gebruik.]6
6° het reliëf van de bodem aanzienlijk wijzigen;
7° ontbossen;
8° [6 hoogstammige bomen vellen, verplaatsen of ze onderwerpen aan elke ingreep die de overleving van de bomen in het gedrang kan brengen. De Regering bepaalt wat in de zin van deze bepaling moet worden verstaan onder " hoogstammige boom ";]6
[6 8° /1 het silhouet wijzigen van een boom die is ingeschreven op de bewaarlijst bedoeld in artikel 207;]6
9° ontginnen of de vegetatie wijzigen van elk gebied waarvan de bescherming noodzakelijk wordt geacht door de Regering;
10° een grond gewoonlijk gebruiken voor :
a) het opslaan van één of meer gebruikte voertuigen, van schroot, van materialen of afval;
b) het parkeren van voertuigen, wagens of aanhangwagens voor reclamedoeleinden inbegrepen;
c) het plaatsen van één of meer verplaatsbare inrichtingen die voor bewoning kunnen worden gebruikt, zoals woonwagens, kampeerwagens, afgedankte voertuigen, tenten. Er is evenwel geen vergunning vereist voor het kamperen met verplaatsbare inrichtingen op een kampeerterrein in de zin van de wetgeving op het kamperen;
11° handelingen en werken ondernemen of laten ondernemen voor de restauratie, de uitvoering van opgravingen of wijziging van het uitzicht van delen of van het geheel van een goed dat is beschermd of ingeschreven op de bewaarlijst, of waarvoor de inschrijvings- of beschermingsprocedure geopend is of over te gaan tot het verplaatsen van een dergelijk goed.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-d27c977a2832a0bf3b76b3ec (cited by lk-023ac60b-e625-4a63-b283-42f4746ff94f)

```text
[1 12° het aantal woningen in een bestaand bouwwerk wijzigen.]1
[5 13° [6 ...]6]5
De Regering stelt de nadere regels voor de toepassing van deze paragraaf vast.
§ 2. De Regering kan de lijst vaststellen van de werken en handelingen waarvoor, wegens hun geringe omvang [6 of ontbrekende relevantie van dit vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning vereist is. De lijst is evenwel niet van toepassing op de handelingen en werken aan een goed dat is beschermd of ingeschreven op de bewaarlijst of waarvoor de inschrijvings- of beschermingsprocedure geopend is.
[6 ...]6
[1 § 2/1. De Regering kan, voor goederen die op de bewaarlijst ingeschreven of beschermd zijn of waarvoor de inschrijving of de bescherming in onderzoek is, na het inwinnen van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, een afzonderlijke lijst vaststellen van de handelingen en werken waarvoor, gelet op het gering stedenbouwkundig en/of patrimoniaal belang [6 of ontbrekende relevantie van deze vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning is vereist.
§ 2/2. [2 ...]2]1
§ 3. De bepalingen van dit Wetboek zijn van toepassing op de niet in § 1 opgesomde handelingen en werken, wanneer een stedenbouwkundige verordening voor de uitvoering ervan een vergunning voorschrijft.
Dergelijke verordening kan evenwel geen betrekking hebben op handelingen en werken die voorkomen [1 op de lijsten bedoeld in § 2 en § 2/1. of in het [3 in een beheersplan voor erfgoed bedoeld in hoofdstuk VIbis van titel V]3]1. (214)
----------
(1)<ORD 2009-05-14/09, art. 30, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2013-03-15/02, art. 4, 011; Inwerkingtreding : 01-05-2013>
(3)<ORD 2013-03-15/02, art. 5, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2013-07-26/05, art. 37, 015; Inwerkingtreding : 13-09-2013>
(5)<ORD 2014-05-08/48, art. 5, 017; Inwerkingtreding : 01-07-2014>
(6)<ORD 2017-11-30/19, art. 78, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-adbdf462562092fc5e906909 (context by lk-023ac60b-e625-4a63-b283-42f4746ff94f, lk-0ab0bfaa-9cee-40e7-86a7-0d0755f808f0)

```text
Art. 99.[3 ...]3
----------
(3)<ORD 2017-11-30/19, art. 79, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling II.]1 - Stedenbouwkundige lasten.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5b08f6d9f35ba75000d0b13d (cited by lk-0ab0bfaa-9cee-40e7-86a7-0d0755f808f0)

```text
Art. 100.§ 1. Het college van burgemeester en schepenen, de gemachtigde ambtenaar [1...]1 en de Regering kunnen, in naleving van het evenredigheidsbeginsel, aan de afgifte van de vergunningen lasten verbinden die zij aan de aanvrager menen te moeten opleggen. Deze lasten bevatten onder meer, buiten de nodige financiële waarborgen voor de uitvoering ervan, de kosteloze verwezenlijking, verbouwing of renovatie van wegen, groene ruimten, openbare gebouwen, nutsvoorzieningen en woongebouwen.
Zij kunnen bovendien de afgifte van de vergunning doen afhangen van een verklaring, waarbij de aanvrager zich ertoe verbindt, wanneer de werken zijn begonnen, aan de gemeente kosteloos, vrij en onbelast en zonder kosten voor haar, de eigendom over te dragen van openbare wegen, openbare groene ruimten, openbare gebouwen, openbare nutsvoorzieningen, en woonblokken evenals de gronden waarop deze worden of zullen worden aangelegd.
Zij kunnen, in de plaats van of als aanvulling op de uitvoering van de hogerop vermelde lasten en met inachtneming van het evenredigheidsbeginsel, de afgifte van de vergunning afhankelijk maken van een storting van een geldsom tot financiering van handelingen en werken die zij bepalen en die de verwezenlijking, de verbouwing en de renovatie van wegen, groene ruimten, openbare gebouwen, nutsvoorzieningen of woningen tot doel heeft.
De lasten worden vermeld in de stedebouwkundige vergunning.
[4 [5 ...]5 Het college van burgemeester en schepenen over de bestemming van het in het derde lid bedoelde bedrag [5 kan voorstellen doen]5. [5 Dat voorstel]5 wordt opgesteld in het kader van het in [5 artikel 177, § 2, eerste lid, 5°]5, bedoeld voorafgaand advies.]4
§ 2. [2 De Regering kan de financiële waarborgen vaststellen die opgelegd worden om de uitvoering van de stedenbouwkundige lasten te garanderen, het bedrag ervan en de regels betreffende hun samenstelling en vrijmaking, alsook wat er met de lasten gebeurt in het geval dat de vergunning wordt overgedragen, de garanties waarvoor de partij die de vergunning overdraagt borg blijft staan ten aanzien van de vergunnende overheid en de gevallen waarin de garanties van rechtswege toekomen aan de vergunnende overheid. De Regering kan voorts, in naleving van artikel 101, de termijnen bepalen waarbinnen de lasten gerealiseerd moeten worden, evenals de regels met betrekking tot die realisatie.]2
[5 Indien stedenbouwkundige lasten worden opgelegd bij de afgifte van een volledig of gedeeltelijk onuitgevoerde verkavelings- of stedenbouwkundige vergunning, bepaalt de Regering hoe en binnen welke termijn deze lasten in aanmerking worden genomen voor de berekening van de stedenbouwkundige lasten die verschuldigd zijn op eenzelfde gebouw bij de afgifte van latere stedenbouwkundige vergunningen.]5
§ 3. [3 De Regering kan, in de volgorde van voorkeur die zij bepaalt, de aard vaststellen van de lasten die opgelegd worden, ongeacht of zij verplicht of facultatief zijn. Zij kan ook beslissen in welke omstandigheden er verplicht lasten opgelegd moeten worden en de waarde bepalen van de lasten welke in die omstandigheden opgelegd dienen te worden. De Regering kan tevens bepalen in welke omstandigheden er uitsluiting van oplegging geldt voor zowel verplichte als facultatieve stedenbouwkundige lasten of wanneer het bedrag ervan verminderd wordt.]3
In overeenstemming met het voorafgaande lid, kan de gemeenteraad, door middel van een bijzonder bestemmingsplan of een gemeentelijke verordening, hetzij de waarde van de verplichte stedenbouwkundige lasten bedoeld in het voorgaande lid verhogen, hetzij andere omstandigheden bepalen waaronder het opleggen van stedenbouwkundige lasten verplicht is en hun waarde vastleggen.
Binnen de perimeters en in de omstandigheden waaronder de gemeenteraad gebruik heeft gemaakt van de mogelijkheden beschreven in het voorafgaande lid, kunnen het college van burgemeester en schepenen, de gemachtigde ambtenaar [1 ...]1 en de Regering geen stedenbouwkundige lasten opleggen die van een andere omvang zijn dan die voorzien door de gemeenteraad.
§ 4. Er wordt een voor het publiek toegankelijk en door het bestuur beheerd register van de stedenbouwkundige lasten opgericht.
De Regering kan de vorm, de inhoud en de totstandkomingsprocedure van dit register bepalen. (218)
----------
(1)<ORD 2009-05-14/09, art. 31, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2010-05-06/05, art. 4, 006; Inwerkingtreding : 19-05-2010>
(3)<ORD 2010-05-06/05, art. 5, 006; Inwerkingtreding : 19-05-2010>
(4)<ORD 2013-07-26/01, art. 7, 014; Inwerkingtreding : 01-09-2013>
(5)<ORD 2017-11-30/19, art. 80, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling III.]1 - Verval en verlenging.
----------
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-4a28efb6188f1464ccc075eb (context by lk-0ab0bfaa-9cee-40e7-86a7-0d0755f808f0)

```text
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-725393f63737a115a2e2d6b6 (context by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

```text
Art. 244. § 1. De Regering kan verklaren dat het van openbaar nut is een vindplaats te bezetten om tot peilingen of opgravingen over te gaan.
Zij bepaalt de omstandigheden waarin tot deze handelingen kan worden overgegaan, bakent het terrein of de ruimte af die bezet moet worden en bepaalt de datum waarop de operaties zullen starten en de tijd die ze in beslag zullen nemen.
Van het besluit wordt kennisgegeven aan de eigenaar bij een ter post aangetekende brief.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief. De aan de eigenaar gerichte kennisgeving vermeldt die verplichting.
De door het besluit bedoelde peilingen en opgravingen kunnen door het Gewest ondernomen worden binnen vijftien dagen na de kennisgeving van het besluit aan de betrokken eigenaar.
§ 2. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de duur van de onder § 1 bedoelde termijn te verlengen voor een periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennis gegeven aan de eigenaar bij een ter post aangetekende brief. Binnen vijf dagen na ontvangst van de kennisgeving geeft de eigenaar hiervan kennis, per aangetekend schrijven, aan de huurder of gebruiker van het onroerend goed. De aan de eigenaar gerichte kennisgeving vermeldt die verplichting.
§ 3. Bij het verstrijken van de termijn om de opgravingen en peilingen uit te voeren moet de archeologische vindplaats hersteld worden in de staat waarin zij zich bevond vóór ertoe werd overgegaan, tenzij een procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats geopend werd. (538)
Afdeling III. - De opgravingen en peilingen naar aanleiding van een vergunningsaanvraag.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-94a9105c87b7c77cfb1a4db6 (cited by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

```text
Art. 245. § 1. De afgifte van een stedenbouwkundige vergunning of van een verkavelingsvergunning kan worden onderworpen aan bijzondere voorwaarden die verbonden zijn aan de bescherming van het archeologisch erfgoed.
§ 2. Zij kan eveneens afhankelijk worden gemaakt van de voorwaarde om, voorafgaand aan of gelijktijdig met de tenuitvoerlegging van de vergunning, het Gewest of de gemeente de mogelijkheid te geven opgravingen of peilingen uit te voeren.
De vergunning bepaalt de voorwaarden waarin deze handelingen mogen worden uitgevoerd, bakent het terrein of de ruimte af die bezet moet worden en bepaalt de datum waarop de operaties zullen starten en de tijd die ze in beslag zullen nemen, zonder 21 dagen te overschrijden en, in voorkomend geval, de planning van de volgorde waarin de toegelaten opgravingen of peilingen en de handelingen en werken uitgevoerd moeten worden.
De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de houder van de vergunning. Het Gewest of de gemeente geven kennis, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan.
De aan de toegelaten handelingen en werken voorgeschreven voorafgaande peilingen en opgravingen kunnen ondernomen worden van zodra de vergunning afgegeven is.
§ 3. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder § 2 bedoelde verrichtingen te verlengen, voor periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennisgegeven aan de houder van de vergunning bij een ter post aangetekende brief.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de houder van de vergunning de eigenaar, de huurder of de gebruiker van het onroerend goed evenals elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen en werken ervan op de hoogte bij een ter post aangetekende brief. De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting.
De stedenbouwkundige vergunningen of verkavelingsvergunningen waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, worden opgeschort tijdens de aanvullende peilingen of opgravingen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervallen zij.
§ 4. Het Gewest en de gemeente hebben, van bij de indiening van de vergunningsaanvraag, toegang tot de vindplaats waar de handelingen en werken ondernomen moeten worden. Zij kunnen op eigen initiatief prospecties uitvoeren, tijdens het onderzoek van de aanvraag om vergunning, om de onder de §§ 1 en 2 bedoelde voorwaarden te bepalen. (540)
Afdeling IV. - De archeologische vondsten.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-fb315d43a5e8faecf09c0c46 (context by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

```text
Art. 246.§ 1. Elke ontdekking van archeologische goederen moet binnen de drie dagen door de vinder aan de eigenaar van de archeologische vindplaats en aan het Gewest worden medegedeeld en, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning of van een verkavelingsvergunning, aan de houder van deze vergunning.
De archeologische goederen en hun vindplaats worden in hun toestand behouden, gevrijwaard van schade en vernielingen en toegankelijk gemaakt om het Gewest in staat te stellen de ontdekkingen te onderzoeken en over te gaan tot peilingen of opgravingen op de vindplaats gedurende een termijn die niet meer mag bedragen dan [1 éénentwintig werkdagen]1 vanaf de verklaring.
De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de eigenaar of van de houder van de vergunning. Het Gewest geeft kennis, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan.
§ 2. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder § 1 bedoelde termijn verlengen voor een periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennisgegeven, bij een ter post aangetekende brief, aan de eigenaar van de vindplaats en, in het geval van een ontdekking tijdens de tenuitvoerlegging van de stedenbouwkundige vergunning of de verkavelingsvergunning, aan de houder van die vergunning.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief en, in het geval van een ontdekking tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of een verkavelingsvergunning doet de houder van de vergunning dit bij elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen. De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting.
§ 3. In het geval van toevallige ontdekkingen van archeologische goederen, tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of verkavelingsvergunning, wordt de vergunning waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, opgeschort tijdens de onder de §§ 1 en 2 bedoelde termijnen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervalt de vergunning.
§ 4. De archeologische vindplaats moet hersteld worden in de staat waarin zij zich bevond vóór het uitvoeren van de peilingen of opgravingen, tenzij een procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats geopend werd. (542)
----------
(1)<ORD 2017-11-30/19, art. 203, 025; Inwerkingtreding : 01-09-2019>
Afdeling V. - De vergoedingen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-2c5890565f28d0e208021f5d (cited by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

```text
Art. 247. Schade voortvloeiend uit bij toepassing van de artikelen 244, 245, § 3, en 246, § 2, van openbaar nut verklaarde archeologische opgravingen en peilingen of uit het opschorten en het vervallen van de in de artikelen 245, § 3, en 246, § 3, bedoelde stedenbouwkundige vergunning of verkavelingsvergunning moet worden vergoed.
De Regering bepaalt de vergoeding, en kent ze toe nadat de reclamant het bewijs van de opgelopen schade geleverd heeft. (544)
Afdeling VI. - Het toezicht op de roerende archeologische goederen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5f9d7dd184854ffa8b4e337b (context by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

```text
Art. 248. De ontdekte of naar aanleiding van peilingen of opgravingen blootgelegde archeologische goederen worden aan het toezicht van het Gewest toevertrouwd tot aan hun definitieve devolutie. (546)
Afdeling VII. - De toelagen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ba07a35df2e7beff7df81491 (context by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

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
Dossiernummer : 2004040935
Naar boven
Naar boven
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ea2542d610460097593de8f0 (cited by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

```text
Titel
2004A31182
9 APRIL 2004. - Brussels Wetboek van Ruimtelijke Ordening (BWRO) (NOTA : Raadpleging van vroegere versies vanaf 26-05-2004 en tekstbijwerking tot 27-10-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 26 mei 2004
Nummer: 2004A31182
bladzijde: 40738
Dossiernummer: 2004-04-09/35
Inwerkingtreding : 5 juni 2004
Deze tekst heeft de volgende teksten gewijzigd:
1995031180 1962032904
32 gearchiveerde versies
166 uitvoeringbesluiten
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ffd356074a94e32e196a4d7b (context by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

```text
Inhoudstafel
TITEL I. - ALGEMENE BEPALINGEN.
HOOFDSTUK I. - Doelstellingen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-88820ae825fec67b1aa6d638 (context by lk-1846c63d-bf60-4aad-995c-900348398241)

```text
Art. 156/2. [1 Het college van burgemeester en schepenen kan, in zijn beslissing om de vergunning te verlenen, voorwaarden opleggen om de goede plaatselijke aanleg te vrijwaren.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 140, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-29a4cff3653c13acc403a7fa (cited by lk-1846c63d-bf60-4aad-995c-900348398241)

```text
Art. 157. § 1. Van de met toepassing van [2 artikel 156]2 afgegeven vergunning mag gebruik worden gemaakt indien de gemachtigde ambtenaar binnen twintig dagen te rekenen vanaf de kennisgeving ervan, geen met redenen omklede beslissing tot schorsing van de vergunning ter kennis van de aanvrager heeft gebracht.
De in het eerste lid bedoelde termijn begint te lopen op de dag waarop de schorsing bedoeld in [2 artikel 101, § 7]2 opgeheven wordt.
De tekst van het eerste lid moet in de vergunning worden opgenomen.
§ 2. [2 ...]2
----------
(1)<ORD 2009-05-14/09, art. 67, 005; Inwerkingtreding : 01-01-2010>
(2)<Ingevoegd bij ORD 2017-11-30/19, art. 140, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-86422369fef190411ea81fc5 (context by lk-1846c63d-bf60-4aad-995c-900348398241)

```text
Art. 158. <Opgeheven bij ORD 2009-05-14/09, art. 68, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8fcd60803821c02055d9771a (context by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-aa61d969-30ad-4aec-8338-6f8ca0e23ea6, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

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
Dossiernummer : 2018012503
Naar boven
Naar boven
```

### brussels-lez-decree-2018-consolidated-2026-11 p-d38834dddedde8f7220c418e (cited by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-aa61d969-30ad-4aec-8338-6f8ca0e23ea6, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Titel
2018030279
25 JANUARI 2018. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het instellen van een lage-emissiezone(NOTA : Raadpleging van vroegere versies vanaf 02-02-2018 en tekstbijwerking tot 09-07-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 2 februari 2018
Nummer: 2018030279
bladzijde: 8008
Dossiernummer: 2018-01-25/03
Inwerkingtreding : 2 februari 2018
9 gearchiveerde versies
10 uitvoeringbesluiten
```

### brussels-lez-decree-2018-consolidated-2026-11 p-44d840455479b30ef6a4024d (context by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-aa61d969-30ad-4aec-8338-6f8ca0e23ea6, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2990ba9189feb9dae10cdd1e (cited by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-I Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-II; N1-III; M2 Diesel Minimum Euro 6 Minimum Euro 6d- TEMP Minimum Euro 6d Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
M3 van klasse I, II en A /
M3 de classe I, II, et A Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Verbod Interdiction
M3 van klasse III en B / M3 de classe III et B Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe
Benzine, LPG, CNG
Essence LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Minimum Euro VIe
N2; N3 Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
L1, L2 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG [1 Autorisé/Toegelaten]1 [1 Minimum Euro 5 ]1 Verbod Interdiction Verbod Interdiction Verbod Interdiction
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2870a172cbab2cf97a27f60d (cited by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
L3, L4, L5, L6, L7 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3** Minimum Euro 4 Minimum Euro 5 Verbod Interdiction Verbod Interdiction
*alleen voor N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt en voor N3/
uniquement pour N2 dont la masse réf. > 2 610 kg et les N3
** alleen voor L3, L4, L5/
uniquement pour L3, L4, L5
(1)<BESL 2024-03-14/05, art. 2, 009; Inwerkingtreding : 05-04-2024>
§ 2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:
1° de voertuigen voor speciale doeleinden in de betekenis van het koninklijk besluit van 15 maart 1968 die voldoen aan de definitie van kampeerwagen;
2° [3 de voertuigen, waarbij de nummerplaathouder geregistreerd is als huisvesting verlenende ouder in de bevolkingsregisters of het vreemdelingenregister als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister of als ouder vermeld staat op de geboorteakte en waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals bedoeld in artikel 27.4.1van de Wegcode. Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder. De afwijking kan per ouder slechts voor één enkel voertuig worden gevraagd;]3
[3 2/1° de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten. De afwijking kan per mantelzorger slechts voor één enkel voertuig worden gevraagd;]3
3° de voertuigen waarvan de titularis van de nummerplaat of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, [3 ...]3 houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De afwijking kan per speciale kaart slechts voor één enkel voertuig worden gevraagd;
4° de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen en die niet zijn vermeld in punt 2°. Deze afwijking wordt niet toegekend aan de voertuigen van categorie M2 en M3, klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP, zoals bedoeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968 ;
5° de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen;
6° de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld [2 artikel 4, § 2]2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze meer dan dertig jaar in gebruik zijn genomen;
7° de voertuigen die sedert meer dan dertig jaar in gebruik zijn genomen en die gebruikt worden voor toeristische vrijetijdsdoeleinden of andere commerciële doeleinden waarvoor het "oldtimer voertuig" deel uitmaakt van het "businessconcept";
8° de voertuigen die in noodsituaties of bij reddingswerken worden gebruikt op verzoek van de brandweer, de politie, het leger, de civiele bescherming of de wegenautoriteiten;
9° de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;
10° de voertuigen die speciaal aangepast zijn voor markten, kermissen, optochten en ambulante handel, evenals voor de productie van audiovisuele films;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-99d42a57000233a4893b95ad (cited by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
11° uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;
12° mobiele kranen, zoals bedoeld in artikel 1, § 1, 9 van het koninklijk besluit van 15 maart 1968;
13° de voertuigen van klasse M2 en M3 van klasse I, II en A met een plug-in hybride motorisatie die uitgerust zijn met geofencingtechnologie.
14° de voertuigen van categorie M1 met 8 zitplaatsen, die van de bestuurder niet meegerekend, van categorie M2, van categorie M3 en van categorie N1-I, N1-II en N1-III die exclusief worden ingezet voor het schoolvervoer en voor het collectief vervoer van personen met een handicap, in voorvallend geval, samen met hun materiaal of goederen,en die voor het eerst ingeschreven zijn voor 31 december 2025, en dit tot het voertuig in kwestie de levensduur van 11 jaar bereikt vanaf de eerste inschrijving;
15° de prioritaire voertuigen, bedoeld in artikel 37 van de Wegcode;
16° de voertuigen van de krijgsmacht;
17° de landbouwvoertuigen;
18° tot en met 31 december 2024, de motorvoertuigen die niet beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen van categorie N1 met carrosseriecode BC zoals opgenomen in artikel 1.2. van het Koninklijk Besluit van 15 maart 1968.
§ 3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8.
§ 4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 wordt de euronorm van een voertuig wanneer deze niet gekend is overeenkomstig het volgende lid, bepaald op basis van de datum van eerste inschrijving van het voertuig, in overeenstemming met bijlage 1.
De emissienorm van een nationaal voertuig is niet gekend wanneer dit gegeven niet in de databank van de openbare dienst belast met de inschrijving van de voertuigen is opgenomen. De emissienorm van een buitenlands voertuig is niet gekend wanneer dit gegeven niet op het inschrijvingsbewijs staat.
§ 5. Indien op basis van het Europese gelijkvormigheidsattest of een ander document aanvaard door een overheidsinstantie, een andere emissienorm, een andere categorie of een ander brandstoftype van het voertuig dan vermeld in de DIV en/of LEZ-databank kan worden aangetoond, kan de houder van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen met behulp van deze documenten door een aanvraag tot afwijking in te dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en met 9.
§ 6. Indien, in geval een verkeersgeleiding of wegomleiding door politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van buiten de lage-emissiezone verplicht wordt omgeleid via de lage-emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, zal er voor dit voertuig geen administratieve boete worden opgelegd ]1.
----------
(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 3, 009; Inwerkingtreding : 05-04-2024>
(3)<BESL 2024-03-14/05, art. 3,a,b,c, 009; Inwerkingtreding : 01-01-2025>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8aa4990fe358c97d792fb51a (context by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Art. 6.§ 1 Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas.
§ 2 De LEZ-dagpas kan maximaal 8 keer per kalenderjaar aangekocht en gebruikt worden door de betrokken nummerplaat [2 en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022]2. Een kalenderjaar loopt steeds van 1 januari en eindigt op 31 december.
Bij de aanvraag van een LEZ-dagpas moeten minstens de onderstaande gegevens worden vermeld:
1° de nummerplaat van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
2° het type van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
3° de euronorm van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
4° het merk van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
5° land van inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
6° datum van eerste inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
7° de brandstof van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
8° identiteit van de aanvrager.
§ 3 De LEZ-dagpas is geldig na betaling van het retributietarief bedoeld in § 4 van dit artikel en geeft aan het motorvoertuig waarvoor de LEZ-dagpas werd aangeschaft het recht op toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
[3 Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse]3.
De LEZ-dagpas wordt geacht betaald te zijn nadat de gebruikte betalingsinstantie bevestigt dat het retributietarief zoals bepaald in § 4 van dit artikel zal uitgevoerd worden.
§ 4 [2 Het retributietarief wordt vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die vallen onder categorie N2 en N3 en op 35 EUR voor alle andere betrokken voertuigen]2. De LEZ-dagpas kan uitsluitend online worden aangekocht. De betaling van het retributietarief moet via elektronische betaalwijze.
§ 5 De aankoop van een LEZ-dagpas is onvoorwaardelijk en niet-restitueerbaar. In geen enkel geval kan er na de aankoop van een LEZ-dagpas terugbetaling worden gevraagd. De datum van de geldigheid van de LEZ-dagpas kan niet meer worden gewijzigd.
(NOTA : Inwerkingtreding van artikel 6 vastgesteld op 01-10-2018 door MB 2018-09-13/06, art. 1)
----------
(1)<BESL 2019-12-12/22, art. 2, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2022-06-30/02, art. 4, 008; Inwerkingtreding : 11-07-2022>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-61ad6382c8ce2c216485d577 (context by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Art. 7. De in artikel 3.2.16 § 2, 3e lid van het Wetboek bedoelde contractuele of statutaire ambtenaar zijn de ambtenaren die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit.
Deze personen moeten de in artikel 3.2.19 van het Wetboek bedoelde eed hebben afgelegd in de handen van de Directeur-generaal van Gewestelijke Overheidsdienst Brussel Fiscaliteit.
Afdeling 2. - Afwijkingen
```

### brussels-lez-decree-2018-consolidated-2026-11 p-756546e065983f62f9a84f8a (cited by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-aa61d969-30ad-4aec-8338-6f8ca0e23ea6)

```text
Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier.
De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.
Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.
Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking.
Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen.
In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 § 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.
De aanvraag om de afwijking te verlengen, moet minstens drie maanden vóór het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.
De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking.
[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit publiceert de afwijkingen op zijn website.]3
In geval van fraude met betrekking tot de afwijking legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2020-05-20/07, art. 2, 004; Inwerkingtreding : 28-05-2020>
(2)<BESL 2020-12-17/21, art. 3, 005; Inwerkingtreding : 08-01-2021>
(3)<BESL 2022-06-30/02, art. 5, 008; Inwerkingtreding : 11-07-2022>
(4)<BESL 2024-03-14/05, art. 5, 009; Inwerkingtreding : 05-04-2024>
Afdeling 3. - Registratie
```

### brussels-lez-decree-2018-consolidated-2026-11 p-376702a5e35ed2a1a0106489 (cited by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-aa61d969-30ad-4aec-8338-6f8ca0e23ea6)

```text
Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5.
Deze registratie gebeurt op basis van de volgende documenten:
1° Het inschrijvingsbewijs;
2° [1 ...]1
3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren.
[1 [4 Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4.
De hiervoor vermelde documenten moeten bij het registratieformulier worden gevoegd.
De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.
De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie.
Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2019-12-12/22, art. 3, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2020-05-20/07, art. 3, 004; Inwerkingtreding : 28-05-2020>
(3)<BESL 2021-09-22/07, art. 1, 007; Inwerkingtreding : 14-10-2021>
(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>
(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 4. - Controle
Afdeling 1. - Aangeduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-6824bbe639d1df3c541d2474 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 19.Er worden gedoogperiodes ingevoerd, zoals bedoeld in artikel 3.4.1/1 § 2, van het Wetboek.
Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.
Deze periode bedraagt drie maanden.
----------
(1)<BESL 2022-06-30/02, art. 10, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Overgangsperiode
```

### brussels-lez-decree-2018-consolidated-2026-11 p-550b20685396844a876f436d (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 20.Voor de voertuigen die zijn uitgesloten, in uitvoering van artikel 5 van dit besluit, vanaf het jaar 2018 in de lage-emissiezone, wordt de overgangsperiode, zoals voorzien in artikel 3.4.1/1 § 3 van het Wetboek, bepaald op 9 maanden te tellen vanaf 1 januari 2018.
[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een overgangsperiode van 3 maanden voorzien.
Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, § 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2.
[1 ...]1
Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen.
----------
(1)<BESL 2021-09-22/07, art. 2, 007; Inwerkingtreding : 14-10-2021>
(2)<BESL 2022-06-30/02, art. 11, 008; Inwerkingtreding : 11-07-2022>
Afdeling 3. - Dagpas
```

### brussels-lez-decree-2018-consolidated-2026-11 p-059115d72cf63d9696d7f169 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 21. De minister die belast is met financiën bepaalt de datum van inwerkingtreding van artikel 6 van dit besluit.
Afdeling 4. - Inwerkingtreding
```

### brussels-lez-decree-2018-consolidated-2026-11 p-0201175b6ba69f80658a85c4 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 18.De gegevens zoals bedoeld in de nummers 1°, 2°, 4°, 5°, 7° en 8° van artikel 17 van dit besluit worden gedurende het gehele proces van de controle van de LEZ gebruikt ter identificatie van de voertuigen die zich in deze zone bevinden en hun bestuurders en/of eigenaars.
De gegevens worden gebruikt in het kader van de invordering van eventueel verschuldigde boetes ten gevolge van de overtreding van de LEZ-reglementering [2 , evenals voor het versturen van de waarschuwingen tijdens de overgangsperiode zoals voorzien in artikel 20]2.
De gegevens worden gebruikt om te beoordelen of een voertuig toegang heeft tot de LEZ;
De gegevens zoals bedoeld in de nummers 3° en 6° worden gebruikt in het kader van de toepassing van artikel 3.2.16 en 3.2.23 van het Wetboek om:
Een verzoek tot afwijking te beoordelen en te motiveren;
Controle uit te oefenen over een toegekende afwijking.
[1 De andere instellingen die deze gegevens kunnen ontvangen met oog op de latere verwerking voor historische, statistische enwetenschappelijke doeleinden zijn Brussel Mobiliteit, het CIBG en Brussel Preventie en Veiligheid]1.
In het kader van het latere gebruik van de gegevens zoals beschreven in artikel 3.2.17, § 2 van het Wetboek, doet Leefmilieu Brussel een analyse van de cijfergegevens die door Brussel Fiscaliteit worden aangeleverd, onder meer om de naleving, de impact en de pertinentie van de modaliteiten van de lage-emissiezones te evalueren. Een samenvattend rapport wordt éénmaal per jaar gecommuniceerd aan de bevolking via de website die gewijd is aan de lage-emissiezone.
Het hierboven omschreven gebruik van de gegevens wordt geïllustreerd in het schema in bijlage 3 bij dit besluit. Het in deze bijlage vervatte schema is niet exhaustief en moet derhalve dus beschouwd worden als loutere illustratie van de reële werking van de controlesystemen.
[2 Het jaarlijkse evaluatierapport van de LEZ wordt toegezonden aan het Comité van klimaatexperts dat is opgericht bij artikel 1.5.1, § 2 van het Wetboek. Op verzoek van de Brusselse Hoofdstedelijke Regering doet het Comité van klimaatexperts op deze basis aanbevelingen over de ontwikkeling en de geschiktheid van de toegangsbeperking tot de LEZ]2.
----------
(1)<BESL 2018-09-27/04, art. 4, 002; Inwerkingtreding : 20-10-2018>
(2)<BESL 2022-06-30/02, art. 9, 008; Inwerkingtreding : 11-07-2022>
HOOFDSTUK 6. - Inwerkingtreding
Afdeling 1. - Gedoogperiode
```

### brussels-air-climate-energy-code-2013 p-1477b75a5bf145cb2606f0dc (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.1.Voor elke ton kooldioxide-equivalent die een installatie uitstoot en waarvoor de exploitant geen emissierechten heeft ingeleverd, bedraagt de boete, ten laste van de exploitant, 100 euro.
[2 Voor elke ton uitgestoten kooldioxide waarvoor de gereglementeerde entiteit geen emissierechten heeft ingeleverd, uiterlijk op 30 september van elk jaar, overeenkomstig artikel 3.3.16/10, bedraagt de boete, ten laste van de gereglementeerde entiteit, 100 euro.]2
[2 Deze bedragen worden]2 op 1 januari van elk jaar aangepast aan het [1 Europese]1 indexcijfer der consumptieprijzen [1 ...]1 van de maand december die eraan voorafgaat.
De betaling van de boete op de overtollige emissies ontheft de exploitant [2 of de gereglementeerde entiteit]2 niet van de verplichting, bij de inlevering van de emissierechten die overeenstemmen met het volgende kalenderjaar, een hoeveelheid emissierechten in te leveren die gelijk is aan deze overtollige emissies.
----------
(1)<ORD 2015-12-18/51, art. 15, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2025-02-13/04, art. 36, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-81a1b3e07d000963097c155b (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.1/1. [1 § 1. Een administratieve boete wordt opgelegd voor elke inbreuk op de artikelen 3.2.16 tot en met 3.2.27 en de uitvoeringsbesluiten ervan.
Na afloop van de overgangsperiode, bedraagt de boete 350 euro.
§ 2. Gedoogperiode
In afwijking van § 1, mag de Regering gedoogperiodes inlassen. Tijdens deze ononderbroken periodes, wordt er geen administratieve boete opgelegd voor elke inbreuk begaan met hetzelfde voertuig.
Het instellen van een beroep schorst deze gedoogperiode niet.
§ 3. Overgangsperiode
De Regering kan, in afwijking van § 1, voorzien in overgangsperiodes voor de toepassing. Tijdens deze ononderbroken periodes aan het begin van elke nieuwe fase van de lage-emissiezone, wordt voor geen enkele begane overtreding een administratieve boete opgelegd.
Er worden nog steeds controles uitgevoerd tijdens deze periodes, maar de bestuurders en/of eigenaars van de voertuigen in overtreding krijgen een verwittiging in plaats van een boete.
§ 4. De personen die betaling verschuldigd zijn, zijn gehouden om, mondeling of schriftelijk, op verzoek van de op basis van de wetgeving betreffende de lage-emissiezones in het Brussels Hoofdstedelijk Gewest betrokken ambtenaren, alle inlichtingen te verstrekken die aan hen gevraagd worden, om de precieze inning te controleren van de bedragen vermeld in § 1, te hunner laste of ten laste van derden. Elke weigering tot het verstrekken van inlichtingen en elke onjuiste of onvolledige mededeling van inlichtingen leidt tot een administratieve boete van 25 euro.
Deze inlichtingen dienen verstrekt te worden binnen de maand na het verzoek om inlichtingen of onmiddellijk in het geval van een controle op de openbare weg. Het niet-naleven van deze verplichting leidt tot een administratieve boete van 25 euro.
Elke onjuiste of onvolledig informatie verstrekt tijdens een registratie met betrekking tot de lage-emissiezone(s) geeft desgevallend aanleiding tot een administratieve boete van 25 euro.
§ 5. In afwijking van artikel 3.4.2, zijn de modaliteiten voor de boete- en de beroepsprocedures deze die bepaald worden in de artikelen 3.2.16 tot en met 3.2.27 en in dit artikel.
§ 6. Het niet-naleven van de verplichting tot registratie voor de toegang tot de lage-emissiezone(s) leidt tot een administratieve boete van 150 euro buiten de overgangsperiodes.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 15, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-d13143edbf86ea94470ccf25 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.2.Onder voorbehoud van het tweede lid, zijn de procedureregels voor het opleggen van boetes en het instellen van beroep die welke zijn vastgelegd door [1 [3 de artikelen 45, leden 1, 2, 4 en 6, 47, 49, 50, 51, 52, 53 et 54]3 van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1.
In afwijking van artikel [1 45, vijfde lid, van het Wetboek voor de inspectie, de preventie, de bestraffing van misdrijven en voor de milieuaansprakelijkheid]1, worden de ontvangsten gestort in het Klimaatfonds bedoeld in artikel 4.1.4 van onderhavig Wetboek en de beslissing om een administratieve boete op te leggen wordt niet aan de Procureur des Konings meegedeeld.
----------
(1)<ORD 2014-05-08/54, art. 152, 002; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
(2)<ORD 2018-07-23/10, art. 33, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2022-12-15/26, art. 7, 016; Inwerkingtreding : 01-06-2023>
HOOFDSTUK 2. - Strafrechtelijke sancties
```

### brussels-lez-postponement-ordinance-2024-10-17 p-877546c31862994a74bdc3ec (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-499b552dfe31a0d2e8662ddf (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, ingevoegd bij de ordonnantie van 7 december 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, eerste lid, worden de woorden ", onder voorbehoud van de toepassing van paragraaf 6," ingevoegd tussen het woord "zoals " en de woorden "bepaald door de Regering.";
2° het artikel wordt aangevuld met een paragraaf 6, luidende:
" § 6. Motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II et N1-III, N2, N3, L1, L2, L3, L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026.
Elke titularis van de nummerplaat van het motor-voertuig dat in de voormelde periode in de lage-emissiezone rijdt en door middel van nummer-plaatherkenning geïdentificeerd wordt, wordt in kennis gesteld van de datum waarop het motorvoertuig niet meer toegelaten is in de lage-emissiezone, de gevolgen van het rijden met een niet-toegelaten motorvoertuig na deze datum in de lage-emissiezone en de voorziene begeleidende maatregelen. De Regering kan de vorm en de inhoud van de kennisgeving nader bepalen.".
```

### brussels-lez-postponement-ordinance-2024-10-17 p-9d255a26f8fabfe444bfeeb7 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-55525d5a8dae4508ffb033e6 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Parlementaire werkzaamheden
Documenten van het Parlement: Gewone zitting 2024 A-10/1 Voorstel van ordonnantie Gewone zitting 2024-2025 A-10/2 Verslag A-10/3 Amendementen na verslag Integraal verslag: Bespreking en aanneming: vergadering van vrijdag 4 oktober 2024.
```

### constitutional-court-2025-174 p-65a3e5b300cb4a38a3d961ec (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025 ».
Niettegenstaande de bewoordingen van de voormelde ordonnantie blijkt uit de lezing van
```

### constitutional-court-2025-174 p-dd1f8558cdecd411b99ba9a9 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd
doorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-
emissiezone.
B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing
zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van
30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025.
B.1.6. De bestreden ordonnantie van het Brusselse Hoofdstedelijke Gewest van
21 maart 2025 « tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in
de lage-emissiezone tot 31 december 2026 » (hierna : de ordonnantie van 21 maart 2025)
bepaalt :
ECLI:BE:GHCC:2025:ARR.174
13
« Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing wordt paragraaf 6, ingevoegd bij de
ordonnantie van 17 oktober 2024, vervangen als volgt :
‘ § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na
1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke
Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn
toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026 :
```

### constitutional-court-2025-174 p-395aca3b886c5ccf844cb3b5 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,
Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een
dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of
aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7. ’.
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
die studie zijn er doelgroepen die kunnen worden afgebakend, met dien verstande dat « in het
Brussels Gewest […] 5,7 % van de gedepriveerde huishoudens een auto [bezit] » (ibid., p. 45).
Rekening houdend met hetgeen in B.8.2 is vermeld, kan de aangevoerde hoogdringendheid,
namelijk de zeer korte tijdspanne tussen de verkiezingen van 2024 en de datum van
1 januari 2025, op zich niet volstaan om de ontstentenis van specifieke
begeleidingsmaatregelen te verantwoorden.
Een groot aantal personen kan dus, als gevolg van de bestreden veralgemeende maatregel,
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de loutere opeenvolging van
gezondheids-, energie- en inflatiecrisissen niet zulk een onevenredige weerslag van de
doorgevoerde wijziging verantwoorden. Ook de verwijzing naar het draagvlak bij de bevolking
kan geen verantwoording bieden voor een maatregel die afbreuk doet aan de rechten van een
bepaalde bevolkingscategorie.
ECLI:BE:GHCC:2025:ARR.174
22
B.8.4. Rekening houdend met die elementen, kan het argument dat is afgeleid uit de
bescherming van de gezinnen met een laag inkomen, de aanzienlijke achteruitgang van het
beschermingsniveau van het recht op gezondheid en van het recht op een gezond leefmilieu die
de bestreden veralgemeende maatregel met zich meebrengt, niet verantwoorden.
B.9. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
```

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
met name van de context van het daar bestaande drukke wegverkeer, en bij ontstentenis van
een verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu niet verantwoorden. Het is overigens niet aangetoond dat het niet uitstellen
van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een economische
afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van pendelaars
zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt getroffen,
doet daaraan geen afbreuk.
B.10. Het enige middel is gegrond.
ECLI:BE:GHCC:2025:ARR.174
23
Om die redenen,
het Hof
vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025
« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 december 2025.
```

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b, lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a6b82fa335a36bfda09cac26 (context by lk-aa61d969-30ad-4aec-8338-6f8ca0e23ea6)

```text
Art. 10.De in artikel 3.2.20 van het Wetboek bedoelde contractuele of statutaire personeelsleden zijn de personeelsleden die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit die de eed hebben afgelegd zoals bedoeld in artikel 3.2.19 van het Wetboek.
[1 Voor de mobiele controle zijn de contractuele of statutaire personeelsleden bedoeld in artikel 3.2.20 van het Wetboek de personeelsleden van Brussel Mobiliteit die de eed hebben afgelegd zoals bedoeld in artikel 3.2.19 van het Wetboek]1
----------
(1)<BESL 2022-06-30/02, art. 6, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Eedaflegging
```

### brussels-lez-decree-2018-consolidated-2026-11 p-c28df3c770d3515c0e11235b (context by lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26)

```text
Art. 3.[1 Voor de toepassing van dit besluit worden hybride voertuigen op dezelfde wijze behandeld als de andere motorvoertuigen]1.
----------
(1)<BESL 2022-06-30/02, art. 2, 008; Inwerkingtreding : 11-07-2022>
HOOFDSTUK 2. - Bepaling van en toegang tot de lage-emissiezones
```

### brussels-lez-decree-2018-consolidated-2026-11 p-c92ddc9bf5e3fe842256af00 (cited by lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Art. 4.§ 1 In uitvoering van artikel 3.2.16 van het Wetboek wordt op het grondgebied van het Brussels Hoofdstedelijk Gewest een lage-emissiezone in de zin van onderhavig besluit gecreëerd die het grondgebied van het administratief arrondissement "Brussel-Hoofdstad" omvat,[1 ...]1 afgezien van de weggedeelten die aangeduid zijn als "de Ring" in het Brussels Hoofdstedelijk Gewest.
§ 2 De toegangswegen tot bepaalde overstapparkings, alsook deze die de bereikbaarheid verzekeren tot de Ring voor het vekeer dat van buiten de zone komt, zoals opgenomen in bijlage 2, zijn uitgesloten van de lage-emissiezone.
§ 3 Zonder afbreuk te doen aan artikel 5, is deze lage-emissiezone overeenkomstig artikel 3.2.16, § 1 van het Wetboek, permanent en van toepassing op elk voertuig, ingeschreven in België of in het buitenland, dat de openbare weg in de voornoemde zone gebruikt.
----------
(1)<BESL 2018-09-27/04, art. 2, 002; Inwerkingtreding : 20-10-2018>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-3929148ea663350266c4f04d (cited by lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Art. 5.[1 § 1. Zonder afbreuk te doen aan paragraaf 2, gezien de emissies van luchtverontreinigende stoffen van de gemotoriseerde voertuigen, is de toegang tot de lage-emissiezone enkel toegelaten voor:
1° de gemotoriseerde voertuigen waarvan de motor geen luchtverontreinigende stoffen uitstoot, zoals elektrische voertuigen en de voertuigen die werken op waterstof;
2° de motorvoertuigen van categorie M1, M2 en M3 van klasse I, klasse II, klasse III, klasse A, klasse B en N1-1, N1-II, en N1-III die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2018 tot en met 31 december 2018,:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm II of 2;
2) de voertuigen met een benzine- of aardgasmotor;
b) vanaf 1 januari 2019 tot en met 31 december 2019:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm III of 3;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
c) vanaf 1 januari 2020 tot en met 31 december 2021:
1) de voertuigen waarvan de dieselmotor ten minste voldoet aan de euronorm IV of 4;
2) de voertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
d) vanaf 1 januari 2022 tot en met 31 december 2024:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm V of 5, 5a of 5b;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:
Categorieën van voertuigen/
Catégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036
M1 Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
```

### brussels-lez-decree-2018-consolidated-2026-11 p-fff56aae6c4aafceb5a2d174 (context by lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Tekst
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-f2fc9059583bcdf96a96d108 (cited by lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1° Wetboek: de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;
3° CIBG: Het Centrum voor Informatica voor het Brusselse Gewest;
4° Motorvoertuigen van categorie M1: motorvoertuigen uit categorie M1, bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
5° Motorvoertuigen van categorie M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B: de motorvoertuigen uit deze categorieën zoals bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
6° Motorvoertuigen van categorie N1-I: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa minder is dan of gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I;
7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend met gewichtsklassen N1-II;
8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.760 kg, overeenstemmend met gewichtsklassen N1-III;
9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie; het betreft de massa van het voertuig in rijklare toestand, verminderd met een massa van 75 kg voor de bestuurder en vermeerderd met een massa van 100 kg;
10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk besluit van 15 maart 1968;
11° Motorvoertuigen van categorie L1, L2, L3, L4, L5, L6, L7: motorvoertuigen uit categorie L1, L2, L3, L4, L5, L6, L7, bedoeld in het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen.;
12° Euronorm I, II, III, IV, V, EEV, VI, VId ou VIe: de norm die van toepassing is op de voertuigen uit de categorieën M3 die voldoen aan de emissienormen, bedoeld in de Europese richtlijnen 88/77/EEG en 2005/55/EG en in de verordening (EG) nr. 595/2009;
13° Euronorm 1, 2, 3, 4, 5, 6, 6d-TEMP of 6d: de norm die van toepassing is op de personenwagens en lichte bedrijfsvoertuigen die voldoen aan de corresponderende emissienormen, bedoeld in richtlijn 70/220/EEG en in de verordeningen (EG) nrs. 715/2007 en 136/2014;
14° Aardgas: vloeibaar of samengeperst aardgas;
15° Koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
16° Ring: openbare weg ingedeeld in de categorie van de autosnelwegen en "Ring om Brussel" genoemd in het koninklijk besluit van 15 mei 1981 waarbij de autosnelweg "Ring om Brussel" aan het stelsel van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen wordt onderworpen;
17° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, bedoeld bij artikel 37, § 19, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
18° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;
19° ANPR camera: camera die automatisch nummerplaten herkent;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a4a349373cc0624f3992e882 (context by lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26, lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d)

```text
20° Elektrisch voertuig: voertuig dat uitsluitend aangedreven wordt door een elektromotor;
21° Voertuig dat werkt op waterstof: voertuig dat waterstof gebruikt als enige energiebron;
22° Brussel Mobiliteit: Administratie van de Gewestelijk Overheidsdienst Brussel belast met uitrustingen, infrastructuur en vervoer;
23° Brussel Preventie en Veiligheid: Brussel Preventie en Veiligheid zoals opgericht door de Ordonnantie van 28 mei 2015 tot oprichting van een instelling van openbaar nut waarin het beheer van het preventie- en veiligheidsbeleid in het Brussels Hoofdstedelijk Gewest is samengebracht;
24° Voertuig met plug-in hybride motorisatie: voertuig dat een dubbele motor combineert, een verbrandingsmotor enerzijds en een elektromotor anderzijds, waarvan de tractiebatterij ontworpen is om te worden opgeladen door aansluiting op een externe energiebron;
25° Geofencingtechnologie: geolokaliseringstechnologie waarmee gegarandeerd kan worden dat het plug-in hybride voertuig uitsluitend de elektromotor gebruikt binnen de Lage-emissiezone.
26° : Landbouwvoertuigen: voertuigen van categorie T en C zoals opgenomen in artikel 1, § 1, 5. en 6. van het Koninklijk Besluit van 15 maart 1968]1.
[2 27° mantelzorger met sociale rechten: de mantelzorger die erkend is voor de toekenning van sociale rechten in de zin van artikel 4/1 van de wet van 12 mei 2014 betreffende de erkenning van de mantelzorger;
28° mobiele controle: de controle op de openbare weg zoals bedoeld in artikel 3.2.19 van het Wetboek.]2
----------
(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 1, 009; Inwerkingtreding : 05-04-2024>
```


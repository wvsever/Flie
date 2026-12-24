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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 }
]
```

## lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a

- inputSha256: `0ea59180db156ff1297daa09d9a8a3b5fae800c7beefb7ef1cdb74ce94931abe`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (context), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (cited), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (context), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (cited), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (context), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (cited), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (cited), eu-f-gas-regulation-2024-573/p-f6681088731e18249f2fa385 (context), eu-f-gas-regulation-2024-573/p-bb6ddc02ae00df48cda1a69b (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (cited), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-fgas-implementing-regulation-2024-2174/p-9d4f8da5bfe614899bc4b913 (context), eu-fgas-implementing-regulation-2024-2174/p-3a758adf06bbdb4cdbf11689 (cited), eu-fgas-implementing-regulation-2024-2174/p-a95ba172530ad213f7610933 (context), eu-fgas-implementing-regulation-2024-2174/p-692390ba3bcf9911582bb177 (context), eu-fgas-implementing-regulation-2024-2174/p-62031023779d41f1c6699372 (cited), eu-fgas-implementing-regulation-2024-2174/p-8752c0371a1de95b4db71b6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a","kind":"obligation","title":"F-gas label on containers of reclaimed or recycled gas","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-5f7515f155a04f1275352373","quote":"Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-5f7515f155a04f1275352373","quote":"alle houders van gefluoreerde broeikasgassen;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b417e7a7994f83a2f9fc73a9","quote":"“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a4b0924c5eed93d4a4666145","quote":"Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aede859d3e3f2c056252a737","quote":"Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024."},{"id":"e8","sourceId":"eu-fgas-implementing-regulation-2024-2174","passageId":"p-3a758adf06bbdb4cdbf11689","quote":"“100 % gerecycled” voor in de bijlagen I en II bij Verordening (EU) 2024/573 vermelde gerecyclede gefluoreerde broeikasgassen die geen nieuw geproduceerde stoffen bevatten;"},{"id":"e9","sourceId":"eu-fgas-implementing-regulation-2024-2174","passageId":"p-3a758adf06bbdb4cdbf11689","quote":"“100 % geregenereerd” voor in de bijlagen I en II bij Verordening (EU) 2024/573 vermelde geregenereerde gefluoreerde broeikasgassen die geen nieuw geproduceerde stoffen bevatten, of, in het geval van mengsels, de vermelding dat het toegevoegde aandeel nieuw geproduceerde stoffen, om de mengselsamenstelling aan te passen, niet meer dan 10 % van de massa van het mengsel uitmaakt;"},{"id":"e10","sourceId":"eu-fgas-implementing-regulation-2024-2174","passageId":"p-3a758adf06bbdb4cdbf11689","quote":"moet de informatie bedoeld in artikel 12, leden 3, 5 en 7 tot en met 15, van Verordening (EU) 2024/573, naargelang het geval, worden vermeld in de rubriek voor aanvullende informatie op het in artikel 25 van Verordening (EG) nr. 1272/2008 bedoelde etiket."},{"id":"e11","sourceId":"eu-fgas-implementing-regulation-2024-2174","passageId":"p-62031023779d41f1c6699372","quote":"Zij is van toepassing met ingang van 1 januari 2025."}],"actor":{"text":"Undertaking that places on the market, further supplies or offers to other persons containers ('houders': receptacles designed primarily for transporting or storing F-gases, Art. 3(10)) holding reclaimed or recycled F-gases listed in Annex I or II. Art. 12(7) is worded passively and names no duty-bearer; the responsible party follows from Art. 12(1), which allows all F-gas containers to be placed on the market, further supplied or offered to other persons only when labelled.","evidenceIds":["e1","e3","e4","e5"]},"action":{"text":"Supply or offer such a container only with a label stating that the substance is reclaimed or recycled; for reclaimed gas the label also states the batch number and the name and address of the reclamation facility in the Union.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The container holds reclaimed or recycled F-gas listed in Annex I or II; containers of other gas fall under the other paragraphs of Art. 12, not this one.","evidenceIds":["e1"]},{"text":"The container is placed on the market, further supplied or offered to another person (Art. 12(1), point g). The text does not state a labelling duty for an installer's own recovery container that is never supplied or offered to anyone.","evidenceIds":["e3","e4"]},{"text":"Label wording under Commission Implementing Regulation (EU) 2024/2174, Art. 1(7): '100 % gerecycled' for recycled Annex I or II gas containing no newly produced substances; '100 % geregenereerd' for reclaimed gas containing no newly produced substances or, for mixtures, the statement that the newly produced share added to adjust the composition does not exceed 10 % of the mixture's mass. Where the container must also be labelled under Regulation (EC) No 1272/2008, this information goes in the supplementary-information section of that label (Art. 1(6)).","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"Art. 12 of Regulation (EU) 2024/573 applies from 1 January 2025 (Art. 38); for facts up to and including 31 December 2024, Art. 12 of Regulation (EU) No 517/2014 as applicable on 10 March 2024 continued to apply (Art. 37(2)). Implementing Regulation (EU) 2024/2174 applies from 1 January 2025.","evidenceIds":["e6","e7","e11"]}],"limitations":["Regulation (EU) No 517/2014 is not archived; the content of its Art. 12 for facts before 2025 is not stated here. Implementing Regulation (EU) 2025/1870 corrects only the Polish version of 2024/2174 and does not change the Dutch text. Compliant labelling does not authorise the use of the gas for servicing; the Art. 13 servicing bans and their reclaimed/recycled-gas derogations are separate records.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: actor rebuilt: 'houders' are containers (Art. 3(10)), not persons; the duty-bearer is the undertaking placing on the market, further supplying or offering the container (Art. 12(1)(g)). Added the Art. 38 / Art. 37(2) application dates and the Implementing Regulation (EU) 2024/2174 label wording. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6","e11"],"note":"Art. 12 of Regulation (EU) 2024/573 (Art. 38) and Implementing Regulation (EU) 2024/2174 (Art. 3) both apply from 1 January 2025. Until then Art. 12 of Regulation (EU) No 517/2014 applied. Part of the quoted Dutch text comes from a later corrigendum, read as correcting the text from the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e

- inputSha256: `c983bffad4e88c3033a775801a51576c3e429f66513e6c7d45feed1ef0dce002`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-dc213f520dbafc20b312bb1a (context), eu-f-gas-regulation-2024-573/p-0510d2333c24008666f55ff0 (cited), eu-f-gas-regulation-2024-573/p-68c90cf2a98151712327a058 (cited), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-f3487d3d62031ab0afd03a52 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e","kind":"obligation","title":"Regulation (EU) 2024/573, Art. 8(8), first sentence: from 1 January 2025 building owners and contractors must avoid emissions as far as possible when foam panels containing listed F-gases are removed during renovation, refurbishment or demolition, by ensuring that the gases are destroyed","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-68c90cf2a98151712327a058","quote":"In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-68c90cf2a98151712327a058","quote":"Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof."}],"actor":{"text":"Building owners and contractors","evidenceIds":["e1"]},"action":{"text":"Must ensure that emissions are avoided as far as possible during the works, by ensuring that the gases are destroyed when the foams or the gases are handled.","evidenceIds":["e1"]},"conditions":[{"text":"Renovation, refurbishment or demolition works that involve the removal of foam panels.","evidenceIds":["e1"]},{"text":"The panels contain foam with fluorinated greenhouse gases listed in Annex I or in section 1 of Annex II.","evidenceIds":["e1"]},{"text":"A 'foam panel' is a structure made of layers containing a foam and a rigid material, such as wood or metal, bonded to one or both sides (Art. 3(45)). Foam in laminated boards (foam boards covered with a thin layer of flexible material such as plastic, Art. 3(46)) installed in cavities or built-up structures falls under the separate Art. 8(9).","evidenceIds":["e2","e5","e6"]},{"text":"Destruction technology (Art. 8(11)): gases listed in section 1 of Annex I, and products containing them, may be destroyed only with technologies approved by the parties to the Montreal Protocol. Other fluorinated greenhouse gases for which no technology has yet been approved may be destroyed only with a technology that complies with EU and national waste law, and only if the additional requirements of that law are met.","evidenceIds":["e3","e4"]}],"timing":[{"text":"From 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Art. 8(8) names building owners and contractors together. It does not divide the duty between them; how it is shared in a given project is UNKNOWN on the archived text.","If the gases are recovered, only appropriately qualified natural persons may do so: see lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a. Art. 8(8) does not say what may be done with recovered gas other than destruction.","The documentation rule for technically infeasible removal stands in Art. 8(9), second subparagraph, and refers to the foams of that paragraph (lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005). Art. 8(8) contains no such rule.","Which gas a given panel contains, and which destruction technologies the parties to the Protocol have approved, are facts outside the archived text. Waste-law duties for the removed panels are not covered here.","Read in the archived Dutch consolidation of Regulation (EU) 2024/573 (with corrigenda; Art. 8(8) carries the marker C1); the English wording is a translation. Other language versions, the authentic Official Journal text, later amendments and Belgian or regional implementation were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Art. 8(8) of Regulation (EU) 2024/573 names 1 January 2025 as the start of this duty. Part of the quoted Dutch text comes from a later corrigendum, read as correcting the text from the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5bc8d274-a16b-46c8-8d3f-7c9e24b10004","evidenceIds":["e1"],"note":"Art. 8(8), first sentence, split from the composite record."}]}
```

## lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f

- inputSha256: `57f8f345fb5f93cef2bc13c5a8c68cebd403c3cbb0da81b17c8ba0b4761187d6`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-17ce83cbc9f52e6225dd42b1 (context), eu-f-gas-regulation-2024-573/p-aedb66dee82941a2b87665ca (cited), eu-f-gas-regulation-2024-573/p-b74e06c07974f48e5ea039e4 (cited), eu-f-gas-regulation-2024-573/p-650d8dfae9dcaf59c01ba7ad (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f","kind":"obligation","title":"F-gas equipment register","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de datums waarop de uit hoofde van artikel 5, lid 1, controles zijn uitgevoerd en de resultaten daarvan, alsook de datums en resultaten van eventuele reparaties van lekken;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheid teruggewonnen gassen;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"indien gassen worden toegevoegd, de hoeveelheid en het type van die gassen en of die gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf in de Unie en, waar van toepassing, het certificeringsnummer;"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gassen terug te winnen en te verwijderen."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Operator of equipment requiring leak checks under Article 5(1)","evidenceIds":["e1","e2"]},"action":{"text":"Keep, for each unit of that equipment, a register containing: (a) the quantity and type of gas in the equipment, with the quantity added at installation stated separately where applicable; (b) quantities added during maintenance, servicing or because of leakage, with the date; (c) the quantity recovered; (d) where gas is added, its quantity and type and whether it is recycled or reclaimed, with the name and address of the recycling or reclamation undertaking in the Union and, where applicable, its certificate number; (e) the identity of the undertaking that installed, serviced, maintained and, where applicable, recovered, repaired, leak-checked or decommissioned the equipment, with its certificate number where applicable and, for a legal person, the identification of both the undertaking and the natural person who did the work; (f) the dates and results of the Art. 5(1) checks and of any leak repairs; (g) on decommissioning, the measures taken to recover and dispose of the gas.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The equipment must be leak-checked under Art. 5(1); equipment not subject to Art. 5(1) checks does not trigger this register.","evidenceIds":["e1"]}],"exceptions":[{"text":"The five-year retention and availability rules of Art. 7(2) do not apply where the Art. 7(1) data are entered in a database set up by the competent authorities.","evidenceIds":["e9"]}],"timing":[{"text":"The operator keeps the register data for at least five years and makes them available on request to the competent authority of the Member State concerned or to the Commission (Art. 7(2)).","evidenceIds":["e9","e10","e11"]}],"limitations":["The Art. 5(1) leak-check thresholds are a separate record; the copy that the servicing undertaking must keep under Art. 7(2)(b) is lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d. Whether a Belgian or regional competent-authority database within Art. 7(2) exists is not established here. https://eur-lex.europa.eu/eli/reg/2024/573/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: register content moved from the condition into the action and every Art. 7(1)(a)-(g) item quoted; added the operator's Art. 7(2)(a) five-year retention, availability on request and the competent-authority database exception. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e12","e13","e14"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 7. Similar rules of the earlier Regulation (EU) No 517/2014 were not checked. Under Art. 5(5), some mobile equipment is exempt from leak checks until 12 March 2027, so the register covers it only after that."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005

- inputSha256: `7b19847897bd785a333f5a5e22d30a6ac1bf25144c18beb4e1b05bda7b87af9f`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (context), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005","kind":"obligation","title":"F-gas refillable container return arrangement","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Undertaking placing refillable F-gas containers on market","evidenceIds":["e1"]},"action":{"text":"Provide a declaration of conformity including evidence that binding arrangements are in place for returning the containers for refilling, identifying the relevant actors, their obligations and the logistics; those arrangements are to be made binding on the distributors who supply the refillable containers to end users (Art. 11(4) is passive on who makes them binding).","evidenceIds":["e1","e4"]},"conditions":[{"text":"The undertaking first places refillable F-gas containers on the Union market within Article 3(6). Mere purchase/use of another supplier's containers is not that role.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Keep the declaration for at least five years from placing the refillable containers on the market and make it available on request to the competent authority of the Member State concerned or to the Commission.","evidenceIds":["e3"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj. Commission stakeholder guidance (not binding) https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. The supplier's own five-year evidence duty is lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006. Art. 11(4) lets the Commission set, by implementing act, the essential elements of the declaration; no such act is archived, so whether one applies is unknown.","LR5 improvement 2026-12-16: added that the return arrangements are made binding on distributors supplying end users and that the retained declaration is made available on request to the competent authority or the Commission (Art. 11(4)); guidance labelled as not binding."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e5","e6","e7"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 11(4). Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005

- inputSha256: `a0064cff2eef1599558a17181dceb9f78c33c7e814cd2371d421121d34babb14`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-dc213f520dbafc20b312bb1a (context), eu-f-gas-regulation-2024-573/p-0510d2333c24008666f55ff0 (cited), eu-f-gas-regulation-2024-573/p-68c90cf2a98151712327a058 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005","kind":"obligation","title":"F-gas laminated-board foam: documenting technical infeasibility of removal","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Wanneer de verwijdering van de schuimen zoals bedoeld in de eerste alinea technisch niet haalbaar is, stelt de eigenaar van het gebouw of de aannemer documenten op waaruit de onhaalbaarheid van de verwijdering in het specifieke geval blijkt."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Dergelijke documentatie wordt gedurende vijf jaar bewaard en, op verzoek, ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"“gelamineerde plaat”: een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof."}],"actor":{"text":"Building owner or contractor carrying out the works","evidenceIds":["e1","e3"]},"action":{"text":"Draw up documents showing that removal of the foams is technically not feasible in the specific case, keep them for five years and make them available on request to the competent authority of the Member State concerned or to the Commission.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Renovation, refurbishment or demolition works involving removal of foams in laminated boards (foam boards covered with a thin layer of flexible material such as plastic, Art. 3(46)) installed in cavities or built structures and containing F-gases listed in Annex I or Annex II section 1 (Art. 8(9), first subparagraph).","evidenceIds":["e3","e4"]},{"text":"Removal of those foams is technically not feasible in the specific case. Cost alone is not named as a ground; the duty does not cover foam panels under Art. 8(8), which is a separate rule (lk-5bc8d274-a16b-46c8-8d3f-7c9e24b10004).","evidenceIds":["e1"]}],"timing":[{"text":"From 1 January 2025, the start date of the Art. 8(9) first-subparagraph regime to which the documentation duty refers (C1 corrigendum text); documentation kept for five years.","evidenceIds":["e1","e2","e3"]}],"limitations":["Check equipment or foam classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: scope of Art. 8(9) first subparagraph (works, laminated-board definition Art. 3(46), location and gas annexes) and the 1 January 2025 start added with evidence; availability on request kept. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e3"],"note":"Start of the rule in Art. 8(9) of Regulation (EU) 2024/573 on foam in laminated boards. The documentation duty refers to that rule and has no separate date. Part of the quoted Dutch text comes from a later corrigendum, read as correcting the text from the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006

- inputSha256: `ec360c98d419b784eea46358161d1263e74610b57ccd826e08178b9553430368`
- dependencyDigests: `{"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005": "95a1c81bc33f85c6049ecaf42e3e129a90c3f582754decac0f80ecf2092bac3f"}`
- passages: eu-f-gas-regulation-2024-573/p-85384a4d0134cd79db2920c0 (context), eu-f-gas-regulation-2024-573/p-d02b3ed320151f62d82ea898 (cited), eu-f-gas-regulation-2024-573/p-d683eef18976729a43ce29ed (cited), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-b60938ae851225d69f19cce3 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006","kind":"obligation","title":"Precharged equipment conformity declaration and retention","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d683eef18976729a43ce29ed","quote":"Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Manufacturer or importer of Article 19(1) products","evidenceIds":["e1","e2"]},"action":{"text":"Fully document quota compliance, draw up declaration of conformity and retain both for competent authority or Commission on request.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The manufacturer or importer places covered precharged products or equipment on the Union market within Article 3(6) and Article 19(1), subject to Article 19(6).","evidenceIds":["e1","e3","e4"]}],"exceptions":[{"text":"Article 19(6): Article 19 is inapplicable when the undertaking places less than 10 tonnes CO2-equivalent of HFCs in Article 19(1) products or equipment on the market per year; exactly 10 tonnes is not exempt. This does not exempt other F-gas obligations.","evidenceIds":["e4"]}],"timing":[{"text":"At least five years after placing on market.","evidenceIds":["e1","e2"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","For the declaration format and supporting documentation use Implementing Regulation (EU) 2025/2155; verify the current version and annex separately."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5","e6","e7","e8"],"note":"Latest start among the products of Art. 19(1) of Regulation (EU) 2024/573: metered-dose inhalers from 1 January 2025. For refrigeration, air conditioning and heat pumps Art. 38 sets no later date than the entry into force on 11 March 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005","evidenceIds":["e4"],"note":"Article 19(1) covered product and quota scope is a prerequisite."}]}
```

## lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008

- inputSha256: `2f61adf078a7f577bf829e0c381596064a0449cfe804709ae644a08b12df6467`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (context), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (cited), eu-f-gas-regulation-2024-573/p-7fe7a9b03eb815628f1e1989 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008","kind":"exception","title":"F-gas existing switchgear repair components","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Operator or installer","evidenceIds":["e1"]},"action":{"text":"May install parts for repair or servicing of existing electrical switchgear provided the gas change does not increase GWP or quantity.","evidenceIds":["e1"]},"limitations":["Check equipment classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e2","e3","e4"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 13(18). Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007

- inputSha256: `2d38b742c7341a7bbbf4d9ab854a7ca84208cb772e34e8b01d94d53d89d313d9`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (cited), eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (cited), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (context), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007","kind":"exception","title":"Electrical switchgear pre-order derogation","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Wanneer de elektrische schakelinrichting in bedrijf worden gesteld bij toepassing van een in lid 11, 12, 14 of 15 bedoelde afwijking, stelt de exploitant de bevoegde autoriteit in de lidstaat daarvan in kennis."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0544b893f398c4d415cb59fa","quote":"vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;"}],"actor":{"text":"Operator","evidenceIds":["e1"]},"action":{"text":"Article 13(9) does not apply if operator demonstrates order was placed before 11 March 2024.","evidenceIds":["e1"]},"conditions":[{"text":"When relying on this derogation, the operator keeps supporting documentation for at least five years, makes it available on request to the competent authority or the Commission, and notifies the competent authority in the Member State when the switchgear is put into operation (Article 13(16) and (17)).","evidenceIds":["e2","e3"]}],"limitations":["Check equipment or foam classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4"],"note":"First date on which the prohibition of Art. 13(9) of Regulation (EU) 2024/573 applies (switchgear up to 24 kV), and so the first date on which this exception matters. The exception itself is in force since 11 March 2024. For other switchgear the prohibition starts in 2028, 2030 or 2032."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003

- inputSha256: `6ef82323e4cf6e0cebba4510b9a827c136058c82ee778dd98fa32774f766f5cf`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-490fc77ea106711239c4d58f (context), eu-f-gas-regulation-2024-573/p-65037f2ee55d83843ee7a4fc (cited), eu-f-gas-regulation-2024-573/p-65d6b850107ef57f44327a77 (cited), eu-f-gas-regulation-2024-573/p-b93db57dd2ca19dbe021020f (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (cited), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (cited), eu-f-gas-regulation-2024-573/p-f6681088731e18249f2fa385 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003","kind":"prohibition","title":"HFC quota limit at placing on market","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"Het in de handel brengen van fluorkoolwaterstoffen is alleen toegestaan voor zover de Commissie quota heeft toegewezen aan producenten en importeurs, zoals bepaald in artikel 17."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"Producenten en importeurs die fluorkoolwaterstoffen in de handel brengen overschrijden niet de quota waarover zij beschikken op het tijdstip dat de fluorkoolwaterstoffen in de handel worden gebracht."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"Lid 1 is niet van toepassing op fluorkoolwaterstoffen die:"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"in de Unie worden ingevoerd met de bedoeling die te vernietigen;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"als grondstof worden gebruikt door een producent of die rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor gebruik als grondstof;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor uitvoer buiten de Unie, waarbij zij niet in producten of apparatuur voorkomen, indien die fluorkoolwaterstoffen vervolgens niet, voorafgaand aan de uitvoer, aan andere personen binnen de Unie worden geleverd;"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"rechtstreeks door een producent of importeur worden geleverd voor gebruik in militaire apparatuur;"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"rechtstreeks door een producent of importeur worden geleverd aan een onderneming die die gebruikt voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen."},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden,"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt."},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1."},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt."},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening."},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024."},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a4b0924c5eed93d4a4666145","quote":"Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025."}],"actor":{"text":"HFC producer or importer","evidenceIds":["e1","e2"]},"action":{"text":"Place HFCs on the market only within allocated quota and do not exceed quota held at that time.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Actual producer/importer placing HFCs on the Union market within Article 3(6), including HFCs in pre-blended polyols under Article 16(6).","evidenceIds":["e1","e2","e9","e13"]},{"text":"HFC emissions during production are deemed placed on the market in the year in which they occur (Art. 16(5)).","evidenceIds":["e16"]},{"text":"Transitional: quota allocated under Art. 16(5) of Regulation (EU) No 517/2014 remains valid for compliance with this Regulation (Art. 37(4)).","evidenceIds":["e17"]}],"exceptions":[{"text":"Art. 16(2)(a)-(e) excludes HFCs imported for destruction; qualifying feedstock use/supply; direct supply for export outside the Union in bulk without intervening EU supply; direct supply for military equipment; and direct supply for specified semiconductor processing. These exclusions depend on container labelling from 1 January 2025: containers of Annex I part 1 gases labelled under Art. 12(8)-(12) must also state 'vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad', and where those labelling requirements are not applied the HFCs are subject to the Art. 16(1) quota (Art. 12(14)).","evidenceIds":["e3","e4","e5","e6","e7","e8","e14","e15","e19"]},{"text":"Art. 16(4): on a substantiated request of a Member State competent authority, and in the light of data from the European Medicines Agency, the Commission may exceptionally grant by implementing act a time-limited exemption of up to four years for specific applications or categories of products or equipment, where the request shows both that alternatives are unavailable or cannot be used for technical or safety reasons or public-health risks, and that an adequate HFC supply cannot be ensured without disproportionate cost. Do not infer an exemption absent an applicable adopted act.","evidenceIds":["e10","e11","e12"]},{"text":"Until 31 December 2024 the HFC exemption of Art. 15(2), second subparagraph, point f of Regulation (EU) No 517/2014 continued to apply (Art. 37(4)); its content is not archived here.","evidenceIds":["e18"]}],"timing":[{"text":"At the time the HFCs are placed on the market.","evidenceIds":["e2"]}],"limitations":["Conditional construction-domain relevance: verify whether a Belgian construction/HVAC undertaking actually imports, exports or first places covered gas/products on the Union market. Mere purchase or installation of products already marketed in the EU is not automatically import or first placement.","Research only; Regulation (EU) 2024/573 original EUR-Lex text https://eur-lex.europa.eu/eli/reg/2024/573/oj and archived Dutch source. Check current consolidated text, implementing/delegated acts, gas classification and independent final-digest review. No executable rule.","Article 16(3) permits delegated changes to exemptions. The quota regime for HFCs in precharged equipment is Article 19 (with its own exemption), not automatically this bulk/ pre-blended-polyol quota rule. Existing portal registration and reporting duties remain separate.","LR5 improvement 2026-12-16: tied the Art. 16(2) exclusions to the Art. 12(14) quota-exempt labelling (from 1 January 2025), added the Art. 16(5) deemed placing of production emissions, the Art. 37(4) transitional quota and exemption rules, and the cumulative Art. 16(4) conditions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e19","e18"],"note":"Latest start among the parts this record states: the label condition of Art. 12(14) of Regulation (EU) 2024/573 applies from 1 January 2025 (Art. 38), after the old exemption ended on 31 December 2024 (Art. 37(4)). The quota limit of Art. 16 itself applies from 11 March 2024. Part of the quoted Dutch text comes from a later corrigendum, read as correcting the text from the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006

- inputSha256: `b1235543a217246d05f07931f419df97388c6ca06a581ac34415c9adc6afb33c`
- dependencyDigests: `{"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005": "7b19847897bd785a333f5a5e22d30a6ac1bf25144c18beb4e1b05bda7b87af9f"}`
- passages: eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (context), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006","kind":"obligation","title":"F-gas refillable container supplier evidence retention","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Supplier of refillable F-gas containers to end users","evidenceIds":["e1"]},"action":{"text":"Retain evidence of compliance with binding return arrangements and make it available on request to competent authority or Commission.","evidenceIds":["e1"]},"conditions":[{"text":"The undertaking actually supplies refillable F-gas containers to end users, rather than merely using a container in its own servicing operation.","evidenceIds":["e1","e2"]}],"timing":[{"text":"At least five years from delivery to end user.","evidenceIds":["e1"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","Supplying a container and charging equipment from a container are not automatically the same transaction. Verify who supplies the container to the end user."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e3","e4","e5"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 11(4). Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005","evidenceIds":["e1","e2"],"note":"Retention evidence refers to binding return arrangements established under Article 11(4)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
h)
oplosmiddelen op basis van gefluoreerde broeikasgassen, of
i)
organische rankinecycli.
2.
De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling, en er wordt op vermeld dat die producten of apparatuur uitsluitend mogen worden gebruikt voor het doel waarvoor een vrijstelling uit hoofde van dat artikel is verleend.
3.
Op het op grond van lid 1 vereiste etiket wordt:
a)
vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;
b)
de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;
c)
met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen.
Op het etiket wordt, voor zover van toepassing, vermeld:
a)
dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;
b)
dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt.
Wanneer producten of apparatuur zijn omgebouwd en de gefluoreerde broeikasgassen zijn gewijzigd, worden die producten of apparatuur opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in dit lid.
```

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
4.
Het op grond van lid 1 vereiste etiket is duidelijk leesbaar en onuitwisbaar, en is aangebracht:
a)
nabij de service-aansluitingen voor het vullen of terugwinnen van het gefluoreerde broeikasgas, of
b)
op het gedeelte van het product of de apparatuur dat het gefluoreerde broeikasgas bevat.
Het etiket is gesteld in de officiële talen van de lidstaat waarin het product of de apparatuur in de handel wordt gebracht, wordt aangeboden of wordt geleverd.
5.
Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld. Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat. Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld.
6.
Indien relevant worden nagevulde houders die gefluoreerde broeikasgassen bevatten opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in de eerste alinea van lid 3.
7.
Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled. In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld.
8.
Houders die voor vernietiging in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor vernietiging.
9.
Houders die voor rechtstreekse uitvoer bedoelde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor rechtstreekse uitvoer.
10.
Houders die voor gebruik in militaire apparatuur in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
11.
```

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Houders die de in de bijlagen I en II vermelde gefluoreerde broeikasgassen die in de handel worden gebracht bevatten, worden aangeboden of worden geleverd voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders moeten worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
12.
Houders die voor gebruik als grondstof in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend als grondstof mag worden gebruikt.
13.
Houders die voor de vervaardiging van doseerinhalatoren voor de toediening van farmaceutische ingrediënten in de handel gebrachte, aangeboden of geleverde en in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
▼C1
14.
In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
▼B
Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1.
15.
In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is. Die veiligheidseisen of nationale veiligheidsnormen worden op het etiket vermeld. In de in de punten 19 en 21 van bijlage IV bedoelde gevallen moet op het etiket van het product of de apparatuur worden vermeld dat het product of de apparatuur alleen mag worden gebruikt indien dat volgens de op het etiket aangegeven medische toepassing vereist is.
16.
De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur.
Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen.
17.
De Commissie kan door middel van uitvoeringshandelingen de vorm van de in lid 1 en de leden 4 tot en met 15 van dit artikel bedoelde etiketten bepalen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
18.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de in de leden 4 tot en met 15 van dit artikel vastgestelde etiketteringsvoorschriften, indien zulks passend is in het licht van de commerciële of technologische ontwikkeling.
```

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Artikel 12
Etikettering en product- en apparatuurinformatie
1.
▼C2
Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket. Dat geldt voor:
▼B
a)
koelingapparatuur;
b)
klimaatregelingsapparatuur;
c)
warmtepompen;
d)
brandbeveiligingsapparatuur;
e)
elektrische schakelinrichtingen;
f)
spuitbussen die gefluoreerde broeikasgassen bevatten, met inbegrip van doseerinhalatoren;
g)
alle houders van gefluoreerde broeikasgassen;
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“aardopwarmingsvermogen” (global warming potential) of “GWP”: het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van koolstofdioxide (“CO2”), berekend in termen van het aardopwarmingsvermogen in een periode van 100 jaar, tenzij anders aangegeven, van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;
2)
“mengsel”: een stof die uit twee of meer stoffen is samengesteld, waarvan er ten minste één stof van de lijst van bijlage I, II of III is;
3)
“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
4)
“fluorkoolwaterstoffen” of “HFK’s”: de in deel 1 van bijlage I opgenomen stoffen of mengsels die een dergelijke stof bevatten;
5)
“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;
6)
“in de handel brengen”: de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;
7)
“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;
8)
“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;
9)
```

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;
10)
“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;
11)
“terugwinning”: het verzamelen en opslaan van gefluoreerde broeikasgassen uit houders, producten en apparatuur tijdens het onderhoud of de service of voorafgaand aan de verwijdering van de houders, producten of apparatuur;
12)
“recycling”: het hergebruik van een teruggewonnen gefluoreerd broeikasgas na een eenvoudig reinigingsproces, waaronder filteren en drogen;
13)
“regeneratie”: de opwerking van een teruggewonnen gefluoreerd broeikasgas zodat dat gas, gelet op het beoogde gebruik, aan een vergelijkbare prestatienorm voldoet als een nieuw geproduceerde stof, in regeneratie-installaties met een vergunning die over de passende apparatuur en procedures beschikken om de regeneratie van dergelijke stoffen mogelijk te maken en die het vereiste kwaliteitsniveau kunnen beoordelen en attesteren;
14)
“vernietiging”: het proces waarbij een gefluoreerd broeikasgas permanent en zo volledig mogelijk wordt omgezet of ontleed in één of meer stabiele stoffen die geen gefluoreerde broeikasgassen zijn;
15)
“buitengebruikstelling”: het permanent buiten werking of gebruik stellen van een product dat of apparatuur die gefluoreerde broeikasgassen bevat, met inbegrip van het definitieve stilleggen van een installatie;
16)
“reparatie”: het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
17)
“installatie”: het proces van samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, teneinde een systeem te monteren op de plaats waar het zal worden geëxploiteerd, waarbij gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
18)
“onderhoud of service”: alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend, gefluoreerde broeikasgassen aan het systeem worden toegevoegd, één of meer onderdelen van het circuit of de apparatuur worden verwijderd, twee of meer onderdelen van het circuit of de apparatuur opnieuw gemonteerd worden, alsook lekkages worden gerepareerd, of waarbij gefluoreerd broeikasgas wordt toegevoegd;
19)
```

### eu-f-gas-regulation-2024-573 p-f763ed612c1144db7bea341e (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
“nieuw geproduceerde stof”: een stof die niet eerder is gebruikt;
20)
“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;
21)
“mobiel”: is gewoonlijk in beweging tijdens de werking;
22)
“ééncomponentschuim”: een schuimsamenstelling in één spuitbus in een vloeibare toestand die niet gereageerd heeft of gedeeltelijk gereageerd heeft, en die uitzet en verhardt wanneer zij de spuitbus verlaat;
23)
“koelwagen”: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
24)
“koelaanhangwagen”: een voertuig dat bestemd en gebouwd is om door een wegvoertuig of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
25)
“licht koelvoertuig”: een motorvoertuig met een gewicht van niet meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
26)
“lekkagedetectiesysteem”: een gekalibreerd mechanisch, elektrisch of elektronisch toestel om lekkage van gefluoreerde broeikasgassen op te sporen dat, bij detectie, de exploitant waarschuwt;
27)
“onderneming”: elke natuurlijke persoon of rechtspersoon die een in deze verordening bedoelde activiteit uitoefent;
28)
“grondstof”: elk in bijlage I of II vermeld gefluoreerd broeikasgas die van chemische samenstelling verandert tĳdens een proces waarbĳ de oorspronkelijke samenstelling ervan volledig wordt omgezet, en waarvan de emissies onbeduidend zijn;
29)
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### eu-f-gas-regulation-2024-573 p-a4b0924c5eed93d4a4666145 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025.
```

### eu-f-gas-regulation-2024-573 p-f6681088731e18249f2fa385 (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 20, lid 2, artikel 20, lid 3, en artikel 23, lid 5, zijn van toepassing met ingang van 3 maart 2025 voor het in het vrije verkeer brengen zoals bedoeld in artikel 201 van Verordening (EU) nr. 952/2013 en voor alle andere invoerprocedures en voor uitvoer.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
GEFLUOREERDE BROEIKASGASSEN ZOALS BEDOELD IN ARTIKEL 2, PUNT A) ( 8 ) — FLUORKOOLWATERSTOFFEN, PERFLUORKOOLWATERSTOFFEN EN ANDERE GEFLUOREERDE VERBINDINGEN
Stof
GWP (1)
GWP over 20 jaar (2)enkel voor informatiedoeleinden
Industriële benaming
Chemische naam
(triviale naam)
Molecuulformule
Deel 1: fluorkoolwaterstoffen (HFK’s)
HFC-23
trifluormethaan (fluoroform)
CHF3
14 800
12 400
HFK-32
difluormethaan
CH2F2
```

### eu-f-gas-regulation-2024-573 p-bb6ddc02ae00df48cda1a69b (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Artikel 37
Intrekking en overgangsbepalingen
1.
Verordening (EU) nr. 517/2014 wordt ingetrokken.
2.
```

### eu-f-gas-regulation-2024-573 p-aede859d3e3f2c056252a737 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024.
3.
```

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-fgas-implementing-regulation-2024-2174 p-9d4f8da5bfe614899bc4b913 (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
(4)
Om ervoor te zorgen dat er één etiket gebruikt wordt voor producten die gefluoreerde broeikasgassen bevatten, die tevens onderworpen zijn aan Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad (4), meer bepaald voor de etikettering van containers, waaronder flessen, vaten, tankvoertuigen en tankwagons, moet de bij Verordening (EU) nr. 2024/573 vastgestelde etiketteringsinformatie vermeld worden in de rubriek voor aanvullende informatie op het in Verordening (EG) nr. 1272/2008 bedoelde etiket.
(5)
Voor kleine producten die binnen het toepassingsgebied van artikel 12, lid 1, f) tot en met h), van Verordening (EU) 2024/573 vallen, moet worden voorzien in werkbare manieren om de vereiste informatie aan de gebruikers door te geven, onder meer door gebruik te maken van digitaal leesbare verwijzingen naar de in artikel 12, lid 3, punten b) en c), bedoelde informatie. Om rekening te houden met de specifieke etiketteringsvoorschriften voor producten en apparatuur voor medisch gebruik die binnen het toepassingsgebied van Richtlijn 2001/83/EG van het Europees Parlement en de Raad (5) en de Verordeningen van het Europees Parlement en de Raad (EG) nr. 726/2004 (6), (EU) 2019/6 (7) en (EU) 2017/745 (8) vallen en die in die rechtshandelingen zijn vastgelegd, moeten aanvullende methoden worden vastgesteld om met betrekking tot die producten en apparatuur de vereiste informatie aan gebruikers te verstrekken.
(6)
De toepassing van deze verordening moet worden uitgesteld in overeenstemming met de datum van toepassing van artikel 12 van Verordening (EU) nr. 2024/573.
(7)
Bij de handhaving van de bepalingen van deze verordening moet rekening worden gehouden met de regelgevingsprocedures voor het wijzigen van bestaande etiketteringsvoorschriften of met het proces voor het opnieuw etiketteren van apparatuur of producten die reeds in de EU in de handel zijn gebracht.
(8)
De in deze verordening vervatte maatregelen zijn in overeenstemming met het advies van het bij artikel 34 van Verordening (EU) 2024/573 opgerichte comité voor gefluoreerde broeikasgassen,
HEEFT DE VOLGENDE VERORDENING VASTGESTELD:
```

### eu-fgas-implementing-regulation-2024-2174 p-3a758adf06bbdb4cdbf11689 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Artikel 1
De vorm van etiketten
1. De informatie op het etiket moet duidelijk afsteken tegen de achtergrond van het etiket en een dusdanige grootte en spatiëring hebben dat ze goed leesbaar is. Voor zover de bij deze verordening vereiste informatie wordt toegevoegd aan een bestaand etiket, mag de lettergrootte niet kleiner zijn dan de minimumgrootte van andere informatie op dat etiket of, voor zover van toepassing, op bestaande naamplaatjes, andere etiketten met productinformatie of bijsluiters.
2. Het hele etiket met inhoud moet zo zijn ontworpen dat het bij het in de handel brengen en tijdens de hele periode waarin het product of de apparatuur gefluoreerde broeikasgassen bevat of voor zijn werking gefluoreerde broeikasgassen nodig heeft, bij normaal gebruik goed vast blijft zitten op het product of de apparatuur en leesbaar is.
3. Op het etiket moet de volgende tekst worden vermeld: “bevat gefluoreerde broeikasgassen”.
4. Informatie over het gewicht van de gefluoreerde broeikasgassen moet, indien vereist, worden uitgedrukt in kilogram of gram en het CO2-equivalent moet worden uitgedrukt in ton, waarbij gebruik wordt gemaakt van de waarden voor het aardopwarmingsvermogen van de gefluoreerde broeikasgassen zoals vermeld in de kolom “GWP” in de bijlagen I, II en III bij Verordening (EU) 2024/573.
5. Wanneer apparatuur wordt voorgevuld met, of voor haar werking gefluoreerde broeikasgassen nodig heeft, en dergelijke gassen buiten de fabriek kunnen worden toegevoegd en de resulterende totale hoeveelheid niet door de fabrikant is aangegeven, moet het etiket de in de fabriek toegevoegde hoeveelheid of de hoeveelheid waarvoor de apparatuur is ontworpen vermelden en voorzien in ruimte voor de vermelding van de buiten de fabriek toe te voegen hoeveelheid en de resulterende door de leverancier of, naargelang het geval, de installateur van de apparatuur, in te vullen totale hoeveelheid gefluoreerde broeikasgassen voordat de apparatuur in gebruik wordt genomen.
6. Wanneer een product, met inbegrip van een container, met gefluoreerde broeikasgassen of een vooraf gemengd polyol ook geëtiketteerd moet worden overeenkomstig Verordening (EG) nr. 1272/2008, moet de informatie bedoeld in artikel 12, leden 3, 5 en 7 tot en met 15, van Verordening (EU) 2024/573, naargelang het geval, worden vermeld in de rubriek voor aanvullende informatie op het in artikel 25 van Verordening (EG) nr. 1272/2008 bedoelde etiket.
7. Wanneer de gefluoreerde broeikasgassen geregenereerd of gerecycled zijn of bedoeld zijn voor bepaalde wijzen van gebruik in overeenstemming met artikel 12, leden 7 tot en met 13, van Verordening (EU) 2024/573, moet de volgende tekst op het etiket op de container worden vermeld, naargelang het geval:
(a)
“100 % gerecycled” voor in de bijlagen I en II bij Verordening (EU) 2024/573 vermelde gerecyclede gefluoreerde broeikasgassen die geen nieuw geproduceerde stoffen bevatten;
(b)
“100 % geregenereerd” voor in de bijlagen I en II bij Verordening (EU) 2024/573 vermelde geregenereerde gefluoreerde broeikasgassen die geen nieuw geproduceerde stoffen bevatten, of, in het geval van mengsels, de vermelding dat het toegevoegde aandeel nieuw geproduceerde stoffen, om de mengselsamenstelling aan te passen, niet meer dan 10 % van de massa van het mengsel uitmaakt;
(c)
“uitsluitend voor vernietiging” voor in bijlage I bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die voor vernietiging in de handel worden gebracht, op de markt worden aangeboden of worden geleverd;
(d)
“uitsluitend voor rechtstreekse uitvoer vanuit de EU” voor in bijlage I bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die door een producent of importeur geleverd worden aan ondernemingen voor rechtstreekse bulkuitvoer vanuit de Unie;
(e)
“uitsluitend voor gebruik in militaire apparatuur” voor in bijlage I bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die in de handel worden gebracht, op de markt worden aangeboden of worden geleverd voor gebruik in militaire apparatuur;
(f)
```

### eu-fgas-implementing-regulation-2024-2174 p-a95ba172530ad213f7610933 (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
“uitsluitend voor etsen/reinigen in de sector halfgeleiderfabricage” voor in de bijlagen I en II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die in de handel worden gebracht, op de markt worden aangeboden of worden geleverd voor gebruik voor het etsen en reinigen in de sector halfgeleiderfabricage;
(g)
“uitsluitend voor gebruik als grondstof” voor in bijlage I bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die in de handel worden gebracht, op de markt worden aangeboden of worden geleverd voor gebruik als grondstof;
(h)
“uitsluitend voor de fabricage van dosisinhalatoren” voor in deel 1 van bijlage I bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die in de handel worden gebracht, op de markt worden aangeboden of worden geleverd voor de fabricage van dosisinhalatoren.
Indien de containers gefluoreerde broeikasgassen zoals bedoeld in de eerste alinea, punten c) tot en met g), bevatten die zijn opgenomen in deel 1 van bijlage I bij Verordening (EU) 2024/573, moet de tekst die overeenkomstig die punten op de etiketten moet worden vermeld, worden aangevuld met de volgende vermelding: “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
8. De in artikel 12, lid 1, punten a), b) en c), van Verordening (EU) 2024/573 bedoelde apparatuur die is geïsoleerd met door middel van gefluoreerde broeikasgassen geëxpandeerd schuim, moet worden voorzien van een etiket met de volgende tekst: “schuim bevat gefluoreerde broeikasgassen”.
9. De etiketten moeten worden aangebracht overeenkomstig artikel 12, lid 4, van Verordening (EU) 2024/573, voor zover mogelijk naast bestaande naamplaatjes of etiketten met productinformatie van het product dat of de apparatuur die het gefluoreerde broeikasgas bevat.
10. Indien de afmetingen van een product zoals bedoeld in artikel 12, lid 1, punten f) tot en met h), van Verordening (EU) 2024/573 de leesbaarheid van het geheel van de in artikel 12, lid 3, bedoelde informatie, in overeenstemming met artikel 12, lid 4, tweede alinea, van die verordening, onmogelijk maken, kan de tekst “Bevat gefluoreerde broeikasgassen” in de reeds op het product gebruikte talen worden aangevuld met een digitaal leesbare verwijzing naar de in artikel 12, lid 3, punten b) en c), van Verordening (EU) 2024/573 bedoelde informatie.
11. Naast, of als alternatief voor, de in lid 10 vastgestelde methode voor het verstrekken van informatie, mag voor doseerinhalatoren zoals bedoeld in artikel 12, lid 1, punt f), van Verordening (EU) 2024/573, de vermelding “Bevat gefluoreerde broeikasgassen” worden aangebracht op de buitenverpakking zoals gedefinieerd in artikel 1, punt 24), van Richtlijn 2001/83/EG of in artikel 4, punt 26), van Verordening (EU) 2019/6, of op een verkoopverpakking van een medisch hulpmiddel zoals bedoeld in artikel 1, lid 9, van Verordening 2017/745, naargelang het geval, en ten minste in de talen die worden gebruikt voor de met etikettering overgebrachte andere informatie op de buitenverpakking of, in voorkomend geval, op de verkoopverpakking, op voorwaarde dat de bijsluiter of de gebruiksaanwijzing alle in artikel 12, lid 3, van Verordening (EU) 2024/573 bedoelde informatie bevat.
12. Op het etiket van de in artikel 12, lid 15, van Verordening (EU) 2024/573 bedoelde producten en apparatuur moet met ingang van de in bijlage IV bij die verordening gespecificeerde ingangsdata van verboden de volgende tekst worden vermeld:
(a)
voor apparatuur zoals bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), en punt 11, c), van bijlage IV bij Verordening (EU) 2024/573: “Verboden in bedrijf te stellen, tenzij dat nodig is op grond van veiligheidseisen die op het bedrijfsterrein moeten worden toegepast”, aangevuld met een verwijzing naar de toepasselijke veiligheidseis die het gebruik ervan noodzakelijk zou maken, of, indien het niet haalbaar is om vóór het in de handel brengen de veiligheidseis voor het specifieke bedrijfsterrein te specificeren, door te voorzien in ruimte op het etiket zodat de leverancier of, indien van toepassing, de installateur of exploitant van de apparatuur deze specificatie kan toevoegen voordat de apparatuur in gebruik wordt genomen;
(b)
voor de in punt 16 en punt 17, a) en b), van bijlage IV bij Verordening (EU) 2024/573 bedoelde schuimsoorten: “Verboden te gebruiken, tenzij dat op grond van nationale veiligheidsnormen vereist is”, met vermelding van de nationale veiligheidsnorm(en) en een korte beschrijving van de omstandigheden die het gebruik ervan noodzakelijk zouden maken;
(c)
voor de in punt 17, c), van bijlage IV bij Verordening (EU) 2024/573 bedoelde schuimsoorten: “Verboden te gebruiken, tenzij dat volgens veiligheidseisen vereist is”, met vermelding van de veiligheidseis(en) en een korte beschrijving van de omstandigheden die het gebruik ervan noodzakelijk zouden maken;
(d)
voor de in punt 19, a), van bijlage IV bij Verordening (EU) 2024/573 bedoelde technische aerosolen: “Verboden te gebruiken, tenzij dat op grond van nationale veiligheidsnormen vereist is”, met vermelding van de nationale veiligheidsnorm(en) en een korte beschrijving van de omstandigheden die het gebruik ervan noodzakelijk zouden maken, of, indien die voor medische toepassingen worden gebruikt: “uitsluitend voor medisch gebruik”;
(e)
```

### eu-fgas-implementing-regulation-2024-2174 p-692390ba3bcf9911582bb177 (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Artikel 2
Intrekking
Uitvoeringsverordening (EU) 2015/2068 wordt ingetrokken.
Verwijzingen naar Uitvoeringsverordening (EU) 2015/2068 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in de bijlage.
```

### eu-fgas-implementing-regulation-2024-2174 p-62031023779d41f1c6699372 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Artikel 3
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 1 januari 2025.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 2 september 2024.
Voor de Commissie
De voorzitter
Ursula VON DER LEYEN
(1) PB L, 2024/573, 20.2.2024, ELI: http://data.europa.eu/eli/reg/2024/573/oj.
(2) Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 (PB L 150 van 20.5.2014, blz. 195, ELI: http://data.europa.eu/eli/reg/2014/517/oj).
(3) Uitvoeringsverordening (EU) 2015/2068 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van het format van etiketten voor producten en apparatuur die gefluoreerde broeikasgassen bevatten (PB L 301 van 18.11.2015, blz. 39, ELI: http://data.europa.eu/eli/reg_impl/2015/2068/oj).
(4) Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels (PB L 353 van 31.12.2008, blz. 1, ELI: http://data.europa.eu/eli/reg/2008/1272/oj).
(5) Richtlijn 2001/83/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor menselijk gebruik (PB L 311 van 28.11.2001, blz. 67).
(6) Verordening (EG) nr. 726/2004 van het Europees Parlement en de Raad van 31 maart 2004 tot vaststelling van communautaire procedures voor het verlenen van vergunningen en het toezicht op geneesmiddelen voor menselijk en diergeneeskundig gebruik en tot oprichting van een Europees Geneesmiddelenbureau (PB L 136 van 30.4.2004, blz. 1).
(7) Verordening (EU) 2019/6 van het Europees Parlement en de Raad van 11 december 2018 betreffende diergeneesmiddelen en tot intrekking van Richtlijn 2001/82/EG (PB L 4 van 7.1.2019, blz. 43).
(8) Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
BIJLAGE
Concordantietabel
Uitvoeringsverordening (EU) 2015/2068
```

### eu-fgas-implementing-regulation-2024-2174 p-8752c0371a1de95b4db71b6a (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Deze verordening
```

### eu-f-gas-regulation-2024-573 p-dc213f520dbafc20b312bb1a (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
Artikel 8
Terugwinning en vernietiging
1.
De exploitanten van apparatuur die niet in schuimen opgenomen gefluoreerde broeikasgassen bevat, zorgen ervoor dat die stoffen worden teruggewonnen en, na buitengebruikstelling van de apparatuur, worden gerecycled, geregenereerd of vernietigd.
De terugwinning van die stoffen wordt uitgevoerd door natuurlijke personen die houder zijn van de relevante certificaten zoals bedoeld in artikel 10.
2.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende stationaire apparatuur:
a)
de koelcircuits van koeling- en klimaatregelingsapparatuur en van warmtepompen;
b)
apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat;
c)
brandbeveiligingsapparatuur;
d)
elektrische schakelinrichtingen.
3.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende mobiele apparatuur:
a)
de koelcircuits van koeleenheden op koelwagens en op koelaanhangwagens;
b)
```

### eu-f-gas-regulation-2024-573 p-0510d2333c24008666f55ff0 (cited by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
de koelcircuits van koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers, met inbegrip van reefers, en van gekoelde treinwagons;
c)
de koelcircuits van klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen.
4.
Voor de terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG vallen en uit mobiele apparatuur zoals bedoeld in lid 3, punten b) en c), worden uitsluitend natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening beschouwd als personen die over passende kwalificaties beschikken.
5.
Vanaf 12 maart 2027 is de in lid 1 vastgestelde verplichting van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c).
6.
Teruggewonnen gefluoreerde broeikasgassen zoals vermeld in bijlage I en deel 1 van bijlage II mogen niet worden gebruikt voor het vullen of navullen van apparatuur, tenzij het gas is gerecycled of geregenereerd.
7.
Een onderneming die een houder met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen onmiddellijk vóór verwijdering heeft gebruikt, organiseert de terugwinning van alle restgassen om ervoor te zorgen dat die worden gerecycled, geregenereerd of vernietigd.
▼C1
8.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
9.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
▼B
Wanneer de verwijdering van de schuimen zoals bedoeld in de eerste alinea technisch niet haalbaar is, stelt de eigenaar van het gebouw of de aannemer documenten op waaruit de onhaalbaarheid van de verwijdering in het specifieke geval blijkt. Dergelijke documentatie wordt gedurende vijf jaar bewaard en, op verzoek, ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
10.
Exploitanten van producten en apparatuur die niet in lid 2, 3, 8 of 9 zijn opgenomen en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, organiseren de terugwinning van de gassen, tenzij kan worden aangetoond dat dat technisch niet haalbaar is of buitensporige kosten met zich mee zou brengen. De exploitanten zorgen ervoor dat de terugwinning wordt uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken, zodat de gassen worden gerecycled, geregenereerd of vernietigd, of organiseren de vernietiging ervan zonder voorafgaande terugwinning.
```

### eu-f-gas-regulation-2024-573 p-68c90cf2a98151712327a058 (cited by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
De terugwinning van de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen uit klimaatregelingssystemen in motorvoertuigen die buiten het toepassingsgebied van Richtlijn 2006/40/EG van het Europees Parlement en de Raad vallen, wordt uitsluitend uitgevoerd door natuurlijke personen die ten minste houder zijn van een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening.
11.
In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën.
Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht.
12.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen ter aanvulling van deze verordening door een lijst op te stellen van producten en apparatuur waarvoor de terugwinning van de in de bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen dan wel de vernietiging van producten en apparatuur die dergelijke gassen bevatten zonder voorafgaande terugwinning van die gassen, technisch en economisch haalbaar wordt geacht, indien passend met specificatie van de toe te passen technologieën.
13.
De lidstaten bevorderen de terugwinning, recycling, regeneratie en vernietiging van de in de bijlagen I en II vermelde gefluoreerde broeikasgassen.
```

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
“commercieel gebruik”: gebruik voor het opslaan, uitstallen of de distributie van producten in de detailhandel en catering die te koop zijn voor eindgebruikers;
30)
“brandbeveiligingsapparatuur”: de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen; dat omvat brandblussers;
31)
“organische rankinecyclus”: cyclus die condenseerbare stoffen bevat, waarbij warmte van een warmtebron wordt omgezet in kracht om elektrische of mechanische energie op te wekken;
32)
“militaire apparatuur”: voor specifiek militaire doeleinden bedoelde wapens, munitie en materieel die nodig zijn voor de bescherming van de wezenlijke veiligheidsbelangen van de lidstaten;
33)
“elektrische schakelinrichtingen”: schakeltoestellen en de combinatie van dergelijke toestellen, met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en omzetting van elektrische energie;
34)
“koelsysteem met centraal opgestelde compressoren”: systeem met twee of meer parallel werkende compressoren, die op een of meer gemeenschappelijke condensors en op een aantal koeltoestellen zoals vriestoonkasten, vrieskasten en diepvriezers, of gekoelde opslagruimten, zijn aangesloten;
35)
“primair koelmiddelcircuit van cascadesystemen”: het primair circuit van een indirect middentemperatuursysteem waarbij een combinatie van twee of meer afzonderlijke koelmiddelcircuits in serie verbonden zijn zodat het bovenste systeem de condensorwarmte van het onderste systeem absorbeert;
36)
“gebruik”: met betrekking tot gefluoreerde broeikasgassen, het gebruikmaken van die stoffen bij de productie, het onderhoud of de service, inclusief de navulling, van producten en apparatuur, of bij andere in deze verordening bedoelde activiteiten en processen;
37)
“vestiging binnen de Unie”: met betrekking tot een natuurlijke persoon, dat die persoon zijn of haar gewone verblijfplaats in de Unie heeft, en met betrekking tot een rechtspersoon, dat die in de Unie een vaste inrichting heeft zoals bedoeld in artikel 5, punt 32), van Verordening (EU) nr. 952/2013;
38)
“autonoom opererend”: een volledig in de fabriek gemaakt systeem dat in een passend geraamte of in een passende behuizing zit, in één geheel of in twee of meer delen wordt gefabriceerd en vervoerd, mogelijk afsluitkleppen bevat en waaraan ter plekke geen onderdelen die gas bevatten worden aangesloten;
39)
```

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
“splitsysteem”: een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;
40)
“klimaatregeling”: het proces waarbij lucht wordt behandeld om aan de eisen van een ruimte te voldoen door middel van de regeling van luchttemperatuur, -vochtigheid, -reinheid of -verdeling;
41)
“warmtepomp”: apparatuur die omgevingswarmte en/of restwarmte uit lucht-, water- of bodembronnen gebruikt om warmte of koelte te produceren, op basis van een of meerdere onderling verbonden onderdelen die een gesloten koelcircuit vormen waar een koelmiddel doorheen stroomt om warmte te onttrekken en vrij te geven;
42)
“veiligheidseisen”: voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden, onder meer wanneer een product dat of apparatuur die die stoffen bevat zich op een specifieke plaats van beoogd gebruik bevindt vanwege locatie- en toepassingsspecifieke kenmerken die zijn vastgesteld in:
a)
het recht van de Unie of het nationale recht, of
b)
een niet-juridisch bindende handeling met technische documentatie of normen die moeten worden toegepast om de veiligheid op de specifieke locatie te waarborgen, op voorwaarde dat die in overeenstemming zijn met het toepasselijke Unie- of nationale recht;
43)
“koeling”: het proces waarbij de temperatuur van een product, stof, systeem of ander voorwerp wordt gehandhaafd of verlaagd;
44)
“chiller”: een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden;
45)
“schuimpaneel”: een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;
46)
“gelamineerde plaat”: een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof.
HOOFDSTUK II
```

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-f3487d3d62031ab0afd03a52 (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e)

```text
Artikel 9
Regelingen voor uitgebreide producentenverantwoordelijkheid
Onverminderd bestaande regelingen voor uitgebreide producentenverantwoordelijkheid zorgen de lidstaten ervoor dat de financieringsverplichtingen voor afgedankte elektrische en elektronische apparatuur zoals bedoeld in de artikelen 12 en 13 van Richtlijn 2012/19/EU uiterlijk op 31 december 2027 de financiering van de terugwinning omvatten, en de recycling, regeneratie of vernietiging, van de in de bijlagen I en II bij deze verordening vermelde gefluoreerde broeikasgassen uit producten en apparatuur die die gassen bevatten, die elektrische en elektronische apparatuur zijn in de zin van Richtlijn 2012/19/EU en die vanaf 11 maart 2024 in de handel zijn gebracht.
De lidstaten informeren de Commissie over de genomen maatregelen.
```

### eu-f-gas-regulation-2024-573 p-17ce83cbc9f52e6225dd42b1 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 6
Lekkagedetectiesystemen
1.
De exploitanten van in artikel 5, lid 2, punten a) tot en met d), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer, of 100 kg of meer van in bijlage II, deel 1, vermelde gassen, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
2.
De exploitanten van in artikel 5, lid 2, punten e) en f), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer en die na 1 januari 2017 is geïnstalleerd, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
3.
De exploitanten van in artikel 5, lid 2, punten a) tot en met e), genoemde stationaire apparatuur waarop lid 1 of 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de twaalf maanden worden gecontroleerd, teneinde de goede werking ervan te garanderen.
4.
De exploitanten van in artikel 5, lid 2, punt f), genoemde stationaire apparatuur waarop lid 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de zes jaar worden gecontroleerd, teneinde de goede werking ervan te garanderen.
```

### eu-f-gas-regulation-2024-573 p-aedb66dee82941a2b87665ca (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 7
Bewaren van gegevens
1.
Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:
a)
de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;
b)
de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;
c)
de hoeveelheid teruggewonnen gassen;
d)
indien gassen worden toegevoegd, de hoeveelheid en het type van die gassen en of die gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf in de Unie en, waar van toepassing, het certificeringsnummer;
e)
de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;
f)
de datums waarop de uit hoofde van artikel 5, lid 1, controles zijn uitgevoerd en de resultaten daarvan, alsook de datums en resultaten van eventuele reparaties van lekken;
g)
indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gassen terug te winnen en te verwijderen.
2.
Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:
```

### eu-f-gas-regulation-2024-573 p-b74e06c07974f48e5ea039e4 (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
a)
de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;
b)
ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens.
De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Voor de toepassing van artikel 11, lid 6, moeten ondernemingen die de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leveren, relevante informatie over de kopers van die gefluoreerde broeikasgassen registreren, met inbegrip van de volgende gegevens:
a)
het nummer van het certificaat van elke koper;
b)
de respectieve aangekochte hoeveelheden van die gassen.
De ondernemingen die de gassen leveren houden die gegevens ten minste vijf jaar bij en stellen die gegevens op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
4.
Voor de toepassing van artikel 11, lid 7, houden de ondernemingen die niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur verkopen een register bij van de verkochte apparatuur en van de gecertificeerde ondernemingen die de installatie zullen uitvoeren. De ondernemingen die de in artikel 11, lid 7, bedoelde apparatuur verkopen, houdt die gegevens gedurende ten minste vijf jaar bij en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat.
5.
Ondernemingen die in deel 1 van bijlage I opgenomen stoffen, die bestemd zijn voor vrijgestelde toepassingen als vermeld in artikel 16, lid 2, produceren, ook als bijproduct, in de handel brengen, leveren of ontvangen, houden regsisters bij die, naargelang het geval, ten minste de volgende informatie bevatten:
a)
de naam van de stof of van het mengsel dat een dergelijke stof bevat;
b)
de in het betreffende kalenderjaar geproduceerde, ingevoerde, uitgevoerde, geregenereerde of vernietigde hoeveelheid ervan;
```

### eu-f-gas-regulation-2024-573 p-650d8dfae9dcaf59c01ba7ad (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
c)
de in het betreffende kalenderjaar geleverde en ontvangen hoeveelheid ervan, opgesplitst per individuele leverancier of ontvanger;
d)
de namen en contactgegevens van de leveranciers of ontvangers;
e)
de tijdens het betrokken kalenderjaar verbruikte hoeveelheid ervan, met precisering van het feitelijke gebruik, en
f)
de op 1 januari en 31 december van het betrokken kalenderjaar opgeslagen hoeveelheid.
De ondernemingen houden de in de eerste alinea bedoelde registers bij gedurende ten minste vijf jaar na de productie, het in de handel brengen, de levering of de ontvangst, en stellen die op verzoek ter beschikking van de bevoegde autoriteiten van de betrokken lidstaat of van de Commissie. Die bevoegde autoriteiten en de Commissie waarborgen de vertrouwelijkheid van de in die registers opgenomen informatie.
6.
De Commissie mag door middel van een uitvoeringshandeling de vorm van de in de leden 1, 3, 4 en 5 bedoelde gegevens bepalen en aangeven hoe die moeten worden opgesteld en bijgehouden. De uitvoeringshandeling wordt vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-f1055edd3618261bf07314fa (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
02024R0573 — NL — 20.02.2024 — 000.006
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2024/573 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 februari 2024
betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014
(Voor de EER relevante tekst)
(PB L 573 van 20.2.2024, blz. 1)
Gerectificeerd bij:
►C1
Rectificatie, PB L 90731, 19.11.2024, blz. 1 (2024/573)
►C2
Rectificatie, PB L 90271, 24.3.2025, blz. 1 (2024/573)
►C3
Rectificatie, PB L 90393, 7.5.2025, blz. 1 (2024/573)
▼B
VERORDENING (EU) 2024/573 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 februari 2024
betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014
(Voor de EER relevante tekst)
```

### eu-f-gas-regulation-2024-573 p-37071a52c57f269fbb12b69f (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
HOOFDSTUK I
Algemene bepalingen
```

### eu-f-gas-regulation-2024-573 p-2403ea37ed29be57553878f1 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
c)
tijdelijk verbod op het gebruik, de productie, de invoer, de uitvoer of het in de handel brengen van de gefluoreerde broeikasgassen of producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, in geval van een ernstige inbreuk of van herhaalde inbreuken.
4.
De in lid 3, punt a), bedoelde administratieve financiële sancties staan in verhouding tot de milieuschade, indien van toepassing, en ontnemen de verantwoordelijken daadwerkelijk de economische voordelen die uit hun inbreuken voortvloeien. De administratieve financiële sancties worden zwaarder naarmate de inbreuken herhaald worden.
In geval van het illegaal produceren, invoeren, uitvoeren, in de handel brengen of gebruiken van gefluoreerde broeikasgassen of van producten en apparatuur die die gassen bevatten of nodig hebben voor hun werking, bedraagt de maximale administratieve financiële sanctie ten minste vijf keer de marktwaarde van de betrokken gassen of producten en apparatuur. Indien dergelijke inbreuken binnen een periode van vijf jaar worden herhaald, bedraagt de maximale administratieve financiële sanctie ten minste acht keer de marktwaarde van de betrokken gassen of producten en apparatuur.
5.
Afgezien van de in lid 1 bedoelde sancties mag aan ondernemingen die zich schuldig hebben gemaakt aan een overschrijding van het quotum voor het in de handel brengen van fluorkoolwaterstoffen dat hun overeenkomstig artikel 17, lid 4, is toegewezen of dat overeenkomstig artikel 21, lid 1, aan hen is overgedragen, slechts een gereduceerd quotum worden toegewezen voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding.
De omvang van de reductie wordt bepaald op 200 % van de hoeveelheid waarmee het quotum is overschreden. Indien de omvang van de reductie groter is dan de overeenkomstig artikel 17, lid 4, toe te wijzen omvang als een quotum voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding, wordt voor die toewijzingsperiode geen quotum toegewezen en wordt het quotum voor de volgende toewijzingsperioden op dezelfde manier gereduceerd totdat de volledige omvang in mindering is gebracht. De reducties worden geregistreerd in het F-gasportaal.
```

### eu-f-gas-regulation-2024-573 p-c1b6e3833a87b55fcf168b8b (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
Artikel 32
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
▼C2
2.
De bevoegdheid om de in artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, bedoelde gedelegeerde handelingen vast te stellen, wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend.
3.
Het Europees Parlement of de Raad kan de in artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
▼B
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven.
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
▼C2
6.
Een op grond van artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼B
```

### eu-f-gas-regulation-2024-573 p-f3aba5e9c3385bb734a1b8d2 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
Artikel 33
Overlegforum
De Commissie richt een overlegforum op om advies en expertise te verstrekken in verband met de uitvoering van deze verordening. Het reglement van orde van het overlegforum wordt door de Commissie vastgesteld en gepubliceerd. Het overlegforum betrekt indien relevant het Europees Geneesmiddelenbureau.
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (context by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (context by lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006)

```text
Artikel 18
Voorwaarden voor registratie en ontvangst van quota
1.
Quota worden uitsluitend toegewezen aan producenten of importeurs die een vestiging hebben binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening en van de vereisten van titel II van Verordening (EG) nr. 1907/2006 op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
2.
Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen. De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor.
3.
Met het oog op de registratie in het F-gasportaal moeten producenten en importeurs een fysiek adres opgeven waar de onderneming is gevestigd en van waaruit zij haar activiteiten uitoefent. Per fysiek adres mag slechts één onderneming zijn geregistreerd.
Voor de indiening van een quotaverklaring op grond van artikel 17, lid 3, en voor de ontvangst van de quotumtoewijzing op grond van artikel 17, lid 4, alsook voor de vaststelling van de referentiewaarden op grond van artikel 17, lid 1, worden alle ondernemingen met dezelfde uiteindelijke begunstigde als een onderneming beschouwd. Tenzij anders aangegeven door de uiteindelijke begunstigde, heeft alleen de onderneming die als eerste in het F-gasportaal is ingeschreven recht op een referentiewaarde op grond van artikel 17, lid 1, en op een quotumtoewijzing op grond van artikel 17, lid 4.
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (cited by lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (cited by lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
```

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (context by lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006)

```text
Artikel 20
Het F-gasportaal
1.
De Commissie zet een elektronisch systeem op voor het beheer van de quotumregeling, de vergunningsvereisten voor in- en uitvoer en de rapportageverplichtingen inzake gefluoreerde broeikasgassen (“het F-gasportaal”), en zorgt voor de werking ervan.
2.
De Commissie zorgt voor de interconnectie van het F-gasportaal met de EU-éénloketomgeving voor de douane door middel van het bij Verordening (EU) 2022/2399 ingestelde EU-douane-éénloketsysteem voor de uitwisseling van certificaten (EU CSW-CERTEX).
3.
De lidstaten zorgen voor de interconnectie van hun nationale éénloketomgevingen voor de douane met het EU CSW-CERTEX met het oog op de uitwisseling van informatie met het F-gasportaal.
4.
Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:
a)
de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;
b)
het indienen van een verklaring op grond van artikel 17, lid 3;
c)
het ontvangen van een quotumtoewijzing voor het in de handel brengen van fluorkoolwaterstoffen overeenkomstig artikel 17, lid 4, of het verrichten of ontvangen van een overdracht van quota overeenkomstig artikel 21, lid 1, of het geven of ontvangen van toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 2, of het delegeren van die toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 3;
d)
het leveren of ontvangen van fluorkoolwaterstoffen voor de in artikel 16, lid 2, punten a) tot en met e), vermelde doeleinden;
e)
het uitoefenen van alle andere activiteiten waarover uit hoofde van artikel 26 verslag moet worden uitgebracht;
```

### eu-f-gas-regulation-2024-573 p-ef8ef78537b4c0dc2cbb41c4 (cited by lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007)

```text
a)
gedurende de eerste twee jaar na de in lid 9, punten a) en b), bedoelde relevante datums werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken;
b)
gedurende de eerste twee jaar na de relevante datums zoals bedoeld in lid 9, punten c) en d), werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één;
c)
na de in punt a) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken, of
d)
na de in punt b) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één.
12.
In afwijking van lid 11 is het in bedrijf stellen van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van 1 000 of meer toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, geen biedingen zijn ontvangen voor elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 .
13.
Lid 9 geldt niet voor elektrische schakelinrichtingen waarvoor in uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan de desbetreffende eisen inzake ecologisch ontwerp voldoet en dat die CO2-equivalente emissies aan de GWP-grenswaarden van lid 9 voldoen.
14.
Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst.
15.
Lid 9 is niet van toepassing wanneer de toestellen voor de uitbreiding van bestaande elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan de gefluoreerde broeikasgassen die in de bestaande elektrische schakelinrichtingen worden gebruikt, niet verenigbaar zijn met de bestaande elektrische schakelinrichtingen en het gebruik van die toestellen zou vereisen dat de bestaande elektrische schakelinrichtingen volledig worden vervangen.
16.
Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
17.
Wanneer de elektrische schakelinrichting in bedrijf worden gesteld bij toepassing van een in lid 11, 12, 14 of 15 bedoelde afwijking, stelt de exploitant de bevoegde autoriteit in de lidstaat daarvan in kennis.
```

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (cited by lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007)

```text
18.
Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur.
▼C2
19.
Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:
a)
het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of
b)
de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV.
▼B
20.
De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
HOOFDSTUK IV
Productierechten en vermindering van de in handel gebrachte hoeveelheid fluorkoolwaterstoffen
```

### eu-f-gas-regulation-2024-573 p-7fe7a9b03eb815628f1e1989 (context by lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008)

```text
Artikel 14
Productie van fluorkoolwaterstoffen
1.
Voor de toepassing van dit artikel, artikel 15 en bijlage V wordt onder productie van fluorkoolwaterstoffen verstaan de hoeveelheid geproduceerde fluorkoolwaterstoffen, verminderd met de hoeveelheid die is vernietigd met behulp van een door de partijen bij het protocol goedgekeurde technologie, en verminderd met de hoeveelheid die volledig als grondstof voor de vervaardiging van andere chemische stoffen is gebruikt, maar met inbegrip van de als bijproduct geproduceerde fluorkoolwaterstoffen, tenzij die niet worden afgevangen of tenzij dat bijproduct als onderdeel van of na het productieproces door de producent wordt vernietigd of ter vernietiging aan een andere onderneming wordt overgedragen. De hoeveelheid geregenereerde fluorkoolwaterstoffen wordt bij de berekening van de productie van fluorkoolwaterstoffen niet in aanmerking genomen.
2.
Fluorkoolwaterstoffen mogen alleen worden geproduceerd voor zover de Commissie aan de producenten productierechten heeft toegewezen overeenkomstig dit artikel.
3.
Vóór 1 januari 2025 wijst de Commissie, door middel van uitvoeringshandelingen, productierechten toe op basis van bijlage V bij deze verordening aan producenten die in 2022 fluorkoolwaterstoffen hebben geproduceerd, en baseert zich daarbij op de uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 gerapporteerde gegevens. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, van deze verordening bedoelde onderzoeksprocedure.
4.
De Commissie kan, door middel van uitvoeringshandelingen, op verzoek van de bevoegde autoriteit van een lidstaat de in lid 3 bedoelde uitvoeringshandelingen wijzigen teneinde aan de in lid 3 bedoelde producenten of aan andere in de Unie gevestigde ondernemingen extra productierechten toe te kennen, tenzij de productielimieten die uit hoofde van het protocol op de lidstaat van toepassing zijn, worden overschreden. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Bij het ontbreken van een uitvoeringshandeling die van kracht is vóór 1 januari 2025 mogen producenten fluorkoolwaterstoffen blijven produceren zonder dat productierechten worden toegekend. De fluorkoolwaterstoffen die in die periode worden geproduceerd, tellen mee in het kader van de toekenning van de productierechten zodra die zijn verleend overeenkomstig de in lid 3 bedoelde uitvoeringshandeling.
6.
Drie jaar na de vaststelling van de in lid 3 bedoelde uitvoeringshandelingen, en vervolgens om de drie jaar, evalueert de Commissie die uitvoeringshandelingen en wijzigt zij die zo nodig, rekening houdend met de wijzigingen van de productierechten op grond van artikel 15 tijdens de voorafgaande periode van drie jaar. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-0544b893f398c4d415cb59fa (cited by lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007)

```text
8.
Het gebruik van desfluraan als inhalatie-anestheticum is met ingang van 1 januari 2026 verboden, behalve wanneer dat gebruik strikt noodzakelijk is en er om medische redenen geen ander anestheticum kan worden gebruikt. De zorginstelling bewaart het bewijsmateriaal betreffende de medische rechtvaardiging en verstrekt dat op verzoek aan de bevoegde autoriteit van de betrokken lidstaat of aan de Commissie.
9.
Het in bedrijf stellen van de volgende elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking in een isolerend of onderbrekend medium is als volgt verboden:
a)
vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;
b)
vanaf 1 januari 2030 middenspanningsschakelaars voor primaire en secundaire verdeling van meer dan 24 kV tot en met 52 kV;
▼C2
c)
vanaf 1 januari 2028 hoogspanningsschakelaars vanaf meer dan 52 kV tot en met 145 kV en tot en met 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer;
▼B
d)
vanaf 1 januari 2032 hoogspanningsschakelaars van meer dan 145 kV of meer dan 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer.
10.
Voor de toepassing van dit artikel wordt het buiten bedrijf stellen van elektrische schakelinrichtingen die in de Unie in bedrijf zijn en vervolgens op een andere plaats in de Unie in bedrijf stellen van die schakelinrichtingen niet beschouwd als inbedrijfstelling.
11.
▼C2
In afwijking van lid 9 is het in bedrijf stellen van elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking als isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, een van de volgende situaties van toepassing is:
▼B
```

### eu-f-gas-regulation-2024-573 p-aa659c85502089811022d3b2 (context by lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007)

```text
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
5.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer voor het onderhoud of de service van stationaire koelingapparatuur, met uitzondering van chillers, is met ingang van 1 januari 2032 verboden.
Het in de eerste alinea bedoelde verbod geldt niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C, of voor apparatuur die bedoeld is voor toepassingen die ontworpen zijn om kerncentrales te koelen.
Het in de eerste alinea bedoelde verbod is niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
6.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, beoordeelt de Commissie de beschikbaarheid van geregenereerde en gerecyclede gefluoreerde broeikasgassen die binnen het toepassingsgebied van de leden 4 en 5 vallen. ►C2 Wanneer uit de beoordeling van de Commissie blijkt dat er een tekort aan geregenereerde en gerecyclede gefluoreerde broeikasgassen wordt geconstateerd, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van de in de lid 4 of 5 vastgestelde verbodsbepalingen toestaan van maximaal vier jaar, voor zover dat nodig is om het vastgestelde tekort aan te pakken. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure. ◄
7.
Met ingang van 1 januari 2035 is het gebruik van SF6 voor het onderhoud of de service van elektrische schakelapparatuur verboden tenzij die zijn geregenereerd of gerecycled, behalve als wordt aangetoond dat geregenereerd of gerecycled SF6:
a)
om technische redenen niet kunnen worden gebruikt, of
b)
niet beschikbaar zijn in geval van een noodreparatie.
In dergelijke gevallen verstrekt de gebruiker de bevoegde autoriteit van de betrokken lidstaat of de Commissie op verzoek bewijsmateriaal ter rechtvaardiging van het gebruik.
Dit lid is niet van toepassing op militaire apparatuur.
```

### eu-f-gas-regulation-2024-573 p-490fc77ea106711239c4d58f (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 15
Overdracht van en toestemming voor productierechten met het oog op industriële rationalisering
1.
Met het oog op de industriële rationalisering binnen een lidstaat kunnen de producenten hun productierechten geheel of gedeeltelijk overdragen aan elke andere onderneming in die lidstaat, op voorwaarde dat de berekende productieniveaus van de partijen bij het protocol in acht worden genomen. Overdrachten worden goedgekeurd door de Commissie en de relevante bevoegde autoriteiten en verwerkt via het F-gasportaal.
2.
Met het oog op de industriële rationalisering tussen de lidstaten onderling kan de Commissie, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van een producent plaatsvindt als de bevoegde autoriteit van de lidstaat waar een overmaat aan berekend productieniveau bestaat uit hoofde van het protocol, die producent via het F-gasportaal toestemming geven om zijn in artikel 14, lid 3, bedoelde productierechten met een bepaalde hoeveelheid te overschrijden, rekening houdend met de in het protocol vastgelegde voorwaarden.
3.
De Commissie kan een producent, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van die producent plaatsvindt als de bevoegde autoriteit van het betrokken derde land, toestemming geven om de in artikel 14 vastgestelde productierechten met het oog op industriële rationalisering met een derde land te combineren met de berekende productieniveaus die voor een producent in dat derde land zijn toegestaan uit hoofde van het protocol en het nationale recht, mits de combinatie van de productie van de twee producenten niet leidt tot een overschrijding van de berekende productieniveaus van de twee partijen bij het protocol, en het desbetreffende nationale recht wordt nageleefd.
```

### eu-f-gas-regulation-2024-573 p-65037f2ee55d83843ee7a4fc (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 16
Vermindering van de in de handel gebrachte hoeveelheid fluorkoolwaterstoffen
1.
Het in de handel brengen van fluorkoolwaterstoffen is alleen toegestaan voor zover de Commissie quota heeft toegewezen aan producenten en importeurs, zoals bepaald in artikel 17.
Producenten en importeurs die fluorkoolwaterstoffen in de handel brengen overschrijden niet de quota waarover zij beschikken op het tijdstip dat de fluorkoolwaterstoffen in de handel worden gebracht.
2.
Lid 1 is niet van toepassing op fluorkoolwaterstoffen die:
a)
in de Unie worden ingevoerd met de bedoeling die te vernietigen;
b)
als grondstof worden gebruikt door een producent of die rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor gebruik als grondstof;
c)
rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor uitvoer buiten de Unie, waarbij zij niet in producten of apparatuur voorkomen, indien die fluorkoolwaterstoffen vervolgens niet, voorafgaand aan de uitvoer, aan andere personen binnen de Unie worden geleverd;
d)
rechtstreeks door een producent of importeur worden geleverd voor gebruik in militaire apparatuur;
e)
rechtstreeks door een producent of importeur worden geleverd aan een onderneming die die gebruikt voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders.
3.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om lid 2 te wijzigen en fluorkoolwaterstoffen uit te sluiten van de in lid 1 vastgestelde quotumvereiste overeenkomstig besluiten van de partijen bij het protocol.
4.
```

### eu-f-gas-regulation-2024-573 p-65d6b850107ef57f44327a77 (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, en in het licht van de door het Europees Geneesmiddelenbureau verstrekte gegevens, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen om fluorkoolwaterstoffen voor gebruik in specifieke toepassingen, of specifieke categorieën producten of apparatuur, van de in lid 1 vastgelegde quotumvereiste uit te sluiten, indien in het verzoek is aangetoond dat:
a)
voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden, en
b)
een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt.
6.
Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen.
```

### eu-f-gas-regulation-2024-573 p-b93db57dd2ca19dbe021020f (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 17
Vaststelling van referentiewaarden en quotumtoewijzingen voor het in de handel brengen van fluorkoolwaterstoffen
1.
Uiterlijk op 31 oktober 2024 en vervolgens ten minste om de drie jaar bepaalt de Commissie overeenkomstig bijlage VII referentiewaarden voor producenten en importeurs voor het in de handel brengen van fluorkoolwaterstoffen.
De Commissie bepaalt die referentiewaarden voor alle producenten en importeurs die in de voorbije drie jaar fluorkoolwaterstoffen in de handel hebben gebracht door middel van een uitvoeringshandeling waarbij voor alle producenten en importeurs referentiewaarden worden vastgesteld. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
2.
Een producent of importeur kan de Commissie in kennis stellen van een permanente opvolging of overname van het deel van zijn bedrijf dat voor dit artikel relevant is, met als gevolg een wijziging van zijn referentiewaarden en die van zijn rechtsopvolger.
De Commissie kan daarover relevante documentatie opvragen. De aangepaste referentiewaarden worden beschikbaar gesteld in het F-gasportaal.
3.
Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal.
4.
Uiterlijk op 31 december 2024 en vervolgens elk jaar wijst de Commissie op grond van bijlage VIII quota toe aan iedere producent en importeur om fluorkoolwaterstoffen in de handel te brengen. De quota worden via het F-gasportaal aan de producenten en importeurs meegedeeld.
5.
De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum. Producenten en importeurs worden via het F-gasportaal in kennis gesteld van het totale bedrag dat zij verschuldigd zijn voor hun berekende maximale quotumtoewijzing voor het volgende kalenderjaar en van de uiterste datum van betaling. De Commissie kan door middel van uitvoeringshandelingen in detail vaststellen hoe het verschuldigde bedrag moet worden betaald. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden. In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht.
Tot en met 31 december 2027 herverdeelt de Commissie de quota waarvoor binnen de gestelde termijn geen betaling is verricht kosteloos onder uitsluitend die producenten en importeurs die het totale verschuldigde bedrag voor hun berekende maximale quotumtoewijzing zoals bedoeld in de eerste alinea hebben betaald, en die een verklaring zoals bedoeld in lid 3 hebben ingediend. Die herverdeling gebeurt op basis van het aandeel dat elke producent of importeur heeft in de som van alle berekende maximumquota die aan producenten en importeurs zijn aangeboden en volledig door hen zijn betaald. Vanaf 1 januari 2028 wordt het quotum waarvoor binnen de gestelde termijn geen betaling is verricht, afgeschaft.
De Commissie is gemachtigd de in bijlage VII vermelde maximumhoeveelheid niet volledig toe te wijzen of extra quota toe te wijzen als noodmaatregel voor uitvoeringsproblemen tijdens de toewijzingsperiode.
6.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van lid 5 van dit artikel met betrekking tot de voor de toewijzing van quota verschuldigde bedragen en het mechanisme voor de toewijzing van resterende quota, ter compensatie van de inflatie.
7.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 13
Regulering van het gebruik
1.
Het gebruik van SF6 bij het spuitgieten van magnesium en bij de recycling van spuit-gietlegeringen van magnesium is verboden.
2.
Het gebruik van SF6 voor het vullen van autobanden is verboden.
3.
Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur met een hoeveelheid koelmiddelvulling van 40 ton CO2-equivalent of meer is verboden. Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur is met ingang van 1 januari 2025 verboden.
De in de eerste alinea bedoelde verboden gelden niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C.
Tot 1 januari 2030 zijn de in de eerste alinea bedoelde verboden niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande koelingapparatuur, mits houders van die gassen overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van koelingapparatuur, mits zij uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of door de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
De in de eerste alinea bedoelde verboden zijn niet van toepassing op koelingapparatuur waarvoor een vrijstelling is toegekend overeenkomstig artikel 11, lid 5.
4.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden.
Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
```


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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at ceb2894b97b27d82266fd707ea7d61d053c6017f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.8,
  "detail": "run by the remote factory executor at ceb2894b97b27d82266fd707ea7d61d053c6017f"
 }
]
```

## lk-c8d19b0f-f8af-4532-b875-948d31bfc008

- inputSha256: `cbcfc1c7a3da335819b82f2b969017e232bf4f435f0e583b0bf4fccbbaff5162`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (context), eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (cited), eu-clp-regulation-1272-2008/p-5f11788dd8c44567c7244e4c (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (cited), eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context), eu-clp-regulation-1272-2008/p-b46ee06b21ef0fddb3b726cc (context), eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (cited), eu-clp-amending-regulation-2024-2865/p-42261f18ca80ae08fca0d007 (context), eu-clp-amending-regulation-2024-2865/p-279884ece5e3436328e9c37d (cited), eu-clp-amending-regulation-2024-2865/p-44aac83212310cbe76722f93 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-b7107f684a7a786ea4842a8e (context), eu-clp-amending-regulation-2024-2865/p-347b5334483bb7e669e87931 (cited), eu-clp-amending-regulation-2024-2865/p-4f4c0976b07a75d27ab36f89 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8d19b0f-f8af-4532-b875-948d31bfc008","kind":"obligation","title":"CLP Article 25(7): UFI in supplementary label information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5a02a2746f02d8be13946bee","quote":"Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie (Unique Formula Identifier) creëert, moet deze overeenkomstig deel A, punt 5, van die bijlage in de aanvullende informatie op het etiket worden vermeld."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"In plaats van de UFI in de aanvullende informatie op het etiket te vermelden, kan de indiener ervoor kiezen deze bij de andere etiketteringselementen op de binnenverpakking af te drukken of aan te brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"Indien de vorm van de binnenverpakking van dien aard is, of de binnenverpakking dermate klein is dat het onmogelijk is om de UFI daarop aan te brengen, kan de indiener de UFI bij de andere etiketteringselementen op een buitenverpakking afdrukken of aanbrengen."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"In het geval van niet-verpakte mengsels moet de UFI op het veiligheidsinformatieblad worden vermeld of moet de UFI, naargelang het geval, worden opgenomen in het in artikel 29, lid 3, bedoelde afschrift van de etiketteringselementen."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"In het geval van verpakte mengsels die worden geleverd voor gebruik op een industrielocatie, kan de indiener, in plaats van de UFI op het etiket of de verpakking te vermelden, ervoor kiezen deze op het veiligheidsinformatieblad te vermelden."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage bevat de voorschriften waaraan de importeurs en downstreamgebruikers die mengsels in de handel brengen, hierna “indieners” genoemd, moeten voldoen met betrekking tot de indiening van informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren."},{"id":"e8","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-279884ece5e3436328e9c37d","quote":"Deze bijlage bevat de voorschriften waaraan de in artikel 45, lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs (“indieners”) die mengsels in de handel brengen, moeten voldoen met betrekking tot de indiening van de vereiste informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren."},{"id":"e9","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld."},{"id":"e11","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-347b5334483bb7e669e87931","quote":"1 quater. Distributeurs die mengsels in de handel brengen die op grond van hun gezondheidseffecten of fysische effecten als gevaarlijk zijn ingedeeld, dienen bij het of de overeenkomstig lid 1 aangewezen orgaan of organen de in deel B van bijlage VIII bedoelde geharmoniseerde informatie in indien zij die mengsels vervolgens distribueren in andere lidstaten of wanneer zij de mengsels een andere merknaam geven of heretiketteren. Deze verplichting geldt niet indien de distributeurs kunnen aantonen dat het aangewezen orgaan of de aangewezen organen dezelfde informatie reeds van de importeurs en downstreamgebruikers hebben ontvangen."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen."},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming zijn met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen."},{"id":"e16","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de importeurs en downstreamgebruikers in afwijking van punt 1.4 voldoen aan deze bijlage vóór dat aldus gewijzigde mengsel in de handel wordt gebracht."}],"actor":{"text":"The submitter (\"indiener\") who creates a unique formula identifier (UFI) under Annex VIII: importers and downstream users who place mixtures on the market; from 1 January 2027 also the distributors referred to in Article 45(1c).","evidenceIds":["e1","e7","e8","e9"]},"action":{"text":"Include the UFI in the supplementary label information in accordance with Annex VIII Part A point 5, unless the submitter indicates it in another way permitted by that point.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A UFI is created pursuant to Annex VIII.","evidenceIds":["e1"]},{"text":"The mixture is classified as hazardous because of its health or physical effects, so that Annex VIII, Part A, point 3.1, requires a submission before it is placed on the market.","evidenceIds":["e10"]},{"text":"From 1 January 2027 a distributor is covered where it places on the market mixtures classified as hazardous because of their health or physical effects and either distributes them onwards in other Member States or rebrands or relabels them. This does not apply if the distributor can show that the appointed bodies have already received the same information from the importers and downstream users (Article 45(1c)).","evidenceIds":["e11","e9"]}],"exceptions":[{"text":"The submitter may choose not to include the UFI in the supplementary label information but to indicate it in another way permitted by Annex VIII Part A point 5 (Art. 29(4 bis)).","evidenceIds":["e2"]},{"text":"Annex VIII Part A point 5.3: the UFI may instead be printed or affixed with the other label elements on the inner packaging; where the shape or size of the inner packaging makes that impossible, on an outer packaging with the other label elements.","evidenceIds":["e3","e4"]},{"text":"Annex VIII Part A point 5.3: for unpackaged mixtures the UFI is indicated on the safety data sheet or, as appropriate, in the copy of the label elements referred to in Art. 29(3).","evidenceIds":["e5"]},{"text":"Annex VIII Part A point 5.3: for packaged mixtures supplied for use at industrial sites the submitter may indicate the UFI on the safety data sheet instead of on the label or packaging.","evidenceIds":["e6"]}],"timing":[{"text":"The Annex applies to mixtures for consumer use and for professional use from 1 January 2021, and to mixtures for industrial use or with an end use not subject to notification from 1 January 2024 (points 1.1 to 1.3).","evidenceIds":["e12","e13","e14"]},{"text":"The wider meaning of submitter applies from 1 January 2027 (Regulation (EU) 2024/2865, Article 2(3), as replaced by Regulation (EU) 2025/2439).","evidenceIds":["e8","e9"]}],"limitations":["Not a general UFI creation duty: the duty to create a UFI, with the mixtures to which Annex VIII does not apply (point 2.2), is in lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf; the presentation of the UFI (Annex VIII, Part A, point 5.2) is in lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2. Bespoke paint without its own submission and UFI has separate label rules in Article 25(8). The exemption of Annex I, point 1.5.2.4.1, for label elements on inner packaging of at most 10 ml is not restated.","Buying or using a mixture does not by itself make a construction company a submitter.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule.","LR5 improvement 2026-12-26: the alternative placements of Art. 29(4 bis) and Annex VIII Part A point 5.3 are stated as exceptions with their quotations; the label placement applies unless the submitter uses one of them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e14","e12","e13"],"note":"First application date for the last group of mixtures: those for industrial use or with an end use not subject to notification (Annex VIII, Part A, point 1.3). It is used because the record also states the choice for mixtures supplied for use at an industrial site. For mixtures for consumer use and for professional use the Annex applied from 1 January 2021 (points 1.1 and 1.2). Art. 25(7) and 29(4 bis) come from Delegated Regulation (EU) 2020/11 (M21, published 10 January 2020) and Annex VIII in this text from Delegated Regulation (EU) 2020/1677 (M26, published 13 November 2020); their start clauses are not archived. The distributors join only on 1 January 2027. Art. 29(3), to which one exception refers, was reworded by Regulation (EU) 2024/2865."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26","transitional":[{"text":"Importers and downstream users who had, before those dates, given an appointed body information on hazardous mixtures that did not comply with the Annex did not have to comply for those mixtures until 1 January 2025, unless a change listed in Part B, point 4.1, took place earlier (points 1.4 and 1.5).","evidenceIds":["e15","e16"]}]}}
```

## lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006

- inputSha256: `fc8a20c7b60fa3b198529adc928195ba6cca933f5dbe76f05d8e6f809741fa71`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-24414755f55fe4fb69110694 (cited), eu-clp-regulation-1272-2008/p-78eabc3c9c249102542f8d2e (cited), eu-clp-regulation-1272-2008/p-278f2f9bc1ffc1fc8aeb3b1c (context), eu-clp-regulation-1272-2008/p-ad000ee568c187e4a62d2744 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006","kind":"obligation","title":"CLP Annex I, table 3.11.2, note 1: a safety data sheet must be available on request for a mixture that contains at least 0.1 % of a category 2 endocrine disruptor for human health","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-78eabc3c9c249102542f8d2e","quote":"Als een hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-78eabc3c9c249102542f8d2e","quote":"Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 ingedeeld."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-78eabc3c9c249102542f8d2e","quote":"Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 te worden ingedeeld."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-78eabc3c9c249102542f8d2e","quote":"Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2 | | ≥ 1 % [Noot 1]"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-24414755f55fe4fb69110694","quote":"Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 3.11.2.1 tot en met 3.11.2.3 ingedeeld."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-24414755f55fe4fb69110694","quote":"Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 3.11.2.1 tot en met 3.11.2.3 te worden ingedeeld."}],"actor":{"text":"Note 1 names no actor; it is read here as addressed to the supplier of the mixture.","evidenceIds":["e1"]},"action":{"text":"Have a safety data sheet (SDS) for the mixture available on request.","evidenceIds":["e1"]},"conditions":[{"text":"The mixture contains an endocrine disruptor for human health of category 2 in a concentration of at least 0.1 %.","evidenceIds":["e1"]}],"timing":[{"text":"Point 3.11.3.4: mixtures are classified under the criteria of points 3.11.3.1 to 3.11.3.3 from 1 May 2026 at the latest; mixtures placed on the market before 1 May 2026 need not be classified under those criteria until 1 May 2028. Note 1 belongs to table 3.11.2 of point 3.11.3.1; whether this transition also covers note 1 is not said expressly.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Note 1: at least 0.1 % of the category 2 endocrine disruptor. Under the general concentration limit in the same table the mixture itself is classified in category 2 from 1 %.","evidenceIds":["e1","e4"]}],"limitations":["Verify applicable transition dates and current REACH obligations; no independent classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule.","REACH Article 31(3) (not quoted here) lists when a supplier gives the recipient a safety data sheet on request for a mixture that is not classified as hazardous. In the archived Dutch REACH consolidation of 22 June 2026 that list does not name category 2 endocrine disruptors for human health; its point (a) covers substances hazardous to health or the environment in general, from 0.1 % by weight, or 0.2 % by volume in gaseous mixtures. Whether point (a) carries the duty in note 1 is not established here, and other language versions of that point were not compared."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-01","evidenceIds":["e2","e3","e5","e6"],"note":"Annex I, point 3.11.3.4, of Regulation (EC) No 1272/2008: mixtures are classified under the criteria of points 3.11.3.1 to 3.11.3.3 from 1 May 2026 at the latest. Note 1 belongs to table 3.11.2 in point 3.11.3.1, so this day is used; the text does not say expressly whether the note has the same start. Mixtures on the market before 1 May 2026 need not be classified under those criteria until 1 May 2028. The substances in them are classified from 1 May 2025, or, if they were on the market before that day, from 1 November 2026 (point 3.11.2.4). Section 3.11 was inserted by Delegated Regulation (EU) 2023/707 (M32), so voluntary earlier use is possible."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-9cc939fa2516b7c405892521 (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
Artikel 24
Verzoek tot gebruik van een andere chemische naam
1. De fabrikant, importeur of downstreamgebruiker van een stof in een mengsel kan het Agentschap verzoeken een andere chemische naam voor die stof in een mengsel die de belangrijkste functionele groepen aangeeft dan wel een andere benaming te mogen gebruiken, indien de stof voldoet aan de criteria van bijlage I, deel 1, en indien hij kan aantonen dat bekendmaking van de chemische identiteit van die stof op het etiket of het veiligheidsinformatieblad de vertrouwelijkheid van zijn werkzaamheden, en in het bijzonder zijn intellectuele eigendom, in gevaar zou brengen.
2. De in lid 1 van dit artikel bedoelde verzoeken worden gedaan in het in artikel 111 van Verordening (EG) nr. 1907/2006 bedoelde formaat; voor deze verzoeken wordt een vergoeding geheven.
▼M37
De hoogte van de vergoedingen wordt door de Commissie door middel van uitvoeringshandelingen vastgesteld. Die uitvoeringshandelingen worden volgens de in artikel 54, lid 2, van deze verordening bedoelde onderzoeksprocedure vastgesteld.
▼B
Voor het MKB wordt een lagere vergoeding vastgesteld.
3. Het Agentschap kan de fabrikant, importeur of downstreamgebruiker die het verzoek heeft ingediend om nadere informatie vragen indien dat nodig is om een besluit te nemen. Indien het Agentschap binnen zes weken na het verzoek of de ontvangst van nadere informatie geen bezwaar aantekent, wordt het gebruik van de naam waarom is verzocht, geacht te zijn toegestaan.
4. Indien het Agentschap het verzoek niet aanvaardt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
5. Het Agentschap stelt de bevoegde autoriteiten in overeenstemming met lid 3 of lid 4, in kennis van het resultaat van het verzoek en verstrekt hen de door de fabrikant, importeur of downstreamgebruiker ingediende informatie.
6. Ingeval uit nieuwe informatie blijkt dat het gebruik van een andere chemische naam niet voldoende informatie verschaft voor de nodige veiligheidsaanbevelingen inzake gezondheid en veiligheid op het werk en voor minimalisatie van de risico's van het omgaan met het mengsel, herbeziet het Agentschap zijn besluit betreffende het gebruik van de andere chemische naam. Het Agentschap kan zijn besluit intrekken of wijzigen bij een besluit waarin het specificeert welke andere chemische naam mag worden gebruikt. Indien het Agentschap zijn besluit intrekt of wijzigt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
7. Indien het gebruik van een andere chemische naam is toegestaan maar de indeling van de stof in een mengsel waarvoor de naam is gebruikt niet langer aan de criteria vastgelegd in bijlage I, afdeling 1.4.1, voldoet, gebruikt de leverancier van die stof in een mengsel de productidentificatie van de stof, overeenkomstig artikel 18, op het etiket en in het veiligheidsblad, en niet de andere chemische naam.
8. Voor stoffen, als zodanig of in een mengsel, waarvoor een verantwoording overeenkomstig artikel 10, onder a), xi), van Verordening (EG) nr. 1907/2006 betreffende informatie als bedoeld in artikel 119, lid 2, onder f) of onder g), van die verordening door het Agentschap als geldig is aanvaard, mag de fabrikant, importeur of downstreamgebruiker op het etiket en in het veiligheidsblad een naam gebruiken die op het internet openbaar wordt gemaakt. Voor stoffen in een mengsel waarvoor artikel 119, lid 2, onder f) of onder g), van die verordening niet langer van toepassing is, mag de fabrikant, importeur of downstreamgebruiker het Agentschap verzoeken een andere chemische naam, als beschreven in lid 1 van dit artikel, te mogen gebruiken.
9. Indien de leverancier van een mengsel vóór 1 juni 2015 overeenkomstig artikel 15 van Richtlijn 1999/45/EG heeft aangetoond dat bekendmaking van de chemische identiteit van een stof in een mengsel de vertrouwelijke aard van zijn werkzaamheden in gevaar zou brengen, kan hij voor de toepassing van deze verordening van de overeengekomen andere naam gebruik blijven maken.
```

### eu-clp-regulation-1272-2008 p-5a02a2746f02d8be13946bee (cited by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
Artikel 25
Aanvullende informatie op het etiket
1. Indien als gevaarlijk ingedeelde stoffen of mengsels de in bijlage II, punten 1.1 en 1.2, bedoelde fysische of gezondheidseigenschappen hebben, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De te gebruiken vermeldingen zijn opgenomen in bijlage II, punten 1.1 en 1.2, en bijlage III, deel 2.
Indien een stof is opgenomen in bijlage VI, deel 3, worden de daarin voor die stof opgenomen aanvullende gevarenaanduidingen opgenomen in de rubriek voor aanvullende informatie op het etiket.
2. Indien als gevaarlijk ingedeelde stoffen of mengsels binnen de werkingssfeer van Richtlijn 91/414/EEG vallen, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De vermelding wordt geformuleerd overeenkomstig bijlage II, deel 4, en bijlage III, deel 3, bij deze verordening.
▼M37
3. De leverancier kan in de rubriek voor aanvullende informatie op het etiket andere aanvullende informatie dan bedoeld in de leden 1, 2, en 6 tot en met 9, opnemen, mits die informatie het niet moeilijker maakt de in artikel 17, lid 1, punten a) tot en met g), genoemde etiketteringselementen te onderscheiden en die informatie nadere bijzonderheden verstrekt en niet in tegenspraak is met of twijfel zaait over de geldigheid van de met die etiketteringselementen verstrekte informatie.
▼B
4. Vermeldingen zoals „niet toxisch”, „onschadelijk”, „niet vervuilend”, „milieuvriendelijk” of andere vermeldingen die aangeven dat een stof of mengsel niet gevaarlijk is dan wel andere aanduidingen of aanbevelingen die niet stroken met de indeling van die stof of dat mengsel, mogen niet op het etiket of de verpakking van stoffen en mengsels worden aangebracht.
▼M2 —————
▼B
6. ►M37 De speciale etiketteringsvoorschriften van deel 2 van bijlage II zijn van toepassing op mengsels die stoffen als bedoeld in deel 2 van die bijlage bevatten. ◄
De aanduidingen worden geformuleerd overeenkomstig bijlage III, deel 3, en worden in de rubriek voor aanvullende informatie van het etiket geplaatst.
Op het etiket wordt voorts de in artikel 18 bedoelde productidentificatie vermeld, alsmede de naam, het adres en het telefoonnummer van de leverancier van het mengsel.
▼M21
7. Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie (Unique Formula Identifier) creëert, moet deze overeenkomstig deel A, punt 5, van die bijlage in de aanvullende informatie op het etiket worden vermeld.
▼M25
8. In het geval van een naar wens bereide verf waarvoor geen indiening overeenkomstig bijlage VIII heeft plaatsgevonden en geen overeenkomstige unieke formule-identificatie is aangemaakt, worden de unieke formule-identificaties van alle in een concentratie van meer dan 0,1 % in de naar wens bereide verf voorkomende mengsels die krachtens artikel 45 moeten worden gemeld, opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, bij elkaar en in afnemende volgorde van de concentratie van de mengsels in de naar wens bereide verf, overeenkomstig de bepalingen van bijlage VIII, deel A, punt 5.
```

### eu-clp-regulation-1272-2008 p-5f11788dd8c44567c7244e4c (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
In een geval als bedoeld in de eerste alinea wordt, wanneer de concentratie van een mengsel met een unieke formule-identificatie in de naar wens bereide verf meer dan 5 % bedraagt, de concentratie van dat mengsel ook opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, naast de unieke formule-identificatie ervan, overeenkomstig bijlage VIII, deel B, punt 3.4.
Voor de toepassing van dit lid wordt onder “naar wens bereide verf” verstaan: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
▼M37
9. Etiketteringselementen die voortvloeien uit voorschriften van andere handelingen van de Unie, worden geplaatst in de rubriek voor aanvullende informatie op het etiket.
▼B
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (cited by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-85de53858830bd1745a1ecdb (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
Artikel 30
Aanpassing van de informatie op het etiket
1. In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
2. Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
3. De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling. In dergelijke gevallen zorgt de leverancier ervoor dat het etiket wordt bijgewerkt op de datum die in de desbetreffende gedelegeerde handeling is vastgesteld.
4. De leverancier van een stof die of een mengsel dat onder het toepassingsgebied van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012 valt, werkt het etiket bij overeenkomstig die verordeningen.
▼B
HOOFDSTUK 2
Aanbrengen van etiketten
```

### eu-clp-regulation-1272-2008 p-56d8365323c9ccec7e27dc9e (cited by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
3) “mengsel voor industrieel gebruik”: een mengsel uitsluitend bedoeld om op industrielocaties te worden gebruikt;
4) “mengsel met een eindgebruik waarvoor geen meldingsplicht geldt”: een mengsel dat verwerkt is in een ander mengsel, waarbij dat laatstgenoemde mengsel bedoeld is om door consumenten of professionele gebruikers te worden gebruikt, maar waarvoor de informatievereisten van artikel 45 niet gelden;
5) “naar wens bereide verf”: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
Indien mengsels meer dan één vorm van gebruik hebben, moet aan de voorschriften voor alle relevante categorieën van gebruik worden voldaan.
3. INDIENINGSVOORSCHRIFTEN
3.1. Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld.
De indiening moet de in deel B neergelegde informatie bevatten. Zij wordt elektronisch ingediend in het door het Agentschap kosteloos ter beschikking gestelde XML-formaat.
3.2. Indien een aangewezen orgaan na ontvangst van een indiening uit hoofde van punt 3.1 een met redenen omkleed verzoek aan de indiener richt waarin dat orgaan verzoekt om aanvullende informatie of verduidelijking die het nodig heeft voor het vervullen van de taken waarvoor het op grond van artikel 45 verantwoordelijk is, moet de indiener zonder onnodige vertraging de nodige informatie of verduidelijking verstrekken.
3.3. De indiening wordt opgesteld in de officiële taal of talen van de lidstaat (lidstaten) waar het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders is bepaald.
3.4. Het beoogde gebruik van het mengsel wordt omschreven in overeenstemming met een door het Agentschap verstrekt geharmoniseerd productindelingssysteem.
3.5. Als aan de in deel B, punt 4.1, neergelegde voorwaarden is voldaan, moet zonder onnodige vertraging een geactualiseerde indiening worden verstrekt.
4. GEGROEPEERDE INDIENING
4.1. Voor meer dan één mengsel kan één enkele indiening volstaan indien alle mengsels in de groep op dezelfde wijze zijn ingedeeld voor gezondheids- en fysische gevaren. Een dergelijke indiening wordt “gegroepeerde indiening” genoemd.
4.2. Een gegroepeerde indiening is alleen toegestaan als alle mengsels in de groep dezelfde bestanddelen bevatten (zoals vastgesteld in deel B, punt 3.2) en het gerapporteerde concentratiebereik voor elk van de bestanddelen hetzelfde is voor alle mengsels (zoals bedoeld in deel B, punt 3.4).
4.3. In afwijking van punt 4.2 is een gegroepeerde indiening ook toegestaan indien het verschil in samenstelling tussen verscheidene mengsels in de groep alleen betrekking heeft op geurstoffen, op voorwaarde dat de totale concentratie van de afwijkende geurstoffen in geen enkel mengsel meer dan 5 % bedraagt.
4.4. In het geval van een gegroepeerde indiening moet de in deel B vereiste informatie in voorkomend geval voor elk van de in de groep opgenomen mengsels worden verstrekt.
5. UNIEKE FORMULE-IDENTIFICATIE (UNIQUE FORMULA IDENTIFIER — UFI)
5.1. Aan de hand van een door het Agentschap ter beschikking gesteld elektronisch instrument creëert de indiener een unieke formule-identificatie (UFI). De UFI is een unieke alfanumerieke code die de ingediende informatie over de samenstelling van een mengsel of een groep van mengsels onmiskenbaar koppelt aan een specifiek mengsel of een specifieke groep van mengsels. De toekenning van een UFI is gratis.
Wanneer een wijziging in de samenstelling van het mengsel of de groep van mengsels aan een of meer van de in deel B, punt 4.1, eerste alinea, vierde streepje, onder a), b) en c), bedoelde voorwaarden of, naargelang het geval, aan een van de in de tweede alinea van dat punt bedoelde voorwaarden voldoet, moet een nieuwe UFI worden gecreëerd.
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist voor mengsels in een gegroepeerde indiening die geurstoffen bevatten, op voorwaarde dat de wijziging in samenstelling uitsluitend betrekking heeft op die geurstoffen of op de toevoeging van nieuwe geurstoffen.
```

### eu-clp-regulation-1272-2008 p-9e3dfd11e100fe82dab3ff41 (cited by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist wanneer een wijziging die aan de voorwaarde van deel B, punt 4.1, eerste alinea, vierde streepje, onder a), voldoet, uitsluitend betrekking heeft op een of meer bestanddelen die zijn opgenomen in een groep van onderling uitwisselbare bestanddelen die reeds in de indiening wordt vermeld overeenkomstig deel B, punt 3.5.
5.2. De UFI moet worden voorafgegaan door de afkorting “UFI” in hoofdletters, gevolgd door een dubbelepunt (“UFI:”) en moet duidelijk zichtbaar, leesbaar en onuitwisbaar worden aangebracht.
5.3. In plaats van de UFI in de aanvullende informatie op het etiket te vermelden, kan de indiener ervoor kiezen deze bij de andere etiketteringselementen op de binnenverpakking af te drukken of aan te brengen.
Indien de vorm van de binnenverpakking van dien aard is, of de binnenverpakking dermate klein is dat het onmogelijk is om de UFI daarop aan te brengen, kan de indiener de UFI bij de andere etiketteringselementen op een buitenverpakking afdrukken of aanbrengen.
In het geval van niet-verpakte mengsels moet de UFI op het veiligheidsinformatieblad worden vermeld of moet de UFI, naargelang het geval, worden opgenomen in het in artikel 29, lid 3, bedoelde afschrift van de etiketteringselementen.
In het geval van verpakte mengsels die worden geleverd voor gebruik op een industrielocatie, kan de indiener, in plaats van de UFI op het etiket of de verpakking te vermelden, ervoor kiezen deze op het veiligheidsinformatieblad te vermelden.
6. FORMATEN EN TECHNISCHE ONDERSTEUNING VOOR DE INDIENING VAN INFORMATIE
6.1. Het Agentschap ontwerpt de specificaties voor het UFI-genereerprogramma, voor de XML-formaten voor de indieningen en voor een geharmoniseerd productindelingssysteem, onderhoudt en actualiseert deze en stelt ze kosteloos ter beschikking op zijn website.
6.2. Het Agentschap verleent technisch en wetenschappelijk advies, technische ondersteuning en levert instrumenten waarmee het indienen van informatie wordt vereenvoudigd.
DEEL B
IN TE DIENEN INFORMATIE
1. IDENTIFICATIE VAN HET MENGSEL EN VAN DE INDIENER
1.1. Productidentificatie van het mengsel
De productidentificatie moet overeenkomstig artikel 18, lid 3, onder a), worden verstrekt.
De volledige handelsnaam van het mengsel moet worden verstrekt, met inbegrip van, in voorkomend geval, de merknaam of merknamen, de naam van het product en varianten daarvan zoals vermeld op het etiket, zonder afkortingen, aan de hand waarvan de specifieke identificatie van het mengsel mogelijk is.
Bovendien moeten de UFI’s in de indiening worden vermeld.
1.2. Gegevens van de indiener en het contactpunt
De naam, het volledige adres, het telefoonnummer en het e‐mailadres van de indiener moeten worden verstrekt en, indien verschillend, de naam, het volledige adres, het telefoonnummer en het e‐mailadres van het contactpunt dat moet worden gebruikt voor het verkrijgen van nadere informatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid.
1.3. Naam, telefoonnummer en e‐mailadres voor snelle toegang tot aanvullende productinformatie
In het geval van een beperkte indiening zoals bedoeld in deel A, punt 2.3, moeten een naam, een telefoonnummer en een e‐mailadres worden verstrekt waar de gebruiker onverwijld terechtkan voor gedetailleerde aanvullende productinformatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid in de taal zoals bedoeld in deel A, punt 3.3. Het telefoonnummer moet 24 uur per dag, zeven dagen per week bereikbaar zijn.
```

### eu-clp-regulation-1272-2008 p-67cc19028c4b748098ba99da (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
2. IDENTIFICATIE VAN DE GEVAREN EN AANVULLENDE INFORMATIE
Dit punt bevat de informatie die vereist is met betrekking tot de gezondheids- en fysische gevaren van het mengsel en de passende waarschuwingen voor die gevaren, alsmede de aanvullende informatie die bij een indiening moet worden gevoegd.
2.1. Indeling van het mengsel
De indeling van het mengsel met betrekking tot de gezondheids- en fysische gevaren (gevarenklasse, ‐categorie en ‐aanduiding) wordt aangegeven overeenkomstig de indelingsregels van bijlage I.
2.2. Etiketteringselementen
De volgende krachtens artikel 17 vereiste etiketteringselementen moeten in voorkomend geval worden aangebracht:
— gevarenpictogramcodes (bijlage V);
— signaalwoord;
— gevarenaanduidingscodes (bijlage III, met inbegrip van aanvullende gevareninformatie);
— veiligheidsaanbevelingscodes (bijlage IV).
2.3. Toxicologische informatie
De indiening moet de informatie over de toxicologische effecten van het mengsel of de bestanddelen daarvan bevatten die overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 vereist is in rubriek 11 van het veiligheidsinformatieblad van het mengsel.
2.4. Aanvullende informatie
De volgende aanvullende informatie moet worden verstrekt:
— het type en de grootte van de verpakking waarin het mengsel voor gebruik door consumenten of voor beroepsmatig gebruik in de handel wordt gebracht;
— de kleur(en) en de fysische toestand(en) van het mengsel zoals geleverd;
— de pH, indien beschikbaar, van het mengsel zoals geleverd of, indien het product een vaste stof is, de pH van een waterige vloeistof of oplossing met een bepaalde concentratie. De concentratie van het testmengsel in water moet worden aangegeven. Als de pH niet beschikbaar is, moeten de redenen daarvoor worden opgegeven;
— de productcategorie (zie deel A, punt 3.4);
— het gebruik (door de consument, beroepsmatig gebruik, industrieel gebruik of een combinatie daarvan).
3. INFORMATIE OVER DE BESTANDDELEN VAN MENGSELS
```

### eu-clp-regulation-1272-2008 p-b46ee06b21ef0fddb3b726cc (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
N; R59 | | Ozone | ►M2 H420 ◄
Noot 1 Voor deze klassen kan de aanbevolen minimumindeling als omschreven in bijlage VI, afdeling 1.2.1.1, worden gebruikt. Gegevens of andere informatie kunnen beschikbaar zijn om aan te geven dat een nieuwe indeling in een strengere categorie wenselijk is. ▼M12 Noot 2 Op grond van de oorspronkelijke gegevens is het wellicht niet mogelijk onderscheid te maken tussen categorie 1B en 1C, aangezien de blootstellingsduur volgens Verordening (EG) nr. 440/2008 in de regel maximaal 4 uur was. In deze gevallen wordt categorie 1 toegekend. Wanneer de gegevens echter afkomstig zijn van tests met een sequentiële benadering, zoals in Verordening (EG) nr. 440/2008 is voorzien, moet een verdere onderverdeling in categorie 1B of categorie 1C als mogelijkheid worden overwogen. ▼C1 Noot 3 De blootstellingsroute kan aan de gevarenaanduiding worden toegevoegd, indien afdoende bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is. ▼M4 Noot 4: De gevarenaanduidingen H360 en H361 duiden op een algemeen risico voor de vruchtbaarheid en/of ontwikkeling: „Kan de vruchtbaarheid of het ongeboren kind schaden” en „Wordt ervan verdacht de vruchtbaarheid of het ongeboren kind te schaden”. In voorkomend geval kan de algemene gevarenaanduiding worden vervangen door een specifiekere gevarenaanduiding overeenkomstig punt 1.1.2.1.2 van bijlage VI, waarin wordt aangeven om welk gevaar het gaat. Wanneer de andere onderverdeling niet wordt genoemd, is dit ofwel omdat er bewijs is dat dat gevaar niet bestaat, ofwel omdat de gegevens geen uitsluitsel geven, ofwel dat er geen gegevens zijn. In dat geval zijn de verplichtingen van artikel 4, lid 3, van toepassing op die onderverdeling. ▼C1
▼B
Tabel 1.2
Omzetting van de waarschuwingszinnen van Richtlijn 67/548/EEG naar de aanvullende etiketteringsvoorschriften van deze verordening
Richtlijn 67/548/EEG | Deze verordening
R1 | EUH001
▼M4 —————
▼B
R14 | EUH014
R18 | EUH018
R19 | EUH019
R44 | EUH044
R29 | EUH029
R31 | EUH031
R32 | EUH032
R66 | EUH066
R39-41 | EUH070
▼M26
BIJLAGE VIII
```

### eu-clp-regulation-1272-2008 p-cb3ba1487dcce670beb8c29f (cited by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
GEHARMONISEERDE INFORMATIE IN VERBAND MET DE GEZONDHEID, MET HET OOG OP RESPONS IN NOODGEVALLEN EN PREVENTIEVE MAATREGELEN
DEEL A
ALGEMENE VOORSCHRIFTEN
1. TOEPASSING
1.1. De importeurs en downstreamgebruikers die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.2. De importeurs en downstreamgebruikers die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.3. De importeurs en downstreamgebruikers die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen.
1.4. De importeurs en downstreamgebruikers die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming zijn met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen.
1.5. Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de importeurs en downstreamgebruikers in afwijking van punt 1.4 voldoen aan deze bijlage vóór dat aldus gewijzigde mengsel in de handel wordt gebracht.
2. DOEL, DEFINITIES EN WERKINGSSFEER
2.1. Deze bijlage bevat de voorschriften waaraan de importeurs en downstreamgebruikers die mengsels in de handel brengen, hierna “indieners” genoemd, moeten voldoen met betrekking tot de indiening van informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren.
2.2. Deze bijlage is niet van toepassing op mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling, noch op mengsels voor onderzoek en ontwikkeling gericht op producten en procedés zoals gedefinieerd in artikel 3, lid 22, van Verordening (EG) nr. 1907/2006.
Deze bijlage is niet van toepassing op mengsels die slechts voor een of meer van de volgende gevaren zijn ingedeeld:
1. gassen onder druk;
2. ontplofbare stoffen (instabiele ontplofbare stoffen en subklassen 1.1 tot en met 1.6).
2.2 bis. In het geval van naar wens bereide verf kunnen de indieners, onverminderd artikel 25, lid 8, ervoor kiezen geen informatie in te dienen en geen unieke formule-identificatie overeenkomstig deze bijlage aan te maken.
2.3. In het geval van mengsels met een eindgebruik waarvoor geen meldingsplicht geldt of mengsels die uitsluitend voor industrieel gebruik in de handel zijn gebracht, kunnen de indieners overeenkomstig deel B, punt 3.1, tweede alinea, kiezen voor een beperkte indiening als alternatief voor de algemene indieningsvoorschriften, op voorwaarde dat snelle toegang tot gedetailleerde aanvullende productinformatie zoals vastgesteld in punt 1.3 van dat deel beschikbaar is.
2.4. Voor de toepassing van deze bijlage wordt verstaan onder:
1) “mengsel voor gebruik door consumenten”: een mengsel bedoeld om door consumenten te worden gebruikt, hetzij als zodanig, hetzij verwerkt in een ander mengsel dat bedoeld is om door consumenten te worden gebruikt en waarvoor de informatievereisten van artikel 45 gelden;
2) “mengsel voor beroepsmatig gebruik”: een mengsel bedoeld om door professionele gebruikers te worden gebruikt, maar niet op industrielocaties, hetzij als zodanig, hetzij verwerkt in een ander mengsel dat bedoeld is om door professionele gebruikers te worden gebruikt, maar niet op industrielocaties en waarvoor de informatievereisten van artikel 45 gelden;
```

### eu-clp-amending-regulation-2024-2865 p-42261f18ca80ae08fca0d007 (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
Voorstel
Het voorstel bevat de identiteit van de desbetreffende stof(fen) en de voorgestelde geharmoniseerde indeling en etikettering.
—
Motivering van de voorgestelde geharmoniseerde indeling en etikettering
Rekening houdend met de algemene beginselen in deel 1 van bijlage I bij deze verordening wordt een vergelijking van de beschikbare informatie met de criteria van de delen 2 tot en met 5 opgesteld en gedocumenteerd volgens het in deel B van het chemisch veiligheidsrapport in bijlage I bij Verordening (EG) nr. 1907/2006 vastgestelde formaat.
—
Motivering van de voorgestelde groepering van stoffen met het oog op een geharmoniseerde indeling en etikettering
Wanneer voor een groep stoffen een voorstel voor een geharmoniseerde indeling en etikettering wordt gedaan, bevat het dossier een wetenschappelijke onderbouwing.
—
Motivering in geval van stoffen met andere effecten op Gemeenschapsniveau.
In het geval van stoffen met andere effecten dan kankerverwekkendheid, mutageniteit, voortplantingstoxiciteit, hormoonontregelende werking voor de menselijke gezondheid of het milieu, persistent, bioaccumulerend en toxisch, zeer persistent en zeer bioaccumulerend, persistent, mobiel en toxisch, zeer persistent en zeer mobiel, en sensibilisatie van de luchtwegen wordt onderbouwd dat er een aantoonbare behoefte is aan optreden op het niveau van de Unie. Dit geldt niet voor een werkzame stof in de zin van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012.”.
BIJLAGE IV
Bijlage VIII bij Verordening (EG) nr. 1272/2008 wordt als volgt gewijzigd:
1)
deel A wordt als volgt gewijzigd:
a)
punt 1 wordt vervangen door:
“1. AANVRAAG
1.1.
De in artikel 45, lid 1 ter en lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
```

### eu-clp-amending-regulation-2024-2865 p-279884ece5e3436328e9c37d (cited by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
1.2.
De in artikel 45, lid 1 ter en lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.3.
De in artikel 45, lid 1 ter en lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen.
1.4.
De in artikel 45, lid 1 ter en lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming is met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen.
1.5.
Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de in artikel 45, leden 1 ter en 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs in afwijking van punt 1.4 voldoen aan deze bijlage vóór het desbetreffende mengsel in de handel wordt gebracht.”;
b)
punt 2.1 wordt vervangen door:
“2.1.
Deze bijlage bevat de voorschriften waaraan de in artikel 45, lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs (“indieners”) die mengsels in de handel brengen, moeten voldoen met betrekking tot de indiening van de vereiste informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren.”;
c)
aan punt 2.4, eerste alinea, wordt het volgende punt toegevoegd:
“6)
“samenstelling die overeenstemt met een in deel D gespecificeerde standaardformule”: een samenstelling die alle bestanddelen bevat die zijn vermeld in een van de in deel D van deze bijlage vermelde standaardformules, voor zover die bestanddelen in het mengsel aanwezig zijn in concentraties binnen de in die standaardformule vermelde bereiken.”;
2)
deel B wordt als volgt gewijzigd:
a)
het volgende punt wordt ingevoegd:
```

### eu-clp-amending-regulation-2024-2865 p-44aac83212310cbe76722f93 (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
“1.1 bis. Naam en productomschrijving van de standaardformule of naam van de brandstof
Voor mengsels met een samenstelling die overeenstemt met een in deel D vermelde standaardformule, moeten de naam en productomschrijving van de desbetreffende standaardformule zoals aangegeven in dat deel in de indiening worden opgenomen.
Voor de in tabel 3 vermelde brandstoffen wordt de naam van de brandstof vermeld zoals aangegeven in die tabel.”;
b)
in punt 3.1 wordt de derde alinea vervangen door:
“Bestanddelen die niet in een mengsel aanwezig zijn, worden niet aangemeld. Indien die bestanddelen echter zijn aangemeld als onderdeel van een groep van onderling uitwisselbare bestanddelen overeenkomstig punt 3.5, of indien hun concentratie is ingediend als een percentagebereik overeenkomstig punt 3.6 of punt 3.7, kunnen zij worden aangemeld als het zeker is dat zij op een bepaald tijdstip in het mengsel aanwezig zullen zijn. Bovendien moet voor mengsels met een samenstelling die voldoet aan een in deel D vermelde standaardformule waarvoor de samenstelling wordt aangemeld overeenkomstig punt 3.6, eerste streepje, kennisgeving worden gedaan van de in de desbetreffende standaardformule vermelde bestanddelen, zelfs als het bestanddeel mogelijk niet of niet permanent aanwezig in gevallen waarin het in deel D vermelde concentratiebereik 0 % omvat.”;
c)
de titel van punt 3.6 wordt vervangen door:
“3.6. Mengsels met een samenstelling die overeenstemt met een standaardformule”;
d)
in punt 3.7 wordt de eerste rij van tabel 3 vervangen door:
“Naam van de brandstof
Productomschrijving”;
e)
aan de eerste alinea van punt 4.1 wordt het volgende streepje toegevoegd:
“—
wanneer er andere wijzigingen zijn van een in de handel gebracht mengsel die relevant zijn voor de in artikel 45 bedoelde respons in noodgevallen”;
3)
deel C wordt als volgt gewijzigd:
a)
```

### eu-clp-application-dates-regulation-2025-2439 p-2e771df0230b297d19153f7a (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
Artikel 1
Wijziging van Verordening (EU) 2024/2865
```

### eu-clp-application-dates-regulation-2025-2439 p-aa2edba3454e27b076a45e53 (cited by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
Artikel 2 van Verordening (EU) 2024/2865 wordt als volgt gewijzigd:
a)
lid 2 wordt vervangen door:
“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”
;
b)
lid 3 wordt vervangen door:
“3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027.”
;
c)
het volgende lid wordt ingevoegd:
“3 bis. Artikel 1, punten 14, 15, punt c), 26 en 27, bijlage I, punten 2 en 3, en bijlage II, punt 2, zijn van toepassing met ingang van 1 januari 2028.”
;
d)
lid 4 wordt vervangen door:
“4. In afwijking van artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, artikel 31, lid 1, artikel 35, artikel 40, leden 1 en 2, en artikel 42, lid 1, derde alinea, van Verordening (EG) nr. 1272/2008, en bijlage I, punten 1.2.1, 1.5.1.2, en 1.5.2.4.1, bijlage II, deel 3, bij Verordening (EG) nr. 1272/2008, zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 30 juni 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 18 en 22, artikel 1, punt 23, punt a), van deze verordening, en bijlage I, punten 4, 8 en 10, en bijlage II, punt 1, bij deze verordening.”
;
e)
lid 5 wordt vervangen door:
“5. In afwijking van artikel 1, lid 1, artikel 18, lid 3, punt b), artikel 45, leden 1 en 3, van Verordening (EG) nr. 1272/2008 en bijlage VIII, deel A, punten 1 en 2.1 en punt 2.4, eerste alinea, deel B, punt 1, punt 3.1, derde alinea, punt 3.6, punt 3.7, tabel 3, eerste rij, punt 4.1, eerste alinea, deel C., punten 1.2 en 1.4, deel D, punten 1, 2 en 3, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 31 december 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 1 en 9, artikel 1, punten 24, b) en d), van deze verordening en bijlage IV bij deze verordening.”
```

### eu-clp-application-dates-regulation-2025-2439 p-ac9bd87bfff7f6e06f31ec77 (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
;
f)
het volgende lid wordt toegevoegd:
“6. In afwijking van artikel 30, artikel 31, lid 3, artikel 48 van Verordening (EG) nr. 1272/2008, en bijlage I, punt 1.2.1, en bijlage II, deel 5, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024 mogen stoffen en mengsels tot en met 31 december 2027 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punt 14, punt 15, c), en punt 26 van deze verordening en bijlage I, punten 2 en 3, en bijlage II, punt 2, bij deze verordening.”.
```

### eu-clp-amending-regulation-2024-2865 p-b7107f684a7a786ea4842a8e (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
24)
```

### eu-clp-amending-regulation-2024-2865 p-347b5334483bb7e669e87931 (cited by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
artikel 45 wordt als volgt gewijzigd:
a)
lid 1 wordt vervangen door:
“1. De lidstaten wijzen een of meer organen aan die verantwoordelijk zijn voor het ontvangen van de relevante geharmoniseerde informatie in verband met de gezondheid, met het oog op respons in noodgevallen en preventieve maatregelen overeenkomstig bijlage VIII.”
;
b)
de volgende leden worden ingevoegd:
“1 bis. De lidstaten kunnen het Agentschap aanwijzen als het verantwoordelijke orgaan voor het ontvangen van informatie over de in lid 1 bedoelde respons in noodgevallen en preventieve maatregelen.
1 ter. Importeurs en downstreamgebruikers die mengsels in de handel brengen die op grond van hun gezondheidseffecten of fysische effecten als gevaarlijk zijn ingedeeld, dienen bij het of de overeenkomstig lid 1 aangewezen orgaan of organen de in deel B van bijlage VIII bedoelde informatie in.
1 quater. Distributeurs die mengsels in de handel brengen die op grond van hun gezondheidseffecten of fysische effecten als gevaarlijk zijn ingedeeld, dienen bij het of de overeenkomstig lid 1 aangewezen orgaan of organen de in deel B van bijlage VIII bedoelde geharmoniseerde informatie in indien zij die mengsels vervolgens distribueren in andere lidstaten of wanneer zij de mengsels een andere merknaam geven of heretiketteren. Deze verplichting geldt niet indien de distributeurs kunnen aantonen dat het aangewezen orgaan of de aangewezen organen dezelfde informatie reeds van de importeurs en downstreamgebruikers hebben ontvangen.”
;
c)
in lid 2 wordt punt b) vervangen door:
“b)
op verzoek van de lidstaat, de Commissie of het Agentschap om door middel van statistische analyse te bepalen waar de risicobeheersmaatregelen vatbaar zijn voor verbetering.”
;
d)
lid 3 wordt vervangen door:
“3. De aangewezen organen beschikken over alle informatie die zij van de importeurs, downstreamgebruikers en distributeurs zoals bedoeld in lid 1 quater nodig hebben om de taken waarvoor zij overeenkomstig lid 1 verantwoordelijk zijn, uit te voeren.”
;
```

### eu-clp-amending-regulation-2024-2865 p-4f4c0976b07a75d27ab36f89 (context by lk-c8d19b0f-f8af-4532-b875-948d31bfc008)

```text
25)
in artikel 46 wordt het volgende lid ingevoegd:
“1 bis. Voor de toepassing van lid 1 geven de in artikel 43 van deze verordening bedoelde handhavingsautoriteiten follow-up aan klachten of meldingen in verband met niet-naleving van deze verordening en gaan zij na of de in artikel 3, punt 16, van Verordening (EU) 2019/1020 bedoelde corrigerende maatregelen zijn genomen.”
;
26)
```

### eu-clp-regulation-1272-2008 p-24414755f55fe4fb69110694 (cited by lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006)

```text
3.11.2.3.1. De indeling als hormoonontregelaar met gevolgen voor de menselijke gezondheid vindt plaats op basis van een bepaling van de totale bewijskracht met behulp van de mening van deskundigen (zie punt 1.1.1). Dit betekent dat alle beschikbare informatie die relevant is voor de vaststelling van hormoonontregeling met gevolgen voor de menselijke gezondheid, naast elkaar wordt gelegd, bijvoorbeeld:
a) in-vivostudies of andere studies (bv. in vitro, in silico) die schadelijke effecten, endocriene activiteit of een biologisch plausibel verband bij mens of dier voorspellen;
b) gegevens over analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast;
c) een mogelijk daarnaast op te nemen beoordeling van stoffen die chemisch verwant zijn aan de onderzochte stof (groepering, „read-across”), met name wanneer de hoeveelheid informatie over de stof beperkt is;
d) alle aanvullende relevante en aanvaardbare wetenschappelijke gegevens.
3.11.2.3.2. Bij de toepassing van de bepaling van de bewijskracht en de mening van deskundigen worden bij de in punt 3.11.2.3.1 bedoelde beoordeling van de wetenschappelijke gegevens met name alle volgende factoren in aanmerking genomen:
a) zowel positieve als negatieve resultaten;
b) de relevantie van de onderzoeksopzetten voor de beoordeling van de schadelijke effecten en van de endocriene activiteit;
c) de kwaliteit en de consistentie van de gegevens, rekening houdend met het patroon en de samenhang van de resultaten binnen en tussen onderzoeken met een soortgelijke opzet, alsook met betrekking tot verschillende soorten;
d) het onderzoek naar de blootstellingsroute, de toxicokinetiek en het metabolisme;
e) het concept van de limietdosis (limietconcentratie) en de internationale richtsnoeren inzake aanbevolen maximale doses (concentraties) en betreffende de beoordeling van verstorende effecten van excessieve toxiciteit.
3.11.2.3.3. Aan de hand van een bepaling van de bewijskracht wordt het verband tussen de endocriene activiteit en de schadelijke effecten vastgesteld op basis van de biologische plausibiliteit, die wordt bepaald in het licht van de beschikbare wetenschappelijke kennis. Het biologisch plausibele verband hoeft niet te worden aangetoond met stofspecifieke gegevens.
3.11.2.3.4. Met gebruikmaking van een bepaling van de bewijskracht wordt bij de beoordeling van de indeling van de stof als hormoonontregelaar met gevolgen voor de menselijke gezondheid overeenkomstig punt 3.11 rekening gehouden met gegevens die in aanmerking worden genomen voor de indeling van een stof als hormoonontregelaar met gevolgen voor het milieu zoals bedoeld in punt 4.2.
3.11.2.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 3.11.2.1 tot en met 3.11.2.3 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 3.11.2.1 tot en met 3.11.2.3 te worden ingedeeld.
3.11.3. Indelingscriteria voor mengsels
3.11.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.11.3.1.1. Een mengsel wordt als hormoonontregelaar met gevolgen voor de menselijke gezondheid ingedeeld als ten minste één bestanddeel als hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 of 2, is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.11.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of categorie 2 in het mengsel aanwezig is.
Tabel 3.11.2.
```

### eu-clp-regulation-1272-2008 p-78eabc3c9c249102542f8d2e (cited by lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006)

```text
Algemene concentratiegrenzen voor als hormoonontregelaar met gevolgen voor de menselijke gezondheid ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld als: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 | Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 | ≥ 0,1 %
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2 | | ≥ 1 % [Noot 1]
Noot: de concentratiegrenzen in deze tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
Noot 1: Als een hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.11.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.11.3.2.1. De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als hormoonontregelaar met gevolgen voor de menselijke gezondheid zijn ingedeeld. Per geval kan worden overwogen testgegevens over het mengsel als geheel voor de indeling te gebruiken wanneer die een hormoonontregeling met gevolgen voor de menselijke gezondheid aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijkt. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis (concentratie) en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van de testsystemen. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
3.11.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.11.3.3.1. Wanneer het mengsel zelf niet op hormoonontregeling met gevolgen voor de menselijke gezondheid is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 3.11.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden die gegevens gebruikt overeenkomstig de extrapolatiebeginselen in punt 1.1.3.
3.11.3.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 te worden ingedeeld.
3.11.4. Voorlichting over de gevaren
3.11.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (Hormoonontregeling met gevolgen voor de menselijke gezondheid) voldoen, worden de in tabel 3.11.3 vermelde etiketteringselementen gebruikt.
Tabel 3.11.3
Etiketteringselementen voor hormoonontregeling met gevolgen voor de menselijke gezondheid
Indeling | Categorie 1 | Categorie 2
Symbool/pictogram
```

### eu-clp-regulation-1272-2008 p-278f2f9bc1ffc1fc8aeb3b1c (context by lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006)

```text
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | EUH380: Kan hormoonontregeling bij de mens veroorzaken | EUH381: Wordt ervan verdacht hormoonontregeling bij de mens te veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P263 P280 | P201 P202 P263 P280
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P313 | P308 + P313
Veiligheidsaanbeveling i.v.m. opslag | P405 | P405
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
3.11.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 3.11.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 3.11.4.1.
3.11.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 3.11.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 3.11.4.1.
▼M2
4. DEEL 4: MILIEUGEVAREN
4.1. Gevaar voor het aquatisch milieu
4.1.1. Definities en algemene overwegingen
4.1.1.1. Definities
a) Onder „acute aquatische toxiciteit” wordt verstaan de intrinsieke eigenschap van een stof om bij korte aquatische blootstelling schade aan een waterorganisme te berokkenen.
b) Onder „ ►M12 (acuut) gevaar op korte termijn ◄ ” wordt met het oog op de indeling verstaan het gevaar van een stof of mengsel als gevolg van de acute toxiciteit daarvan voor een organisme bij korte aquatische blootstelling aan die stof of dat mengsel.
c) Onder de „beschikbaarheid” van een stof wordt verstaan de mate waarin de stof een oplosbare of afsplitsbare vorm krijgt. Voor metalen is dit de mate waarin het metaalion van de metaalverbinding (M°) zich van de rest van de verbinding (het molecuul) kan losmaken.
```

### eu-clp-regulation-1272-2008 p-ad000ee568c187e4a62d2744 (context by lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006)

```text
d) „schadelijk effect”: een verandering in de morfologie, fysiologie, groei, ontwikkeling, voortplanting of levensduur van een organisme, systeem, populatie of deelpopulatie die leidt tot een functiebeperking, een beperking van het vermogen om bijkomende belasting te compenseren of een grotere gevoeligheid voor andere factoren;
e) „biologisch plausibel verband”: de correlatie tussen een endocriene activiteit en een schadelijk effect, op basis van biologische processen, waarbij het bestaan van deze correlatie aannemelijk is op grond van de bestaande wetenschappelijke kennis.
3.11.1.2. Algemene overwegingen
▼C15
3.11.1.2.1. Stoffen en mengsels die voldoen aan de criteria voor hormoonontregelaars met gevolgen voor de menselijke gezondheid op basis van de in tabel 3.11.1 bedoelde gegevens worden beschouwd als bekende of veronderstelde hormoonontregelaars met gevolgen voor de menselijke gezondheid of als stoffen en mengsels die ervan verdacht worden hormoonontregeling met gevolgen voor de menselijke gezondheid te veroorzaken, tenzij er overtuigend bewijs is dat de schadelijke effecten niet relevant zijn voor de mens.
▼M32
3.11.1.2.2. Gegevens die in aanmerking moeten worden genomen voor de indeling van stoffen overeenkomstig andere delen van deze bijlage, kunnen ook worden gebruikt voor de indeling van stoffen als hormoonontregelaar met gevolgen voor de menselijke gezondheid indien aan de criteria in dit deel is voldaan.
3.11.2. Indelingscriteria voor stoffen
3.11.2.1. Gevarencategorieën
Stoffen worden in een van de twee categorieën voor hormoonontregeling met gevolgen voor de menselijke gezondheid ingedeeld.
Tabel 3.11.1
Gevarencategorieën voor hormoonontregelaars met gevolgen voor de menselijke gezondheid
Categorieën | Criteria
CATEGORIE 1 | Bekende of veronderstelde hormoonontregelaars met gevolgen voor de menselijke gezondheid De indeling in categorie 1 moet grotendeels gestaafd zijn met ten minste een van de volgende soorten gegevens: a) gegevens met betrekking tot mensen; b) gegevens met betrekking tot dieren; c) niet op dieren betrekking hebbende gegevens met een voorspellend vermogen dat gelijkwaardig is aan dat van de in punt a) of b) bedoelde gegevens. Uit deze gegevens moet blijken dat de stof aan alle volgende criteria voldoet: a) endocriene activiteit; b) een schadelijk effect op een intact organisme of zijn nakomelingen of toekomstige generaties; c) een biologisch plausibel verband tussen de endocriene activiteit en het schadelijke effect. Wanneer er echter informatie is die ernstige twijfel doet rijzen omtrent de relevantie van de schadelijke effecten voor de mens, kan indeling in categorie 2 passender zijn.
CATEGORIE 2 | ►C15 Stoffen die ervan verdacht worden hormoonontregeling met gevolgen voor de menselijke gezondheid te veroorzaken ◄ Een stof wordt in categorie 2 ingedeeld indien aan alle volgende criteria wordt voldaan: a) er zijn aanwijzingen voor: i. een endocriene activiteit, en ii. een schadelijk effect op een intact organisme of zijn nakomelingen of toekomstige generaties; b) de in punt a) bedoelde aanwijzingen zijn onvoldoende overtuigend om de stof in categorie 1 in te delen; c) er zijn aanwijzingen voor een biologisch plausibel verband tussen de endocriene activiteit en het schadelijke effect.
Wanneer er overtuigend bewijs is dat de schadelijke effecten niet relevant zijn voor de mens, wordt de stof niet als hormoonontregelaar met gevolgen voor de menselijke gezondheid beschouwd.
3.11.2.2. Indelingsgrondslag
3.11.2.2.1. De indeling vindt plaats aan de hand van de hierboven vermelde criteria en een bepaling van de bewijskracht van elk van de criteria (zie punt 3.11.2.3) en van de bewijskracht van de totale hoeveelheid informatie (zie punt 1.1.1). De indeling als hormoonontregelaar met gevolgen voor de menselijke gezondheid is bedoeld om te worden gebruikt voor stoffen die een met hormonen samenhangend schadelijk effect bij de mens veroorzaken of kunnen veroorzaken.
3.11.2.2.2. Schadelijke effecten die uitsluitend niet-specifieke gevolgen zijn van andere toxische effecten komen niet in aanmerking voor de identificatie van een stof als hormoonontregelaar met gevolgen voor de menselijke gezondheid.
3.11.2.3. Bewijskracht en de mening van deskundigen
```


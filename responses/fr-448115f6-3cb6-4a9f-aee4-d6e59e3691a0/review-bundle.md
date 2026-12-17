# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 10.8,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000110

- inputSha256: `90e7ef72b5cd37e3109767d7c7fe60c3b094288bf7614f644d1992cc3b58503a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-366465094661da4f7f0ee603 (context), flemish-vlarebo-2007/p-7e9f1b78f2384d2661ac935a (cited), flemish-vlarebo-2007/p-375d342eac61bc2b67b183df (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000110","kind":"threshold","title":"VLAREBO archived 16.1 gas production or conversion","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-7e9f1b78f2384d2661ac935a","versionId":"1540440","versionStart":"2016-02-01","quote":"16.1. De productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:\nb) Overige (dan gasrafinaderijen), met een productiecapaciteit van:\n3° meer dan 100 Nm³/h B, I"}],"actor":{"text":"Gas production or conversion excluding coke oven gas and gas refineries as specified","evidenceIds":["e1"]},"action":{"text":"Archived category B, I for the specified production capacity.","evidenceIds":["e1"]},"quantities":[{"text":"More than 100 Nm³/h.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000111

- inputSha256: `4dfa343304272900d9886b050d4e6df763bd75971d00ea440218889827c34362`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a693cadb98dce66e578bebec (context), flemish-vlarebo-2007/p-b980c61055345a82d1d2f1a3 (cited), flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000111","kind":"threshold","title":"VLAREBO archived 20.3.2 industrial asbestos use","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b980c61055345a82d1d2f1a3","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)\na) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:\n1° tot en met 200 kW A\n2° meer dan 200 kW B"}],"actor":{"text":"Industrial activities using asbestos under the specified rubric","evidenceIds":["e1"]},"action":{"text":"Archived category A or B depending on installed power.","evidenceIds":["e1"]},"quantities":[{"text":"Up to and including 200 kW: A; more than 200 kW: B.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000112

- inputSha256: `0acff7d9390d3123ec3f5246c2530f3d5a7c4fcdad47134748d182f15a046d31`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a693cadb98dce66e578bebec (context), flemish-vlarebo-2007/p-b980c61055345a82d1d2f1a3 (cited), flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000112","kind":"reference","title":"VLAREBO archived 20.3.2 asbestos products manufacture","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b980c61055345a82d1d2f1a3","versionId":"1540441","versionStart":"2016-02-01","quote":"b) Fabricage van asbestcement niet begrepen in sub d) hierna B\nc) Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna B\nd) De winning van asbest of de fabricage van asbestproducten B"}],"actor":{"text":"Manufacture of asbestos cement, paper or cardboard under the stated subrubrics, or asbestos extraction or product manufacture","evidenceIds":["e1"]},"action":{"text":"Archived category B for the listed activities; this is not permission to conduct asbestos activities.","evidenceIds":["e1"]},"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes."]}
```

## lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa

- inputSha256: `1be69369103abb1e4ec02e6c0910fcad412577d04627c0f778ab1a0c92885527`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-398fdce5bacd1ea7fa1c0560 (context), flemish-vlarebo-2007/p-2249a762209b3a705ad642a6 (cited), flemish-vlarebo-2007/p-c49f36e814072935a3a1a723 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa","kind":"reference","title":"VLAREBO: historical expert recognition transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"Artikel 45, eerste lid, is alleen van toepassing op bodemsaneringsdeskundigen die krachtens dit besluit werden erkend."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"Bodemsaneringsdeskundigen die krachtens het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering werden erkend, moeten binnen het jaar na de inwerkingtreding van dit besluit voldoen aan de volgende erkenningsvoorwaarden :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"1° voor een bodemsaneringsdeskundige van type 1 :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"a) natuurlijk persoon : de voorwaarden, vermeld in artikel 30, § 1, 1° tot en met 3°, en 5°;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"b) rechtspersoon : de voorwaarden, vermeld in artikel 30, § 2, 3° tot en met 5° en 7°;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-2249a762209b3a705ad642a6","versionId":"1106283","versionStart":"2008-06-01","quote":"2° voor een bodemsaneringsdeskundige van type 2 : de voorwaarden, vermeld in artikel 31, § 1, 3°, 5° tot en met 9°."}],"actor":{"text":"Soil remediation experts recognised under the 5 March 1996 decree","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Meet the specified recognition conditions within one year of VLAREBO commencement; article 45 first paragraph applies only to experts recognised under this decree.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Unreviewed research from archived Codex version 1106283. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Historical transition, not a current blanket expert certification requirement."]}
```

## lk-889cc951-4068-4c77-9e38-0c8090998d9d

- inputSha256: `bd33e03d3eeceb96340c6d77748ce83c4ce5df763bfeced002ad67eac9ecd5b6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2427ff72d41cb373a2815a98 (context), flemish-vlarebo-2007/p-49187057208961b4566085e9 (cited), flemish-vlarebo-2007/p-8d5f231af0e1173990f091ea (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-889cc951-4068-4c77-9e38-0c8090998d9d","kind":"reference","title":"VLAREBO Annex I: historical rubric 20.3.8. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"20.3.8."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."}],"actor":{"text":"Installation described by historical rubric 20.3.8. (Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-366465094661da4f7f0ee603 (context by lk-7016b71a-2f4a-42a2-af92-000000000110)

```text
7.14. De productie van roet waarbij organische stoffen zoals olie, teer en kraak- en destillatieresiduen worden verkoold, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7e9f1b78f2384d2661ac935a (cited by lk-7016b71a-2f4a-42a2-af92-000000000110)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 16. GASSEN
16.1. De productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
b) Overige (dan gasrafinaderijen), met een productiecapaciteit van:
3° meer dan 100 Nm³/h B, I
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-375d342eac61bc2b67b183df (context by lk-7016b71a-2f4a-42a2-af92-000000000110)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 20. INDUSTRIËLE INRICHTINGEN DIE BEHOREN TOT BIJZONDERE CATEGORIEËN
20.1. Energie-industrie (zie ook rubriek 6)
20.1.1. De productie van cokes B, I
20.1.2. Het raffineren van ruwe aardolie
(Zie ook rubriek 1.1.) B
20.1.3. Het vergassen of vloeibaar maken van:
a) steenkool B, I
b) andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer B, I
20.1.4. Installaties voor het produceren van vaste brandstoffen:
20.1.4.1 industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1° 1.000 ton tot en met 10.000 ton A
2° meer dan 10.000 ton B
20.1.4.2 steenkoolwalserijen met een capaciteit van 1 ton per uur of meer; B
20.1.4.3 installaties voor de fabricage van steenkoolproducten en vaste rookvrije brandstof. B
20.2. Productie en omzetting van metalen
```

### flemish-vlarebo-2007 p-a693cadb98dce66e578bebec (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
20.2.2. De productie van ruw ijzer of staal (primaire of secundaire smelting) met inbegrip van continugieten met een capaciteit van:
1° 500 kg tot 2,5 ton per uur O
2° meer dan 2,5 ton per uur A
20.2.3. Het smelten van ferrometalen met een productiecapaciteit per dag van:
1° 1 ton tot en met 5 ton O
2° meer dan 5 ton tot en met 20 ton O
3° meer dan 20 ton A
20.2.4. Het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
a) voor lood en cadmium:
1° 20 kg tot en met 1 ton A, I
2° meer dan 1 ton tot en met 4 ton B, I
3° meer dan 4 ton B, I
b) voor andere metalen:
2° meer dan 0,5 ton tot en met 20 ton A
3° meer dan 20 ton A
20.2.5. De productie van ruwe non-ferrometalen uit erts, concentraat of secundaire grondstoffen met metallurgische, chemische of elektrolytische procedés B, I
20.2.6. Installaties voor de productie van ruwijzer of staal (primaire of secundaire smelting), met inbegrip van continugieten, met een productiecapaciteit van 100.000 ton per jaar of meer. B, I
20.2.7. Installaties voor het smelten (met inbegrip van het legeren), het (vorm)gieten, walsen (koud- en warmwalsen), het trekken van non-ferrometalen, met uitzondering van edele metalen - inclusief terugwinningsproducten (affineren, vormgieten, enz.) - met een productiecapaciteit van 50.000 ton per jaar of meer. B, I
20.2.8. Productie van aluminium
1° productie van primair aluminium B, I
```

### flemish-vlarebo-2007 p-b980c61055345a82d1d2f1a3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
2° productie van secundair aluminium waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B, I
20.2.9. Productie of bewerking van ferrometalen, inclusief ferrolegeringen, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt. De bewerking bevat onder meer walserijen, herverhitters, gloeiovens, smederijen, gieterijen, coating en beitsen. B, I
20.2.10. Productie of bewerking van non-ferrometalen, met inbegrip van de productie van legeringen, raffinage, gieterijen enzovoort, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen (met inbegrip van brandstoffen die als reductoren worden ingezet) van meer dan 20 MW worden gebruikt B, I
20.3. Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1. Installaties voor de productie van cement:
1° Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b) 1) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
c) 1) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer O
20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1° tot en met 200 kW A
2° meer dan 200 kW B
b) Fabricage van asbestcement niet begrepen in sub d) hierna B
c) Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna B
d) De winning van asbest of de fabricage van asbestproducten B
e) Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1° voor producten van asbestcement, met een jaarproductie van:
```

### flemish-vlarebo-2007 p-53228315dbd0623d232b9063 (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
a) minder dan 10.000 ton eindproducten O
b) 10.000 ton eindproducten en meer A
2° voor remvoeringen, met een jaarproductie van:
a) minder dan 25 ton eindproducten O
b) 25 ton eindproducten en meer A
3° alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a) minder dan 100 ton per jaar O
b) 100 ton per jaar en meer A
20.3.4. De fabricage van glas:
1° de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a) 4 ton tot en met 20 ton O
b) meer dan 20 ton A
2° installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer. A
20.3.5. Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a) een totaal geïnstalleerde drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
3° a) meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
```

### flemish-vlarebo-2007 p-398fdce5bacd1ea7fa1c0560 (context by lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa)

```text
Het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering, gewijzigd bij de besluiten van de Vlaamse Regering van 19 december 1998, 9 februari 1999, 12 oktober 2001, 7 december 2001, 14 juni 2002, 28 november 2003, 5 december 2003, 9 januari 2004, 23 april 2004, 22 september 2006, 15 december 2006 en 7 september 2007, wordt opgeheven.
```

### flemish-vlarebo-2007 p-2249a762209b3a705ad642a6 (cited by lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa)

```text
Artikel 45, eerste lid, is alleen van toepassing op bodemsaneringsdeskundigen die krachtens dit besluit werden erkend.
Bodemsaneringsdeskundigen die krachtens het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering werden erkend, moeten binnen het jaar na de inwerkingtreding van dit besluit voldoen aan de volgende erkenningsvoorwaarden :
1° voor een bodemsaneringsdeskundige van type 1 :
a) natuurlijk persoon : de voorwaarden, vermeld in artikel 30, § 1, 1° tot en met 3°, en 5°;
b) rechtspersoon : de voorwaarden, vermeld in artikel 30, § 2, 3° tot en met 5° en 7°;
2° voor een bodemsaneringsdeskundige van type 2 : de voorwaarden, vermeld in artikel 31, § 1, 3°, 5° tot en met 9°.
```

### flemish-vlarebo-2007 p-c49f36e814072935a3a1a723 (context by lk-7b4c5163-d06d-4c69-b6d0-b538b2639faa)

```text
De formaliteit, vermeld in artikel 19, § 3, van het Bodemdecreet, hoeft niet te worden vervuld voor de gronden die krachtens artikel 30, § 2, van het decreet van 22 februari 1995 betreffende de bodemsanering door de Vlaamse Regering of bij delegatie door de minister werden aangewezen als gronden met historische bodemverontreiniging waar bodemsanering moet plaatsvinden en waarop bij de inwerkingtreding van het Bodemdecreet bodemsanering of nazorg in uitvoering was voor die historische bodemverontreiniging.
```

### flemish-vlarebo-2007 p-2427ff72d41cb373a2815a98 (context by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
2°
installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer.
A
20.3.5.
Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a)
een totaal geïnstalleerde drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt
A
b)
meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
A
3°
a)
meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt
A
b)
meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
```

### flemish-vlarebo-2007 p-49187057208961b4566085e9 (cited by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
A
b)
een productiecapaciteit in gewicht van meer dan 75 ton per dag
A
c)
een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3
A
20.3.8.
Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt
A
20.4.
Chemische industrie (zie ook rubriek 7)
20.4.1.
Chemische inrichtingen voor de productie van alkenen, alkeenderivaten, monomeren en polymeren, niet begrepen in rubriek 7.3):
1°
met een productiecapaciteit van minder dan 10 ton per jaar
A,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
```

### flemish-vlarebo-2007 p-8d5f231af0e1173990f091ea (context by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
20.4.2.
Chemische inrichtingen voor de fabricage van organische tussenproducten, niet begrepen in rubriek 7:
1°
met een productiecapaciteit van minder dan 10 ton per jaar
B,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
20.4.3.
Inrichtingen voor de fabricage van anorganische chemische basisproducten, niet begrepen in rubriek 7:
1°
met een productiecapaciteit van minder dan 10 ton per jaar
B,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
20.5.
Diverse industrieën: Inrichtingen voor de chemische fabricage van papierpap met een productiecapaciteit van:
1°
1.000 ton tot en met 25.000 ton per jaar
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```


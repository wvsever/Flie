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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 5903ab46e39c3525a36e51c2aeb2434a19d3eefb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 5903ab46e39c3525a36e51c2aeb2434a19d3eefb"
 }
]
```

## lk-37c3a925-a4ce-4d85-8fd5-b868b4d60f42

- inputSha256: `63aa60e6910391521b0464bdc9b0e2c9cd30f5eb851ccaf02b64d398622211c9`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e5706d0bfe348e5a5244b827 (context), eu-reach-regulation-1907-2006/p-c733dd35db34ed2709381612 (cited), eu-reach-regulation-1907-2006/p-8144c1f9b20fe2bbb09dc41a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37c3a925-a4ce-4d85-8fd5-b868b4d60f42","kind":"obligation","title":"REACH Annex VI 3.7 — discouraged uses and reasons","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c733dd35db34ed2709381612","quote":"Indien van toepassing, een vermelding van het gebruik dat door de registrant wordt ontraden en de redenen waarom dit gebeurt (d.w.z. niet wettelijk verplichte aanbevelingen van de leverancier). Dit behoeft geen volledige lijst te zijn."}],"actor":{"text":"Registrant preparing manufacture and use information.","evidenceIds":["e1"]},"action":{"text":"State uses advised against and reasons where applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Uses advised against by registrant.","evidenceIds":["e1"]}],"limitations":["Distinguish supplier recommendations from legally prohibited uses; the list need not be exhaustive.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-3e0725ae-c076-4f4f-9f22-2e5e132e8ad9

- inputSha256: `afdbbe0423aec5bf554914ca20087175b1173a5ee4bee072486792b2911341d9`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-1f9ca6135d6a47338bcd7307 (context), eu-reach-regulation-1907-2006/p-700382226daea5470fd766e2 (cited), eu-reach-regulation-1907-2006/p-b43973f68b89029af8c49f7b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3e0725ae-c076-4f4f-9f22-2e5e132e8ad9","kind":"exception","title":"REACH Annex IX 8.4.5 — germ-cell genotoxicity study adaptation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-700382226daea5470fd766e2","quote":"Het onderzoek hoeft niet te worden uitgevoerd als er duidelijk bewijs is dat noch de stof, noch de metabolieten ervan de geslachtscellen bereiken."}],"actor":{"text":"Registrant assessing Annex IX 8.4.5 germ-cell genotoxicity study requirements.","evidenceIds":["e1"]},"action":{"text":"May omit the study where clear evidence demonstrates neither the substance nor its metabolites reach germ cells.","evidenceIds":["e1"]},"conditions":[{"text":"Annex IX 8.4.5 applies; clear evidence of absence of germ-cell exposure to substance and metabolites.","evidenceIds":["e1"]}],"limitations":["Do not infer absence of exposure from missing data; the evidence requires specialist assessment.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-7e2a35bb-15ad-4765-b1fc-7e623d2b7982

- inputSha256: `846a188fb19edb69f78278b0c76105e71615981aef15202d9ab6acc2f7952363`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f70ae24a028600ad653da807 (context), eu-reach-regulation-1907-2006/p-3ec749a88913f5e916cc4931 (cited), eu-reach-regulation-1907-2006/p-22effee79d7a8e7c373f698f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7e2a35bb-15ad-4765-b1fc-7e623d2b7982","kind":"reference","title":"REACH Annex II safety data sheet requirements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ec749a88913f5e916cc4931","quote":"VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN"}],"actor":{"text":"Actor locating safety data sheet requirements","evidenceIds":["e1"]},"action":{"text":"Locate the requirements for compiling safety data sheets in the annex identified by this heading; the heading alone does not establish a substantive duty.","evidenceIds":["e1"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-841b613f-1821-4320-8aba-2a6f4f0e2a36

- inputSha256: `a891363dde9b7d67127a559660f7824527d85374d0adbbb51ebb9ebb4b944ce0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-dede98c3056100e460ae1afa (context), eu-reach-regulation-1907-2006/p-939719c836acafbb0f91108a (cited), eu-reach-regulation-1907-2006/p-1f9ca6135d6a47338bcd7307 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-841b613f-1821-4320-8aba-2a6f4f0e2a36","kind":"obligation","title":"REACH Annex IX — justify proposed standard-information adaptations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-939719c836acafbb0f91108a","quote":"Indien wordt voldaan aan de voorwaarden waaronder krachtens kolom 2 van deze bijlage aanpassing mag worden voorgesteld, dient de registrant in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden dat dit het geval is en welke de redenen voor elk voorstel tot aanpassing zijn."}],"actor":{"text":"Registrant proposing an Annex IX column 2 adaptation.","evidenceIds":["e1"]},"action":{"text":"Clearly record satisfaction of the applicable conditions and reasons for each proposed adaptation in the relevant dossier sections.","evidenceIds":["e1"]},"conditions":[{"text":"Annex IX column 2 adaptation proposed.","evidenceIds":["e1"]}],"limitations":["Distinguish a proposed adaptation from an accepted adaptation. Verify all endpoint-specific conditions.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-930a5d87-4987-4e31-b467-3be4352cde96

- inputSha256: `ecdcb9c035da5742ca26639a547b47c7d41503f9efc7cf027329eaa900eee8ca`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3fedf88ea9421417e85d8bb9 (context), eu-reach-regulation-1907-2006/p-296eff7ee8ef4f3eb03a5fcb (cited), eu-reach-regulation-1907-2006/p-4794b072f761890c8e3fc02b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-930a5d87-4987-4e31-b467-3be4352cde96","kind":"obligation","title":"REACH Annex II 11.1.9 — disclosure of missing or substitute toxicological data","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-296eff7ee8ef4f3eb03a5fcb","quote":"Wanneer er geen gegevens over de specifieke stof of het specifieke mengsel beschikbaar zijn, mogen in voorkomend geval gegevens over soortgelijke stoffen of mengsels worden gebruikt, op voorwaarde dat de relevante soortgelijke stof of het relevante soortgelijke mengsel is vermeld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-296eff7ee8ef4f3eb03a5fcb","quote":"Wanneer specifieke gegevens niet worden gebruikt, of wanneer er geen gegevens beschikbaar zijn, moet dat duidelijk worden vermeld."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1","e2"]},"action":{"text":"Identify any similar substance or mixture used as a substitute data source, and clearly disclose when specific data are not used or unavailable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Relevant specific data unavailable or not used.","evidenceIds":["e1","e2"]}],"limitations":["The adequacy of the similar-substance or mixture data requires scientific assessment.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-a449d7dc-fb25-43f0-a74f-803a38326563

- inputSha256: `a40af485483d8312ca5bc21fc4a5718535485cf425b5651c8be345e94335cddd`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f39ceeea96378d640f295354 (context), eu-reach-regulation-1907-2006/p-3fedf88ea9421417e85d8bb9 (cited), eu-reach-regulation-1907-2006/p-296eff7ee8ef4f3eb03a5fcb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a449d7dc-fb25-43f0-a74f-803a38326563","kind":"obligation","title":"REACH Annex II 11.1.5 — exposure routes and effects","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3fedf88ea9421417e85d8bb9","quote":"Verstrek informatie over waarschijnlijke blootstellingsrouten en de effecten van de stof of het mengsel via elke mogelijke blootstellingsroute: inslikken, inademen of contact met de huid of de ogen. Indien de gezondheidseffecten niet bekend zijn, moet dat worden vermeld."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1"]},"action":{"text":"Describe likely exposure routes and effects for ingestion, inhalation, skin and eye contact; explicitly state unknown health effects.","evidenceIds":["e1"]},"limitations":["Product-specific information is necessary. A declaration of unknown effects is not proof of safety.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-b734973a-447d-4c54-8dcb-d521d528db89

- inputSha256: `7a2609989b67ca71ac103b17392bd656d655dc7af5e70d4fd2178b9701312946`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-dede98c3056100e460ae1afa (context), eu-reach-regulation-1907-2006/p-939719c836acafbb0f91108a (cited), eu-reach-regulation-1907-2006/p-1f9ca6135d6a47338bcd7307 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b734973a-447d-4c54-8dcb-d521d528db89","kind":"obligation","title":"REACH Annex IX — evaluate existing information before new testing","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-939719c836acafbb0f91108a","quote":"Voordat er nieuwe testen worden uitgevoerd om de in deze bijlage vermelde eigenschappen te bepalen, moeten alle beschikbare in-vitro gegevens, in-vivo gegevens, historische gegevens betreffende de mens, gegevens van geldige (Q)SAR's en gegevens van structureel verwante stoffen („read-across”-aanpak) worden beoordeeld."}],"actor":{"text":"Registrant planning new tests for Annex IX properties.","evidenceIds":["e1"]},"action":{"text":"Evaluate all available specified existing information before new testing.","evidenceIds":["e1"]},"conditions":[{"text":"New testing for Annex IX properties contemplated.","evidenceIds":["e1"]}],"limitations":["Check test-proposal approval obligations and Article 25; this is not a blanket exemption from testing.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c32aff15-706e-4435-97e2-85a03424a8bb

- inputSha256: `d9fee444649a6a4f22e8cb08f6e89031a94fb7270d1253bd82b63fc060307e92`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ed4bf9216d9c5365b9f37521 (context), eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (cited), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c32aff15-706e-4435-97e2-85a03424a8bb","kind":"obligation","title":"REACH Annex II 0.2.3 — competent safety data sheet author","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Het veiligheidsinformatieblad moet worden opgesteld door een bevoegde persoon, die rekening houdt met de specifieke behoeften en kennis van het gebruikerspubliek, voor zover die bekend zijn."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Leveranciers van stoffen en mengsels moeten ervoor zorgen dat die bevoegde personen de juiste opleiding, en ook bijscholing, krijgen."}],"actor":{"text":"Supplier and competent person compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Ensure the sheet is compiled by a competent person taking account of known audience needs and knowledge, and ensure appropriate initial and continuing training.","evidenceIds":["e1","e2"]},"limitations":["No specific qualification or training duration is prescribed by this passage.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-f2aa3dc0-50f4-4a14-9ee5-332f1162bb48

- inputSha256: `c015a8bd959947986fc7061fcdf8d63d61d3685f50d702aa13147ee1c5e71347`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-09a73b5aed3876a33ebf00b5 (context), eu-reach-regulation-1907-2006/p-dede98c3056100e460ae1afa (cited), eu-reach-regulation-1907-2006/p-939719c836acafbb0f91108a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2aa3dc0-50f4-4a14-9ee5-332f1162bb48","kind":"obligation","title":"REACH Annex IX — proposal and timetable for information requirements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dede98c3056100e460ae1afa","quote":"De registrant moet, overeenkomstig artikel 12, lid 1, onder d), een voorstel en een tijdschema indienen om te voldoen aan de informatievereisten van deze bijlage."}],"actor":{"text":"Registrant subject to Annex IX under Article 12(1)(d).","evidenceIds":["e1"]},"action":{"text":"Submit a proposal and timetable to satisfy Annex IX information requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Annex IX applies under Article 12(1)(d).","evidenceIds":["e1"]}],"limitations":["Verify tonnage and applicability, Article 40 evaluation and any permitted adaptations; this is not authority to begin vertebrate tests without required approval.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-f49d3d8e-6cc7-46c1-8d86-b1d098b8d321

- inputSha256: `d355cd463f4b4e15871c8d404ed1a45810718b0b47aad3eee09fb80bacdb8332`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-296eff7ee8ef4f3eb03a5fcb (context), eu-reach-regulation-1907-2006/p-4794b072f761890c8e3fc02b (cited), eu-reach-regulation-1907-2006/p-a4ae69ab529365ecac9676c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f49d3d8e-6cc7-46c1-8d86-b1d098b8d321","kind":"obligation","title":"REACH Annex II section 12 — experimental ecological data priority","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4794b072f761890c8e3fc02b","quote":"Wanneer betrouwbare en relevante experimentele gegevens beschikbaar zijn, moeten die worden vermeld en gaan zij voor op informatie uit modellen."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1"]},"action":{"text":"State reliable relevant experimental ecological data when available, giving them precedence over model information.","evidenceIds":["e1"]},"conditions":[{"text":"Reliable and relevant experimental data available.","evidenceIds":["e1"]}],"limitations":["This priority is stated for SDS ecological information; do not generalise it to every evidentiary context.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-e5706d0bfe348e5a5244b827 (context by lk-37c3a925-a4ce-4d85-8fd5-b868b4d60f42)

```text
2.3.6. Alle benodigde kwantitatieve analytische gegevens die specifiek zijn voor de identificatie van de stof, zoals chromatografische en titrimetrische gegevens, gegevens van de elementaire analyse of diffractiegegevens
2.3.7. Beschrijving van de analysemethoden of passende bibliografische referenties die nodig zijn om de stof te kunnen identificeren (met inbegrip van de identificatie en kwantificering van de bestanddelen en, indien van toepassing, de verontreinigingen en additieven ervan). De beschrijving bestaat uit de gevolgde experimentele protocollen en de relevante interpretatie van de in de punten 2.3.1 tot en met 2.3.6 gerapporteerde resultaten. Deze informatie moet voldoende zijn om de methoden te kunnen reproduceren.
▼M51
2.4. Karakterisering van nanovormen van een stof: Voor elk van de karakteriseringsparameters kan de verstrekte informatie van toepassing zijn op ofwel een afzonderlijke nanovorm, ofwel een verzameling van vergelijkbare nanovormen, mits de randen van de verzameling duidelijk worden gespecificeerd.
De in de punten 2.4.2 tot en met 2.4.5 bedoelde informatie wordt duidelijk toegewezen aan de verschillende, in punt 2.4.1 geïdentificeerde nanovormen of verzamelingen van vergelijkbare nanovormen.
2.4.1. Namen of andere aanduidingen van de nanovormen of verzamelingen van vergelijkbare nanovormen van de stof
2.4.2. Deeltjesgrootteverdeling naar aantal met vermelding van het aandeel samenstellende deeltjes binnen het bereik van 1 tot 100 nm in het totale aantal deeltjes
2.4.3. Beschrijving van functionalisering of behandeling van oppervlakken, en identificatie van elk agens, met inbegrip van de IUPAC-benaming en het CAS- of EG-nummer
2.4.4. Vorm, dimensieverhouding en overige morfologische karakterisering: kristalliniteit, informatie over de samengestelde structuur, zoals bv. omhullende structuren of holle structuren, indien van toepassing
2.4.5. Oppervlakte (specifieke oppervlakte naar volume, specifieke oppervlakte naar massa, of beide)
▼M70
2.4.6. Beschrijving van de analysemethoden of relevante literatuurverwijzingen voor de in dit punt (2.4) bedoelde informatie-elementen. De beschrijving bestaat uit de gevolgde experimentele protocollen en de relevante interpretatie van de in de punten 2.4.2 tot en met 2.4.5 gerapporteerde resultaten. Deze informatie moet voldoende zijn om de methoden te kunnen reproduceren.
▼M70
2.5. Alle andere beschikbare informatie die voor de identificatie van de stof relevant is
▼C1
3. INFORMATIE OVER HET VERVAARDIGEN EN HET GEBRUIK VAN DE STOF(FEN)
▼M51
Indien de te registreren de stof in een of meer nanovormen wordt vervaardigd of ingevoerd, moet de informatie over de vervaardiging en het gebruik in de punten 3.1 tot en met 3.7 afzonderlijke informatie omvatten over de verschillende nanovormen of verzamelingen van vergelijkbare nanovormen, zoals gekarakteriseerd in punt 2.4.
▼C1
3.1. Totale hoeveelheid vervaardigde stof, hoeveelheden die gebruikt zijn voor het vervaardigen van een voorwerp dat geregistreerd moet worden en/of totale ingevoerde hoeveelheid in ton per registrant per jaar in:
```

### eu-reach-regulation-1907-2006 p-c733dd35db34ed2709381612 (cited by lk-37c3a925-a4ce-4d85-8fd5-b868b4d60f42)

```text
Het kalenderjaar van de registratie (geschatte hoeveelheid)
3.2. Voor fabrikanten of producenten van voorwerpen: beknopte beschrijving van het bij het vervaardigen of het produceren van voorwerpen gebruikte technologische procedé
Gedetailleerde gegevens over het procedé zijn, met name wanneer deze commercieel gevoelig van aard zijn, niet verplicht.
3.3. Een aanduiding van de hoeveelheid die wordt gebruikt voor eigen gebruik
3.4. Vorm (stof, ►M3 mengsel ◄ of voorwerp) en/of fysische toestand waarin de stof aan downstreamgebruikers ter beschikking wordt gesteld. Concentratie of spreiding van de concentratie van de stof in ►M3 mengsels ◄ die aan downstreamgebruikers ter beschikking worden gesteld en hoeveelheden van de stof in voorwerpen die aan downstreamgebruikers ter beschikking worden gesteld.
▼M70
3.5. Algemene beschrijving van het geïdentificeerde gebruik
▼C1
3.6. Hoeveelheid en samenstelling van het afval dat bij de het vervaardigen van de stof, het gebruik in voorwerpen en het geïdentificeerde gebruik ontstaat
3.7. Ontraden gebruik ►M7 (zie rubriek 1 van het veiligheidsinformatieblad) ◄
Indien van toepassing, een vermelding van het gebruik dat door de registrant wordt ontraden en de redenen waarom dit gebeurt (d.w.z. niet wettelijk verplichte aanbevelingen van de leverancier). Dit behoeft geen volledige lijst te zijn.
4. INDELING EN ETIKETTERING
▼M3
4.1 De gevarenindeling van de stof(fen) als gevolg van de toepassing van de titels I en II van Verordening (EG) nr. 1272/2008 voor alle gevarenklassen en gevarencategorieën van die verordening.
Voorts moeten voor elke vermelding de redenen worden vermeld waarom geen indeling voor een gevarenklasse of onderverdeling daarvan wordt gegeven (bijvoorbeeld als gegevens ontbreken, niet overtuigend zijn, of wel overtuigend zijn maar onvoldoende zijn om een indeling op te baseren).
4.2 De gevarenetiketten van de stof(fen) als gevolg van de toepassing van titel III van Verordening (EG) nr. 1272/2008.
4.3 In voorkomend geval, specifieke concentratiegrenzen als gevolg van de toepassing van artikel 10 van Verordening (EG) nr. 1272/2008.
▼C1
5. RICHTSNOEREN VOOR EEN VEILIG GEBRUIK TEN AANZIEN VAN:
▼M51
```

### eu-reach-regulation-1907-2006 p-8144c1f9b20fe2bbb09dc41a (context by lk-37c3a925-a4ce-4d85-8fd5-b868b4d60f42)

```text
Deze informatie dient in overeenstemming te zijn met de informatie in het veiligheidsinformatieblad, wanneer een dergelijk veiligheidsinformatieblad krachtens artikel 31 verplicht is.
Indien de te registreren stof ook in een of meer nanovormen wordt vervaardigd of ingevoerd, moet de overeenkomstig dit punt te verstrekken informatie in voorkomend geval ook betrekking hebben op de verschillende nanovormen of verzamelingen van vergelijkbare nanovormen, zoals gekarakteriseerd in punt 2.4.
▼C1
5.1. Eerstehulpmaatregelen (rubriek 4 van het veiligheidsinformatieblad)
5.2. Brandbestrijdingsmaatregelen (rubriek 5 van het veiligheidsinformatieblad)
5.3. Maatregelen bij accidenteel vrijkomen (rubriek 6 van het veiligheidsinformatieblad)
5.4. Hantering en opslag (rubriek 7 van het veiligheidsinformatieblad)
5.5. Informatie over het vervoer (rubriek 14 van het veiligheidsinformatieblad)
Indien geen chemischeveiligheidsrapport vereist is, moet de volgende aanvullende informatie worden verstrekt:
5.6. Maatregelen ter beheersing van de blootstelling/persoonlijke bescherming (rubriek 8 van het veiligheidsinformatieblad)
5.7. Stabiliteit en reactiviteit (rubriek 10 van het veiligheidsinformatieblad)
5.8. Instructies voor verwijdering
5.8.1. Instructies voor verwijdering (rubriek 13 van het veiligheidsinformatieblad)
5.8.2. Informatie over recycling en verwijderingsmethoden voor de industrie
5.8.3. Informatie over recycling en verwijderingsmethoden voor het publiek
6. INFORMATIE OVER BLOOTSTELLING BETREFFENDE STOFFEN DIE IN HOEVEELHEDEN TUSSEN 1 EN 10 TON PER JAAR EN PER FABRIKANT OF IMPORTEUR GEREGISTREERD ZIJN
▼M51
Indien de te registreren de stof in een of meer nanovormen wordt vervaardigd of ingevoerd, moet de overeenkomstig dit punt te verstrekken informatie ook afzonderlijk betrekking hebben op de verschillende nanovormen of verzamelingen van vergelijkbare nanovormen, zoals gekarakteriseerd in punt 2.4.
▼C1
6.1. Hoofdzakelijk gebruik
```

### eu-reach-regulation-1907-2006 p-1f9ca6135d6a47338bcd7307 (context by lk-3e0725ae-c076-4f4f-9f22-2e5e132e8ad9, lk-841b613f-1821-4320-8aba-2a6f4f0e2a36, lk-b734973a-447d-4c54-8dcb-d521d528db89)

```text
— indien de stof instabiel voor hydrolyse (halveringstijd minder dan 12 uur) of in water gemakkelijk oxideerbaar is; of
►M70
◄ ►M64
— of op basis van de structuur duidelijk is dat de stof geen chemische groep heeft die kan dissociëren.
◄
7.17. Viscositeit
►M64 Voor koolwaterstofverbindingen wordt de kinematische viscositeit bepaald bij 40 °C. ◄
8. TOXICOLOGISCHE INFORMATIE
KOLOM 1
VERPLICHTE STANDAARDINFORMATIE
KOLOM 2
SPECIFIEKE REGELS VOOR AANPASSING VAN DE VOORSCHRIFTEN VAN KOLOM 1
▼M70
8.4. Mutageniteit
“8.4. In de volgende gevallen hoeft het in de punten 8.4.4 en 8.4.5 bedoelde onderzoek niet te worden uitgevoerd:
— het is bekend dat de stof mutageen in geslachtscellen is en voldoet aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast;
— het is bekend dat de stof genotoxisch carcinogeen is, voldoet aan de criteria voor indeling in zowel de gevarenklasse mutageniteit in geslachtscellen, categorie 1A, 1B of 2, als in de gevarenklasse kankerverwekkendheid, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast.
▼M70
8.4.4. Een adequaat in-vivo-onderzoek naar genotoxiciteit voor somatische cellen bij zoogdieren, indien er een positief resultaat is van een van de in bijlage VII of VIII bedoelde in-vitro-genotoxiciteitsonderzoeken die aanleiding geven tot bezorgdheid. Het in-vivo-onderzoek naar genotoxiciteit voor somatische cellen bij zoogdieren moet gericht zijn op de bezorgdheid betreffende chromosoomafwijkingen en/of genmutatie, indien van toepassing.
8.4.4. Het in-vivo-onderzoek naar genotoxiciteit voor somatische cellen bij zoogdieren hoeft niet te worden uitgevoerd als er adequate resultaten beschikbaar zijn van een geschikt in-vivo-onderzoek naar genotoxiciteit voor somatische cellen bij zoogdieren.
```

### eu-reach-regulation-1907-2006 p-700382226daea5470fd766e2 (cited by lk-3e0725ae-c076-4f4f-9f22-2e5e132e8ad9)

```text
8.4.5. Een adequaat in-vivo-onderzoek naar genotoxiciteit voor geslachtscellen bij zoogdieren, indien er een positief resultaat is van een beschikbaar in-vivo-onderzoek naar genotoxiciteit voor somatische cellen bij zoogdieren dat aanleiding geeft tot bezorgdheid. Het in-vivo-onderzoek naar genotoxiciteit voor geslachtscellen bij zoogdieren moet gericht zijn op de bezorgdheid betreffende chromosoomafwijkingen en/of genmutatie, indien van toepassing.
8.4.5. Het onderzoek hoeft niet te worden uitgevoerd als er duidelijk bewijs is dat noch de stof, noch de metabolieten ervan de geslachtscellen bereiken.
▼C1
8.6. Toxiciteit bij herhaalde toediening
▼M64 —————
▼M51
8.6.2. Onderzoek naar subchronische toxiciteit (90 dagen), één soort, knaagdieren, mannetjes en vrouwtjes, meest relevante toedieningsweg, gelet op de te verwachten route voor blootstelling van de mens.
8.6.2. Het onderzoek naar subchronische toxiciteit (90 dagen) behoeft niet te worden uitgevoerd indien:
— er een betrouwbaar onderzoek naar toxiciteit op korte termijn (28 dagen) beschikbaar is waaruit ernstige toxische effecten blijken aan de hand waarvan is voldaan aan de criteria om de stof als STOT RE categorie 1 of 2 in te delen, waarvoor de waargenomen NOAEL bij 28 dagen, met toepassing van een geschikte onzekerheidsfactor, kan worden geëxtrapoleerd tot de NOAEL bij 90 dagen voor dezelfde blootstellingsroute, of
— er een betrouwbaar onderzoek naar chronische toxiciteit beschikbaar of door de registrant voorgesteld is, mits er gebruik wordt gemaakt van een geschikte species en toedieningsweg, of
◄
— indien een stof onmiddellijk uiteenvalt en er voldoende gegevens over de splitsingsproducten (zowel voor de systemische effecten als voor de effecten op de plaats van opname) beschikbaar zijn, of
— indien de stof niet reactief, onoplosbaar en niet inhaleerbaar is en er geen aanwijzingen voor absorptie en geen aanwijzingen voor toxiciteit bij een “limiettest” van 28 dagen zijn, met name als een dergelijk patroon gepaard gaat met een beperkte blootstelling van de mens.
De geschikte toedieningsweg dient op basis van de volgende overwegingen te worden gekozen:
een test met toediening via de huid is geschikt:
1) indien huidcontact tijdens de vervaardiging en/of het gebruik van de stof te verwachten is, en
2) indien de fysisch-chemische eigenschappen wijzen op een significante absorptie via de huid, en
3) indien aan een van de volgende voorwaarden wordt voldaan:
— bij de test op acute dermale toxiciteit wordt bij lagere doses toxiciteit waargenomen dan bij de test op acute orale toxiciteit, of
— bij een onderzoek naar huid- en/of oogirritatie worden systemische effecten of andere aanwijzingen voor absorptie waargenomen, of
```

### eu-reach-regulation-1907-2006 p-b43973f68b89029af8c49f7b (context by lk-3e0725ae-c076-4f4f-9f22-2e5e132e8ad9)

```text
— in-vitrotesten wijzen op een significante absorptie door de huid, of
— bij structureel verwante stoffen wordt significante dermale toxiciteit of penetratie door de huid waargenomen;
een test met inademing is geschikt:
— indien blootstelling van de mens via inademing te verwachten valt, rekening houdend met de dampspanning van de stof en/of de mogelijke blootstelling aan aerosolen, deeltjes of druppels met inhaleerbare afmetingen.
►M64 Voor nanovormen zonder hoge oplossingssnelheid in biologische media moet het onderzoek toxicokinetisch onderzoek omvatten naar onder meer de herstelperiode en, in voorkomend geval, de verwijdering uit de longen (“lung clearance”). Toxicokinetische onderzoeken hoeven niet te worden uitgevoerd indien reeds gelijkwaardige toxicokinetische informatie over de nanovorm beschikbaar is. ◄
Andere onderzoeken worden door de registrant voorgesteld of kunnen overeenkomstig artikel 40 of 41 door het Agentschap verplicht worden gesteld:
— indien er bij het onderzoek van 90 dagen geen NOAEL kan worden vastgesteld, tenzij de NOAEL niet kan worden vastgesteld omdat er geen sprake is van schadelijke toxische effecten, of
— indien er sprake is van toxiciteit die bijzonder zorgwekkend is (bijvoorbeeld ernstige/hevige effecten), of
— indien er aanwijzingen zijn voor een effect waarover onvoldoende gegevens beschikbaar zijn voor een toxicologische en/of risicokarakterisering. In dergelijke gevallen kan het ook raadzamer zijn specifiek toxicologisch onderzoek uit te voeren dat op de bestudering van deze effecten (bijvoorbeeld immunotoxiciteit, neurotoxiciteit en, met name voor nanovormen, indirecte gentoxiciteit) is afgestemd, of
— indien er specifieke zorg omtrent de blootstelling bestaat (bijvoorbeeld bij gebruik in consumentenproducten dat leidt tot blootstellingsniveaus die in de buurt liggen van de doses waarbij toxiciteit bij de mens te verwachten valt).
▼C1
8.7. Giftigheid voor de voortplanting
►M64
8.7. Het onderzoek behoeft niet te worden uitgevoerd indien:
— bekend is dat de stof genotoxisch carcinogeen is en zowel voldoet aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen, categorie 1A of 1B of 2, als voor indeling als kankerverwekkendheid, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast, of
— bekend is dat de stof mutageen voor geslachtscellen is en voldoet aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast, of
— de toxicologische activiteit van de stof gering is (in een uitgebreide dataset bij geen van de beschikbare testen zijn aanwijzingen voor toxiciteit waargenomen), op grond van toxicokinetische gegevens kan worden aangetoond dat er via de relevante blootstellingsrouten geen systemische absorptie optreedt (bijvoorbeeld als de plasma/bloedconcentraties bij gebruik van een gevoelige methode beneden de detectielimiet liggen en de stof en metabolieten van de stof niet aanwezig zijn in urine, gal of uitademingslucht) en er geen significante blootstelling van de mens is.
Indien bekend is dat een stof een schadelijk effect heeft op de seksuele functie en de vruchtbaarheid en voldoet aan de criteria voor indeling in de gevarenklasse giftigheid voor de voortplanting (categorie 1A of 1B: kan de vruchtbaarheid schaden (H360F)), en de beschikbare gegevens geschikt zijn om een degelijk onderbouwde risicobeoordeling te ondersteunen, is geen verder onderzoek naar het effect op de seksuele functie en de vruchtbaarheid nodig.
Indien van de betrokken stof bekend is dat deze ontwikkelingstoxiciteit teweegbrengt en voldoet aan de criteria voor indeling in de gevarenklasse voortplantingstoxiciteit (categorie 1A of 1B: kan het ongeboren kind schaden (H360D)), en de beschikbare gegevens geschikt zijn om een degelijk onderbouwde risicobeoordeling te ondersteunen, is geen verder onderzoek naar de ontwikkelingstoxiciteit nodig. ◄
▼M70
```

### eu-reach-regulation-1907-2006 p-f70ae24a028600ad653da807 (context by lk-7e2a35bb-15ad-4765-b1fc-7e623d2b7982)

```text
Hoofdstuk 1
Autorisatieplicht
Hoofdstuk 2
Verlening van autorisaties
Hoofdstuk 3
Autorisaties in de toeleveringsketen
TITEL VIII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN EN ►M3 MENGSELS ◄
Hoofdstuk 1
Algemene aspecten
Hoofdstuk 2
Procedure voor beperkingen
TITEL IX
VERGOEDINGEN
TITEL X
AGENTSCHAP
TITEL XII
INFORMATIE
TITEL XIII
BEVOEGDE INSTANTIES
```

### eu-reach-regulation-1907-2006 p-3ec749a88913f5e916cc4931 (cited by lk-7e2a35bb-15ad-4765-b1fc-7e623d2b7982)

```text
TITEL XIV
HANDHAVING
TITEL XV
OVERGANGS- EN SLOTBEPALINGEN
BIJLAGE I
ALGEMENE BEPALINGEN VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
BIJLAGE III
CRITERIA VOOR STOFFEN DIE IN HOEVEELHEDEN TUSSEN 1 EN 10 TON ZIJN GEREGISTREERD
BIJLAGE IV
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER a)
BIJLAGE V
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER b)
BIJLAGE VI
IN ARTIKEL 10 BEDOELDE IN TE DIENEN INFORMATIE
BIJLAGE VII
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE VIII
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 10 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
```

### eu-reach-regulation-1907-2006 p-22effee79d7a8e7c373f698f (context by lk-7e2a35bb-15ad-4765-b1fc-7e623d2b7982)

```text
BIJLAGE IX
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 100 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE X
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 000 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE XI
ALGEMENE REGELS VOOR DE AANPASSING VAN DE STANDAARDTESTREGELING VAN DE BIJLAGEN VII TOT EN MET X
BIJLAGE XII
ALGEMENE REGELS VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN DOOR DOWNSTREAMGEBRUIKERS
BIJLAGE XIII
CRITERIA TER IDENTIFICATIE VAN PERSISTENTE, BIOACCUMULERENDE EN TOXISCHE STOFFEN EN ZEER PERSISTENTE EN ZEER BIOACCUMULERENDE STOFFEN
BIJLAGE XIV
LIJST VAN AUTORISATIEPLICHTIGE STOFFEN
BIJLAGE XV
DOSSIERS
BIJLAGE XVI
SOCIAALECONOMISCHE ANALYSE
BIJLAGE XVII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN, MENGSELS EN VOORWERPEN
TITEL I
ALGEMENE ASPECTEN
```

### eu-reach-regulation-1907-2006 p-dede98c3056100e460ae1afa (cited by lk-841b613f-1821-4320-8aba-2a6f4f0e2a36, lk-b734973a-447d-4c54-8dcb-d521d528db89, lk-f2aa3dc0-50f4-4a14-9ee5-332f1162bb48)

```text
— indien de stof gemakkelijk biologisch afbreekbaar is;
— indien de stof zeer slecht oplosbaar in water is;
— indien de stof op basis van de structuur geen chemische groepen heeft die kunnen hydrolyseren.
Voor nanovormen mag niet van het onderzoek worden afgezien uitsluitend op grond van een zeer slechte oplosbaarheid in water. ◄
▼C1
9.3. Uiteindelijk lot en gedrag in het milieu
►M70
9.3. Er moet nadere informatie over bioaccumulatie worden gegenereerd indien aanvullende informatie over bioaccumulatie als bedoeld in punt 3.2.2 van bijlage XIII, nodig is om overeenkomstig punt 2.1 van die bijlage de PBT- of zPzB-eigenschappen van de stof te beoordelen.
Indien voor het genereren van aanvullende informatie verdere tests overeenkomstig bijlage IX of X noodzakelijk zijn, stelt de registrant dergelijke tests voor of kan het Agentschap deze verplicht stellen. ◄
▼M51
9.3.1. Screening op adsorptie/desorptie
9.3.1. Het onderzoek behoeft niet te worden uitgevoerd:
— indien op basis van de fysisch-chemische eigenschappen van de stof kan worden verwacht dat deze een gering adsorptievermogen heeft (bijvoorbeeld indien de stof een lage verdelingscoëfficiënt octanol/water heeft), of
— indien de stof en de relevante afbraakproducten ervan snel uiteenvallen.
►M64 Er mag niet uitsluitend op basis van een lage octanol/waterverdelingscoëfficiënt van het onderzoek worden afgezien, tenzij de adsorptieve eigenschappen van de stof uitsluitend het gevolg zijn van lipofiliciteit. Zo mag er bijvoorbeeld niet uitsluitend op basis van een lage octanol/waterverdelingscoëfficiënt van het onderzoek worden afgezien indien de stof bij een omgevings-pH (pH 4-9) oppervlakteactief of ioniseerbaar is. ◄
Voor nanovormen moet bij gebruik van een fysisch-chemische eigenschap (bv. verdelingscoëfficiënt octanol/water) als reden om van het onderzoek af te zien, een passende onderbouwing worden gegeven van de relevantie van die eigenschap voor het geringe adsorptievermogen.
▼C1
BIJLAGE IX
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 100 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD ( 63 )
De registrant moet, overeenkomstig artikel 12, lid 1, onder d), een voorstel en een tijdschema indienen om te voldoen aan de informatievereisten van deze bijlage.
```

### eu-reach-regulation-1907-2006 p-939719c836acafbb0f91108a (cited by lk-841b613f-1821-4320-8aba-2a6f4f0e2a36, lk-b734973a-447d-4c54-8dcb-d521d528db89, lk-f2aa3dc0-50f4-4a14-9ee5-332f1162bb48)

```text
In kolom 1 van deze bijlage wordt de standaardinformatie vermeld die overeenkomstig artikel 12, lid 1, onder d), verplicht is voor alle stoffen die in hoeveelheden van 100 ton of meer worden vervaardigd of ingevoerd. De krachtens kolom 1 van deze bijlage verplichte informatie vormt derhalve een aanvulling op de krachtens kolom 1 van de bijlagen VII en VIII verplichte informatie. Eventuele andere beschikbare relevante fysisch-chemische, toxicologische en ecotoxicologische informatie moet worden vermeld. In kolom 2 van deze bijlage worden specifieke regels vermeld voor de gevallen waarin de registrant mag voorstellen de verplichte standaardinformatie weg te laten, door andere informatie te vervangen, in een latere fase in te dienen of anderszins aan te passen. Indien wordt voldaan aan de voorwaarden waaronder krachtens kolom 2 van deze bijlage aanpassing mag worden voorgesteld, dient de registrant in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden dat dit het geval is en welke de redenen voor elk voorstel tot aanpassing zijn.
▼M51
Onverminderd de voor andere vormen ingediende informatie, moet alle relevante fysisch-chemische, toxicologische en ecotoxicologische informatie een karakterisering van de geteste nanovorm en de testomstandigheden omvatten. Wanneer QSAR's worden gebruikt of bewijs op een andere wijze dan door testen is verkregen, moet een motivering worden verstrekt, evenals een beschrijving van het bereik aan kenmerken/eigenschappen van de nanovormen waarop het bewijs kan worden toegepast.
▼C1
Naast deze specifieke regels mag een registrant ook voorstellen de in kolom 1 van deze bijlage vermelde verplichte standaardinformatie aan te passen aan de hand van de in bijlage XI vermelde algemene regels. Ook in dat geval dient hij in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden welke de redenen zijn voor een eventueel besluit om aanpassingen van de standaardinformatie voor te stellen, waarbij hij naar de desbetreffende specifieke regel(s) van kolom 2 of van bijlage XI verwijst ( 64 ).
Voordat er nieuwe testen worden uitgevoerd om de in deze bijlage vermelde eigenschappen te bepalen, moeten alle beschikbare in-vitro gegevens, in-vivo gegevens, historische gegevens betreffende de mens, gegevens van geldige (Q)SAR's en gegevens van structureel verwante stoffen („read-across”-aanpak) worden beoordeeld. In-vivo onderzoek met corrosieve stoffen in concentraties/dosisniveaus die corrosie veroorzaken, dienen te worden vermeden. Vóór het onderzoek dienen naast deze bijlage de nadere richtsnoeren inzake teststrategieën te worden geraadpleegd.
▼M64
Wanneer de onderzoeksopzet van een testmethode enige flexibiliteit biedt, bijvoorbeeld met betrekking tot de keuze van de dosisniveaus, moet de gekozen onderzoeksopzet waarborgen dat de verkregen gegevens toereikend zijn voor gevarenidentificatie en risicobeoordeling. Daartoe worden tests uitgevoerd bij voldoende hoge dosisniveaus. Indien de keuze van de dosis (concentratie) wordt beperkt door de fysisch-chemische eigenschappen of de biologische effecten van de teststof, moet dit worden gemotiveerd.
▼C1
Wanneer voor bepaalde eindpunten wordt voorgesteld informatie niet te verstrekken om andere dan de in kolom 2 van deze bijlage of in bijlage XI vermelde redenen, moet ook duidelijk worden vermeld dat dit het geval is en welke de redenen zijn.
7. INFORMATIE OVER DE FYSISCH-CHEMISCHE EIGENSCHAPPEN VAN DE STOF
KOLOM 1
VERPLICHTE STANDAARDINFORMATIE
KOLOM 2
SPECIFIEKE REGELS VOOR AANPASSING VAN DE VOORSCHRIFTEN VAN KOLOM 1
7.15. Stabiliteit in organische oplosmiddelen en identiteit van relevante afbraakproducten
Alleen vereist indien de stabiliteit van de stof van cruciaal belang wordt geacht.
7.15. Het onderzoek behoeft niet te worden uitgevoerd indien de stof anorganisch is.
7.16. Dissociatieconstante
7.16. Het onderzoek behoeft niet te worden uitgevoerd:
```

### eu-reach-regulation-1907-2006 p-3fedf88ea9421417e85d8bb9 (cited by lk-930a5d87-4987-4e31-b467-3be4352cde96, lk-a449d7dc-fb25-43f0-a74f-803a38326563)

```text
h)
STOT bij eenmalige blootstelling;
i)
STOT bij herhaalde blootstelling;
j)
gevaar bij inademing.
Deze gevaren moeten op het veiligheidsinformatieblad altijd worden vermeld.
Voor registratieplichtige stoffen worden korte samenvattingen van de informatie die is afgeleid van de toepassing van de bijlagen VII tot en met XI opgenomen, en waar nodig eveneens een verwijzing naar de gebruikte testmethoden. Voor registratieplichtige stoffen omvat de informatie tevens het resultaat van de vergelijking van de beschikbare gegevens met de criteria in Verordening (EG) nr. 1272/2008 voor CMR, categorieën 1A en 1B, overeenkomstig punt 1.3.1 van bijlage I bij deze verordening.
11.1.1.
Voor elke gevarenklasse of onderverdeling daarvan moet informatie worden verstrekt. Wanneer wordt vermeld dat de stof of het mengsel niet is ingedeeld voor een specifieke gevarenklasse of onderverdeling daarvan, moet op het veiligheidsinformatieblad duidelijk worden vermeld of dat toe te schrijven is aan een gebrek aan gegevens, de technische onmogelijkheid om de gegevens te verkrijgen, geen afdoende gegevens of afdoende gegevens die niet volstaan voor indeling; in het laatste geval moet op het veiligheidsinformatieblad worden gespecificeerd: “gebaseerd op beschikbare gegevens; aan de indelingscriteria is niet voldaan.”.
11.1.2.
De gegevens die in dit punt worden vermeld moeten betrekking hebben op de stof of het mengsel zoals die in de handel worden gebracht. Voor een mengsel moeten de gegevens de toxicologische eigenschappen van het mengsel als geheel beschrijven, behalve wanneer artikel 6, lid 3, van Verordening (EG) nr. 1272/2008 van toepassing is. Indien beschikbaar moeten eveneens de relevante toxicologische eigenschappen van de gevaarlijke stoffen in een mengsel worden verstrekt, zoals de LD50, acute toxiciteitsschattingen of LC50.
11.1.3.
Wanneer er over de stof of het mengsel een groot aantal testgegevens bestaan, kan het nodig zijn de resultaten van de gebruikte kritische studies samen te vatten, bijvoorbeeld per blootstellingsroute.
11.1.4.
Wanneer niet is voldaan aan de indelingscriteria voor een specifieke gevarenklasse, moet informatie voor onderbouwing van die conclusie worden verstrekt.
11.1.5.
Informatie over waarschijnlijke blootstellingsrouten
Verstrek informatie over waarschijnlijke blootstellingsrouten en de effecten van de stof of het mengsel via elke mogelijke blootstellingsroute: inslikken, inademen of contact met de huid of de ogen. Indien de gezondheidseffecten niet bekend zijn, moet dat worden vermeld.
11.1.6.
```

### eu-reach-regulation-1907-2006 p-296eff7ee8ef4f3eb03a5fcb (cited by lk-930a5d87-4987-4e31-b467-3be4352cde96, lk-a449d7dc-fb25-43f0-a74f-803a38326563, lk-f49d3d8e-6cc7-46c1-8d86-b1d098b8d321)

```text
Symptomen die verband houden met de fysische, chemische en toxicologische eigenschappen
Beschrijf mogelijke schadelijke effecten voor de gezondheid en de symptomen die verband houden met blootstelling aan de stof of het mengsel en de ingrediënten of bekende bijproducten daarvan. Verstrek de beschikbare informatie over de symptomen die verband houden met de fysische, chemische en toxicologische eigenschappen van de stof of het mengsel na blootstelling. Beschrijf de eerste symptomen bij lage blootstelling tot de gevolgen van ernstige blootstelling, zoals “kan hoofdpijn en duizeligheid veroorzaken, gevolgd door flauwvallen of bewusteloosheid; grote dosissen kunnen tot coma en de dood leiden”.
11.1.7.
Uitgestelde en onmiddellijke effecten alsook chronische effecten van kortstondige en langdurige blootstelling
Verstrek informatie over de eventuele uitgestelde of onmiddellijke effecten die mogen worden verwacht na kortstondige of langdurige blootstelling. Verstrek eveneens informatie over acute en chronische gezondheidseffecten in verband met blootstelling van de mens aan de stof of het mengsel. Wanneer gegevens over gezondheidseffecten bij de mens niet beschikbaar zijn, moet de informatie over de experimentele gegevens worden samengevat, waarbij ofwel de gegevens over gezondheidseffecten bij dieren en de diersoorten dan wel de in-vitrotests en de celtypes duidelijk worden geïdentificeerd. Vermeld of de toxicologische gegevens op gegevens over gezondheidseffecten bij mensen of dieren dan wel op in-vitrotests zijn gebaseerd.
11.1.8.
Interactieve effecten
Vermeld informatie over interacties wanneer die relevant en beschikbaar is.
11.1.9.
Gebrek aan specifieke gegevens
Het is niet altijd mogelijk informatie over de gevaren van een stof of een mengsel te verkrijgen. Wanneer er geen gegevens over de specifieke stof of het specifieke mengsel beschikbaar zijn, mogen in voorkomend geval gegevens over soortgelijke stoffen of mengsels worden gebruikt, op voorwaarde dat de relevante soortgelijke stof of het relevante soortgelijke mengsel is vermeld. Wanneer specifieke gegevens niet worden gebruikt, of wanneer er geen gegevens beschikbaar zijn, moet dat duidelijk worden vermeld.
11.1.10.
Mengsels
Wanneer een mengsel niet op zijn gezondheidseffecten als geheel is getest, moet voor een bepaald gezondheidseffect relevante informatie over in rubriek 3 opgenomen relevante stoffen worden verstrekt.
11.1.11.
Informatie over het mengsel versus informatie over de stof
11.1.11.1. De stoffen in een mengsel kunnen in het lichaam op elkaar inwerken, wat resulteert in verschillende graden van absorptie, metabolisme en excretie. Bijgevolg kan de toxische werking veranderen en kan de totale toxiciteit van het mengsel verschillen van die van de stoffen die het bevat. Daarmee moet rekening worden gehouden bij de verstrekking van toxicologische informatie in dit punt van het veiligheidsinformatieblad.
11.1.11.2. Er moet worden overwogen of de concentratie van elke stof voldoende is om bij te dragen tot de algemene gezondheidseffecten van het mengsel. De informatie over toxische effecten moet voor elke stof worden verstrekt, behalve in de volgende gevallen:
a)
wanneer dezelfde informatie vaker voorkomt moet die voor het hele mengsel slechts één keer worden vermeld (bijvoorbeeld wanneer twee stoffen allebei braken en diarree veroorzaken);
```

### eu-reach-regulation-1907-2006 p-4794b072f761890c8e3fc02b (cited by lk-930a5d87-4987-4e31-b467-3be4352cde96, lk-f49d3d8e-6cc7-46c1-8d86-b1d098b8d321)

```text
b)
wanneer het onwaarschijnlijk is dat deze effecten zich zullen voordoen bij de aanwezige concentraties, zoals wanneer een licht irriterende stof tot onder een bepaalde concentratie in een niet-irriterende oplossing wordt verdund;
c)
wanneer er geen informatie over interacties tussen stoffen in een mengsel beschikbaar is, mogen geen veronderstellingen mogen gemaakt, maar moeten de gezondheidseffecten van elke stof afzonderlijk worden vermeld.
11.2 Informatie over andere gevaren
11.2.1. Hormoonontregelende eigenschappen
Vermeld voor de stoffen waarvan in punt 2.3 is vastgesteld dat zij hormoonontregelende eigenschappen hebben, informatie over schadelijke effecten van die hormoonontregelende eigenschappen voor de gezondheid, voor zover beschikbaar. Die informatie moet bestaan uit korte samenvattingen van de informatie die voortvloeit uit de toepassing van de beoordelingscriteria in de desbetreffende verordeningen (Verordeningen (EG) nr. 1907/2006, (EU) 2017/2100 en (EU) 2018/605) en die relevant is voor de beoordeling van hormoonontregelende eigenschappen voor de menselijke gezondheid.
11.2.2. Overige informatie
Andere relevante informatie over schadelijke gezondheidseffecten moet worden vermeld, ook al is die krachtens de indelingscriteria niet vereist.
12. RUBRIEK 12: Ecologische informatie
In deze rubriek van het veiligheidsinformatieblad wordt informatie verstrekt om het milieueffect van de stof of het mengsel te kunnen evalueren wanneer deze vrijkomen in het milieu. In de punten 12.1 tot en met 12.7 van het veiligheidsinformatieblad wordt een korte samenvatting van de gegevens verstrekt, alsook, wanneer die beschikbaar zijn, relevante testgegevens waarbij soort, middel, eenheden en duur en omstandigheden van de test duidelijk worden vermeld. Deze informatie kan nuttig zijn bij het reageren op lozingen en bij het evalueren van afvalverwerkingspraktijken, de beheersing van het vrijkomen van de stof of het mengsel, maatregelen bij het accidenteel vrijkomen van de stof of het mengsel, en het vervoer. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is (omdat uit de beschikbare gegevens blijkt dat de stof of het mengsel niet aan de indelingscriteria voldoet) of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven. Indien een stof of een mengsel niet is ingedeeld om een andere reden (bijvoorbeeld vanwege de technische onmogelijkheid om de gegevens te verkrijgen of omdat de gegevens geen uitsluitsel geven), moet dit ook duidelijk worden vermeld op het veiligheidsinformatieblad.
Sommige eigenschappen, zoals bioaccumulatie, persistentie en afbreekbaarheid, zijn specifiek voor een bepaalde stof, en voor zover beschikbaar en relevant moet die informatie worden verstrekt voor elke desbetreffende stof in het mengsel (d.w.z. die welke moeten worden vermeld in rubriek 3 van het veiligheidsinformatieblad en gevaarlijk zijn voor het milieu of PBT/zPzB-stoffen zijn). Er moet ook informatie worden verstrekt over gevaarlijke omzettingsproducten die ontstaan bij de afbraak van stoffen of mengsels.
De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
Wanneer betrouwbare en relevante experimentele gegevens beschikbaar zijn, moeten die worden vermeld en gaan zij voor op informatie uit modellen.
12.1. Toxiciteit
Verstrek indien beschikbaar informatie over toxiciteit die gebaseerd is op gegevens van tests op waterorganismen en/of terrestrische organismen. Hieronder vallen relevante beschikbare gegevens over aquatische toxiciteit, zowel acuut als chronisch, voor vis, schaaldieren, algen en andere waterplanten. Vermeld voorts toxiciteitsgegevens over micro- en macro-organismen in de bodem en andere voor het milieu relevante organismen, zoals vogels, bijen en planten, voor zover deze beschikbaar zijn. Indien de stof of het mengsel remmende effecten op de activiteit van micro-organismen heeft, moet het mogelijke effect op rioolwaterzuiveringsinstallaties worden vermeld.
Wanneer geen experimentele gegevens beschikbaar zijn, moet de leverancier nagaan of betrouwbare en relevante informatie uit modellen kan worden verstrekt.
Voor registratieplichtige stoffen worden samenvattingen van de informatie die is afgeleid van de toepassing van de bijlagen VII tot en met XI bij deze verordening opgenomen.
12.2. Persistentie en afbreekbaarheid
Afbreekbaarheid is het vermogen van de stof of de relevante stoffen in een mengsel om in het milieu te worden afgebroken, hetzij langs biologische weg, hetzij via andere processen, zoals oxidatie of hydrolyse. Persistentie is het ontbreken van aangetoonde afbraak in de situaties die zijn omschreven in de punten 1.1.1 en 1.2.1 van bijlage XIII. Indien er testresultaten beschikbaar zijn die relevant zijn voor het beoordelen van de persistentie en de afbreekbaarheid, moeten die worden vermeld. Wanneer halveringstijden worden vermeld, moet worden verduidelijkt of deze betrekking hebben op mineralisatie of op primaire afbraak. Het vermogen van de stof of bepaalde stoffen in een mengsel om in rioolwaterzuiveringsinstallaties te worden afgebroken, moet eveneens worden vermeld.
```

### eu-reach-regulation-1907-2006 p-f39ceeea96378d640f295354 (context by lk-a449d7dc-fb25-43f0-a74f-803a38326563)

```text
10.6. Gevaarlijke ontledingsproducten
Vermeld bekende en redelijkerwijs te verwachten gevaarlijke ontledingsproducten die bij gebruik, opslag, lozing en verhitting worden geproduceerd. Gevaarlijke verbrandingsproducten moeten worden opgenomen in rubriek 5 van het veiligheidsinformatieblad.
11. RUBRIEK 11: Toxicologische informatie
Deze rubriek van het veiligheidsinformatieblad is hoofdzakelijk bedoeld voor gebruik door medici, professionals inzake veiligheid en gezondheid op het werk en toxicologen. Verstrek een beknopte maar volledige en begrijpelijke beschrijving van de verschillende toxicologische (gezondheids)effecten, alsook de beschikbare gegevens die voor de vaststelling van die effecten werden gebruikt, en in voorkomend geval eveneens informatie over toxicokinetiek, metabolisme en verspreiding. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
11.1. Informatie over gevarenklassen als omschreven in Verordening (EG) nr. 1272/2008
Verstrek informatie over de volgende relevante gevarenklassen:
a)
acute toxiciteit;
b)
huidcorrosie/-irritatie;
c)
ernstig oogletsel/oogirritatie;
d)
sensibilisatie van de luchtwegen/de huid;
e)
mutageniteit in geslachtscellen;
f)
carcinogeniteit;
g)
giftigheid voor de voortplanting;
```

### eu-reach-regulation-1907-2006 p-ed4bf9216d9c5365b9f37521 (context by lk-c32aff15-706e-4435-97e2-85a03424a8bb)

```text
10.2.1.1. Werknemers
10.2.1.2. Consumenten
10.2.1.3. Indirecte blootstelling van mensen via het milieu
10.2.2. Milieu
10.2.2.1. Aquatisch compartiment (inclusief sediment)
10.2.2.2. Terrestrisch compartiment
10.2.2.3. Luchtcompartiment
10.2.2.4. Microbiologische activiteit in rioolwaterzuiveringsinstallaties
enz.
10.x. Algehele blootstelling (gecombineerd voor alle relevante bronnen waar de stof wordt uitgestoten/vrijkomt)
10.x.1 Gezondheid van de mens (gecombineerd voor alle blootstellingsrouten)
10.x.1.1.
10.x.2 Milieu (gecombineerd voor alle emissiebronnen)
10.x.2.1.
▼M58
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
DEEL A
0.1. Inleiding
0.1.1. Deze bijlage bevat de voorschriften die de leverancier moet naleven bij de samenstelling van een veiligheidsinformatieblad dat overeenkomstig artikel 31 voor een stof of een mengsel wordt verstrekt.
```

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (cited by lk-c32aff15-706e-4435-97e2-85a03424a8bb; excerpt; retrieve the complete passage with source.passages)

```text
[... 276 characters before]
effende blootstellingsscenario(’s) als bijlage bij het veiligheidsinformatieblad gevoegd.
0.1.3. Het veiligheidsinformatieblad vermeldt in elk relevant onderdeel of het nanovormen bestrijkt en welke dat zijn, en koppelt de relevante veiligheidsinformatie aan elk van deze nanovormen. Zoals bepaald in bijlage VI wordt de term “nanovorm” in deze bijlage gebruikt voor een nanovorm of een verzameling van vergelijkbare nanovormen.
0.2. Algemene voorschriften voor de samenstelling van een veiligheidsinformatieblad
0.2.1. Het veiligheidsinformatieblad moet het gebruikers mogelijk maken de nodige maatregelen te nemen voor de bescherming van de gezondheid en de veiligheid op het werk en de bescherming van het milieu. De opsteller van het veiligheidsinformatieblad moet er rekening mee houden dat een veiligheidsinformatieblad zijn publiek moet voorlichten over de gevaren van een stof of mengsel en informatie moet verstrekken over hoe de stof of het mengsel veilig kan worden opgeslagen, gehanteerd en verwijderd.
0.2.2. De informatie die in veiligheidsinformatiebladen wordt verstrekt, moet ook voldoen aan de voorschriften van Richtlijn 98/24/EG. Het veiligheidsinformatieblad moet met name werkgevers in staat stellen na te gaan of er gevaarlijke chemische agentia op de werkplek aanwezig zijn en de eventuele risico’s van het gebruik ervan voor de veiligheid en de gezondheid van de werknemers te beoordelen.
0.2.3. De informatie in het veiligheidsinformatieblad moet duidelijk en beknopt zijn. Het veiligheidsinformatieblad moet worden opgesteld door een bevoegde persoon, die rekening houdt met de specifieke behoeften en kennis van het gebruikerspubliek, voor zover die bekend zijn. Leveranciers van stoffen en mengsels moeten ervoor zorgen dat die bevoegde personen de juiste opleiding, en ook bijscholing, krijgen.
0.2.4. In het veiligheidsinformatieblad moet eenvoudige, duidelijke en precieze taal worden gebruikt en moeten jargon, acroniemen en afkortingen worden vermeden. Vermeldingen zoals “kan gevaarlijk zijn”, “geen gevolgen voor de gezondheid”, “veilig in de meeste gebruiksomstandigheden”, “ongevaarlijk” of andere vermeldingen die erop wijzen dat de stof of het mengsel ongevaarlijk is of andere vermeldingen die niet in overeenstemming zijn met de indeling van die stof of dat mengsel, mogen niet worden gebruikt.
0.2.5. Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld. Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven. Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging.
0.3. Vorm van het veiligheidsinformatieblad
0.3.1. Een veiligheidsinformatieblad heeft geen vaste lengte. De lengte van een veiligheidsinformatieblad staat in verhouding tot het gevaar dat de stof of het mengsel inhoudt, alsook tot de beschikbare informatie.
0.3.2. Alle bladzijden van een veiligheidsinformatieblad, me
[... 2507 characters after]
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (context by lk-c32aff15-706e-4435-97e2-85a03424a8bb)

```text
1. RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
In deze rubriek van het veiligheidsinformatieblad wordt voorgeschreven hoe de stof of het mengsel moet worden geïdentificeerd en hoe de geïdentificeerde vormen van gebruik, de naam van de leverancier van de stof of het mengsel en de contactgegevens van de leverancier van de stof of het mengsel, inclusief contactgegevens voor noodgevallen, in het veiligheidsinformatieblad moeten worden verstrekt.
1.1. Productidentificatie
Verstrek de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008 wanneer het een stof betreft, en overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008 wanneer het een mengsel betreft, en zoals vermeld op het etiket in de officiële taal/talen van de lidstaat/lidstaten wanneer de stof of het mengsel in de handel is gebracht, tenzij de betrokken lidstaat/lidstaten anders bepaalt/bepalen.
Voor registratieplichtige stoffen moet de productidentificatie overeenkomen met de in de registratie opgegeven productidentificatie en moet het krachtens artikel 20, lid 3, van deze verordening toegekende registratienummer eveneens worden vermeld. Er mogen aanvullende identificaties worden verstrekt, ook als ze niet zijn gebruikt in de registratie.
Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door een leverancier die een distributeur of een downstreamgebruiker is, op voorwaarde:
a)
dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en
b)
dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt.
Er mag één veiligheidsinformatieblad worden verstrekt voor meer dan één stof of mengsel wanneer de informatie in dat veiligheidsinformatieblad voldoet aan de voorschriften van deze bijlage voor elk van die stoffen of mengsels.
Wanneer verschillende vormen van een stof worden behandeld in één veiligheidsinformatieblad, wordt de desbetreffende informatie voor elke vorm opgenomen, waarbij duidelijk wordt aangegeven welke informatie verband houdt met welke vorm. Als alternatief kan per vorm of per groep vormen een afzonderlijk veiligheidsinformatieblad worden opgesteld.
Als het veiligheidsinformatieblad betrekking heeft op een of meer nanovormen of stoffen die nanovormen omvatten, wordt dit aangegeven met het woord “nanovorm”.
Andere identificatiemiddelen
Eventueel mogen ook andere namen of synoniemen waarmee de stof of het mengsel is geëtiketteerd of waaronder het algemeen bekend is, worden verstrekt.
Wanneer het mengsel een unieke formule-identificatie (UFI) heeft overeenkomstig deel A, punt 5, van bijlage VIII bij Verordening (EG) nr. 1272/2008 en die UFI in het veiligheidsinformatieblad wordt vermeld, wordt de UFI in dit punt vermeld.
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen).
Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in dit punt van het veiligheidsinformatieblad overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-09a73b5aed3876a33ebf00b5 (context by lk-f2aa3dc0-50f4-4a14-9ee5-332f1162bb48)

```text
— indien de stof slecht oplosbaar is in water (minder dan 1 mg/l), of
— voor nanovormen met een lage oplossingssnelheid in de relevante testmedia.
▼M51
9.1.4. Onderzoek naar ademhalingsremming met actief slib
9.1.4. Het onderzoek behoeft niet te worden uitgevoerd:
— indien er geen emissies zijn naar de rioolzuiveringsinstallatie, of
— indien mitigerende factoren erop wijzen dat microbiële toxiciteit onwaarschijnlijk is, bijvoorbeeld indien de stof zeer slecht in water oplosbaar is, of
— indien gebleken is dat de stof gemakkelijk biologisch afbreekbaar is en de gebruikte testconcentraties binnen het concentratiebereik liggen dat kan worden verwacht in het water dat in een rioolwaterzuiveringsinstallatie terechtkomt.
Voor nanovormen mag niet van het onderzoek worden afgezien uitsluitend op grond van een zeer slechte oplosbaarheid in water.
Het onderzoek kan worden vervangen door een test op remming van de nitrificatie als uit de beschikbare gegevens blijkt dat de stof naar verwachting de groei of functie van micro-organismen, in het bijzonder in nitrificerende bacteriën, zal remmen.
9.2. Afbraak
►M70
9.2. Nadere informatie over de afbraak wordt verkregen of nadere tests op afbreekbaarheid als beschreven in bijlage IX, worden voorgesteld indien uit de overeenkomstig bijlage I uitgevoerde chemischeveiligheidsbeoordeling blijkt dat de afbraak van de stof nader moet worden onderzocht. Dat zou bijvoorbeeld het geval kunnen zijn indien aanvullende informatie over afbraak als bedoeld in punt 3.2.1 van bijlage XIII, nodig is om overeenkomstig punt 2.1 van die bijlage de PBT- of zPzB-eigenschappen van de stof te beoordelen.
Voor nanovormen die niet oplosbaar zijn en geen hoge oplossingssnelheid hebben, moet bij deze test(s) de morfologische transformatie (bv. onomkeerbare veranderingen in de grootte, vorm en oppervlakte-eigenschappen van deeltjes, coatingverlies), chemische transformatie (bv. oxidatie, reductie) en overige abiotische afbraak (bv. fotolyse) in aanmerking worden genomen.
De keuze van de geschikte test(s) wordt bepaald op basis van de resultaten van de chemischeveiligheidsbeoordeling.
Indien voor het genereren van aanvullende informatie verdere tests overeenkomstig bijlage IX noodzakelijk zijn, stelt de registrant dergelijke tests voor of kan het Agentschap deze verplicht stellen. ◄
9.2.2. Abiotisch
9.2.2.1. Hydrolyse als functie van de pH
►M70
9.2.2.1. In de volgende gevallen hoeft het onderzoek niet te worden uitgevoerd:
```

### eu-reach-regulation-1907-2006 p-a4ae69ab529365ecac9676c7 (context by lk-f49d3d8e-6cc7-46c1-8d86-b1d098b8d321)

```text
Wanneer geen experimentele gegevens beschikbaar zijn, moet de leverancier nagaan of betrouwbare en relevante informatie uit modellen kan worden verstrekt.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.3. Bioaccumulatie
Bioaccumulatie is het vermogen van de stof of van bepaalde stoffen in een mengsel om zich in biota te accumuleren en uiteindelijk in de voedselketen te worden opgenomen. Testresultaten die relevant zijn voor het beoordelen van de bioaccumulatie moeten worden verstrekt, met vermelding van de verdelingscoëfficiënt octanol/water (Kow) en de bioconcentratiefactor (BCF), of van andere relevante parameters in verband met bioaccumulatie, indien beschikbaar.
Wanneer geen experimentele gegevens beschikbaar zijn, moet worden nagegaan of modelvoorspellingen kunnen worden verstrekt.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.4. Mobiliteit in de bodem
Mobiliteit in de bodem is het vermogen van de stof of de bestanddelen van een mengsel om, indien zij in het milieu terechtkomen, door natuurkrachten te worden getransporteerd naar het grondwater of tot op een afstand van de plaats waar zij zijn vrijgekomen. Vermeld indien beschikbaar de mogelijke mobiliteit in de bodem. Informatie over mobiliteit in de bodem kan worden verzameld uit relevante mobiliteitsgegevens zoals studies over adsorptie of uitspoeling, bekende of voorspelde verspreiding over milieucompartimenten, of oppervlaktespanning. Zo kan bijvoorbeeld de adsorptiecoëfficiënt van de bodem (Koc) worden voorspeld aan de hand van de Kow. Uitspoeling en mobiliteit kunnen met modellen worden voorspeld.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.5. Resultaten van PBT- en zPzB-beoordeling
Indien een chemischeveiligheidsrapport vereist is, moeten de resultaten van de PBT- en zPzB-beoordeling als vermeld in het chemischeveiligheidsrapport worden verstrekt.
12.6. Hormoonontregelende eigenschappen
Vermeld voor de stoffen waarvan in punt 2.3 is vastgesteld dat zij hormoonontregelende eigenschappen hebben, informatie over schadelijke milieueffecten van die hormoonontregelende eigenschappen, voor zover beschikbaar. Die informatie moet bestaan uit korte samenvattingen van de informatie die voortvloeit uit de toepassing van de beoordelingscriteria in de desbetreffende verordeningen (Verordeningen ((EG) nr. 1907/2006, (EU) 2017/2100 en (EU) 2018/605) en die relevant is voor de beoordeling van hormoonontregelende eigenschappen voor het milieu.
12.7. Andere schadelijke effecten
Vermeld indien beschikbaar informatie over andere schadelijke milieueffecten, bijvoorbeeld het milieutraject (blootstelling), vermogen tot vorming van fotochemische ozon, ozonafbrekend vermogen of aardopwarmingspotentieel.
13. RUBRIEK 13: Instructies voor verwijdering
Deze rubriek van het veiligheidsinformatieblad bevat informatie over een passend afvalbeheer voor de stof of het mengsel en/of de recipiënt om de lidstaat waar het veiligheidsinformatieblad wordt verstrekt te helpen om veilige en milieuvriendelijke afvalbeheersopties vast te stellen die in overeenstemming zijn met de vereisten van Richtlijn 2008/98/EG van het Europees Parlement en de Raad ( 40 ). De informatie in rubriek 8 moet worden aangevuld met relevante informatie voor de veiligheid van personen die het afval verwijderen of verwerken.
Indien een chemischeveiligheidsrapport vereist is en een analyse van de afvalfase is uitgevoerd, moet de informatie over afvalbeheermaatregelen overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
13.1. Afvalverwerkingsmethoden
Dit punt van het veiligheidsinformatieblad:
```


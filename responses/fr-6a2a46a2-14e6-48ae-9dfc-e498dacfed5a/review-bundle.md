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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.5,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3

- inputSha256: `27c9b88601e89cdd1ee17309b57d042c0a7bf755eced6c5499bca2cf065d954a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-9c882505038fc60521b4c28c (context), eu-reach-regulation-1907-2006/p-d3577b4ca0b9a45932bc6a66 (cited), eu-reach-regulation-1907-2006/p-cba08d1badd0503cace5f551 (cited), eu-reach-regulation-1907-2006/p-736cec6fbf22529b53010540 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3","kind":"obligation","title":"REACH Annex II 8.1.1: the safety data sheet lists the national occupational and biological limit values and their legal basis","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"Indien beschikbaar moeten voor de stof of voor elk van de stoffen in het mengsel de volgende nationale grenswaarden, alsook de rechtsgrondslag van elk van die grenswaarden, worden vermeld die momenteel van toepassing zijn in de lidstaat waar het veiligheidsinformatieblad wordt verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"Bij de vermelding van de grenswaarden voor beroepsmatige blootstelling moet de in rubriek 3 gespecificeerde chemische identiteit worden gebruikt."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie voor beroepsmatige blootstelling overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU van de Commissie ( 37 );"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie overeenkomstig Richtlijn 2004/37/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"alle andere nationale grenswaarden voor beroepsmatige blootstelling;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cba08d1badd0503cace5f551","quote":"de nationale biologische grenswaarden die overeenstemmen met de biologische grenswaarden van de Unie overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cba08d1badd0503cace5f551","quote":"alle andere nationale biologische grenswaarden."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Must list, where available, for the substance or for each of the substances in the mixture, the national limit values currently applicable in the Member State where the safety data sheet is provided, together with the legal basis of each: (1) national occupational exposure limit values corresponding to Union limit values under Directive 98/24/EC, with the notations; (2) those corresponding to Union limit values under Directive 2004/37/EC, with the notations; (3) any other national occupational exposure limit values; (4) national biological limit values corresponding to Union biological limit values under Directive 98/24/EC, with the notations; (5) any other national biological limit values. For occupational exposure limit values, the chemical identity specified in section 3 must be used.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Only limit values that are available and currently apply in the Member State where the safety data sheet is provided.","evidenceIds":["e1"]},{"text":"The notations are those referred to in Article 2(3) of Commission Decision 2014/113/EU.","evidenceIds":["e3","e4","e6"]}],"limitations":["No Belgian limit value is stated or implied; the values and their legal basis must be read in current Belgian law. Sections 8.1.2 to 8.1.5 (monitoring procedures, air contaminants formed in use, DNEL/PNEC, control banding) are separate requirements.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e8","e9"],"note":"The quoted text of REACH Annex II, point 8.1.1, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf

- inputSha256: `3663b5094404a42b3764ba582d3d48ff97e2192b6227b75614a54e3c01569355`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6ad8524fd6d2f9c172137e73 (context), eu-reach-regulation-1907-2006/p-c939ee6f4edc8b3a02b1ec53 (cited), eu-reach-regulation-1907-2006/p-a25f947f21e858f15809e8e1 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf","kind":"obligation","title":"REACH Annex II 7.1.1 — safe handling recommendations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c939ee6f4edc8b3a02b1ec53","quote":"voor het veilig hanteren van de stof of het mengsel, zoals insluiting en maatregelen ter voorkoming van brand en van aerosol- en stofvorming;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c939ee6f4edc8b3a02b1ec53","quote":"om het hanteren van incompatibele stoffen of mengsels te voorkomen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c939ee6f4edc8b3a02b1ec53","quote":"om de aandacht te vestigen op activiteiten en omstandigheden die nieuwe risico’s opleveren door een wijziging van de eigenschappen van de stof of het mengsel, en op passende tegenmaatregelen, en"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c939ee6f4edc8b3a02b1ec53","quote":"om het vrijkomen van de stof of het mengsel in het milieu te beperken en bijvoorbeeld te voorkomen dat het product wordt geloosd of in afvoerkanalen terechtkomt."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Give specific recommendations on safe handling, incompatibilities, newly arising risks and environmental release prevention.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Do not infer substance-specific measures from this general content provision; read the actual product SDS.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e5","e6"],"note":"The quoted text of REACH Annex II, point 7.1.1, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8613ef7f-5e55-465e-9675-d79d41c2aacf

- inputSha256: `ed4249dfcbe76e4e0e316a74ed545ef9f5bf97a724d514e5dafd04b49396a749`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0f63a696e13edbd75bad9733 (context), eu-reach-regulation-1907-2006/p-f2bc2a893a5cdad158f2fcfe (cited), eu-reach-regulation-1907-2006/p-ddff64ab5f22c70599bf65e7 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8613ef7f-5e55-465e-9675-d79d41c2aacf","kind":"obligation","title":"REACH Annex XVII entry 47: reducer packaging and storage information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f2bc2a893a5cdad158f2fcfe","quote":"Als er reductiemiddelen worden gebruikt, zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van cement en cementhoudende mengsels zichtbaar, leesbaar en onuitwisbaar informatie wordt vermeld over de verpakkingsdatum, de opslagomstandigheden en de opslagperiode waarbinnen de activiteit van het reductiemiddel gehandhaafd blijft en waarbinnen het gehalte oplosbaar chroom(VI) onder de in punt 1 vermelde limiet blijft"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f2bc2a893a5cdad158f2fcfe","quote":"De punten 1 en 2 gelden niet voor het in de handel brengen en het gebruik in gecontroleerde, gesloten en volledig geautomatiseerde processen waarin cement en cementhoudende mengsels alleen door machines worden behandeld en er geen kans op huidcontact bestaat."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009\nL 164\n7\n26.6.2009"}],"actor":{"text":"Cement or cement-mixture suppliers using reducing agents.","evidenceIds":["e1"]},"action":{"text":"Provide visible, legible and indelible packaging date, storage conditions and effective storage period on the packaging.","evidenceIds":["e1"]},"conditions":[{"text":"Reducing agents are used.","evidenceIds":["e1"]}],"exceptions":[{"text":"Controlled, closed, fully automated processes with machine-only handling and no possibility of skin contact.","evidenceIds":["e2"]}],"timing":[{"text":"Before placing on the market.","evidenceIds":["e1"]}],"limitations":["Entry 47 points 2–3. Potential inventory evidence and expiry warning; expiry itself does not prove a measured exceedance.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e3","e4"],"note":"The quoted text of entry 47 points 2 and 3 comes from Regulation (EC) No 552/2009, published on 26 June 2009. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. The later additions to entry 47 (points 4 to 7) are not used in this record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-89409f44-e6ed-4f7f-b503-8043ca60f2ad

- inputSha256: `5d69afb1212d379cbed0b9ec4e849e06d6e2551a52cc1dcf45adab66c793020f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (context), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (cited), eu-reach-regulation-1907-2006/p-593c7573af2755d518f22e1a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89409f44-e6ed-4f7f-b503-8043ca60f2ad","kind":"obligation","title":"REACH Annex XVII entry 65: downstream cellulose insulation loading","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"Een downstreamgebruiker van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet ervoor zorgen dat de door de leverancier meegedeelde maximaal toelaatbare belasting niet wordt overschreden."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"Bij wijze van uitzondering is punt 1 niet van toepassing op het in de handel brengen van isolerende mengsels van cellulose die uitsluitend bestemd zijn voor de productie van isolerende voorwerpen van cellulose, of op het gebruik van die mengsels bij de productie van isolerende voorwerpen van cellulose."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"Mogen na 14 juli 2018 niet meer in de handel worden gebracht of worden gebruikt in isolerende mengsels van cellulose of isolerende voorwerpen van cellulose"}],"actor":{"text":"Downstream user of cellulose insulating mixtures containing inorganic ammonium salts.","evidenceIds":["e1"]},"action":{"text":"Ensure the maximum loading communicated by the supplier is not exceeded.","evidenceIds":["e1"]},"exceptions":[{"text":"The point 2 manufacturing exception applies to mixtures exclusively destined for production of insulating articles.","evidenceIds":["e2"]}],"limitations":["Entry 65 points 1–2. Potential installation planning/evidence use; supplier-specific thickness and density, not a universal numeric maximum.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-07-15","evidenceIds":["e3"],"note":"First day after 14 July 2018, the date in the first paragraph of entry 65 point 1. The duty of the downstream user in the third paragraph has no date of its own and may have applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840

- inputSha256: `d7e3b69d3a204e67f9ef0d6318772849157a2c8c1dea71172f5c0f4218846b99`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context), eu-reach-regulation-1907-2006/p-f70fd7dd5ed4571056025155 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (cited), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (context), eu-reach-regulation-1907-2006/p-f7d0ff5a24ec10770444ee74 (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (cited), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (context), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (cited), eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840","kind":"prohibition","title":"REACH Article 67(1): restricted substances may be manufactured, marketed or used only under the Annex XVII conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„onderzoek en ontwikkeling gericht op producten en procedés”: elke wetenschappelijke ontwikkeling in verband met de ontwikkeling van een product, de verdere ontwikkeling van een stof, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, waarbij proefinstallaties of productie-experimenten worden gebruikt om het productieprocedé te ontwikkelen en/of de toepassingsgebieden van de stof te testen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"Deze verordening is niet van toepassing op:"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"radioactieve stoffen die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996 tot vaststelling van de basisnormen voor de bescherming van de gezondheid der bevolking en der werkers tegen de aan ioniserende straling verbonden gevaren ( 1 ) vallen;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, die onder douanetoezicht vallen, tenzij zij worden bewerkt of verwerkt, en stoffen die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"niet-geïsoleerde tussenproducten;"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"het vervoer van gevaarlijke stoffen en gevaarlijke stoffen in gevaarlijke ►M3 mengsels ◄ per spoor, over de weg, over de binnenwateren, over zee of door de lucht."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"Afvalstoffen, als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad ( 2 ), zijn geen stof, ►M3 mengsel ◄ of voorwerp in de zin van artikel 3 van deze verordening."},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5adebb275318e06f624dcbf1","quote":"Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009."}],"actor":{"text":"Actor manufacturing, placing on the market or using a substance, mixture or article covered by Annex XVII.","evidenceIds":["e1","e2"]},"action":{"text":"Must not manufacture, place on the market or use a substance on its own, in a mixture or in an article for which Annex XVII contains a restriction, unless the conditions of that restriction are met.","evidenceIds":["e1"]},"conditions":[{"text":"An Annex XVII restriction covers the substance, mixture or article and activity.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Scientific research and development: the prohibition does not apply to the manufacture, placing on the market or use of a substance in scientific research and development, defined in Article 3(23) as scientific experimentation, analysis or chemical research carried out under controlled conditions in a volume of less than 1 tonne per year. Exactly 1 tonne or more is outside the definition.","evidenceIds":["e2","e3"]},{"text":"Product and process orientated research and development (Article 3(22)) is a different category: it is exempt only if Annex XVII says so for the restriction, and up to the maximum exempted quantity specified there.","evidenceIds":["e4","e5"]},{"text":"Cosmetic products (Article 67(2)): paragraph 1 does not apply to the use of substances in cosmetic products as defined in Directive 76/768/EEC, with regard to restrictions addressing risks to human health within the scope of that directive. Other restrictions still apply.","evidenceIds":["e6"]},{"text":"The Regulation as a whole does not apply to radioactive substances within the scope of Directive 96/29/Euratom, substances under customs supervision under the conditions of Article 2(1)(b), non-isolated intermediates, and the carriage of dangerous substances; waste is not a substance, mixture or article under Article 3.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Not a universal ban: the scope, concentration limits, dates and derogations of the individual Annex XVII entry decide what is allowed and must be read for each case. Article 67(3), on stricter national restrictions until 1 June 2013, is historical and not a current permission. Directives 76/768/EEC, 96/29/Euratom and 2006/12/EC are cited as in the archived text; whether later acts replace these references is not established here.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-06-01","evidenceIds":["e13"],"note":"Title VIII, with Art. 67, and Annex XVII apply from 1 June 2009 (Art. 141(4) of REACH). The word \"mixture\", from Regulation (EC) No 1272/2008, was in the text before that day. Each Annex XVII entry has its own start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40

- inputSha256: `a2d2dbf67f19294ed75e3dc5ecbe86aeee1cd3b7f38633fdd24b3d8aa3cd1ad1`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e571e655b5e613a0a76d0342 (context), eu-reach-regulation-1907-2006/p-687c240e00982f442c81be8f (cited), eu-reach-regulation-1907-2006/p-f4a2eef3daa1605daeeef493 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40","kind":"obligation","title":"REACH Article 38(3) — update notified information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c)."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user who has notified information under Article 38(1).","evidenceIds":["e1"]},"action":{"text":"Update the notified information when it changes.","evidenceIds":["e1"]},"conditions":[{"text":"Change in information previously notified under Article 38(1).","evidenceIds":["e1"]}],"exceptions":[{"text":"Article 38(5): reporting under paragraphs 1–4 is not required for a substance, on its own or in a mixture, used in quantities strictly below one tonne per year for the particular use, unless the downstream user relies on Article 37(4)(c). This exception does not itself create a reporting trigger.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"quantities":[{"text":"Less than one tonne of the substance per year for the particular use; exactly one tonne is outside this exemption. Distinguish from the total annual use test in Article 37(4)(c).","evidenceIds":["e2","e3"]}],"limitations":["The update duty is without delay when information reported under Article 38(1) changes; the six-month Article 39(2) period is not a new grace period for each change. Article 38(5) applies.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e4","e5","e6","e7"],"note":"Latest start among the parts this record uses, for Art. 38(3) and (5): the word \"mixture\" in REACH replaced \"preparation\" when Regulation (EC) No 1272/2008 entered into force (its Art. 57(11)). That day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62). Title V of REACH applies since 1 June 2008 (Art. 141(2)) with the earlier word."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0

- inputSha256: `275ce1db264b904c186bc01b98f4d4e2ca734029b77099fb6b0bbe8648ab777c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-9be3363dd05755b17675254b (context), eu-reach-regulation-1907-2006/p-17fc624d2181093bdd0ed8bf (cited), eu-reach-regulation-1907-2006/p-1d43dce2ec12f915245c30ae (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0","kind":"exception","title":"REACH Article 56(6)(a) — concentration-based authorisation exception","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-17fc624d2181093bdd0ed8bf","quote":"De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen wanneer zij aanwezig zijn in"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-17fc624d2181093bdd0ed8bf","quote":"onder een concentratiegrens van 0,1 gewichtsprocent (g/g), wat betreft de stoffen bedoeld in artikel 57, onder d), e) en f);"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"User of a mixture containing a substance within Article 57(d), (e) or (f).","evidenceIds":["e1","e2"]},"action":{"text":"Recognise the stated exception to Article 56(1) and (2) below the concentration threshold.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Substance present in a mixture below 0.1% by weight; within Article 57(d), (e) or (f).","evidenceIds":["e1","e2"]}],"limitations":["Strictly below 0.1% by weight. Verify substance identity and Annex XIV entry; distinguish authorisation exemption from Annex XVII restrictions, SDS or other obligations.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e3","e4","e5","e6"],"note":"Latest start among the parts this record uses, for Art. 56(6)(a): the word \"mixture\" in REACH replaced \"preparation\" when Regulation (EC) No 1272/2008 entered into force (its Art. 57(11)). That day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62). Title VII of REACH applies since 1 June 2008 (Art. 141(2)) with the earlier word."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f4f2de0-3c5d-4fc6-873c-ce41b580a430

- inputSha256: `1f78a425f239b68c3221c82af5cd890c8392fca6427273aa134b5cbf570d465c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ccac7937966882ee11c6cfd9 (context), eu-reach-regulation-1907-2006/p-f0bbf8f74fd1c0b2606ad83a (cited), eu-reach-regulation-1907-2006/p-57d42c3879418cbfc643f090 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-86844130c77ac24acab99947 (context), eu-reach-regulation-1907-2006/p-95370cce49b26c6ff0ebc545 (cited), eu-reach-regulation-1907-2006/p-85390c20401b48f538e5796e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f4f2de0-3c5d-4fc6-873c-ce41b580a430","kind":"prohibition","title":"REACH Annex XVII entry 5: benzene concentration restriction","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f0bbf8f74fd1c0b2606ad83a","quote":"5. Benzeen"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f0bbf8f74fd1c0b2606ad83a","quote":"als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f0bbf8f74fd1c0b2606ad83a","quote":"Mag niet in de handel worden gebracht of worden gebruikt:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f0bbf8f74fd1c0b2606ad83a","quote":"Punt 3 is echter niet van toepassing op:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f0bbf8f74fd1c0b2606ad83a","quote":"brandstoffen die onder Richtlijn 98/70/EG vallen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f0bbf8f74fd1c0b2606ad83a","quote":"stoffen en mengsels die bestemd zijn om te worden gebruikt in industriële procedés waarbij geen grotere benzeenemissie kan plaatsvinden dan is voorzien in de bestaande wetgeving;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f0bbf8f74fd1c0b2606ad83a","quote":"aardgas dat voor consumenten in de handel wordt gebracht, voor zover de concentratie aan benzeen lager blijft dan 0,1 volumeprocent."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f0bbf8f74fd1c0b2606ad83a","quote":"als stof,"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-95370cce49b26c6ff0ebc545","quote":"VERORDENING (EU) 2015/1494 VAN DE COMMISSIE van 4 september 2015\nL 233\n2\n5.9.2015"}],"actor":{"text":"Suppliers and users of benzene.","evidenceIds":["e1","e3"]},"action":{"text":"Do not place benzene on the market or use it as specified in point 3 unless a point 4 exception applies.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Benzene as a substance in its own right OR as a constituent of another substance or mixture at 0.1% by weight or more.","evidenceIds":["e8","e2"]}],"exceptions":[{"text":"Fuels covered by Directive 98/70/EC.","evidenceIds":["e4","e5"]},{"text":"Substances and mixtures intended for industrial processes in which benzene emissions cannot exceed the quantities prescribed by existing legislation.","evidenceIds":["e4","e6"]},{"text":"Natural gas placed on the market for consumers with benzene concentration strictly below 0.1% by volume.","evidenceIds":["e4","e7"]}],"quantities":[{"text":"At least 0.1% by weight for the constituent restriction.","evidenceIds":["e2"]}],"limitations":["Entry 5 points 3–4. Distinguish neat benzene from the constituent threshold and volume-based natural gas exception. Separate toy rules not captured. Do not equate exemption from this restriction with compliance with other chemical or worker protection duties.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e9","e10"],"note":"The latest part of entry 5 used here, the natural gas exception of point 4(c), comes from Regulation (EU) 2015/1494, published on 5 September 2015. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. The rest of the entry is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a31fb8f7-d62e-474d-b332-058875cce97e

- inputSha256: `5d8996a053e6b95df7bad0025167f96f3d6ebcf047ba916358ab5b401242d329`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-56721f2f6e8cffef9b854e03 (context), eu-reach-regulation-1907-2006/p-0f0f6b65c52d6a87c784c69e (cited), eu-reach-regulation-1907-2006/p-144381ed03410f5cc6d27142 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-3f4ed0d3b57648421ff58c8d (context), eu-reach-regulation-1907-2006/p-8c3c2055c948567a902a0944 (cited), eu-reach-regulation-1907-2006/p-93a605ad9413e7036052c1d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a31fb8f7-d62e-474d-b332-058875cce97e","kind":"prohibition","title":"REACH Annex XVII entry 16: the two listed lead carbonates may not be placed on the market or used when intended for use as paint","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f0f6b65c52d6a87c784c69e","quote":"Loodcarbonaten:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f0f6b65c52d6a87c784c69e","quote":"Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f0f6b65c52d6a87c784c69e","quote":"De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f0f6b65c52d6a87c784c69e","quote":"a) neutraal watervrij loodcarbonaat (PbCO3)\nCAS-nr. 598-63-0\nEG-nr. 209-943-4\nb) triloodbis(carbonaat)dihydroxide 2Pb CO3-Pb(OH)2\nCAS-nr. 1319-46-6\nEG-nr. 215-290-6"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f0f6b65c52d6a87c784c69e","quote":"De lidstaten die van deze afwijking gebruikmaken, stellen de Commissie daarvan in kennis."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8c3c2055c948567a902a0944","quote":"VERORDENING (EU) Nr. 126/2013 VAN DE COMMISSIE van 13 februari 2013\nL 43\n24\n14.2.2013"}],"actor":{"text":"Anyone placing on the market or using the two lead carbonates listed in entry 16.","evidenceIds":["e1","e2","e4"]},"action":{"text":"May not place the listed lead carbonates on the market or use them, as substances or in mixtures, where the substance or mixture is intended for use as paint.","evidenceIds":["e2"]},"conditions":[{"text":"The substance is one of the two listed: (a) neutral anhydrous lead carbonate (PbCO3), CAS 598-63-0, EC 209-943-4; or (b) trilead bis(carbonate) dihydroxide (2PbCO3-Pb(OH)2), CAS 1319-46-6, EC 215-290-6.","evidenceIds":["e1","e4"]},{"text":"The substance or mixture is intended for use as paint. The entry states no minimum concentration.","evidenceIds":["e2"]}],"exceptions":[{"text":"A Member State may, in accordance with ILO Convention No 13, permit on its territory the use of the substance or mixture for restoring and maintaining works of art and historic buildings and their interiors, and the placing on the market for such use. A Member State that uses this derogation informs the Commission. Heritage work is therefore not exempt without a national permission.","evidenceIds":["e3","e5"]}],"limitations":["Entry 16. Whether Belgium has given and notified such a permission is unknown: no Belgian measure under this derogation was found in the archive, and ILO Convention No 13 is not archived. Other lead compounds are outside entry 16; entry 17 covers lead sulphates.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e6","e7"],"note":"The latest part of entry 16 used here, the national derogation for works of art and historic buildings, comes from Regulation (EU) No 126/2013, published on 14 February 2013. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. The ban itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a6570a3b-f524-4bdb-986e-df85724117b2

- inputSha256: `fca1d1dc52d3ecc9ceada37aea2536776ba6dc1af0adb3e271bdf418dc47dfaf`
- dependencyDigests: `{"lk-54064f41-fc07-42bf-846c-e504093c493b": "f595a4c8d2495fd4f3191e5f3c1d9885faf88337b302efdcdb066db09d02a05d"}`
- passages: eu-reach-regulation-1907-2006/p-a0f963365c88c55c17502809 (context), eu-reach-regulation-1907-2006/p-c835b1fff3ba2f0aa2765241 (cited), eu-reach-regulation-1907-2006/p-7cf62e260b673fc8fcd2b1e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6570a3b-f524-4bdb-986e-df85724117b2","kind":"exception","title":"REACH Annex XVII entry 77 point 1(c) and (d): the formaldehyde emission limits do not apply to certain articles used outside the building envelope or intended only for industrial or professional use","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"De eerste alinea is niet van toepassing op:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"1. Mogen na 6 augustus 2026 niet in de handel worden gebracht in voorwerpen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde die uit die voorwerpen vrijkomt hoger is dan:"}],"actor":{"text":"Anyone placing articles on the market to whom the entry 77 point 1 restriction would otherwise apply.","evidenceIds":["e4","e3"]},"action":{"text":"The entry 77 point 1 formaldehyde restriction does not apply to an article that meets either exception (c) or exception (d). The two are alternatives: meeting one is enough.","evidenceIds":["e3","e1","e2"]},"conditions":[{"text":"EITHER exception (c), all of the following together: the article is in construction works, it is used only outside the building envelope and the vapour barrier, and no formaldehyde is released from it into indoor air.","evidenceIds":["e3","e1"]},{"text":"OR exception (d): the article is intended only for industrial or professional use, and the formaldehyde it releases does not lead to exposure of the general public under foreseeable conditions of use.","evidenceIds":["e3","e2"]}],"limitations":["Entry 77 point 1(c)–(d) exceptions. No blanket exemption for construction materials or contractors: failing one exception does not rule out the other, and an unknown fact does not satisfy either. Verify intended installation and actual release conditions, and other applicable rules.","Point 1 lists ten exceptions; the full list is in lk-54064f41-fc07-42bf-846c-e504093c493b, which also states (c) and (d). This record is kept unsplit as the detailed reading of the two exceptions most relevant to construction articles, so that no further duplicate records are created.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-54064f41-fc07-42bf-846c-e504093c493b","evidenceIds":["e3","e1","e2"],"note":"Point 1(c) and (d) each take articles out of the entry 77 point 1 restriction."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-07","evidenceIds":["e4"],"note":"First day after 6 August 2026, when the restriction from which these exceptions derogate starts to apply (entry 77 point 1)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a6b0f73e-d5a8-4efb-9480-5b271b139872

- inputSha256: `1aab59ccbf483d90604f8ce6a5406c794d511c20b77bb27b2f81ceb151f386e9`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (cited), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (context), eu-clp-regulation-1272-2008/p-3cd9bb09d59659049b69704d (context), eu-clp-regulation-1272-2008/p-3b756b376540ea2314d4a727 (cited), eu-clp-regulation-1272-2008/p-533c4bf280d2c64e3ed39a0a (cited), eu-clp-regulation-1272-2008/p-01117a3835d78b13debedc44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6b0f73e-d5a8-4efb-9480-5b271b139872","kind":"obligation","title":"REACH Article 31(1)(a): the supplier provides a safety data sheet for a hazardous substance or mixture","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"Het bepaalde in titel IV is niet van toepassing op de volgende voor de eindgebruiker bestemde ►M3 mengsels ◄ in afgewerkte vorm:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"geneesmiddelen voor menselijk en diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004 en Richtlijn 2001/82/EG vallen en die gedefinieerd zijn in Richtlijn 2001/83/EG;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"medische hulpmiddelen die binnendringend zijn of in direct contact komen met het lichaam, voor zover er communautaire voorschriften voor de indeling en kenmerking van gevaarlijke stoffen en ►M3 mengsels ◄ voorhanden zijn die eenzelfde niveau van informatie en bescherming verzekeren als Richtlijn 1999/45/EG;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"in levensmiddelen of veevoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3b756b376540ea2314d4a727","quote":"Verordening (EG) nr. 1907/2006 zal met ingang van 1 juni 2015 als volgt gewijzigd worden:"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-533c4bf280d2c64e3ed39a0a","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels"}],"actor":{"text":"Supplier of a substance or mixture classified as hazardous under CLP.","evidenceIds":["e1","e2"]},"action":{"text":"Must provide the recipient of the substance or mixture with a safety data sheet compiled in accordance with Annex II.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Substance or mixture meets CLP hazardous classification criteria.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Article 2(6): Title IV, which contains Articles 31 to 36, does not apply to the following mixtures in the finished state intended for the final user: medicinal products for human or veterinary use; cosmetic products; medical devices that are invasive or used in direct contact with the body, in so far as Community rules on classification and labelling ensure the same level of information and protection; and food or feedingstuffs, each within the legislation named there.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Article 31(4): no SDS need be supplied for hazardous substances or mixtures offered or sold to the general public when sufficient accompanying information enables necessary protection of health, safety and the environment, unless a downstream user or distributor requests the SDS.","evidenceIds":["e3"]}],"limitations":["Do not infer that a construction company must receive an SDS automatically when the public-sale exception applies; a request by a downstream user or distributor defeats that exception. CLP classification must be checked. Article 31(1)(b) and (c) and the request-based Article 31(3) are separate triggers with their own records and are not limited by this record. The Article 2(6) list covers finished mixtures for the final user only, not substances on their own.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e9","e10"],"note":"Start of the present Art. 31(1)(a) and 31(4) of REACH, set by Art. 59(2) of Regulation (EC) No 1272/2008 with effect from 1 June 2015. Earlier wordings, tied to Directive 1999/45/EC for mixtures, applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aa8a2f5c-b852-4d29-a8bc-09118ab047e9

- inputSha256: `577705ac2fd6da5a3eb46badb8288b198c55dd6aff584ec686733d24e453f311`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0e4b6e673b317d4aebb66fb7 (context), eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (cited), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aa8a2f5c-b852-4d29-a8bc-09118ab047e9","kind":"obligation","title":"REACH Annex XVII entry 80: DMAC exposure management after 23 December 2026","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f7cef38ac2831358a42b610","quote":"Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f7cef38ac2831358a42b610","quote":"In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 23 juni 2029 van toepassing op het in de handel brengen voor gebruik of op het gebruik als oplosmiddel bij de vervaardiging van synthetische of kunstmatige vezels."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f7cef38ac2831358a42b610","quote":"13 mg/m3 voor langetermijnblootstelling via inademing en 1,8 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid"}],"actor":{"text":"DMAC manufacturers and downstream users.","evidenceIds":["e1"]},"action":{"text":"Implement appropriate risk management measures and operational conditions so that workers' long-term inhalation and dermal exposure remains strictly below the paragraph 1 DNELs.","evidenceIds":["e1","e3"]},"conditions":[{"text":"DMAC as such, constituent or in mixtures at concentration at least 0.3%.","evidenceIds":["e1"]}],"exceptions":[{"text":"Solvent use in manufacturing synthetic or artificial fibres has transition from 23 June 2029.","evidenceIds":["e2"]}],"timing":[{"text":"After 23 December 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Inhalation DNEL: 13 mg/m³; exposure must be below this value.","evidenceIds":["e1","e3"]},{"text":"Dermal DNEL: 1.8 mg/kg body weight/day; exposure must be below this value.","evidenceIds":["e1","e3"]}],"limitations":["Entry 80 paragraphs 2–3 read with paragraph 1, Regulation (EU) 2025/1090. Fibre-manufacturing solvent-use transition is specific, not a general exemption. Paragraph 1 imposes separate documentation duties. No blanket ban; verify applicable worker protection and SDS obligations.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-24","evidenceIds":["e1"],"note":"First day after 23 December 2026: entry 80 point 2 applies \"after 23 December 2026\". For use as a solvent in making synthetic or artificial fibres it applies from 23 June 2029 (point 3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7

- inputSha256: `5363e4404ab229057052b917a1fb58b2009d0e64facb4499883c902fea3c3eb6`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-81bb997819a7f96ab48ebc8f (context), eu-reach-regulation-1907-2006/p-34dc636b313514263b5e8708 (cited), eu-reach-regulation-1907-2006/p-ccac7937966882ee11c6cfd9 (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context), eu-reach-regulation-1907-2006/p-f70fd7dd5ed4571056025155 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (cited), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7","kind":"prohibition","title":"REACH Annex XVII entry 2: vinyl chloride may not be used as aerosol propellant, and aerosols containing it as propellant may not be placed on the market","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Mag niet worden gebruikt als drijfgas in spuitbussen voor welk gebruik dan ook."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Spuitbussen die de stof als drijfgas bevatten, mogen niet in de handel worden gebracht."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"2. Chlooretheen (vinylchloride)"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"CAS-nr. 75-01-4"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"EG-nr. 200-831-0"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Voor stoffen die in deze bijlage zijn opgenomen omdat hiervoor beperkingen waren vastgesteld in Richtlijn 76/769/EEG (de vermeldingen 1 tot en met 58) gelden de beperkingen niet voor de opslag, bewaring, behandeling, overbrenging in recipiënten of overbrenging van de ene recipiënt naar de andere van die stoffen met het oog op uitvoer, tenzij de vervaardiging van die stoffen verboden is."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009\nL 164\n7\n26.6.2009"}],"actor":{"text":"Any person who uses vinyl chloride as an aerosol propellant or places aerosol dispensers containing it as propellant on the market.","evidenceIds":["e1","e2"]},"action":{"text":"Must not use vinyl chloride as propellant in aerosols for any use. Must not place on the market aerosol dispensers that contain vinyl chloride as propellant.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Substance: chloroethene (vinyl chloride), CAS No 75-01-4, EC No 200-831-0, in the function of aerosol propellant. The entry does not restrict PVC or other uses of vinyl chloride.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Scientific research and development (Article 67(1)): the restriction does not apply to the manufacture, placing on the market or use of a substance in scientific research and development, which Article 3(23) defines as scientific experimentation, analysis or chemical research carried out under controlled conditions in a volume of less than 1 tonne per year.","evidenceIds":["e7","e8"]},{"text":"Export handling (introduction to Annex XVII, entries 1 to 58): the restrictions do not apply to storage, keeping, treatment, filling into containers or transfer from one container to another of these substances for export, unless manufacture of the substances is prohibited. This does not permit use as a propellant or placing such aerosols on the market.","evidenceIds":["e6"]},{"text":"Cosmetic products (Article 67(2)): paragraph 1 does not apply to the use of substances in cosmetic products as defined in Directive 76/768/EEC, with regard to restrictions addressing risks to human health within the scope of that directive.","evidenceIds":["e10"]},{"text":"Product and process orientated research and development is exempt only if Annex XVII says so and up to the maximum quantity it specifies; entry 2 as archived contains no such exemption.","evidenceIds":["e9","e1","e2"]}],"limitations":["Annex XVII entry 2 only. The two prohibitions (use, and placing on the market) share the same substance and propellant condition. The general exclusions of Article 2 were not assessed for this entry. This does not prohibit every use of PVC or vinyl-containing products. Directive 76/768/EEC is cited as in the archived text; whether a later act replaces that reference is not established here.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e11","e12"],"note":"The quoted text of entry 2 and of the introduction to Annex XVII comes from Regulation (EC) No 552/2009, published on 26 June 2009. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. Art. 67, also quoted, applies from 1 June 2009."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-acfabdc2-e8bf-4693-809e-56c566168a60

- inputSha256: `c88713c9d0170ed9075e321e419166c92ae0b0819ff94466fc1988ac33f99cb6`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-512d94607573df79108bb092 (context), eu-reach-regulation-1907-2006/p-ed4bf9216d9c5365b9f37521 (cited), eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-acfabdc2-e8bf-4693-809e-56c566168a60","kind":"reference","title":"REACH Annex II 0.1.1 — safety data sheet compilation scope","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ed4bf9216d9c5365b9f37521","quote":"Deze bijlage bevat de voorschriften die de leverancier moet naleven bij de samenstelling van een veiligheidsinformatieblad dat overeenkomstig artikel 31 voor een stof of een mengsel wordt verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet under Article 31.","evidenceIds":["e1"]},"action":{"text":"Apply Annex II compilation requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Safety data sheet supplied for a substance or mixture pursuant to Article 31.","evidenceIds":["e1"]}],"limitations":["Annex II introduction; it does not by itself trigger a requirement to supply a sheet. The index's Article 135 label is not the legal citation.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e2","e3"],"note":"The quoted text of REACH Annex II, point 0.1.1, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-af8590e1-9200-46a6-96c3-7a48efbc7408

- inputSha256: `fe9873baaa2a91bdd0faf6baba471317990ae7df9a1d4c60ebbe0998eade8a83`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7fe55389d1d51e7658e7c662 (context), eu-reach-regulation-1907-2006/p-9be3363dd05755b17675254b (cited), eu-reach-regulation-1907-2006/p-17fc624d2181093bdd0ed8bf (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af8590e1-9200-46a6-96c3-7a48efbc7408","kind":"exception","title":"REACH Article 56(2) — upstream authorisation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9be3363dd05755b17675254b","quote":"Een downstreamgebruiker mag een stof die aan de in lid 1 vermelde criteria voldoet gebruiken mits het gebruik voldoet aan de voorwaarden van een voor dat gebruik aan een actor eerder in de toeleveringsketen verleende autorisatie."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user of a substance covered by Article 56(1).","evidenceIds":["e1"]},"action":{"text":"May use the substance under an upstream actor's authorisation.","evidenceIds":["e1"]},"conditions":[{"text":"Authorisation was granted to an upstream actor for the specific use and all its conditions are met.","evidenceIds":["e1"]}],"limitations":["Check Annex XIV entry, use scope, authorisation validity and Article 66 notification separately; no blanket authorisation for the company.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e2"],"note":"Title VII of REACH applies from 1 June 2008 (Art. 141(2)). Art. 56(2) carries no later amendment marker in the archived consolidation. An authorisation can be needed only from the date that Annex XIV sets for the substance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-9c882505038fc60521b4c28c (context by lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3)

```text
b)
Maatregelen voor het beheersen van de gevolgen van:
i)
weersomstandigheden;
ii)
omgevingsdruk;
iii)
temperatuur;
iv)
zonlicht;
v)
vochtgehalte, en
vi)
trillingen;
c)
Hoe de stof of het mengsel intact te houden door gebruik te maken van:
i)
stabilisatoren, en
ii)
antioxidanten;
```

### eu-reach-regulation-1907-2006 p-d3577b4ca0b9a45932bc6a66 (cited by lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3)

```text
d)
Ander advies zoals:
i)
ventilatievereisten;
ii)
specifieke ontwerpen voor opslagruimten of -vaten (inclusief tussenschotten en ventilatie);
iii)
indien relevant, maximale hoeveelheid die in bepaalde omstandigheden mag worden opgeslagen, en
iv)
compatibele verpakkingen.
7.3. Specifiek eindgebruik
Voor stoffen en mengsels die voor specifiek eindgebruik zijn ontworpen, moeten gedetailleerde en praktische aanbevelingen worden geformuleerd voor het in punt 1.2 bedoelde geïdentificeerde gebruik. Indien een blootstellingsscenario is bijgevoegd, kan daarnaar worden verwezen; zo niet moet de informatie overeenkomstig de punten 7.1 en 7.2 worden verstrekt. Indien een actor in de toeleveringsketen voor het mengsel een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat het veiligheidsinformatieblad en de blootstellingsscenario’s overeenkomen met het chemischeveiligheidsrapport voor het mengsel in plaats van met de chemischeveiligheidsrapporten voor elke stof in het mengsel. Wanneer er specifieke richtsnoeren voor de industrie of de sector bestaan, kan daarnaar in detail worden verwezen (met vermelding van de bron en de datum van afgifte van de richtsnoeren).
8. RUBRIEK 8: Maatregelen ter beheersing van blootstelling/persoonlijke bescherming
In deze rubriek van het veiligheidsinformatieblad moeten de toepasselijke grenswaarden voor beroepsmatige blootstelling en de nodige risicobeheersingsmaatregelen worden beschreven.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in deze rubriek van het veiligheidsinformatieblad overeenstemmen met de informatie die in het chemischeveiligheidsrapport voor het geïdentificeerde gebruik is gegeven en met de blootstellingsscenario’s met de beschrijving van de risicobeheersing van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
8.1. Controleparameters
8.1.1. Indien beschikbaar moeten voor de stof of voor elk van de stoffen in het mengsel de volgende nationale grenswaarden, alsook de rechtsgrondslag van elk van die grenswaarden, worden vermeld die momenteel van toepassing zijn in de lidstaat waar het veiligheidsinformatieblad wordt verstrekt. Bij de vermelding van de grenswaarden voor beroepsmatige blootstelling moet de in rubriek 3 gespecificeerde chemische identiteit worden gebruikt.
8.1.1.1. de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie voor beroepsmatige blootstelling overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU van de Commissie ( 37 );
8.1.1.2. de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie overeenkomstig Richtlijn 2004/37/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;
8.1.1.3. alle andere nationale grenswaarden voor beroepsmatige blootstelling;
```

### eu-reach-regulation-1907-2006 p-cba08d1badd0503cace5f551 (cited by lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3)

```text
8.1.1.4. de nationale biologische grenswaarden die overeenstemmen met de biologische grenswaarden van de Unie overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;
8.1.1.5. alle andere nationale biologische grenswaarden.
8.1.2. Verstrek minstens voor de meest relevante stoffen informatie over de huidige aanbevolen monitoringprocedures.
8.1.3. Indien bij het beoogde gebruik van de stof of het mengsel luchtvervuilende stoffen worden gevormd, moeten daarvoor toepasselijke grenswaarden voor beroepsmatige blootstelling en/of biologische grenswaarden worden vermeld.
8.1.4. Indien een chemischeveiligheidsrapport vereist is, of een DNEL overeenkomstig punt 1.4 van bijlage I dan wel een PNEC overeenkomstig punt 3.3 van bijlage I beschikbaar is, moeten de relevante DNEL’s en PNEC’s voor de stof worden gegeven voor de blootstellingsscenario’s van het chemischeveiligheidsrapport die in de bijlage bij het veiligheidsinformatieblad zijn beschreven.
8.1.5. Indien de stoffen of mengsels voor beheersingsdoeleinden in groepen worden ingedeeld (“control banding”) om beslissingen te nemen over risicobeheersmaatregelen in verband met specifiek gebruik, moeten voldoende details worden verstrekt om een doeltreffend risicobeheer mogelijk te maken. De context en de beperkingen van de specifieke aanbeveling om de stoffen of mengsels voor beheersingsdoeleinden in groepen in te delen, moeten worden toegelicht.
8.2. Maatregelen ter beheersing van blootstelling
De informatie waarnaar in dit punt wordt gevraagd, moet worden verstrekt tenzij een blootstellingsscenario met die informatie bij het veiligheidsinformatieblad is gevoegd.
Wanneer de leverancier heeft afgezien van een test krachtens rubriek 3 van bijlage XI, moet hij de specifieke gebruiksomstandigheden vermelden die verantwoorden waarom van de test werd afgezien.
Wanneer een stof is geregistreerd als een (locatiegebonden of vervoerd) geïsoleerd tussenproduct, moet de leverancier verklaren dat dit veiligheidsinformatieblad in overeenstemming is met de specifieke voorwaarden die de registratie overeenkomstig artikel 17 of 18 rechtvaardigen.
8.2.1. Passende technische maatregelen
De beschrijving van passende maatregelen ter beheersing van blootstelling moet verband houden met het geïdentificeerde gebruik van de stof of het mengsel bedoeld in punt 1.2. Deze informatie moet volstaan om het de werkgever mogelijk te maken in voorkomend geval een beoordeling uit te voeren van het risico voor de veiligheid van de gezondheid van de werknemers ingevolge de aanwezigheid van de stof of het mengsel overeenkomstig de artikelen 4 tot en met 6 van Richtlijn 98/24/EG en de artikelen 3 tot en met 5 van Richtlijn 2004/37/EG.
Deze informatie moet een aanvulling vormen op de reeds in rubriek 7 verstrekte gegevens.
8.2.2. Individuele beschermingsmaatregelen, zoals persoonlijke beschermingsmiddelen
8.2.2.1. De informatie over het gebruik van persoonlijke beschermingsmiddelen moet in overeenstemming zijn met goede beroepsmatige hygiënepraktijken en samengaan met andere beheersingsmaatregelen, zoals technische maatregelen, ventilatie en isolatie. In voorkomend geval moet worden verwezen naar rubriek 5 voor specifiek advies inzake persoonlijke beschermingsmiddelen tegen vuur/chemische stoffen.
8.2.2.2. Rekening houdend met Verordening (EU) 2016/425 van het Europees Parlement en de Raad ( 38 ) en verwijzend naar de desbetreffende CEN-normen, moeten gedetailleerde specificaties worden verstrekt over welk beschermingsmiddel doeltreffende en geschikte bescherming biedt, zoals:
a)
Bescherming van de ogen/het gezicht
Het vereiste soort bescherming van de ogen/het gezicht moet worden vastgesteld op grond van het gevaar dat de stof of het mengsel inhoudt en van het risico van contact, zoals veiligheidsbrillen, veiligheidsstofbrillen, gezichtsschermen.
b)
```

### eu-reach-regulation-1907-2006 p-736cec6fbf22529b53010540 (context by lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3)

```text
Bescherming van de huid
i)
Bescherming van de handen
Specificeer — afhankelijk van het gevaar dat met de stof of het mengsel verbonden is en het risico van contact, alsook met betrekking tot de hoeveelheid en de duur van blootstelling van de huid — duidelijk het soort handschoenen dat bij het werken met de stof of het mengsel moet worden gedragen, met inbegrip van:
—
het soort materiaal en de dikte,
—
de typische of minimumdoorbraaktijd van het handschoenmateriaal.
Vermeld zo nodig extra maatregelen voor de bescherming van de handen.
ii)
Andere maatregelen
Specificeer, indien andere lichaamsdelen dan de handen moeten worden beschermd, het soort en de kwaliteit van de vereiste beschermingsmiddelen — zoals kaphandschoenen, laarzen, overalls — afhankelijk van de gevaren die met de stof of het mengsel verbonden zijn en het risico van contact.
Vermeld zo nodig extra maatregelen voor de bescherming van de huid en specifieke hygiënische maatregelen.
c)
Bescherming van de ademhalingswegen
Specificeer voor gassen, dampen, nevel of stof, afhankelijk van het gevaar en het risico van blootstelling, het soort te gebruiken beschermingsmiddel, zoals luchtzuiverende ademhalingstoestellen met vermelding van het eigenlijke zuiverende element (patroon of filterbus), doeltreffende deeltjesfilters en doeltreffende maskers, of onafhankelijke ademhalingsapparatuur.
d)
Thermische gevaren
Wanneer wordt vermeld dat voor materialen die een thermisch gevaar inhouden beschermingsmiddelen moeten worden gedragen, moet bijzondere aandacht worden besteed aan de constructie van het persoonlijke beschermingsmiddel.
8.2.3. Beheersing van milieublootstelling
```

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (cited by lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3, lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf, lk-8613ef7f-5e55-465e-9675-d79d41c2aacf, lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0, lk-9f4f2de0-3c5d-4fc6-873c-ce41b580a430, lk-a31fb8f7-d62e-474d-b332-058875cce97e, lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7, lk-acfabdc2-e8bf-4693-809e-56c566168a60)

```text
02006R1907 — NL — 22.06.2026 — 069.002
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
▼C1
VERORDENING (EG) Nr. 1907/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 18 december 2006
inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie
(Voor de EER relevante tekst)
▼B
(PB L 396 van 30.12.2006, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
M1
VERORDENING (EG) Nr. 1354/2007 VAN DE RAAD van 15 november 2007
L 304
1
22.11.2007
```

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (cited by lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3, lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf, lk-8613ef7f-5e55-465e-9675-d79d41c2aacf, lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0, lk-9f4f2de0-3c5d-4fc6-873c-ce41b580a430, lk-a31fb8f7-d62e-474d-b332-058875cce97e, lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7, lk-acfabdc2-e8bf-4693-809e-56c566168a60)

```text
►M2
VERORDENING (EG) Nr. 987/2008 VAN DE COMMISSIE van 8 oktober 2008
L 268
14
9.10.2008
►M3
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008
L 353
1
31.12.2008
►M4
VERORDENING (EG) Nr. 134/2009 VAN DE COMMISSIE van 16 februari 2009
L 46
3
17.2.2009
►M5
VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009
L 164
7
26.6.2009
```

### eu-reach-regulation-1907-2006 p-c5f016de1d8ba74d625c246d (context by lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3, lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf, lk-acfabdc2-e8bf-4693-809e-56c566168a60)

```text
►M54
VERORDENING (EU) 2019/1148 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019
L 186
1
11.7.2019
►M55
VERORDENING (EU) 2019/1691 VAN DE COMMISSIE van 9 oktober 2019
L 259
9
10.10.2019
►M56
RERORDENING (EU) 2020/171 VAN DE COMMISSIE van 6 februari 2020
L 35
1
7.2.2020
►M57
VERORDENING (EU) 2020/507 VAN DE COMMISSIE van 7 april 2020
L 110
1
8.4.2020
```

### eu-reach-regulation-1907-2006 p-046756fe7e69ca2ea27adec8 (cited by lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3, lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf, lk-acfabdc2-e8bf-4693-809e-56c566168a60)

```text
►M58
VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020
L 203
28
26.6.2020
►M59
VERORDENING (EU) 2020/1149 VAN DE COMMISSIE van 3 augustus 2020
L 252
24
4.8.2020
►M60
VERORDENING (EU) 2020/2081 VAN DE COMMISSIE van 14 december 2020
L 423
6
15.12.2020
►M61
VERORDENING (EU) 2020/2096 VAN DE COMMISSIE van 15 december 2020
L 425
3
16.12.2020
```

### eu-reach-regulation-1907-2006 p-8e3641eeb011bb1cc2600dd3 (context by lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3, lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf, lk-acfabdc2-e8bf-4693-809e-56c566168a60)

```text
►M62
VERORDENING (EU) 2020/2160 VAN DE COMMISSIE van 18 december 2020
L 431
38
21.12.2020
►M63
VERORDENING (EU) 2021/57 VAN DE COMMISSIE van 25 januari 2021
L 24
19
26.1.2021
►M64
VERORDENING (EU) 2021/979 VAN DE COMMISSIE van 17 juni 2021
L 216
121
18.6.2021
►M65
VERORDENING (EU) 2021/1199 VAN DE COMMISSIE van 20 juli 2021
L 259
1
21.7.2021
```

### eu-reach-regulation-1907-2006 p-6ad8524fd6d2f9c172137e73 (context by lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf)

```text
6.3. Insluitings- en reinigingsmethoden en -materiaal
6.3.1. Verstrek passend advies over hoe het geloosde product moet worden ingesloten. Passende insluitingsmethoden kunnen onder meer zijn:
a)
het afdammen of afdekken van afvoerkanalen;
b)
procedures om het geloosde product af te dekken.
6.3.2. Verstrek passend advies over hoe het geloosde product moet worden gereinigd. Passende reinigingsprocedures kunnen onder meer zijn:
a)
neutralisatietechnieken;
b)
decontaminatietechnieken;
c)
adsorberende materialen;
d)
reinigingstechnieken;
e)
aanzuigingstechnieken;
f)
benodigd insluitings- en reinigingsmateriaal (in voorkomend geval het gebruik van vonkvrij gereedschap en vonkvrije uitrusting).
6.3.3. Verstrek alle andere passende informatie met betrekking tot het lozen of vrijkomen van het product, inclusief advies over ongeschikte insluitings- of reinigingstechnieken (zoals vermeldingen: “gebruik nooit …”).
```

### eu-reach-regulation-1907-2006 p-c939ee6f4edc8b3a02b1ec53 (cited by lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf)

```text
6.4. Verwijzing naar andere rubrieken
Verwijs zo nodig naar de rubrieken 8 en 13.
7. RUBRIEK 7: Hantering en opslag
Deze rubriek van het veiligheidsinformatieblad moet advies bevatten over veilige hanteringspraktijken. De nadruk moet worden gelegd op voorzorgsmaatregelen die passend zijn voor het geïdentificeerde gebruik waarnaar in punt 1.2 wordt verwezen en voor de unieke eigenschappen van de stof of het mengsel.
De informatie in deze rubriek van het veiligheidsinformatieblad moet betrekking hebben op de bescherming van de gezondheid, de veiligheid en het milieu. De werkgever moet aan de hand daarvan geschikte werkmethoden en organisatiemaatregelen overeenkomstig artikel 5 van Richtlijn 98/24/EG en artikel 5 van Richtlijn 2004/37/EG kunnen opstellen.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in deze rubriek van het veiligheidsinformatieblad overeenstemmen met de informatie die in het chemischeveiligheidsrapport voor het geïdentificeerde gebruik is gegeven en met de blootstellingsscenario’s met de beschrijving van de risicobeheersing van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
Niet alleen deze rubriek, maar ook rubriek 8 kan relevante informatie bevatten.
7.1. Voorzorgsmaatregelen voor het veilig hanteren van de stof of het mengsel
7.1.1. Doe specifieke aanbevelingen:
a)
voor het veilig hanteren van de stof of het mengsel, zoals insluiting en maatregelen ter voorkoming van brand en van aerosol- en stofvorming;
b)
om het hanteren van incompatibele stoffen of mengsels te voorkomen;
c)
om de aandacht te vestigen op activiteiten en omstandigheden die nieuwe risico’s opleveren door een wijziging van de eigenschappen van de stof of het mengsel, en op passende tegenmaatregelen, en
d)
om het vrijkomen van de stof of het mengsel in het milieu te beperken en bijvoorbeeld te voorkomen dat het product wordt geloosd of in afvoerkanalen terechtkomt.
7.1.2. Verstrek ook advies inzake algemene beroepsmatige hygiëne:
a)
niet eten, drinken of roken op plaatsen waar wordt gewerkt;
```

### eu-reach-regulation-1907-2006 p-a25f947f21e858f15809e8e1 (context by lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf)

```text
b)
na gebruik handen wassen, en
c)
verontreinigde kleding en beschermende uitrusting uittrekken alvorens ruimten te betreden waar wordt gegeten.
7.2. Voorwaarden voor een veilige opslag, met inbegrip van incompatibele producten
Het verstrekte advies moet in overeenstemming zijn met de in rubriek 9 van het veiligheidsinformatieblad beschreven fysische en chemische eigenschappen. Verstrek in voorkomend geval advies over specifieke eisen voor de opslag, zoals:
a)
Maatregelen voor het risicobeheer in verband met:
i)
explosieve atmosferen;
ii)
corrosieve omstandigheden;
iii)
ontvlammingsgevaar;
iv)
incompatibele stoffen of mengsels;
v)
omstandigheden waarin verdamping optreedt, en
vi)
mogelijke ontstekingsbronnen (waaronder elektrische apparatuur);
```

### eu-reach-regulation-1907-2006 p-0f63a696e13edbd75bad9733 (context by lk-8613ef7f-5e55-465e-9675-d79d41c2aacf)

```text
2. huishoudelijke reiniging;
3. textiel- en leerbewerking, behalve:
— bewerking zonder lozing in afvalwater;
— bewerking in systemen waarbij de organische fractie in een speciale behandeling volledig uit het proceswater wordt verwijderd vóór het afvalwater biologisch wordt behandeld (ontvetting van schapenvachten);
4. emulgatoren in speendippers voor landbouwgebruik;
5. metaalbewerking, behalve:
in gecontroleerde gesloten systemen met recycling of verbranding van het wasmiddel;
6. vervaardiging van pulp en papier;
7. cosmetische producten;
8. andere persoonlijke verzorgingsproducten, behalve:
spermiciden;
9. co-formulanten in gewasbeschermingsmiddelen en biociden. In het geval van vóór 17 juli 2003 verleende nationale toelatingen voor gewasbeschermingsmiddelen of biociden die nonylfenolethoxylaten als co-formulant bevatten, geldt deze beperking echter pas vanaf het verstrijken van de toelating.
▼M34
46 bis. Nonylfenolethoxylaten (NPE)
(C2H4O)nC15H24O
1. Mogen niet meer in de handel worden gebracht na 3 februari 2021 in textielartikelen waarvan redelijkerwijs kan worden verwacht dat zij tijdens hun normale levenscyclus in water zullen worden gewassen, in concentraties gelijk aan of groter dan 0,01 gewichtsprocent van dat textielartikel of van elk onderdeel van het textielartikel.
2. Punt 1 is niet van toepassing op het in de handel brengen van tweedehandstextielartikelen of op het in de handel brengen van nieuwe textielartikelen die uitsluitend van gerecycled textiel en zonder het gebruik van NPE zijn vervaardigd.
3. Voor de toepassing van de punten 1 en 2, wordt onder „textielartikel” verstaan elk af te werken, half afgewerkt en afgewerkt product dat ten minste voor 80 gewichtsprocent uit textielvezels bestaat, of enig ander product dat een onderdeel bevat dat ten minste voor 80 gewichtsprocent uit textielvezels bestaat, waaronder producten zoals kleding, accessoires, interieurtextiel, vezels, garens, weefsels en breiwerk.
▼M5
47. Chroom(VI)verbindingen
```

### eu-reach-regulation-1907-2006 p-f2bc2a893a5cdad158f2fcfe (cited by lk-8613ef7f-5e55-465e-9675-d79d41c2aacf)

```text
1. Cement en cementhoudende mengsels mogen niet in de handel worden gebracht of worden gebruikt indien het gehalte aan oplosbaar chroom(VI) bij de gehydrateerde vorm van het cement of het mengsel meer dan 2 mg/kg (0,0002 %) van het totale drooggewicht van het cement bedraagt.
2. Als er reductiemiddelen worden gebruikt, zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van cement en cementhoudende mengsels zichtbaar, leesbaar en onuitwisbaar informatie wordt vermeld over de verpakkingsdatum, de opslagomstandigheden en de opslagperiode waarbinnen de activiteit van het reductiemiddel gehandhaafd blijft en waarbinnen het gehalte oplosbaar chroom(VI) onder de in punt 1 vermelde limiet blijft, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels.
3. De punten 1 en 2 gelden niet voor het in de handel brengen en het gebruik in gecontroleerde, gesloten en volledig geautomatiseerde processen waarin cement en cementhoudende mengsels alleen door machines worden behandeld en er geen kans op huidcontact bestaat. ►M21
4. De door het Europees Comité voor Normalisatie goedgekeurde norm voor het testen van het wateroplosbaar chroom (VI)-gehalte van cement en cementhoudende mengsels wordt gebruikt als de testmethode om aan te tonen dat aan het bepaalde in punt 1 wordt voldaan. ◄ ►M25
5. Lederwaren die in contact komen met de huid mogen niet in de handel worden gebracht indien het gehalte aan chroom(VI) gelijk is aan of groter is dan 3 mg/kg (0,0003 gewichtsprocenten) van het totale drooggewicht van het leer.
6. Voorwerpen met leren onderdelen die in contact komen met de huid mogen niet in de handel worden gebracht indien het gehalte aan chroom(VI) gelijk is aan of groter is dan 3 mg/kg (0,0003 gewichtsprocenten) van het totale drooggewicht van dat leren onderdeel.
7. De punten 5 en 6 zijn niet van toepassing op het in de handel brengen van tweedehandsvoorwerpen die voor 1 mei 2015 in eindgebruik waren in de Unie. ◄
48. Tolueen
CAS-nr. 108-88-3
EG-nr. 203-625-9
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer, indien de stof of het mengsel wordt gebruikt in kleefstoffen of spuitverf die bestemd zijn voor levering aan het grote publiek.
49. Trichloorbenzeen
CAS-nr. 120-82-1
EG-nr. 204-428-0
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer voor alle toepassingen behalve:
— als tussenproduct in syntheses, of
— als procesoplosmiddel in gesloten chemische toepassingen voor chloreerreacties, of
— bij de vervaardiging van 1,3,5-triamino-2,4,6-trinitrobenzeen (TATB).
50. Polycyclische aromatische koolwaterstoffen (pak’s):
a) benzo[a]pyreen (BaP)
```

### eu-reach-regulation-1907-2006 p-ddff64ab5f22c70599bf65e7 (context by lk-8613ef7f-5e55-465e-9675-d79d41c2aacf)

```text
CAS-nr. 50-32-8
b) benzo[e]pyreen (BeP)
CAS-nr. 192-97-2
c) benzo[a]antraceen (BaA)
CAS-nr. 56-55-3
d) chryseen (CHR)
CAS-nr. 218-01-9
e) benzo[b]fluorantheen (BbFA)
CAS-nr. 205-99-2
f) benzo[j]fluorantheen (BjFA)
CAS-nr. 205-82-3
g) benzo[k]fluorantheen (BkFA)
CAS-nr. 207-08-9
h) dibenzo[a,h]antraceen (DBahA)
CAS-nr. 53-70-3
1. Procesoliën voor rubberverwerking mogen vanaf 1 januari 2010 niet in de handel gebracht en voor de productie van banden of delen van banden gebruikt worden indien zij:
— meer dan 1 mg/kg (0,0001 gewichtsprocent) BaP of
— meer dan 10 mg/kg (0,001 gewichtsprocent) van alle hier vermelde pak’s tezamen bevatten.
De norm EN 16143:2013 (Aardolieproducten — bepaling van het gehalte van benzo(a)pyreen (BaP) en geselecteerde polycyclische aromatische koolwaterstoffen (PAK's) in procesoliën — procedure met dubbele LC-reiniging en GC/MS-analyse) wordt gebruikt als testmethode om naleving van de in de eerste alinea vermelde limieten aan te tonen.
Tot 23 september 2016 wordt aan de in de eerste alinea vermelde maximumgehalten geacht te zijn voldaan als het PCA-extract minder dan 3 gewichtsprocent bedraagt, gemeten volgens norm IP 346:1998 van het Institute of Petroleum (Bepaling van polycyclische aromaten (PCA) in ongebruikte smeeroliën en asfalteenvrije petroleumfracties — dimethylsulfoxide-extractie met brekingsindexmeting), mits de naleving van de limieten voor BaP en de in de lijst vermelde PAK's alsmede de correlatie tussen de meetwaarden en het PCA-extract om de zes maanden of, als dit eerder is, na elke belangrijke operationele verandering, door de fabrikant of importeur worden gemeten.
```

### eu-reach-regulation-1907-2006 p-c42a915efe82f521fe2db31b (context by lk-8613ef7f-5e55-465e-9675-d79d41c2aacf, lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0, lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
►M6
VERORDENING (EU) Nr. 276/2010 VAN DE COMMISSIE van 31 maart 2010
L 86
7
1.4.2010
►M7
VERORDENING (EU) Nr. 453/2010 VAN DE COMMISSIE van 20 mei 2010
L 133
1
31.5.2010
M8
VERORDENING (EU) Nr. 143/2011 VAN DE COMMISSIE van 17 februari 2011
L 44
2
18.2.2011
►M9
VERORDENING (EU) Nr. 207/2011 VAN DE COMMISSIE van 2 maart 2011
L 58
27
3.3.2011
```

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (context by lk-89409f44-e6ed-4f7f-b503-8043ca60f2ad)

```text
c) profielen en platen voor gebruik in verborgen of holle ruimten in gebouwen en civieltechnische werken (indien tijdens normaal gebruik, met uitzondering van onderhoudswerkzaamheden, niet toegankelijk, bijvoorbeeld kabelgoten);
d) profielen en platen voor binnenbouwtoepassingen, mits het volledige oppervlak van het profiel of de plaat dat na installatie ervan naar de verblijfsruimten van een gebouw is gericht, vervaardigd is met pvc of een ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
e) meerlagige leidingen (met uitzondering van leidingen voor drinkwater), mits het teruggewonnen pvc in een middelste laag wordt gebruikt en volledig wordt bedekt door een laag van pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
f) fittingen, met uitzondering van fittingen voor drinkwaterleidingen.
Vanaf 28 mei 2026 mag hard pvc dat is teruggewonnen uit de in punt a) tot en met d) bedoelde categorieën voorwerpen alleen worden gebruikt voor de productie van nieuwe voorwerpen van een van die categorieën.
Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten met een loodgehalte gelijk aan of groter dan 0,1 gewichtsprocent van het pvc-materiaal, zorgen ervoor dat deze voorwerpen, voordat ze in de handel worden gebracht, zichtbaar, leesbaar en onuitwisbaar zijn voorzien van de volgende vermelding: “Bevat ≥ 0,1 gewichtsprocent aan lood”. Indien de markering wegens de aard van het voorwerp niet op het voorwerp kan worden aangebracht, moet zij op de verpakking van het voorwerp worden aangebracht.
Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten dienen bij de nationale handhavingsautoriteiten op verzoek bewijsstukken in ter staving van de claims dat het pvc in die voorwerpen van terugwinning afkomstig is. Certificaten die de traceerbaarheid en het gehalte aan gerecycleerd materiaal aantonen, zoals die welke zijn ontwikkeld overeenkomstig EN 15343:2007 of gelijkwaardige erkende normen, kunnen worden gebruikt om dergelijke claims voor in de Unie geproduceerde pvc-voorwerpen te staven. Claims dat het pvc in ingevoerde voorwerpen afkomstig is van terugwinning, moeten vergezeld gaan van een door een onafhankelijke derde afgegeven certificaat dat de traceerbaarheid en het gehalte aan gerecycleerd materiaal op gelijkwaardige wijze aantoont.
Uiterlijk op 28 mei 2028 herziet de Commissie dit punt in het licht van nieuwe wetenschappelijke informatie en wijzigt zij dit punt indien nodig dienovereenkomstig.
19. Bij wijze van afwijking is punt 15 niet van toepassing op:
a) pvc-silica-separatoren in zuur-loodaccu’s, tot en met 28 mei 2033;
b) voorwerpen die vallen onder punt 1, overeenkomstig de punten 2 tot en met 5, en onder punt 7, overeenkomstig de punten 8 en 10;
c) voorwerpen binnen de werkingssfeer van:
i) Verordening (EG) nr. 1935/2004;
ii) Richtlijn 2011/65/EU;
iii) Richtlijn 94/62/EG;
iv) Richtlijn 2009/48/EG.
20. Bij wijze van afwijking is punt 15 niet van toepassing op pvc-voorwerpen die tot en met 28 november 2024 in de handel worden gebracht. ◄
▼M27
64. 1,4-Dichloorbenzeen
CAS-nr. 106-46-7
```

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (cited by lk-89409f44-e6ed-4f7f-b503-8043ca60f2ad)

```text
EG-nr. 203-400-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 1 gewichtsprocent of meer indien de stof of het mengsel in de handel is gebracht is om te worden gebruikt als of wordt gebruikt als luchtverfrisser of reukverdrijver in toiletten, huizen, kantoren of andere overdekte openbare ruimten.
▼M38
65. Anorganische ammoniumzouten
1. Mogen na 14 juli 2018 niet meer in de handel worden gebracht of worden gebruikt in isolerende mengsels van cellulose of isolerende voorwerpen van cellulose, tenzij de ammoniakemissie uit deze mengsels of voorwerpen onder de in punt 4 gespecificeerde testvoorwaarden resulteert in een concentratie van minder dan 3 ppm, uitgedrukt op basis van volume (2,12 mg/m3).
Een leverancier van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet de ontvanger of consument op de hoogte stellen van de maximaal toelaatbare belasting van het isolerende mengsel van cellulose, uitgedrukt in dikte en densiteit.
Een downstreamgebruiker van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet ervoor zorgen dat de door de leverancier meegedeelde maximaal toelaatbare belasting niet wordt overschreden.
2. Bij wijze van uitzondering is punt 1 niet van toepassing op het in de handel brengen van isolerende mengsels van cellulose die uitsluitend bestemd zijn voor de productie van isolerende voorwerpen van cellulose, of op het gebruik van die mengsels bij de productie van isolerende voorwerpen van cellulose.
3. In het geval van een lidstaat die op 14 juli 2016 beschikt over voorlopige nationale maatregelen die krachtens artikel 129, lid 2, onder a), door de Commissie zijn goedgekeurd, zijn de bepalingen van de leden 1 en 2 met ingang van die datum van toepassing.
4. De naleving van de in punt 1, eerste alinea, gespecificeerde emissiegrenswaarde moet worden aangetoond overeenkomstig de technische specificatie CEN/TS 16516, met de volgende aanpassingen:
a) de duur van de test bedraagt ten minste 14 dagen, in plaats van 28 dagen;
b) gedurende de test moet de emissie van ammoniakgas ten minste een maal per dag worden gemeten;
c) de emissiegrenswaarde mag niet worden bereikt of overschreden voor elke tijdens de test verrichte meting;
d) de relatieve vochtigheid bedraagt 90 %, in plaats van 50 %;
e) er moet een geschikte methode voor het meten van de emissie van ammoniakgas worden gebruikt;
f) de belasting, uitgedrukt in dikte en densiteit, wordt geregistreerd gedurende de bemonstering van de te testen isolerende mengsels of voorwerpen van cellulose.
▼M40
66. Bisfenol A
CAS-nr. 80-05-7
EG-nr. 201-245-8
```

### eu-reach-regulation-1907-2006 p-593c7573af2755d518f22e1a (context by lk-89409f44-e6ed-4f7f-b503-8043ca60f2ad)

```text
Mag na 2 januari 2020 niet in de handel worden gebracht in thermisch papier in concentraties gelijk aan of groter dan 0,02 gewichtsprocent.
▼M61 —————
▼M66
68. Lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14-PFCA’s),
met inbegrip van zouten daarvan en alle combinaties van deze producten.
Aan C9-C14-PFCA verwante stoffen die een rechtstreeks met een ander koolstofatoom verbonden perfluorgroep met de formule CnF2n+1 hebben, waarbij n = 8, 9, 10, 11, 12 of 13, met inbegrip van de zouten en alle combinaties daarvan.
Aan C9-C14-PFCA verwante stoffen die geen rechtstreeks met een ander koolstofatoom verbonden perfluorgroep met de formule CnF2n+1 hebben, waarbij n = 9, 10, 11, 12, 13 of 14, als een van de structurele elementen, met inbegrip van de zouten en alle combinaties daarvan.
De volgende stoffen zijn van deze omschrijving uitgesloten:
— CnF2n+1-X, waarbij X = F, Cl, of Br
— waarbij n = 9, 10, 11, 12, 13 of 14, met inbegrip van combinaties daarvan;
— CnF2n+1-C(= O)OX' waarbij n> 13 en X' = elke groep, met inbegrip van zouten.
______________________________
1. Mogen vanaf 25 februari 2023 niet worden vervaardigd of in de handel worden gebracht als stoffen als zodanig.
2. Mogen vanaf 25 februari 2023 niet worden gebruikt of in de handel worden gebracht in:
a) een andere stof, als bestanddeel;
b) een mengsel;
c) een voorwerp,
tenzij de concentratie in de stof, het mengsel of het voorwerp lager is dan 25 ppb voor de som van C9-C14-PFCA’s en zouten daarvan of 260 ppb voor de som van aanverwante stoffen.
3. In afwijking van punt 2 bedraagt de maximumconcentratie 10 ppm voor de som van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen, wanneer zij aanwezig zijn in een stof die als een vervoerd geïsoleerd tussenproduct wordt gebruikt, mits aan de voorwaarden van artikel 18, lid 4, punten a) tot en met f), van deze verordening is voldaan voor de vervaardiging van fluorchemicaliën met een perfluorkoolstofketen van ten hoogste zes atomen. De Commissie evalueert deze maximumconcentratie uiterlijk op 25 augustus 2023.
4. Punt 2 is van toepassing vanaf 4 juli 2023 op:
```

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
Artikel 66
Downstreamgebruikers
1.
Downstreamgebruikers die een stof overeenkomstig artikel 56, lid 2, gebruiken, stellen het Agentschap daarvan binnen drie maanden na de eerste levering van de stof op de hoogte.
2.
Het Agentschap stelt een register op van de downstreamgebruikers die overeenkomstig lid 1 een mededeling hebben gedaan en houdt dit bij. Het Agentschap verleent de bevoegde instanties van de lidstaten toegang tot dit register.
TITEL VIII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN EN ►M3 MENGSELS ◄
HOOFDSTUK 1
Algemene aspecten
```

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (cited by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
Artikel 67
Algemene bepalingen
1.
Een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
2.
Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn.
3.
Tot 1 juni 2013 kan een lidstaat bestaande en strengere met bijlage XVII verband houdende beperkingen van de vervaardiging, het in de handel brengen en het gebruik van een stof handhaven, mits van die beperkingen kennis is gegeven overeenkomstig het Verdrag. De Commissie stelt een overzicht van deze beperkingen op publiceert dit uiterlijk op 1 juni 2009.
HOOFDSTUK 2
Procedure voor beperkingen
```

### eu-reach-regulation-1907-2006 p-c36173b0c84fdfb4754a2c3a (context by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
Artikel 68
Invoering van nieuwe beperkingen en wijziging van bestaande beperkingen
1.
Wanneer aan de vervaardiging, het gebruik of het in de handel brengen van stoffen een onaanvaardbaar risico voor de gezondheid van de mens of voor het milieu is verbonden dat een aanpak op Gemeenschapsniveau vereist, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure zodanig gewijzigd dat aan de vervaardiging, het gebruik of het in de handel brengen van de stoffen, als zodanig of in ►M3 mengsels ◄ of voorwerpen, nieuwe beperkingen worden gesteld of bestaande beperkingen van die bijlage worden gewijzigd volgens de procedure van de artikelen 69 tot en met 73. Voor een dergelijk besluit wordt rekening gehouden met het sociaaleconomische effect van de beperking, met inbegrip van de beschikbaarheid van alternatieven.
De eerste alinea is niet van toepassing op het gebruik van een stof als locatiegebonden geïsoleerd tussenproduct.
▼M3
2.
Voor een stof als zodanig, in een mengsel of in een voorwerp, die aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of giftig voor de voortplanting, categorie 1A of 1B, voldoet en die door consumenten zou kunnen worden gebruikt, en waarvoor de Commissie beperkingen op het gebruik door consumenten voorstelt, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure gewijzigd. De artikelen 69 tot en met 73 zijn niet van toepassing.
▼C1
```

### eu-reach-regulation-1907-2006 p-f70fd7dd5ed4571056025155 (context by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
b)
„locatiegebonden geïsoleerd tussenproduct”: een tussenproduct dat niet aan de criteria van een niet-geïsoleerd tussenproduct voldoet en dat wordt vervaardigd op de locatie waar een of meer andere stoffen uit dat tussenproduct worden gesynthetiseerd, door een of meer rechtspersonen;
c)
„vervoerd geïsoleerd tussenproduct”: een tussenproduct dat niet aan de criteria van een niet-geïsoleerd tussenproduct voldoet en dat wordt vervoerd tussen of wordt geleverd aan andere locaties;
16.
„locatie”: één plaats waar, indien er meer dan een fabrikant is van een of meer stoffen, bepaalde infrastructuur en faciliteiten worden gedeeld;
17.
„actoren in de toeleveringsketen”: alle fabrikanten en/of importeurs en/of downstreamgebruikers in een toeleveringsketen;
18.
„Agentschap”: het bij deze verordening opgerichte Europees Agentschap;
19.
„bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
20.
„geleidelijk geïntegreerde stof”: een stof die ten minste aan een van de volgende criteria voldoet:
a)
de stof is in de Europese inventaris van bestaande chemische handelsstoffen (EINECS) opgenomen;
▼M23
b)
de stof is vervaardigd in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, maar niet door de fabrikant of de importeur ten minste eenmaal in de handel gebracht in de 15 jaar vóór de inwerkingtreding van deze verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd;
c)
```

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (cited by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
de stof is in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, in de handel gebracht door de fabrikant of importeur vóór de inwerkingtreding van deze verordening en zij werd beschouwd als een stof waarvan kennisgeving was gedaan overeenkomstig het eerste streepje van artikel 8, lid 1, van Richtlijn 67/548/EEG, in de versie van artikel 8, lid 1, die voortvloeit uit de wijziging aangebracht bij Richtlijn 79/831/EEG, maar de stof voldoet niet aan de definitie van een polymeer zoals bepaald in de onderhavige verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd, waaronder bewijsstukken waaruit blijkt dat de stof door enige fabrikant of importeur in de handel is gebracht tussen 18 september 1981 en 31 oktober 1993 (laatste dag inbegrepen);
▼C1
21.
„aangemelde stof”: een stof waarvan kennisgeving is gedaan en die in de handel kan worden gebracht overeenkomstig Richtlijn 67/548/EEG;
22.
„onderzoek en ontwikkeling gericht op producten en procedés”: elke wetenschappelijke ontwikkeling in verband met de ontwikkeling van een product, de verdere ontwikkeling van een stof, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, waarbij proefinstallaties of productie-experimenten worden gebruikt om het productieprocedé te ontwikkelen en/of de toepassingsgebieden van de stof te testen;
23.
„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;
24.
„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;
25.
„eigen gebruik van de registrant”: industrieel of beroepsmatig gebruik door de registrant;
26.
„geïdentificeerd gebruik”: gebruik van een stof als zodanig of in een ►M3 mengsel ◄ , of gebruik van een ►M3 mengsel ◄ , dat door een actor in de toeleveringsketen wordt beoogd, met inbegrip van zijn eigen gebruik, of waarvan hij door een directe downstreamgebruiker schriftelijk op de hoogte is gesteld;
27.
„volledig onderzoeksverslag”: een volledige, alomvattende beschrijving van de wijze waarop de gegevens zijn verkregen. Dit omvat het volledige wetenschappelijke artikel, zoals in de literatuur gepubliceerd, waarin het uitgevoerde onderzoek wordt beschreven, of het volledige door het testlaboratorium opgestelde verslag waarin het uitgevoerde onderzoek wordt beschreven;
28.
„uitgebreide onderzoekssamenvatting”: een gedetailleerde samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag waarin voldoende informatie wordt gegeven om een onafhankelijke beoordeling van de studie mogelijk te maken, waarbij de noodzaak om het volledige onderzoeksverslag te raadplegen tot een minimum wordt beperkt;
29.
„onderzoekssamenvatting”: een samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag die voldoende informatie verstrekt voor beoordeling van de relevantie van de bij het onderzoek behorende studie;
```

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (context by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
30.
„per jaar”: per kalenderjaar, tenzij anders is bepaald. Voor geleidelijk geïntegreerde stoffen die al ten minste drie opeenvolgende jaren zijn geïmporteerd of gefabriceerd, worden de hoeveelheden per jaar berekend op basis van de gemiddelde productie- of invoervolumes gedurende de drie voorafgaande kalenderjaren;
31.
„beperking”: elke voorwaarde voor of elk verbod op de vervaardiging, het gebruik of het in de handel brengen;
32.
„leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;
33.
„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;
34.
„afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;
35.
„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;
36.
„kleine en middelgrote ondernemingen”: kleine en middelgrote ondernemingen volgens de definitie in de Aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 13 );
37.
„blootstellingsscenario”: de reeks voorwaarden, met inbegrip van operationele voorwaarden en risicobeheersmaatregelen, waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze blootstellingsscenario's kunnen, naargelang het geval, één specifiek proces of gebruik, dan wel meerdere processen of gebruiken betreffen;
38.
„gebruiks- en blootstellingscategorie”: blootstellingsscenario dat een groot aantal verschillende processen of gebruiken omvat, waarbij tenminste een korte, algemene gebruiksbeschrijving van de processen of toepassingen wordt gegeven;
39.
„stof die in de natuur voorkomt”: van nature voorkomende stof als zodanig, onbewerkt of enkel bewerkt met de hand, met mechanische hulpmiddelen of met behulp van de zwaartekracht; door oplossing in water, door extractie met water, door stoomdistillatie, door flotatie of door verhitting uitsluitend om water te onttrekken, of die met enig hulpmiddel aan de lucht wordt onttrokken;
```

### eu-reach-regulation-1907-2006 p-f7d0ff5a24ec10770444ee74 (context by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840)

```text
Artikel 1
Doel en toepassingsgebied
1.
Het doel van deze verordening is een hoog niveau van bescherming van de gezondheid van de mens en het milieu, inclusief de bevordering van alternatieve beoordelingsmethoden voor gevaren van stoffen, alsmede het vrije verkeer van stoffen op de interne markt te waarborgen en tegelijkertijd het concurrentievermogen en de innovatie te vergroten.
2.
In deze verordening worden bepalingen vastgesteld voor stoffen en ►M3 mengsels ◄ in de zin van artikel 3. Deze bepalingen zijn van toepassing op de vervaardiging, het in de handel brengen of het gebruik van die stoffen als zodanig of in ►M3 mengsels ◄ of voorwerpen, alsmede op het in de handel brengen van ►M3 mengsels ◄ .
3.
Deze verordening is gebaseerd op het beginsel dat fabrikanten, importeurs en downstreamgebruikers ervoor moeten zorgen dat zij stoffen vervaardigen, in de handel brengen of gebruiken die niet schadelijk zijn voor de gezondheid van de mens of voor het milieu. Zij is gebaseerd op het voorzorgsbeginsel.
```

### eu-reach-regulation-1907-2006 p-a07f77b8a62028b95d18ec41 (cited by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
Artikel 2
Toepassing
1.
Deze verordening is niet van toepassing op:
a)
radioactieve stoffen die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996 tot vaststelling van de basisnormen voor de bescherming van de gezondheid der bevolking en der werkers tegen de aan ioniserende straling verbonden gevaren ( 1 ) vallen;
b)
stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, die onder douanetoezicht vallen, tenzij zij worden bewerkt of verwerkt, en stoffen die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;
c)
niet-geïsoleerde tussenproducten;
d)
het vervoer van gevaarlijke stoffen en gevaarlijke stoffen in gevaarlijke ►M3 mengsels ◄ per spoor, over de weg, over de binnenwateren, over zee of door de lucht.
2.
Afvalstoffen, als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad ( 2 ), zijn geen stof, ►M3 mengsel ◄ of voorwerp in de zin van artikel 3 van deze verordening.
3.
De lidstaten kunnen in specifieke gevallen bepaalde stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, van de toepassing van deze verordening vrijstellen wanneer zulks noodzakelijk is in het belang van de defensie.
4.
Deze verordening is van toepassing onverminderd:
a)
de communautaire wetgeving inzake de arbeidsplaats en het milieu, met inbegrip van Richtlijn 89/391/EEG van de Raad van 12 juni 1989 betreffende de tenuitvoerlegging van maatregelen ter bevordering van de verbetering van de veiligheid en de gezondheid van de werknemers op het werk ( 3 ), Richtlijn 96/61/EG van de Raad van 24 september 1996 inzake geïntegreerde preventie en bestrijding van verontreiniging ( 4 ), Richtlijn 98/24/EG, Richtlijn 2000/60/EG van het Europees Parlement en de Raad van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid ( 5 ) en Richtlijn 2004/37/EG;
```

### eu-reach-regulation-1907-2006 p-a7ea385996f766e3e8ff88ef (cited by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
b)
Richtlijn 76/768/EEG ten aanzien van proeven met gewervelde dieren die onder het toepassingsgebied van deze richtlijn vallen.
5.
De bepalingen van de titels II, V, VI en VII zijn niet van toepassing voor zover een stof wordt gebruikt:
a)
in geneesmiddelen voor menselijk of diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor diergeneeskundig gebruik ( 6 ) en Richtlijn 2001/83/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor menselijk gebruik ( 7 ) vallen;
b)
in levensmiddelen of diervoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:
i)
als levensmiddelenadditief in voor menselijke voeding bestemde waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wetgevingen der lidstaten inzake levensmiddelenadditieven die in voor menselijke voeding bestemde waren mogen worden gebruikt ( 8 ) vallen;
ii)
als aromastof in levensmiddelen die binnen het toepassingsgebied van Richtlijn 88/388/EEG van de Raad van 22 juni 1988 betreffende de onderlinge aanpassing van de wetgevingen der lidstaten inzake aroma's voor gebruik in levensmiddelen en de uitgangsmaterialen voor de bereiding van die aroma's ( 9 ) en Beschikking 1999/217/EG van de Commissie van 23 februari 1999 tot vaststelling van een repertorium van in levensmiddelen gebruikte aromastoffen, dat is samengesteld in toepassing van Verordening (EG) nr. 2232/96 van het Europees Parlement en de Raad ( 10 ) vallen;
iii)
als toevoegingsmiddel in veevoeding die binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad van 22 september 2003 betreffende toevoegingsmiddelen voor diervoeding ( 11 ) valt;
iv)
in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG van de Raad van 30 juni 1982 betreffende bepaalde in diervoeding gebruikte producten ( 12 ) valt.
6.
Het bepaalde in titel IV is niet van toepassing op de volgende voor de eindgebruiker bestemde ►M3 mengsels ◄ in afgewerkte vorm:
a)
geneesmiddelen voor menselijk en diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004 en Richtlijn 2001/82/EG vallen en die gedefinieerd zijn in Richtlijn 2001/83/EG;
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (cited by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0, lk-af8590e1-9200-46a6-96c3-7a48efbc7408)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (cited by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0, lk-af8590e1-9200-46a6-96c3-7a48efbc7408)

```text
Artikel 135 is van toepassing vanaf 1 augustus 2008.
4.
Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
LIJST VAN BIJLAGEN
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
```

### eu-reach-regulation-1907-2006 p-92fedb2b5be912396f13b1cd (context by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840)

```text
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 10 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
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
BIJLAGE I
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (context by lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40)

```text
Artikel 38
Verplichting voor downstreamgebruikers om informatie te melden
1.
Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:
a)
overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of
b)
een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f).
2.
De downstreamgebruiker vermeldt de volgende informatie:
a)
zijn identiteit en contactgegevens overeenkomstig punt 1.1 van bijlage VI;
b)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI;
d)
de identiteit van de fabrikant(en), de importeur(s), of andere leverancier(s) overeenkomstig punt 1.1 van bijlage VI;
e)
een beknopte algemene beschrijving van de vormen van gebruik overeenkomstig punt 3.5 van bijlage VI, alsmede van de voorwaarden voor de vormen van gebruik;
```

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (cited by lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40)

```text
f)
tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c), een voorstel voor aanvullende proeven op gewervelde dieren, indien hij die nodig acht om zijn chemischeveiligheidsbeoordeling aan te vullen.
3.
Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan.
4.
Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap.
5.
De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een ►M3 mengsel ◄ in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c).
```

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (context by lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40)

```text
Artikel 39
Toepassing van de verplichtingen voor downstreamgebruikers
1.
Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen.
2.
Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen.
TITEL VI
BEOORDELING
HOOFDSTUK 1
Dossierbeoordeling
```

### eu-clp-regulation-1272-2008 p-d0654686ded04695f919c3bc (context by lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0)

```text
Voor het uiteindelijke etiket moeten de voorschriften van punt 1.2 van bijlage I bij Verordening (EG) nr. 1272/2008 worden gevolgd.”;
viii) nota K wordt vervangen door:
„Nota K
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 % (g/g) buta-1,3-dieen (Einecs-nr. 203-450-8) bevat. Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (102-)210-403. Deze nota is alleen van toepassing op bepaalde complexe aardoliederivaten in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008.”;
ix) nota S wordt vervangen door:
„Nota S
Voor deze stof is mogelijk geen etiket overeenkomstig artikel 17 van Verordening (EG) nr. 1272/2008 vereist (zie punt 1.3, bijlage I bij die verordening).”;
b) in aanhangsel 1 wordt de titel vervangen door:
„Punt 28 — Kankerverwekkende stoffen: categorie 1A (tabel 3.1)/categorie 1 (tabel 3.2)”;
c) aanhangsel 2 wordt als volgt gewijzigd:
i) de titel wordt vervangen door „Punt 28 — Kankerverwekkende stoffen: categorie 1B (tabel 3.1)/categorie 2 (tabel 3.2)”;
ii) in de indexnummers 024-017-00-8, 611-024-001, 611-029-00-9, 611-030-00-4 en 650-017-00-8 worden de woorden „Bijlage I van Richtlijn 67/548/EEG” vervangen door „Bijlage VI bij Verordening (EG) nr. 1272/2008”;
d) in aanhangsel 3 wordt de titel vervangen door:
„Punt 29 — Mutagene stoffen: categorie 1A (tabel 3.1)/categorie 1 (tabel 3.2)”;
e) in aanhangsel 4 wordt de titel vervangen door:
„Punt 29 — Mutagene stoffen: categorie 1B (tabel 3.1)/categorie 2 (tabel 3.2)”;
f) in aanhangsel 5 wordt de titel vervangen door:
„Punt 30 — Voor de voorplanting giftige stoffen: categorie 1A (tabel 3.1)/categorie 2 (tabel 3.2)”;
g) in aanhangsel 6 wordt de titel vervangen door:
„Punt 30 — Voor de voorplanting giftige stoffen: categorie 1B (tabel 3.1)/categorie 2 (tabel 3.2)”.
```

### eu-clp-regulation-1272-2008 p-f6a7cada3320226532858cb3 (cited by lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0)

```text
11) De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”.
```

### eu-clp-regulation-1272-2008 p-7d4bb60f106fa2493facdbb0 (context by lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0)

```text
Artikel 58
Wijziging van Verordening (EG) Nr. 1907/2006 vanaf 1 december 2010
Verordening (EG) nr. 1907/2006 zal met ingang van 1 december 2010 als volgt gewijzigd worden:
1) In artikel 14, lid 4, wordt de inleidende zin van vervangen door:
„4.
Indien de registrant als gevolg van de uitvoering van de stappen a) tot en met d) van lid 3 de conclusie trekt dat de stof voldoet aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1,
of na beoordeling als een PBT of zPzB wordt beschouwd, moet de veiligheidsbeoordeling tevens de volgende aanvullende stappen omvatten:”.
2) Artikel 31 wordt als volgt gewijzigd:
a) lid 1, onder a), wordt vervangen door:
„a)
indien een stof voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008 of een mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Richtlijn 1999/45/EG; of”;
b) lid 4 wordt vervangen door:
„4.
Het veiligheidsinformatieblad hoeft niet te worden verstrekt voor aan het publiek aangeboden of verkochte stoffen die gevaarlijk zijn overeenkomstig Verordening (EG) nr. 1272/2008 dan wel mengsels die gevaarlijk zijn overeenkomstig Richtlijn 1999/45/EG en die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid van de mens, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.”.
3) Artikel 40, lid 1, wordt vervangen door:
„1.
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0)

```text
Artikel 61
Overgangsbepalingen
1. Tot 1 december 2010 worden stoffen ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 67/548/EEG.
Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG.
2. In afwijking van artikel 62, tweede alinea, van deze verordening en in aanvulling op de voorschriften van lid 1 van dit artikel, mogen stoffen en mengsels respectievelijk vóór 1 december 2010 en 1 juni 2015 overeenkomstig deze verordening worden ingedeeld, geëtiketteerd en verpakt. In dat geval zijn de etiketterings- en verpakkingsbepalingen van de Richtlijnen 67/548/EEG en 1999/45/EG niet van toepassing.
3. Van 1 december 2010 tot en met 1 juni 2015 worden stoffen zowel overeenkomstig Richtlijn 67/548/EEG als overeenkomstig deze verordening ingedeeld. Zij worden overeenkomstig deze verordening geëtiketteerd en verpakt.
4. In afwijking van artikel 62, tweede alinea, van deze verordening, behoeven stoffen die overeenkomstig Richtlijn 67/548/EEG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 december 2010 op de markt zijn gebracht, tot 1 december 2012 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
In afwijking van artikel 62, tweede alinea, van deze verordening hoeven mengsels die overeenkomstig Richtlijn 1999/45/EG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 juni 2015 op de markt zijn gebracht, tot 1 juni 2017 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
5. Indien een stof of mengsel vóór 1 december 2010 respectievelijk 1 juni 2015 al overeenkomstig Richtlijn 67/548/EEG of Richtlijn 1999/45/EG is ingedeeld, kunnen fabrikanten, importeurs en downstreamgebruikers de indeling van de stof of het mengsel wijzigen met behulp van de omzettingstabel in bijlage VII.
6. De lidstaten kunnen tot 1 december 2011 bestaande en striktere indelings- en etiketteringsstelsels voor in bijlage VI, deel 3, van deze verordening vermelde stoffen handhaven, mits van die indelingen en etiketteringselementen overeenkomstig de vrijwaringsclausule van Richtlijn 67/548/EEG vóór 20 januari 2009 aan de Commissie kennis is gegeven en de lidstaat vóór 1 juni 2009 bij het Agentschap overeenkomstig artikel 37, lid 1, van deze verordening een voorstel voor harmonisering van de betrokken indeling en etikettering indient.
Als voorwaarde geldt dat de Commissie, overeenkomstig de vrijwaringclausule van Richtlijn 67/548/EEG, vóór 20 januari 2009 over het voorstel voor indeling en etikettering nog geen besluit heeft genomen.
Indien het in de eerste alinea bedoelde voorstel voor geharmoniseerde indeling en etikettering niet, dan wel in een gewijzigde vorm, overeenkomstig artikel 37, lid 5, is vermeld in deel 3 van bijlage VI, geldt de in de eerste alinea genoemde vrijstelling niet meer.
▼M37
7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (7) uiterlijk op 1 januari 2029.
▼B
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0; excerpt; retrieve the complete passage with source.passages)

```text
Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen.
Leveranciers in een bedrijfstak mogen samenwerken om de overgangsregelingen bedoeld in artikel 61 voor in de handel gebrachte stoffen en mengsels te beheren.
Leveranciers in een bedrijfstak mogen door middel van de vorming van een netwerk of via andere middelen samenwerken om gegevens en deskundigheid te delen bij de indeling van stoffen en mengsels overeenkomstig Titel II van deze verordening. In dit geval leggen leveranciers in een bedrijfstak de basis waarop indelingsbeslissingen worden genomen volledig vast in documenten en stellen zij de documentatie, samen met de gegevens en informatie waarop de indelingen zijn gebaseerd, ter beschikking van de bevoegde autoriteiten en, op verzoek, aan de handhavingsautoriteiten. Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening.
Het netwerk kan ook worden gebruikt om informatie en beste praktijken uit te wisselen met het oog op vereenvoudiging van de nakoming van de kennisgevingsverplichtingen.
1.1.1. Rol en gebruik van de mening van deskundigen en bepaling van de bewijskracht
1.1.1.1. Indien de criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, of indien uitsluitend de in artikel 6, lid 5, bedoelde informatie beschikbaar is, wordt overeenkomstig respectievelijk artikel 9, lid 3, of artikel 9, lid 4, de bewijskracht bepaald met behulp van de mening van deskundigen.
1.1.1.2. Voor de indeling van mengsels kan de mening van deskundigen op een aantal gebieden worden gebruikt, zodat bestaande informatie voor zoveel mogelijk mengsels ter bescherming van de gezondheid van de mens en het milieu kan worden gebruikt. Deskundig advies kan ook nodig zijn bij het interpreteren van gegevens voor de gevarenindeling van stoffen, vooral wanneer er beoordeling van de bewijskracht nodig is.
▼M37
1.1.1.3. Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groepering, “read-across”) en (Q)SAR-resultaten in aanmerking genomen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Er wordt rekening gehouden met relevante informatie over stoffen die verwant zijn aan de stof die wordt ingedeeld, waar passend. Informatie over stoffen of mengsels die verwant zijn met het mengsel dat wordt ingedeeld, wordt overeenkomstig artikel 9, lid 4, in aanmerking genomen. Ook wordt rekening gehouden met de in onderzoeksresultaten vervatte informatie inzake de werkingsplaats en het werkingsmechanisme of de werkingswijze. In de bepaling van de bewijskracht moeten tegelijkertijd de positieve en de negatieve resultaten worden betrokken.
▼B
1.1.1.4. Voor de indeling van gezondheidsgevaren (Deel 3) geldt dat gevaarlijke gevolgen die zijn vastgesteld in passende dierproeven of bij de ervaring met mensen en die consistent zijn met de indelingscriteria normaliter indeling rechtvaardigen. Wanneer er gegevens over zowel mensen als dieren beschikbaar zijn en deze elkaar tegenspreken, worden de kwaliteit en de betrouwbaarheid van de gegevens uit beide bronnen geëvalueerd om een besluit over de indeling te nemen. Over het algemeen hebben adequate, betrouwbare en representatieve gegevens over mensen (waaronder epidemiologische studies, wetenschappelijk gefundeerde casestudies als omschreven in deze bijlage of statistisch onderbouwde ervaring) voorrang op andere gegevens. Het is echter mogelijk dat aan correct opgezette en uitgevoerde epidemiologische studies onvoldoende proefpersonen deelnemen om relatief zeldzame, maar niettemin significante effecten te kunnen opsporen teneinde mogelijk verstorende factoren te beoordelen. Positieve resultaten van correct uitgevoerde dierproeven worden dan ook niet noodzakelijkerwijs ontkracht door een gebrek aan positieve ervaring bij mensen, maar vereisen een beoordeling van de degelijkheid, kwaliteit en het statistische onderscheidingsvermogen van zowel de gegevens over mensen als die over dieren.
1.1.1.5. Bij de indeling van gezondheidsgevaren (Deel 3) zijn de blootstellingsroute, mechanistische informatie en stofwisselingsonderzoeken van belang voor de bepaling van de relevantie van een effect bij mensen. Wanneer dergelijke informatie twijfel doet rijzen omtrent de relevantie bij mensen en de degelijkheid en kwaliteit van die gegevens is bevestigd, kan een lagere indeling gerechtvaardigd zijn. Wanneer er wetenschappelijke bewijzen zijn dat het werkingsmechanisme of de werkingswijze niet relevant is voor mensen, wordt de stof of het mengsel niet ingedeeld.
1.1.2. Specifieke concentratiegrenzen, vermenigvuldigingsfactoren M en algemene ondergrenzen
1.1.2.1. Specifieke concentratiegrenzen of vermenigvuldigingsfactoren worden toegepast overeenkomstig artikel 10.
1.1.2.2. Ondergrenzen
1.1.2.2.1. Ondergrenzen geven aan wanneer met de aanwezigheid van een stof rekening moet worden gehouden met het oog op indeling van een stof die of een mengsel dat de betreffende gevaarlijke stof bevat, als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel (zie artikel 11).
1.1.2.2.2. De in artikel 11 bedoelde ondergrenzen zijn als volgt:
a) Voor de gezondheids- en milieugevaren in de delen 3, 4 en 5 van deze bijlage:
i) voor stoffen waarvoor een specifieke concentratiegrens is bepaa
[... 872 more characters]
```

### eu-reach-regulation-1907-2006 p-7009ca38141cea48bad5356b (context by lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40, lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0, lk-af8590e1-9200-46a6-96c3-7a48efbc7408)

```text
Artikel 14 van Richtlijn 1999/45/EG wordt geschrapt.
```

### eu-reach-regulation-1907-2006 p-9be3363dd05755b17675254b (cited by lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0, lk-af8590e1-9200-46a6-96c3-7a48efbc7408)

```text
Artikel 56
Algemene bepalingen
1.
Een fabrikant, importeur of downstreamgebruiker mag een in bijlage XIV opgenomen stof niet voor een bepaald gebruik in de handel brengen of zelf gebruiken, tenzij:
a)
overeenkomstig de artikelen 60 tot en met 64 autorisatie is verleend voor de vormen van gebruik van die stof als zodanig of in een ►M3 mengsel ◄ , of voor de opname van de stof in een voorwerp met het oog waarop de stof in de handel wordt gebracht of hij de stof zelf gebruikt; of
b)
de vormen van gebruik van die stof als zodanig of in een ►M3 mengsel ◄ , of de opname van de stof in een voorwerp, met het oog waarop de stof in de handel wordt gebracht of hij de stof zelf gebruikt, overeenkomstig artikel 58, lid 2, van de aan de autorisatieplicht in bijlage XIV zijn vrijgesteld; of
c)
de in artikel 58, lid 1, onder c), i), bedoelde datum niet is bereikt; of
d)
de in artikel 58, lid 1, onder c), i), bedoelde datum is gehaald en hij 18 maanden voor die datum een aanvraag heeft ingediend, maar nog geen besluit over de autorisatieaanvraag is genomen; of
e)
in gevallen waarin de stof in de handel wordt gebracht, een autorisatie voor dat gebruik aan zijn directe downstreamgebruiker is verleend.
2.
Een downstreamgebruiker mag een stof die aan de in lid 1 vermelde criteria voldoet gebruiken mits het gebruik voldoet aan de voorwaarden van een voor dat gebruik aan een actor eerder in de toeleveringsketen verleende autorisatie.
3.
De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XIV wordt bepaald of de leden 1 en 2 van toepassing zijn op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
4.
De leden 1 en 2 zijn niet van toepassing op het volgende gebruik van stoffen:
```

### eu-reach-regulation-1907-2006 p-17fc624d2181093bdd0ed8bf (cited by lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0, lk-af8590e1-9200-46a6-96c3-7a48efbc7408)

```text
a)
gebruik in gewasbeschermingsmiddelen die binnen het toepassingsgebied van Richtlijn 91/414/EEG vallen;
b)
gebruik in biociden die binnen het toepassingsgebied van Richtlijn 98/8/EG vallen;
c)
gebruik als motorbrandstof die binnen het toepassingsgebied van Richtlijn 98/70/EG van het Europees Parlement en de Raad van 13 oktober 1998 betreffende de kwaliteit van benzine en van dieselbrandstof ( 22 ) valt;
d)
gebruik als brandstof in mobiele of vaste stookinstallaties voor mineraleolieproducten en gebruik als brandstof in gesloten systemen.
5.
In het geval van stoffen die uitsluitend autorisatieplichtig zijn omdat zij aan de criteria van artikel 57, onder a), b) of c), voldoen, of omdat zij uitsluitend vanwege gevaren voor de gezondheid van de mens overeenkomstig artikel 57, onder f), zijn aangewezen, zijn de leden 1 en 2 van dit artikel niet van toepassing op het volgende gebruik:
a)
gebruik in cosmetische producten die binnen het toepassingsgebied van Richtlijn 76/768/EEG vallen;
b)
gebruik in met levensmiddelen in aanraking komende materialen die binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
6.
De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen wanneer zij aanwezig zijn in ►M3 mengsels ◄ :
a)
onder een concentratiegrens van 0,1 gewichtsprocent (g/g), wat betreft de stoffen bedoeld in artikel 57, onder d), e) en f);
▼M3
b)
```

### eu-reach-regulation-1907-2006 p-1d43dce2ec12f915245c30ae (context by lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0)

```text
onder de in artikel 11, lid 3, van Verordening (EG) nr. 1272/2008 vermelde grenzen voor indeling van het mengsel als gevaarlijk, wat betreft alle overige stoffen.
▼C1
```

### eu-reach-regulation-1907-2006 p-ccac7937966882ee11c6cfd9 (context by lk-9f4f2de0-3c5d-4fc6-873c-ce41b580a430, lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1. ◄
1. Mogen niet worden gebruikt:
— in siervoorwerpen bestemd om licht- of kleureffecten te verkrijgen door verschillende fasen, bijvoorbeeld in sfeerlampen en asbakken,
— in scherts- en fopartikelen,
— in spelen voor een of meer personen of in alle voorwerpen die bestemd zijn om als zodanig te worden gebruikt, zelfs als deze fungeren als siervoorwerp.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht. ►M61
3. Mogen niet in de handel worden gebracht als zij een kleurstof bevatten, tenzij dat om fiscale redenen vereist is, of een geurstof of beide, en als zij:
— als brandstof kunnen worden gebruikt in decoratieve olielampen die bestemd zijn voor het grote publiek, en
— gevaarlijk zijn bij inademing en met H304 worden gekenmerkt.
◄
4. Decoratieve olielampen die voor het grote publiek bestemd zijn mogen slechts in de handel worden gebracht indien zij voldoen aan de door het Europees Comité voor Normalisatie (CEN) vastgestelde Europese norm inzake decoratieve olielampen (EN 14059). ►M61
5. Onverminderd de toepassing van andere bepalingen van de Unie inzake de indeling, etikettering en verpakking van stoffen en mengsels moeten de leveranciers ervoor zorgen dat de producten, voordat zij in de handel worden gebracht, aan de volgende voorschriften voldoen:
a) lampoliën die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, moeten zichtbaar, leesbaar en onuitwisbaar de volgende vermeldingen dragen: “Lampen die met deze vloeistof gevuld zijn buiten het bereik van kinderen houden”; en, uiterlijk op 1 december 2010, “Een klein slokje lampolie — of nog maar zuigen aan de pit van lampen — kan levensbedreigende longschade tot gevolg hebben”;
b) aanmaakvloeistoffen voor barbecues die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, moeten uiterlijk op 1 december 2010 leesbaar en onuitwisbaar de volgende vermelding dragen: “Een klein slokje aanmaakvloeistof kan levensbedreigende longschade tot gevolg hebben”;
c) lampoliën en aanmaakvloeistoffen voor barbecues die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, worden uiterlijk op 1 december 2010 verpakt in zwarte ondoorzichtige recipiënten van maximaal 1 liter. ◄ ►M61 ◄ ►M61 ◄
▼M5
4. Tris(2,3-dibroompropyl)fosfaat
```

### eu-reach-regulation-1907-2006 p-f0bbf8f74fd1c0b2606ad83a (cited by lk-9f4f2de0-3c5d-4fc6-873c-ce41b580a430)

```text
CAS-nr. 126-72-7
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
5. Benzeen
CAS-nr. 71-43-2
EG-nr. 200-753-7
1. Mag niet worden gebruikt in speelgoed of onderdelen van speelgoed indien de concentratie aan vrij benzeen groter is dan 5 mg/kg (0,0005 %) van het gewicht van het stuk speelgoed of onderdeel van het speelgoed.
2. Speelgoed en onderdelen van speelgoed die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
3. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer.
4. Punt 3 is echter niet van toepassing op:
a) brandstoffen die onder Richtlijn 98/70/EG vallen;
b) stoffen en mengsels die bestemd zijn om te worden gebruikt in industriële procedés waarbij geen grotere benzeenemissie kan plaatsvinden dan is voorzien in de bestaande wetgeving; ►M33
c) aardgas dat voor consumenten in de handel wordt gebracht, voor zover de concentratie aan benzeen lager blijft dan 0,1 volumeprocent. ◄
6. Asbestvezels
a) Crocidoliet
CAS-nr. 12001-28-4
b) Amosiet
CAS-nr. 12172-73-5
```

### eu-reach-regulation-1907-2006 p-57d42c3879418cbfc643f090 (context by lk-9f4f2de0-3c5d-4fc6-873c-ce41b580a430)

```text
c) Anthofylliet
CAS-nr. 77536-67-5
d) Actinoliet
CAS-nr. 77536-66-4
e) Tremoliet
CAS-nr. 77536-68-6
f) Chrysotiel
CAS-nr. 12001-29-5
CAS-nr. 132207-32-0
►M37
1. De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden.
Indien echter voor het gebruik van chrysotiel bevattende diafragma's voor elektrolyse-installaties die op 13 juli 2016 in gebruik waren, vrijstelling was verleend door een lidstaat overeenkomstig de versie van dit punt die tot die datum gold, is de eerste alinea tot 1 juli 2025 niet van toepassing op het gebruik in die installaties van dergelijke diafragma's of uitsluitend voor het onderhoud van dergelijke diafragma's gebruikt chrysotiel, mits dit gebruik plaatsvindt in overeenstemming met de overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad (*17) vastgestelde vergunningsvoorwaarden.
Elke downstreamgebruiker die van een dergelijke vrijstelling gebruikmaakt, moet uiterlijk op 31 januari van ieder kalenderjaar aan de lidstaat op het grondgebied waarvan de betrokken elektrolyse-installatie zich bevindt, een verslag toezenden waarin de hoeveelheid chrysotiel wordt vermeld die op grond van de vrijstelling in diafragma's wordt gebruikt. De lidstaat moet een afschrift daarvan aan de Europese Commissie toezenden.
Wanneer een lidstaat met het oog op de bescherming van de gezondheid en veiligheid van werknemers verlangt dat downstreamgebruikers chrysotiel in de lucht monitoren, moeten de resultaten daarvan in dat verslag worden opgenomen. ◄
2. Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn. De lidstaten mogen echter om redenen van gezondheidsbescherming het gebruik van dergelijke voorwerpen beperken, verbieden of aan bepaalde voorwaarden onderwerpen voordat deze worden verwijderd of aan vervanging toe zijn.
De lidstaten mogen het in de handel brengen van voorwerpen in hun geheel die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, toestaan onder bepaalde voorwaarden waardoor een hoog beschermingsniveau voor de menselijke gezondheid gewaarborgd is. De lidstaten delen die nationale maatregelen uiterlijk op 1 juni 2011 aan de Commissie mee. De Commissie maakt deze informatie openbaar.
3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage.
7. Tris(aziridinyl)fosfineoxide
CAS-nr. 545-55-1
EG-nr. 208-892-5
```

### eu-reach-regulation-1907-2006 p-86844130c77ac24acab99947 (context by lk-9f4f2de0-3c5d-4fc6-873c-ce41b580a430)

```text
►M26
VERORDENING (EU) Nr. 317/2014 VAN DE COMMISSIE van 27 maart 2014
L 93
24
28.3.2014
►M27
VERORDENING (EU) Nr. 474/2014 VAN DE COMMISSIE van 8 mei 2014
L 136
19
9.5.2014
►M28
VERORDENING (EU) Nr. 895/2014 VAN DE COMMISSIE van 14 augustus 2014
L 244
6
19.8.2014
►M29
VERORDENING (EU) 2015/282 VAN DE COMMISSIE van 20 februari 2015
L 50
1
21.2.2015
```

### eu-reach-regulation-1907-2006 p-95370cce49b26c6ff0ebc545 (cited by lk-9f4f2de0-3c5d-4fc6-873c-ce41b580a430)

```text
►M30
VERORDENING (EU) 2015/326 VAN DE COMMISSIE van 2 maart 2015
L 58
43
3.3.2015
►M31
VERORDENING (EU) 2015/628 VAN DE COMMISSIE van 22 april 2015
L 104
2
23.4.2015
M32
VERORDENING (EU) 2015/830 VAN DE COMMISSIE van 28 mei 2015
L 132
8
29.5.2015
►M33
VERORDENING (EU) 2015/1494 VAN DE COMMISSIE van 4 september 2015
L 233
2
5.9.2015
```

### eu-reach-regulation-1907-2006 p-85390c20401b48f538e5796e (context by lk-9f4f2de0-3c5d-4fc6-873c-ce41b580a430)

```text
►M34
VERORDENING (EU) 2016/26 VAN DE COMMISSIE van 13 januari 2016
L 9
1
14.1.2016
►M35
VERORDENING (EU) 2016/217 VAN DE COMMISSIE van 16 februari 2016
L 40
5
17.2.2016
►M36
VERORDENING (EU) 2016/863 VAN DE COMMISSIE van 31 mei 2016
L 144
27
1.6.2016
►M37
VERORDENING (EU) 2016/1005 VAN DE COMMISSIE van 22 juni 2016
L 165
4
23.6.2016
```

### eu-reach-regulation-1907-2006 p-56721f2f6e8cffef9b854e03 (context by lk-a31fb8f7-d62e-474d-b332-058875cce97e)

```text
b) ethylbroomacetaat
CAS-nr. 105-36-2
EG-nr. 203-290-9
c) propylbroomacetaat
CAS-nr. 35223-80-4
d) butylbroomacetaat
CAS-nr. 18991-98-5
EG-nr. 242-729-9
1. Mogen niet worden gebruikt in fop- en schertsartikelen of in mengsels of voorwerpen die bestemd zijn om als zodanig te worden gebruikt, bijvoorbeeld als bestanddeel van niespoeder en stinkbommen.
2. Fop- en schertsartikelen en mengsels of voorwerpen die bestemd zijn om als zodanig te worden gebruikt, en die niet met punt 1 in overeenstemming zijn, mogen niet in de handel gebracht worden.
3. De punten 1 en 2 zijn echter niet van toepassing op stinkbommen die niet meer dan 1,5 ml vloeistof bevatten.
12. 2-Naftylamine
CAS-nr. 91-59-8
EG-nr. 202-080-4 en zouten daarvan
13. Benzidine
CAS-nr. 92-87-5
EG-nr. 202-199-1 en zouten daarvan
14. 4-Nitrobifenyl
CAS-nr. 92-93-3
Einecs EG-nr. 202-204-7
```

### eu-reach-regulation-1907-2006 p-0f0f6b65c52d6a87c784c69e (cited by lk-a31fb8f7-d62e-474d-b332-058875cce97e)

```text
15. 4-Aminobifenyl, xenylamine
CAS-nr. 92-67-1
EG-nr. 202-177-1 en zouten daarvan
Voor de vermeldingen 12 tot en met 15 geldt:
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent.
16. Loodcarbonaten:
a) neutraal watervrij loodcarbonaat (PbCO3)
CAS-nr. 598-63-0
EG-nr. 209-943-4
b) triloodbis(carbonaat)dihydroxide 2Pb CO3-Pb(OH)2
CAS-nr. 1319-46-6
EG-nr. 215-290-6
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt. ►M21
De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik. De lidstaten die van deze afwijking gebruikmaken, stellen de Commissie daarvan in kennis. ◄
17. Loodsulfaten:
a) PbSO4
CAS-nr. 7446-14-2
EG-nr. 231-198-9
b) Pbx SO4
CAS-nr. 15739-80-7
```

### eu-reach-regulation-1907-2006 p-144381ed03410f5cc6d27142 (context by lk-a31fb8f7-d62e-474d-b332-058875cce97e)

```text
EG-nr. 239-831-0
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt. ►M21
De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik. De lidstaten die van deze afwijking gebruikmaken, stellen de Commissie daarvan in kennis. ◄
18. Kwikverbindingen
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt:
a) ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
— scheepsrompen;
— fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
— alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
b) voor de verduurzaming van hout;
c) voor de impregnatie van zware industriële textielproducten en garens bestemd voor de fabricage daarvan;
d) bij de behandeling van industrieel water, ongeacht het gebruik daarvan.
18bis. Kwik
CAS-nr. 7439-97-6
EG-nr. 231-106-7
1. Mag niet in de handel worden gebracht:
a) in koortsthermometers;
b) in andere meettoestellen bedoeld voor verkoop aan het grote publiek (zoals manometers, barometers, sfygmomanometers, andere thermometers dan koortsthermometers).
2. De beperkingen in punt 1 zijn niet van toepassing op meettoestellen die vóór 3 april 2009 in de Gemeenschap in gebruik waren. De lidstaten mogen echter het in de handel brengen van dergelijke meettoestellen beperken of verbieden.
3. De beperking in punt 1, onder b), is niet van toepassing op:
```

### eu-reach-regulation-1907-2006 p-3f4ed0d3b57648421ff58c8d (context by lk-a31fb8f7-d62e-474d-b332-058875cce97e)

```text
►M14
VERORDENING (EU) Nr. 109/2012 VAN DE COMMISSIE van 9 februari 2012
L 37
1
10.2.2012
►M15
VERORDENING (EU) Nr. 125/2012 VAN DE COMMISSIE van 14 februari 2012
L 41
1
15.2.2012
►M16
VERORDENING (EU) Nr. 412/2012 VAN DE COMMISSIE van 15 mei 2012
L 128
1
16.5.2012
►M17
VERORDENING (EU) Nr. 835/2012 VAN DE COMMISSIE van 18 september 2012
L 252
1
19.9.2012
```

### eu-reach-regulation-1907-2006 p-8c3c2055c948567a902a0944 (cited by lk-a31fb8f7-d62e-474d-b332-058875cce97e)

```text
►M18
VERORDENING (EU) Nr. 836/2012 VAN DE COMMISSIE van 18 september 2012
L 252
4
19.9.2012
►M19
VERORDENING (EU) Nr. 847/2012 VAN DE COMMISSIE van 19 september 2012
L 253
1
20.9.2012
►M20
VERORDENING (EU) Nr. 848/2012 VAN DE COMMISSIE van 19 september 2012
L 253
5
20.9.2012
►M21
VERORDENING (EU) Nr. 126/2013 VAN DE COMMISSIE van 13 februari 2013
L 43
24
14.2.2013
```

### eu-reach-regulation-1907-2006 p-93a605ad9413e7036052c1d3 (context by lk-a31fb8f7-d62e-474d-b332-058875cce97e)

```text
►M22
VERORDENING (EU) Nr. 348/2013 VAN DE COMMISSIE van 17 april 2013
L 108
1
18.4.2013
►M23
VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013
L 158
1
10.6.2013
►M24
VERORDENING (EU) Nr. 1272/2013 VAN DE COMMISSIE van 6 december 2013
L 328
69
7.12.2013
►M25
VERORDENING (EU) Nr. 301/2014 VAN DE COMMISSIE van 25 maart 2014
L 90
1
26.3.2014
```

### eu-reach-regulation-1907-2006 p-a0f963365c88c55c17502809 (context by lk-a6570a3b-f524-4bdb-986e-df85724117b2)

```text
b) een uniek referentienummer voor identificatie van de partij;
c) de lijst van ingrediënten overeenkomstig de nomenclatuur die is vastgesteld in de woordenlijst van gemeenschappelijke benamingen van ingrediënten overeenkomstig artikel 33 van Verordening (EG) nr. 1223/2009, of, bij ontbreken van een gemeenschappelijke benaming, de IUPAC-benaming. Bij ontbreken van een gemeenschappelijke benaming van ingrediënten of IUPAC-benaming, het CAS- en EG-nummer. De ingrediënten worden vermeld in afnemende volgorde van gewicht of volume van de ingrediënten op het moment van de samenstelling. Onder “ingrediënt” wordt verstaan elke stof die tijdens het samenstellen van het mengsel voor tatoeagedoeleinden wordt toegevoegd en daarin aanwezig is. Onzuiverheden worden niet als ingrediënten beschouwd. Indien de naam van een stof die als ingrediënt in de zin van deze vermelding wordt gebruikt, reeds overeenkomstig Verordening (EG) nr. 1272/2008 op het etiket moet worden vermeld, hoeft die ingrediënt niet overeenkomstig deze verordening te worden vermeld; ►C11
d) de aanvullende vermelding “pH-regelaar” voor stoffen die vallen onder lid 1, onder d), i); ◄
e) de vermelding “Bevat nikkel. Kan allergische reacties veroorzaken.” als het mengsel nikkel bevat onder de in aanhangsel 13 vermelde concentratiegrens;
f) de vermelding “Bevat zeswaardig chroom (VI). Kan allergische reacties veroorzaken.” als het mengsel chroom (VI) bevat onder de in aanhangsel 13 vermelde concentratiegrens;
g) veiligheidsvoorschriften voor het gebruik, voor zover deze niet reeds overeenkomstig Verordening (EG) nr. 1272/2008 op het etiket moeten worden vermeld.
De informatie moet duidelijk zichtbaar, gemakkelijk leesbaar en onuitwisbaar zijn aangebracht.
De informatie wordt vermeld in de officiële taal of talen van de lidstaat of -staten waar het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat of -staten anders is bepaald.
Indien er op de verpakking niet genoeg ruimte is voor de in de eerste alinea bedoelde informatie, wordt die informatie, behalve voor wat punt a) betreft, opgenomen in de gebruiksaanwijzing.
De persoon die het mengsel toedient, verstrekt de gegevens die overeenkomstig dit punt op de verpakking of in de gebruiksaanwijzing zijn vermeld aan de persoon die de procedure ondergaat voordat het mengsel voor tatoeagedoeleinden wordt gebruikt.
8. Mengsels zonder de tekst “Mengsel voor gebruik in tatoeages of permanente make-up” mogen niet voor tatoeagedoeleinden worden gebruikt.
9. Deze vermelding is niet van toepassing op stoffen die gassen zijn bij een temperatuur van 20 °C en druk van 101,3 kPa, of die een dampspanning genereren van meer dan 300 kPa bij een temperatuur van 50 °C, met uitzondering van formaldehyde (CAS-nr. 50-00-0, EG-nr. 200-001-8).
10. Deze vermelding is niet van toepassing op het in de handel brengen of het gebruiken van mengsels voor tatoeagedoeleinden die uitsluitend als medisch hulpmiddel of toebehoren van een medisch hulpmiddel in de zin van Verordening (EU) 2017/745 in de handel wordt gebracht of gebruikt. Wanneer een mengsel niet uitsluitend als medisch hulpmiddel of toebehoren van een medisch hulpmiddel in de handel is gebracht of kan worden gebruikt, zijn de voorschriften van Verordening (EU) 2017/745 en de voorschriften van deze verordening cumulatief van toepassing.
▼M67
76.
N,N-dimethylformamide
CAS-nr. 68-12-2
EG-nr. 200-679-5
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 12 december 2023 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 6 mg/m3 voor blootstelling via inademing en 1,1 mg/kg/dag voor blootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 12 december 2023 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
```

### eu-reach-regulation-1907-2006 p-c835b1fff3ba2f0aa2765241 (cited by lk-a6570a3b-f524-4bdb-986e-df85724117b2)

```text
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 12 december 2024 van toepassing op het in de handel brengen voor gebruik als of op het gebruik als oplosmiddel bij de rechtstreekse aanbrenging of de overbrenging van polyurethaancoating op textiel en papier of bij de productie van polyurethaanmembranen, en met ingang van 12 december 2025 van toepassing op het in de handel brengen voor gebruik als of op het gebruik als oplosmiddel bij het droog- en natspinnen van synthetische vezels.
▼M74
77. Formaldehyde
CAS-nr. 50-00-0
EG-nr. 200-001-8
en formaldehydeafgevende stoffen
1. Mogen na 6 augustus 2026 niet in de handel worden gebracht in voorwerpen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde die uit die voorwerpen vrijkomt hoger is dan:
a) 0,062 mg/m3 voor meubels en voorwerpen op houtbasis;
b) 0,080 mg/m3 voor andere voorwerpen dan meubels en voorwerpen op houtbasis.
De eerste alinea is niet van toepassing op:
a) voorwerpen waarin formaldehyde of formaldehydeafgevende stoffen van nature aanwezig zijn in de materialen waarvan die voorwerpen zijn gemaakt;
b) voorwerpen die uitsluitend bestemd zijn voor gebruik buitenhuis onder voorzienbare omstandigheden;
c) voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;
d) voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;
e) voorwerpen waarvoor de beperking van vermelding 72 geldt;
f) voorwerpen die biociden zijn, die onder het toepassingsgebied van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23) vallen;
g) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;
h) persoonlijke beschermingsmiddelen die onder het toepassingsgebied van Verordening (EU) 2016/425 vallen;
i) voorwerpen die bestemd zijn om direct of indirect met levensmiddelen in contact te komen, en onder het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen;
j) tweedehandsartikelen.
```

### eu-reach-regulation-1907-2006 p-7cf62e260b673fc8fcd2b1e5 (context by lk-a6570a3b-f524-4bdb-986e-df85724117b2)

```text
2. Mogen na 6 augustus 2027 niet in de handel worden gebracht in wegvoertuigen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde in het interieur van die voertuigen hoger is dan 0,062 mg/m3.
De eerste alinea is niet van toepassing op:
a) wegvoertuigen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij de formaldehydeconcentratie in het interieur van die voertuigen leidt tot blootstelling van het grote publiek;
b) tweedehandsvoertuigen.
▼M75
78. Synthetische polymeermicrodeeltjes:
vaste polymeren die aan beide volgende voorwaarden voldoen:
a) zij maken deel uit van deeltjes en vertegenwoordigen ten minste 1 % van het gewicht van die deeltjes; of zij vormen een continue oppervlaktecoating op deeltjes;
b) ten minste 1 % (naar gewicht) van de in punt a) bedoelde deeltjes voldoet aan een van de volgende voorwaarden:
i) alle afmetingen van de deeltjes zijn gelijk aan of kleiner dan 5 mm;
ii) de lengte van de deeltjes is gelijk aan of kleiner dan 15 mm en de verhouding lengte/diameter ervan is groter dan 3.
De volgende polymeren zijn van deze omschrijving uitgesloten:
a) polymeren die het resultaat zijn van een polymerisatieproces dat in de natuur heeft plaatsgevonden, ongeacht het proces waarmee zij zijn geëxtraheerd, en die geen chemisch gemodificeerde stoffen zijn;
b) polymeren die afbreekbaar zijn, zoals aangetoond overeenkomstig aanhangsel 15;
c) polymeren met een oplosbaarheid van meer dan 2 g/l, zoals aangetoond overeenkomstig aanhangsel 16;
d) polymeren zonder koolstofatomen in hun chemische structuur.
1. ►C14 Mogen niet in de handel worden gebracht als zodanig of, indien de synthetische polymeermicrodeeltjes aanwezig zijn om een gewenste eigenschap te verkrijgen, in mengsels in een concentratie van 0,01 gewichtsprocent of meer. ◄
2. Voor de toepassing van deze vermelding wordt verstaan onder:
a) “deeltje”: een miniem stukje materiaal, met uitzondering van afzonderlijke moleculen, met afgebakende fysieke grenzen;
b) “vaste stof”: een stof of mengsel anders dan een vloeistof of een gas;
```

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
Artikel 30
Gezamenlijk gebruik van gegevens
1.
Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is. Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek. Indien binnen het SIEF een relevant onderzoek beschikbaar is waarbij geen proeven op gewervelde dieren zijn verricht, kan een SIEF-deelnemer om het verslag van dat onderzoek verzoeken.
Binnen één maand na het verzoek verstrekt de eigenaar van het onderzoek de deelnemers die een verzoek hebben ingediend een bewijs van de gemaakte kosten. De deelnemer(s) en de eigenaar stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiervoor kunnen richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Indien zij daarover geen overeenstemming bereiken, worden de kosten gelijkelijk gedeeld. De eigenaar geeft binnen twee weken na ontvangst van de betaling toestemming om voor de registratie naar het volledige onderzoeksverslag te verwijzen. Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
2.
Indien een relevant op proeven gebaseerd onderzoek niet in het SIEF beschikbaar is, wordt er in elk SIEF slechts één onderzoek per informatie-eis uitgevoerd door een van zijn deelnemers, die namens de anderen optreedt. Zij nemen alle redelijke stappen om binnen de door het Agentschap gestelde termijn overeen te komen wie namens de andere deelnemers de proef moet uitvoeren en bij het Agentschap een onderzoekssamenvatting of uitgebreide onderzoekssamenvatting moet indienen. Indien er geen overeenstemming wordt bereikt bepaalt het Agentschap welke registrant of downstreamgebruiker de proef moet uitvoeren. Alle deelnemers aan het SIEF die een onderzoek behoeven, dragen bij aan de kosten van het onderzoek naar rato van het aantal deelnemende potentiële registranten. Deelnemers die het onderzoek niet zelf uitvoeren, hebben er recht op het volledige onderzoeksverslag te ontvangen binnen twee weken na betaling aan de deelnemer die het onderzoek heeft uitgevoerd.
3.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, op basis van proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, kan hij zijn registratie niet verder afwikkelen totdat hij de informatie aan de andere deelnemer(s) verstrekt. De andere deelnemer(s) wikkelen de registratie verder af zonder aan de betrokken informatie-eis te voldoen, met vermelding van de reden hiervoor in het registratiedossier. Het onderzoek wordt niet herhaald, tenzij de eigenaar van die informatie dit niet aan hen heeft verstrekt binnen twaalf maanden na de datum van registratie van de andere deelnemer(s), en het Agentschap besluit dat de proef door hen moet worden herhaald. Indien een registratie met deze informatie echter al door een andere registrant is ingediend, geeft het Agentschap de andere deelnemer(s) de toestemming naar de informatie in diens registratiedossier(s) te verwijzen. De andere registrant kan een gelijk deel van de kosten eisen van de andere deelnemer(s), mits hij hen het volledige onderzoeksverslag ter beschikking stelt; het betrokken bedrag kan voor de nationale rechter worden gevorderd.
4.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, dat niet is gebaseerd op proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, wikkelen de andere deelnemers van het SIEF de registratie verder af alsof er geen desbetreffend onderzoek in het SIEF beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig de leden 2 en 3 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Aan de eigenaar van het onderzoek die heeft geweigerd de kosten op te geven of het onderzoeksverslag te verstrekken, als bedoeld in lid 3 of lid 4, wordt een sanctie opgelegd overeenkomstig artikel 126.
TITEL IV
INFORMATIE IN DE TOELEVERINGSKETEN
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

### eu-reach-regulation-1907-2006 p-21c708815638de2519f21b00 (cited by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
b)
cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG;
c)
medische hulpmiddelen die binnendringend zijn of in direct contact komen met het lichaam, voor zover er communautaire voorschriften voor de indeling en kenmerking van gevaarlijke stoffen en ►M3 mengsels ◄ voorhanden zijn die eenzelfde niveau van informatie en bescherming verzekeren als Richtlijn 1999/45/EG;
d)
in levensmiddelen of veevoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:
i)
als levensmiddelenadditief in voor menselijke voeding bestemde waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG vallen;
ii)
als aroma in levensmiddelen die binnen het toepassingsgebied van Richtlijn 88/388/EEG en Beschikking 1999/217/EG vallen;
iii)
als toevoegingsmiddel voor diervoeding die binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 valt;
iv)
in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG valt.
7.
Vrijgesteld van de titels II, V en VI zijn:
a)
de in bijlage IV opgenomen stoffen, omdat vanwege hun intrinsieke eigenschappen de risico's die ze veroorzaken op grond van toereikende informatie minimaal worden geacht;
b)
de onder bijlage V vallende stoffen, omdat registratie van deze stoffen ongeschikt of onnodig wordt geacht en omdat het feit dat zij van deze titels zijn vrijgesteld, de doelstellingen van deze verordening onverlet laat;
```

### eu-reach-regulation-1907-2006 p-b1dde55bfca38f7c8047a24c (context by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
c)
overeenkomstig titel II geregistreerde stoffen, als zodanig of in ►M3 mengsels ◄ , die uit de Gemeenschap worden uitgevoerd door een actor in de toeleveringsketen en in de Gemeenschap worden wederingevoerd door dezelfde of een andere actor in dezelfde toeleveringsketen die aantoont:
i)
dat de wederingevoerde stof dezelfde is als de uitgevoerde stof;
ii)
dat hij overeenkomstig de artikelen 31 of 32 informatie over de uitgevoerde stof heeft ontvangen;
d)
stoffen, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, die zijn geregistreerd overeenkomstig titel II en die in de Gemeenschap worden teruggewonnen indien:
i)
de stof die resulteert uit het terugwinningsproces dezelfde is als de stof die is geregistreerd overeenkomstig titel II; en
ii)
bij de inrichting die de terugwinning verricht, de krachtens de artikelen 31 en 32 vereiste informatie over de overeenkomstig titel II geregistreerde stof beschikbaar is.
8.
Locatiegebonden geïsoleerde tussenproducten en vervoerde geïsoleerde tussenproducten zijn vrijgesteld van:
a)
titel II, hoofdstuk 1, uitgezonderd de artikelen 8 en 9; en
b)
titel VII.
9.
De bepalingen van titel II en titel VI zijn niet van toepassing op polymeren.
```

### eu-clp-regulation-1272-2008 p-3cd9bb09d59659049b69704d (context by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
indien de stof als in geslachtscellen mutagene stof van categorie 2 wordt ingedeeld of er op grond van het onderzoek of de onderzoeken bij herhaalde toediening aanwijzingen zijn dat de stof hyperplasie en/of preneoplastisch letsel kan induceren.”;
c) in kolom 2 wordt de tweede alinea van punt 8.9.1 vervangen door:
„Indien de stof als in geslachtscellen mutagene stof van categorie 1A of 1B wordt ingedeeld, geldt als standaard het vermoeden dat een genotoxisch mechanisme voor kankerverwekkendheid waarschijnlijk is. In dat geval zal een test naar kankerverwekkendheid normaliter niet vereist zijn.”.
15) In bijlage XIII, punt 1.3, worden het tweede en derde streepje, vervangen door:
— „—
de stof als kankerverwekkend (categorie 1A of 1B), mutageen in geslachtscellen (categorie 1A of 1B), of giftig voor de voortplanting (categorie 1A, 1B of 2) is ingedeeld, of
—
— er andere aanwijzingen voor chronische toxiciteit zijn, zoals aangegeven door de indelingen STOT (herhaalde blootstelling), categorie 1 (oraal, dermaal, inademing van gassen/dampen, inademing van stofdeeltjes/nevel/rook) of categorie 2 (oraal, dermaal, inademing van gassen/dampen, inademing van stofdeeltjes/nevel/rook) volgens Verordening (EG) nr. 1272/2008.”.
16) In de tabel van bijlage XVII, „Benaming van de stof of van de groepen van stoffen of van het preparaat” wordt als volgt gewijzigd:
a) vermelding 3 wordt vervangen door:
„3. Vloeibare stoffen of mengsels die overeenkomstig Richtlijn 1999/45/EG als gevaarlijk worden beschouwd of waarvoor de criteria van een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 vervuld zijn:
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1.”;
b) vermelding 40 wordt vervangen door:
„40. Stoffen die zijn ingedeeld als ontvlambare gassen van categorie 1 of 2, ontvlambare vloeistoffen van categorie 1, 2 of 3, ontvlambare vaste stoffen van categorie 1 of 2, stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen van categorie 1, 2 of 3, pyrofore vloeistoffen van categorie 1 of pyrofore vaste stoffen van categorie 1, ongeacht of zij in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn opgenomen.”.
```

### eu-clp-regulation-1272-2008 p-3b756b376540ea2314d4a727 (cited by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
Artikel 59
Wijziging van Verordening (EG) Nr. 1907/2006 vanaf 1 juni 2015
Verordening (EG) nr. 1907/2006 zal met ingang van 1 juni 2015 als volgt gewijzigd worden:
1) Artikel 14, lid 2, wordt vervangen door:
„2.
De chemische veiligheidsbeoordeling overeenkomstig lid 1 is niet verplicht voor een stof die aanwezig is in een preparaat indien de concentratie van die stof in het preparaat lager is dan:
a) de ondergrens van artikel 11, lid 3, van Verordening (EG) nr. 1272/2008,
b) 0,1 gewichtsprocent (g/g) indien de stof aan de criteria in bijlage XIII van deze verordening voldoet.”.
2) Artikel 31 wordt als volgt gewijzigd:
a) lid 1, onder a), wordt vervangen door:
„a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of”;
b) lid 3 wordt vervangen door:
„3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C9
a) in een afzonderlijke concentratie van ≥ 1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat die gevaren voor de gezondheid van de mens of voor het milieu inhoudt; of
▼B
b) in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c) een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.”;
```

### eu-clp-regulation-1272-2008 p-533c4bf280d2c64e3ed39a0a (cited by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
c) lid 4 wordt vervangen door:
„4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.”.
3) Artikel 56, lid 6, onder b), wordt vervangen door:
„b)
onder de in artikel 11, lid 3, van Verordening (EG) nr. 1272/2008 vermelde grenzen voor indeling van het mengsel als gevaarlijk, wat betreft alle overige stoffen.”.
4) In artikel 65 worden de woorden „en Richtlijn 1999/45/EG” geschrapt.
5) Bijlage II wordt als volgt gewijzigd:
a) punt 1.1 wordt vervangen door:
„1.1. Identificatie van de stof of het mengsel
De voor de identificatie van een stof gebruikte naam moet gelijk zijn aan de naam op het etiket overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008.
De voor de identificatie van een mengsel gebruikte naam moet gelijk zijn aan de naam op het etiket overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008.”;
b) voetnoot 1 bij punt 3.3, onder a), eerste streepje, wordt geschrapt;
c) punt 3.6 wordt vervangen door:
„3.6 Indien het Agentschap overeenkomstig artikel 24 van Verordening (EG) nr. 1272/2008 heeft besloten dat op het etiket of het veiligheidsinformatieblad de chemische identiteit van een stof vertrouwelijk mag blijven, wordt de chemische aard daarvan omschreven in punt 3, teneinde een veilige hantering te waarborgen.
De naam op het veiligheidsinformatieblad (onder meer voor de toepassing van bovengenoemde punten 1.1, 3.2, 3.3 en 3.5), is dezelfde als die op het etiket en die welke is overeengekomen overeenkomstig de procedure van artikel 24 van Verordening (EG) nr. 1272/2008.”.
6) Bijlage VI, afdeling 4.3 wordt vervangen door:
„4.3. In voorkomend geval, specifieke concentratiegrenzen als gevolg van de toepassing van artikel 10 van Verordening (EG) nr. 1272/2008.”.
7) Bijlage XVII wordt als volgt gewijzigd:
a) in de kolom „Benaming van de stof of de groepen van stoffen of van het mengsel” van de tabel in vermelding 3 worden de woorden „die overeenkomstig Richtlijn 1999/45/EG als gevaarlijk worden beschouwd” geschrapt;
```

### eu-clp-regulation-1272-2008 p-01117a3835d78b13debedc44 (context by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
b) in de kolom „Beperkingsvoorwaarden” van de tabel wordt vermelding 28 als volgt gewijzigd:
i) punt 1, tweede streepje, wordt vervangen door:
— „—
hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.”;
ii) punt 2, onder d), wordt vervangen door:
„d)
kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen.”.
```

### eu-reach-regulation-1907-2006 p-0e4b6e673b317d4aebb66fb7 (context by lk-aa8a2f5c-b852-4d29-a8bc-09118ab047e9)

```text
▼M78
79. Undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen:
a) met een lineaire of vertakte perfluoropentylgroep met de formule C5F11-, die rechtstreeks met een ander koolstofatoom verbonden is, als een van de structurele elementen, of
b) met een lineaire of vertakte perfluorhexylgroep met de formule C6F13-.
De volgende stoffen zijn van deze omschrijving uitgesloten:
a) C6F14;
b) C6F13-C(=O)OH, C6F13-C(=O)O-X′ or C6F13-CF2-X′ (waarbij X′ = eender welke groep, met inbegrip van zouten);
c) alle stoffen met een perfluoralkylgroep met de formule C6F13-, die rechtstreeks met een zuurstofatoom in een van de niet-eindstandige koolstofatomen zijn verbonden.
1. Mogen vanaf 10 oktober 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, gemeten in homogeen materiaal, in:
a) textiel, leder, bont en huiden in kledingstukken en -accessoires voor het grote publiek;
b) schoeisel voor het grote publiek;
c) papier en karton dat wordt gebruikt als met levensmiddelen in contact komend materiaal, binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004;
d) mengsels voor het grote publiek;
e) cosmetische producten zoals gedefinieerd in artikel 2, lid 1, punt a), van Verordening (EG) nr. 1223/2009.
2. Mogen vanaf 10 oktober 2027 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, gemeten in homogeen materiaal, in textiel, leder, bont en huiden, met uitzondering van kleding en aanverwante accessoires als bedoeld in lid 1, voor het grote publiek.
3. De leden 1 en 2 zijn niet van toepassing op:
a) persoonlijke beschermingsmiddelen die bedoeld zijn om gebruikers te beschermen tegen risico’s die binnen het toepassingsgebied van risicocategorie III, punten a), c) tot en met f), h) en l), van bijlage I bij Verordening (EU) 2016/425 vallen;
b) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;
c) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/746 vallen;
d) textiel dat als bouwtextiel wordt gebruikt.
```

### eu-reach-regulation-1907-2006 p-0f7cef38ac2831358a42b610 (cited by lk-aa8a2f5c-b852-4d29-a8bc-09118ab047e9)

```text
4. Mogen vanaf 10 april 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, in:
a) brandblusschuim en brandbestrijdingsschuimconcentraten voor opleiding en voor tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
b) brandblusschuim en brandbestrijdingsschuimconcentraten voor openbare brandweerdiensten, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU van het Europees Parlement en de Raad (*31) vallen en zij het schuim en de uitrusting uitsluitend voor dat doel gebruiken.
5. Mogen vanaf 10 oktober 2029 niet in de handel worden gebracht of worden gebruikt in brandblusschuim en brandbestrijdingsschuimconcentraten voor de burgerluchtvaart (met inbegrip van burgerluchthavens) in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA verwante stoffen.
6. De leden 1, 2, 4 en 5 zijn niet van toepassing op stoffen met een perfluoralkylgroep met de formule C6F13- die rechtstreeks met een zwavelatoom is verbonden, die verboden zijn in bijlage I bij Verordening (EU) 2019/1021 van het Europees Parlement en de Raad (*32).
7. In afwijking van lid 1 is dat lid niet van toepassing op voorwerpen en mengsels die vóór 10 oktober 2026 in de handel zijn gebracht.
8. In afwijking van lid 2 is dat lid niet van toepassing op voorwerpen die vóór 10 oktober 2027 in de handel zijn gebracht.
9. Voor de toepassing van deze vermelding zijn aan PFHxA verwante stoffen stoffen die gezien hun moleculaire structuur worden geacht te kunnen vervallen tot of worden omgezet in PFHxA.
▼M81
80. N,N-Dimethylaceetamide (DMAC)
CAS-nr. 127-19-5
EG-nr. 204-826-4
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 13 mg/m3 voor langetermijnblootstelling via inademing en 1,8 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 23 juni 2029 van toepassing op het in de handel brengen voor gebruik of op het gebruik als oplosmiddel bij de vervaardiging van synthetische of kunstmatige vezels.
81. 1-ethylpyrrolidine-2-on (NEP)
CAS-nr. 2687-91-4
EG-nr. 220-250-6
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 4,0 mg/m3 voor langetermijnblootstelling via inademing en 2,4 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
```

### eu-reach-regulation-1907-2006 p-f4427e67485e037aa0792851 (context by lk-aa8a2f5c-b852-4d29-a8bc-09118ab047e9)

```text
▼M83
82. Per- en polyfluoralkylstoffen (PFAS), gedefinieerd als: stoffen die ten minste één volledig gefluoreerd methyl- (CF3) of methyleen- (CF2) koolstofatoom bevatten (zonder eraan gebonden H/Cl/Br/I).
1. Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS.
2. Lid 1 is niet van toepassing op:
a) ►C15 perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen; ◄
b) ►C15 lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14 PFCA’s), met inbegrip van zouten daarvan en alle combinaties van deze producten, waarvoor een beperking geldt op grond van vermelding 68; ◄
c) undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79.
3. Bij het bepalen van de concentratie van de som van alle PFAS worden de stoffen waarop de afwijking van lid 2 van toepassing is, in de bepaling opgenomen.
4. In afwijking van lid 1 mag de concentratie van PFAS in fluorvrij blusschuim afkomstig van de volgens de beste beschikbare technieken gereinigde apparatuur, met uitzondering van draagbare blustoestellen, niet hoger zijn dan 50 mg/l voor de som van alle PFAS.
De Commissie evalueert deze afwijking uiterlijk op 23 oktober 2030.
5. In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:
a) tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;
b) tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;
c) tot en met 23 oktober 2035 in blusschuim voor:
i) inrichtingen die onder Richtlijn 2012/18/EU vallen. Burgerluchtvaart (met inbegrip van burgerluchthavens) valt niet onder deze afwijking;
ii) installaties die deel uitmaken van de offshore olie- en gasindustrie;
iii) militaire vaartuigen;
iv) civiele schepen die vóór 23 oktober 2025 werden uitgerust met blusschuim aan boord.
6. In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:
a) tot en met 23 april 2027 voor:
```

### eu-reach-regulation-1907-2006 p-81bb997819a7f96ab48ebc8f (context by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
Deze bijlage beschrijft de informatie die aan bod kan komen in een sociaaleconomische analyse (SEA) als bedoeld in artikel 62, lid 5, onder a), die ingediend wordt samen met een aanvraag voor autorisatie of in verband met een voorgestelde beperking als bedoeld in artikel 68, lid 6, onder b).
Het Agentschap stelt richtsnoeren op voor de opstelling van SEA's. SEA's, of bijdragen daartoe, worden ingediend in de overeenkomstig artikel 111 door het Agentschap gespecificeerde indeling.
De mate waarin de SEA ingaat op details en het toepassingsgebied van de SEA, of van de bijdragen daartoe, is een verantwoordelijkheid van de aanvrager voor autorisatie of, in het geval van een voorgestelde beperking, van de belanghebbende partij. In de verstrekte informatie kunnen de sociaaleconomisch gevolgen op elk niveau aan bod komen.
Een SEA kan betrekking hebben op:
—
de gevolgen van het toekennen of het weigeren van een autorisatie voor de aanvragers, of, in het geval van een voorgestelde beperking, voor het bedrijfsleven (bijvoorbeeld fabrikanten en importeurs). De gevolgen voor alle andere actoren in de toeleveringsketen, de downstreamgebruikers en de gelieerde bedrijven, de commerciële gevolgen voor investeringen, onderzoek en ontwikkeling, innovatie, eenmalige en exploitatiekosten (naleving, overgangsregelingen, wijzigingen in bestaande processen, rapportage- en toezichtsystemen, installatie van nieuwe technologie, enz.), rekening houdend met algemene trends op de markt en in de technologie;
—
de gevolgen van het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking, voor de consument. Voorbeelden zijn: productprijzen, wijzigingen van de samenstelling, kwaliteit of prestaties van een product, productaanbod, keuze voor de consument en gevolgen voor de gezondheid en het milieu, voor zover die voor de consument relevant zijn;
—
de sociale gevolgen van het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking. Bijvoorbeeld: werkzekerheid en werkgelegenheid;
—
beschikbaarheid, geschiktheid en technische haalbaarheid van alternatieve stoffen en/of technieken, en de economische gevolgen daarvan, informatie over het tempo van en de kans op technologische veranderingen in de betrokken sectoren. Voor een aanvraag voor autorisatie: de sociale en/of economische gevolgen van het gebruik van beschikbare alternatieven;
—
ruimere gevolgen voor de handel, het concurrentievermogen en de economische ontwikkeling (met name voor kleine en middelgrote ondernemingen en voor derde landen) door het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking. Hierbij kunnen plaatselijke, regionale, nationale of internationale aspecten worden bekeken;
—
voor een voorgestelde beperking, de voorstellen voor andere al dan niet regelgevende maatregelen waarmee het doel van de voorgestelde beperking zou kunnen worden bereikt (rekening houdend met de bestaande wetgeving). Dit houdt een beoordeling in van de doeltreffendheid en van de kosten van alternatieve risicobeheersmaatregelen;
—
voor een voorgestelde beperking of geweigerde autorisatie, de voordelen voor de gezondheid en het milieu en de sociale en economische baten van de voorgestelde beperking. Bijvoorbeeld: gezondheid van de werknemers, milieuprestaties en spreiding van deze voordelen, vanuit bijvoorbeeld geografisch oogpunt of per bevolkingsgroep;
—
in een SEA kunnen ook andere kwesties aan bod komen die aanvragers of belanghebbende partijen relevant vinden.
```

### eu-reach-regulation-1907-2006 p-34dc636b313514263b5e8708 (cited by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
BIJLAGE XVII
▼M5
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN, MENGSELS EN VOORWERPEN
Voor stoffen die in deze bijlage zijn opgenomen omdat hiervoor beperkingen waren vastgesteld in Richtlijn 76/769/EEG (de vermeldingen 1 tot en met 58) gelden de beperkingen niet voor de opslag, bewaring, behandeling, overbrenging in recipiënten of overbrenging van de ene recipiënt naar de andere van die stoffen met het oog op uitvoer, tenzij de vervaardiging van die stoffen verboden is.
Kolom 1
Benaming van de stof of groep van stoffen of van het mengsel
Kolom 2
Beperkingsvoorwaarden
1. Polychloorterfenylen (pct’s)
Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— in mengsels, met inbegrip van afgewerkte oliën, of in apparaten, in een concentratie van meer dan 50 mg/kg (0,005 gewichtsprocent).
2. Chlooretheen (vinylchloride)
CAS-nr. 75-01-4
EG-nr. 200-831-0
Mag niet worden gebruikt als drijfgas in spuitbussen voor welk gebruik dan ook.
Spuitbussen die de stof als drijfgas bevatten, mogen niet in de handel worden gebracht.
▼M6
►M3
3. Vloeibare stoffen of mengsels ►M3 — ◄ of waarvoor de criteria van een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 vervuld zijn:
```

### eu-reach-regulation-1907-2006 p-512d94607573df79108bb092 (context by lk-acfabdc2-e8bf-4693-809e-56c566168a60)

```text
9.1. Titel van blootstellingsscenario 1
9.1.1. Blootstellingsscenario
9.1.2. Beoordeling van de blootstelling
9.2. Titel van blootstellingsscenario 2
9.2.1. Blootstellingsscenario
9.2.2. Beoordeling van de blootstelling
enz.
10. KARAKTERISERING VAN DE RISICO'S
10.1. Titel van blootstellingsscenario 1
10.1.1. Gezondheid van de mens
10.1.1.1. Werknemers
10.1.1.2. Consumenten
10.1.1.3. Indirecte blootstelling van de mens via het milieu
10.1.2. Milieu
10.1.2.1. Aquatisch compartiment (inclusief sediment)
10.1.2.2. Terrestrisch compartiment
10.1.2.3. Luchtcompartiment
10.1.2.4. Microbiologische activiteit in rioolwaterzuiveringsinstallaties
10.2. Titel van blootstellingsscenario 2
10.2.1. Gezondheid van de mens
```

### eu-reach-regulation-1907-2006 p-ed4bf9216d9c5365b9f37521 (cited by lk-acfabdc2-e8bf-4693-809e-56c566168a60)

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

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (context by lk-acfabdc2-e8bf-4693-809e-56c566168a60; excerpt; retrieve the complete passage with source.passages)

```text
0.1.2. De informatie over stoffen die in het veiligheidsinformatieblad wordt gegeven, moet overeenkomen met de informatie in de registratie en het chemischeveiligheidsrapport, indien dat vereist is. Als een chemischeveiligheidsrapport is opgesteld, wordt/worden het/de desbetreffende blootstellingsscenario(’s) als bijlage bij het veiligheidsinformatieblad gevoegd.
0.1.3. Het veiligheidsinformatieblad vermeldt in elk relevant onderdeel of het nanovormen bestrijkt en welke dat zijn, en koppelt de relevante veiligheidsinformatie aan elk van deze nanovormen. Zoals bepaald in bijlage VI wordt de term “nanovorm” in deze bijlage gebruikt voor een nanovorm of een verzameling van vergelijkbare nanovormen.
0.2. Algemene voorschriften voor de samenstelling van een veiligheidsinformatieblad
0.2.1. Het veiligheidsinformatieblad moet het gebruikers mogelijk maken de nodige maatregelen te nemen voor de bescherming van de gezondheid en de veiligheid op het werk en de bescherming van het milieu. De opsteller van het veiligheidsinformatieblad moet er rekening mee houden dat een veiligheidsinformatieblad zijn publiek moet voorlichten over de gevaren van een stof of mengsel en informatie moet verstrekken over hoe de stof of het mengsel veilig kan worden opgeslagen, gehanteerd en verwijderd.
0.2.2. De informatie die in veiligheidsinformatiebladen wordt verstrekt, moet ook voldoen aan de voorschriften van Richtlijn 98/24/EG. Het veiligheidsinformatieblad moet met name werkgevers in staat stellen na te gaan of er gevaarlijke chemische agentia op de werkplek aanwezig zijn en de eventuele risico’s van het gebruik ervan voor de veiligheid en de gezondheid van de werknemers te beoordelen.
0.2.3. De informatie in het veiligheidsinformatieblad moet duidelijk en beknopt zijn. Het veiligheidsinformatieblad moet worden opgesteld door een bevoegde persoon, die rekening houdt met de specifieke behoeften en kennis van het gebruikerspubliek, voor zover die bekend zijn. Leveranciers van stoffen en mengsels moeten ervoor zorgen dat die bevoegde personen de juiste opleiding, en ook bijscholing, krijgen.
0.2.4. In het veiligheidsinformatieblad moet eenvoudige, duidelijke en precieze taal worden gebruikt en moeten jargon, acroniemen en afkortingen worden vermeden. Vermeldingen zoals “kan gevaarlijk zijn”, “geen gevolgen voor de gezondheid”, “veilig in de meeste gebruiksomstandigheden”, “ongevaarlijk” of andere vermeldingen die erop wijzen dat de stof of het mengsel ongevaarlijk is of andere vermeldingen die niet in overeenstemming zijn met de indeling van die stof of dat mengsel, mogen niet worden gebruikt.
0.2.5. Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld. Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven. Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging.
0.3. Vorm van het veiligheidsinformatieblad
0.3.1. Een veiligheidsinformatieblad heeft geen vaste lengte. De lengte van een veiligheidsinformatieblad staat in verhouding tot het gevaar dat de stof of het mengsel inhoudt, alsook tot de beschikbare informatie.
0.3.2. Alle bladzijden van een veiligheidsinformatieblad, met inbegrip van de bijlagen, moeten worden genummerd en moeten ofwel een aanduiding bevatten van de lengte van het veiligheidsinformatieblad (zoals “blz. 1 van 3”) ofwel een aanduiding of er nog een bladzijde volgt (zoals “Vervolg op de volgende bladzijde” of “Einde van het veiligheidsinformatieblad”).
0.4. Inhoud van het veiligheidsinformatieblad
De informatie die overeenkomstig deze bijlage vereist is moet, indien van toepassing en beschikbaar, op het veiligheidsinformatieblad worden opgenomen in de desbetreffende punten die in deel B worden gespecificeerd. Het veiligheidsinformatieblad mag geen blanco punten bevatten.
0.5. Andere informatievoorschriften
In bepaalde gevallen kan het, gezien de zeer diverse eigenschappen van stoffen en mengsels, nodig zijn in de desbetreffende punten aanvullende relevante en beschikbare informatie te vermelden.
Aanvullende veiligheids- en milieu-informatie is vereist om te voldoen aan de behoeften van zeevarenden en andere personen die werkzaam zijn in het bulkvervoer van gevaarlijke goederen op zee of over de binnenwateren met bulkcarriers of tankschepen waarop de regelgeving van de Internationale Maritieme Organisatie (IMO) of nationale regelgeving van toepassing is. Punt 14.7 beveelt aan om essentiële informatie over de indeling op te nemen wanneer een dergelijke lading in bulk wordt vervoerd overeenkomstig de desbetreffende instrumenten van de IMO. Schepen die olie of brandstofolie, als omschreven in bijlage I bij het Marpol-Verdrag ( 33 ), in bulk vervoeren of stookolie bunkeren, moeten vóór het laden worden voorzien van een “material safety data sheet” overeenkomstig de resolutie “Recommendations for Material Safety Data Sheets (MSDS) for MARPOL Annex I Oil Cargo and Oil Fuel” (MSC.286(86)) van de Maritieme Veiligheidscommissie van de IMO. Met het oog op een geharmoniseerd veiligheidsinformatieblad voor maritiem en niet-maritiem gebruik mogen de aanvullende bepalingen van Resolutie MSC.286(86) daarom in voorkomend geval bij het vervoer over zee van ladingen en mariene stookolie die onder bijlage I bij Marpol vallen, worden opgenomen in de veiligheidsinformatiebladen.
0.6. Eenheden
De meeteenheden die bij Richtlijn 80/181/EEG van de Raad ( 34 ) zijn vastgesteld, moeten worden gebruikt.
0.7. Bijzondere gevallen
Veiligheidsinformatiebladen zijn ook vereist voor de bijzondere gevallen die zijn opgenomen in punt 1.3 van bij
[... 107 more characters]
```

### eu-reach-regulation-1907-2006 p-7fe55389d1d51e7658e7c662 (context by lk-af8590e1-9200-46a6-96c3-7a48efbc7408)

```text
Artikel 55
Doel van de autorisatie en overwegingen ten aanzien van vervanging
Deze titel heeft tot doel de goede werking van de interne markt te waarborgen en er tegelijkertijd voor te zorgen dat de risico's van zeer zorgwekkende stoffen naar behoren worden beheerst en dat deze stoffen gestaag worden vervangen door geschikte alternatieve stoffen of technieken, mits die economisch haalbaar en technisch uitvoerbaar zijn. Hiertoe analyseren alle fabrikanten, importeurs en downstreamgebruikers die een autorisatieaanvraag doen of er alternatieven beschikbaar zijn en overwegen zij de risico's, alsmede de technische en economische haalbaarheid van vervanging.
```


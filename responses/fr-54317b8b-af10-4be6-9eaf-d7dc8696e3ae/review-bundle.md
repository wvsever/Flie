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
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-c1fc9b76-17f2-4979-b969-6c134df986a0

- inputSha256: `fad12c6745478b5caec390ecb02171873cb94ce71ca6a93fd505fa6cfd54d44c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (context), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1fc9b76-17f2-4979-b969-6c134df986a0","kind":"obligation","title":"REACH Annex XVII entry 82: site-specific PFAS foam management plan","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"Met ingang van 23 oktober 2026 wordt het gebruik van PFAS in blusschuim in een concentratie van 1 mg/l of meer voor de som van alle PFAS overeenkomstig lid 1 en lid 6, punt c), onderworpen aan de voorwaarden van dit lid. De gebruiker:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"stelt een beheerplan voor PFAS-houdend blusschuim op dat specifiek betrekking heeft op de locatie waar het PFAS-houdend blusschuim wordt gebruikt, met daarin onder meer:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"Het beheerplan wordt jaarlijks herzien en wordt ten minste 15 jaar ter beschikking gehouden voor inspectie, op verzoek, door de bevoegde autoriteiten."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"bijzonderheden over de gebruiksomstandigheden en de volumes van het blusschuim op de locatie, waarbij wordt gedocumenteerd hoe aan de voorwaarden van punt b) is voldaan;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"informatie over de inzameling en de passende behandeling overeenkomstig punt c);"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"bijzonderheden over het soort reiniging, de reinigingsmethoden en het onderhoud van de apparatuur;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"plannen die moeten worden uitgevoerd in geval van accidentele lekkage/lozing van blusschuim, in voorkomend geval met inbegrip van de documentatie van de follow-upmaatregelen;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"een strategie voor de vervanging van PFAS-houdend blusschuim door fluorvrij blusschuim."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"beperkt de emissies naar de milieucompartimenten en de rechtstreekse en onrechtstreekse blootstelling van de mens aan blusschuim tot het laagste technisch en praktisch haalbare niveau;"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"zorgt ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, voor zover dat technisch en praktisch mogelijk is, gescheiden worden ingezameld en worden verwerkt met het oog op een passende behandeling op zodanige wijze dat de aanwezige hoeveelheid PFAS wordt vernietigd of onomkeerbaar wordt omgezet;"}],"actor":{"text":"User of PFAS foam under entry 82 points 1 and 6(c).","evidenceIds":["e1"]},"action":{"text":"Create a site-specific PFAS foam management plan covering site use conditions and volumes and evidence of minimised emissions/exposure, collection and treatment, equipment cleaning and maintenance, accidental leak/spill response including follow-up documentation where relevant, and a substitution strategy for fluorine-free foam.","evidenceIds":["e2","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Use within paragraph 7: use pursuant to paragraph 1 and paragraph 6(c), with aggregate PFAS concentration at least 1 mg/L.","evidenceIds":["e1"]}],"timing":[{"text":"From 23 October 2026.","evidenceIds":["e1"]},{"text":"Review annually and retain for inspection on request for at least 15 years.","evidenceIds":["e3"]}],"limitations":["Entry 82 paragraph 7(d)(i)–(v). Do not extend paragraph 7 automatically to portable extinguishers under paragraph 6(b); distinguish the separate paragraph 9 user labelling duty. Verify paragraph 2 exclusions, paragraph 3 aggregate calculation, paragraph 4 residual contamination derogation and full use scenario. Plan is not permission to use restricted foam.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-23","evidenceIds":["e1"],"note":"Entry 82 paragraph 7: the conditions of use, with the management plan of point (d), apply from 23 October 2026."},"applicationUntil":{"status":"UNKNOWN","note":"Paragraph 7 has no end date of its own. The uses of paragraph 6(c) are allowed only up to and including 23 October 2035, and paragraph 1 bans other use from 23 October 2030."},"verifiedOn":"2026-12-24"}}
```

## lk-c2909afd-338b-44c8-8af7-273e319704f6

- inputSha256: `e6aeaaec4c81cf34a12f129efd04500fc3e3b3fe51a398a73647280a03a58c8c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-11c76841433d476c57d25e21 (context), eu-reach-regulation-1907-2006/p-93ef8c9a4a2a462bdb1f3f68 (cited), eu-reach-regulation-1907-2006/p-80249697ee5a09094aa80c15 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2909afd-338b-44c8-8af7-273e319704f6","kind":"obligation","title":"REACH Annex II 15.1 — authorisation restrictions and conditions in SDS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-93ef8c9a4a2a462bdb1f3f68","quote":"Wanneer de stof of het mengsel als behandeld in dit veiligheidsinformatieblad aan specifieke bepalingen van de Unie inzake bescherming van de menselijke gezondheid en het milieu is onderworpen (zoals krachtens titel VII verleende autorisaties of krachtens titel VIII opgelegde beperkingen), moeten deze worden vermeld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-93ef8c9a4a2a462bdb1f3f68","quote":"Indien een op grond van titel VII verleende autorisatie aan een downstreamgebruiker van de stof of het mengsel voorwaarden of monitoringregelingen oplegt, moeten deze worden vermeld."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1","e2"]},"action":{"text":"State applicable specific EU human-health and environmental provisions, including authorisations and restrictions, and any downstream-user conditions or monitoring arrangements imposed by an authorisation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Relevant specific provisions apply; authorisation conditions or monitoring arrangements where imposed.","evidenceIds":["e1","e2"]}],"limitations":["Verify current Annex XIV/XVII entries and the actual authorisation decision; the SDS is not the authorisation itself.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e3","e4"],"note":"The quoted text of REACH Annex II, point 15.1, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0

- inputSha256: `6794964d88118f32161d872df7881c201ead230312af26fde3cadb0ac0d84144`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (context), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (cited), eu-reach-regulation-1907-2006/p-127c37fec4b6ef97ddaf44bc (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0","kind":"obligation","title":"REACH Annex II 1.2: the safety data sheet describes the relevant identified uses and the uses advised against","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen)."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"Indien een chemischeveiligheidsrapport vereist is, moet de informatie in dit punt van het veiligheidsinformatieblad overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Must give at least a brief description of the identified uses of the substance or mixture that are relevant for the recipient or recipients. Must state, where applicable, the uses that the supplier advises against and why; this need not be an exhaustive list.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where a chemical safety report is required, the information in this subsection must be consistent with the identified uses in the chemical safety report and with the exposure scenarios from that report set out in the annex to the safety data sheet. Without a required report this consistency condition does not apply.","evidenceIds":["e3"]},{"text":"Uses advised against: only where applicable.","evidenceIds":["e2"]}],"limitations":["When a chemical safety report is required follows from other provisions of REACH and is not decided here.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e4","e5"],"note":"The quoted text of REACH Annex II, point 1.2, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c8a93f09-a450-4926-bbb0-25dc8df1f491

- inputSha256: `0d7b86c751f545389af99bf5e9bf7d9220a851ac7572ec145b0830a0c3465ec8`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a4ae69ab529365ecac9676c7 (context), eu-reach-regulation-1907-2006/p-11c76841433d476c57d25e21 (cited), eu-reach-regulation-1907-2006/p-93ef8c9a4a2a462bdb1f3f68 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8a93f09-a450-4926-bbb0-25dc8df1f491","kind":"obligation","title":"REACH Annex II 13.1 — waste treatment and contaminated packaging","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"specificeert afvalverwerkingsrecipiënten en -methoden, met inbegrip van de passende afvalverwerkingsmethoden voor zowel de stof en het mengsel als de verontreinigde verpakking (bijvoorbeeld verbranding, recycling, storten);"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"specificeert de fysische/chemische eigenschappen die van invloed kunnen zijn op de afvalverwerkingsopties;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"ontmoedigt de lozing van afvalwater in het milieu;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"vermeldt in voorkomend geval speciale voorzorgsmaatregelen voor een aanbevolen afvalverwerkingsoptie."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"Er wordt verwezen naar eventuele bepalingen van de Unie inzake afval; indien deze ontbreken, wordt verwezen naar relevante nationale of regionale bepalingen."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Specify waste treatment containers and methods for the substance or mixture and contaminated packaging; relevant properties and precautions; discourage wastewater discharge and refer to applicable waste provisions.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["SDS content is not a waste permit, waste classification or permission to discharge; check Belgian regional waste rules separately.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e6","e7"],"note":"The quoted text of REACH Annex II, point 13.1, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd

- inputSha256: `e7fae1588f3d9c1f5a0cc121e97e009fc864220ccdd7c994ed0a0840c4d398e6`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-fb65632594714534e954f261 (context), eu-reach-regulation-1907-2006/p-3f88be25e6ffe35ff092e1f2 (cited), eu-reach-regulation-1907-2006/p-de39ea0b83fb4ff53d85752c (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-065d8ed642552929bcfaf6f0 (context), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (cited), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (context), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd","kind":"reference","title":"REACH Annex XVII, Appendix 2 (entry 28, carcinogenic substances, category 1B) lists solvent-refined heavy paraffinic petroleum base oil, CAS 64741-88-4, with note L","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"Destillaten (aardolie), solventgeraffineerde zware paraffinische; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"64741-88-4"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"265-090-8"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"649-454-00-7"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"Destillaten (aardolie), solventgeraffineerde zware paraffinische; basisolie — niet gespecificeerd\n(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)\n649-454-00-7\n265-090-8\n64741-88-4\nL"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-68ce7d4b9541d89bf537a728","quote":"Noot L:\nDe stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"Noot L\nDe geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 2 lists this substance under index 649-454-00-7, EC 265-090-8 and CAS 64741-88-4, with note L in the notes column. Appendix 2 belongs to entry 28: carcinogenic substances, category 1B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]},{"text":"Note L: the harmonised classification as carcinogenic applies unless it can be shown that the substance contains less than 3% DMSO extract measured by IP 346. If that is shown, this hazard class too is classified under Title II of Regulation (EC) No 1272/2008.","evidenceIds":["e5","e12","e13"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"quantities":[{"text":"Less than 3% DMSO extract, measured by IP 346 (note L). Exactly 3% does not meet it.","evidenceIds":["e12","e13"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","No actual product is assumed to meet the note L test; without evidence of the measured DMSO extract the listed classification stands.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e14","e15"],"note":"Latest start among the parts this record uses: note L in its present wording comes from Delegated Regulation (EU) 2021/643, published on 20 April 2021, whose start clause is not archived. The date is that of the archived consolidation of Regulation (EC) No 1272/2008 that prints it; the REACH parts stand in the consolidation of 22 June 2026. The rules applied earlier, how much earlier is not proven here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cb4348d8-6d51-436a-9a7c-013bf76a9fb0

- inputSha256: `7045d329ef93f0c0e992a6b61f68b407192567d877ba3d6d6c36a7eae993fd3a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0f0f6b65c52d6a87c784c69e (context), eu-reach-regulation-1907-2006/p-144381ed03410f5cc6d27142 (cited), eu-reach-regulation-1907-2006/p-249dd8ba05132840531114dc (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb4348d8-6d51-436a-9a7c-013bf76a9fb0","kind":"prohibition","title":"REACH Annex XVII entry 18: mercury compounds in wood preservation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-144381ed03410f5cc6d27142","quote":"Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-144381ed03410f5cc6d27142","quote":"voor de verduurzaming van hout;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009\nL 164\n7\n26.6.2009"}],"actor":{"text":"Supplier or user of entry 18 mercury compounds.","evidenceIds":["e1","e2"]},"action":{"text":"Do not place on the market or use covered compounds as substances or in mixtures intended for wood preservation.","evidenceIds":["e1","e2"]},"limitations":["Entry 18 point (b); distinguish other specified applications and the separate elemental-mercury entry 18bis.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e3","e4"],"note":"The quoted text of entry 18 comes from Regulation (EC) No 552/2009, published on 26 June 2009. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d2809d90-b58f-4ba2-93de-0c2875f7a850

- inputSha256: `9b513b803ced94fa6f5d9f52409595d794713d561631a5dbafb472f823c7f6f0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (context), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (cited), eu-reach-regulation-1907-2006/p-593c7573af2755d518f22e1a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2809d90-b58f-4ba2-93de-0c2875f7a850","kind":"threshold","title":"REACH Annex XVII entry 65: cellulose insulation ammonia emission","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"Mogen na 14 juli 2018 niet meer in de handel worden gebracht of worden gebruikt in isolerende mengsels van cellulose of isolerende voorwerpen van cellulose, tenzij de ammoniakemissie uit deze mengsels of voorwerpen onder de in punt 4 gespecificeerde testvoorwaarden resulteert in een concentratie van minder dan 3 ppm, uitgedrukt op basis van volume"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"de duur van de test bedraagt ten minste 14 dagen, in plaats van 28 dagen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"de emissiegrenswaarde mag niet worden bereikt of overschreden voor elke tijdens de test verrichte meting;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"Bij wijze van uitzondering is punt 1 niet van toepassing op het in de handel brengen van isolerende mengsels van cellulose die uitsluitend bestemd zijn voor de productie van isolerende voorwerpen van cellulose, of op het gebruik van die mengsels bij de productie van isolerende voorwerpen van cellulose."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"De naleving van de in punt 1, eerste alinea, gespecificeerde emissiegrenswaarde moet worden aangetoond overeenkomstig de technische specificatie CEN/TS 16516, met de volgende aanpassingen:"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"gedurende de test moet de emissie van ammoniakgas ten minste een maal per dag worden gemeten;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"de relatieve vochtigheid bedraagt 90 %, in plaats van 50 %;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"er moet een geschikte methode voor het meten van de emissie van ammoniakgas worden gebruikt;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"de belasting, uitgedrukt in dikte en densiteit, wordt geregistreerd gedurende de bemonstering van de te testen isolerende mengsels of voorwerpen van cellulose."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"In het geval van een lidstaat die op 14 juli 2016 beschikt over voorlopige nationale maatregelen die krachtens artikel 129, lid 2, onder a), door de Commissie zijn goedgekeurd, zijn de bepalingen van de leden 1 en 2 met ingang van die datum van toepassing."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"een concentratie van minder dan 3 ppm, uitgedrukt op basis van volume (2,12 mg/m3)."}],"actor":{"text":"Suppliers and users of inorganic ammonium salts in cellulose insulating mixtures or articles.","evidenceIds":["e1"]},"action":{"text":"Do not market or use within the stated scope unless the ammonia emission criterion is met.","evidenceIds":["e1"]},"conditions":[{"text":"Demonstrate the product emission criterion using CEN/TS 16516 with all entry 65(4) modifications.","evidenceIds":["e5"]},{"text":"Use a suitable ammonia gas emission measurement method.","evidenceIds":["e8"]},{"text":"Record loading expressed as thickness and density during sampling.","evidenceIds":["e9"]}],"exceptions":[{"text":"Point 1 does not apply to placing on the market cellulose insulation mixtures exclusively intended for producing cellulose insulation articles, or to use of those mixtures in producing such articles.","evidenceIds":["e4"]}],"timing":[{"text":"After 14 July 2018 (subject to point 3 national transition).","evidenceIds":["e1"]},{"text":"Earlier application from 14 July 2016 in Member States with provisional national measures approved under Article 129(2)(a) on that date; this transition has elapsed.","evidenceIds":["e10"]}],"quantities":[{"text":"Ammonia concentration strictly below 3 ppm by volume (2.12 mg/m³).","evidenceIds":["e11"]},{"text":"Test duration at least 14 days instead of 28 days.","evidenceIds":["e2"]},{"text":"Measure ammonia emissions at least daily throughout the test.","evidenceIds":["e6"]},{"text":"No measurement may reach or exceed the emission limit.","evidenceIds":["e3"]},{"text":"Relative humidity 90% instead of 50%.","evidenceIds":["e7"]}],"limitations":["Entry 65(1)–(4), Regulation (EU) 2016/1017. Product emission test, not a workplace exposure limit; the full referenced technical specification CEN/TS 16516 was not retrieved. The manufacturing exception does not cover ordinary installation. The separate supplier loading communication and downstream user loading duty are distinct propositions. A missing test report is not evidence of compliance.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-07-15","evidenceIds":["e1"],"note":"First day after 14 July 2018 (entry 65 point 1). In Member States with approved provisional national measures the rule applied from 14 July 2016 (point 3); whether Belgium had such measures is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b

- inputSha256: `4a085cbec7a5df1889c18b77cc5ef0d838801354be71c61cfa6db55bff1af25d`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (context), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (cited), eu-reach-regulation-1907-2006/p-060a4a4a72f8f00eeb732569 (context), eu-reach-regulation-1907-2006/p-b1c7a86816d1cc0ee740a034 (context), eu-reach-regulation-1907-2006/p-065d8ed642552929bcfaf6f0 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (cited), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b","kind":"exception","title":"REACH Annex XVII appendices, note N: a substance carrying note N need not be classified as carcinogenic if its full refining history is known and it was produced from a non-carcinogenic substance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8cca7611dc25f0337878d39b","quote":"De stof hoeft niet als kankerverwekkend te worden ingedeeld als volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-065d8ed642552929bcfaf6f0","quote":"De volledige tekst van de noten is te vinden in deel 1 van bijlage VI bij Verordening (EG) nr. 1272/2008."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De bij een stof behorende noten zijn opgenomen in de kolom „Noten”. Deze noten worden hieronder toegelicht."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"}],"actor":{"text":"Whoever classifies a substance to which note N is assigned.","evidenceIds":["e1","e3"]},"action":{"text":"Need not classify the substance as carcinogenic when both conditions of note N are shown to be met.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Note N is assigned to the substance in the notes column of its table entry.","evidenceIds":["e4","e2"]},{"text":"The full refining history is known AND it can be shown that the substance was produced from a substance that is not carcinogenic. Both are required.","evidenceIds":["e1","e3"]},{"text":"If this is not shown, the harmonised classification as carcinogenic applies.","evidenceIds":["e3"]},{"text":"If it is shown, the substance must still be classified for that hazard class under Title II of Regulation (EC) No 1272/2008.","evidenceIds":["e3"]}],"limitations":["Preamble to Appendices 1 to 6 of Annex XVII, note N, read with the full note in Part 1 of Annex VI to Regulation (EC) No 1272/2008 (archived Dutch consolidation of 1 July 2026, version 031.001, also without legal force). It is a classification rule and not a duty of a contractor, who normally meets it only through the supplier's label and safety data sheet. No particular table entry was checked, and nothing here shows that any product qualifies.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e5","e6"],"note":"Latest start among the parts this record uses: note N in its present wording in Regulation (EC) No 1272/2008 comes from Delegated Regulation (EU) 2021/643, published on 20 April 2021, whose start clause is not archived. The date is that of the archived consolidation that prints it; the REACH note stands in the consolidation of 22 June 2026. The rules applied earlier, how much earlier is not proven here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d9ee77bd-4b86-42d7-923d-e043e95129b8

- inputSha256: `67ee7bd15d48bd449fa6efbcb6c1e6a07663d9cde33db19c2f9ca299882102bf`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-60658d1af0f79b212f61a757 (context), eu-reach-regulation-1907-2006/p-9234c19e03f7be0cdc55de03 (cited), eu-reach-regulation-1907-2006/p-20be1faa4da3e2d8bfb0271c (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9ee77bd-4b86-42d7-923d-e043e95129b8","kind":"obligation","title":"REACH Annex XII step 1 — exposure scenarios for uncovered uses","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9234c19e03f7be0cdc55de03","quote":"De downstreamgebruiker ontwikkelt overeenkomstig bijlage I, punt 5, blootstellingsscenario's voor de gebruiken die niet vermeld zijn in het veiligheidsinformatieblad dat hem is verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user conducting an Annex XII chemical safety assessment.","evidenceIds":["e1"]},"action":{"text":"Develop Annex I section 5 exposure scenarios for uses not listed in the supplied safety data sheet.","evidenceIds":["e1"]},"conditions":[{"text":"Uses not covered by supplied SDS; Annex XII assessment applies.","evidenceIds":["e1"]}],"limitations":["Article 37 determines the relevant duties and exemptions; the proposition does not imply that every uncovered use requires a report.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e2"],"note":"Title V of REACH, whose Art. 37 calls for the Annex XII assessment, applies from 1 June 2008 (Art. 141(2)). Step 1 carries no later amendment marker in the archived consolidation. Other parts of Annexes I and XII were amended later and are not stated in this record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dae56257-38df-4e84-a29b-b8e484ffa029

- inputSha256: `aa484cb1398dc9b234503b1917c7520d4980233ce35cdb00777dde998d9aa4b2`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6ec2dc71fcd97e1bf8642e87 (cited), eu-reach-regulation-1907-2006/p-824673088abcc42e390eb13c (cited), eu-reach-regulation-1907-2006/p-849977615451b4d27b3eb68d (context), eu-reach-regulation-1907-2006/p-cd16825060481468011b4882 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dae56257-38df-4e84-a29b-b8e484ffa029","kind":"prohibition","title":"REACH Annex XVII entries 32 and 34–38: six chlorinated solvents may not be supplied to the general public or used where they can be released","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-824673088abcc42e390eb13c","quote":"Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 32 tot en met 38 van toepassing:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-824673088abcc42e390eb13c","quote":"Mogen niet in de handel worden gebracht of worden gebruikt:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-824673088abcc42e390eb13c","quote":"als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer,"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-824673088abcc42e390eb13c","quote":"indien de stof of het mengsel bestemd is voor levering aan het grote publiek en/of voor toepassingen waarbij de betrokken stoffen kunnen vrijkomen, zoals oppervlaktereiniging en het reinigen van textiel."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6ec2dc71fcd97e1bf8642e87","quote":"32. Chloroform\nCAS-nr. 67-66-3\nEG-nr. 200-663-8\n34. 1,1,2-Trichloorethaan\nCAS-nr. 79-00-5\nEG-nr. 201-166-9\n35. 1,1,2,2-Tetrachloorethaan\nCAS-nr. 79-34-5\nEG-nr. 201-197-8\n36. 1,1,1,2-Tetrachloorethaan\nCAS-nr. 630-20-6\n37. Pentachloorethaan\nCAS-nr. 76-01-7\nEG-nr. 200-925-1\n38. 1,1-Dichlooretheen\nCAS-nr. 75-35-4\nEG-nr. 200-864-0"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-824673088abcc42e390eb13c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer,\nindien de stof of het mengsel bestemd is voor levering aan het grote publiek en/of voor toepassingen waarbij de betrokken stoffen kunnen vrijkomen, zoals oppervlaktereiniging en het reinigen van textiel."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009\nL 164\n7\n26.6.2009"}],"actor":{"text":"Anyone placing on the market or using one of the six listed substances.","evidenceIds":["e1","e2","e5"]},"action":{"text":"May not place the substance on the market or use it, on its own or as a constituent at 0.1% or more, when it is intended for supply to the general public and/or for applications in which it can be released.","evidenceIds":["e6"]},"conditions":[{"text":"The substance is one of: chloroform (entry 32, CAS 67-66-3); 1,1,2-trichloroethane (entry 34, CAS 79-00-5); 1,1,2,2-tetrachloroethane (entry 35, CAS 79-34-5); 1,1,1,2-tetrachloroethane (entry 36, CAS 630-20-6); pentachloroethane (entry 37, CAS 76-01-7); 1,1-dichloroethene (entry 38, CAS 75-35-4). The consolidated text lists no entry 33.","evidenceIds":["e5"]},{"text":"Form: the substance on its own, OR a constituent of other substances or of mixtures at 0.1% or more by weight.","evidenceIds":["e6"]},{"text":"AND destination: supply to the general public and/or applications in which the substances can be released, such as surface cleaning and cleaning of textiles.","evidenceIds":["e4"]}],"quantities":[{"text":"0.1% or more by weight, for the constituent or mixture form only. No threshold is stated for the substance on its own.","evidenceIds":["e3","e6"]}],"limitations":["Point 1 of the common provisions for entries 32 to 38. Point 2 is a separate rule: suppliers must mark the packaging of these substances, and of mixtures with 0.1% or more, 'Uitsluitend bestemd voor gebruik in industriële installaties'; its exceptions for medicinal and cosmetic products belong to point 2 and not to this ban. Other entries of Annex XVII may also apply. This is not a ban on all solvents.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e7","e8"],"note":"The quoted text of entries 32 and 34 to 38 comes from Regulation (EC) No 552/2009, published on 26 June 2009. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168

- inputSha256: `cabb01ae4e449aacc865ee6dcd4aae3840f818e15483ce9065d89f1f49088a28`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7ef7e4bc8a2a7ad4d2eb612c (cited), eu-reach-regulation-1907-2006/p-f4cac420ae39a5a34e8d4111 (cited), eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (context), eu-reach-regulation-1907-2006/p-249dd8ba05132840531114dc (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168","kind":"prohibition","title":"REACH Annex XVII entry 19(4)(d): wood treated with type C CCA may not be used in housing, whatever the purpose","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"het in punt a) bedoelde behandelde hout mag niet worden gebruikt:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"voor de woningbouw, ongeacht het doel;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7ef7e4bc8a2a7ad4d2eb612c","quote":"a) stoffen en mengsels voor de verduurzaming van hout mogen alleen worden gebruikt in industriële installaties die van vacuüm- of druktechnologie gebruikmaken om hout te impregneren, als het oplossingen van anorganische verbindingen van koper, chroom en arseen (CCA) van type C zijn en als zij toegelaten zijn overeenkomstig artikel 5, lid 1, van Richtlijn 98/8/EG. Aldus behandeld hout mag niet in de handel worden gebracht voordat het verduurzamingsmiddel volledig is gefixeerd;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:\n— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;\n— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:\n— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;\n— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009\nL 164\n7\n26.6.2009"}],"actor":{"text":"Anyone using wood treated as described in point 4(a): impregnated in an industrial vacuum or pressure installation with a type C solution of inorganic copper, chromium and arsenic compounds (CCA).","evidenceIds":["e1","e4"]},"action":{"text":"May not use this treated wood in housing, whatever the purpose.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The wood was treated with type C CCA under point 4(a).","evidenceIds":["e1","e4"]},{"text":"The ban also applies when type C CCA-treated wood that was in use in the Community before 30 September 2007, or was placed on the market under point 4, is used or reused: point 6 allows this only under the conditions of point 4(b), (c) and (d).","evidenceIds":["e5"]},{"text":"Wood treated with other CCA types and in use before 30 September 2007: use or reuse needs a Member State permission and is then subject to the same point 4(d) ban.","evidenceIds":["e6"]}],"exceptions":[{"text":"Point 5: wood treated with arsenic compounds that was in use in the Community before 30 September 2007, or was placed on the market under point 4, may stay in place and continue to be used until the end of its service life. This covers wood that stays where it is, not reuse elsewhere.","evidenceIds":["e3","e5"]}],"timing":[{"text":"30 September 2007 is the reference date for wood already in use.","evidenceIds":["e3","e5"]}],"limitations":["Entry 19 point 4(d), first indent, with points 5 to 7. For wood treated with other types of CCA solution, Member States may allow use or reuse under the conditions of point 4(b), (c) and (d), which include this housing ban; whether Belgium gave that permission is unknown. The entry does not define housing (woningbouw). The general ban and the point 4 conditions are set out in record lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35. Other wood preservatives are not covered.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e7","e8"],"note":"The quoted text of entry 19 points 4 to 7 comes from Regulation (EC) No 552/2009, published on 26 June 2009. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. 30 September 2007, named in points 5 to 7, is a reference date for wood already in use and not the start of this wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dbd2471f-6337-40f8-97c8-13b6a04cc11d

- inputSha256: `288a69ed12df957f91e8ba51427b896584484413bacfffbc19f40085b2f53e59`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f4cac420ae39a5a34e8d4111 (context), eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (cited), eu-reach-regulation-1907-2006/p-8b1124ad98d59d291e7a6e33 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dbd2471f-6337-40f8-97c8-13b6a04cc11d","kind":"prohibition","title":"REACH Annex XVII entry 20: trisubstituted organotin in articles","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-62c9fc3cd4f824bc6a22ad43","quote":"Trigesubstitueerde organische tinverbindingen zoals tributyltin (TBT)-verbindingen en trifenyltin (TPT)-verbindingen mogen na 1 juli 2010 niet meer worden gebruikt in voorwerpen wanneer de concentratie in dit voorwerp of een deel daarvan groter is dan het equivalent van 0,1 gewichtsprocent tin."}],"actor":{"text":"User of trisubstituted organotin compounds in articles.","evidenceIds":["e1"]},"action":{"text":"Do not use the covered organotin compounds in articles when the specified tin-equivalent limit is exceeded.","evidenceIds":["e1"]},"timing":[{"text":"After 1 July 2010.","evidenceIds":["e1"]}],"quantities":[{"text":"Greater than the equivalent of 0.1% tin by weight in the article or part.","evidenceIds":["e1"]}],"limitations":["Entry 20 point 4(a). Separate marketing restriction and legacy exception in point 4(b); not a limit on all organotin compounds.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-07-02","evidenceIds":["e1"],"note":"First day after 1 July 2010: entry 20 point 4(a) bans the use \"after 1 July 2010\"."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604

- inputSha256: `61d95cf1751cf25f461816a04b56b684aa3c44077415d3d69b15a2a6e308be9f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e571e655b5e613a0a76d0342 (context), eu-reach-regulation-1907-2006/p-687c240e00982f442c81be8f (cited), eu-reach-regulation-1907-2006/p-f4a2eef3daa1605daeeef493 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604","kind":"obligation","title":"REACH Article 38(4) — different substance classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c)."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user whose substance classification differs from its supplier's.","evidenceIds":["e1"]},"action":{"text":"Notify ECHA of the difference.","evidenceIds":["e1"]},"conditions":[{"text":"Classification differs from the supplier's classification.","evidenceIds":["e1"]}],"exceptions":[{"text":"Article 38(5): reporting under paragraphs 1–4 is not required for a substance, on its own or in a mixture, used in quantities strictly below one tonne per year for the particular use, unless the downstream user relies on Article 37(4)(c). This exception does not itself create a reporting trigger.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Less than one tonne of the substance per year for the particular use; exactly one tonne is outside this exemption. Distinguish from the total annual use test in Article 37(4)(c).","evidenceIds":["e2","e3"]}],"limitations":["The reporting obligation concerns formal classification, not workplace observations. ECHA guidance addresses differences from all suppliers; do not treat guidance as an amendment to the binding text. Article 38(5) and Article 39(2) apply where relevant.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e4","e5","e6","e7"],"note":"Latest start among the parts this record uses, for Art. 38(4) and (5): the word \"mixture\" in REACH replaced \"preparation\" when Regulation (EC) No 1272/2008 entered into force (its Art. 57(11)). That day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62). Title V of REACH applies since 1 June 2008 (Art. 141(2)) with the earlier word."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b

- inputSha256: `42346d694bb8217673e1e10f0edf00470a841579b8bcb0e21c730def7022f240`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-035474a0febb7af305d3ab48 (context), eu-reach-regulation-1907-2006/p-6de48dc9d3b098cf20105cfc (cited), eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (cited), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b","kind":"prohibition","title":"REACH Annex XVII entry 63(15): lead may not be used in, or placed on the market in, PVC articles at 0.1% or more by weight, subject to points 17 to 20","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Mogen niet in de handel worden gebracht of worden gebruikt in voorwerpen die uit polymeren of copolymeren van vinylchloride (pvc) zijn vervaardigd indien de concentratie lood gelijk is aan of groter is dan 0,1 gewichtsprocent van het pvc-materiaal."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Punt 15 is van toepassing met ingang van 29 november 2024."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Bij wijze van afwijking is punt 15 tot en met 28 mei 2025 niet van toepassing op pvc-voorwerpen die teruggewonnen flexibel pvc bevatten."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"18. Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"19. Bij wijze van afwijking is punt 15 niet van toepassing op:\na) pvc-silica-separatoren in zuur-loodaccu’s, tot en met 28 mei 2033;\nb) voorwerpen die vallen onder punt 1, overeenkomstig de punten 2 tot en met 5, en onder punt 7, overeenkomstig de punten 8 en 10;\nc) voorwerpen binnen de werkingssfeer van:\ni) Verordening (EG) nr. 1935/2004;\nii) Richtlijn 2011/65/EU;\niii) Richtlijn 94/62/EG;\niv) Richtlijn 2009/48/EG."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"20. Bij wijze van afwijking is punt 15 niet van toepassing op pvc-voorwerpen die tot en met 28 november 2024 in de handel worden gebracht."}],"actor":{"text":"Anyone placing on the market or using lead in articles made from polymers or copolymers of vinyl chloride (PVC).","evidenceIds":["e1"]},"action":{"text":"May not place lead on the market or use it in PVC articles when the lead concentration is 0.1% or more by weight of the PVC material, unless an exception in points 17 to 20 applies.","evidenceIds":["e1"]},"conditions":[{"text":"The article is made from polymers or copolymers of vinyl chloride (PVC).","evidenceIds":["e1"]}],"exceptions":[{"text":"Point 17, expired: PVC articles containing recovered flexible PVC were exempt up to and including 28 May 2025.","evidenceIds":["e3"]},{"text":"Point 18: up to and including 28 May 2033, listed PVC articles containing recovered rigid PVC with less than 1.5% lead by weight of that recovered PVC. The categories and conditions are in record lk-93cd9fdc-3c88-4194-94a9-49968c8e5098.","evidenceIds":["e4"]},{"text":"Point 19(a): PVC-silica separators in lead-acid batteries, up to and including 28 May 2033.","evidenceIds":["e5"]},{"text":"Point 19(b): articles covered by point 1, in accordance with points 2 to 5, and by point 7, in accordance with points 8 and 10.","evidenceIds":["e5"]},{"text":"Point 19(c): articles within Regulation (EC) No 1935/2004, Directive 2011/65/EU, Directive 94/62/EC or Directive 2009/48/EC.","evidenceIds":["e5"]},{"text":"Point 20: PVC articles placed on the market up to and including 28 November 2024.","evidenceIds":["e6"]}],"timing":[{"text":"Point 15 applies from 29 November 2024.","evidenceIds":["e2"]}],"quantities":[{"text":"0.1% lead or more by weight of the PVC material.","evidenceIds":["e1"]}],"limitations":["Entry 63 points 15 to 20. The scopes of the acts named in point 19(c) were not read. Other points of entry 63 and the separate cadmium restriction in entry 23 are not stated here.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-11-29","evidenceIds":["e2"],"note":"Point 16 of entry 63: point 15 applies from 29 November 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"Point 15 has no end date in the archived text. The exceptions of points 18 and 19(a) end on 28 May 2033; that of point 17 ended on 28 May 2025. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e2db8334-46c5-4e1f-b272-f366663c2454

- inputSha256: `894170bf443f7b0e4d9466bed5bcf209472479e44e82a7b483f0ad9ff9698bea`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ed4bf9216d9c5365b9f37521 (context), eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (cited), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2db8334-46c5-4e1f-b272-f366663c2454","kind":"obligation","title":"REACH Annex II 0.4 — no blank safety data sheet subsections","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"De informatie die overeenkomstig deze bijlage vereist is moet, indien van toepassing en beschikbaar, op het veiligheidsinformatieblad worden opgenomen in de desbetreffende punten die in deel B worden gespecificeerd."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Het veiligheidsinformatieblad mag geen blanco punten bevatten."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Include required applicable and available information in the relevant Part B subsections; leave no blank subsections.","evidenceIds":["e1","e2"]},"limitations":["A nonblank section is not proof of completeness or correctness; distinguish unavailable information from not-applicable information.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e3","e4"],"note":"The quoted text of REACH Annex II, point 0.4, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e3d1db20-1294-4f85-87fb-b8797cb21f32

- inputSha256: `31092f2794e0172b8da00eb2f285c6770aacf7b349ecc708d1714df6d1ebbd57`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (context), eu-reach-regulation-1907-2006/p-ca5978705e2a22911784e130 (cited), eu-reach-regulation-1907-2006/p-5cdce40254c4a95eda91574f (cited), eu-reach-regulation-1907-2006/p-b24307b2de743611584f52ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e3d1db20-1294-4f85-87fb-b8797cb21f32","kind":"obligation","title":"REACH Annex XVII entry 74: industrial and professional users of diisocyanates, and those who supervise them, must complete safe-use training before use","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"3. Voor de toepassing van deze vermelding wordt onder “industriële en beroepsmatige gebruiker(s)” verstaan: alle werknemers en zelfstandigen die met diisocyanaten als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik werken, of toezicht houden op deze taken."}],"actor":{"text":"Employer, or self-employed person, responsible for industrial or professional users.","evidenceIds":["e3"]},"action":{"text":"Must ensure that industrial and professional users have successfully completed training on the safe use of diisocyanates before they use the substances or mixtures. Without that training, the use is not allowed unless the concentration exception applies.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Industrial or professional use of diisocyanates as such, as a constituent of other substances or in mixtures.","evidenceIds":["e1"]},{"text":"Industrial and professional users are all employees and self-employed persons who work with diisocyanates as such, as a constituent of other substances or in mixtures for industrial and professional use, or who supervise those tasks.","evidenceIds":["e4"]}],"exceptions":[{"text":"The concentration of diisocyanates, individually and in combination, is below 0.1% by weight.","evidenceIds":["e2"]}],"timing":[{"text":"After 24 August 2023.","evidenceIds":["e1"]},{"text":"Training completed before use.","evidenceIds":["e3"]}],"limitations":["Entry 74 points 1 and 3. At exactly 0.1% by weight, or if the concentration is unknown, the exception is not met. Determine product content from reliable evidence, not product category alone.","The supplier's separate duty when placing diisocyanates on the market (point 2) is not covered. Training content and levels (points 4 and 5) are in lk-f7738340-e560-4d7a-9232-113c839d0115; records and five-yearly renewal (point 8) are in lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc. National requirements under point 6 must be checked.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-08-25","evidenceIds":["e1"],"note":"First day after 24 August 2023: entry 74 point 1 bans the use without training \"after 24 August 2023\"."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-f4427e67485e037aa0792851 (context by lk-c1fc9b76-17f2-4979-b969-6c134df986a0)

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

### eu-reach-regulation-1907-2006 p-b196152b124e0262551535e7 (cited by lk-c1fc9b76-17f2-4979-b969-6c134df986a0)

```text
i) opleiding en tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
ii) openbare brandweerdiensten en particuliere brandweerdiensten die de functie van openbare brandweer uitoefenen, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU vallen en zij het schuim en de apparatuur uitsluitend voor dat doel gebruiken;
b) tot en met 31 december 2030 in draagbare blustoestellen;
c) tot en met 23 oktober 2035 voor de in lid 5, punt c), vermelde gevallen.
De Commissie evalueert de in punt c) bedoelde afwijkingen vóór het einde van de geldigheidsduur van die afwijking.
7. Met ingang van 23 oktober 2026 wordt het gebruik van PFAS in blusschuim in een concentratie van 1 mg/l of meer voor de som van alle PFAS overeenkomstig lid 1 en lid 6, punt c), onderworpen aan de voorwaarden van dit lid. De gebruiker:
a) zorgt ervoor dat blusschuim uitsluitend wordt gebruikt voor branden waarbij ontvlambare vloeistoffen zijn betrokken (branden van klasse B);
b) beperkt de emissies naar de milieucompartimenten en de rechtstreekse en onrechtstreekse blootstelling van de mens aan blusschuim tot het laagste technisch en praktisch haalbare niveau;
c) zorgt ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, voor zover dat technisch en praktisch mogelijk is, gescheiden worden ingezameld en worden verwerkt met het oog op een passende behandeling op zodanige wijze dat de aanwezige hoeveelheid PFAS wordt vernietigd of onomkeerbaar wordt omgezet;
d) stelt een beheerplan voor PFAS-houdend blusschuim op dat specifiek betrekking heeft op de locatie waar het PFAS-houdend blusschuim wordt gebruikt, met daarin onder meer:
i) bijzonderheden over de gebruiksomstandigheden en de volumes van het blusschuim op de locatie, waarbij wordt gedocumenteerd hoe aan de voorwaarden van punt b) is voldaan;
ii) informatie over de inzameling en de passende behandeling overeenkomstig punt c);
iii) bijzonderheden over het soort reiniging, de reinigingsmethoden en het onderhoud van de apparatuur;
iv) plannen die moeten worden uitgevoerd in geval van accidentele lekkage/lozing van blusschuim, in voorkomend geval met inbegrip van de documentatie van de follow-upmaatregelen;
v) een strategie voor de vervanging van PFAS-houdend blusschuim door fluorvrij blusschuim.
Het beheerplan wordt jaarlijks herzien en wordt ten minste 15 jaar ter beschikking gehouden voor inspectie, op verzoek, door de bevoegde autoriteiten.
8. Met ingang van 23 oktober 2026 wordt blusschuim dat in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel wordt gebracht, met uitzondering van draagbare blustoestellen, overeenkomstig lid 10 geëtiketteerd. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar het blusschuim in de handel wordt gebracht.
9. Met ingang van 23 oktober 2026 zorgen gebruikers van PFAS-houdend blusschuim ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, overeenkomstig lid 10 worden geëtiketteerd indien de concentratie van de som van alle PFAS 1 mg/l of meer bedraagt. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar de voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, ontstaan en worden behandeld.
10. Voor de toepassing van de leden 8 en 9 wordt op het etiket onder meer het volgende vermeld: “WAARSCHUWING: Bevat per- en polyfluoralkylstoffen (PFAS) met een concentratie van 1 mg/l of meer voor de som van alle PFAS.”. Deze informatie wordt zichtbaar, leesbaar en onuitwisbaar aangebracht.
11. Voor de toepassing van deze vermelding wordt verstaan onder:
```

### eu-reach-regulation-1907-2006 p-9230ea8aaa0ab57b0dd1e4da (context by lk-c1fc9b76-17f2-4979-b969-6c134df986a0)

```text
a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;
b) “blusschuim”: elk mengsel voor de bestrijding van branden met schuim, met inbegrip van, maar niet beperkt tot, brandbestrijdingsschuimconcentraten en -oplossingen voor de productie van schuim;
c) “voorraden niet-gebruikt blusschuim”: blusschuim dat nog niet is gebruikt om branden te bestrijden.
▼M84
83. 2,4-Dinitrotolueen
CAS-nr. 121-14-2
EG-nr. 204-450-0
1. Mag na 10 mei 2027 niet als stof in voorwerpen voor professionele gebruikers of het grote publiek, in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent, in de handel worden gebracht of worden gebruikt.
2. Voor de toepassing van deze vermelding wordt onder “professionele gebruiker” elke werknemer of zelfstandige beroepsbeoefenaar verstaan die buiten industriële locaties werkzaam is.
3. Punt 1 is niet van toepassing op:
a) explosieven, zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 2014/28/EU;
b) voorwerpen voor militair gebruik;
c) munitie voor gebruik, in overeenstemming met het nationale recht, door de politie of andere veiligheidsdiensten;
d) speelgoed dat binnen het toepassingsgebied van Verordening (EU) 2025/2509 van het Europees Parlement en de Raad valt (*33);
e) hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/745 vallen;
f) voorwerpen die bestemd zijn om met levensmiddelen in contact te komen en binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
4. Punt 3, a), heeft geen betrekking op:
a) pyrotechnische voorwerpen, zoals gedefinieerd in artikel 3, punt 1, van Richtlijn 2013/29/EU;
b) munitie.
5. Punt 1 is van toepassing met ingang van 11 mei 2029 voor het in de handel brengen en het gebruik van 2,4-dinitrotolueen in de volgende toepassingen, indien zij in de handel worden gebracht voor gebruik in of worden gebruikt in motorvoertuigen zoals gedefinieerd in artikel 3, punt 16, van Verordening (EU) 2018/858 van het Europees Parlement en de Raad (*34):
```

### eu-reach-regulation-1907-2006 p-11c76841433d476c57d25e21 (cited by lk-c2909afd-338b-44c8-8af7-273e319704f6, lk-c8a93f09-a450-4926-bbb0-25dc8df1f491)

```text
a)
specificeert afvalverwerkingsrecipiënten en -methoden, met inbegrip van de passende afvalverwerkingsmethoden voor zowel de stof en het mengsel als de verontreinigde verpakking (bijvoorbeeld verbranding, recycling, storten);
b)
specificeert de fysische/chemische eigenschappen die van invloed kunnen zijn op de afvalverwerkingsopties;
c)
ontmoedigt de lozing van afvalwater in het milieu;
d)
vermeldt in voorkomend geval speciale voorzorgsmaatregelen voor een aanbevolen afvalverwerkingsoptie.
Er wordt verwezen naar eventuele bepalingen van de Unie inzake afval; indien deze ontbreken, wordt verwezen naar relevante nationale of regionale bepalingen.
14. RUBRIEK 14: Informatie met betrekking tot het vervoer
Vermeld in deze rubriek van het veiligheidsinformatieblad essentiële informatie over de indeling voor het vervoer/de verzending over de weg, per spoor, over zee, via de binnenwateren of via de lucht van in rubriek 1 vermelde stoffen of mengsels. Wanneer deze informatie niet beschikbaar is of niet relevant is, moet dat worden vermeld.
Verstrek in deze rubriek in voorkomend geval informatie over de transportclassificatie voor elk van de volgende internationale overeenkomsten waarmee uitvoering wordt gegeven aan de modelreglementen van de VN voor specifieke vervoerswijzen: de Overeenkomst betreffende het internationale vervoer van gevaarlijke goederen over de weg (ADR), het Reglement betreffende het internationale spoorwegvervoer van gevaarlijke goederen (RID) en het Europees Verdrag inzake het internationale vervoer van gevaarlijke goederen over de binnenwateren (ADN), die alle drie ten uitvoer zijn gelegd bij Richtlijn 2008/68/EG van het Europees Parlement en de Raad ( 41 ), alsook de International Maritime Dangerous Goods (IMDG) Code ( 42 ) voor het vervoer van verpakte goederen en de desbetreffende IMO-codes voor het vervoer van bulkgoederen over zee ( 43 ), en de Technische instructies voor de veiligheid van het luchtvervoer van gevaarlijke goederen (ICAO TI) ( 44 ).
14.1. VN-nummer of ID-nummer
Verstrek het VN-nummer of het ID-nummer (d.w.z. het uit vier cijfers bestaande identificatienummer van de stof, het mengsel of het voorwerp, voorafgegaan door de letters “VN” of “ID”) van de modelreglementen van de VN, de IMDG, de ADR, het RID, het ADN of de ICAO TI.
14.2. Juiste ladingnaam overeenkomstig de modelreglementen van de VN
Verstrek de juiste ladingnaam overeenkomstig kolom 2 (“Naam en beschrijving”) van tabel A van hoofdstuk 3.2 (Lijst van gevaarlijke goederen) van de modelreglementen van de VN, in de ADR, in het RID en in de tabellen A en C van hoofdstuk 3.2 van het ADN in voorkomend geval aangevuld met de technische benaming tussen haakjes, tenzij die in punt 1.1 als productidentificatie is vermeld. Als het VN-nummer en de juiste ladingnaam in verschillende vervoerswijzen ongewijzigd blijven, hoeft deze informatie niet te worden herhaald. Wat het zeevervoer betreft, moet in voorkomend geval naast de juiste ladingnaam de technische benaming worden aangegeven van te vervoeren goederen die onder de IMDG-code vallen.
14.3. Transportgevarenklasse(n)
Vermeld de transportgevarenklasse (en secundaire risico’s) waarin de stoffen of de mengsels overeenkomstig de modelreglementen van de VN zijn ingedeeld op grond van het belangrijkste gevaar dat zij inhouden. Vermeld bij vervoer over land de transportgevarenklasse (en secundaire risico’s) waarin de stoffen of de mengsels overeenkomstig de ADR, het RID en het ADN zijn ingedeeld op grond van het belangrijkste gevaar dat zij inhouden.
14.4. Verpakkingsgroep
Vermeld in voorkomend geval het verpakkingsgroepnummer overeenkomstig de modelreglementen van de VN, zoals vereist door de modelreglementen van de VN, de ADR, het RID en het ADN. Het verpakkingsgroepnummer wordt aan bepaalde stoffen toegekend afhankelijk van de ernst van het gevaar dat zij inhouden.
```

### eu-reach-regulation-1907-2006 p-93ef8c9a4a2a462bdb1f3f68 (cited by lk-c2909afd-338b-44c8-8af7-273e319704f6, lk-c8a93f09-a450-4926-bbb0-25dc8df1f491)

```text
14.5. Milieugevaren
Vermeld of de stof of het mengsel gevaarlijk is voor het milieu volgens de criteria van de modelreglementen van de VN (zoals overgenomen in de ADR, het RID en het ADN) en of de stof of het mengsel volgens de IMDG-code en de procedures voor reactie in noodgevallen voor schepen die gevaarlijke goederen vervoeren mariene verontreiniging veroorzaakt. Wanneer vervoer van de stof of het mengsel in tankschepen over de binnenwateren is toegestaan of de bedoeling is, moet worden vermeld of de stof of het mengsel volgens het ADN slechts in tankschepen gevaarlijk is voor het milieu.
14.6. Bijzondere voorzorgen voor de gebruiker
Vermeld voor alle relevante vervoerswijzen eventuele speciale voorzorgsmaatregelen die een gebruiker moet of zou moeten nemen of waarvan hij op de hoogte moet of zou moeten zijn met betrekking tot het vervoer of de verplaatsing binnen of buiten zijn bedrijfsterrein.
14.7. Zeevervoer in bulk overeenkomstig IMO-instrumenten
Dit punt is alleen van toepassing wanneer een lading bedoeld is om in bulk te worden vervoerd overeenkomstig instrumenten van de IMO: hoofdstuk VI of hoofdstuk VII van Solas ( 45 ), bijlage II of bijlage V bij Marpol, de IBC-code ( 46 ), de IMSBC-code ( 47 ), en de IGC-code ( 48 ) of de eerdere versies ervan, namelijk de EGC-code ( 49 ) of de GC-code ( 50 ).
Verstrek voor vloeibare bulkladingen de productnaam (wanneer die verschilt van die in punt 1.1) zoals voorgeschreven door het vervoersbewijs en overeenkomstig de naam die wordt gebruikt in de lijst van productnamen in hoofdstuk 17 of 18 van de IBC-code of de laatste editie van de circulaire van de Commissie voor de bescherming van het mariene milieu (MEPC) van de IMO ( 51 ). Vermeld de vereiste scheepscategorie en de verontreinigingscategorie, alsmede de IMO-risicoklasse overeenkomstig punt 3, B, onder a), van bijlage I bij Richtlijn 2002/59/EG van het Europees Parlement en de Raad ( 52 ).
Verstrek voor vaste goederen in bulk de bulkgoederenvervoersnaam. Vermeld of de lading al dan niet wordt beschouwd als schadelijk voor het mariene milieu (HME) overeenkomstig bijlage V bij Marpol, of zij een materiaal betreft dat alleen in bulk gevaarlijk is (MHB) ( 53 ) overeenkomstig de IMSBC-code, en als welke vrachtgroep zij volgens de IMSBC moet worden beschouwd.
Verstrek voor ladingen vloeibaar gemaakt gas in bulk de productnaam en het scheepstype die zijn vereist volgens de IGC-code of de eerdere versies daarvan, namelijk de EGC-code of de GC-code.
15. RUBRIEK 15: Regelgeving
Vermeld in deze rubriek de overige informatie betreffende de toepasselijke wetgeving voor de stof of het mengsel die niet reeds op het veiligheidsinformatieblad is verstrekt (zoals welke verordening of richtlijn van toepassing is op de stof of het mengsel: Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen ( 54 ), Verordening (EG) nr. 850/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende persistente organische verontreinigende stoffen en tot wijziging van Richtlijn 79/117/EEG ( 55 ) of Verordening (EG) nr. 649/2012 van het Europees Parlement en de Raad van 4 juli 2012 betreffende de in- en uitvoer van gevaarlijke chemische stoffen ( 56 )).
15.1. Specifieke veiligheids-, gezondheids- en milieureglementen en -wetgeving voor de stof of het mengsel
Verstrek informatie over relevante bepalingen van de Unie inzake veiligheid, gezondheid en milieu (bijvoorbeeld Seveso-categorie/in bijlage I bij Richtlijn 96/82/EG van de Raad ( 57 ) genoemde stoffen) of nationale informatie over de wettelijke status van de stof of het mengsel (inclusief de stoffen in het mengsel), alsook advies over de maatregelen die de afnemer ingevolge deze bepalingen moet nemen. Vermeld de nationale wetten van de desbetreffende lidstaten ter uitvoering van deze bepalingen en eventuele andere nationale maatregelen die relevant kunnen zijn.
Wanneer de stof of het mengsel als behandeld in dit veiligheidsinformatieblad aan specifieke bepalingen van de Unie inzake bescherming van de menselijke gezondheid en het milieu is onderworpen (zoals krachtens titel VII verleende autorisaties of krachtens titel VIII opgelegde beperkingen), moeten deze worden vermeld. Indien een op grond van titel VII verleende autorisatie aan een downstreamgebruiker van de stof of het mengsel voorwaarden of monitoringregelingen oplegt, moeten deze worden vermeld.
15.2. Chemischeveiligheidsbeoordeling
Vermeld in dit punt van het veiligheidsinformatieblad of de leverancier voor de stof of het mengsel een chemischeveiligheidsbeoordeling heeft uitgevoerd.
16. RUBRIEK 16: Overige informatie
Neem in deze rubriek van het veiligheidsinformatieblad informatie op die niet voorkomt in de rubrieken 1 tot en met 15, met inbegrip van informatie over de herziening van het veiligheidsinformatieblad, zoals:
a)
in het geval van een herzien veiligheidsinformatieblad, een duidelijke vermelding van waar in de vorige versie van het veiligheidsinformatieblad veranderingen zijn aangebracht, tenzij een dergelijke vermelding elders in het veiligheidsinformatieblad voorkomt, met zo nodig uitleg bij de veranderingen. Een leverancier van een stof of een mengsel moet op verzoek een verklaring voor de veranderingen kunnen verstrekken;
```

### eu-reach-regulation-1907-2006 p-80249697ee5a09094aa80c15 (context by lk-c2909afd-338b-44c8-8af7-273e319704f6)

```text
b)
een verklarende lijst van de afkortingen en acroniemen die in het veiligheidsinformatieblad worden gebruikt;
c)
belangrijke literatuurreferenties en gegevensbronnen;
d)
voor mengsels, een indicatie welke van de in artikel 9 van Verordening (EG) nr. 1272/2008 vermelde methoden voor de evaluatie van de informatie voor de indeling is gebruikt;
e)
een lijst van relevante gevarenaanduidingen en/of voorzorgsmaatregelen. Schrijf de tekst van waarschuwingen die in de rubrieken 2 tot en met 15 niet voluit zijn vermeld, hier voluit;
f)
advies over passende opleiding voor werknemers om de bescherming van de gezondheid en het milieu te garanderen.
DEEL B
Het veiligheidsinformatieblad moet overeenkomstig artikel 31, lid 6, de volgende 16 rubrieken bevatten, alsook de vermelde punten, met uitzondering van rubriek 3, waar alleen punt 3.1 of punt 3.2 in voorkomend geval moet worden ingevuld:
RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
1.1. Productidentificatie
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
1.3. Details betreffende de verstrekker van het veiligheidsinformatieblad
1.4. Telefoonnummer voor noodgevallen
RUBRIEK 2: Identificatie van de gevaren
2.1. Indeling van de stof of het mengsel
2.2. Etiketteringselementen
```

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (cited by lk-c2909afd-338b-44c8-8af7-273e319704f6, lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0, lk-c8a93f09-a450-4926-bbb0-25dc8df1f491, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-cb4348d8-6d51-436a-9a7c-013bf76a9fb0, lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b, lk-dae56257-38df-4e84-a29b-b8e484ffa029, lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168, lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604, lk-e2db8334-46c5-4e1f-b272-f366663c2454)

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

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (cited by lk-c2909afd-338b-44c8-8af7-273e319704f6, lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0, lk-c8a93f09-a450-4926-bbb0-25dc8df1f491, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-cb4348d8-6d51-436a-9a7c-013bf76a9fb0, lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b, lk-dae56257-38df-4e84-a29b-b8e484ffa029, lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168, lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604, lk-e2db8334-46c5-4e1f-b272-f366663c2454)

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

### eu-reach-regulation-1907-2006 p-c5f016de1d8ba74d625c246d (context by lk-c2909afd-338b-44c8-8af7-273e319704f6, lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0, lk-c8a93f09-a450-4926-bbb0-25dc8df1f491, lk-e2db8334-46c5-4e1f-b272-f366663c2454)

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

### eu-reach-regulation-1907-2006 p-046756fe7e69ca2ea27adec8 (cited by lk-c2909afd-338b-44c8-8af7-273e319704f6, lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0, lk-c8a93f09-a450-4926-bbb0-25dc8df1f491, lk-e2db8334-46c5-4e1f-b272-f366663c2454)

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

### eu-reach-regulation-1907-2006 p-8e3641eeb011bb1cc2600dd3 (context by lk-c2909afd-338b-44c8-8af7-273e319704f6, lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0, lk-c8a93f09-a450-4926-bbb0-25dc8df1f491, lk-e2db8334-46c5-4e1f-b272-f366663c2454)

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

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (cited by lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0, lk-e2db8334-46c5-4e1f-b272-f366663c2454; excerpt; retrieve the complete passage with source.passages)

```text
[... 2449 characters before]
tof of het mengsel ongevaarlijk is of andere vermeldingen die niet in overeenstemming zijn met de indeling van die stof of dat mengsel, mogen niet worden gebruikt.
0.2.5. Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld. Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven. Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging.
0.3. Vorm van het veiligheidsinformatieblad
0.3.1. Een veiligheidsinformatieblad heeft geen vaste lengte. De lengte van een veiligheidsinformatieblad staat in verhouding tot het gevaar dat de stof of het mengsel inhoudt, alsook tot de beschikbare informatie.
0.3.2. Alle bladzijden van een veiligheidsinformatieblad, met inbegrip van de bijlagen, moeten worden genummerd en moeten ofwel een aanduiding bevatten van de lengte van het veiligheidsinformatieblad (zoals “blz. 1 van 3”) ofwel een aanduiding of er nog een bladzijde volgt (zoals “Vervolg op de volgende bladzijde” of “Einde van het veiligheidsinformatieblad”).
0.4. Inhoud van het veiligheidsinformatieblad
De informatie die overeenkomstig deze bijlage vereist is moet, indien van toepassing en beschikbaar, op het veiligheidsinformatieblad worden opgenomen in de desbetreffende punten die in deel B worden gespecificeerd. Het veiligheidsinformatieblad mag geen blanco punten bevatten.
0.5. Andere informatievoorschriften
In bepaalde gevallen kan het, gezien de zeer diverse eigenschappen van stoffen en mengsels, nodig zijn in de desbetreffende punten aanvullende relevante en beschikbare informatie te vermelden.
Aanvullende veiligheids- en milieu-informatie is vereist om te voldoen aan de behoeften van zeevarenden en andere personen die werkzaam zijn in het bulkvervoer van gevaarlijke goederen op zee of over de binnenwateren met bulkcarriers of tankschepen waarop de regelgeving van de Internationale Maritieme Organisatie (IMO) of nationale regelgeving van toepassing is. Punt 14.7 beveelt aan om essentiële informatie over de indeling op te nemen wanneer een dergelijke lading in bulk wordt vervoerd overeenkomstig de desbetreffende instrumenten van de IMO. Schepen die olie of brandstofolie, als omschreven in bijlage I bij het Marpol-Verdrag ( 33 ), in bulk vervoeren of stookolie bunkeren, moeten vóór het laden worden voorzien van een “material safety data sheet” overeenkomstig de resolutie “Recommendations for Material Safety Data Sheets (MSDS) for MARPOL Annex I Oil Cargo and Oil Fuel” (MSC.286(86)) van de Maritieme Veiligheidscommissie van de IMO. Met het oog op een geharmoniseerd veiligheidsinformatieblad voor maritiem en niet-maritiem gebruik mogen de aanvullende bepalingen van Resolutie MSC.286(86) daarom in voorkomend geval bij het vervoer over zee van ladingen en mariene stookolie die onder bijlage I bij Marpol vallen, worden opgenomen in de veiligheidsi
[... 380 characters after]
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (cited by lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0, lk-e2db8334-46c5-4e1f-b272-f366663c2454)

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

### eu-reach-regulation-1907-2006 p-127c37fec4b6ef97ddaf44bc (context by lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0)

```text
1.3. Details betreffende de verstrekker van het veiligheidsinformatieblad
De verstrekker van het veiligheidsinformatieblad, of het nu de fabrikant, de importeur, de enige vertegenwoordiger, de downstreamgebruiker of de distributeur is, moet worden geïdentificeerd. Vermeld het volledige adres en het telefoonnummer van de verstrekker, evenals een e-mailadres van een bevoegde persoon die voor het veiligheidsinformatieblad verantwoordelijk is.
Wanneer de verstrekker niet gevestigd is in de lidstaat waar de stof of het mengsel in de handel wordt gebracht en hij voor die lidstaat een verantwoordelijke persoon heeft aangewezen, moet ook het volledige adres en het telefoonnummer van die verantwoordelijke persoon worden vermeld.
Wanneer een enige vertegenwoordiger werd aangewezen, mogen eveneens de contactgegevens van de fabrikant of formuleerder van buiten de Unie worden verstrekt.
Voor registranten moet de informatie over de leverancier van het veiligheidsinformatieblad en, in voorkomend geval, over de leverancier van de stof of het mengsel overeenkomen met de in de registratie gegeven informatie over de identiteit van de fabrikant, de importeur of de enige vertegenwoordiger.
1.4. Telefoonnummer voor noodgevallen
Verwijs naar diensten voor informatie in noodgevallen. Wanneer er een officieel adviesorgaan bestaat in de lidstaat waar de stof of het mengsel in de handel wordt gebracht (dat kan het orgaan zijn dat verantwoordelijk is voor het ontvangen van informatie in verband met de gezondheid van artikel 45 van Verordening (EG) nr. 1272/2008), moet het telefoonnummer daarvan worden vermeld, en kan dat volstaan. Wanneer de beschikbaarheid van dergelijke diensten om eender welke reden beperkt is, zoals bijvoorbeeld door openingstijden, of wanneer er beperkingen zijn wat het soort informatie betreft dat wordt verstrekt, moet dat duidelijk worden vermeld.
2. RUBRIEK 2: Identificatie van de gevaren
In deze rubriek van het veiligheidsinformatieblad worden de gevaren van de stof of het mengsel en de passende waarschuwingen voor die gevaren beschreven.
2.1. Indeling van de stof of het mengsel
Voor de indeling van een stof of een mengsel moeten de indelingscriteria van Verordening (EG) nr. 1272/2008 worden toegepast. Wanneer de leverancier voor opname in de inventaris van indelingen en etiketteringen informatie over de stof heeft verstrekt overeenkomstig artikel 40 van Verordening (EG) nr. 1272/2008 of die informatie heeft verstrekt als onderdeel van een registratie op grond van deze verordening, moet in het veiligheidsinformatieblad dezelfde indeling worden vermeld.
Indien het mengsel niet voldoet aan de indelingscriteria overeenkomstig Verordening (EG) nr. 1272/2008, moet dat duidelijk worden vermeld.
Informatie over de stoffen in het mengsel moet in punt 3.2 worden vermeld.
Indien de indeling, met inbegrip van de gevarenaanduidingen, niet volledig is uitgeschreven, moet worden verwezen naar rubriek 16, waar de volledige tekst van elke indeling, met inbegrip van elke gevarenaanduiding, moet worden vermeld.
De belangrijkste nadelige fysische, gezondheids- en milieueffecten moeten in de rubrieken 9 tot en met 12 van het veiligheidsinformatieblad worden opgenomen en zodanig worden geformuleerd dat een leek de gevaren van de stof of het mengsel kan identificeren.
2.2. Etiketteringselementen
Overeenkomstig Verordening (EG) nr. 1272/2008 moeten, volgens de indeling, minstens de volgende elementen op het etiket voorkomen: gevarenpictogram(men), signaalwoord(en), gevarenaanduiding(en) en veiligheidsaanbeveling(en). Een grafische reproductie van het hele gevarenpictogram in zwart-wit of een grafische reproductie van alleen het symbool mag worden gebruikt in de plaats van het kleurenpictogram van Verordening (EG) nr. 1272/2008.
De passende etiketteringselementen moeten overeenkomstig artikel 25, leden 1 tot en met 6, en artikel 32, lid 6, van Verordening (EG) nr. 1272/2008 worden verstrekt.
2.3. Andere gevaren
Vermeld informatie over het feit of de stof voldoet aan de criteria voor persistente, bioaccumulerende en toxische of zeer persistente en zeer bioaccumulerende stoffen overeenkomstig bijlage XIII, of de stof is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst van stoffen met hormoonontregelende eigenschappen, en of de stof een stof is die overeenkomstig de criteria van Gedelegeerde Verordening (EU) 2017/2100 van de Commissie ( 35 ) of Verordening (EU) 2018/605 van de Commissie ( 36 ) als een stof met hormoonontregelende eigenschappen is aangemerkt. Vermeld voor mengsels informatie voor elke stof die in het mengsel aanwezig is in een concentratie die gelijk is aan of hoger is dan 0,1 gewichtsprocent.
```

### eu-reach-regulation-1907-2006 p-a4ae69ab529365ecac9676c7 (context by lk-c8a93f09-a450-4926-bbb0-25dc8df1f491)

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

### eu-reach-regulation-1907-2006 p-fb65632594714534e954f261 (context by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

```text
649-447-00-9
295-991-1
92201-60-0
Residuen (aardolie), stoomgekraakte uitputtend verhitte nafta; gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als residu uit de destillatie van stoomgekraakte uitputtend verhitte nafta, met een kooktraject van ongeveer 150 °C tot 350 °C.)
649-448-00-4
297-905-8
93763-85-0
Gasoliën (aardolie), lichte vacuüm-, thermisch gekraakt met waterstof ontzwaveld; gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen door katalytische verwijdering van zwavelwaterstofgroepen uit thermisch gekraakte lichte vacuümaardoliefracties. Bestaat voornamelijk uit koolwaterstoffen, overwegend C14 tot en met C20, met een kooktraject van ongeveer 270 °C tot 370 °C.)
649-450-00-5
308-278-8
97926-59-5
Destillaten (aardolie), met waterstof ontzwaveld middelste verkookser-; gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen door fractionering van met waterstof ontzwavelde verkookserdestillaatuitgangsstoffen. Bestaat voornamelijk uit koolwaterstoffen, overwegend C12 tot en met C21, met een kooktraject van ongeveer 200 °C tot 360 °C.)
649-451-00-0
309-865-1
101316-59-0
Destillaten (aardolie), zware stoomgekraakte, gekraakte gasolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen door destillatie van stoomgekraakte zware residuen. Bestaat voornamelijk uit in hoge mate gealkyleerde zware aromatische koolwaterstoffen, met een kooktraject van ongeveer 250 °C tot 400 °C.)
```

### eu-reach-regulation-1907-2006 p-3f88be25e6ffe35ff092e1f2 (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

```text
649-452-00-6
309-939-3
101631-14-5
Destillaten (aardolie), zwaar waterstofgekraakt; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een waterstofkraakproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C39, met een kooktraject van ongeveer 260 °C tot 600 °C.)
649-453-00-1
265-077-7
64741-76-0
L
Destillaten (aardolie), solventgeraffineerde zware paraffinische; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)
649-454-00-7
265-090-8
64741-88-4
L
Destillaten (aardolie), solventgeraffineerde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat uit een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)
649-455-00-2
265-091-3
64741-89-5
```

### eu-reach-regulation-1907-2006 p-de39ea0b83fb4ff53d85752c (context by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

```text
L
Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als de solventoplosbase fractie bij het C3-C4-solventdeasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-456-00-8
265-096-0
64741-95-3
L
Destillaten (aardolie), met solvent geraffineerde zware nafteenhoudende fractie; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en levert een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-457-00-3
265-097-6
64741-96-4
L
Destillaten (aardolie), solventgeraffineerde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-458-00-9
265-098-1
64741-97-5
L
Residuoliën (aardolie), solventgeraffineerd; basisolie — niet gespecificeerd
```

### eu-reach-regulation-1907-2006 p-e9e0b7ecdd4cefffaad70803 (context by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

```text
270-751-9
68477-70-3
►M5 — ◄ K
Gassen (aardolie), bodemfracties uit depropanisator van katalytisch gekraakte gasolie, C4-rijk zuurvrij; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de fractionering van katalytisch gekraakte gasolie-koolwaterstofstroom en behandeld om waterstofsulfide en andere zure bestanddelen te verwijderen. Bestaat uit koolwaterstoffen, C3 tot en met C5, overwegend C4.)
649-208-00-9
270-752-4
68477-71-4
►M5 — ◄ K
Gassen (aardolie), katalytisch gekraakte nafta onderste debutanisatorfracties, C3-5-rijk; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de stabilisatie van katalytisch gekraakte nafta. Bestaat uit alifatische koolwaterstoffen, overwegend C3 tot en met C5.)
649-209-00-4
270-754-5
68477-72-5
►M5 — ◄ K
Restgas (aardolie), geïsomeriseerde nafta fractioneringsstabilisator; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen uit de fractioneringsstabilisatieproducten van geïsomeriseerde nafta. Bestaat voornamelijk uit koolwaterstoffen, overwegend C1 tot en met C4.)
649-210-00-X
269-628-2
68308-08-7
```

### eu-reach-regulation-1907-2006 p-c36ff17f3850c8b3ed873315 (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

```text
►M5 — ◄ K
Erioniet
650-012-00-0
12510-42-8
Asbest
650-013-00-6
12001-29-5
12001-28-4
132207-32-0
12172-73-5
77536-66-4
77536-68-6
77536-67-5
Aanhangsel 2
▼M61
Vermelding 28 — Kankerverwekkende stoffen: categorie 1B
▼C1
Stoffen
Catalogusnummer
EG-nummer
```

### eu-reach-regulation-1907-2006 p-c7f2a5171df9677d542430ac (context by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

```text
CAS-nummer
Nota’s
Beryllium
004-001-00-7
231-150-7
7440-41-7
Berylliumverbindingen met uitzondering van beryllium-aluminiumsilicaat
004-002-00-2
Berylliumoxide
004-003-00-8
215-133-1
1304-56-9
►M5 — ◄
▼M82
Diuron (ISO); 3-(3,4-Dichloorfenyl)-1,1-dimethylureum
006-015-00-9
206-354-4
330-54-1
▼C1
Sulfallaat (ISO); 2-chloorallyldiethyldithiocarbamaat
```

### eu-reach-regulation-1907-2006 p-bed4ea6bff2eabf9d0d47c4e (context by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

```text
b) het onderhoud van installaties en apparaten die op 18 juni 1994 reeds in een lidstaat in bedrijf waren.
Voor de toepassing van punt a) mogen de lidstaten ter wille van de bescherming van de gezondheid en het milieu het gebruik op hun grondgebied van deze installaties of apparaten vóór hun afdanking verbieden.
25. Monomethyldichloordifenylmethaan
Handelsnaam: Ugilec 121
Ugilec 21
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
26. Monomethyldibroomdifenylmethaan, broombenzylbroomtolueen, mengsel van isomeren
Handelsnaam: DBBT
CAS-nr. 99688-47-8
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
27. Nikkel
CAS-nr. 7440-02-0
EG-nr. 231-111-4 en nikkelverbindingen
1. Mogen niet worden gebruikt:
a) in staafjes die in gaatjes in de oren en in andere delen van het menselijke lichaam worden geplaatst, tenzij de hoeveelheid nikkel die uit dergelijke staafjes vrijkomt, niet groter is dan 0,2 μg/cm2/week (migratielimiet);
b) in voorwerpen bestemd om in direct en langdurig contact met de huid te komen, zoals:
— oorbellen,
— halskettingen, armbanden en kettingen, enkelringen en vingerringen,
```

### eu-reach-regulation-1907-2006 p-2f0deba64ba7d009ad29073c (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

```text
— armbandhorlogekasten, horlogebanden en -sluitingen,
— drukknopen, sluitingen, klinknagels, ritssluitingen en metalen merktekens, wanneer deze in kleding worden gebruikt,
indien de hoeveelheid nikkel die vrijkomt uit delen van deze voorwerpen die in direct en langdurig contact met de huid komen, groter is dan 0,5 μg/cm2/week;
c) in voorwerpen zoals de onder b) genoemde, wanneer deze een niet-nikkelen coating hebben, tenzij deze coating voldoende is om ervoor te zorgen dat de hoeveelheid nikkel die vrijkomt uit de delen van dergelijke voorwerpen die in direct en langdurig contact met de huid komen, niet groter is dan 0,5 μg/cm2/week gedurende een periode van ten minste twee jaar van normaal gebruik van het voorwerp.
2. Voorwerpen die onder punt 1 vallen, mogen niet in de handel worden gebracht tenzij zij voldoen aan de in dat punt genoemde voorschriften.
3. De door het Europees Comité voor Normalisatie (CEN) vastgestelde normen worden gebruikt als testmethoden om aan te tonen dat voorwerpen aan de punten 1 en 2 voldoen.
►M49 28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen.
29. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als in geslachtscellen mutagene stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 3 of 4 zijn opgenomen.
30. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 5 of 6 zijn opgenomen. ◄
Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 28 tot en met 30 van toepassing:
1. Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen, of
— in mengsels,
voor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:
— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,
►M3
— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.
◄
Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
```

### eu-reach-regulation-1907-2006 p-fcb72f4013916f2e350f5bdb (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

```text
„Uitsluitend voor gebruik door professionele gebruiker”.
2. Punt 1 is echter niet van toepassing op:
a) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;
b) cosmetische producten in de zin van Richtlijn 76/768/EEG;
c) de volgende brandstoffen en olieproducten:
— brandstoffen als bedoeld in Richtlijn 98/70/EG,
— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,
— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);
►M3
d) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14
e) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61
f) hulpmiddelen die onder Verordening (EU) 2017/745 vallen. ◄
31.
a) Creosoot; benzol-wasolie
CAS-nr. 8001-58-9
EG-nr. 232-287-5
b) Creosootolie; benzol-wasolie
CAS-nr. 61789-28-4
EG-nr. 263-047-8
c) Destillaten (koolteer), naftaleenoliën; naftaleenolie
```

### eu-reach-regulation-1907-2006 p-106710999fcf41d45aa88ed5 (context by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

```text
CAS-nr. 84650-04-4
EG-nr. 283-484-8
d) Creosootolie, acenafteenfractie; benzol-wasolie
CAS-nr. 90640-84-9
EG-nr. 283-484-8EG-nr. 292-605-3
e) Destillaten (koolteer), bovenste; zware antraceenolie
CAS-nr. 65996-91-0
EG-nr. 266-026-1
f) Antraceenolie
CAS-nr. 90640-80-5
EG-nr. 292-602-7
g) Teerzuren, kool, ruw; ruwe fenolen
CAS-nr. 65996-85-2
EG-nr. 266-019-3
h) Creosoot, hout
CAS-nr. 8021-39-4
EG-nr. 232-419-1
i) Lagetemperatuurkoolteerolie, alkalische; extractieresiduen (kool), lagetemperatuurkoolteer-alkalische
CAS-nr. 122384-78-5
EG-nr. 310-191-5
```

### eu-reach-regulation-1907-2006 p-065d8ed642552929bcfaf6f0 (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
▼M5
VOORWOORD
Toelichting bij de hoofdjes van de kolommen
Naam van de stof:
De naam komt overeen met de internationale chemische identificatie in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006.
Stoffen zijn zo veel mogelijk onder hun Iupac-naam opgenomen. Stoffen die in Einecs (Europese inventaris van bestaande chemische handelsstoffen), Elincs (Europese lijst van stoffen waarvan kennisgeving is gedaan) of de lijst van „no-longer polymers” staan, zijn onder de in de desbetreffende lijst gebruikte naam opgenomen. Soms zijn andere namen, zoals gangbare of triviale namen, vermeld. Gewasbeschermingsmiddelen en biociden zijn zo veel mogelijk onder hun ISO-naam opgenomen.
Groepsvermeldingen:
In deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn een aantal groepsvermeldingen opgenomen. In dat geval gelden de indelingsvoorschriften voor alle stoffen die onder de beschrijving vallen.
In sommige gevallen zijn er indelingsvoorschriften voor specifieke stoffen die onder de groepsvermelding zouden vallen. In dat geval wordt de stof afzonderlijk in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 opgenomen en wordt in de groepsvermelding de volgende zin toegevoegd: „met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 vermeld zijn.”.
In sommige gevallen kunnen bepaalde stoffen onder meer dan één groepsvermelding vallen. In dat geval moet de indeling van de stof voldoen aan de indelingsvoorschriften voor beide groepsvermeldingen. Indien voor hetzelfde gevaar verschillende indelingen zijn gegeven, geldt de strengste indeling.
Catalogusnummer:
Het catalogusnummer is de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 gebruikte identificatiecode. In het aanhangsel worden de stoffen volgens dit catalogusnummer gerangschikt.
EG-nummers:
Het EG-nummer (d.w.z. het Einecs-, Elincs- of NLP-nummer) is het officiële nummer van de stof in de Europese Unie. Het Einecs-nummer is te vinden in de Europese inventaris van bestaande chemische handelsstoffen (Einecs). Het Elincs-nummer is te vinden in de Europese lijst van stoffen waarvan kennisgeving is gedaan. Het NLP-nummer is te vinden in de lijst van „no-longer-polymers”. Deze lijsten worden door het Bureau voor officiële publicaties der Europese Gemeenschappen uitgebracht.
Het EG-nummer bestaat uit zeven cijfers in het formaat XXX-XXX-X, met als eerste nummer 200-001-8 (Einecs), 400-010-9 (Elincs) respectievelijk 500-001-0 (NLP). Het staat vermeld in de kolom „EG-nummer”.
CAS-nummer:
Het CAS-nummer (het nummer van de Chemical Abstracts Service) wordt vermeld om identificatie van de stof te vergemakkelijken.
Noten
De volledige tekst van de noten is te vinden in deel 1 van bijlage VI bij Verordening (EG) nr. 1272/2008.
De voor deze verordening van toepassing zijnde noten zijn:
```

### eu-reach-regulation-1907-2006 p-68ce7d4b9541d89bf537a728 (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
Noot A
Onverminderd artikel 17, lid 2, van Verordening (EG) nr. 1272/2008 moet op het etiket als naam van de stof een van de benamingen uit deel 3 van bijlage VI bij die verordening worden gebruikt.
In dat deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier die de stof in de handel brengt, op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4 van bijlage VI bij Verordening (EG) nr. 1272/2008.
▼M14
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
▼M5
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren in de handel worden gebracht.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm in de handel gebracht. In deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier die een dergelijke stof in de handel brengt, op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
Noot J
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent benzeen (EG-nr. 200-753-7) bevat.
Noot K
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent buta-1,3-dieen (EG-nr. 203-450-8) bevat.
Noot L:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346.
Noot M:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,005 gewichtsprocent benzo[a]pyreen (EG-nr. 200-028-5) bevat.
```

### eu-reach-regulation-1907-2006 p-8cca7611dc25f0337878d39b (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
Noot N:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is.
Noot P:
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent benzeen (EG-nr. 200-753-7) bevat.
Noot R:
Indeling als kankerverwekkend is niet noodzakelijk voor vezels waarvan de naar de lengte gewogen meetkundig gemiddelde diameter, minus tweemaal de standaardfout, groter is dan 6 μm.
▼C1
Aanhangsel 1
▼M61
Vermelding 28 — Kankerverwekkende stoffen: categorie 1A
▼C1
Stoffen
Catalogus-nummer
EG-nummer
CAS-nummer
Nota’s
Chroom (VI) trioxide
024-001-00-0
215-607-8
1333-82-0
```

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
iii) de gevarenaanduidingscodes zoals beschreven in bijlage III, overeenkomstig de indeling;
iv) de codes voor de bijkomende aanduidingen die zijn toegewezen overeenkomstig artikel 25, lid 1, en de regels beschreven in bijlage II, deel 1.
▼M15
1.1.2.3. Specifieke concentratiegrenzen, M-factoren en acute toxiciteitsschattingen (ATE's)
Indien er voor een bepaalde categorie specifieke concentratiegrenzen zijn die verschillen van de algemene concentratiegrenzen in bijlage I, zijn deze in een aparte kolom aangegeven, met de bijbehorende indeling; hiervoor zijn dezelfde codes gebruikt als in sectie 1.1.2.1.1. In diezelfde kolom van tabel 3 worden ook geharmoniseerde ATE's weergegeven. De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat. Wanneer een ATE wordt gebruikt, moet de in punt 3.1.3.6 van bijlage I omschreven somformule worden toegepast. Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels. Wanneer geen geharmoniseerde ATE's beschikbaar zijn, wordt de correcte waarde vastgesteld aan de hand van de beschikbare gegevens.
Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel.
Indien voor stoffen die als gevaarlijk voor het aquatisch milieu zijn ingedeeld in de categorieën Aquatic Acute 1 of Aquatic Chronic 1 een M-factor geharmoniseerd is, is die M-factor in tabel 3 aangegeven in dezelfde kolom als de specifieke concentratiegrenzen. Indien zowel voor Aquatic Acute 1 als voor Aquatic Chronic 1 een M-factor geharmoniseerd is, wordt elke M-factor op dezelfde regel vermeld als de bijbehorende onderverdeling. Indien in tabel 3 slechts één M-factor staat en de stof als Aquatic Acute 1 en Aquatic Chronic 1 is ingedeeld, gebruikt de fabrikant, importeur of downstreamgebruiker die M-factor voor de indeling van een mengsel dat deze stof bevat voor acuut aquatisch gevaar en aquatisch gevaar op lange termijn met de optelmethode. Is in tabel 3 geen M-factor aangegeven, dan bepaalt de fabrikant, importeur of downstreamgebruiker op basis van de voor de stof beschikbare gegevens een of meer M-factoren. Voor de bepaling en het gebruik van M-factoren, zie punt 4.1.3.5.5.5 van bijlage I.
▼B
1.1.3. Noten
De bij een stof behorende noten zijn opgenomen in de kolom „Noten”. Deze noten worden hieronder toegelicht.
1.1.3.1. Noten betreffende de identificatie, indeling en etikettering van stoffen
Noot A
Onverminderd artikel 17, lid 2, moet op het etiket als naam van de stof een van de benamingen uit deel 3 worden gebruikt.
In deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4.
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
Wanneer in deel 3 noot B wordt vermeld, wordt een algemene benaming gebruikt zoals: „salpeterzuur … %”.
In dat geval moet de leverancier op het etiket de concentratie in procenten vermelden. Tenzij dit anders wordt vermeld, wordt aangenomen dat de concentratie is berekend op basis van het gewichtspercentage.
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren op de markt worden gebracht.
```

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
In dat geval moet de leverancier op het etiket vermelden of de stof een specifiek isomeer of een mengsel van isomeren is.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm op de markt gebracht. In deel 3 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
▼M15 —————
▼B
Noot F
Deze stof kan een stabilisator bevatten. Indien de gevaarlijke eigenschappen van de stof, zoals vermeld bij de indeling in deel 3, door de toevoeging van deze stabilisator veranderen, moeten voor de indeling en etikettering de voorschriften voor de indeling en etikettering van gevaarlijke mengsels worden gevolgd.
Noot G
Deze stof kan in een ontplofbare vorm op de markt worden gebracht, in welk geval zij met behulp van de onderzoekmethoden daarvoor moet worden beoordeeld. Uit de indeling blijkt het ontploffingsgevaar en op het etiket wordt dit gevaar vermeld.
▼M2 —————
▼M27
Noot J
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot K
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) 1,3-butadieen (Einecs-nr. 203-450-8) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld. Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P210-P403.
Noot L
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot M
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,005 % (g/g) benzo(a)pyreen (Einecs-nr. 200-028-5) bevat, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
```

### eu-clp-regulation-1272-2008 p-bc725bdef10cab3ee3818411 (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
Noot N
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot P
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P260-P262-P301 + P310-P331.
Noot Q
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij zij aan een van de volgende voorwaarden voldoet:
— bij bepaling van de biologische persistentie in een kortdurende inhalatietest is gebleken dat de vezels met een lengte van meer dan 20 μm een gewogen halfwaardetijd van minder dan tien dagen hebben, of
— bij bepaling van de biologische persistentie in een kortdurende intratracheale instillatietest is gebleken dat de vezels langer dan 20 μm een gewogen halfwaardetijd van minder dan 40
dagen hebben, of
— uit een adequate intraperitoneale test is geen bovenmatige kankerverwekkendheid gebleken, of
— afwezigheid van substantiële pathogeniteit of neoplastische veranderingen in een geschikte inhalatietest op lange termijn.
Noot R
De geharmoniseerde indeling van een stof als kankerverwekkend is van toepassing, behalve in het geval van vezels waarvan het naar lengte gewogen meetkundig gemiddelde van de diameter (Length Weighted Geometric Mean Diameter — LWGMD), minus twee keer de meetkundige standaardfout, groter is dan 6 μm, zoals gemeten overeenkomstig testmethode A.22 in de bijlage bij Verordening (EG) nr. 440/2008 van de Commissie ( *4 ).
▼M15
Noot S
Voor deze stof is eventueel geen etiket overeenkomstig artikel 17 vereist (zie punt 1.3 van bijlage I) (tabel 3).
▼B
Noot T
Deze stof mag in de handel worden gebracht in een vorm die niet de fysische gevaren heeft die overeenkomen met de indeling in deel 3. Als uit de resultaten van de desbetreffende methode(n) overeenkomstig deel 2 van Bijlage I bij deze verordening blijkt dat de specifieke vorm waarin de stof in de handel gebracht wordt, deze fysische eigenschap of dit fysisch gevaar niet vertoont, wordt de stof ingedeeld aan de hand van de uitkomst van deze test(s). In het veiligheidsinformatieblad worden hierover gegevens verstrekt, waaronder een verwijzing naar de testmethode(n).
```

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (context by lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### eu-reach-regulation-1907-2006 p-0f0f6b65c52d6a87c784c69e (context by lk-cb4348d8-6d51-436a-9a7c-013bf76a9fb0)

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

### eu-reach-regulation-1907-2006 p-144381ed03410f5cc6d27142 (cited by lk-cb4348d8-6d51-436a-9a7c-013bf76a9fb0)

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

### eu-reach-regulation-1907-2006 p-249dd8ba05132840531114dc (context by lk-cb4348d8-6d51-436a-9a7c-013bf76a9fb0, lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168)

```text
a) meettoestellen die op 3 oktober 2007 meer dan 50 jaar oud waren;
b) barometers (met uitzondering van onder a) bedoelde barometers) tot en met 3 oktober 2009. ►M19 ◄ ►M19
5. De volgende kwikhoudende meettoestellen voor industrieel en professioneel gebruik worden niet meer in de handel gebracht na 10 april 2014:
a) barometers;
b) hygrometers;
c) manometers;
d) sfygmomanometers;
e) rekstrookjes voor gebruik bij plethysmografen;
f) tensiometers;
g) thermometers en andere niet-elektrische thermometrische toepassingen.
Deze beperking is eveneens van toepassing op onder a) tot en met g) genoemde meettoestellen die leeg in de handel worden gebracht, indien het de bedoeling is dat zij met kwik worden gevuld.
6. De beperking in punt 5 is niet van toepassing op:
a) sfygmomanometers bedoeld voor:
i) epidemiologische studies die al lopen op 10 oktober 2012,
ii) gebruik als referentiestandaard voor klinische valideringsstudies van kwikvrije sfygmomanometers;
b) thermometers die uitsluitend bedoeld zijn om proeven uit te voeren volgens normen die het gebruik van kwikthermometers vereisen tot 10 oktober 2017;
c) kwikhoudende tripelpuntcellen voor kalibratie van platinaweerstandsthermometers.
7. De volgende kwikgebruikende meettoestellen voor professioneel en industrieel gebruik worden niet meer in de handel gebracht na 10 april 2014:
a) kwikhoudende pyknometers;
b) kwikhoudende meetinrichtingen voor het bepalen van het verwekingspunt.
```

### eu-reach-regulation-1907-2006 p-c42a915efe82f521fe2db31b (context by lk-cb4348d8-6d51-436a-9a7c-013bf76a9fb0, lk-dae56257-38df-4e84-a29b-b8e484ffa029, lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168, lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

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

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (cited by lk-d2809d90-b58f-4ba2-93de-0c2875f7a850, lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b)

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

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (cited by lk-d2809d90-b58f-4ba2-93de-0c2875f7a850, lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b)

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

### eu-reach-regulation-1907-2006 p-593c7573af2755d518f22e1a (context by lk-d2809d90-b58f-4ba2-93de-0c2875f7a850)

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

### eu-reach-regulation-1907-2006 p-060a4a4a72f8f00eeb732569 (context by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
►M5 — ◄
Zinkchromaat met inbegrip van zinkkaliumchromaat
024-007-00-3
▼M14
Nikkelmonoxide; [1]
028-003-00-2
215-215-7 [1]
1313-99-1 [1]
Nikkeloxide; [2]
234-323-5 [2]
11099-02-8 [2]
Bunseniet; [3]
- [3]
34492-97-2 [3]
Nikkeldioxide
028-004-00-8
234-823-3
12035-36-8
Dinikkeltrioxide
028-005-00-3
```

### eu-reach-regulation-1907-2006 p-b1c7a86816d1cc0ee740a034 (context by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
(*26)
Verordening (EG) nr. 1333/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake levensmiddelenadditieven (PB L 354 van 31.12.2008, blz. 16).
(*27)
Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176).
(*28)
Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
(*29)
Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad (PB L 309 van 24.11.2009, blz. 1).
(*30)
Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad van 30 november 2009 betreffende cosmetische producten (herschikking) (PB L 342 van 22.12.2009, blz. 59).
(*31)
Richtlijn 2012/18/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, houdende wijziging en vervolgens intrekking van Richtlijn 96/82/EG van de Raad (PB L 197 van 24.7.2012, blz. 1, ELI: http://data.europa.eu/eli/dir/2012/18/oj).
(*32)
Verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen (PB L 169 van 25.6.2019, blz. 45, ELI: http://data.europa.eu/eli/reg/2019/1021/oj).
(*33)
Verordening (EU) 2025/2509 van het Europees Parlement en de Raad van 26 november 2025 betreffende de veiligheid van speelgoed en tot intrekking van Richtlijn 2009/48/EG (PB L, 2025/2509, 12.12.2025, ELI: http://data.europa.eu/eli/reg/2025/2509/oj).
(*34)
Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG (PB L 151 van 14.6.2018, blz. 1, ELI: http://data.europa.eu/eli/reg/2018/858/oj).
▼C1
Aanhangsels 1 tot en met 6
```

### eu-clp-regulation-1272-2008 p-6a5e88047de7e6da52a8fab3 (context by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
▼M15
Noot U (tabel 3)
▼M12
Als zij in de handel worden gebracht, moeten gassen worden ingedeeld als „gassen onder druk”, in een van de groepen samengeperst gas, vloeibaar gas, sterk gekoeld vloeibaar gas of opgelost gas. De groep hangt af van de fysische toestand waarin het gas is verpakt en moet daarom per geval worden toegewezen. De volgende codes worden toegekend:
Press. Gas (Comp.)
Press. Gas (Liq.)
Press. Gas (Ref. Liq.)
Press. Gas (Diss.)
Aerosolen worden niet als gassen onder druk ingedeeld (zie bijlage I, deel 2, punt 2.3.2.1, noot 2).
▼M22
Noot V
Als de stof in de handel wordt gebracht in de vorm van vezels (met diameter < 3 μm, lengte > 5 μm en dimensieverhouding ≥ 3:1), in de vorm van deeltjes van de stof die aan de vezelcriteria van de WHO voldoen, in de vorm van deeltjes met gemodificeerde oppervlaktechemie, moeten hun gevaarlijke eigenschappen worden geëvalueerd overeenkomstig titel II van deze verordening om te beoordelen of een hogere categorie (kankerverwekkendheid categorie 1B of 1A) en/of aanvullende blootstellingsroutes (oraal of via de huid) moeten worden toegepast.
Noot W
Er is vastgesteld dat de kankerverwekkendheid van deze stof ontstaat wanneer inhaleerbaar stof wordt ingeademd in hoeveelheden die leiden tot een aanzienlijke aantasting van de mechanismen in de longen die verantwoordelijk zijn voor het verwijderen van deeltjes.
Deze noot is bedoeld om de specifieke toxiciteit van de stof te beschrijven en vormt geen criterium voor indeling in de zin van deze verordening.
▼M33
Noot X
De indeling voor de gevarenklasse(n) in deze vermelding is uitsluitend gebaseerd op de gevaarlijke eigenschappen van het deel van de stof dat alle stoffen in de vermelding gemeen hebben. De gevaarlijke eigenschappen van stoffen in de vermelding hangen ook af van de eigenschappen van het deel van de stof dat niet in alle stoffen in de groep voorkomt. Dit laatste moet worden geëvalueerd om te beoordelen of voor de gevarenklasse(n) in de vermelding (een) strengere indeling(en) (d.w.z. een hogere categorie) of een bredere indeling (aanvullende onderverdeling, doelorganen en/of gevarenaanduidingen) gerechtvaardigd is.
▼B
1.1.3.2. Noten betreffende de indeling en etikettering van mengsels
```

### eu-clp-regulation-1272-2008 p-8f547678badd7ce05d5b20e1 (context by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
Gevaarlijk voor de ozonlaag | ►M2 ►C3 Ozone 1 ◄ ◄
(*1) Zie noot U in 1.1.3.
▼B
1.1.2.1.2. Codes voor gevarenaanduidingen
▼M4
De gevarenaanduidingen die overeenkomstig artikel 13, onder b), zijn toegekend, zijn aangegeven overeenkomstig bijlage III. Voor bepaalde gevarenaanduidingen zijn bovendien aan de driecijferige gevarenaanduidingcodes letters toegevoegd. De volgende aanvullende codes worden gebruikt:
▼B
H350i | Kan kanker veroorzaken bij inademing.
H360F | Kan de vruchtbaarheid schaden.
H360D | Kan het ongeboren kind schaden.
H361f | Wordt ervan verdacht de vruchtbaarheid te schaden.
H361d | Wordt ervan verdacht het ongeboren kind te schaden.
H360FD | Kan de vruchtbaarheid schaden. Kan het ongeboren kind schaden.
H361fd | Wordt ervan verdacht de vruchtbaarheid te schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Fd | Kan de vruchtbaarheid schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Df | Kan het ongeboren kind schaden. Wordt ervan verdacht de vruchtbaarheid te schaden.
1.1.2.2. Etiketteringscodes
In de kolom voor de etikettering zijn de volgende elementen aangegeven:
i) de gevarenpictogramcodes zoals beschreven in bijlage V, overeenkomstig de voorrangsregels in artikel 26;
ii) de signaalwoordcode „Gvr” voor „Gevaar” of „Wrschwng” voor „Waarschuwing”, overeenkomstig de voorrangsregel in artikel 20, lid 3;
```

### eu-reach-regulation-1907-2006 p-60658d1af0f79b212f61a757 (context by lk-d9ee77bd-4b86-42d7-923d-e043e95129b8)

```text
In alle gevallen moet er een adequate motivering en documentatie worden verstrekt. De motivering moet steunen op een grondige en strikte beoordeling van de blootstelling overeenkomstig punt 5 van bijlage I en voldoen aan een van de volgende criteria:
a)
de fabrikant of importeur toont aan en staaft dat aan alle onderstaande voorwaarden wordt voldaan:
i)
de resultaten van de beoordeling van de blootstelling, waarin elke relevante blootstelling gedurende de hele levenscyclus van de stof aan de orde komt, tonen aan dat er in geen enkel scenario van de fabricage en geen enkel geïdentificeerd gebruik als bedoeld in punt 3.5 van bijlage VI sprake is van een significante blootstelling;
▼M64
ii)
uit de resultaten van beschikbare onderzoeksgegevens voor de betrokken stof kan een DNEL of PNEC worden afgeleid, waarbij volledig rekening wordt gehouden met de verhoogde onzekerheid ten gevolge van het schrappen van de informatieverplichting, en deze DNEL of PNEC is zowel voor de te schrappen informatieverplichting als met het oog op de risicobeoordeling relevant en adequaat. Daartoe wordt, onverminderd kolom 2 van de punten 8.6 en 8.7 van de bijlagen IX en X, een DNEL dat is afgeleid van een onderzoek naar toxiciteit bij herhaalde toediening over 28 dagen niet geschikt geacht om een onderzoek naar toxiciteit bij herhaalde toediening over 90 dagen achterwege te laten, en wordt een DNEL op basis van een screeningstest voor voortplantingstoxiciteit/ontwikkelingstoxiciteit niet geschikt geacht om een onderzoek naar prenatale ontwikkelingstoxiciteit of een uitgebreid onderzoek naar de voortplantingstoxiciteit van één generatie achterwege te laten.
▼M4
iii)
uit een vergelijking van de afgeleide DNEL of PNEC met de resultaten van de beoordeling van de blootstelling blijkt dat de blootstelling in alle gevallen duidelijk onder de afgeleide DNEL of PNEC ligt;
b)
wanneer de stof niet in een voorwerp is opgenomen, toont de fabrikant of importeur aan en staaft hij voor alle relevante scenario’s dat gedurende de hele levenscyclus strikt gecontroleerde voorwaarden van toepassing zijn zoals die in artikel 18, lid 4, onder a) tot en met f), worden gespecificeerd;
c)
wanneer de stof in een voorwerp is opgenomen waarin deze permanent in een matrix wordt verankerd of anderszins met technische middelen strikt wordt ingeperkt, wordt aangetoond en gestaafd dat aan alle onderstaande voorwaarden wordt voldaan:
i)
de stof komt gedurende zijn hele levenscyclus niet vrij;
ii)
de kans dat werknemers of het grote publiek of het milieu onder normale of redelijkerwijs te voorziene gebruiksomstandigheden aan de stof worden blootgesteld, is te verwaarlozen, en
iii)
```

### eu-reach-regulation-1907-2006 p-9234c19e03f7be0cdc55de03 (cited by lk-d9ee77bd-4b86-42d7-923d-e043e95129b8)

```text
de stof wordt gedurende alle fabricage- en productiefasen met inbegrip van de afvalverwerking van de stof gedurende deze fasen overeenkomstig de in artikel 18, lid 4, onder a) tot en met f), gespecificeerde voorwaarden verwerkt.
3.3.
De specifieke gebruiksomstandigheden moeten overeenkomstig artikel 31 of artikel 32, naargelang het geval, via de toeleveringsketen worden medegedeeld.
▼C1
BIJLAGE XII
ALGEMENE REGELS VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN DOOR DOWNSTREAMGEBRUIKERS
▼M51
INLEIDING
Deze bijlage beschrijft hoe downstreamgebruikers moeten beoordelen en documenteren dat de risico's die voortvloeien uit de stoffen die ze gebruiken voldoende beheerst worden tijdens een gebruik dat niet vermeld is op het veiligheidsinformatieblad dat aan hen is verstrekt en hoe andere gebruikers verderop in de toeleveringsketen de risico's afdoende kunnen beheersen. De beoordeling moet de levenscyclus van de stof bestrijken, vanaf de ontvangst door de downstreamgebruiker voor diens eigen gebruik en voor de geïdentificeerde gebruiken verderop in de toeleveringsketen. De beoordeling heeft betrekking op het gebruik van de stof als dusdanig, in een mengsel of in een voorwerp.
De beoordeling moet ook betrekking hebben op alle nanovormen die onder de registratie vallen. De motiveringen en conclusies uit de beoordeling moeten relevant zijn voor de nanovormen, vanaf de ontvangst daarvan door de downstreamgebruiker voor diens eigen gebruik en voor de geïdentificeerde gebruiken verderop in de toeleveringsketen.
Bij de uitvoering van een chemischeveiligheidsbeoordeling en de opstelling van het chemischeveiligheidsrapport, dienen downstreamgebruikers rekening te houden met de informatie die zij van de leverancier van de chemische stof overeenkomstig artikelen 31 en 32 van deze verordening hebben ontvangen.
Indien nanovormen van de stof door hun eigen gebruik of door de geïdentificeerde gebruiken verderop in de toeleveringsketen worden bestreken, moet een passende meeteenheid voor de beoordeling en presentatie van de resultaten van de stappen 1 tot en met 6 van de in de punten 0.6.1 en 0.6.2 beschreven chemischeveiligheidsbeoordeling worden overwogen, en moet de motivering daarvan in het chemischeveiligheidsrapport worden vermeld en in het veiligheidsinformatieblad worden samengevat. De voorkeur gaat daarbij uit naar een presentatie met behulp van meerdere meeteenheden, waarbij ervoor wordt gezorgd dat er informatie op basis van meeteenheden naar massa beschikbaar is.
Wanneer overeenkomstig andere communautaire wetgeving uitgevoerde beoordelingen (bijvoorbeeld risicobeoordelingen die krachtens Verordening (EEG) nr. 793/93 zijn uitgevoerd) beschikbaar en relevant zijn, dient hiermee rekening te worden gehouden in de chemischeveiligheidsbeoordeling en dient dit tot uiting te komen in het chemischeveiligheidsrapport. Wanneer van dergelijke beoordelingen wordt afgeweken, moet hier een motivering voor worden gegeven. Met beoordelingen die overeenkomstig andere internationale en nationale programma's zijn uitgevoerd, kan ook rekening worden gehouden.
De procedure die de downstreamgebruiker bij de uitvoering van de chemischeveiligheidsbeoordeling en de opstelling van het chemischeveiligheidsrapport volgt, omvat de volgende drie stappen:
▼C1
STAP 1: ONTWIKKELING VAN BLOOTSTELLINGSSCENARIO'S
De downstreamgebruiker ontwikkelt overeenkomstig bijlage I, punt 5, blootstellingsscenario's voor de gebruiken die niet vermeld zijn in het veiligheidsinformatieblad dat hem is verstrekt.
STAP 2: ZO NODIG EEN VERFIJNING VAN DE BEOORDELING VAN DE GEVAREN DOOR DE LEVERANCIER
Indien de downstreamgebruikers de beoordeling van de gevaren en de PBT-beoordeling in het veiligheidsinformatieblad geschikt acht, is geen verdere gevaren-, PBT- en zPzB-beoordeling meer nodig. In dat geval gebruikt hij de relevante gegevens van de informatie die de leverancier voor de karakterisering van het risico heeft verstrekt. Dit wordt vermeld in het chemischeveiligheidsrapport.
▼M51
```

### eu-reach-regulation-1907-2006 p-20be1faa4da3e2d8bfb0271c (context by lk-d9ee77bd-4b86-42d7-923d-e043e95129b8)

```text
Indien nanovormen van de stof door zijn eigen gebruik of door de geïdentificeerde gebruiken verderop in de toeleveringsketen worden bestreken, moet de beoordeling betrekking hebben op de gevaren-, PBT- en zPzB-beoordeling van de nanovorm(en) zoals gebruikt.
▼C1
Indien de downstreamgebruiker de beoordeling in het hem verstrekte veiligheidsinformatieblad niet geschikt acht, voert hij de naar zijn inzicht toepasselijke beoordeling uit overeenkomstig de punten 1 tot en met 4 van bijlage I.
▼M51
Wanneer de downstreamgebruiker van oordeel is dat voor de opstelling van zijn chemischeveiligheidsrapport meer informatie nodig is dan die welke de leverancier heeft verstrekt, dient de downstreamgebruiker die informatie te verzamelen. Indien deze informatie alleen kan worden verkregen door de uitvoering van proeven op gewervelde dieren, moet hij bij het Agentschap een voorstel voor een teststrategie indienen overeenkomstig artikel 38. Hij legt daarin uit waarom hij aanvullende informatie nodig acht. In afwachting van de resultaten van de aanvullende proeven legt hij in zijn chemischeveiligheidsrapport vast welke risicobeheersmaatregelen hij toepast om het onderzochte risico te beheersen. De hierboven genoemde vastlegging heeft ook betrekking op alle nanovormen die door zijn eigen gebruik of door de geïdentificeerde gebruiken verderop in de toeleveringsketen worden bestreken. Die informatie moet relevant zijn voor de nanovormen.
▼C1
Na afloop van het aanvullende onderzoek past de downstreamgebruiker waar nodig het chemischeveiligheidsrapport en het eventueel vereiste veiligheidsinformatieblad aan.
STAP 3: KARAKTERISERING VAN HET RISICO
Voor elk nieuw blootstellingsscenario wordt een karakterisering van het risico uitgevoerd overeenkomstig bijlage I, punt 6. De karakterisering van het risico wordt in de desbetreffende rubriek van het chemischeveiligheidsrapport vermeld en wordt in de desbetreffende rubrieken van het veiligheidsinformatieblad samengevat.
Bij de opstelling van blootstellingsscenario's zullen voorlopige veronderstellingen over de operationele omstandigheden en de risicobeheersmaatregelen moeten worden gemaakt. Indien de voorlopige veronderstellingen leiden tot een risicokarakterisering die wijst op een onvoldoende bescherming van de gezondheid van de mens en het milieu, dient het proces te worden herhaald met een of meerdere gewijzigde factoren, totdat een voldoende beheersing kan worden aangetoond. Zulks kan aanvullende informatie over het gevaar of de blootstelling vereisen of een passende wijziging van het proces, de operationele omstandigheden of de risicobeheersmaatregelen. Daarom kan herhaling nodig zijn enerzijds bij de ontwikkeling en herziening van de (initiële) blootstellingsscenario's, waarbij het gaat om de ontwikkeling en toepassing of aanbeveling van risicobeheersmaatregelen, en anderzijds vanwege de noodzaak om nadere informatie te genereren voor de definitieve blootstellingsscenario's. Het genereren van nadere informatie is bedoeld om tot een exactere risicokarakterisering te komen, gebaseerd op een verfijning van de beoordeling van de gevaren of van de blootstelling.
De downstreamgebruiker dient een chemischeveiligheidsrapport op te stellen waarin hij zijn chemischeveiligheidsbeoordeling in detail uiteenzet door gebruikmaking van deel B, rubrieken 9 en 10, van de indeling als bedoeld in bijlage I, punt 7, en, zo nodig, van de overige rubrieken daarvan.
In deel A van het chemischeveiligheidsrapport wordt een verklaring opgenomen dat de in de desbetreffende blootstellingsscenario's voor het eigen gebruik van de fabrikant of importeur vermelde risicobeheersmaatregelen door de fabrikant of importeur worden toegepast en dat de in de blootstellingsscenario's voor het geïdentificeerde gebruik vermelde risicobeheersmaatregelen aan alle bekende gebruikers verderop in de toeleveringsketen worden meegedeeld.
▼M11
BIJLAGE XIII
CRITERIA TER IDENTIFICATIE VAN PERSISTENTE, BIOACCUMULERENDE EN TOXISCHE STOFFEN EN ZEER PERSISTENTE EN ZEER BIOACCUMULERENDE STOFFEN
Deze bijlage bevat de criteria ter identificatie van persistente, bioaccumulerende en toxische stoffen (PBT-stoffen) en zeer persistente en zeer bioaccumulerende stoffen (zPzB-stoffen), alsmede de informatie die in overweging moet worden genomen bij het beoordelen van de P-, B- en T-eigenschappen van een stof.
Voor de identificatie van PBT-stoffen en zPzB-stoffen wordt de bewijskracht bepaald met behulp van het oordeel van deskundigen, door alle relevante en beschikbare informatie in punt 3.2 te vergelijken met de in punt 1 bedoelde criteria. Dat geldt in het bijzonder indien de in punt 1 bedoelde criteria niet rechtstreeks op de beschikbare informatie kunnen worden toegepast.
Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over de identificatie van een PBT- of een zPzB-stof in samenhang wordt beschouwd, bijvoorbeeld de resultaten van monitoring en modellering, geschikte in-vitrotests, relevante gegevens over effecten bij dieren, informatie afkomstig uit de categoriebenadering (groepering, „read-across”), (Q)SAR-resultaten, gegevens over effecten bij mensen, zoals gegevens over beroepsmatige blootstelling en gegevens uit ongevallendatabanken, epidemiologische en klinische studies en goed gedocumenteerde casusverslagen en waarnemingen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Bij de bepaling van de bewijskracht worden alle beschikbare resultaten, ongeacht de conclusies waartoe deze afzonderlijk kunnen leiden, meegenomen.
De informatie die gebruikt wordt bij de beoordeling van de PBT/zPzB-eigenschappen moet gebaseerd zijn op onder relevante omstandigheden verkregen gegevens.
Bij de identificatie dient ook rekening te worden gehouden met de PBT/zPzB-eigenschappen van relevante bestanddelen en relevante omzettings- en/of afbraakproducten van een stof.
```

### eu-reach-regulation-1907-2006 p-7009ca38141cea48bad5356b (context by lk-d9ee77bd-4b86-42d7-923d-e043e95129b8, lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

```text
Artikel 14 van Richtlijn 1999/45/EG wordt geschrapt.
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (cited by lk-d9ee77bd-4b86-42d7-923d-e043e95129b8, lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (context by lk-d9ee77bd-4b86-42d7-923d-e043e95129b8, lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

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

### eu-reach-regulation-1907-2006 p-6ec2dc71fcd97e1bf8642e87 (cited by lk-dae56257-38df-4e84-a29b-b8e484ffa029)

```text
— kweekbakken;
— verpakkingen die in aanraking kunnen komen met voor menselijke en/of dierlijke voeding bestemde onbewerkte producten, tussenproducten of eindproducten;
— ander materiaal dat de hierboven genoemde voorwerpen kan verontreinigen.
32. Chloroform
CAS-nr. 67-66-3
EG-nr. 200-663-8
34. 1,1,2-Trichloorethaan
CAS-nr. 79-00-5
EG-nr. 201-166-9
35. 1,1,2,2-Tetrachloorethaan
CAS-nr. 79-34-5
EG-nr. 201-197-8
36. 1,1,1,2-Tetrachloorethaan
CAS-nr. 630-20-6
37. Pentachloorethaan
CAS-nr. 76-01-7
EG-nr. 200-925-1
38. 1,1-Dichlooretheen
CAS-nr. 75-35-4
EG-nr. 200-864-0
```

### eu-reach-regulation-1907-2006 p-824673088abcc42e390eb13c (cited by lk-dae56257-38df-4e84-a29b-b8e484ffa029)

```text
Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 32 tot en met 38 van toepassing:
1. Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer,
indien de stof of het mengsel bestemd is voor levering aan het grote publiek en/of voor toepassingen waarbij de betrokken stoffen kunnen vrijkomen, zoals oppervlaktereiniging en het reinigen van textiel.
2. Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van deze stoffen en van mengsels die deze stoffen in concentraties van 0,1 gewichtsprocent of meer bevatten, zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor gebruik in industriële installaties”.
Dit geldt echter niet voor:
a) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;
b) cosmetische producten in de zin van Richtlijn 76/768/EEG.
►M3
40. Stoffen die zijn ingedeeld als ontvlambare gassen van categorie 1 of 2, ontvlambare vloeistoffen van categorie 1, 2 of 3, ontvlambare vaste stoffen van categorie 1 of 2, stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen van categorie 1, 2 of 3, pyrofore vloeistoffen van categorie 1 of pyrofore vaste stoffen van categorie 1, ongeacht of zij in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn opgenomen. ◄
1. Mogen niet als stof of in mengsels worden gebruikt in aerosolen die in de handel worden gebracht voor levering aan het grote publiek voor amusements- of decoratiedoeleinden, zoals:
— metaalglitter (hoofdzakelijk bedoeld als decoratieartikel);
— kunstsneeuw en -rijp (decoratieartikel);
— „scheetkussens” (fopartikel);
— „silly string” (schertsartikel);
— nepdrollen (fopartikel);
— feesttoeters (amusementsartikel);
— vlokken en schuim (decoratieartikel);
```

### eu-reach-regulation-1907-2006 p-849977615451b4d27b3eb68d (context by lk-dae56257-38df-4e84-a29b-b8e484ffa029)

```text
— imitatiespinnenwebben (fopartikel);
— stinkbommen (schertsartikel).
2. Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van de bovenbedoelde aerosolen zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor professionele gebruikers”.
3. De punten 1 en 2 gelden echter niet voor aerosolen als bedoeld in artikel 8, lid 1 bis, van Richtlijn 75/324/EEG van de Raad (*2).
4. De in de punten 1 en 2 bedoelde aerosolen mogen niet in de handel worden gebracht, tenzij zij voldoen aan de in die punten genoemde voorschriften.
41. Hexachloorethaan
CAS-nr. 67-72-1
EG-nr. 200-666-4
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt bij de fabricage of bewerking van non-ferrometalen.
▼M21 —————
▼M5
43. Azokleurstoffen
1. Azokleurstoffen die door reductieve splitsing van een of meer azogroepen een of meer van de in aanhangsel 8 genoemde amines kunnen afgeven in aantoonbare concentraties, d.w.z. hoger dan 30 mg/kg (0,003 gewichtsprocent) in het voorwerp of in de geverfde onderdelen daarvan, bepaald volgens de in aanhangsel 10 vermelde testmethoden, mogen niet worden gebruikt in voorwerpen van textiel en leder die langdurig rechtstreeks in aanraking kunnen komen met de menselijke huid of mondholte, zoals:
— kleding, beddengoed, handdoeken, haarstukjes, pruiken, hoeden, luiers en andere toiletartikelen, slaapzakken;
— schoeisel, handschoenen, horlogebandjes, handtassen, portemonnees en portefeuilles, aktetassen, stoelbekleding en nektasjes;
— speelgoed van textiel of leder en speelgoed met kledingstukken van textiel of leder;
— garen en weefsels bestemd voor de eindgebruiker.
2. Voorts mogen de in punt 1 bedoelde voorwerpen van textiel en leder uitsluitend in de handel worden gebracht indien zij aan de in dat punt genoemde eisen voldoen.
3. Azokleurstoffen, vermeld in aanhangsel 9, „Lijst van azokleurstoffen”, mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent, indien de stof of het mengsel bestemd is voor het verven van voorwerpen van textiel en leder.
```

### eu-reach-regulation-1907-2006 p-cd16825060481468011b4882 (context by lk-dae56257-38df-4e84-a29b-b8e484ffa029)

```text
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt voor het behandelen van hout. Evenmin mag aldus behandeld hout in de handel worden gebracht.
2. In afwijking van punt 1:
a) mogen de genoemde stoffen en mengsels worden gebruikt voor de behandeling van hout in industriële installaties of door professionele gebruikers op wie de wetgeving van de Gemeenschap inzake de bescherming van werknemers van toepassing is, maar alleen voor herbehandeling in situ, indien zij
i) benzo[a]pyreen in een concentratie van minder dan 50 mg/kg (0,005 gewichtsprocent), en
ii) met water extraheerbare fenolen in een concentratie van minder dan 3 gewichtsprocent bevatten.
Deze stoffen en mengsels die voor de behandeling van hout in industriële installaties of door professionele gebruikers worden gebruikt,
— mogen uitsluitend in verpakkingen van 20 l of meer in de handel worden gebracht;
— mogen niet aan consumenten worden verkocht.
Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor gebruik in industriële installaties of voor behandeling door professionele gebruikers”;
b) mag hout dat overeenkomstig punt a) in industriële installaties of door professionele gebruikers is behandeld en dat voor het eerst in de handel wordt gebracht of in situ wordt herbehandeld, uitsluitend door professionele gebruikers en in industriële toepassingen worden gebruikt, bijvoorbeeld voor spoorwegen, bij de transmissie van elektriciteit en telecommunicatie, voor omheiningen, voor agrarische doeleinden (bv. palen ter ondersteuning van bomen) en in haveninstallaties en waterwegen;
c) is het verbod op het in de handel brengen van punt 1 niet van toepassing op hout dat vóór 31 december 2002 met de onder a) tot en met i) genoemde stoffen is behandeld, indien dit hout als tweedehands product voor hergebruik in de handel wordt gebracht.
3. Het in punt 2, onder b) en c), bedoelde behandelde hout mag echter niet worden gebruikt:
— binnen gebouwen, ongeacht de bestemming ervan;
— in speelgoed;
— op speelplaatsen;
— in parken, tuinen en andere voorzieningen voor recreatie en vrijetijdsbesteding buitenshuis, indien het gevaar bestaat dat dit hout regelmatig met de huid in aanraking komt;
— voor de vervaardiging van tuinmeubilair, zoals picknicktafels;
— voor de vervaardiging, het gebruik en de hernieuwde behandeling van:
—
```

### eu-reach-regulation-1907-2006 p-7ef7e4bc8a2a7ad4d2eb612c (cited by lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168)

```text
8. De beperkingen in de punten 5 en 7 zijn niet van toepassing op:
a) meettoestellen die op 3 oktober 2007 meer dan 50 jaar oud zijn;
b) meettoestellen die om culturele en historische redenen op openbare tentoonstellingen worden geëxposeerd. ◄
19. Arseenverbindingen
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
— scheepsrompen;
— fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
— alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
2. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is voor de behandeling van industrieel water, ongeacht het gebruik daarvan.
3. Mogen niet worden gebruikt voor de verduurzaming van hout. Evenmin mag aldus behandeld hout in de handel worden gebracht.
4. In afwijking van punt 3 geldt het volgende:
a) stoffen en mengsels voor de verduurzaming van hout mogen alleen worden gebruikt in industriële installaties die van vacuüm- of druktechnologie gebruikmaken om hout te impregneren, als het oplossingen van anorganische verbindingen van koper, chroom en arseen (CCA) van type C zijn en als zij toegelaten zijn overeenkomstig artikel 5, lid 1, van Richtlijn 98/8/EG. Aldus behandeld hout mag niet in de handel worden gebracht voordat het verduurzamingsmiddel volledig is gefixeerd;
b) hout dat overeenkomstig punt a) met CCA-oplossingen is behandeld, mag voor professionele en industriële toepassingen in de handel worden gebracht, indien de structurele integriteit van het hout vereist is voor de veiligheid van mensen of vee en het onwaarschijnlijk is dat mensen er gedurende de levensduur van dit hout mee in aanraking komen:
— voor de utiliteitsbouw;
— voor bruggen;
— als constructiehout in zoetwatergebieden en in brak water, bv. voor aanlegsteigers en bruggen;
— voor geluidsbarrières;
— voor lawineweringen;
— voor veiligheidshekken en vangrails langs snelwegen;
— als afrasteringspalen van rond naaldhout zonder bast, voor de veeteelt;
```

### eu-reach-regulation-1907-2006 p-f4cac420ae39a5a34e8d4111 (cited by lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168, lk-dbd2471f-6337-40f8-97c8-13b6a04cc11d)

```text
— voor steunmuren;
— voor telefoon- en elektriciteitspalen;
— als ondergrondse dwarsliggers;
c) de leveranciers zorgen er vóór het in de handel brengen voor dat al het in de handel gebrachte behandelde hout, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels, wordt gekenmerkt met de tekst „Uitsluitend voor professionele en industriële toepassingen. Bevat arseen.” Bovendien moet het in de handel gebrachte hout zijn voorzien van een label met de tekst „Draag handschoenen bij het omgaan met dit hout. Draag een stofmasker en oogbescherming bij het zagen of anderszins bewerken van dit hout. Afval van dit hout moet door een daartoe gemachtigde onderneming als gevaarlijk afval worden behandeld.”;
d) het in punt a) bedoelde behandelde hout mag niet worden gebruikt:
— voor de woningbouw, ongeacht het doel;
— voor toepassingen waarbij gevaar van herhaald huidcontact bestaat;
— in zee;
— voor landbouwdoeleinden, met uitzondering van gebruik als afrasteringspalen voor de veeteelt of voor utiliteitsgebouwen zoals bedoeld in punt b);
— voor toepassingen waarbij het behandelde hout in contact kan komen met tussenproducten of eindproducten die bestemd zijn voor menselijke of dierlijke consumptie.
5. Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur.
6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:
— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;
— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden.
7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht.
20. Organische tinverbindingen
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide in los gebonden aangroeiwerende verf.
2. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
```

### eu-reach-regulation-1907-2006 p-62c9fc3cd4f824bc6a22ad43 (cited by lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168, lk-dbd2471f-6337-40f8-97c8-13b6a04cc11d)

```text
a) alle vaartuigen, ongeacht hun lengte, bedoeld voor gebruik op volle zee, in kustgebieden, in estuaria, op binnenwateren of op meren;
b) fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
c) alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
3. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is voor de behandeling van industrieel water. ►M6
4. Trigesubstitueerde organische tinverbindingen:
a) Trigesubstitueerde organische tinverbindingen zoals tributyltin (TBT)-verbindingen en trifenyltin (TPT)-verbindingen mogen na 1 juli 2010 niet meer worden gebruikt in voorwerpen wanneer de concentratie in dit voorwerp of een deel daarvan groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 juli 2010 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
5. Dibutyltin (DBT)-verbindingen:
a) Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen en mengsels die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
c) Bij wijze van afwijking zijn de punten a) en b) tot 1 januari 2015 niet van toepassing op de volgende voorwerpen en mengsels bestemd voor levering aan het grote publiek:
— eencomponent- en tweecomponentenkamertemperatuurvulcanisatiekit (RTV-1- en RTV-2-kit) en kleefstoffen,
— verf en coatings die DBT-verbindingen als katalysator bevatten, wanneer toegepast op voorwerpen,
— profielen van zachte polyvinylchloride (pvc), op zich alleen of gecoëxtrudeerd met harde pvc,
— weefsels gecoat met pvc bevattende DBT-verbindingen als stabilisator, wanneer bedoeld voor toepassingen buitenshuis,
— regenwaterbuizen, afvoergoten en hulpstukken voor gebruik buiten, alsook dakbedekkings- en gevelbekledingsmateriaal.
d) Bij wijze van afwijking zijn de punten a) en b) niet van toepassing op materialen en voorwerpen die onder Verordening (EG) nr. 1935/2004 vallen.
6. Dioctyltin (DOT)-verbindingen:
a) Dioctyltin (DOT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in de volgende voorwerpen, bestemd voor levering aan of gebruik door het grote publiek, wanneer de concentratie in het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin:
— textielartikelen bestemd om in aanraking te komen met de huid,
```

### eu-reach-regulation-1907-2006 p-8b1124ad98d59d291e7a6e33 (context by lk-dbd2471f-6337-40f8-97c8-13b6a04cc11d)

```text
— handschoenen,
— schoenen of delen van schoenen bestemd om in aanraking te komen met de huid,
— muurbekledingen en vloerbedekkingen,
— kinderverzorgingsartikelen,
— hygiëneproducten voor vrouwen,
— luiers,
— tweecomponenten-kamertemperatuurvulcanisatieafvormkits (RTV-2-afvormkits).
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren. ◄
21. Di-μ-oxo-di-n-butylstannio-hydroxyboraan/dibutyltinhydrogeenboraat C8H19BO3Sn (DBB)
CAS-nr. 75113-37-0
EG-nr. 401-040-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer.
De eerste alinea is echter niet van toepassing op deze stof (DBB) en mengsels die deze stof bevatten, indien deze uitsluitend worden verwerkt tot voorwerpen waarin de stof niet meer voorkomt in een concentratie van 0,1 % of meer.
▼M61 —————
▼M5
23. Cadmium
CAS-nr. 7440-43-9
EG-nr. 231-152-8 en cadmiumverbindingen
De tussen vierkante haken vermelde codes en hoofdstukken zijn de codes en hoofdstukken van de tarief- en statistieknomenclatuur van het gemeenschappelijk douanetarief zoals vastgesteld bij Verordening (EEG) nr. 2658/87 (*1). ►M13
1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (context by lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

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

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (cited by lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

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

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (context by lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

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

### eu-clp-regulation-1272-2008 p-d0654686ded04695f919c3bc (context by lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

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

### eu-clp-regulation-1272-2008 p-f6a7cada3320226532858cb3 (cited by lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

```text
11) De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”.
```

### eu-clp-regulation-1272-2008 p-7d4bb60f106fa2493facdbb0 (context by lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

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

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604)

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

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604; excerpt; retrieve the complete passage with source.passages)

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

### eu-reach-regulation-1907-2006 p-035474a0febb7af305d3ab48 (context by lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b)

```text
h. de punten van pennen en potloden;
i. religieuze artikelen;
j. draagbare zinkkoolstofbatterijen en knoopcelbatterijen;
k. artikelen binnen de werkingssfeer van:
i) Richtlijn 94/62/EG;
ii) Verordening (EG) nr. 1935/2004;
iii) Richtlijn 2009/48/EG van het Europees Parlement en de Raad (*15);
iv) Richtlijn 2011/65/EU van het Europees Parlement en de Raad (*16).
9. De Commissie evalueert uiterlijk op 1 juli 2019 punten 7 en 8 e), f), i) en j) van deze vermelding opnieuw in het licht van nieuwe wetenschappelijke gegevens, met inbegrip van de beschikbaarheid van alternatieven en de migratie van lood van de in artikel 7 bedoelde artikelen en de voorschriften betreffende de duurzaamheid van coating, en past deze vermelding dienovereenkomstig aan, indien nodig.
10. Bij wijze van uitzondering is punt 7 niet van toepassing op artikelen die voor de eerste maal in de handel worden gebracht vóór 1 juni 2016. ◄ ►M63
11. Na 15 februari 2023 is het in watergebieden of op 100 meter of minder van watergebieden verwijderd verboden om:
a) hagel met een concentratie aan lood (uitgedrukt als metaal) gelijk aan of groter dan 1 gewichtspercent af te vuren;
b) tijdens het schieten in watergebieden of als onderdeel van het gaan schieten in watergebieden dergelijke hagel bij zich te hebben.
Voor de toepassing van de eerste alinea geldt dat:
a) onder “op 100 meter of minder van watergebieden verwijderd” wordt verstaan: op een afstand van maximaal 100 meter van een willekeurig punt aan de buitengrens van een watergebied;
b) onder “schieten in watergebied” wordt verstaan: een schietactiviteit in watergebieden of op 100 meter of minder van watergebieden verwijderd;
c) indien een persoon in watergebieden of op 100 meter of minder van watergebieden verwijderd tijdens het schieten of als onderdeel van het gaan schieten wordt aangetroffen met hagel bij zich, wordt die schietactiviteit gezien als schieten in watergebied, tenzij die persoon kan aantonen dat het om andere soort schietactiviteit gaat.
De in de eerste alinea neergelegde beperking is niet van toepassing in een lidstaat indien die lidstaat de Commissie overeenkomstig lid 12 in kennis stelt van zijn voornemen om van de bij dat lid toegestane optie gebruik te maken.
12. Indien in totaal minstens 20 % van het grondgebied van een lidstaat, exclusief de territoriale wateren, watergebieden zijn, kan die lidstaat, in plaats van de in de eerste alinea van lid 11 neergelegde beperking, vanaf 15 februari 2024 de volgende handelingen verbieden:
a) het in de handel brengen van hagel met een concentratie aan lood (uitgedrukt als metaal) gelijk aan of groter dan 1 gewichtspercent;
```

### eu-reach-regulation-1907-2006 p-6de48dc9d3b098cf20105cfc (cited by lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b)

```text
b) het afvuren van dergelijke hagel;
c) het bij zich hebben van dergelijke hagel tijdens het schieten of als onderdeel van het gaan schieten.
Een lidstaat die voornemens is gebruik te maken van de bij de eerste alinea toegestane optie, stelt de Commissie hiervan uiterlijk op 15 augustus 2021 in kennis. De lidstaat stelt de Commissie onverwijld en in elk geval uiterlijk op 15 augustus 2023 in kennis van de tekst van de door hem vastgestelde nationale maatregelen. De Commissie maakt dergelijke kennisgevingen van voornemens en teksten van nationale maatregelen die zij heeft ontvangen, onverwijld openbaar.
13. Voor de toepassing van de leden 11 en 12 wordt verstaan onder:
a) “watergebieden”: moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater waarvan de diepte bij eb niet meer is dan zes meter;
b) “hagel”: pellets die worden gebruikt of bestemd zijn om te worden gebruikt in één lading of patroon in een hagelgeweer;
c) “hagelgeweer”: een vuurwapen met gladde loop, met uitzondering van met perslucht werkende geweren en karabijnen;
d) “schietactiviteit”: het schieten met een hagelgeweer;
e) “bij zich hebben”: het bij zich dragen of op enige andere wijze vervoeren;
f) om te bepalen of een persoon die wordt aangetroffen met hagel, hagel bij zich heeft “als onderdeel van het gaan schieten”:
i) moet rekening worden gehouden met alle omstandigheden van het geval;
ii) hoeft de persoon bij wie hagel wordt aangetroffen niet noodzakelijkerwijs de persoon te zijn die schiet.
14. De lidstaten kunnen nationale bepalingen voor de bescherming van het milieu of de gezondheid van de mens die van kracht zijn op 15 februari 2021 handhaven en het gebruik van lood in hagel strenger beperken dan in lid 11 is bepaald.
De lidstaat stelt de Commissie onverwijld in kennis van de tekst van die nationale bepalingen. De Commissie maakt dergelijke teksten van nationale bepalingen die zij heeft ontvangen, onverwijld openbaar. ◄ ►M72
15. Mogen niet in de handel worden gebracht of worden gebruikt in voorwerpen die uit polymeren of copolymeren van vinylchloride (pvc) zijn vervaardigd indien de concentratie lood gelijk is aan of groter is dan 0,1 gewichtsprocent van het pvc-materiaal.
16. Punt 15 is van toepassing met ingang van 29 november 2024.
17. Bij wijze van afwijking is punt 15 tot en met 28 mei 2025 niet van toepassing op pvc-voorwerpen die teruggewonnen flexibel pvc bevatten.
18. Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:
a) profielen en platen voor buitentoepassingen in gebouwen en civieltechnische werken, met uitzondering van dekken en terrassen;
b) profielen en platen voor dekken en terrassen, mits het teruggewonnen pvc in een middenlaag wordt gebruikt en volledig bedekt is met een laag pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
```

### eu-reach-regulation-1907-2006 p-ed4bf9216d9c5365b9f37521 (context by lk-e2db8334-46c5-4e1f-b272-f366663c2454)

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

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (context by lk-e3d1db20-1294-4f85-87fb-b8797cb21f32)

```text
(NMP)
CAS-nr. 872-50-4
EG-nr. 212-828-1
1. Mag niet in de handel worden gebracht als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL's) voor blootstelling van werknemers van 14,4 mg/m3 voor blootstelling via inademing en 4,8 mg/kg/dag bij dermale blootstelling hebben opgenomen in de desbetreffende chemische veiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels.
▼M50
72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:
1. Mogen na 1 november 2020 niet in de handel worden gebracht in:
a) kledingstukken of -accessoires;
b) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en
c) schoeisel;
indien de kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel bestemd zijn voor gebruik door consumenten en de stof aanwezig is in een concentratie, gemeten in homogeen materiaal, die gelijk is aan of groter is dan de voor die stof in aanhangsel 12 gespecificeerde concentratie.
2. Bij wijze van afwijking en in verband met het in de handel brengen van formaldehyde [CAS-nr. 50-00-0] in jassen, mantels of bekleding van meubels, bedraagt de voor de toepassing van punt 1 relevante concentratie gedurende de periode tussen 1 november 2020 en 1 november 2023 300 mg/kg. Daarna is de in aanhangsel 12 vermelde concentratie van toepassing.
3. Punt 1 is niet van toepassing op:
a) kledingstukken en -accessoires of schoeisel, of delen daarvan, die volledig zijn vervaardigd uit natuurlijk leder, vachten of huiden;
b) decoratieve bevestigingsmiddelen en verbindingsmiddelen van andere materialen dan textiel;
c) tweedehands kledingstukken en -accessoires en andere textielwaren dan kledingstukken of schoeisel;
d) kamerbrede tapijten en vloerbedekkingen van textiel voor gebruik binnenshuis, vloerkleden en lopers.
4. Punt 1 is niet van toepassing op kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel die binnen het toepassingsgebied van Verordening (EU) 2016/425 van het Europees Parlement en de Raad (*) of dat van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (**) vallen.
```

### eu-reach-regulation-1907-2006 p-ca5978705e2a22911784e130 (cited by lk-e3d1db20-1294-4f85-87fb-b8797cb21f32)

```text
5. Punt 1, onder b), is niet van toepassing op wegwerptextielwaren. Onder „wegwerptextielwaren” worden textielwaren verstaan die zijn ontworpen om slechts eenmaal of voor een beperkte tijdsduur te worden gebruikt en niet zijn bestemd voor later gebruik voor dezelfde of een vergelijkbare toepassing.
6. De punten 1 en 2 zijn van toepassing onverminderd de toepassing van eventuele strengere beperkingen die in deze bijlage of in andere toepasselijke wetgeving van de Unie zijn opgenomen.
7. De Commissie herziet de vrijstelling van punt 3, onder d), en, indien zij dat passend acht, wijzigt dat punt dienovereenkomstig.
(*) Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51).
(**) Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
▼M53
73. (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol
Mono-, di- of tri-O-(alkyl)-derivaten daarvan (TDFA's)
1. Mogen niet in de handel worden gebracht voor levering aan het grote publiek na 2 januari 2021, afzonderlijk of in combinatie, in een concentratie gelijk aan of groter dan 2 ppb op basis van het gewicht van de organische oplosmiddelen bevattende mengsels, in sprayproducten.
2. Voor de toepassing van deze vermelding wordt onder „sprayproducten” verstaan: aerosolen, pompsprays en verstuivers die in de handel worden gebracht voor spraytoepassingen voor het waterdicht maken of impregneren.
3. Onverminderd de toepassing van andere EU-bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels moet op de verpakking van sprayproducten die (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of TDFA's bevatten in combinatie met organische oplosmiddelen als bedoeld in punt 1 en die in de handel worden gebracht voor professioneel gebruik duidelijk leesbaar en onuitwisbaar zijn vermeld: „Uitsluitend bestemd voor professionele gebruikers” en „Dodelijk bij inademing” met een afbeelding van het pictogram GHS06.
4. Punt 2.3 van het veiligheidsinformatieblad bevat de volgende informatie: „mengsels van (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of elk van de mono-, di- of tri-O-(alkyl)-derivaten daarvan in een concentratie gelijk aan of groter dan 2 ppb en organische oplosmiddelen in sprayproducten zijn alleen bedoeld voor professionele gebruikers en worden gemarkeerd met het opschrift „Dodelijk bij inademing”.”
5. Onder de in de punten 1, 3 en 4 bedoelde organische oplosmiddelen vallen ook organische oplosmiddelen gebruikt als aerosoldrijfgas.
▼M59
74. Diisocyanaten, O=C=N-R-N=C=O, waarbij R een alifatische of aromatische koolwaterstofeenheid van onbepaalde lengte is
1. Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
b) de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid.
2. Mogen na 24 februari 2022 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik in de handel worden gebracht, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
```

### eu-reach-regulation-1907-2006 p-5cdce40254c4a95eda91574f (cited by lk-e3d1db20-1294-4f85-87fb-b8797cb21f32)

```text
b) de leverancier ervoor zorgt dat de ontvanger van de stof(fen) of mengsel(s) wordt voorzien van informatie over de voorschriften als bedoeld in punt 1, onder b), en dat op de verpakking, duidelijk te onderscheiden van de overige informatie op het etiket, de volgende tekst wordt aangebracht: “per 24 augustus 2023 moet voor industrieel of beroepsmatig gebruik een passende opleiding zijn voltooid”.
3. Voor de toepassing van deze vermelding wordt onder “industriële en beroepsmatige gebruiker(s)” verstaan: alle werknemers en zelfstandigen die met diisocyanaten als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik werken, of toezicht houden op deze taken.
4. De in punt 1, onder b), bedoelde opleiding omvat de instructies over het onder controle houden van de blootstelling aan diisocyanaten via de huid en de luchtwegen op de werkplek, onverminderd eventuele nationale grenswaarden voor beroepsmatige blootstelling of andere passende risicobeheersmaatregelen op nationaal niveau. De opleiding wordt gegeven door een deskundige op het gebied van veiligheid en gezondheid op het werk die de benodigde competenties via een relevante beroepsopleiding heeft opgedaan. De opleiding omvat ten minste:
a) de in punt 5, onder a), genoemde opleidingsonderdelen voor alle vormen van industrieel en beroepsmatig gebruik;
b) de in punt 5, onder a) en b), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:
— omgang met open mengsels bij omgevingstemperatuur (met inbegrip van schuimtunnels);
— spuiten in een geventileerde spuitcabine;
— aanbrengen met roller;
— aanbrengen met kwast;
— aanbrengen door onderdompeling en gieten;
— mechanische nabehandeling (bv. snijden) van niet volledig uitgeharde artikelen die niet meer warm zijn;
— schoonmaken en afval;
— alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen;
c) de in punt 5, onder a), b) en c), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:
— werken met niet volledig uitgeharde artikelen (bv. pas uitgehard, nog warm);
— toepassingen in gieterijen;
— onderhoud en reparaties waarvoor toegang tot apparatuur nodig is;
— open hantering van warme of hete formuleringen (> 45 °C);
— spuiten in de open lucht, met beperkte of alleen natuurlijke ventilatie (hieronder vallen ook grote bedrijfshallen) en hoogenergetische spuitprocessen (bv. schuim, elastomeren),
— en alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen.
```

### eu-reach-regulation-1907-2006 p-b24307b2de743611584f52ee (context by lk-e3d1db20-1294-4f85-87fb-b8797cb21f32)

```text
5. Onderdelen van de opleiding:
a) een basisopleiding, met inbegrip van online-opleiding, over:
— de chemische samenstelling van diisocyanaten;
— de toxicologische risico’s (waaronder acute toxiciteit);
— blootstelling aan diisocyanaten;
— grenswaarden voor beroepsmatige blootstelling;
— hoe sensibilisatie zich kan ontwikkelen;
— geur als indicatie van gevaar;
— het verband tussen vluchtigheid en risico’s;
— de viscositeit, de temperatuur en het moleculair gewicht van diisocyanaten;
— persoonlijke hygiëne;
— de benodigde persoonlijke beschermingsmiddelen, met instructies over het correcte gebruik en de beperkingen daarvan;
— de risico’s bij contact met de huid en blootstelling via inademing;
— het verband tussen de gekozen toepassing en de risico’s;
— huid- en ademhalingsbescherming;
— ventilatie;
— schoonmaken, lekkages, onderhoud;
— verwijdering van lege verpakkingen;
— bescherming van omstanders;
— het onderscheiden van de kritieke stadia in de omgang met het materiaal;
```


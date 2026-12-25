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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8

- inputSha256: `b32a0f907e12aa193cb627fd3a1159c190b139053db41e9c44086654e16a91cb`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-81bb997819a7f96ab48ebc8f (context), eu-reach-regulation-1907-2006/p-34dc636b313514263b5e8708 (cited), eu-reach-regulation-1907-2006/p-ccac7937966882ee11c6cfd9 (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8","kind":"prohibition","title":"REACH Annex XVII entry 1: polychlorinated terphenyls (PCTs) must not be placed on the market or used as a substance, or in mixtures (including waste oils) or equipment in a concentration above 50 mg/kg (0.005% by weight)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Polychloorterfenylen (pct’s)"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Mogen niet in de handel worden gebracht of worden gebruikt:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"in mengsels, met inbegrip van afgewerkte oliën, of in apparaten, in een concentratie van meer dan 50 mg/kg (0,005 gewichtsprocent)."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Voor stoffen die in deze bijlage zijn opgenomen omdat hiervoor beperkingen waren vastgesteld in Richtlijn 76/769/EEG (de vermeldingen 1 tot en met 58) gelden de beperkingen niet voor de opslag, bewaring, behandeling, overbrenging in recipiënten of overbrenging van de ene recipiënt naar de andere van die stoffen met het oog op uitvoer, tenzij de vervaardiging van die stoffen verboden is."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009\nL 164\n7\n26.6.2009"}],"actor":{"text":"Anyone who places polychlorinated terphenyls on the market or uses them, as a substance, in mixtures or in equipment.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must not place polychlorinated terphenyls on the market or use them (1) as a substance, without any concentration threshold, or (2) in mixtures, including waste oils, or in equipment, in a concentration above 50 mg/kg.","evidenceIds":["e1","e2","e4","e3","e5"]},"conditions":[{"text":"The substance is a polychlorinated terphenyl, on its own or in a mixture (including waste oils) or equipment.","evidenceIds":["e1","e2","e4","e3"]}],"exceptions":[{"text":"The restrictions of entries 1 to 58 do not apply to storage, keeping, treatment, filling into containers or transfer from one container to another with a view to export, unless the manufacture of the substance is prohibited (Annex XVII, introduction).","evidenceIds":["e6"]},{"text":"The restriction does not apply to manufacture, placing on the market or use of a substance in scientific research and development (Art. 67(1)).","evidenceIds":["e7"]}],"quantities":[{"text":"Mixtures and equipment only: more than 50 mg/kg (0.005% by weight). The entry gives no threshold for the substance itself.","evidenceIds":["e3","e4"]}],"limitations":["UNKNOWN: whether the manufacture of PCTs is prohibited by another rule, which would remove the export exception. Entry 1 itself names only placing on the market and use. Other exemptions in the Regulation, including its general scope exclusions, were not analysed here.","Do not confuse PCT with PCB.","Actual place: Annex XVII, not the mechanical Art. 135 index label.","Read in the archived Dutch consolidated text of 22 June 2026 (source eu-reach-regulation-1907-2006). The authentic Official Journal texts of the Regulation and its amending acts are not archived and were not read; later changes are not excluded.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the first indent (PCTs as a substance, without a threshold) and the two exceptions were added with evidence. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e8","e9"],"note":"The quoted text of entry 1 and of the introduction to Annex XVII comes from Regulation (EC) No 552/2009, published on 26 June 2009. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. Art. 67, also quoted, applies from 1 June 2009."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e94010bb-082c-41d9-b2e1-4d55c4f86723

- inputSha256: `1c5bf1fe7033b8ea0548229e12b08feaa53036e7e9fd65d7730e571b04f61e39`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a4ae69ab529365ecac9676c7 (context), eu-reach-regulation-1907-2006/p-11c76841433d476c57d25e21 (cited), eu-reach-regulation-1907-2006/p-93ef8c9a4a2a462bdb1f3f68 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e94010bb-082c-41d9-b2e1-4d55c4f86723","kind":"obligation","title":"REACH Annex II section 14 — transport classification information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"Vermeld in deze rubriek van het veiligheidsinformatieblad essentiële informatie over de indeling voor het vervoer/de verzending over de weg, per spoor, over zee, via de binnenwateren of via de lucht van in rubriek 1 vermelde stoffen of mengsels. Wanneer deze informatie niet beschikbaar is of niet relevant is, moet dat worden vermeld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1"]},"action":{"text":"Include essential transport classification information for the listed substance or mixture across relevant transport modes, and disclose unavailable or irrelevant information.","evidenceIds":["e1"]},"limitations":["Consult the relevant transport agreement and its current edition. SDS section 14 does not itself establish full ADR compliance.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e2","e3"],"note":"The quoted text of REACH Annex II, section 14, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ea7b0dc8-230e-45c1-bc60-2372517faf32

- inputSha256: `7a6a9212d1ad68c80435370375bfbdcfc957e641b6416c602d91f106a866d04f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3322fd2f0a6771672b0a6645 (context), eu-reach-regulation-1907-2006/p-87a45f3b3b6510e099eb0a9e (cited), eu-reach-regulation-1907-2006/p-cb2becad2c0a1f877a0eb532 (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (cited), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (context), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (cited), eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea7b0dc8-230e-45c1-bc60-2372517faf32","kind":"obligation","title":"REACH Article 32(1)(c) and (d): the supplier informs the recipient of restrictions and risk management when no safety data sheet is required","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"die geen veiligheidsinformatieblad overeenkomstig artikel 31 hoeft in te dienen, verstrekt de afnemer de volgende informatie:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"de bijzonderheden van eventuele krachtens titel VIII opgelegde beperkingen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"andere beschikbare toepasselijke informatie over de stof die nodig is voor de vaststelling en toepassing van passende risicobeheersmaatregelen"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"inclusief de specifieke omstandigheden die uit de toepassing van bijlage XI, punt 3, voortvloeien."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"De in lid 1 bedoelde informatie wordt gratis op papier of elektronisch verstrekt uiterlijk bij de eerste levering"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"na 1 juni 2007."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"Het bepaalde in titel IV is niet van toepassing op de volgende voor de eindgebruiker bestemde ►M3 mengsels ◄ in afgewerkte vorm:"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"geneesmiddelen voor menselijk en diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004 en Richtlijn 2001/82/EG vallen en die gedefinieerd zijn in Richtlijn 2001/83/EG;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG;"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"medische hulpmiddelen die binnendringend zijn of in direct contact komen met het lichaam, voor zover er communautaire voorschriften voor de indeling en kenmerking van gevaarlijke stoffen en ►M3 mengsels ◄ voorhanden zijn die eenzelfde niveau van informatie en bescherming verzekeren als Richtlijn 1999/45/EG;"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"in levensmiddelen of veevoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5adebb275318e06f624dcbf1","quote":"Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e16","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"}],"actor":{"text":"Supplier of a substance on its own or in a mixture not required to provide a safety data sheet under Article 31.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must provide the recipient with the details of any restriction imposed under Title VIII and with other available and relevant information about the substance that is necessary to enable appropriate risk management measures to be identified and applied, including specific conditions resulting from the application of Annex XI, section 3; free of charge, on paper or electronically.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"No safety data sheet required under Article 31.","evidenceIds":["e1","e2","e3"]},{"text":"Recipient of a substance or mixture means a downstream user or distributor to whom it is supplied.","evidenceIds":["e12"]}],"exceptions":[{"text":"Article 2(6): Title IV, which contains Articles 31 to 36, does not apply to the following mixtures in the finished state intended for the final user: medicinal products for human or veterinary use; cosmetic products; medical devices that are invasive or used in direct contact with the body, in so far as Community rules on classification and labelling ensure the same level of information and protection; and food or feedingstuffs, each within the legislation named there.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"No later than the first delivery of the substance on its own or in a mixture after 1 June 2007.","evidenceIds":["e5","e6"]}],"limitations":["Article 32(1)(a) and (b) specify additional information. Article 32(3) separately requires updating and providing revised information to prior recipients supplied within the preceding twelve months; that distinct obligation is not represented by this first-delivery record.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-06-01","evidenceIds":["e13","e14","e15","e16"],"note":"Latest start among the parts this record uses: the information on restrictions under title VIII, which applies from 1 June 2009 (Art. 141(4)). Art. 32 itself, in title IV, applies from 1 June 2007; its word \"mixture\" dates from 20 January 2009 (Arts. 57(11) and 62 of Regulation (EC) No 1272/2008)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48

- inputSha256: `01fefc1cd53f674d930fd593b66c8e0d785beccfcbe1ae19e81581ce70c1c436`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-cba08d1badd0503cace5f551 (cited), eu-reach-regulation-1907-2006/p-736cec6fbf22529b53010540 (cited), eu-reach-regulation-1907-2006/p-879cce99687c45e438f1ae11 (context), eu-reach-regulation-1907-2006/p-d3577b4ca0b9a45932bc6a66 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48","kind":"obligation","title":"REACH Annex II 8.2.2.2(c): the safety data sheet specifies respiratory protection","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-736cec6fbf22529b53010540","quote":"Specificeer voor gassen, dampen, nevel of stof, afhankelijk van het gevaar en het risico van blootstelling, het soort te gebruiken beschermingsmiddel, zoals luchtzuiverende ademhalingstoestellen met vermelding van het eigenlijke zuiverende element (patroon of filterbus), doeltreffende deeltjesfilters en doeltreffende maskers, of onafhankelijke ademhalingsapparatuur."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cba08d1badd0503cace5f551","quote":"De informatie waarnaar in dit punt wordt gevraagd, moet worden verstrekt tenzij een blootstellingsscenario met die informatie bij het veiligheidsinformatieblad is gevoegd."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1"]},"action":{"text":"Must specify, for gases, vapours, mist or dust, the type of protective equipment to be used, such as air-purifying respirators with the proper purifying element (cartridge or canister), adequate particulate filters and adequate masks, or self-contained breathing apparatus.","evidenceIds":["e1"]},"conditions":[{"text":"Based on hazard and exposure risk.","evidenceIds":["e1"]}],"exceptions":[{"text":"The information need not be given in section 8.2 itself if an exposure scenario that contains this information is attached to the safety data sheet. An attached scenario that lacks the information does not meet the condition.","evidenceIds":["e2"]}],"limitations":["Annex II 8.2.2.2(c), not Article 135. This is a supplier information duty; actual worker protection depends on the workplace assessment.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e3","e4"],"note":"The quoted text of REACH Annex II, point 8.2.2.2(c), comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f25df2d9-184d-4c60-99cc-33d4239b8a81

- inputSha256: `38b19b8d2a9e898dabf76976150b25583826a64d1106967f43a3af1823cc23d7`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7bcb613fb53ea509d4aa879b (context), eu-reach-regulation-1907-2006/p-f39ceeea96378d640f295354 (cited), eu-reach-regulation-1907-2006/p-3fedf88ea9421417e85d8bb9 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f25df2d9-184d-4c60-99cc-33d4239b8a81","kind":"obligation","title":"REACH Annex II 10.6 — hazardous decomposition products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f39ceeea96378d640f295354","quote":"Vermeld bekende en redelijkerwijs te verwachten gevaarlijke ontledingsproducten die bij gebruik, opslag, lozing en verhitting worden geproduceerd. Gevaarlijke verbrandingsproducten moeten worden opgenomen in rubriek 5 van het veiligheidsinformatieblad."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1"]},"action":{"text":"State known and reasonably foreseeable hazardous decomposition products arising during use, storage, release and heating; include hazardous combustion products in section 5.","evidenceIds":["e1"]},"limitations":["Document-content requirement; does not establish a product-specific decomposition or fire hazard.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e2","e3"],"note":"The quoted text of REACH Annex II, point 10.6, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105

- inputSha256: `a6317057f0dbd6e3a3d23ba90bd37bf81f309aa98cf80a88acb845a8e30bb5a5`
- dependencyDigests: `{"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1": "434549c9155805da22ab6c74eb3510254f29deaddd81a95d00a01ed471a6752b"}`
- passages: eu-reach-regulation-1907-2006/p-f1ae219f6e8f5d7819f9ff20 (cited), eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (cited), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (context), eu-reach-regulation-1907-2006/p-fd04057003a78fa3aff8ee95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105","kind":"definition","title":"REACH Annex XVII entry 51(5)(a): \"plasticised material\" means any of the listed homogeneous materials, including all other polymers except silicone rubber and natural latex coatings","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"een van de volgende homogene materialen:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"kleefstoffen, afdichtingsmiddelen, verf en inkt;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"5. Voor de toepassing van de punten 1, 2, 3 en 4, onder a), wordt verstaan onder:\na)„weekgemaakt materiaal”:"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"Mogen niet in de handel worden gebracht na 7 juli 2020 in voorwerpen, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten"}],"actor":{"text":"Anyone applying points 1, 2, 3 and 4(a) of entry 51.","evidenceIds":["e6"]},"action":{"text":"For points 1, 2, 3 and 4(a) of entry 51, \"plasticised material\" means any of these homogeneous materials: (i) polyvinyl chloride (PVC), the polymer that the archived Dutch text writes as \"polyvinylideenfluoride (PVDC)\", polyvinyl acetate (PVA) and polyurethanes; (ii) all other polymers, including among others polymer foams and rubber materials, except silicone rubber and natural latex coatings; (iii) surface coatings, anti-slip coatings, finishes, decals and printed designs; (iv) adhesives, sealants, paints and inks.","evidenceIds":["e6","e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Silicone rubber and natural latex coatings are excluded from group (ii), \"all other polymers\". The text does not attach this exclusion to the other groups.","evidenceIds":["e3"]}],"limitations":["Entry 51 point 5(a). The 0.1% restriction and scope are governed by the linked existing proposition, not the definition alone.","Unresolved wording: the archived Dutch text reads \"polyvinylideenfluoride (PVDC)\", a name and an abbreviation that do not match. An earlier version of this record reported that Dutch recital 11 and the English point 5(a) of Regulation (EU) 2018/2005 name polyvinylidene chloride (PVDC). That could not be verified: Regulation (EU) 2018/2005 (NL and EN) is a missing source. The archived quotation is kept as it stands; do not infer the identity of this polymer from it.","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im4): the action now states the definition with its four groups, the exclusions are tied to the second group, and the defined term is quoted. Not yet independently reviewed."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Supplying covered articles to clients"],"actors":["Supplier of articles"],"limits":"Relevant to assessment of the existing entry 51 restriction; not a standalone prohibition. Product composition and all derogations must be checked."},"relationships":[{"type":"DEFINES","target":"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Defines the plasticised-material denominator and material scope in the existing entry 51 restriction."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-08","evidenceIds":["e7"],"note":"First day after 7 July 2020, when the ban of entry 51 point 3 starts. The definition also serves points 1 and 2, for which it may have applied earlier: the act that set it, Regulation (EU) 2018/2005, was published on 18 December 2018 and its start clause is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107

- inputSha256: `bf2f4a2339b88843436588480dd26bc92270eae6c45cd5637286ac3be7da24c6`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c64b487f6aa3e2dfa6dba707 (cited), eu-reach-regulation-1907-2006/p-46c46a51c2c5640cdde3e617 (cited), eu-reach-regulation-1907-2006/p-e8d415cc09a077246f72cd17 (context), eu-reach-regulation-1907-2006/p-4f617aa86353f6ff4884692a (context), eu-reach-regulation-1907-2006/p-4a30529ddeccbbec885d2272 (cited), eu-reach-regulation-1907-2006/p-f70fd7dd5ed4571056025155 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (cited), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-6fe7ddde8f96b244b6412dec (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107","kind":"prohibition","title":"REACH Annex XVII entry 62(2): articles or parts containing listed phenylmercury compounds may not be placed on the market after 10 October 2017 if the mercury concentration in the article or any part is 0.01% or more by weight","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-46c46a51c2c5640cdde3e617","quote":"Voorwerpen of onderdelen ervan die een of meer van deze stoffen bevatten, mogen niet in de handel worden gebracht na 10 oktober 2017 indien de kwikconcentratie in de voorwerpen of enig onderdeel ervan gelijk is aan of hoger is dan 0,01 gewichtsprocent."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4a30529ddeccbbec885d2272","quote":"„in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c64b487f6aa3e2dfa6dba707","quote":"62.\na) Fenylkwikacetaat\nEG-nr. 200-532-5\nCAS-nr. 62-38-4\nb) Fenylkwikpropionaat\nEG-nr. 203-094-3\nCAS-nr. 103-27-5\nc) Fenylkwik-2-ethylhexanoaat\nEG-nr. 236-326-7\nCAS-nr. 13302-00-6"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-46c46a51c2c5640cdde3e617","quote":"d) Fenylkwikoctanoaat\nEG-nr. -\nCAS-nr. 13864-38-5\ne) Fenylkwikneodecanoaat\nEG-nr. 247-783-7\nCAS-nr. 26545-49-3"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;"}],"actor":{"text":"Anyone who places such an article or part on the market. Placing on the market means supplying or making available to a third party, for payment or free of charge, and import counts as placing on the market (Article 3(12)). The supplier of an article includes its producer, importer or distributor and any other actor in the supply chain who places it on the market (Article 3(33)).","evidenceIds":["e1","e2","e3"]},"action":{"text":"May not place on the market articles, or parts of them, that contain one or more of the listed compounds if the mercury concentration in the article or in any part of it is equal to or greater than 0.01% by weight.","evidenceIds":["e1"]},"conditions":[{"text":"The article or part contains one or more of the five compounds listed in entry 62: phenylmercury acetate (EC 200-532-5, CAS 62-38-4), phenylmercury propionate (EC 203-094-3, CAS 103-27-5), phenylmercury 2-ethylhexanoate (EC 236-326-7, CAS 13302-00-6), phenylmercury octanoate (no EC number given, CAS 13864-38-5) and phenylmercury neodecanoate (EC 247-783-7, CAS 26545-49-3).","evidenceIds":["e1","e4","e5"]}],"exceptions":[{"text":"Scientific research and development: the restrictions of Annex XVII do not apply to the manufacture, placing on the market or use of a substance in scientific research and development (Article 67(1)), that is, scientific experimentation, analysis or chemical research under controlled conditions in a quantity of less than 1 tonne per year (Article 3(23)).","evidenceIds":["e6","e7"]}],"timing":[{"text":"After 10 October 2017.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.01% mercury by weight in the article or any component.","evidenceIds":["e1"]}],"limitations":["Entry 62 point 2. Separate from the restriction in point 1 on the substances and mixtures; the use of mixtures is in lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111.","The general REACH scope exclusions (Article 2) and the other sentences of Article 67 are in lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840. The archived entry 62 names no exemption for product and process orientated research and development.","Read only in the archived Dutch consolidation of 22 June 2026. Missing sources: the authentic Official Journal texts of Regulation (EC) No 1907/2006 and its amending acts.","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im4): the five compounds, the meaning of placing on the market (including import and free supply) and the research exemption of Article 67(1) were added. Not yet independently reviewed."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Supplying, making available or importing articles containing listed phenylmercury compounds"],"actors":["Supplier or importer of covered articles"],"limits":"Relevant if a contractor supplies or makes available a covered article or part to a third party, also free of charge, or imports one into the Union, also for its own work. No inference that a particular construction product contains a listed compound."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-10-11","evidenceIds":["e1"],"note":"First day after 10 October 2017: entry 62 point 2 bans the articles \"after 10 October 2017\"."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110

- inputSha256: `864fce7fdcefbf6b4486186b3510186ff73fb2a54ec96994930bdfe35314433a`
- dependencyDigests: `{"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1": "434549c9155805da22ab6c74eb3510254f29deaddd81a95d00a01ed471a6752b"}`
- passages: eu-reach-regulation-1907-2006/p-f1ae219f6e8f5d7819f9ff20 (cited), eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (cited), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (context), eu-reach-regulation-1907-2006/p-fd04057003a78fa3aff8ee95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110","kind":"definition","title":"REACH Annex XVII entry 51: prolonged skin contact definition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"Mogen niet in de handel worden gebracht na 7 juli 2020 in voorwerpen, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten"}],"actor":{"text":"Actor assessing the entry 51 prolonged skin contact criterion.","evidenceIds":["e1"]},"action":{"text":"Apply the stated continuous or intermittent contact definition when assessing the relevant derogation.","evidenceIds":["e1"]},"quantities":[{"text":"More than 10 minutes continuous contact OR intermittent contact for a period of 30 minutes per day.","evidenceIds":["e1"]}],"limitations":["Entry 51 point 5(b); the outdoor, agricultural and industrial derogation has other conditions, including mucous membrane contact.","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Supplying covered articles to clients"],"actors":["Supplier of articles"],"limits":"Relevant to assessment of the existing entry 51 restriction; not a standalone prohibition. Product composition and all derogations must be checked."},"relationships":[{"type":"DEFINES","target":"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1","evidenceIds":["e1"],"note":"Defines prolonged skin contact used in the existing entry 51 derogation."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-08","evidenceIds":["e2"],"note":"First day after 7 July 2020, when the ban of entry 51 point 3 starts. The definition serves the exception of point 4(a) to that ban."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111

- inputSha256: `f78bc19b54497920e0c756c67e48450442c608819c86cf6d16cdad50fcc510c8`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c64b487f6aa3e2dfa6dba707 (cited), eu-reach-regulation-1907-2006/p-46c46a51c2c5640cdde3e617 (cited), eu-reach-regulation-1907-2006/p-e8d415cc09a077246f72cd17 (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context), eu-reach-regulation-1907-2006/p-f70fd7dd5ed4571056025155 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (cited), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (context), eu-reach-regulation-1907-2006/p-6fe7ddde8f96b244b6412dec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111","kind":"prohibition","title":"REACH Annex XVII entry 62(1): mixtures containing listed phenylmercury compounds may not be used after 10 October 2017 if the mercury concentration in the mixture is 0.01% or more by weight","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-46c46a51c2c5640cdde3e617","quote":"Mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt als stof of in mengsels na 10 oktober 2017 indien de kwikconcentratie in de mengsels gelijk is aan of hoger is dan 0,01 gewichtsprocent."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c64b487f6aa3e2dfa6dba707","quote":"62.\na) Fenylkwikacetaat\nEG-nr. 200-532-5\nCAS-nr. 62-38-4\nb) Fenylkwikpropionaat\nEG-nr. 203-094-3\nCAS-nr. 103-27-5\nc) Fenylkwik-2-ethylhexanoaat\nEG-nr. 236-326-7\nCAS-nr. 13302-00-6"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-46c46a51c2c5640cdde3e617","quote":"d) Fenylkwikoctanoaat\nEG-nr. -\nCAS-nr. 13864-38-5\ne) Fenylkwikneodecanoaat\nEG-nr. 247-783-7\nCAS-nr. 26545-49-3"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;"}],"actor":{"text":"Anyone who uses a mixture that contains a substance listed in entry 62. The text sets no limit to professional users.","evidenceIds":["e1","e2"]},"action":{"text":"May not use the listed compounds in mixtures if the mercury concentration in the mixture is equal to or greater than 0.01% by weight. Use means any processing, formulation, consumption, storage, keeping, treatment, filling into containers, transfer between containers, mixing, production of an article or any other utilisation (Article 3(24)).","evidenceIds":["e1","e3"]},"conditions":[{"text":"The mixture contains one or more of the five compounds listed in entry 62: phenylmercury acetate (EC 200-532-5, CAS 62-38-4), phenylmercury propionate (EC 203-094-3, CAS 103-27-5), phenylmercury 2-ethylhexanoate (EC 236-326-7, CAS 13302-00-6), phenylmercury octanoate (no EC number given, CAS 13864-38-5) and phenylmercury neodecanoate (EC 247-783-7, CAS 26545-49-3).","evidenceIds":["e1","e4","e5"]},{"text":"The mercury concentration in the mixture is equal to or greater than 0.01% by weight.","evidenceIds":["e1"]}],"exceptions":[{"text":"Scientific research and development: the restrictions of Annex XVII do not apply to the manufacture, placing on the market or use of a substance in scientific research and development (Article 67(1)), that is, scientific experimentation, analysis or chemical research under controlled conditions in a quantity of less than 1 tonne per year (Article 3(23)).","evidenceIds":["e6","e7"]}],"timing":[{"text":"After 10 October 2017.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.01% mercury by weight in the mixture.","evidenceIds":["e1"]}],"limitations":["Entry 62 point 1. This proposition addresses mixture use only; manufacture, supply and substance-as-such cases are not independently evaluated. The restriction on articles (point 2) is in lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107.","The general REACH scope exclusions (Article 2) and the other sentences of Article 67 are in lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840. The archived entry 62 names no exemption for product and process orientated research and development.","Read only in the archived Dutch consolidation of 22 June 2026. Missing sources: the authentic Official Journal texts of Regulation (EC) No 1907/2006 and its amending acts.","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im4): the five compounds, the user without a limit to professionals, the definition of use and the research exemption of Article 67(1) were added. Not yet independently reviewed."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Professional use of a covered mixture"],"actors":["Professional user"],"limits":"Conditional on actual mixture composition. No claim that a particular coating, adhesive or other construction product contains a listed compound."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-10-11","evidenceIds":["e1"],"note":"First day after 10 October 2017: entry 62 point 1 bans the use \"after 10 October 2017\"."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8

- inputSha256: `a8723a85e8a2e78720fd9a24603ed7ffa9a11d3ee9e0aa5d12cd32e27061b77a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-60658d1af0f79b212f61a757 (context), eu-reach-regulation-1907-2006/p-9234c19e03f7be0cdc55de03 (cited), eu-reach-regulation-1907-2006/p-20be1faa4da3e2d8bfb0271c (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-448bf6dd0c898085cbd30fd2 (context), eu-reach-regulation-1907-2006/p-be70166efcd63029c020ae52 (cited), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8","kind":"obligation","title":"REACH Annex XII — downstream chemical safety assessment supplier information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9234c19e03f7be0cdc55de03","quote":"Bij de uitvoering van een chemischeveiligheidsbeoordeling en de opstelling van het chemischeveiligheidsrapport, dienen downstreamgebruikers rekening te houden met de informatie die zij van de leverancier van de chemische stof overeenkomstig artikelen 31 en 32 van deze verordening hebben ontvangen."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-be70166efcd63029c020ae52","quote":"VERORDENING (EU) 2018/1881 VAN DE COMMISSIE van 3 december 2018\nL 308\n1\n4.12.2018"}],"actor":{"text":"Downstream user performing a chemical safety assessment and preparing a chemical safety report.","evidenceIds":["e1"]},"action":{"text":"Take account of supplier information received under Articles 31 and 32.","evidenceIds":["e1"]},"conditions":[{"text":"Downstream chemical safety assessment and report being prepared.","evidenceIds":["e1"]}],"limitations":["Determine whether a report is required under Article 37 and whether supplier information is adequate.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e2","e3"],"note":"The quoted introduction of Annex XII comes from Regulation (EU) 2018/1881, published on 4 December 2018. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e

- inputSha256: `946eae49ae2606d2007f431e00d7ae14f5b8aaf04c05d75d5d615af3e5ef1d1c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-c104dc3a25c3c7fa91c1b676 (cited), eu-reach-regulation-1907-2006/p-3322fd2f0a6771672b0a6645 (cited), eu-reach-regulation-1907-2006/p-87a45f3b3b6510e099eb0a9e (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (cited), eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e","kind":"obligation","title":"REACH Article 31(9) — safety data sheet updates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"De leveranciers passen het onverwijld aan in de volgende gevallen:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"zodra een autorisatie is verleend of geweigerd;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"zodra een beperking is opgelegd."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3322fd2f0a6771672b0a6645","quote":"Elke aanpassing na de registratie bevat het registratienummer."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5adebb275318e06f624dcbf1","quote":"Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Supplier of a safety data sheet.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Update the safety data sheet; each update after registration includes the registration number.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"New information that may affect risk-management measures or new information about hazards becomes available; an authorisation is granted or refused; or a restriction is imposed.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Separate, linked distribution obligation in Article 31(9), second subparagraph: provide the new dated revision, marked with the revision date, free on paper or electronically to all previous recipients supplied the substance or mixture in the preceding twelve months (archived passage p-3322fd2f0a6771672b0a6645). The twelve-month period identifies recipients, not the time allowed to update the sheet. This record covers the revision obligation; a separate atomic distribution rule remains a coverage gap.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-06-01","evidenceIds":["e6","e7"],"note":"Latest start among the parts this record uses: updating after a restriction, since title VIII applies from 1 June 2009 (Art. 141(4)), and after an authorisation, since title VII applies from 1 June 2008. Art. 31(9) itself, in title IV, applies from 1 June 2007 and its quoted parts carry no later marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb01

- inputSha256: `8fb9b93434dc1b84c682ab938171e37f55dd0db983eca757c04b70b92bae1c68`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (context), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (cited), eu-reach-regulation-1907-2006/p-ac7168becfea829ecca298e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb01","kind":"prohibition","title":"REACH Annex XVII entry 83: 2,4-dinitrotoluene in articles for professional users or the general public may not be placed on the market or used after 10 May 2027","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"Mag na 10 mei 2027 niet als stof in voorwerpen voor professionele gebruikers of het grote publiek, in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent, in de handel worden gebracht of worden gebruikt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"Voor de toepassing van deze vermelding wordt onder “professionele gebruiker” elke werknemer of zelfstandige beroepsbeoefenaar verstaan die buiten industriële locaties werkzaam is."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"3. Punt 1 is niet van toepassing op:\na) explosieven, zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 2014/28/EU;\nb) voorwerpen voor militair gebruik;\nc) munitie voor gebruik, in overeenstemming met het nationale recht, door de politie of andere veiligheidsdiensten;\nd) speelgoed dat binnen het toepassingsgebied van Verordening (EU) 2025/2509 van het Europees Parlement en de Raad valt (*33);\ne) hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/745 vallen;\nf) voorwerpen die bestemd zijn om met levensmiddelen in contact te komen en binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"4. Punt 3, a), heeft geen betrekking op:\na) pyrotechnische voorwerpen, zoals gedefinieerd in artikel 3, punt 1, van Richtlijn 2013/29/EU;\nb) munitie."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"5. Punt 1 is van toepassing met ingang van 11 mei 2029 voor het in de handel brengen en het gebruik van 2,4-dinitrotolueen in de volgende toepassingen, indien zij in de handel worden gebracht voor gebruik in of worden gebruikt in motorvoertuigen zoals gedefinieerd in artikel 3, punt 16, van Verordening (EU) 2018/858 van het Europees Parlement en de Raad (*34):"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-eed0b9c2e83f3cc98f37b5e9","quote":"a) microgasgeneratoren voor gordelspanners en motorkapactuatoren;\nb) reserveonderdelen."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-eed0b9c2e83f3cc98f37b5e9","quote":"6. Punt 1 is niet van toepassing op in punt 5 bedoelde motorvoertuigen die:\na) tussen 11 mei 2027 en 11 mei 2029 in de handel worden gebracht en\nb) alleen 2,4-dinitrotolueen in de in punt 5, a) of b), vermelde toepassingen bevatten."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-eed0b9c2e83f3cc98f37b5e9","quote":"7. Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht."}],"actor":{"text":"Anyone placing on the market or using articles covered by entry 83.","evidenceIds":["e1"]},"action":{"text":"Must not place on the market or use 2,4-dinitrotoluene as a substance in articles for professional users or the general public at or above the concentration limit.","evidenceIds":["e1"]},"conditions":[{"text":"The article is for professional users or the general public. A professional user under this entry is any employee or self-employed professional working outside industrial sites.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Explosives as defined in Directive 2014/28/EU, except that pyrotechnic articles as defined in Directive 2013/29/EU and ammunition are not covered by this exception (points 3(a) and 4).","evidenceIds":["e3","e4"]},{"text":"Articles for military use (point 3(b)) and ammunition for use by the police or other security services in accordance with national law (point 3(c)).","evidenceIds":["e3"]},{"text":"Toys within the scope of Regulation (EU) 2025/2509, devices within the scope of Regulation (EU) 2017/745, and articles intended to come into contact with food within the scope of Regulation (EC) No 1935/2004 (point 3(d)–(f)).","evidenceIds":["e3"]},{"text":"Motor vehicles referred to in point 5 that are placed on the market between 11 May 2027 and 11 May 2029 and contain 2,4-dinitrotoluene only in the applications listed in point 5 (point 6; both conditions together).","evidenceIds":["e6","e7"]},{"text":"2,4-dinitrotoluene in articles placed on the Union market before 11 May 2027 (point 7).","evidenceIds":["e8"]}],"timing":[{"text":"After 10 May 2027.","evidenceIds":["e1"]},{"text":"From 11 May 2029 for micro gas generators for seat belt pretensioners and bonnet actuators, and for spare parts, placed on the market for use in, or used in, motor vehicles as defined in Regulation (EU) 2018/858 (point 5).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"At least 0.1% by weight.","evidenceIds":["e1"]}],"limitations":["Entry 83 points 1–7. A future restriction in the archived wording. The date on which the inserting Regulation (EU) 2026/859 entered into force is not evidenced in the archived text.","The exception for articles already placed on the Union market is also recorded separately in lk-f52c9128-6e8d-4c45-8847-1da915c0bb02. It requires evidence of the earlier placing on the market.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-05-11","evidenceIds":["e1","e8"],"note":"Future rule. REACH Annex XVII, entry 83, point 1 bans 2,4-dinitrotoluene in articles 'after 10 May 2027', so the ban applies from 11 May 2027; point 7 uses the same day. For the motor-vehicle uses in point 5 the ban applies only from 11 May 2029. The start clause of the regulation that inserted the entry is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb02

- inputSha256: `f1379931e505e8a21192b1d8571165764bfb661da75598965ebbdadd272a7f3f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (context), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (cited), eu-reach-regulation-1907-2006/p-ac7168becfea829ecca298e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb02","kind":"exception","title":"REACH Annex XVII entry 83: articles already placed on the Union market","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-eed0b9c2e83f3cc98f37b5e9","quote":"Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht."}],"actor":{"text":"Actor assessing an article under entry 83.","evidenceIds":["e1"]},"action":{"text":"Apply the stated derogation from point 1 for articles already placed on the Union market.","evidenceIds":["e1"]},"conditions":[{"text":"Article placed on the Union market before 11 May 2027.","evidenceIds":["e1"]}],"limitations":["Entry 83 point 7. Requires evidence of prior placing on the market; not a general exemption from other chemical or safety obligations.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-05-11","evidenceIds":["e1"],"note":"Future rule. REACH Annex XVII, entry 83, point 7 exempts articles already placed on the market before 11 May 2027. The exemption has effect only once the ban of point 1 applies, from 11 May 2027. The start clause of the regulation that inserted the entry is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb04

- inputSha256: `cad0f3d22d4779547cf4b33cee753de14c1f566d63b3bef65949b577d06b06ae`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f32a53269678cecaf5c0ecb8 (context), eu-reach-regulation-1907-2006/p-caa92ddd72c29d14b84a7047 (cited), eu-reach-regulation-1907-2006/p-55a02e2e1febcf39b65a3824 (context), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (context), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (cited), eu-reach-regulation-1907-2006/p-060a4a4a72f8f00eeb732569 (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-2399c27e59ca3d5809a82f23 (context), eu-reach-regulation-1907-2006/p-94ac4500d1d9125217be0072 (cited), eu-reach-regulation-1907-2006/p-f3207fa3663a32a40df6ee91 (context), eu-reach-regulation-1907-2006/p-1d69d2e9076448b9fdbbce4a (context), eu-reach-regulation-1907-2006/p-463268aa669e6ac0c4e4a3e6 (cited), eu-reach-regulation-1907-2006/p-53ce676ace6b1fe593d99ef8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb04","kind":"reference","title":"REACH Annex XVII, Appendix 1 (entry 28, carcinogenic substances, category 1A) lists arsenic trioxide, CAS 1327-53-3","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-caa92ddd72c29d14b84a7047","quote":"Diarseentrioxide; arseentrioxide"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-caa92ddd72c29d14b84a7047","quote":"033-003-00-0"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-caa92ddd72c29d14b84a7047","quote":"215-481-4"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-caa92ddd72c29d14b84a7047","quote":"1327-53-3"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-caa92ddd72c29d14b84a7047","quote":"Diarseentrioxide; arseentrioxide\n033-003-00-0\n215-481-4\n1327-53-3"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8cca7611dc25f0337878d39b","quote":"Aanhangsel 1\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1A"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-94ac4500d1d9125217be0072","quote":"BIJLAGE XIV\nLIJST VAN AUTORISATIEPLICHTIGE STOFFEN"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-463268aa669e6ac0c4e4a3e6","quote":"8.\nDiarseentrioxide\nEC-nr.: 215-481-4\nCAS-nr.: 1327-53-3\nKankerverwekkend\n(categorie 1A)"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 1 lists this substance under index 033-003-00-0, EC 215-481-4 and CAS 1327-53-3. Appendix 1 belongs to entry 28: carcinogenic substances, category 1A. Separately, Annex XIV (substances subject to authorisation) lists it as entry 8 (carcinogenic category 1A).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e12","e13"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","The Annex XIV authorisation regime is separate from the entry 28 restriction on supply to the general public. Its dates, exempted uses and granted authorisations were not examined here.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e14"],"note":"Date of the archived EUR-Lex consolidation of the REACH Regulation (22 June 2026), so the entry 28 listing in Annex XVII and its appendix applies in this wording from this day at the latest. The text carries marks of earlier amendments and an earlier start is likely, but the start clauses of the amending regulations are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb05

- inputSha256: `57a233bd69512ebef0560a75d4908073601d51d67b171d70ca49dce23b57e600`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3d5301e32a764a5d3e94ead3 (context), eu-reach-regulation-1907-2006/p-a78d7d52d8f27c3080a090d7 (cited), eu-reach-regulation-1907-2006/p-f1967d9ff5385049f5cbd53a (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb05","kind":"reference","title":"REACH Annex XVII substance identity: Lignite tar","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a78d7d52d8f27c3080a090d7","quote":"Teer, bruinkool"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a78d7d52d8f27c3080a090d7","quote":"648-145-00-4"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a78d7d52d8f27c3080a090d7","quote":"309-885-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a78d7d52d8f27c3080a090d7","quote":"101316-83-0"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 648-145-00-4, EC 309-885-0, CAS 101316-83-0.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e5"],"note":"Date of the archived EUR-Lex consolidation of the REACH Regulation (22 June 2026), so the entry 28 listing in Annex XVII and its appendix applies in this wording from this day at the latest. The text carries marks of earlier amendments and an earlier start is likely, but the start clauses of the amending regulations are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb06

- inputSha256: `27218bea0f0dc9833e5dcc2188c5ce14e2f97653c390248ed8d13132d0a09fb0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a78d7d52d8f27c3080a090d7 (context), eu-reach-regulation-1907-2006/p-f1967d9ff5385049f5cbd53a (cited), eu-reach-regulation-1907-2006/p-32d749ff62005a73ad427020 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb06","kind":"reference","title":"REACH Annex XVII substance identity: Heavy paraffinic unrefined or mildly refined base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"Destillaten (aardolie), zware paraffinehoudende; niet of licht geraffineerde basisolie"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"649-051-00-6"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"265-052-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1967d9ff5385049f5cbd53a","quote":"64741-51-1"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"22.06.2026"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-051-00-6, EC 265-052-0, CAS 64741-51-1.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e5"],"note":"Date of the archived EUR-Lex consolidation of the REACH Regulation (22 June 2026), so the entry 28 listing in Annex XVII and its appendix applies in this wording from this day at the latest. The text carries marks of earlier amendments and an earlier start is likely, but the start clauses of the amending regulations are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-81bb997819a7f96ab48ebc8f (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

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

### eu-reach-regulation-1907-2006 p-34dc636b313514263b5e8708 (cited by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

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

### eu-reach-regulation-1907-2006 p-ccac7937966882ee11c6cfd9 (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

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

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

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

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (cited by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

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

### eu-reach-regulation-1907-2006 p-c36173b0c84fdfb4754a2c3a (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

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

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (cited by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8, lk-e94010bb-082c-41d9-b2e1-4d55c4f86723, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32, lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48, lk-f25df2d9-184d-4c60-99cc-33d4239b8a81, lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb05, lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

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

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (cited by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8, lk-e94010bb-082c-41d9-b2e1-4d55c4f86723, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32, lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48, lk-f25df2d9-184d-4c60-99cc-33d4239b8a81, lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8, lk-f52c9128-6e8d-4c45-8847-1da915c0bb04, lk-f52c9128-6e8d-4c45-8847-1da915c0bb05, lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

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

### eu-reach-regulation-1907-2006 p-c42a915efe82f521fe2db31b (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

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

### eu-reach-regulation-1907-2006 p-a4ae69ab529365ecac9676c7 (context by lk-e94010bb-082c-41d9-b2e1-4d55c4f86723)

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

### eu-reach-regulation-1907-2006 p-11c76841433d476c57d25e21 (cited by lk-e94010bb-082c-41d9-b2e1-4d55c4f86723)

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

### eu-reach-regulation-1907-2006 p-93ef8c9a4a2a462bdb1f3f68 (context by lk-e94010bb-082c-41d9-b2e1-4d55c4f86723)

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

### eu-reach-regulation-1907-2006 p-c5f016de1d8ba74d625c246d (context by lk-e94010bb-082c-41d9-b2e1-4d55c4f86723, lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48, lk-f25df2d9-184d-4c60-99cc-33d4239b8a81, lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8)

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

### eu-reach-regulation-1907-2006 p-046756fe7e69ca2ea27adec8 (cited by lk-e94010bb-082c-41d9-b2e1-4d55c4f86723, lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48, lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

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

### eu-reach-regulation-1907-2006 p-8e3641eeb011bb1cc2600dd3 (context by lk-e94010bb-082c-41d9-b2e1-4d55c4f86723, lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48, lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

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

### eu-reach-regulation-1907-2006 p-3322fd2f0a6771672b0a6645 (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32, lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e)

```text
De nieuwe gedagtekende versie van de informatie, voorzien van de vermelding „Herziening van ... (datum)”, wordt gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
▼M3
10.
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.
▼C1
```

### eu-reach-regulation-1907-2006 p-87a45f3b3b6510e099eb0a9e (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32, lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e)

```text
Artikel 32
Verplichting om aan de verdere toeleveringsketen informatie door te geven over stoffen als zodanig of in ►M3 mengsels ◄ waarvoor geen veiligheidsinformatieblad vereist is
1.
Elke leverancier van een stof als zodanig of in een ►M3 mengsel ◄ die geen veiligheidsinformatieblad overeenkomstig artikel 31 hoeft in te dienen, verstrekt de afnemer de volgende informatie:
a)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar, voor elke stof waarvoor krachtens onderdeel b), c) of d) van dit lid informatie wordt verstrekt;
b)
een vermelding of de stof autorisatieplichtig is en de bijzonderheden van eventuele in deze toeleveringsketen krachtens titel VII verleende of geweigerde autorisaties;
c)
de bijzonderheden van eventuele krachtens titel VIII opgelegde beperkingen;
d)
andere beschikbare toepasselijke informatie over de stof die nodig is voor de vaststelling en toepassing van passende risicobeheersmaatregelen, inclusief de specifieke omstandigheden die uit de toepassing van bijlage XI, punt 3, voortvloeien.
2.
De in lid 1 bedoelde informatie wordt gratis op papier of elektronisch verstrekt uiterlijk bij de eerste levering van een stof als zodanig of in een ►M3 mengsel ◄ na 1 juni 2007.
3.
De leveranciers passen deze informatie onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
```

### eu-reach-regulation-1907-2006 p-cb2becad2c0a1f877a0eb532 (context by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
c)
zodra een beperking is opgelegd.
Voorts wordt de bijgewerkte informatie gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
```

### eu-reach-regulation-1907-2006 p-a07f77b8a62028b95d18ec41 (context by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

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

### eu-reach-regulation-1907-2006 p-a7ea385996f766e3e8ff88ef (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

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

### eu-reach-regulation-1907-2006 p-21c708815638de2519f21b00 (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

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

### eu-reach-regulation-1907-2006 p-b1dde55bfca38f7c8047a24c (context by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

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

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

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

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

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

### eu-reach-regulation-1907-2006 p-676667944185de7107e5e85a (context by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107)

```text
40.
„niet chemisch gewijzigde stof”: stof waarvan de chemische structuur ongewijzigd blijft ook al heeft hij een chemisch proces, een chemische behandeling of een fysische mineralogische transformatie ondergaan, bijvoorbeeld ter verwijdering van onzuiverheden;
41.
„metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden.
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32, lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32, lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e)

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

### eu-reach-regulation-1907-2006 p-92fedb2b5be912396f13b1cd (context by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32, lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e)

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

### eu-clp-regulation-1272-2008 p-d0654686ded04695f919c3bc (context by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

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

### eu-clp-regulation-1272-2008 p-f6a7cada3320226532858cb3 (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
11) De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”.
```

### eu-clp-regulation-1272-2008 p-7d4bb60f106fa2493facdbb0 (context by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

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

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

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

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32; excerpt; retrieve the complete passage with source.passages)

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

### eu-reach-regulation-1907-2006 p-cba08d1badd0503cace5f551 (cited by lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48)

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

### eu-reach-regulation-1907-2006 p-736cec6fbf22529b53010540 (cited by lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48)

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

### eu-reach-regulation-1907-2006 p-879cce99687c45e438f1ae11 (context by lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48)

```text
Verstrek de informatie die de werkgever nodig heeft om zijn verplichtingen in verband met de Uniewetgeving inzake milieubescherming na te komen.
Indien een chemischeveiligheidsrapport vereist is, moet voor de blootstellingsscenario’s als beschreven in de bijlage bij het veiligheidsinformatieblad een samenvatting worden verstrekt van de risicobeheersmaatregelen die de blootstelling van het milieu aan de stof naar behoren beheersen.
9. RUBRIEK 9: Fysische en chemische eigenschappen
Vermeld indien relevant in deze rubriek van het veiligheidsinformatieblad de empirische gegevens met betrekking tot de stof of het mengsel. Artikel 8, lid 2, van Verordening (EG) nr. 1272/2008 is van toepassing.
Verstrek, opdat de juiste beheersingsmaatregelen kunnen worden genomen, alle relevante informatie over de stof of het mengsel. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
Ingeval de informatie niet geldt voor het mengsel als geheel, moet duidelijk worden vermeld op welke stof in het mengsel de informatie betrekking heeft.
De gerapporteerde eigenschappen moeten duidelijk worden geïdentificeerd en gerapporteerd in de passende meeteenheden. De bepalingsmethode moet worden vermeld, met inbegrip van de meet- en referentieomstandigheden, indien dat relevant is voor de interpretatie van de getalwaarde. Tenzij anders bepaald, zijn de standaardomstandigheden van temperatuur en druk respectievelijk 20 °C en 101,3 kPa.
De in de punten 9.1 en 9.2 genoemde eigenschappen kunnen in de vorm van een lijst worden gepresenteerd. Indien dat passend wordt geacht, kan de volgorde van de eigenschappen in de punten verschillend zijn.
9.1. Informatie over fysische en chemische basiseigenschappen
Elk veiligheidsinformatieblad moet de hieronder genoemde eigenschappen vermelden. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moet dat duidelijk worden aangegeven, zo mogelijk met vermelding van de redenen daarvoor.
a)
Fysische toestand
Vermeld de fysische toestand (gas, vloeistof of vaste stof), bij voorkeur onder standaardomstandigheden van temperatuur en druk.
De definities van de termen gas, vloeistof en vaste stof in punt 1.0 van bijlage I bij Verordening (EG) nr. 1272/2008 zijn van toepassing.
b)
Kleur
Vermeld de kleur van de stof of het mengsel zoals geleverd.
Wanneer één veiligheidsinformatieblad wordt gebruikt voor varianten van een mengsel die verschillende kleuren kunnen hebben, kan de term “verschillende” worden gebruikt om de kleur te beschrijven.
c)
Geur
```

### eu-reach-regulation-1907-2006 p-d3577b4ca0b9a45932bc6a66 (context by lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48)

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

### eu-reach-regulation-1907-2006 p-7bcb613fb53ea509d4aa879b (context by lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

```text
j)
redoxpotentiaal;
k)
mogelijkheid tot radicaalvorming;
l)
fotokatalytische eigenschappen.
Vermeld andere fysische en chemische parameters indien dat relevant is voor het veilige gebruik van de stof of het mengsel.
10. RUBRIEK 10: Stabiliteit en reactiviteit
In deze rubriek van het veiligheidsinformatieblad moet de stabiliteit van de stof of het mengsel worden beschreven, alsook de mogelijkheid van gevaarlijke reacties die zich onder bepaalde gebruiksomstandigheden en ook bij het vrijkomen in het milieu kunnen voordoen; in voorkomend geval moet naar de gebruikte testmethoden worden verwezen. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven.
10.1. Reactiviteit
10.1.1. Beschrijf de reactiviteitsgevaren van de stof of het mengsel. Verstrek specifieke testgegevens voor de stof of het hele mengsel wanneer die beschikbaar zijn. De informatie kan echter ook op algemene gegevens voor de categorie of soort stof of mengsel zijn gebaseerd wanneer dergelijke gegevens het verwachte gevaar van de stof of het mengsel correct weergeven.
10.1.2. Wanneer voor mengsels geen gegevens beschikbaar zijn, moeten gegevens over de stoffen in het mengsel worden verstrekt. Bij de vaststelling van incompatibele producten moet rekening worden gehouden met de stoffen, recipiënten en verontreinigingen waaraan de stof of het mengsel tijdens het vervoer, de opslag of het gebruik kan worden blootgesteld.
10.2. Chemische stabiliteit
Vermeld of de stof of het mengsel bij normale atmosferische omstandigheden en verwachte temperatuur en druk bij opslag en hantering stabiel of onstabiel is. Beschrijf stabilisatoren die worden of misschien moeten worden gebruikt om de stof of het mengsel chemisch stabiel te houden. Vermeld de mogelijke implicatie voor de veiligheid van een verandering in fysisch voorkomen van de stof of het mengsel. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de houdbaarheid en instructies over de wijze waarop de desensibilisatie moet worden gecontroleerd, en vermeld dat het verwijderen van het ongevoeligheidsagens het product tot een ontplofbare stof maakt.
10.3. Mogelijke gevaarlijke reacties
Vermeld in voorkomend geval of de stof of het mengsel kan reageren of polymeriseren, waarbij overdruk of overtollige hitte vrijkomt of andere gevaarlijke omstandigheden worden gecreëerd. Beschrijf de omstandigheden waarin zich gevaarlijke reacties kunnen voordoen.
10.4. Te vermijden omstandigheden
Vermeld omstandigheden zoals temperatuur, druk, licht, schokken, ontladingen van statische elektriciteit, trillingen of andere vormen van fysische belasting die tot een gevaarlijke situatie kunnen leiden (“te vermijden omstandigheden”), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de maatregelen die moeten worden genomen om de onbedoelde verwijdering van het ongevoeligheidsagens te voorkomen, en vermeld de te vermijden omstandigheden indien de stof of het mengsel onvoldoende ongevoelig is gemaakt.
10.5. Chemisch op elkaar inwerkende materialen
Vermeld groepen van stoffen of mengsels of specifieke stoffen, zoals water, lucht, zuren, basen of oxiderende stoffen, waarmee de stof of het mengsel kan reageren waardoor een gevaarlijke situatie ontstaat (zoals een ontploffing, het vrijkomen van giftige of ontvlambare materialen, of het vrijkomen van zeer grote hitte), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren.
```

### eu-reach-regulation-1907-2006 p-f39ceeea96378d640f295354 (cited by lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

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

### eu-reach-regulation-1907-2006 p-3fedf88ea9421417e85d8bb9 (context by lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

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

### eu-reach-regulation-1907-2006 p-f1ae219f6e8f5d7819f9ff20 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110)

```text
Diisobutylftalaat (DIBP)
CAS-nr. 84-69-5
EG-nr. 201-553-2
1. Mogen niet worden gebruikt als stof of in mengsels, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed en kinderverzorgingsartikelen.
2. Mogen niet in de handel worden gebracht in speelgoed of kinderverzorgingsartikelen, afzonderlijk of in een combinatie van de eerste drie in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal.
Daarnaast mag DIBP ook niet in de handel worden gebracht na 7 juli 2020 in speelgoed of kinderverzorgingsartikelen, afzonderlijk of in combinatie met de eerste drie in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal.
3. Mogen niet in de handel worden gebracht na 7 juli 2020 in voorwerpen, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in het voorwerp.
4. Punt 3 is niet van toepassing op:
a) voorwerpen die uitsluitend voor industrieel of landbouwgebruik zijn bestemd, of uitsluitend voor gebruik in de openlucht, op voorwaarde dat geen weekgemaakt materiaal in contact met de menselijke slijmvliezen of in langdurig contact met de menselijke huid komt;
b) luchtvaartuigen die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die luchtvaartuigen, voor zover die voorwerpen van essentieel belang zijn voor de veiligheid en luchtwaardigheid van de luchtvaartuigen;
c) motorvoertuigen binnen het toepassingsgebied van Richtlijn 2007/46/EG die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die voertuigen, voor zover die voertuigen zonder die voorwerpen niet kunnen functioneren zoals bedoeld;
d) voorwerpen die vóór 7 juli 2020 in de handel zijn gebracht;
e) meetinstrumenten voor gebruik in het laboratorium, of onderdelen daarvan;
f) materialen en voorwerpen bestemd om met levensmiddelen in contact te komen binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 of Verordening (EU) nr. 10/2011 van de Commissie (*21);
g) medische hulpmiddelen binnen het toepassingsgebied van de Richtlijnen 90/385/EEG, 93/42/EEG of 98/79/EG, of onderdelen daarvan;
h) elektrische en elektronische apparatuur binnen het toepassingsgebied van Richtlijn 2011/65/EU;
i) de primaire verpakking van geneesmiddelen binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG of Richtlijn 2001/83/EG;
j) speelgoed en kinderverzorgingsartikelen zoals bedoeld in punt 1 of punt 2.
5. Voor de toepassing van de punten 1, 2, 3 en 4, onder a), wordt verstaan onder:
a)„weekgemaakt materiaal”:
```

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110)

```text
een van de volgende homogene materialen:
— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;
— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;
— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;
— kleefstoffen, afdichtingsmiddelen, verf en inkt;
b)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;
c)„kinderverzorgingsartikel”: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
6. Voor de toepassing van punt 4, onder b), wordt onder „luchtvaartuig” verstaan:
a) een burgerluchtvaartuig dat is geproduceerd overeenkomstig een typecertificaat afgegeven krachtens Verordening (EG) nr. 216/2008, of overeenkomstig de goedkeuring van een ontwerp die is afgegeven krachtens de nationale regelgeving van een verdragsluitende staat van de Internationale Burgerluchtvaartorganisatie (ICAO), of waarvoor een bewijs van luchtwaardigheid is afgegeven door een verdragsluitende staat van de ICAO krachtens bijlage 8 bij het op 7 december 1944 in Chicago ondertekende Verdrag inzake de internationale burgerluchtvaart, of
b) een militair luchtvaartuig.
▼M5
52. De volgende ftalaten (of andere CAS- en EG-nummers die betrekking hebben op de stof):
a) di-„isononyl”-ftalaat (DINP)
CAS-nr. 28553-12-0 en 68515-48-0
EG-nr. 249-079-5 en 271-090-9
b) di-„isodecyl”-ftalaat (DIDP)
CAS-nr. 26761-40-0 en 68515-49-1
EG-nr. 247-977-1 en 271-091-4
c) di-n-octylftalaat (DNOP)
CAS-nr. 117-84-0
```

### eu-reach-regulation-1907-2006 p-69f8d5c827be5c21503d2891 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110)

```text
EG-nr. 204-214-7
1. Mogen niet worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed- en kinderverzorgingsartikelen die door kinderen in de mond kunnen worden gestopt. ►C6
2. Dergelijk speelgoed en dergelijke kinderverzorgingsartikelen die deze ftalaten bevatten in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal, mogen niet in de handel gebracht worden. ◄ ►M30 ◄
4. Voor de toepassing van deze vermelding wordt onder „kinderverzorgingsartikel” verstaan: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
▼M9 —————
▼M5
54. 2-(2-Methoxyethoxy)ethanol (DEGME)
CAS-nr. 111-77-3
EG-nr. 203-906-6
Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek.
55. 2-(2-Butoxyethoxy)ethanol (DEGBE)
CAS-nr. 112-34-5
EG-nr. 203-961-6
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek.
2. Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek, uiterlijk op 27 december 2010 zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Niet gebruiken in verfspuitapparatuur”.
►M21
56. Methyleendifenyldiisocyanaat (MDI)
CAS-nr. 26447-40-5
```

### eu-reach-regulation-1907-2006 p-fd04057003a78fa3aff8ee95 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110)

```text
k) Chryseen, CAS-nr. 218-01-9, EG-nr. 205-923-4
l) Dibenzo[a,h]antraceen, CAS-nr. 53-70-3, EG-nr. 200-181-8
m) Fluorantheen, CAS-nr. 206-44-0, EG-nr. 205-912-4
n) Fluoreen, CAS-nr. 86-73-7, EG-nr. 201-695-5
o) Indeno[1,2,3cd]pyreen, CAS-nr. 193-39-5, EG-nr. 205-893-2
p) Naftaleen, CAS-nr. 91-20-3, EG-nr. 202-049-5
q) Fenantreen, CAS-nr. 85-01-8, EG-nr. 201-581-5
r) Pyreen, CAS-nr. 129-00-0, EG-nr. 204-927-3
Mogen niet in de handel worden gebracht, op zichzelf of als bestanddelen van andere stoffen, in kleiduiven voor schieten vanaf 22 april 2026 indien zij meer dan 50 mg/kg (0,005 % drooggewicht van de kleiduif) van de som van alle in de lijst opgenomen pak’s bevatten.
▼M52
51.
Bis(2-ethylhexyl)ftalaat (DEHP)
CAS-nr. 117-81-7
EG-nr. 204-211-0
Dibutylftalaat (DBP)
CAS-nr. 84-74-2
EG-nr. 201-557-4
Benzylbutylftalaat (bbp)
CAS-nr. 85-68-7
EG-nr. 201-622-7
```

### eu-reach-regulation-1907-2006 p-c64b487f6aa3e2dfa6dba707 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
60. Acrylamide
CAS-nr. 79-06-1
Mag na 5 november 2012 niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 0,1 gewichtsprocent of meer voor voegwerk.
▼M16
61. Dimethylfumaraat (DMF)
CAS-nr. 624-49-7
EG-nr. 210-849-0
Mag niet in voorwerpen of delen ervan worden gebruikt in concentraties van meer dan 0,1 mg/kg.
Voorwerpen of delen ervan die DMF bevatten in concentraties van meer dan 0,1 mg/kg, mogen niet in de handel worden gebracht.
▼M20
62.
a) Fenylkwikacetaat
EG-nr. 200-532-5
CAS-nr. 62-38-4
b) Fenylkwikpropionaat
EG-nr. 203-094-3
CAS-nr. 103-27-5
c) Fenylkwik-2-ethylhexanoaat
EG-nr. 236-326-7
CAS-nr. 13302-00-6
```

### eu-reach-regulation-1907-2006 p-46c46a51c2c5640cdde3e617 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
d) Fenylkwikoctanoaat
EG-nr. -
CAS-nr. 13864-38-5
e) Fenylkwikneodecanoaat
EG-nr. 247-783-7
CAS-nr. 26545-49-3
1. Mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt als stof of in mengsels na 10 oktober 2017 indien de kwikconcentratie in de mengsels gelijk is aan of hoger is dan 0,01 gewichtsprocent.
2. Voorwerpen of onderdelen ervan die een of meer van deze stoffen bevatten, mogen niet in de handel worden gebracht na 10 oktober 2017 indien de kwikconcentratie in de voorwerpen of enig onderdeel ervan gelijk is aan of hoger is dan 0,01 gewichtsprocent.
▼M18
63. Lood
CAS-nr. 7439-92-1
EG-nr. 231-100-4
en de verbindingen daarvan
1. Mogen niet in de handel gebracht of gebruikt worden in enig afzonderlijk deel van juwelen als de loodconcentratie (uitgedrukt als metaal) in dat deel gelijk aan of groter dan 0,05 gewichtsprocent is.
2. Voor de toepassing van punt 1:
i) wordt onder „juwelen” verstaan juwelen, namaakjuwelen en haaraccessoires, met inbegrip van:
a) armbanden, kettingen en ringen,
b) piercingsieraden,
c) polshorloges en polssieraden,
d) broches en manchetknopen;
```

### eu-reach-regulation-1907-2006 p-e8d415cc09a077246f72cd17 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
ii) omvat „enig afzonderlijk deel” zowel de materialen waarvan de juwelen zijn vervaardigd als de afzonderlijke bestanddelen van de juwelen.
3. Punt 1 is ook van toepassing op afzonderlijke delen wanneer zij in de handel gebracht of gebruikt worden voor het maken van juwelen.
4. Punt 1 is niet van toepassing op:
a) kristalglas zoals omschreven in bijlage I (categorieën 1, 2, 3 en 4) bij Richtlijn 69/493/EEG van de Raad (*14);
b) inwendige onderdelen van horloges, waar de consument niet bij kan komen;
c) natuurlijke edelstenen en halfedelstenen (GN-code 7103 volgens Verordening (EEG) nr. 2658/87), tenzij zij zijn behandeld met lood, loodverbindingen of mengsels die deze stoffen bevatten;
d) email, gedefinieerd als verglaasbare mengsels die voortkomen uit het smelten, verglazen of sinteren van mineralen die bij een temperatuur van minimaal 500 °C worden gesmolten.
5. Punt 1 is niet van toepassing op juwelen die vóór 9 oktober 2013 voor het eerst in de handel gebracht zijn of die vóór 10 december 1961 vervaardigd zijn. ►M31
6. Uiterlijk op 9 oktober 2017 evalueert de Commissie de punten 1 tot en met 5 van deze vermelding in het licht van nieuwe wetenschappelijke informatie, waaronder de beschikbaarheid van alternatieven en de migratie van lood uit de in punt 1 bedoelde voorwerpen, en wijzigt zij deze vermelding indien en voor zover nodig. ◄ ►M31
7. Mogen niet in de handel worden gebracht of worden gebruikt in artikelen die voor het grote publiek bestemd zijn, indien de loodconcentratie (uitgedrukt als metaal) in die voorwerpen of toegankelijke delen ervan gelijk is aan of hoger is dan 0,05 gewichtspercent, en kinderen deze artikelen of delen daarvan bij normale of redelijkerwijs te verwachten omstandigheden van gebruik in de mond kunnen nemen.
Deze limiet is niet van toepassing indien kan worden aangetoond dat de afgifte van lood uit dergelijke voorwerpen of toegankelijke delen daarvan, al dan niet gecoat, niet groter is dan 0,05 μg/cm2 per uur (wat overeenkomt met 0,05 μg/g/h), en voor gecoate voorwerpen, dat de coating afdoende is om ervoor te zorgen dat deze afgifte per tijdseenheid niet wordt overschreden gedurende een periode van ten minste twee jaar van normaal of redelijkerwijze te voorzien gebruik van het voorwerp.
Voor de toepassing van dit punt is de Commissie van oordeel dat een voorwerp of een toegankelijk deel van een voorwerp door kinderen in de mond kan worden gestopt als het kleiner is dan 5 cm in één dimensie of een afneembaar of uitstekend deel van die omvang heeft.
8. Punt 7 is bij wijze van uitzondering niet van toepassing op:
a. sieraden die onder punt 1 vallen;
b. kristalglas zoals omschreven in bijlage I (categorieën 1, 2, 3 en 4) bij Richtlijn 69/493/EEG;
c. natuurlijke edelstenen en halfedelstenen (GN-code 7103 volgens Verordening (EEG) nr. 2658/87), tenzij die zijn behandeld met lood, loodverbindingen of mengsels die deze stoffen bevatten;
d. email, gedefinieerd als verglaasbare mengsels die voortkomen uit het smelten, verglazen of sinteren van mineralen die bij een temperatuur van minimaal 500 °C worden gesmolten;
e. sleutels en sloten, met inbegrip van hangsloten;
f. muziekinstrumenten;
g. artikelen en delen van artikelen bestaande uit messing legeringen, als de loodconcentratie (uitgedrukt als metaal) in de legering niet meer bedraagt dan 0,5 % van het totale gewicht;
```

### eu-reach-regulation-1907-2006 p-4f617aa86353f6ff4884692a (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107)

```text
Artikel 3
Definities
In deze verordening wordt verstaan onder:
1.
„stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder dat de stabiliteit van de stof wordt aangetast of de samenstelling ervan wordt gewijzigd;
2.
„ ►M3 mengsel ◄ ”: een mengsel of oplossing bestaande uit twee of meer stoffen;
3.
„voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door de chemische samenstelling;
4.
„producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
5.
„polymeer”: een stof die bestaat uit moleculen die worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a)
een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b)
minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
6.
„monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-reach-regulation-1907-2006 p-4a30529ddeccbbec885d2272 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107)

```text
7.
„registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient;
8.
„vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
9.
„fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
10.
„invoer”: het binnen het douanegebied van de Gemeenschap brengen;
11.
„importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
12.
„in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
13.
„downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, niet zijnde een fabrikant of importeur, die een stof, hetzij als zodanig, hetzij in een ►M3 mengsel ◄ , gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die krachtens artikel 2, lid 7, onder c), zijn vrijgesteld, worden als downstreamgebruikers beschouwd;
14.
„distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een ►M3 mengsel ◄ , uitsluitend bewaart en in de handel brengt ten behoeve van derden;
15.
„tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd):
a)
„niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
```

### eu-reach-regulation-1907-2006 p-f70fd7dd5ed4571056025155 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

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

### eu-reach-regulation-1907-2006 p-6fe7ddde8f96b244b6412dec (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
ii) „industriële installatie”: een installatie die gebruikt wordt voor het afbijten van verf.
2. In afwijking van punt 1 mogen de lidstaten het gebruik van dichloormethaanhoudende verfafbijtmiddelen door beroepsmatige gebruikers met een specifieke opleiding voor bepaalde activiteiten op hun grondgebied toestaan en het op de markt brengen van die verfafbijtmiddelen voor levering aan die beroepsmatige gebruikers toestaan.
De lidstaten die van deze afwijking gebruikmaken, stellen de nodige voorschriften vast voor de bescherming van de gezondheid en veiligheid van de beroepsmatige gebruikers van dichloormethaanhoudende verfafbijtmiddelen en stellen de Commissie daarvan in kennis.
Een van deze voorschriften is de vereiste dat de beroepsmatige gebruiker over een door de lidstaat waarin hij werkzaam is erkend certificaat beschikt, dan wel ander desbetreffend bewijsmateriaal kan overleggen, of anderszins door die lidstaat erkend is, waaruit blijkt dat hij de juiste opleiding heeft genoten en over de vakbekwaamheid beschikt om dichloormethaanhoudende verfafbijtmiddelen veilig te gebruiken.
De Commissie stelt een lijst op van de lidstaten die van de afwijking van dit punt gebruik hebben gemaakt, en maakt deze via internet bekend.
3. Een beroepsmatige gebruiker die van de in punt 2 bedoelde afwijking gebruik maakt, mag alleen werkzaam zijn in lidstaten die van die afwijking gebruik hebben gemaakt. De in punt 2 bedoelde opleiding omvat ten minste:
a) bewustmaking, beoordeling en beheer van de gezondheidsrisico’s, met inbegrip van informatie over bestaande vervangingsmiddelen of procedés die bij de desbetreffende gebruiksomstandigheden minder gevaarlijk voor de veiligheid en gezondheid van de werknemers zijn;
b) gebruik van deugdelijke ventilatie;
c) gebruik van deugdelijke persoonlijke beschermingsmiddelen die aan Richtlijn 89/686/EEG voldoen.
Werkgevers en zelfstandigen gebruiken bij voorkeur in plaats van dichloormethaan een chemische stof of procedé die/dat bij de desbetreffende gebruiksomstandigheden geen of een lager risico voor de veiligheid en gezondheid van de werknemer oplevert.
De beroepsmatige gebruiker past alle relevante veiligheidsmaatregelen toe, met inbegrip van het gebruik van persoonlijke beschermingsmiddelen.
4. Onverminderd andere communautaire wetgeving inzake de bescherming van werknemers mogen dichloormethaanhoudende verfafbijtmiddelen in een concentratie van 0,1 gewichtsprocent of meer slechts in industriële installaties worden gebruikt als ten minste aan de volgende voorwaarden wordt voldaan:
a) doeltreffende ventilatie in alle werkruimten, met name bij de natte behandeling en het drogen van de behandelde voorwerpen: plaatselijke afvoerventilatie bij afbijtbaden, aangevuld met geforceerde ventilatie in die ruimten teneinde de blootstelling tot een minimum te beperken en voor zover technisch mogelijk de desbetreffende grenswaarden voor beroepsmatige blootstelling na te leven;
b) getroffen maatregelen om verdamping uit afbijtbaden tot een minimum te beperken, waaronder: deksels waarmee de afbijtbaden afgedekt zijn, behalve tijdens het inbrengen en uithalen van de voorwerpen; passende voorzorgen voor het inbrengen en uithalen; en spoelbaden met water of pekel om overmaat oplosmiddel na het uithalen te verwijderen;
c) getroffen maatregelen om veilig met dichloormethaan om te gaan, waaronder: pompen en leidingen om het verfafbijtmiddel in de baden te brengen en te verwijderen; en passende voorzorgen om op een veilige manier de baden schoon te maken en het bezinksel te verwijderen;
d) persoonlijke beschermingsmiddelen die voldoen aan Richtlijn 89/686/EEG, waaronder: deugdelijke beschermingshandschoenen, veiligheidsbrillen en beschermende kleding; en deugdelijke ademhalingsbeschermingsapparatuur indien de grenswaarden voor beroepsmatige blootstelling niet op andere wijze kunnen worden nageleefd;
e) goede informatie, instructie en training voor het gebruik van deze apparatuur voor de gebruikers.
5. Onverminderd andere communautaire bepalingen betreffende de indeling, de etikettering en de verpakking van stoffen en mengsels moet op de verpakking van verfafbijtmiddelen die dichloormethaan in een concentratie van 0,1 gewichtsprocent of meer bevatten, uiterlijk 6 december 2011 zichtbaar, duidelijk leesbaar en onuitwisbaar de volgende vermelding worden aangebracht:
„Uitsluitend bestemd voor industrieel gebruik en voor beroepsmatige gebruikers die erkend zijn in bepaalde lidstaten van de Europese Unie — Vergewis u ervan of gebruik toegestaan is.”
▼M12
```

### eu-reach-regulation-1907-2006 p-60658d1af0f79b212f61a757 (context by lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8)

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

### eu-reach-regulation-1907-2006 p-9234c19e03f7be0cdc55de03 (cited by lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8)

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

### eu-reach-regulation-1907-2006 p-20be1faa4da3e2d8bfb0271c (context by lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8)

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

### eu-reach-regulation-1907-2006 p-448bf6dd0c898085cbd30fd2 (context by lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8)

```text
M46
VERORDENING (EU) 2018/35 VAN DE COMMISSIE van 10 januari 2018
L 6
45
11.1.2018
►M47
VERORDENING (EU) 2018/588 VAN DE COMMISSIE van 18 april 2018
L 99
3
19.4.2018
M48
VERORDENING (EU) 2018/589 VAN DE COMMISSIE van 18 april 2018
L 99
7
19.4.2018
►M49
VERORDENING (EU) 2018/675 VAN DE COMMISSIE van 2 mei 2018
L 114
4
4.5.2018
```

### eu-reach-regulation-1907-2006 p-be70166efcd63029c020ae52 (cited by lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8)

```text
►M50
VERORDENING (EU) 2018/1513 VAN DE COMMISSIE van 10 oktober 2018
L 256
1
12.10.2018
►M51
VERORDENING (EU) 2018/1881 VAN DE COMMISSIE van 3 december 2018
L 308
1
4.12.2018
►M52
VERORDENING (EU) 2018/2005 VAN DE COMMISSIE van 17 december 2018
L 322
14
18.12.2018
►M53
VERORDENING (EU) 2019/957 VAN DE COMMISSIE van 11 juni 2019
L 154
37
12.6.2019
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e)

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

### eu-reach-regulation-1907-2006 p-c104dc3a25c3c7fa91c1b676 (cited by lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e)

```text
15.
wettelijk verplichte informatie;
16.
overige informatie.
7.
Alle actoren in de toeleveringsketen die overeenkomstig artikel 14 of 37 een chemischveiligheidsrapport moeten opstellen, nemen de relevante blootstellingsscenario's (met inbegrip van de gebruiks- en de blootstellingscategorieën, naargelang het geval) op in een bijlage bij het veiligheidsinformatieblad met de geïdentificeerde vormen van gebruik, waarin de specifieke omstandigheden zijn opgenomen die uit de toepassing van bijlage XI, punt 3, voortvloeien.
Elke downstreamgebruiker neemt de relevante blootstellingsscenario's op en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor geïdentificeerde vormen van gebruik.
Elke distributeur verstrekt relevante blootstellingsscenario's en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor vormen van gebruik waarvoor hij overeenkomstig artikel 37, lid 2, informatie heeft verstrekt.
▼M3
8.
Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd.;
▼C1
9.
De leveranciers passen het onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
c)
zodra een beperking is opgelegd.
```

### eu-reach-regulation-1907-2006 p-7009ca38141cea48bad5356b (context by lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e)

```text
Artikel 14 van Richtlijn 1999/45/EG wordt geschrapt.
```

### eu-reach-regulation-1907-2006 p-b196152b124e0262551535e7 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb01)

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

### eu-reach-regulation-1907-2006 p-9230ea8aaa0ab57b0dd1e4da (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb01, lk-f52c9128-6e8d-4c45-8847-1da915c0bb02)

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

### eu-reach-regulation-1907-2006 p-eed0b9c2e83f3cc98f37b5e9 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb01, lk-f52c9128-6e8d-4c45-8847-1da915c0bb02)

```text
a) microgasgeneratoren voor gordelspanners en motorkapactuatoren;
b) reserveonderdelen.
6. Punt 1 is niet van toepassing op in punt 5 bedoelde motorvoertuigen die:
a) tussen 11 mei 2027 en 11 mei 2029 in de handel worden gebracht en
b) alleen 2,4-dinitrotolueen in de in punt 5, a) of b), vermelde toepassingen bevatten.
7. Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht.
(*1)
PB L 256 van 7.9.1987, blz. 42.
(*2)
PB L 147 van 9.6.1975, blz. 40.
(*3)
PB L 37 van 13.2.2003, blz. 19.
(*4)
PB L 263 van 9.10.2007, blz. 1.
(*5)
PB L 171 van 9.7.2003, blz. 1.
(*6)
PB L 124 van 9.5.2002, blz. 1.
(*7)
PB L 24 van 29.1.2008, blz. 8.
```

### eu-reach-regulation-1907-2006 p-ac7168becfea829ecca298e4 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb01, lk-f52c9128-6e8d-4c45-8847-1da915c0bb02)

```text
(*8)
PB L 104 van 8.4.2004, blz. 1.
(*9)
PB L 399 van 30.12.1989, blz. 18.
(*10)
PB L 304 van 21.11.2003, blz. 1.
(*11)
PB L 121 van 15.5.1993, blz. 20.
(*12)
PB L 270 van 21.10.2003, blz. 1.
(*13)
PB L 365 van 31.12.1994, blz. 10.
►M18 (*14)
PB L 326 van 29.12.1969, blz. 36.
◄
►M31 (*15)
Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1).
(*16)
Richtlijn 2011/65/EU van het Europees Parlement en de Raad van 8 juni 2011 betreffende beperking van het gebruik van bepaalde gevaarlijke stoffen in elektrische en elektronische apparatuur (PB L 174 van 1.7.2011, blz. 88).
◄
```

### eu-reach-regulation-1907-2006 p-f32a53269678cecaf5c0ecb8 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
Kobaltdimolybdeennikkeloctaoxide; [5]
268-169-5 [5]
68016-03-5 [5]
Nikkelzirkoniumtrioxide; [6]
274-755-1 [6]
70692-93-2 [6]
Molybdeennikkeltetraoxide; [7]
238-034-5 [7]
14177-55-0 [7]
Nikkelwolfraamtetraoxide; [8]
238-032-4 [8]
14177-51-6 [8]
Olivijn, groene nikkel- [9]
271-112-7 [9]
68515-84-4 [9]
Lithiumnikkeldioxide; [10]
- [10]
12031-65-1 [10]
Molybdeennikkeloxide; [11]
- [11]
```

### eu-reach-regulation-1907-2006 p-caa92ddd72c29d14b84a7047 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
12673-58-4 [11]
Kobaltlithiumnikkeloxide
028-058-00-2
442-750-5
—
▼C1
Diarseentrioxide; arseentrioxide
033-003-00-0
215-481-4
1327-53-3
Diarseenpentaoxide
033-004-00-6
215-116-9
1303-28-2
▼M73
Arseenzuur en zouten daarvan, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
033-005-00-1
—
—
A
```

### eu-reach-regulation-1907-2006 p-55a02e2e1febcf39b65a3824 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
▼C1
Loodhydrogeenarsenaat
082-011-00-0
232-064-2
7784-40-9
Butaan met ≥ 0,1 % butadieen (203-450-8) [1]
601-004-01-8
203-448-7 [1]
106-97-8 [1]
C ►M5 — ◄
Isobutaan met ≥ 0,1 % butadieen (203-450-8) [2]
200-857-2 [2]
75-28-5 [2]
1,3-butadieen; buta-1,3-dieen
601-013-00-X
203-450-8
106-99-0
D
Benzeen
601-020-00-8
```

### eu-reach-regulation-1907-2006 p-68ce7d4b9541d89bf537a728 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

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

### eu-reach-regulation-1907-2006 p-8cca7611dc25f0337878d39b (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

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

### eu-reach-regulation-1907-2006 p-060a4a4a72f8f00eeb732569 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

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

### eu-reach-regulation-1907-2006 p-bed4ea6bff2eabf9d0d47c4e (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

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

### eu-reach-regulation-1907-2006 p-2f0deba64ba7d009ad29073c (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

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

### eu-reach-regulation-1907-2006 p-fcb72f4013916f2e350f5bdb (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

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

### eu-reach-regulation-1907-2006 p-106710999fcf41d45aa88ed5 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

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

### eu-reach-regulation-1907-2006 p-2399c27e59ca3d5809a82f23 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
b)
andere informatie over het bioaccumulatiepotentieel, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond, zoals:
—
resultaten van een bioaccumulatieonderzoek aan terrestrische soorten;
—
gegevens uit wetenschappelijke analyses van menselijke lichaamsvochten of weefsels, zoals bloed, melk of vet;
—
detectie van een verhoogd niveau in biota, met name in bedreigde diersoorten of in kwetsbare populaties, vergeleken met het niveau in het omringende milieu;
—
resultaten van een onderzoek naar de chronische toxiciteit bij dieren;
—
beoordeling van het toxicokinetisch gedrag van de stof;
c)
informatie over het vermogen van de stof tot biomagnificatie in de voedselketen, voor zover mogelijk uitgedrukt door biomagnificatiefactoren of trofische magnificatiefactoren.
3.2.3. Beoordeling van T-eigenschappen:
a)
resultaten van onderzoek naar toxiciteit op lange termijn bij ongewervelde dieren overeenkomstig punt 9.1.5 van bijlage IX;
b)
resultaten van onderzoek naar toxiciteit op lange termijn bij vissen overeenkomstig punt 9.1.6 van bijlage IX;
c)
```

### eu-reach-regulation-1907-2006 p-94ac4500d1d9125217be0072 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
resultaten van groeiremmingsonderzoek bij waterplanten overeenkomstig punt 9.1.2 van bijlage VII;
d)
de stof voldoet aan de criteria om te worden ingedeeld als „kankerverwekkend” van categorie 1A of 1B (toegekende waarschuwingszinnen: H350 of H350i), „mutageen voor kiemcellen” van categorie 1A of 1B (toegekende waarschuwingszin: H340), „giftig voor de voortplanting” van categorie 1A, 1B en/of 2 (toegekende waarschuwingszinnen: H360, H360F, H360D, H360FD, H360Fd, H360fD, H361, H361f, H361d of H361fd) of „toxisch voor specifieke doelorganen na herhaalde dosis” van categorie 1 of 2 (toegekende waarschuwingszinnen: H372 of H373) overeenkomstig Verordening (EG) nr. 1272/2008;
e)
resultaten van onderzoek naar toxiciteit op lange termijn of giftigheid voor de voortplanting bij vogels overeenkomstig punt 9.6.1 van bijlage X;
f)
andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond.
▼C1
BIJLAGE XIV
LIJST VAN AUTORISATIEPLICHTIGE STOFFEN
▼C4
Vermelding nr.
Stof
Intrinsieke eigenschap(pen) bedoeld in artikel 57
Overgangsregelingen
Vrijgestelde (categorieën van) vormen van gebruik
Herbeoordelingsperioden
Uiterste aanvraagdatum (1)
Verbodsdatum (2)
1.
```

### eu-reach-regulation-1907-2006 p-f3207fa3663a32a40df6ee91 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
5-tert-butyl-2,4,6-trinitro-m-xyleen
(Muskusxyleen)
EG-nr.: 201-329-4
CAS-nr.: 81-15-2
zPzB
21 februari 2013
21 augustus 2014
—
—
2.
4,4’-diaminodifenylmethaan
(MDA)
EG-nr.: 202-974-4
CAS-nr.: 101-77-9
Kankerverwekkend
(categorie 1B)
21 februari 2013
21 augustus 2014
—
—
```

### eu-reach-regulation-1907-2006 p-1d69d2e9076448b9fdbbce4a (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
14 juni 2023 voor vormen van gebruik in:
— de primaire verpakking van geneesmiddelen die onder Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG en/of Richtlijn 2001/83/EG vallen;
— mengsels met een DBP-gehalte van 0,1 gewichtsprocent of meer en minder dan 0,3 gewichtsprocent.
a) 21 februari 2015**
b) In afwijking van het bepaalde in punt a):
14 december 2024 voor vormen van gebruik in:
— de primaire verpakking van geneesmiddelen die onder Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG en/of Richtlijn 2001/83/EG vallen;
— mengsels met een DBP-gehalte van 0,1 gewichtsprocent of meer en minder dan 0,3 gewichtsprocent.
—
—
7.
Diisobutylftalaat
(DIBP)
EG-nr.: 201-553-2
CAS-nr.: 84-69-5
Giftig voor de voortplanting
(categorie 1B)
Hormoonontregelende eigenschappen (artikel 57, punt f) — gezondheid van de mens)
a) 21 augustus 2013*
b) In afwijking van het bepaalde in punt a):
```

### eu-reach-regulation-1907-2006 p-463268aa669e6ac0c4e4a3e6 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
14 juni 2023 voor vormen van gebruik in mengsels met een DIBP-gehalte van 0,1 gewichtsprocent of meer en minder dan 0,3 gewichtsprocent.
a) 21 februari 2015**
b) In afwijking van het bepaalde in punt a):
14 december 2024 voor vormen van gebruik in mengsels met een DIBP-gehalte van 0,1 gewichtsprocent of meer en minder dan 0,3 gewichtsprocent.
—
—
▼M15
8.
Diarseentrioxide
EC-nr.: 215-481-4
CAS-nr.: 1327-53-3
Kankerverwekkend
(categorie 1A)
21 november 2013
21 mei 2015
—
—
9.
Diarseenpentaoxide
EC-nr.: 215-116-9
```

### eu-reach-regulation-1907-2006 p-53ce676ace6b1fe593d99ef8 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb04)

```text
CAS-nr.: 1303-28-2
Kankerverwekkend
(categorie 1A)
21 november 2013
21 mei 2015
—
—
10.
Loodchromaat
EC-nr.: 231-846-0
CAS-nr.: 7758-97-6
Kankerverwekkend
(categorie 1B)
Giftig voor de voortplanting
(categorie 1A)
21 november 2013 ►M43 (*1) ◄
21 mei 2015 ►M43 (*2) ◄
—
—
11.
```

### eu-reach-regulation-1907-2006 p-3d5301e32a764a5d3e94ead3 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb05)

```text
Bifenyl-4-ylamine; xenylamine; 4-aminobifenyl
612-072-00-6
202-177-1
92-67-1
Zouten van bifenyl-4-ylamine; zouten van xenylamine; zouten van 4-aminobifenyl
612-073-00-1
▼M26
Pek, koolteer, hoge temperatuur;
(Het residu dat wordt verkregen bij de destillatie van bij hoge temperatuur verkregen koolteer. Een zwarte vaste stof met een verwekingstraject van bij benadering 30 °C tot 180 °C. Bestaat voornamelijk uit een complex mengsel van aromatische koolwaterstoffen met drie of meer gecondenseerde ringen.)
648-055-00-5
266-028-2
65996-93-2
▼C1
Teer, steenkool; koolteer
(Het bijproduct van de destructieve destillatie van steenkool. Nagenoeg zwarte halfvaste stof. Een complexe verzameling van aromatische koolwaterstoffen, fenolische verbindingen, stikstofbasen en thiofeen.)
648-081-00-7
232-361-7
8007-45-2
Teer, kool, hoge temperatuur; koolteer
(Het condensatieproduct dat wordt verkregen door afkoeling tot ongeveer de omgevingstemperatuur van het gas dat vrijkomt bij de destructieve destillatie van kool bij hoge temperatuur (hoger dan 700 °C). Een zwarte viskeuze vloeistof met een dichtheid groter dan water. Voornamelijk samengesteld uit een complex mengsel van aromatische koolwaterstoffen met gecondenseerde ringen. Kan ondergeschikte hoeveelheden fenolhoudende verbindingen en aromatische stikstofbasen bevatten.)
```

### eu-reach-regulation-1907-2006 p-a78d7d52d8f27c3080a090d7 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb05, lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

```text
648-082-00-2
266-024-0
65996-89-6
Teer, kool, lage temperatuur; petroleum
(Het condensatieproduct dat wordt verkregen door afkoeling tot ongeveer de omgevingstemperatuur van het gas dat vrijkomt bij de destructieve destillatie van kool bij lage temperatuur (lager dan 700 °C). Een zwarte viskeuze vloeistof met een grotere dichtheid dan water. Voornamelijk samengesteld uit aromatische koolwaterstoffen met gecondenseerde ringen, fenolhoudende verbindingen en aromatische stikstofbasen en hun alkylderivaten.)
648-083-00-8
266-025-6
65996-90-9
Teer, bruinkool
(Een olie die is gedestilleerd uit bruinkoolteer. Voornamelijk samengesteld uit alifatische, naftenische en één- tot drierings aromatische koolwaterstoffen, de alkylderivaten daarvan, heteroaromaten en één- en tweeringsfenolen, met een kooktraject van ongeveer 150 °C tot 360 °C.)
648-145-00-4
309-885-0
101316-83-0
Teer, bruinkool, lage temperatuur
(Een teer die wordt verkregen uit de carbonisatie bij lage temperatuur en vergassing bij lage temperatuur van bruinkool. Voornamelijk samengesteld uit alifatische, naftenische en cyclische aromatische koolwaterstoffen, heteroaromatische koolwaterstoffen en cyclische fenolen.)
648-146-00-X
309-886-6
101316-84-1
Destillaten (aardolie), lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van minder dan 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen die normaal aanwezig zijn in dit destillatietraject van ruwe olie.)
```

### eu-reach-regulation-1907-2006 p-f1967d9ff5385049f5cbd53a (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb05, lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

```text
649-050-00-0
265-051-5
64741-50-0
Destillaten (aardolie), zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen.)
649-051-00-6
265-052-0
64741-51-1
Destillaten (aardolie), lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die minder is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-052-00-1
265-053-6
64741-52-2
Destillaten (aardolie), zware nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen door vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-053-00-7
265-054-1
64741-53-3
Destillaten (aardolie), met zuur behandelde zware nafteenhoudende fractie; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
```

### eu-reach-regulation-1907-2006 p-32d749ff62005a73ad427020 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb06)

```text
649-054-00-2
265-117-3
64742-18-3
Destillaten (aardolie), zuurbehandelde lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-055-00-8
265-118-9
64742-19-4
Destillaten (aardolie), zuurbehandelde zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C.)
649-056-00-3
265-119-4
64742-20-7
Destillaten (aardolie), zuurbehandelde lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-057-00-9
265-121-5
64742-21-8
Destillaten (aardolie), chemisch geneutraliseerde zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen.)
```


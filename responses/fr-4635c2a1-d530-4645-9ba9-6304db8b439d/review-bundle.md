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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 }
]
```

## lk-06b6920e-1d54-498f-8bd4-0333c112ab1f

- inputSha256: `235f9102230fe7450e15d01db0626afdaae5704fb8c846711b05ead456e7116e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f0bbf8f74fd1c0b2606ad83a (context), eu-reach-regulation-1907-2006/p-57d42c3879418cbfc643f090 (cited), eu-reach-regulation-1907-2006/p-72b6beb7119c954917e072f6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-06b6920e-1d54-498f-8bd4-0333c112ab1f","kind":"prohibition","title":"REACH Annex XVII entry 6: asbestos fibres, and articles and mixtures to which they were intentionally added, may not be manufactured, placed on the market or used","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"De lidstaten mogen echter om redenen van gezondheidsbescherming het gebruik van dergelijke voorwerpen beperken, verbieden of aan bepaalde voorwaarden onderwerpen voordat deze worden verwijderd of aan vervanging toe zijn."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"De lidstaten mogen het in de handel brengen van voorwerpen in hun geheel die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, toestaan onder bepaalde voorwaarden waardoor een hoog beschermingsniveau voor de menselijke gezondheid gewaarborgd is."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage."}],"actor":{"text":"Anyone who manufactures, places on the market or uses the listed asbestos fibres, or articles or mixtures to which they were intentionally added.","evidenceIds":["e1"]},"action":{"text":"Must not manufacture, place on the market or use the listed asbestos fibres or articles and mixtures to which these fibres were intentionally added.","evidenceIds":["e1"]},"conditions":[{"text":"Where one of the entry 6 exceptions allows articles containing these fibres to be placed on the market or used, this may be permitted only if the suppliers ensure, before placing them on the market, that the articles are labelled in accordance with Appendix 7 to Annex XVII.","evidenceIds":["e5"]}],"exceptions":[{"text":"Articles containing the listed fibres that were already installed and/or in service before 1 January 2005 may continue to be used until they are removed or due for replacement. A Member State may, to protect health, restrict that use, prohibit it or make it subject to conditions earlier.","evidenceIds":["e2","e3"]},{"text":"A Member State may allow whole articles containing the listed fibres that were already installed and/or in service before 1 January 2005 to be placed on the market, under conditions that ensure a high level of protection of human health. This is an option for the Member State, not a permission that follows from REACH itself.","evidenceIds":["e4"]}],"limitations":["Entry 6, points 1–3. The special chrysotile electrolysis derogation ended on 1 July 2025 in the archived wording and is historical. An article first installed in 2005 or later does not meet the legacy exceptions. Legacy use is not permission to install or reuse asbestos; Belgian removal, waste and worker-protection rules require separate evidence.","Whether Belgium has used the option to allow whole legacy articles on the market, or has restricted their continued use, is UNKNOWN: the royal decree of 23 October 2001 to which article VI.3-13 of the Codex on well-being at work refers is not in the archive. No Belgian derogation is claimed.","The label dimensions of Appendix 7 are recorded separately in lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8

- inputSha256: `07462a036a6e3b7431992e0cc9f2ba595cdd5750cef6c5dc52384d549653e6de`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-fb65632594714534e954f261 (context), eu-reach-regulation-1907-2006/p-3f88be25e6ffe35ff092e1f2 (cited), eu-reach-regulation-1907-2006/p-de39ea0b83fb4ff53d85752c (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-065d8ed642552929bcfaf6f0 (context), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (cited), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (context), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8","kind":"reference","title":"REACH Annex XVII, Appendix 2 (entry 28, carcinogenic substances, category 1B) lists heavy hydrocracked petroleum base oil, CAS 64741-76-0, with note L","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"Destillaten (aardolie), zwaar waterstofgekraakt; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"64741-76-0"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"265-077-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"649-453-00-1"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"Destillaten (aardolie), zwaar waterstofgekraakt; basisolie — niet gespecificeerd\n(Een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een waterstofkraakproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C39, met een kooktraject van ongeveer 260 °C tot 600 °C.)\n649-453-00-1\n265-077-7\n64741-76-0\nL"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-68ce7d4b9541d89bf537a728","quote":"Noot L:\nDe stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"Noot L\nDe geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 2 lists this substance under index 649-453-00-1, EC 265-077-7 and CAS 64741-76-0, with note L in the notes column. Appendix 2 belongs to entry 28: carcinogenic substances, category 1B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]},{"text":"Note L: the harmonised classification as carcinogenic applies unless it can be shown that the substance contains less than 3% DMSO extract measured by IP 346. If that is shown, this hazard class too is classified under Title II of Regulation (EC) No 1272/2008.","evidenceIds":["e5","e12","e13"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"quantities":[{"text":"Less than 3% DMSO extract, measured by IP 346 (note L). Exactly 3% does not meet it.","evidenceIds":["e12","e13"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","No actual product is assumed to meet the note L test; without evidence of the measured DMSO extract the listed classification stands.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-54064f41-fc07-42bf-846c-e504093c493b

- inputSha256: `63d77463fd02900448758c3221befa83aae118432e5d6f7bd04626537c7ccede`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a0f963365c88c55c17502809 (context), eu-reach-regulation-1907-2006/p-c835b1fff3ba2f0aa2765241 (cited), eu-reach-regulation-1907-2006/p-7cf62e260b673fc8fcd2b1e5 (context), eu-reach-regulation-1907-2006/p-33c34046870c8c46d54021a6 (context), eu-reach-regulation-1907-2006/p-aef2bd0f275847af20e4ac0a (cited), eu-reach-regulation-1907-2006/p-420b4f367535e713705a79a9 (cited), eu-reach-regulation-1907-2006/p-c91441e0c578e5526eb9b56f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-54064f41-fc07-42bf-846c-e504093c493b","kind":"prohibition","title":"REACH Annex XVII entry 77 point 1: articles releasing formaldehyde above the emission limits may not be placed on the market after 6 August 2026","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"Mogen na 6 augustus 2026 niet in de handel worden gebracht in voorwerpen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde die uit die voorwerpen vrijkomt hoger is dan:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"0,062 mg/m3 voor meubels en voorwerpen op houtbasis;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"0,080 mg/m3 voor andere voorwerpen dan meubels en voorwerpen op houtbasis."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"De eerste alinea is niet van toepassing op:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"77. Formaldehyde\nCAS-nr. 50-00-0\nEG-nr. 200-001-8\nen formaldehydeafgevende stoffen"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"a) voorwerpen waarin formaldehyde of formaldehydeafgevende stoffen van nature aanwezig zijn in de materialen waarvan die voorwerpen zijn gemaakt;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"b) voorwerpen die uitsluitend bestemd zijn voor gebruik buitenhuis onder voorzienbare omstandigheden;"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"e) voorwerpen waarvoor de beperking van vermelding 72 geldt;"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"f) voorwerpen die biociden zijn, die onder het toepassingsgebied van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23) vallen;"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"g) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"h) persoonlijke beschermingsmiddelen die onder het toepassingsgebied van Verordening (EU) 2016/425 vallen;"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"i) voorwerpen die bestemd zijn om direct of indirect met levensmiddelen in contact te komen, en onder het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen;"},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"j) tweedehandsartikelen."},{"id":"e16","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-aef2bd0f275847af20e4ac0a","quote":"De formaldehyde die vrijkomt uit de in punt 1, eerste alinea, van vermelding 77 bedoelde voorwerpen, wordt gemeten in de lucht van een testruimte onder de volgende cumulatieve referentieomstandigheden:"},{"id":"e17","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-420b4f367535e713705a79a9","quote":"Indien gegevens van een testmethode onder de hierboven uiteengezette referentieomstandigheden ontbreken of ongeschikt zijn voor het meten van het formaldehyde die uit een bepaald voorwerp vrijkomt, mogen er gegevens worden gebruikt die zijn verkregen met een testmethode onder niet-referentieomstandigheden, mits er een wetenschappelijk verantwoorde correlatie bestaat tussen de resultaten van de gebruikte testmethode en de referentieomstandigheden."}],"actor":{"text":"Anyone placing covered articles on the market.","evidenceIds":["e1"]},"action":{"text":"Must not place articles on the market if the concentration of formaldehyde released from them, under the test conditions of Appendix 14, exceeds the limit for that type of article.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The restriction covers formaldehyde and formaldehyde-releasing substances in articles.","evidenceIds":["e7","e1"]},{"text":"The released formaldehyde is measured in the air of a test chamber under the cumulative reference conditions of Appendix 14 point 1. If data under those conditions are missing or unsuitable for the article, data from other test conditions may be used only if there is a scientifically justified correlation with the reference conditions.","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"Articles in which formaldehyde or formaldehyde-releasing substances are naturally present in the materials from which the articles are made (point 1(a)).","evidenceIds":["e4","e8"]},{"text":"Articles intended only for outdoor use under foreseeable conditions (point 1(b)).","evidenceIds":["e4","e9"]},{"text":"Articles in construction works used only outside the building envelope and the vapour barrier that release no formaldehyde into indoor air (point 1(c)).","evidenceIds":["e4","e5"]},{"text":"Articles intended only for industrial or professional use, unless the formaldehyde they release leads to exposure of the general public under foreseeable conditions of use (point 1(d)).","evidenceIds":["e4","e6"]},{"text":"Articles to which the restriction in entry 72 applies (point 1(e)).","evidenceIds":["e4","e10"]},{"text":"Articles that are biocides within the scope of Regulation (EU) No 528/2012 (point 1(f)).","evidenceIds":["e4","e11"]},{"text":"Devices within the scope of Regulation (EU) 2017/745 (point 1(g)).","evidenceIds":["e4","e12"]},{"text":"Personal protective equipment within the scope of Regulation (EU) 2016/425 (point 1(h)).","evidenceIds":["e4","e13"]},{"text":"Articles intended to come into direct or indirect contact with food within the scope of Regulation (EC) No 1935/2004 (point 1(i)).","evidenceIds":["e4","e14"]},{"text":"Second-hand articles (point 1(j)).","evidenceIds":["e4","e15"]}],"timing":[{"text":"After 6 August 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 0.062 mg/m3 for furniture and wood-based articles.","evidenceIds":["e2"]},{"text":"More than 0.080 mg/m3 for articles other than furniture and wood-based articles.","evidenceIds":["e3"]}],"limitations":["Entry 77 point 1 only. The separate restriction on formaldehyde in the interior of road vehicles (point 2, after 6 August 2027) is not covered. Not a general occupational exposure limit or a site indoor-air standard. Verify article scope and test evidence.","Point 1(a) is stated as the archived Dutch text words it (\"van nature aanwezig zijn\"). A reviewer notes that the English version refers to formaldehyde that is exclusively naturally present; no English version is archived, so whether the exception covers articles with both natural and added formaldehyde is UNKNOWN and must not be assumed.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-5eceb366-1c86-4584-b193-6185e497f7e6

- inputSha256: `719971fe2069945783e729182eb1a50f8a2ad95c20f40bdb034dca585d775404`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-123c1935d833eee4dae1289c (cited), eu-reach-regulation-1907-2006/p-e33c728e8a70ef1a66119cc8 (cited), eu-reach-regulation-1907-2006/p-27ef2485901c509918e177bb (cited), eu-reach-regulation-1907-2006/p-c835b1fff3ba2f0aa2765241 (context), eu-reach-regulation-1907-2006/p-7cf62e260b673fc8fcd2b1e5 (cited), eu-reach-regulation-1907-2006/p-0e4b6e673b317d4aebb66fb7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5eceb366-1c86-4584-b193-6185e497f7e6","kind":"deadline","title":"REACH Annex XVII entry 78: synthetic polymer microparticles as granular infill for synthetic sports surfaces may not be placed on the market from 17 October 2031","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e33c728e8a70ef1a66119cc8","quote":"met ingang van 17 oktober 2031 voor granulaat voor gebruik op synthetische sportvelden en -vloeren."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7cf62e260b673fc8fcd2b1e5","quote":"78. Synthetische polymeermicrodeeltjes:\nvaste polymeren die aan beide volgende voorwaarden voldoen:\na) zij maken deel uit van deeltjes en vertegenwoordigen ten minste 1 % van het gewicht van die deeltjes; of zij vormen een continue oppervlaktecoating op deeltjes;\nb) ten minste 1 % (naar gewicht) van de in punt a) bedoelde deeltjes voldoet aan een van de volgende voorwaarden:\ni) alle afmetingen van de deeltjes zijn gelijk aan of kleiner dan 5 mm;\nii) de lengte van de deeltjes is gelijk aan of kleiner dan 15 mm en de verhouding lengte/diameter ervan is groter dan 3."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7cf62e260b673fc8fcd2b1e5","quote":"De volgende polymeren zijn van deze omschrijving uitgesloten:\na) polymeren die het resultaat zijn van een polymerisatieproces dat in de natuur heeft plaatsgevonden, ongeacht het proces waarmee zij zijn geëxtraheerd, en die geen chemisch gemodificeerde stoffen zijn;\nb) polymeren die afbreekbaar zijn, zoals aangetoond overeenkomstig aanhangsel 15;\nc) polymeren met een oplosbaarheid van meer dan 2 g/l, zoals aangetoond overeenkomstig aanhangsel 16;\nd) polymeren zonder koolstofatomen in hun chemische structuur."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7cf62e260b673fc8fcd2b1e5","quote":"Mogen niet in de handel worden gebracht als zodanig of, indien de synthetische polymeermicrodeeltjes aanwezig zijn om een gewenste eigenschap te verkrijgen, in mengsels in een concentratie van 0,01 gewichtsprocent of meer."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-123c1935d833eee4dae1289c","quote":"4. Punt 1 is niet van toepassing op het in de handel brengen van:\na) ►C14 synthetische polymeermicrodeeltjes, als zodanig of in mengsels, bestemd om te worden gebruikt op industrielocaties;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-123c1935d833eee4dae1289c","quote":"g) synthetische polymeermicrodeeltjes, als zodanig of in mengsels, voor gebruik in onderzoek en ontwikkeling gericht op producten en procedés, in hoeveelheden van 1 ton per jaar of minder;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-123c1935d833eee4dae1289c","quote":"Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels: ◄\na) synthetische polymeermicrodeeltjes die met technische middelen zijn ingesloten, zodat het vrijkomen ervan in het milieu bij gebruik overeenkomstig de gebruiksaanwijzing tijdens het beoogde eindgebruik worden voorkomen;\nb) synthetische polymeermicrodeeltjes waarvan de fysische eigenschappen tijdens het beoogde eindgebruik permanent zodanig zijn gewijzigd dat het polymeer niet langer onder het toepassingsgebied van deze vermelding valt;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e33c728e8a70ef1a66119cc8","quote":"c) synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e33c728e8a70ef1a66119cc8","quote":"6. Punt 1 is als volgt van toepassing op de volgende vormen van gebruik:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-27ef2485901c509918e177bb","quote":"16. Punt 1 is niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes, als zodanig of in mengsels, die vóór 17 oktober 2023 in de handel zijn gebracht.\nDe eerste alinea is echter niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes voor de in punt 6 vermelde toepassingen."}],"actor":{"text":"Anyone placing covered granules for use on synthetic sports fields and surfaces on the market.","evidenceIds":["e4","e1"]},"action":{"text":"From the transition date, must not place synthetic polymer microparticles for this use on the market, as such or in mixtures as described in point 1.","evidenceIds":["e4","e9","e1"]},"conditions":[{"text":"The granules are for use on synthetic sports fields and surfaces.","evidenceIds":["e1"]},{"text":"The granules are synthetic polymer microparticles: solid polymers that (a) are contained in particles and make up at least 1% by weight of those particles, or form a continuous surface coating on particles, and (b) at least 1% by weight of those particles have either all dimensions of 5 mm or less, or a length of 15 mm or less and a length-to-diameter ratio greater than 3.","evidenceIds":["e2"]},{"text":"They are placed on the market either as such, or in mixtures in a concentration of 0.01% by weight or more where the microparticles are present to give a sought-after characteristic.","evidenceIds":["e4"]}],"exceptions":[{"text":"Polymers excluded from the definition: polymers from a natural polymerisation process that are not chemically modified substances; polymers shown to be degradable under Appendix 15; polymers shown to have a solubility above 2 g/l under Appendix 16; polymers without carbon atoms in their chemical structure.","evidenceIds":["e3"]},{"text":"Point 1 does not apply to microparticles, as such or in mixtures, for use at industrial sites (point 4(a)) or for product and process oriented research and development in quantities of 1 tonne a year or less (point 4(g)).","evidenceIds":["e5","e6"]},{"text":"Point 1 does not apply to microparticles contained by technical means so that releases to the environment are prevented when used as instructed during the intended end use, microparticles whose physical properties are permanently modified during the intended end use so that the polymer no longer falls within the entry, or microparticles permanently incorporated into a solid matrix during the intended end use (point 5).","evidenceIds":["e7","e8"]}],"timing":[{"text":"From 17 October 2031 for this use.","evidenceIds":["e9","e1"]},{"text":"The exemption for microparticles placed on the market before 17 October 2023 does not apply to the uses listed in point 6, which include this use.","evidenceIds":["e10"]}],"quantities":[{"text":"At least 0.01% by weight in mixtures.","evidenceIds":["e4"]}],"limitations":["Entry 78 points 1, 4(a) and (g), 5, 6(j) and 16. This is a restriction on placing on the market, not a requirement to remove installed fields by that date. The other point 4 exemptions concern medicines, EU fertilising products, food additives, in vitro diagnostic devices, and food and feed and are not stated here. Whether a particular infill material falls within the definition or an exemption must be established from product evidence.","The information and reporting duties in points 7 to 15 and the test rules of Appendices 15 and 16 are not covered.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-a6570a3b-f524-4bdb-986e-df85724117b2

- inputSha256: `9d56e05bc6396be91db8c372d0518acd7547ee6f5d0c0d50f77d503a99265ece`
- dependencyDigests: `{"lk-54064f41-fc07-42bf-846c-e504093c493b": "63d77463fd02900448758c3221befa83aae118432e5d6f7bd04626537c7ccede"}`
- passages: eu-reach-regulation-1907-2006/p-a0f963365c88c55c17502809 (context), eu-reach-regulation-1907-2006/p-c835b1fff3ba2f0aa2765241 (cited), eu-reach-regulation-1907-2006/p-7cf62e260b673fc8fcd2b1e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6570a3b-f524-4bdb-986e-df85724117b2","kind":"exception","title":"REACH Annex XVII entry 77 point 1(c) and (d): the formaldehyde emission limits do not apply to certain articles used outside the building envelope or intended only for industrial or professional use","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"De eerste alinea is niet van toepassing op:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"1. Mogen na 6 augustus 2026 niet in de handel worden gebracht in voorwerpen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde die uit die voorwerpen vrijkomt hoger is dan:"}],"actor":{"text":"Anyone placing articles on the market to whom the entry 77 point 1 restriction would otherwise apply.","evidenceIds":["e4","e3"]},"action":{"text":"The entry 77 point 1 formaldehyde restriction does not apply to an article that meets either exception (c) or exception (d). The two are alternatives: meeting one is enough.","evidenceIds":["e3","e1","e2"]},"conditions":[{"text":"EITHER exception (c), all of the following together: the article is in construction works, it is used only outside the building envelope and the vapour barrier, and no formaldehyde is released from it into indoor air.","evidenceIds":["e3","e1"]},{"text":"OR exception (d): the article is intended only for industrial or professional use, and the formaldehyde it releases does not lead to exposure of the general public under foreseeable conditions of use.","evidenceIds":["e3","e2"]}],"limitations":["Entry 77 point 1(c)–(d) exceptions. No blanket exemption for construction materials or contractors: failing one exception does not rule out the other, and an unknown fact does not satisfy either. Verify intended installation and actual release conditions, and other applicable rules.","Point 1 lists ten exceptions; the full list is in lk-54064f41-fc07-42bf-846c-e504093c493b, which also states (c) and (d). This record is kept unsplit as the detailed reading of the two exceptions most relevant to construction articles, so that no further duplicate records are created.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-54064f41-fc07-42bf-846c-e504093c493b","evidenceIds":["e3","e1","e2"],"note":"Point 1(c) and (d) each take articles out of the entry 77 point 1 restriction."}]}
```

## lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd

- inputSha256: `a5693bba902b1c428e1402b497ceaf2a83f5fd3a524269b2665820c92e1184ac`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-fb65632594714534e954f261 (context), eu-reach-regulation-1907-2006/p-3f88be25e6ffe35ff092e1f2 (cited), eu-reach-regulation-1907-2006/p-de39ea0b83fb4ff53d85752c (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-065d8ed642552929bcfaf6f0 (context), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (cited), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (context), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd","kind":"reference","title":"REACH Annex XVII, Appendix 2 (entry 28, carcinogenic substances, category 1B) lists solvent-refined heavy paraffinic petroleum base oil, CAS 64741-88-4, with note L","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"Destillaten (aardolie), solventgeraffineerde zware paraffinische; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"64741-88-4"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"265-090-8"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"649-454-00-7"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3f88be25e6ffe35ff092e1f2","quote":"Destillaten (aardolie), solventgeraffineerde zware paraffinische; basisolie — niet gespecificeerd\n(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C.)\n649-454-00-7\n265-090-8\n64741-88-4\nL"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-68ce7d4b9541d89bf537a728","quote":"Noot L:\nDe stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"Noot L\nDe geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 2 lists this substance under index 649-454-00-7, EC 265-090-8 and CAS 64741-88-4, with note L in the notes column. Appendix 2 belongs to entry 28: carcinogenic substances, category 1B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]},{"text":"Note L: the harmonised classification as carcinogenic applies unless it can be shown that the substance contains less than 3% DMSO extract measured by IP 346. If that is shown, this hazard class too is classified under Title II of Regulation (EC) No 1272/2008.","evidenceIds":["e5","e12","e13"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"quantities":[{"text":"Less than 3% DMSO extract, measured by IP 346 (note L). Exactly 3% does not meet it.","evidenceIds":["e12","e13"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","No actual product is assumed to meet the note L test; without evidence of the measured DMSO extract the listed classification stands.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-e3d1db20-1294-4f85-87fb-b8797cb21f32

- inputSha256: `87ee726a4af675e603247f83e27fe21b7233dc1e90d20f4c72db2993d72e0ba7`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (context), eu-reach-regulation-1907-2006/p-ca5978705e2a22911784e130 (cited), eu-reach-regulation-1907-2006/p-5cdce40254c4a95eda91574f (cited), eu-reach-regulation-1907-2006/p-b24307b2de743611584f52ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e3d1db20-1294-4f85-87fb-b8797cb21f32","kind":"obligation","title":"REACH Annex XVII entry 74: industrial and professional users of diisocyanates, and those who supervise them, must complete safe-use training before use","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"3. Voor de toepassing van deze vermelding wordt onder “industriële en beroepsmatige gebruiker(s)” verstaan: alle werknemers en zelfstandigen die met diisocyanaten als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik werken, of toezicht houden op deze taken."}],"actor":{"text":"Employer, or self-employed person, responsible for industrial or professional users.","evidenceIds":["e3"]},"action":{"text":"Must ensure that industrial and professional users have successfully completed training on the safe use of diisocyanates before they use the substances or mixtures. Without that training, the use is not allowed unless the concentration exception applies.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Industrial or professional use of diisocyanates as such, as a constituent of other substances or in mixtures.","evidenceIds":["e1"]},{"text":"Industrial and professional users are all employees and self-employed persons who work with diisocyanates as such, as a constituent of other substances or in mixtures for industrial and professional use, or who supervise those tasks.","evidenceIds":["e4"]}],"exceptions":[{"text":"The concentration of diisocyanates, individually and in combination, is below 0.1% by weight.","evidenceIds":["e2"]}],"timing":[{"text":"After 24 August 2023.","evidenceIds":["e1"]},{"text":"Training completed before use.","evidenceIds":["e3"]}],"limitations":["Entry 74 points 1 and 3. At exactly 0.1% by weight, or if the concentration is unknown, the exception is not met. Determine product content from reliable evidence, not product category alone.","The supplier's separate duty when placing diisocyanates on the market (point 2) is not covered. Training content and levels (points 4 and 5) are in lk-f7738340-e560-4d7a-9232-113c839d0115; records and five-yearly renewal (point 8) are in lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc. National requirements under point 6 must be checked.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb01

- inputSha256: `e4eb2f0ade82d9d19acaab0addae014a8dff7a9883e4dede35010a707034e8de`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (context), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (cited), eu-reach-regulation-1907-2006/p-ac7168becfea829ecca298e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb01","kind":"prohibition","title":"REACH Annex XVII entry 83: 2,4-dinitrotoluene in articles for professional users or the general public may not be placed on the market or used after 10 May 2027","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"Mag na 10 mei 2027 niet als stof in voorwerpen voor professionele gebruikers of het grote publiek, in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent, in de handel worden gebracht of worden gebruikt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"Voor de toepassing van deze vermelding wordt onder “professionele gebruiker” elke werknemer of zelfstandige beroepsbeoefenaar verstaan die buiten industriële locaties werkzaam is."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"3. Punt 1 is niet van toepassing op:\na) explosieven, zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 2014/28/EU;\nb) voorwerpen voor militair gebruik;\nc) munitie voor gebruik, in overeenstemming met het nationale recht, door de politie of andere veiligheidsdiensten;\nd) speelgoed dat binnen het toepassingsgebied van Verordening (EU) 2025/2509 van het Europees Parlement en de Raad valt (*33);\ne) hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/745 vallen;\nf) voorwerpen die bestemd zijn om met levensmiddelen in contact te komen en binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"4. Punt 3, a), heeft geen betrekking op:\na) pyrotechnische voorwerpen, zoals gedefinieerd in artikel 3, punt 1, van Richtlijn 2013/29/EU;\nb) munitie."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"5. Punt 1 is van toepassing met ingang van 11 mei 2029 voor het in de handel brengen en het gebruik van 2,4-dinitrotolueen in de volgende toepassingen, indien zij in de handel worden gebracht voor gebruik in of worden gebruikt in motorvoertuigen zoals gedefinieerd in artikel 3, punt 16, van Verordening (EU) 2018/858 van het Europees Parlement en de Raad (*34):"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-eed0b9c2e83f3cc98f37b5e9","quote":"a) microgasgeneratoren voor gordelspanners en motorkapactuatoren;\nb) reserveonderdelen."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-eed0b9c2e83f3cc98f37b5e9","quote":"6. Punt 1 is niet van toepassing op in punt 5 bedoelde motorvoertuigen die:\na) tussen 11 mei 2027 en 11 mei 2029 in de handel worden gebracht en\nb) alleen 2,4-dinitrotolueen in de in punt 5, a) of b), vermelde toepassingen bevatten."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-eed0b9c2e83f3cc98f37b5e9","quote":"7. Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht."}],"actor":{"text":"Anyone placing on the market or using articles covered by entry 83.","evidenceIds":["e1"]},"action":{"text":"Must not place on the market or use 2,4-dinitrotoluene as a substance in articles for professional users or the general public at or above the concentration limit.","evidenceIds":["e1"]},"conditions":[{"text":"The article is for professional users or the general public. A professional user under this entry is any employee or self-employed professional working outside industrial sites.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Explosives as defined in Directive 2014/28/EU, except that pyrotechnic articles as defined in Directive 2013/29/EU and ammunition are not covered by this exception (points 3(a) and 4).","evidenceIds":["e3","e4"]},{"text":"Articles for military use (point 3(b)) and ammunition for use by the police or other security services in accordance with national law (point 3(c)).","evidenceIds":["e3"]},{"text":"Toys within the scope of Regulation (EU) 2025/2509, devices within the scope of Regulation (EU) 2017/745, and articles intended to come into contact with food within the scope of Regulation (EC) No 1935/2004 (point 3(d)–(f)).","evidenceIds":["e3"]},{"text":"Motor vehicles referred to in point 5 that are placed on the market between 11 May 2027 and 11 May 2029 and contain 2,4-dinitrotoluene only in the applications listed in point 5 (point 6; both conditions together).","evidenceIds":["e6","e7"]},{"text":"2,4-dinitrotoluene in articles placed on the Union market before 11 May 2027 (point 7).","evidenceIds":["e8"]}],"timing":[{"text":"After 10 May 2027.","evidenceIds":["e1"]},{"text":"From 11 May 2029 for micro gas generators for seat belt pretensioners and bonnet actuators, and for spare parts, placed on the market for use in, or used in, motor vehicles as defined in Regulation (EU) 2018/858 (point 5).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"At least 0.1% by weight.","evidenceIds":["e1"]}],"limitations":["Entry 83 points 1–7. A future restriction in the archived wording. The date on which the inserting Regulation (EU) 2026/859 entered into force is not evidenced in the archived text.","The exception for articles already placed on the Union market is also recorded separately in lk-f52c9128-6e8d-4c45-8847-1da915c0bb02. It requires evidence of the earlier placing on the market.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f7738340-e560-4d7a-9232-113c839d0115

- inputSha256: `498e62343884a3892d6cfc24870946d0c37c868374cbff583d406678c6ae206b`
- dependencyDigests: `{"lk-e3d1db20-1294-4f85-87fb-b8797cb21f32": "87ee726a4af675e603247f83e27fe21b7233dc1e90d20f4c72db2993d72e0ba7"}`
- passages: eu-reach-regulation-1907-2006/p-ca5978705e2a22911784e130 (cited), eu-reach-regulation-1907-2006/p-5cdce40254c4a95eda91574f (cited), eu-reach-regulation-1907-2006/p-b24307b2de743611584f52ee (cited), eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (context), eu-reach-regulation-1907-2006/p-5c7a6b0b5a2585121cf54f8d (cited), eu-reach-regulation-1907-2006/p-47766ef72cf4b5a7667e94d4 (context), wellbeing-at-work-code-2017/p-44eaf19339b2822e6b3f6a27 (context), wellbeing-at-work-code-2017/p-b57d005042e78362282c4565 (cited), wellbeing-at-work-code-2017/p-bab7fd6afb7948387b197b1b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7738340-e560-4d7a-9232-113c839d0115","kind":"obligation","title":"REACH Annex XVII entry 74: diisocyanate training must be given by an occupational safety and health expert and cover the levels set for the type of use","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"De opleiding wordt gegeven door een deskundige op het gebied van veiligheid en gezondheid op het werk die de benodigde competenties via een relevante beroepsopleiding heeft opgedaan."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"de in punt 5, onder a), genoemde opleidingsonderdelen voor alle vormen van industrieel en beroepsmatig gebruik;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"de in punt 5, onder a) en b), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"de in punt 5, onder a), b) en c), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"1. Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"b) de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"b) de in punt 5, onder a) en b), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:\n— omgang met open mengsels bij omgevingstemperatuur (met inbegrip van schuimtunnels);\n— spuiten in een geventileerde spuitcabine;\n— aanbrengen met roller;\n— aanbrengen met kwast;\n— aanbrengen door onderdompeling en gieten;\n— mechanische nabehandeling (bv. snijden) van niet volledig uitgeharde artikelen die niet meer warm zijn;\n— schoonmaken en afval;\n— alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"c) de in punt 5, onder a), b) en c), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:\n— werken met niet volledig uitgeharde artikelen (bv. pas uitgehard, nog warm);\n— toepassingen in gieterijen;\n— onderhoud en reparaties waarvoor toegang tot apparatuur nodig is;\n— open hantering van warme of hete formuleringen (> 45 °C);\n— spuiten in de open lucht, met beperkte of alleen natuurlijke ventilatie (hieronder vallen ook grote bedrijfshallen) en hoogenergetische spuitprocessen (bv. schuim, elastomeren),\n— en alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5cdce40254c4a95eda91574f","quote":"De in punt 1, onder b), bedoelde opleiding omvat de instructies over het onder controle houden van de blootstelling aan diisocyanaten via de huid en de luchtwegen op de werkplek, onverminderd eventuele nationale grenswaarden voor beroepsmatige blootstelling of andere passende risicobeheersmaatregelen op nationaal niveau."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b24307b2de743611584f52ee","quote":"5. Onderdelen van de opleiding:\na) een basisopleiding, met inbegrip van online-opleiding, over:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5c7a6b0b5a2585121cf54f8d","quote":"b) opleiding op een middelhoog niveau, met inbegrip van onlineopleiding, over:"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5c7a6b0b5a2585121cf54f8d","quote":"c) opleiding op een hoger niveau, met inbegrip van onlineopleiding, over:"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5c7a6b0b5a2585121cf54f8d","quote":"6. De opleiding moet voldoen aan de eisen van de lidstaat waar de industriële of beroepsmatige gebruiker(s) actief is/zijn. De lidstaten mogen hun eigen nationale voorschriften betreffende het gebruik van de stoffen of mengsels toepassen of blijven toepassen mits aan de in de punten 4 en 5 vastgestelde minimumvoorschriften wordt voldaan."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"Voor diisocyanaten moet de opleiding eveneens voldoen aan de eisen, opgenomen in bijlage XVII bij Verordening (EG) nr. 1907/2006."}],"actor":{"text":"Employer, or self-employed person, who must ensure the training under point 1(b); the training itself is given by the expert.","evidenceIds":["e6","e1"]},"action":{"text":"The training required by point 1(b) must be given by an expert in occupational safety and health who acquired the necessary competence through relevant vocational training. It must cover control of skin and respiratory exposure at the workplace and at least the training elements set for the type of use.","evidenceIds":["e1","e9","e2","e3","e4"]},"conditions":[{"text":"The training is required under point 1(b): industrial or professional use after 24 August 2023 to which the exception for less than 0.1% by weight does not apply.","evidenceIds":["e5","e6"]},{"text":"All industrial and professional uses: at least the basic training of point 5(a).","evidenceIds":["e2","e10"]},{"text":"Basic and intermediate training (point 5(a) and (b)) for: handling open mixtures at ambient temperature, including foam tunnels; spraying in a ventilated booth; application by roller; application by brush; application by dipping and pouring; mechanical post-treatment, such as cutting, of not fully cured articles that are no longer warm; cleaning and waste; and any other use with similar exposure through the skin and/or by inhalation.","evidenceIds":["e7","e11"]},{"text":"Basic, intermediate and advanced training (point 5(a), (b) and (c)) for: handling incompletely cured articles, such as freshly cured and still warm ones; foundry applications; maintenance and repair that requires access to equipment; open handling of warm or hot formulations above 45 °C; spraying in open air, with limited or only natural ventilation, including large industrial halls, and high-energy spraying such as foam and elastomers; and any other use with similar exposure through the skin and/or by inhalation.","evidenceIds":["e8","e12"]},{"text":"The training must meet the requirements of the Member State where the user works. A Member State may apply its own national rules if the minimum requirements of points 4 and 5 are met. In Belgium, article VI.1-27 of the Codex on well-being at work requires diisocyanate training to meet the requirements of Annex XVII as well.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Open handling of formulations above 45 °C calls for the advanced level.","evidenceIds":["e8"]}],"limitations":["Entry 74 points 4 to 6. The subjects of each level are listed in point 5 and are not reproduced in full. Both use lists end with a residual group of uses with similar exposure, so a use that is not named still has to be assessed. A certificate by itself does not establish that the training matches the use.","The supplier's separate duty to provide training material and courses (point 7) is not covered. Belgian requirements beyond article VI.1-27 of the Codex were not verified.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-e3d1db20-1294-4f85-87fb-b8797cb21f32","evidenceIds":["e5","e6"],"note":"Point 1(b) sets the training duty whose content and level point 4 defines."}]}
```

## lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9

- inputSha256: `45dd56076fdd2e358406aa69d4c7eaf6866f67b226169f5ec4d9986665636294`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3f88be25e6ffe35ff092e1f2 (context), eu-reach-regulation-1907-2006/p-de39ea0b83fb4ff53d85752c (cited), eu-reach-regulation-1907-2006/p-844b6dc5e3cf6223ca5e45b9 (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-065d8ed642552929bcfaf6f0 (context), eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (cited), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (context), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9","kind":"reference","title":"REACH Annex XVII, Appendix 2 (entry 28, carcinogenic substances, category 1B) lists solvent-deasphalted residual petroleum base oil, CAS 64741-95-3, with note L","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-de39ea0b83fb4ff53d85752c","quote":"Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-de39ea0b83fb4ff53d85752c","quote":"64741-95-3"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-de39ea0b83fb4ff53d85752c","quote":"265-096-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-de39ea0b83fb4ff53d85752c","quote":"649-456-00-8"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-de39ea0b83fb4ff53d85752c","quote":"Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd\n(Een complexe verzameling koolwaterstoffen, verkregen als de solventoplosbase fractie bij het C3-C4-solventdeasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)\n649-456-00-8\n265-096-0\n64741-95-3\nL"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-68ce7d4b9541d89bf537a728","quote":"Noot L:\nDe stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"Noot L\nDe geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 28 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 2 lists this substance under index 649-456-00-8, EC 265-096-0 and CAS 64741-95-3, with note L in the notes column. Appendix 2 belongs to entry 28: carcinogenic substances, category 1B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 28 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]},{"text":"Note L: the harmonised classification as carcinogenic applies unless it can be shown that the substance contains less than 3% DMSO extract measured by IP 346. If that is shown, this hazard class too is classified under Title II of Regulation (EC) No 1272/2008.","evidenceIds":["e5","e12","e13"]}],"exceptions":[{"text":"Entry 28 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"quantities":[{"text":"Less than 3% DMSO extract, measured by IP 346 (note L). Exactly 3% does not meet it.","evidenceIds":["e12","e13"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 28 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","No actual product is assumed to meet the note L test; without evidence of the measured DMSO extract the listed classification stands.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-f0bbf8f74fd1c0b2606ad83a (context by lk-06b6920e-1d54-498f-8bd4-0333c112ab1f)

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

### eu-reach-regulation-1907-2006 p-57d42c3879418cbfc643f090 (cited by lk-06b6920e-1d54-498f-8bd4-0333c112ab1f)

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

### eu-reach-regulation-1907-2006 p-72b6beb7119c954917e072f6 (context by lk-06b6920e-1d54-498f-8bd4-0333c112ab1f)

```text
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
8. Polybroombifenylen (pbb’s)
CAS-nr. 59536-65-1
1. Mogen niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
9.
a) Panamapoeder
(Quillaja saponaria) en derivaten daarvan die saponinen bevatten
CAS-nr. 68990-67-0
EG-nr. 273-620-4
b) Poeder van de wortels van Helleborus viridis en Helleborus niger
c) Poeder van de wortels van de witte nieswortel (Veratrum album) en de zwarte nieswortel (Veratrum nigrum)
d) Benzidine en/of derivaten daarvan
CAS-nr. 92-87-5
EG-nr. 202-199-1
e) o-Nitrobenzaldehyd
CAS-nr. 552-89-6
EG-nr. 209-025-3
f) Houtstof
```

### eu-reach-regulation-1907-2006 p-fb65632594714534e954f261 (context by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd)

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

### eu-reach-regulation-1907-2006 p-3f88be25e6ffe35ff092e1f2 (cited by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-de39ea0b83fb4ff53d85752c (cited by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-e9e0b7ecdd4cefffaad70803 (context by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-c36ff17f3850c8b3ed873315 (cited by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-c7f2a5171df9677d542430ac (context by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-bed4ea6bff2eabf9d0d47c4e (context by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-2f0deba64ba7d009ad29073c (cited by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-fcb72f4013916f2e350f5bdb (cited by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-106710999fcf41d45aa88ed5 (context by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-065d8ed642552929bcfaf6f0 (context by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-68ce7d4b9541d89bf537a728 (cited by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-8cca7611dc25f0337878d39b (context by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (context by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (cited by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-clp-regulation-1272-2008 p-bc725bdef10cab3ee3818411 (context by lk-0e1ecbb6-e3a6-4f3d-b65b-1e760df277c8, lk-ca263fa6-bc58-4e8e-9cc3-a374cd8820bd, lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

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

### eu-reach-regulation-1907-2006 p-a0f963365c88c55c17502809 (context by lk-54064f41-fc07-42bf-846c-e504093c493b, lk-a6570a3b-f524-4bdb-986e-df85724117b2)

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

### eu-reach-regulation-1907-2006 p-c835b1fff3ba2f0aa2765241 (cited by lk-54064f41-fc07-42bf-846c-e504093c493b, lk-5eceb366-1c86-4584-b193-6185e497f7e6, lk-a6570a3b-f524-4bdb-986e-df85724117b2)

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

### eu-reach-regulation-1907-2006 p-7cf62e260b673fc8fcd2b1e5 (cited by lk-54064f41-fc07-42bf-846c-e504093c493b, lk-5eceb366-1c86-4584-b193-6185e497f7e6, lk-a6570a3b-f524-4bdb-986e-df85724117b2)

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

### eu-reach-regulation-1907-2006 p-33c34046870c8c46d54021a6 (context by lk-54064f41-fc07-42bf-846c-e504093c493b)

```text
0,1 %
Disperse Yellow 9
228-919-4
6373-73-5
0,1 %
Pigment Violet 3
603-635-7
1325-82-2
0,1 %
Pigment Violet 39
264-654-0
64070-98-0
0,1 %
Solvent Yellow 2
200-455-7
60-11-7
0,1 %
(1)
Oplosbaar. ‡ Chroom VI.
▼M74
```

### eu-reach-regulation-1907-2006 p-aef2bd0f275847af20e4ac0a (cited by lk-54064f41-fc07-42bf-846c-e504093c493b)

```text
Aanhangsel 14
1. Meting van in de binnenlucht vrijkomende formaldehyde uit voorwerpen als bedoeld in punt 1, eerste alinea, van vermelding 77
De formaldehyde die vrijkomt uit de in punt 1, eerste alinea, van vermelding 77 bedoelde voorwerpen, wordt gemeten in de lucht van een testruimte onder de volgende cumulatieve referentieomstandigheden:
a)
de temperatuur in de testruimte is (23 ± 0,5) 0C;
b)
de relatieve luchtvochtigheid in de testruimte is (45 ± 3) %;
c)
de belastingsfactor, uitgedrukt als de verhouding tussen het totale oppervlak van het geteste voorwerp en het volume van de testruimte, is (1 ± 0,02) m2/m3. Deze belastingsfactor geldt voor het testen van panelen op houtbasis; voor ander materiaal of andere producten mogen, indien een dergelijke belastingsfactor onder voorzienbare gebruiksomstandigheden duidelijk niet realistisch is, belastingsfactoren overeenkomstig punt 4.2.2 van norm EN 16516 ( *1 ) worden gebruikt;
d)
de luchtverversingsnelheid in de testruimte is (1 ± 0,05) h-1;
e)
er wordt een passende analysemethode voor het meten van de formaldehydeconcentratie in de testruimte gebruikt;
f)
er wordt een passende bemonsteringsmethode voor de gesteste voorwerpen gebruikt;
g)
de formaldehydeconcentratie in de lucht van de testruimte wordt gedurende de test ten minste tweemaal per dag gemeten, met ten minste een interval van drie uur tussen twee opeenvolgende bemonsteringen; de meting wordt herhaald totdat voldoende gegevens beschikbaar zijn om de evenwichtsconcentratie te bepalen;
h)
de test duurt lang genoeg om de evenwichtsconcentratie te kunnen bepalen, en niet langer dan 28 dagen;
i)
```

### eu-reach-regulation-1907-2006 p-420b4f367535e713705a79a9 (cited by lk-54064f41-fc07-42bf-846c-e504093c493b)

```text
de gemeten evenwichtsconcentratie formaldehyde in de testruimte wordt gebruikt om te beoordelen of er is voldaan aan de grenswaarde voor formaldehyde die vrijkomt uit voorwerpen als bedoeld in punt 1, eerste alinea, van vermelding 77.
Indien gegevens van een testmethode onder de hierboven uiteengezette referentieomstandigheden ontbreken of ongeschikt zijn voor het meten van het formaldehyde die uit een bepaald voorwerp vrijkomt, mogen er gegevens worden gebruikt die zijn verkregen met een testmethode onder niet-referentieomstandigheden, mits er een wetenschappelijk verantwoorde correlatie bestaat tussen de resultaten van de gebruikte testmethode en de referentieomstandigheden.
2. Meting van de formaldehydeconcentratie in het interieur van voertuigen als bedoeld in punt 2, eerste alinea, van vermelding 77
Voor wegvoertuigen, met inbegrip van vrachtwagens en bussen, wordt de formaldehydeconcentratie in omgevingsmodus gemeten onder de in ISO 12219-1 ( *2 ) of ISO 12219-10 ( *3 ) uiteengezette omstandigheden, en wordt de gemeten concentratie gebruikt om te beoordelen of er is voldaan aan de in punt 2, eerste alinea, van vermelding 77 bedoelde grenswaarde.
▼M75
Aanhangsel 15
Vermelding 78 — Regels voor het aantonen van de afbreekbaarheid
In dit aanhangsel zijn de regels opgenomen voor het aantonen van de afbreekbaarheid van polymeren voor de toepassing van vermelding 78, specifiek wat betreft de toegestane testmethoden en de slagingscriteria voor tests volgens die methoden. De testmethoden zijn ontworpen om de biotische afbraak te meten, hoewel niet kan worden uitgesloten dat tijdens de test ook enige abiotische afbraak plaatsvindt die de testresultaten beïnvloedt.
De tests worden uitgevoerd door laboratoria die voldoen aan de beginselen van goede laboratoriumpraktijken van Richtlijn 2004/10/EG of aan andere internationale normen die door de Commissie of het Agentschap als gelijkwaardig zijn erkend, of die volgens ISO 17025 zijn geaccrediteerd.
1. Testmethoden
De toegestane testmethoden zijn ingedeeld in vijf groepen, op basis van de opzet ervan en de principes die eraan ten grondslag liggen. Indien aan de slagingscriteria wordt voldaan bij een test volgens een van de toegestane testmethoden in de groepen 1 tot en met 3, is daarmee afdoende aangetoond dat het polymeer of de polymeren in het geteste materiaal dat/die aan de test is/zijn onderworpen, afbreekbaar is/zijn en daarmee uitgesloten van het toepassingsgebied van vermelding 78. Wanneer tests van groep 4 of groep 5 worden gebruikt om de afbreekbaarheid van polymeren voor andere vormen van gebruik dan in de land- en tuinbouw aan te tonen, moet in drie als volgt te kiezen milieucompartimenten aan de slagingscriteria worden voldaan:
compartiment 1: zoet, estuarien of zeewater;
compartiment 2:
a)
zoetwatersediment, sediment van estuaria of marien sediment, of
b)
grensvlakken tussen zoet, estuarien of zeewater en bijbehorend sediment;
compartiment 3: bodem.
1.1. Groep 1. Methoden voor screeningstests en slagingscriteria voor het aantonen van gemakkelijke biologische afbreekbaarheid
1.1.1. Toegestane testmethoden in groep 1:
```

### eu-reach-regulation-1907-2006 p-c91441e0c578e5526eb9b56f (context by lk-54064f41-fc07-42bf-846c-e504093c493b)

```text
T1.
“Gemakkelijke biologische afbreekbaarheid” (OESO-testrichtsnoer 301, methoden B, C, D, en F)
T2.
“Gemakkelijke biologische afbreekbaarheid — CO2 in gesloten vaten (gasruimtetest)” (OESO-testrichtsnoer 310).
1.1.2. Slagingscriteria: 60 % mineralisatie, over een periode van 28 dagen gemeten als CO2-ontwikkeling of O2-verbruik. Aan het tiendagenvenstervereiste, zoals vermeld in de T1- en T2-testrichtsnoeren, hoeft niet te worden voldaan.
1.2. Groep 2. Gewijzigde en verbeterde methoden voor screeningstests en slagingscriteria voor het aantonen van gemakkelijke biologische afbreekbaarheid
1.2.1. Toegestane testmethoden in groep 2:
T1.
“Gemakkelijke biologische afbreekbaarheid” (OESO-testrichtsnoer 301, methoden B, C, D, en F);
T2.
“Gemakkelijke biologische afbreekbaarheid — CO2 in gesloten vaten (gasruimtetest)” (OESO-testrichtsnoer 310);
T3.
“Biologische afbreekbaarheid in zeewater” (OESO-testrichtsnoer 306).
1.2.2. 2-verbruik (alleen toegestaan voor T1- en T2-tests) of CO2-ontwikkeling. Aan het tiendagenvenstervereiste als bedoeld in de T1- en T2-testrichtsnoeren hoeft niet te worden voldaan.
1.3. Groep 3. Methode voor screeningstests en slagingscriteria voor het aantonen van inherente afbreekbaarheid
1.3.1. Toegestane testmethode in groep 3:
T4.
“Inherente biologische afbreekbaarheid: gewijzigde MITI-test (II)” (OESO 302C).
1.3.2. De voorafgaande aanpassing van het entmateriaal als bedoeld in het T4-testrichtsnoer is niet toegestaan.
1.3.3. Slagingscriteria: ≥ 70 % mineralisatie, gemeten als O2-verbruik of CO2-ontwikkeling binnen 14 dagen.
```

### eu-reach-regulation-1907-2006 p-123c1935d833eee4dae1289c (cited by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

```text
c) “gas”: een stof die of een mengsel dat bij 50 °C een (absolute) dampspanning van meer dan 300 kPa heeft, of volledig gasvormig is bij 20 °C en een standaarddruk van 101,3 kPa;
d) “vloeistof”: een stof die of een mengsel dat aan een van de volgende voorwaarden voldoet:
i) de stof of het mengsel heeft bij 50 °C een dampspanning van ten hoogste 300 kPa, is niet volledig gasvormig bij 20 °C en een standaarddruk van 101,3 kPa en heeft een smeltpunt of beginsmeltpunt van 20 °C of minder bij een standaarddruk van 101,3 kPa;
ii) de stof of het mengsel voldoet aan de criteria van norm D4359-90 (standaardtestmethode om te bepalen of een materiaal een vloeistof of een vaste stof is) van de ASTM (American Society for Testing and Materials);
iii) de stof of het mengsel voldoet aan de vloeibaarheidstest (penetrometertest) zoals beschreven in deel 2, hoofdstuk 2.3.4, van bijlage A bij de op 30 september 1957 te Genève gesloten Europese Overeenkomst betreffende het internationale vervoer van gevaarlijke goederen over de weg (ADR);
e) “make-upproduct”: elke stof die of elk mengsel dat bestemd is om in contact te worden gebracht met specifieke uiterlijke delen van het menselijke lichaam, namelijk de opperhuid, de wenkbrauwen en de wimpers, met als enige of voornaamste doel om het voorkomen daarvan te wijzigen.
3. Indien de concentratie van de synthetische polymeermicrodeeltjes waarop deze vermelding betrekking heeft, niet met behulp van de beschikbare analysemethoden of de begeleidende documentatie kan worden vastgesteld om na te gaan of aan de in punt 1 bedoelde concentratiegrens wordt voldaan, worden alleen deeltjes van ten minste de volgende grootte in aanmerking genomen:
a) 0,1 μm voor elke afmeting, voor deeltjes waarvan alle afmetingen gelijk zijn aan of kleiner zijn dan 5 mm;
b) 0,3 μm in de lengte, voor deeltjes met een lengte gelijk aan of kleiner dan 15 mm en een lengte-diameterverhouding van meer dan 3.
4. Punt 1 is niet van toepassing op het in de handel brengen van:
a) ►C14 synthetische polymeermicrodeeltjes, als zodanig of in mengsels, bestemd om te worden gebruikt op industrielocaties; ◄ ►M85
b) “geneesmiddelen” zoals gedefinieerd in Richtlijn 2001/83/EG+ of “diergeneesmiddelen” zoals gedefinieerd in Verordening (EU) 2019/6; (*25) ◄
c) EU-bemestingsproducten die binnen het toepassingsgebied van Verordening (EU) 2019/1009 van het Europees Parlement en de Raad (*25) vallen;
d) levensmiddelenadditieven die binnen het toepassingsgebied van Verordening (EG) nr. 1333/2008 van het Europees Parlement en de Raad (*26) vallen;
e) hulpmiddelen voor in-vitrodiagnostiek, met inbegrip van hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/746 van het Europees Parlement en de Raad (*27) vallen;
f) levensmiddelen in de zin van artikel 2 van Verordening (EG) nr. 178/2002 die niet onder punt d) van dit punt vallen, en diervoeders zoals gedefinieerd in artikel 3, punt 4, van die verordening; ►M85
g) synthetische polymeermicrodeeltjes, als zodanig of in mengsels, voor gebruik in onderzoek en ontwikkeling gericht op producten en procedés, in hoeveelheden van 1 ton per jaar of minder; ◄
5. ►C14 Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels: ◄
a) synthetische polymeermicrodeeltjes die met technische middelen zijn ingesloten, zodat het vrijkomen ervan in het milieu bij gebruik overeenkomstig de gebruiksaanwijzing tijdens het beoogde eindgebruik worden voorkomen;
b) synthetische polymeermicrodeeltjes waarvan de fysische eigenschappen tijdens het beoogde eindgebruik permanent zodanig zijn gewijzigd dat het polymeer niet langer onder het toepassingsgebied van deze vermelding valt;
```

### eu-reach-regulation-1907-2006 p-e33c728e8a70ef1a66119cc8 (cited by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

```text
c) synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen.
6. Punt 1 is als volgt van toepassing op de volgende vormen van gebruik:
a) met ingang van 17 oktober 2029 voor synthetische polymeermicrodeeltjes voor gebruik bij de inkapseling van geurstoffen;
b) met ingang van 17 oktober 2027 voor “producten die worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), a), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder punt a) hierboven vallen of synthetische polymeermicrodeeltjes bevatten voor gebruik als schuurmiddel, d.w.z. om mee te exfoliëren, te polijsten of schoon te maken (“microkorrels”);
c) met ingang van 17 oktober 2035 voor lipproducten zoals gedefinieerd in punt 1), e), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, nagelproducten zoals gedefinieerd in punt 1), g), van de inleiding bij de bijlagen II tot en met VI bij die verordening, en make-upproducten die binnen het toepassingsgebied van die verordening vallen, tenzij die producten onder de punten a) of b) hierboven vallen of microkorrels bevatten;
d) met ingang van 17 oktober 2029 voor “producten die niet worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), b), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder de punten a) of c) hierboven vallen;
e) met ingang van 17 oktober 2028 voor detergentia, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EG) nr. 648/2004, boenwas, poetsmiddelen en luchtverzorgingsproducten, tenzij die producten onder punt a) hierboven vallen of microkorrels bevatten;
f) met ingang van 17 oktober 2029 voor “hulpmiddelen” binnen het toepassingsgebied van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (*28), tenzij die hulpmiddelen microkorrels bevatten;
g) met ingang van 17 oktober 2028 voor “bemestingsproducten”, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/1009, die niet binnen het toepassingsgebied van die verordening vallen;
h) met ingang van 17 oktober 2031 voor gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad (*29) en zaden die met dergelijke middelen zijn behandeld, en voor biociden zoals gedefinieerd in artikel 3, lid 1, punt a), van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23);
i) met ingang van 17 oktober 2028 voor producten voor landbouw- en tuinbouwtoepassingen die niet onder de punten g) of h) vallen;
j) met ingang van 17 oktober 2031 voor granulaat voor gebruik op synthetische sportvelden en -vloeren.
7. Met ingang van 17 oktober 2025 verstrekken leveranciers van synthetische polymeermicrodeeltjes als bedoeld in punt 4, a), de volgende informatie:
a) aanwijzingen voor het gebruik en de verwijdering waarin aan industriële downstreamgebruikers wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen;
b) de volgende verklaring: “De geleverde synthetische polymeermicrodeeltjes zijn onderworpen aan de voorwaarden zoals vastgesteld in vermelding 78 van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad.”;
c) de informatie over de hoeveelheid of, in voorkomend geval, de concentratie van synthetische polymeermicrodeeltjes in de stof of het mengsel;
d) algemene informatie over de identiteit van de polymeren in de stof of het mengsel die fabrikanten, industriële downstreamgebruikers en andere leveranciers in staat stelt te voldoen aan hun verplichtingen uit hoofde van de punten 11 en 12.
8. Met ingang van 17 oktober 2026 voor leveranciers van de in punt 4, e), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, en met ingang van 17 oktober 2025 voor leveranciers van de in punt 4, d), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten, verstrekken de genoemde leveranciers aanwijzingen voor het gebruik en de verwijdering waarin aan professionele gebruikers en het grote publiek wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen.
9. Van 17 oktober 2031 tot 16 oktober 2035 verstrekken leveranciers van de in punt 6, c), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, de volgende verklaring: “Dit product bevat microplastics.”. Op producten die vóór 17 oktober 2031 in de handel zijn gebracht, hoeft die verklaring echter niet te worden weergegeven tot 17 december 2031.
10. De tekst of de pictogrammen worden aangebracht op het etiket, de verpakking of de bijsluiter van de producten die synthetische polymeermicrodeeltjes bevatten of, wat de informatie in lid 7 betreft, op het veiligheidsinformatieblad. Naast de tekst of pictogrammen kunnen leveranciers een digitaal instrument aanbieden dat toegang geeft tot een elektronische versie van die informatie.
```

### eu-reach-regulation-1907-2006 p-27ef2485901c509918e177bb (cited by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

```text
Indien overeenkomstig de punten 7, 8 en 9 aanwijzingen voor het gebruik en de verwijdering worden verstrekt in de vorm van een tekst, moeten deze worden opgesteld in de officiële talen van de lidstaten waar de stof of het mengsel in de handel wordt gebracht, tenzij de betrokken lidstaten anders bepalen.
11. Met ingang van 2026, voor fabrikanten en industriële downstreamgebruikers van synthetische polymeermicrodeeltjes in de vorm van pellets, vlokken en poeders die als grondstof voor de productie van kunststoffen op industrielocaties worden gebruikt, en, met ingang van 2027, voor andere fabrikanten van synthetische polymeermicrodeeltjes en andere industriële downstreamgebruikers die synthetische polymeermicrodeeltjes op industrielocaties gebruiken, dienen de genoemde fabrikanten uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van het gebruik van synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar;
b) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, algemene informatie over de identiteit van de gebruikte polymeren;
c) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, a), vastgestelde afwijking.
12. Met ingang van 2027 dienen leveranciers van de in punt 4, b), d) en e), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten en die voor het eerst in de handel worden gebracht voor professionele gebruikers en het grote publiek, uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar in de handel zijn gebracht;
b) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, algemene informatie over de identiteit van de polymeren die in het voorafgaande kalenderjaar in de handel zijn gebracht;
c) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, b), d) of e), of punt 5, a), b) of c), vastgestelde afwijking of afwijkingen.
13. Het Agentschap stelt de krachtens de punten 11 en 12 ingediende informatie ter beschikking van de lidstaten.
14. Fabrikanten en industriële downstreamgebruikers van producten die synthetische polymeermicrodeeltjes bevatten, verstrekken aan de bevoegde autoriteiten op hun verzoek specifieke informatie over de identiteit van de polymeren die onder deze vermelding vallen en over de functie van die polymeren in de producten. De specifieke informatie over de identiteit van de polymeren moet toereikend zijn om polymeren ondubbelzinnig te identificeren en omvat ten minste de in de punten 2.1 tot en met 2.2.3 en de punten 2.3.5, 2.3.6 en 2.3.7 van bijlage VI bedoelde informatie bevatten, indien van toepassing.
Indien de informatie niet beschikbaar is voor industriële downstreamgebruikers, vragen zij deze binnen zeven dagen na ontvangst van het verzoek van de bevoegde autoriteiten op bij hun leverancier en stellen zij de autoriteiten onverwijld in kennis van het feit dat zij de informatie hebben opgevraagd.
Na ontvangst van het in de tweede alinea bedoelde verzoek verstrekken de leveranciers de gevraagde informatie binnen 30 dagen aan de industriële downstreamgebruiker of rechtstreeks aan de bevoegde autoriteit die erom had verzocht.
Wanneer de leverancier de informatie aan de industriële downstreamgebruiker verstrekt, zendt de industriële downstreamgebruiker die informatie onverwijld door naar de bevoegde autoriteiten.
Wanneer de leverancier de informatie rechtstreeks aan de autoriteiten verstrekt, stelt hij de betrokken industriële downstreamgebruiker daarvan onverwijld in kennis.
15. Fabrikanten, importeurs en industriële downstreamgebruikers van producten die polymeren bevatten waarvan wordt beweerd dat zij wegens de afbreekbaarheid of oplosbaarheid ervan zijn uitgesloten van de indeling als synthetische polymeermicrodeeltjes, verstrekken de bevoegde autoriteiten op hun verzoek onverwijld informatie waaruit blijkt dat die polymeren afbreekbaar zijn overeenkomstig aanhangsel 15 of oplosbaar zijn overeenkomstig aanhangsel 16, naargelang het geval.
16. Punt 1 is niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes, als zodanig of in mengsels, die vóór 17 oktober 2023 in de handel zijn gebracht.
De eerste alinea is echter niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes voor de in punt 6 vermelde toepassingen.
```

### eu-reach-regulation-1907-2006 p-0e4b6e673b317d4aebb66fb7 (context by lk-5eceb366-1c86-4584-b193-6185e497f7e6)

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

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (context by lk-e3d1db20-1294-4f85-87fb-b8797cb21f32, lk-f7738340-e560-4d7a-9232-113c839d0115)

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

### eu-reach-regulation-1907-2006 p-ca5978705e2a22911784e130 (cited by lk-e3d1db20-1294-4f85-87fb-b8797cb21f32, lk-f7738340-e560-4d7a-9232-113c839d0115)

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

### eu-reach-regulation-1907-2006 p-5cdce40254c4a95eda91574f (cited by lk-e3d1db20-1294-4f85-87fb-b8797cb21f32, lk-f7738340-e560-4d7a-9232-113c839d0115)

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

### eu-reach-regulation-1907-2006 p-b24307b2de743611584f52ee (cited by lk-e3d1db20-1294-4f85-87fb-b8797cb21f32, lk-f7738340-e560-4d7a-9232-113c839d0115)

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

### eu-reach-regulation-1907-2006 p-9230ea8aaa0ab57b0dd1e4da (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb01)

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

### eu-reach-regulation-1907-2006 p-eed0b9c2e83f3cc98f37b5e9 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb01)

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

### eu-reach-regulation-1907-2006 p-ac7168becfea829ecca298e4 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb01)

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

### eu-reach-regulation-1907-2006 p-5c7a6b0b5a2585121cf54f8d (cited by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
— specifieke nationale codesystemen (indien van toepassing);
— veiligheid door gedrag;
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid;
b) opleiding op een middelhoog niveau, met inbegrip van onlineopleiding, over:
— aanvullende gedragsgerelateerde aspecten;
— onderhoud;
— veranderingsmanagement;
— evaluatie van bestaande veiligheidsvoorschriften;
— het verband tussen de gekozen toepassing en de risico’s;
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid;
c) opleiding op een hoger niveau, met inbegrip van onlineopleiding, over:
— alle benodigde aanvullende certificering voor de behandelde specifieke toepassingen;
— spuiten buiten een spuitcabine;
— open hantering van hete of warme formuleringen (> 45 °C);
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid.
6. De opleiding moet voldoen aan de eisen van de lidstaat waar de industriële of beroepsmatige gebruiker(s) actief is/zijn. De lidstaten mogen hun eigen nationale voorschriften betreffende het gebruik van de stoffen of mengsels toepassen of blijven toepassen mits aan de in de punten 4 en 5 vastgestelde minimumvoorschriften wordt voldaan.
7. De in punt 2, onder b), genoemde leverancier zorgt ervoor dat de ontvangers opleidingsmateriaal en cursussen overeenkomstig de punten 4 en 5 krijgen in een officiële taal van de lidstaat waar de stof(fen) of het/de mengsel(s) worden geleverd. De opleiding is afgestemd op de specifieke kenmerken van de geleverde producten, waaronder de samenstelling, de verpakking en het ontwerp daarvan.
8. Het succesvol voltooien van de in de punten 4 en 5 bedoelde opleiding moet door de werkgever of de zelfstandige worden gedocumenteerd. De opleiding wordt ten minste om de vijf jaar vernieuwd.
9. De lidstaten nemen in hun verslagen uit hoofde van artikel 117, lid 1, de volgende informatie op:
a) alle eventueel door hen gestelde opleidingseisen en andere risicobeheersmaatregelen in verband met het industrieel en beroepsmatig gebruik van diisocyanaten waarin de nationale wetgeving voorziet;
```

### eu-reach-regulation-1907-2006 p-47766ef72cf4b5a7667e94d4 (context by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
b) het jaarlijkse aantal gemelde en erkende, aan diisocyanaten gerelateerde gevallen van beroepsastma en van beroepsaandoeningen van de luchtwegen en de huid;
c) de nationale grenzen voor beroepsmatige blootstelling voor diisocyanaten, in voorkomend geval;
d) informatie over handhavingsactiviteiten met betrekking tot deze beperking.
10. Deze beperking geldt onverminderd andere wetgeving van de Unie inzake de bescherming van de veiligheid en de gezondheid van werknemers op de werkplek.
▼M60
75.
Stoffen die:
a) in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn ingedeeld:
— als kankerverwekkende stof, categorie 1A, 1B of 2, of mutageen voor geslachtscellen, categorie 1A, 1B of 2, behalve als de indeling van die stoffen uitsluitend is gebaseerd op de gevolgen van blootstelling door inademing;
— als voor de voortplanting giftig, categorie 1A, 1B of 2, behalve als de indeling van die stoffen uitsluitend is gebaseerd op de gevolgen van blootstelling door inademing;
— als huidallergeen van categorie 1, 1A of 1B;
— als bijtend voor de huid categorie 1, 1A, 1B of 1C, of irriterend voor de huid, categorie 2;
— wegens ernstig oogletsel, categorie 1 of irriterend voor de ogen, categorie 2, en/of
b) in bijlage II bij Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad (*22) zijn opgenomen, en/of
c) met een voorwaarde in ten minste een van de kolommen g, h en i van de tabel in bijlage IV bij Verordening (EG) nr. 1223/2009 zijn opgenomen, en/of
d) in aanhangsel 13 bij deze bijlage zijn genoemd.
De aanvullende voorschriften in de punten 7 en 8 van kolom 2 van deze vermelding zijn van toepassing op alle voor tatoeagedoeleinden te gebruiken mengsels, ongeacht of zij een stof bevatten die onder a) tot en met d) van deze vermelding valt.
1. Mogen niet in de handel worden gebracht in mengsels voor tatoeagedoeleinden, en mengsels die dergelijke stoffen bevatten, mogen niet voor tatoeagedoeleinden worden gebruikt na 4 januari 2022 indien de stof(fen) in kwestie aanwezig is(zijn) of indien de volgende omstandigheden zich voordoen:
a) in het geval van een stof die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 is ingedeeld als kankerverwekkende stof van categorie 1A, 1B of 2, of als voor geslachtscellen mutagene stof van categorie 1A, 1B of 2, de concentratie van die stof in het mengsel gelijk is aan of groter is dan 0,00005 gewichtspercent;
b) in het geval van een stof die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 is ingedeeld als giftig voor de voortplanting, categorie 1A, 1B of 2, de concentratie van die stof in het mengsel gelijk is aan of groter is dan 0,001 gewichtspercent;
```

### wellbeing-at-work-code-2017 p-44eaf19339b2822e6b3f6a27 (context by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
Art. VI.1-26. De werkgever draagt er zorg voor dat informatie over noodmaatregelen terzake van gevaarlijke chemische agentia beschikbaar is.
De interne en externe diensten die bij ongevallen en noodsituaties optreden ontvangen een afschrift van deze informatie, die is vastgesteld in een document, dat deel uitmaakt van het noodplan.
Deze informatie omvat :
1� voorafgaande melding van relevante gevaren van de werkzaamheid, maatregelen voor het vaststellen van gevaren, voorzorgsmaatregelen en ter zake doende procedures, zodat de nooddiensten hun eigen procedures om in te grijpen en voorzorgsmaatregelen kunnen voorbereiden en
2� alle beschikbare informatie over specifieke gevaren die ontstaan of vermoedelijk zullen ontstaan bij een ongeval of noodsituatie, met inbegrip van informatie over procedures die overeenkomstig de artikelen VI.1-21 tot VI.1-26 zijn vastgesteld.
HOOFDSTUK VI. Informatie en opleiding van de werknemers
```

### wellbeing-at-work-code-2017 p-b57d005042e78362282c4565 (cited by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
Art. VI.1-27.De werkgever draagt er zorg voor dat het Comit� en de betrokken werknemers worden voorzien van :
1� de overeenkomstig artikel VI.1-6 tot VI.1-10 verkregen gegevens, en dat ze opnieuw op de hoogte worden gebracht telkens wanneer een verandering op de arbeidsplaats een wijziging van die gegevens ten gevolge heeft;
2� informatie over gevaarlijke chemische agentia op de arbeidsplaats, zoals hun identiteit en de plaats waar ze zich bevinden, de risico's voor [2 het welzijn]2, desbetreffende grenswaarden voor beroepsmatige blootstelling en andere wettelijke bepalingen;
3� opleiding en informatie over passende voorzorgsmaatregelen en over maatregelen om zichzelf en de andere werknemers op de arbeidsplaats te beschermen;
4� toegang tot elk veiligheidsinformatieblad bedoeld in artikel 31 van Verordening (EG) nr. 1907/2006, in het koninklijk besluit van 7 september 2012 tot vaststelling van de taal op het etiket en op het veiligheidsinformatieblad van stoffen en mengsels, en tot aanwijzing van het Nationaal Centrum ter voorkoming en behandeling van intoxicaties als orgaan bedoeld in artikel 45 van Verordening (EG) nr. 1272/2008, en tot de informatie bedoeld in artikel 7 van de wet van 21 december 1998 betreffende de productnormen ter bevordering van duurzame productie- en consumptiepatronen en ter bescherming van het leefmilieu, de volksgezondheid en de werknemers, en verkregen van de leverancier. Op eenvoudig verzoek van de werknemersvertegenwoordigers in het Comit� wordt hen hiervan een afschrift bezorgd;
5� het verslag van de metingen bedoeld in artikel VI.1-57.
Deze voorlichting :
1� wordt verstrekt op een wijze die past bij de uitslag van de in de artikelen VI.1-6 tot VI.1-10 bedoelde risicoanalyse : van mondelinge communicatie tot individueel onderricht en opleiding, ondersteund met schriftelijke informatie, afhankelijk van de aard en de omvang van het risico dat is gebleken bij de in voornoemde bepalingen voorgeschreven risicoanalyse;
2� wordt steeds aangepast aan gewijzigde omstandigheden.
[1 Voor diisocyanaten moet de opleiding eveneens voldoen aan de eisen, opgenomen in bijlage XVII bij Verordening (EG) nr. 1907/2006.]1
----------
(1)<KB 2023-11-16/13, art. 5, 026; Inwerkingtreding : 14-12-2023>
(2)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-bab7fd6afb7948387b197b1b (context by lk-f7738340-e560-4d7a-9232-113c839d0115)

```text
Art. VI.1-28.Wanneer recipi�nten en leidingen voor op de arbeidsplaats gebruikte gevaarlijke chemische agentia niet zijn voorzien van veiligheidsaanduidingen overeenkomstig Verordening (EG) nr. 1272/2008, dan zorgt de werkgever ervoor dat onverminderd de afwijkingen die in bovengenoemde wetgeving zijn voorzien, de inhoud van deze recipi�nten en leidingen, samen met de aard van die inhoud en daarmee verband houdende gevaren, duidelijk aangeduid worden door middel van een eensluidende veiligheidsaanduiding als deze voorzien in de voornoemde verordening.
Voor vaste tanks met een inhoud van meer dan 500 liter wordt hieraan voldaan wanneer aan iedere aftapinrichting een etiket aangebracht is met de naam van de stof of het mengsel, het gevarenpictogram, de gevarenaanduidingen (H-zinnen) en de veiligheidsaanbevelingen (P-zinnen).
Voor laboratoriumglaswerk wordt hieraan voldaan wanneer het gemarkeerd wordt op een zodanige manier dat informatie over de inhoud en de eventuele gevaren ervan onmiddellijk beschikbaar is voor de werknemers.
HOOFDSTUK VII. - Verbodsbepalingen
```

### eu-reach-regulation-1907-2006 p-844b6dc5e3cf6223ca5e45b9 (context by lk-fd40c0dd-b350-47bb-a938-c0045cc4c4a9)

```text
(Een complexe verzameling koolwaterstoffen, verkregen als de in solvent onoplosbare fractie van solventraffinering van een residu met behulp van een polair organisch solvent zoals fenol of furfural. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-459-00-4
265-101-6
64742-01-4
L
Destillaten (aardolie), met klei behandelde zware paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-460-00-X
265-137-2
64742-36-5
L
Destillaten (aardolie), met klei behandelde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-461-00-5
265-138-8
64742-37-6
L
Residuoliën (aardolie), met klei behandeld; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door behandeling van een residu-olie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces om sporen van polaire verbindingen en aanwezige onzuiverheden te verwijderen. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-462-00-0
```


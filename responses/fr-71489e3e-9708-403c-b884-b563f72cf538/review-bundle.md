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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-02184638-04e6-420b-9169-c16ce20bef39

- inputSha256: `2e193964341419136d66bd64679b3946afa1603d91cab490c20e5d1122be8b5b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (context), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (cited), eu-reach-regulation-1907-2006/p-593c7573af2755d518f22e1a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-02184638-04e6-420b-9169-c16ce20bef39","kind":"obligation","title":"REACH Annex XVII entry 65: cellulose insulation supplier loading information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"Een leverancier van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet de ontvanger of consument op de hoogte stellen van de maximaal toelaatbare belasting van het isolerende mengsel van cellulose, uitgedrukt in dikte en densiteit."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"Bij wijze van uitzondering is punt 1 niet van toepassing op het in de handel brengen van isolerende mengsels van cellulose die uitsluitend bestemd zijn voor de productie van isolerende voorwerpen van cellulose, of op het gebruik van die mengsels bij de productie van isolerende voorwerpen van cellulose."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1caf7eecb6d46ad9688eff62","quote":"Mogen na 14 juli 2018 niet meer in de handel worden gebracht of worden gebruikt in isolerende mengsels van cellulose of isolerende voorwerpen van cellulose"}],"actor":{"text":"Supplier of a cellulose insulation mixture containing inorganic ammonium salts.","evidenceIds":["e1"]},"action":{"text":"Tell the recipient or consumer the maximum permitted loading expressed as thickness and density.","evidenceIds":["e1"]},"exceptions":[{"text":"Point 1 does not apply to mixtures exclusively intended for manufacture of cellulose insulating articles or their use in such manufacture.","evidenceIds":["e2"]}],"limitations":["Entry 65 points 1–2. Relevant to product documentation and supplier evidence; verify the applicable product and test report.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-07-15","evidenceIds":["e3","e1","e2"],"note":"First day after 14 July 2018, the date in point 1 of entry 65 after which the restriction applies generally. The supplier's information duty stands in the same point and has no date of its own, so it may have applied earlier: Regulation (EU) 2016/1017, which introduced the entry, is not archived. Under point 3, points 1 and 2 applied earlier in Member States with approved provisional national measures."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-03c3850a-79e4-437e-bb3d-23c42d7f0580

- inputSha256: `78f7c1a4197ef56ece2dba82536b5189006e4ee02adb8d10833e60bacbaf1f77`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (cited), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580","kind":"prohibition","title":"REACH Annex XVII entry 82, paragraph 1: from 23 October 2030 PFAS must not be placed on the market or used in firefighting foam at 1 mg/l or more for the sum of all PFAS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"82. Per- en polyfluoralkylstoffen (PFAS), gedefinieerd als: stoffen die ten minste één volledig gefluoreerd methyl- (CF3) of methyleen- (CF2) koolstofatoom bevatten (zonder eraan gebonden H/Cl/Br/I)."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"b) “blusschuim”: elk mengsel voor de bestrijding van branden met schuim, met inbegrip van, maar niet beperkt tot, brandbestrijdingsschuimconcentraten en -oplossingen voor de productie van schuim;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"2. Lid 1 is niet van toepassing op:\na) ►C15 perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen; ◄\nb) ►C15 lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14 PFCA’s), met inbegrip van zouten daarvan en alle combinaties van deze producten, waarvoor een beperking geldt op grond van vermelding 68; ◄\nc) undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"3. Bij het bepalen van de concentratie van de som van alle PFAS worden de stoffen waarop de afwijking van lid 2 van toepassing is, in de bepaling opgenomen."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"4. In afwijking van lid 1 mag de concentratie van PFAS in fluorvrij blusschuim afkomstig van de volgens de beste beschikbare technieken gereinigde apparatuur, met uitzondering van draagbare blustoestellen, niet hoger zijn dan 50 mg/l voor de som van alle PFAS."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 oktober 2035 in blusschuim voor:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"a) tot en met 23 april 2027 voor:"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 31 december 2030 in draagbare blustoestellen;"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 23 oktober 2035 voor de in lid 5, punt c), vermelde gevallen."},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."}],"actor":{"text":"Anyone who places PFAS in firefighting foam on the market or uses it","evidenceIds":["e1"]},"action":{"text":"Must not place PFAS on the market or use them in firefighting foam in a concentration of 1 mg/l or more for the sum of all PFAS.","evidenceIds":["e1"]},"conditions":[{"text":"PFAS: substances that contain at least one fully fluorinated methyl (CF3) or methylene (CF2) carbon atom, without H, Cl, Br or I attached to it.","evidenceIds":["e2"]},{"text":"Firefighting foam: any mixture for fighting fires with foam, including foam concentrates and solutions for producing foam (paragraph 11(b)).","evidenceIds":["e3"]}],"exceptions":[{"text":"Paragraph 1 does not apply to substances regulated elsewhere: PFOS, PFOA and PFHxS with their salts and related compounds listed in Annex I to Regulation (EU) 2019/1021; C9-C14 PFCAs with their salts and combinations restricted under entry 68; and PFHxA with its salts and related substances for uses restricted under entry 79. These substances still count when the sum of all PFAS is determined (paragraph 3).","evidenceIds":["e4","e5"]},{"text":"Paragraph 4: fluorine-free foam from equipment that was cleaned according to the best available techniques, except portable extinguishers, may contain PFAS up to 50 mg/l for the sum of all PFAS.","evidenceIds":["e6"]},{"text":"Paragraph 5 has dated derogations for placing on the market (portable extinguishers; until 23 October 2035 inclusive for listed sites and vessels), and paragraph 6 dated derogations for use (point (a) until 23 April 2027, portable extinguishers until 31 December 2030, and the cases of paragraph 5(c) until 23 October 2035, each inclusive).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Article 67(1): the restrictions of Annex XVII do not apply to manufacture, placing on the market or use of a substance in scientific research and development.","evidenceIds":["e15"]}],"timing":[{"text":"From 23 October 2030.","evidenceIds":["e1"]}],"quantities":[{"text":"Sum of all PFAS of 1 mg/l or more in the firefighting foam. Below that concentration the entry does not apply; an unknown concentration does not show that the foam is outside it.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: the legal effect of derogations that end before 23 October 2030. The general prohibition in paragraph 1 starts only on that date, while several derogations in paragraphs 5 and 6 end earlier (23 October 2026 and 23 April 2027). Read literally, paragraph 1 does not yet prohibit the activity in between; read by the purpose of a dated derogation, the activity would already have to stop at the end date. The archived text does not settle this. Do not infer from the date of 23 October 2030 that the activity is still permitted after the earlier end date.","The derogations for portable extinguishers have their own records: lk-2e436e67-e4bb-489c-a2c0-205d97b60746 (placing on the market) and lk-5596f916-b0d7-4e74-a871-537807035b73 (use). The derogations of paragraphs 5(c), 6(a) and 6(c), the conditions of use from 23 October 2026 in paragraph 7 and the labelling rules of paragraphs 8 to 10 are not worked out here.","Read in the archived Dutch consolidation of Regulation (EC) No 1907/2006 only; the English wording is a translation. The authentic text and the recitals of Regulation (EU) 2025/1988, which introduced the entry, are not archived. Belgian provisions were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5686ab17-d190-4e42-a335-0be939870caf","evidenceIds":["e1"],"note":"General prohibition of paragraph 1, split from the composite record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2030-10-23","evidenceIds":["e1"],"note":"Future start: paragraph 1 of entry 82 prohibits placing on the market and use from 23 October 2030. The derogations in paragraphs 5 and 6 have their own end dates, some of them earlier; their effect before 23 October 2030 is unclear, as the record states."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234

- inputSha256: `ca8dc76879349e42bd6408420ca9723c181693af15ab2ad1967acc7b8cca2bd9`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-687c240e00982f442c81be8f (cited), eu-reach-regulation-1907-2006/p-f4a2eef3daa1605daeeef493 (cited), eu-reach-regulation-1907-2006/p-190658e8f7d7a0c97aad37f7 (context), eu-reach-regulation-1907-2006/p-e571e655b5e613a0a76d0342 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234","kind":"deadline","title":"REACH Article 39(2) — downstream-user Article 38 deadline","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4a2eef3daa1605daeeef493","quote":"Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c)."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user receiving a registration number via a supplier safety data sheet.","evidenceIds":["e1"]},"action":{"text":"Comply with Article 38 reporting requirements where applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Receipt of registration number communicated in the supplier safety data sheet.","evidenceIds":["e1"]}],"exceptions":[{"text":"Article 38(5): reporting under paragraphs 1–4 is not required for a substance, on its own or in a mixture, used in quantities strictly below one tonne per year for the particular use, unless the downstream user relies on Article 37(4)(c). This exception does not itself create a reporting trigger.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Within six months of receipt.","evidenceIds":["e1"]}],"quantities":[{"text":"Less than one tonne of the substance per year for the particular use; exactly one tonne is outside this exemption. Distinguish from the total annual use test in Article 37(4)(c).","evidenceIds":["e2","e3"]}],"limitations":["The six-month period after receipt of the registration number applies only to obligations triggered under Article 38; it does not restart for later changes to previously reported information (Article 38(3)).","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e2","e4","e5","e6","e7"],"note":"Latest start among the parts: the word \"mixture\" in REACH Art. 38(5), which Art. 57 of Regulation (EC) No 1272/2008 put in place of \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62 of Regulation (EC) No 1272/2008). Art. 38 and 39 are in Title V of REACH, which applies since 1 June 2008 (Art. 141(2)); the same rule applied from then with the earlier word."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94

- inputSha256: `aa178e2ea8941972e91ed5464abbfc567e8445e456e17e70cc8938329701b0b4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-cb2becad2c0a1f877a0eb532 (context), eu-reach-regulation-1907-2006/p-d551cd1f36c9232f749b1a78 (cited), eu-reach-regulation-1907-2006/p-db1344ddf3a428cd05580779 (context), eu-reach-regulation-1907-2006/p-78d4d2b4df4ebddfb46e03bc (context), eu-reach-regulation-1907-2006/p-7d95b8eb8cf9320e142e1339 (cited), eu-reach-regulation-1907-2006/p-757e5bb6dc1bc47834d23ac2 (context), eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context), eu-reach-regulation-1907-2006/p-4f617aa86353f6ff4884692a (cited), eu-reach-regulation-1907-2006/p-4a30529ddeccbbec885d2272 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94","kind":"obligation","title":"REACH Article 33(1): article suppliers give professional recipients safe-use information on listed substances above 0.1%","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d551cd1f36c9232f749b1a78","quote":"Elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, verstrekt de afnemer van het voorwerp voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7d95b8eb8cf9320e142e1339","quote":"De procedure van de leden 2 tot en met 10 van dit artikel wordt toegepast voor de vaststelling van stoffen die aan de criteria van artikel 57 voldoen en voor de opstelling van een lijst van stoffen die in aanmerking komen om uiteindelijk in bijlage XIV te worden opgenomen."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4f617aa86353f6ff4884692a","quote":"„voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door de chemische samenstelling;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Supplier of an article: a producer or importer of an article, a distributor or another actor in the supply chain placing an article on the market.","evidenceIds":["e1","e4"]},"action":{"text":"Must provide the recipient of the article with sufficient information, available to the supplier, to allow safe use of the article, including at least the name of the substance.","evidenceIds":["e1"]},"conditions":[{"text":"The article contains a substance that meets the criteria of Article 57 and is identified in accordance with Article 59(1), the procedure for identifying such substances and establishing the candidate list for Annex XIV.","evidenceIds":["e1","e2"]},{"text":"Article means an object which during production is given a special shape, surface or design which determines its function to a greater degree than its chemical composition.","evidenceIds":["e3"]},{"text":"Recipient of the article means an industrial or professional user, or a distributor, to whom an article is supplied; consumers are not recipients. No request is needed.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Concentration above 0.1% weight by weight (w/w); exactly 0.1% does not meet this threshold.","evidenceIds":["e1"]}],"limitations":["Denominator not settled here: the archived text does not say whether, for a complex product assembled from several articles, the 0.1% is measured per constituent article or on the whole product. An independent reviewer reports that the Court of Justice (C-106/14, 10 September 2015) decided for each constituent article that keeps its status as an article. That judgment is not in the archive, so this record does not state it as a verified rule; until it is archived and checked, a result based on total product weight should not be treated as proof that the duty does not apply.","The archived Dutch wording links Article 59(1) to the measured concentration; Article 59(1) itself is about identifying the substances and the list, and the record reads it that way. The authoritative language versions and the current Candidate List were not checked. Consumer requests fall under Article 33(2).","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2","e6","e7"],"note":"Latest start among the parts: Art. 33(1) of REACH is in Title IV, which is not in the list of deferred titles and so started on 1 June 2007 (Art. 141(1)), but it depends on substances identified under Art. 59(1), in Title VII, which applies since 1 June 2008 (Art. 141(2)). The duty bites for a substance only once that substance is on the list. The criteria in Art. 57, to which the rule refers, were amended later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0aa1060a-f6ac-4a46-8091-78a2a691e91c

- inputSha256: `65c7042e5744b10c035c502885e1565b5c11f0c3ade8af5dcbc22e5f0fe82f30`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-b4224420f6ce9f66bd090de3 (context), eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (cited), eu-reach-regulation-1907-2006/p-ca5978705e2a22911784e130 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0aa1060a-f6ac-4a46-8091-78a2a691e91c","kind":"obligation","title":"REACH Annex XVII entry 71: NMP worker-exposure risk management","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e8f7c5027fe3de318d2941c2","quote":"Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e8f7c5027fe3de318d2941c2","quote":"In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e8f7c5027fe3de318d2941c2","quote":"afgeleide doses zonder effect (DNEL's) voor blootstelling van werknemers van 14,4 mg/m3 voor blootstelling via inademing en 4,8 mg/kg/dag bij dermale blootstelling"}],"actor":{"text":"NMP manufacturers and downstream users.","evidenceIds":["e1"]},"action":{"text":"Implement suitable risk management measures and operational conditions ensuring worker exposure below the point 1 DNELs.","evidenceIds":["e1"]},"conditions":[{"text":"NMP as such or in mixtures at concentrations at least 0.3%.","evidenceIds":["e1"]}],"timing":[{"text":"General application after 9 May 2020.","evidenceIds":["e1"]},{"text":"For use as a solvent or reactive substance in cable coating, the requirements apply from 9 May 2024; this transition has elapsed.","evidenceIds":["e2"]}],"quantities":[{"text":"Worker exposure must be strictly below 14.4 mg/m³ by inhalation and 4.8 mg/kg/day dermally.","evidenceIds":["e1","e3"]}],"limitations":["Entry 71 points 1–3. The DNELs are worker-exposure limits used by the restriction, not the mixture concentration threshold. Verified NMP concentration below 0.3% is outside this trigger, not a general declaration of safety. Check product SDS and national worker exposure requirements; no universal solvent ban.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-09","evidenceIds":["e2","e1"],"note":"Latest start among the parts: the obligations apply since 9 May 2024 to use as a solvent or reactive substance in cable coating (entry 71, point 3). For all other uses in this record they apply after 9 May 2020 (point 2), so the general rule had already applied for four years."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a

- inputSha256: `031f3beb861ff91b72fa3fd61f05d4418d1e4bde0632e1d966dbfeeb032325d9`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-692f602701e8a677534ade7b (context), eu-driving-times-regulation-561-2006/p-d4f7fe687f7fd7a1768902ed (cited), eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a","kind":"threshold","title":"Weekly and two-week driving time","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d4f7fe687f7fd7a1768902ed","quote":"De wekelijkse rijtijd mag niet meer bedragen dan 56 uur, waarbij de maximale wekelijkse arbeidstijd als gedefinieerd in Richtlijn 2002/15/EG niet mag worden overschreden."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d4f7fe687f7fd7a1768902ed","quote":"De totale bij elkaar opgetelde rijtijd gedurende twee opeenvolgende weken mag niet meer bedragen dan 90 uur."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"Driver subject to the regulation","evidenceIds":["e1","e2"]},"action":{"text":"Keep driving within weekly and two-week limits, without exceeding working-time limit.","evidenceIds":["e1","e2"]},"timing":[{"text":"Maximum 56 hours per week and 90 hours over two consecutive weeks.","evidenceIds":["e1","e2"]}],"limitations":["Check Articles 2–3, Belgian Article 13 derogations, AETR and later amendments; driving time is distinct from working time. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-11","evidenceIds":["e3"],"note":"Art. 29 of Regulation (EC) No 561/2006 brings the Regulation into force on 11 April 2007; Art. 6(2) and (3) is not among the exceptions. The consolidation marks the quoted text as original text of 2006 (▼B). The older Regulation (EEC) No 3820/85 may have held a similar rule before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0c129510-b685-4d54-bd99-046fb6dbce6a

- inputSha256: `803e2f9a500f55ffc3046fbae57e4187754419343c067da431158c916a25fa96`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ef6554e9eb4b976cda3379ce (context), eu-reach-regulation-1907-2006/p-877766a5e384e0be0e108368 (cited), eu-reach-regulation-1907-2006/p-6fe7ddde8f96b244b6412dec (cited), eu-reach-regulation-1907-2006/p-c64b487f6aa3e2dfa6dba707 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c129510-b685-4d54-bd99-046fb6dbce6a","kind":"prohibition","title":"REACH Annex XVII entry 59(1)(c): professional users may not use paint strippers with 0.1% dichloromethane or more, unless the Member State where they work allows it","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-877766a5e384e0be0e108368","quote":"Verfafbijtmiddelen die dichloormethaan bevatten in een concentratie van 0,1 gewichtsprocent of meer mogen niet:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-877766a5e384e0be0e108368","quote":"door beroepsmatige gebruikers worden gebruikt na 6 juni 2012."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6fe7ddde8f96b244b6412dec","quote":"In afwijking van punt 1 mogen de lidstaten het gebruik van dichloormethaanhoudende verfafbijtmiddelen door beroepsmatige gebruikers met een specifieke opleiding voor bepaalde activiteiten op hun grondgebied toestaan en het op de markt brengen van die verfafbijtmiddelen voor levering aan die beroepsmatige gebruikers toestaan."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-877766a5e384e0be0e108368","quote":"i) „beroepsmatige gebruiker”: iedere natuurlijke of rechtspersoon, met inbegrip van werknemers en zelfstandigen, die in het kader van zijn beroepsactiviteit buiten een industriële installatie verf afbijt;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6fe7ddde8f96b244b6412dec","quote":"ii) „industriële installatie”: een installatie die gebruikt wordt voor het afbijten van verf."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6fe7ddde8f96b244b6412dec","quote":"De lidstaten die van deze afwijking gebruikmaken, stellen de nodige voorschriften vast voor de bescherming van de gezondheid en veiligheid van de beroepsmatige gebruikers van dichloormethaanhoudende verfafbijtmiddelen en stellen de Commissie daarvan in kennis.\nEen van deze voorschriften is de vereiste dat de beroepsmatige gebruiker over een door de lidstaat waarin hij werkzaam is erkend certificaat beschikt, dan wel ander desbetreffend bewijsmateriaal kan overleggen, of anderszins door die lidstaat erkend is, waaruit blijkt dat hij de juiste opleiding heeft genoten en over de vakbekwaamheid beschikt om dichloormethaanhoudende verfafbijtmiddelen veilig te gebruiken."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6fe7ddde8f96b244b6412dec","quote":"3. Een beroepsmatige gebruiker die van de in punt 2 bedoelde afwijking gebruik maakt, mag alleen werkzaam zijn in lidstaten die van die afwijking gebruik hebben gemaakt. De in punt 2 bedoelde opleiding omvat ten minste:\na) bewustmaking, beoordeling en beheer van de gezondheidsrisico’s, met inbegrip van informatie over bestaande vervangingsmiddelen of procedés die bij de desbetreffende gebruiksomstandigheden minder gevaarlijk voor de veiligheid en gezondheid van de werknemers zijn;\nb) gebruik van deugdelijke ventilatie;\nc) gebruik van deugdelijke persoonlijke beschermingsmiddelen die aan Richtlijn 89/686/EEG voldoen."}],"actor":{"text":"Professional users: any natural or legal person, including workers and self-employed workers, who strips paint in the course of a professional activity outside an industrial installation.","evidenceIds":["e2","e4"]},"action":{"text":"May not use paint strippers containing dichloromethane in a concentration of 0.1% or more by weight.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The work takes place outside an industrial installation, which the entry defines as a facility used for paint stripping. Use inside such an installation falls under point 4, not under this ban.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Point 2: a Member State may allow, on its territory and for certain activities, use by professional users who have received specific training, and the marketing of the strippers for supply to them. Training alone does not lift the ban.","evidenceIds":["e3"]},{"text":"The Member State must lay down provisions to protect these users and inform the Commission. They must include that the professional user holds a certificate accepted by the Member State where the user works, or gives other documentary evidence, or is otherwise approved by that Member State, showing proper training and competence to use the strippers safely.","evidenceIds":["e6"]},{"text":"Point 3: a professional user relying on the derogation may work only in Member States that have used it. The training covers at least health risks and substitutes, adequate ventilation and adequate personal protective equipment.","evidenceIds":["e7"]}],"timing":[{"text":"The ban applies after 6 June 2012.","evidenceIds":["e2"]}],"quantities":[{"text":"0.1% or more by weight of dichloromethane in the paint stripper.","evidenceIds":["e1"]}],"limitations":["Entry 59 points 1(c), 2 and 3. Whether Belgium has used the derogation is unknown: no Belgian measure was established, and the Commission's public list of Member States was not read. No permission may be assumed. Points 1(a) and (b) on marketing, point 4 on industrial installations and point 5 on packaging text are not stated here.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-06-07","evidenceIds":["e2"],"note":"First day after 6 June 2012, the date in entry 59, point 1(c), after which professional users may not use these paint strippers. Whether and when a Member State used the option in point 2 is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-16a4d361-ddb7-4736-bfb4-aa73c691b89d

- inputSha256: `f078988aa81de9aed937f3ec150ff2d4ca29f2508d8d1c545788aabe5b7d14d5`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (context), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-16a4d361-ddb7-4736-bfb4-aa73c691b89d","kind":"obligation","title":"REACH Annex XVII entry 82: PFAS foam waste and unused stock labelling","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"Met ingang van 23 oktober 2026 zorgen gebruikers van PFAS-houdend blusschuim ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, overeenkomstig lid 10 worden geëtiketteerd indien de concentratie van de som van alle PFAS 1 mg/l of meer bedraagt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar de voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, ontstaan en worden behandeld."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"WAARSCHUWING: Bevat per- en polyfluoralkylstoffen (PFAS) met een concentratie van 1 mg/l of meer voor de som van alle PFAS."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"Deze informatie wordt zichtbaar, leesbaar en onuitwisbaar aangebracht."}],"actor":{"text":"Users of PFAS-containing firefighting foam.","evidenceIds":["e1"]},"action":{"text":"Label unused firefighting foam stocks and PFAS-containing waste, including wastewater originating from foam use, with the paragraph 10 warning identifying the sum of all PFAS as at least 1 mg/L; the information must be visible, legible and indelible.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The relevant unused stock or waste from foam use has a verified sum of all PFAS of at least 1 mg/L.","evidenceIds":["e1"]},{"text":"Use the official language(s) of the Member State(s) where the stock or waste arises and is treated, unless those Member States provide otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"From 23 October 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Sum of all PFAS at least 1 mg/L.","evidenceIds":["e1"]}],"limitations":["Entry 82 paragraphs 9–10. The portable extinguisher exclusion in paragraph 8 concerns supplier labelling and does not exempt paragraph 9 users. Verified concentration below 1 mg/L is outside this trigger; unknown composition is not. Verify applicable national language provisions and waste treatment rules; labelling does not permit use or disposal. Source: https://eur-lex.europa.eu/eli/reg/2025/1988/oj.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-23","evidenceIds":["e1"],"note":"Entry 82, paragraph 9: the labelling duty for users applies from 23 October 2026; paragraph 10 sets the text of the label for that duty."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007

- inputSha256: `2f19ee85cc8d7e3f8612fbd55633a0d5a0a964d9b3e776450815930104ab25f1`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007","kind":"threshold","title":"International goods transport mass threshold","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt"}],"actor":{"text":"Goods transport operation","evidenceIds":["e1"]},"action":{"text":"Falls within the mass-based scope limb for international transport or cabotage, subject to exclusions.","evidenceIds":["e1"]},"conditions":[{"text":"International goods transport or cabotage; maximum permissible mass including trailer or semi-trailer.","evidenceIds":["e1"]}],"timing":[{"text":"From 1 July 2026; strictly above 2.5 tonnes.","evidenceIds":["e1"]}],"limitations":["Check Articles 2–3, Belgian Article 13 derogations, AETR and later amendments; driving time is distinct from working time. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e1"],"note":"Art. 2(1)(a bis) of Regulation (EC) No 561/2006 sets this start date itself for vehicles above 2.5 tonnes in international transport or cabotage. The limit of 3.5 tonnes in point (a) applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000

- inputSha256: `99147d8d5924a75425e079c1cbf9bc039b0fc010784f410641be62fc04027e89`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (context), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (context), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (cited), eu-driving-times-regulation-561-2006/p-692f602701e8a677534ade7b (context), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000","kind":"exception","title":"Non-commercial goods transport exemption up to 7.5 tonnes","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-345226454060e9557c296290","quote":"„niet-commercieel vervoer”: elk ander vervoer over de weg dan vervoer voor rekening van derden of voor eigen rekening, waarvoor geen directe of indirecte vergoeding wordt ontvangen en dat geen directe of indirecte inkomsten genereert voor de bestuurder van het voertuig of voor anderen en geen verband houdt met een beroeps- of handelsactiviteit."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Driver or undertaking assessing road transport scope","evidenceIds":["e1"]},"action":{"text":"Article 3(h) excludes vehicles or combinations used for non-commercial goods transport with maximum permissible mass not exceeding 7.5 tonnes.","evidenceIds":["e1"]},"conditions":[{"text":"Non-commercial transport as defined in Article 4(r): transport other than for hire or reward or on own account, with no direct or indirect payment or income and not connected with a professional or commercial activity; a construction company's own-account transport is therefore not non-commercial.","evidenceIds":["e1","e2"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-31","evidenceIds":["e3"],"note":"Date of the archived EUR-Lex consolidation of Regulation (EC) No 561/2006, so the wording applies from this day at the latest. The definition of non-commercial transport in Art. 4(r) is marked as text of Regulation (EU) 2020/1054 (▼M3), published on 31 July 2020, whose start clause is not archived. The wording very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006

- inputSha256: `8e1f7a2d0992e6d264c55955c0b11ada64dcf522ef4b36baa05de968dd387b19`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (context), eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (cited), eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (context), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006","kind":"deadline","title":"Weekly rest start limit","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-4455dd00a60f7c85e5ad38fe","quote":"Een wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Start weekly rest no later than end of six 24-hour periods from end of previous weekly rest.","evidenceIds":["e1"]},"timing":[{"text":"Six 24-hour periods; separately check passenger transport derogation.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-31","evidenceIds":["e2"],"note":"Date of the archived EUR-Lex consolidation of Regulation (EC) No 561/2006, so the wording applies from this day at the latest. Art. 8(6) is marked as text of Regulation (EU) 2020/1054 (▼M3), published on 31 July 2020, whose start clause is not archived. The wording very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4429838a-75a4-4c68-8a97-9d4068d87404

- inputSha256: `6d1634cc94ffa90dc76fe01fc6d66a6f5bb0e649848440a7b6dd66eef68366d2`
- dependencyDigests: `{"lk-f8fa5f50-06fd-4264-be16-3d327eb0d832": "95a85a31345a79a5b3d4751480dfba45ff0a84cb765e5e42b73fe35e9bdbb5f5"}`
- passages: eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (context), eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (cited), eu-driving-times-regulation-561-2006/p-031606a623d029d7b553eb17 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4429838a-75a4-4c68-8a97-9d4068d87404","kind":"obligation","title":"Regulation 561/2006 Art. 8(8): the employer pays any costs of accommodation outside the vehicle for the driver's normal and long compensatory weekly rests","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"Eventuele kosten voor het verblijf buiten het voertuig worden door de werkgever gedekt."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen."},{"id":"e3","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e4","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Employer of the driver","evidenceIds":["e1"]},"action":{"text":"Must cover any costs of accommodation outside the vehicle.","evidenceIds":["e1"]},"conditions":[{"text":"The costs arise from a weekly rest that may not be taken in the vehicle: a normal weekly rest, or a weekly rest of more than 45 hours that compensates for earlier reduced weekly rests.","evidenceIds":["e2","e1"]}],"exceptions":[{"text":"Belgium: Articles 5 to 9 of the Regulation, and so Article 8(8), do not apply to the transport listed in Art. 40 of the royal decree of 17 October 2016.","evidenceIds":["e3"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024. Later amendments are not archived and were not read.","The Belgian royal decree of 17 October 2016 was read in the archived Dutch consolidation; the last amendment shown at Art. 40 is the royal decree of 7 March 2025. Later amendments, and any other Belgian instrument granting a derogation, are not archived and were not read: UNKNOWN.","Applies only to transport within the scope of the Regulation (Articles 2 and 3) and not to transport under the AETR agreement, which was not read. Driving and rest rules are separate from working-time rules. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The text sets no amount, ceiling, payment method or deadline and does not mention self-employed drivers. It says \"any\" costs: if there are none, nothing is due under this sentence.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): created as the accommodation-cost successor of lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008","evidenceIds":["e1"],"note":"Successor for the employer's duty to pay accommodation costs."},{"type":"DEPENDS_ON","target":"lk-f8fa5f50-06fd-4264-be16-3d327eb0d832","evidenceIds":["e2"],"note":"The duty concerns the weekly rests that may not be taken in a vehicle."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-19","evidenceIds":["e4","e5"],"note":"Latest start among the quoted parts: Art. 40 of the Royal Decree of 17 October 2016 has its archived wording from 19 March 2025, as the Justel footnote shows; the amending decree of 7 March 2025 is not archived, so its own start clause was not read. Art. 8(8) of Regulation (EC) No 561/2006 is in the consolidation of 31 December 2024 and applied by that day at the latest; the start clause of Regulation (EU) 2020/1054 is not archived. The rule very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived texts show no end date for the rule; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004

- inputSha256: `0f2b8c526a750e343249d0ba30a1862be5e55d4c216600ea5269aacb64632a5b`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-57ee29088d55ec48907a3ce9 (context), eu-driving-times-regulation-561-2006/p-97ac278373b7685ed5c1a7d8 (cited), eu-driving-times-regulation-561-2006/p-71b967d8dfaff042ea5d87b4 (context), eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (context), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (cited), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004","kind":"exception","title":"Regulation 561/2006 Art. 13(1)(q): a Member State may exempt transport of construction machinery for a construction undertaking within 100 km from Articles 5 to 9; the archived Belgian list does not contain this category","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-97ac278373b7685ed5c1a7d8","quote":"voertuigen of samenstellen van voertuigen die bouwmachines vervoeren voor een bouwbedrijf binnen een straal van 100 km rond de vestigingsplaats van de onderneming, op voorwaarde dat het besturen van de voertuigen niet de hoofdactiviteit van de bestuurder is;"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:"},{"id":"e3","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e4","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Member State","evidenceIds":["e2"]},"action":{"text":"May grant derogations from Articles 5 to 9, and may make them subject to special conditions, for transport by vehicles or combinations of vehicles that carry construction machinery for a construction undertaking. The derogation can cover its own territory or, with the agreement of the State concerned, the territory of another Member State.","evidenceIds":["e2","e1"]},"conditions":[{"text":"The transport takes place within a radius of 100 km from the place where the undertaking is based, and driving the vehicles is not the driver's main activity.","evidenceIds":["e1"]},{"text":"The derogation does not prejudice the objectives of Article 1 of the Regulation.","evidenceIds":["e2"]}],"exceptions":[{"text":"The category is not an automatic exemption: without a national derogation Articles 5 to 9 continue to apply.","evidenceIds":["e2"]},{"text":"Belgium: Art. 40 of the royal decree of 17 October 2016 lists the transport to which Articles 5 to 9 do not apply. The archived list, letters a) to o), was read in full and contains no category for transport of construction machinery. On that text Belgium has not used the option in Article 13(1)(q); another letter of the list may still cover a particular transport on its own terms.","evidenceIds":["e3"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024. Later amendments are not archived and were not read.","The Belgian royal decree of 17 October 2016 was read in the archived Dutch consolidation; the last amendment shown at Art. 40 is the royal decree of 7 March 2025. Later amendments, and any other Belgian instrument granting a derogation, are not archived and were not read: UNKNOWN.","Applies only to transport within the scope of the Regulation (Articles 2 and 3) and not to transport under the AETR agreement, which was not read. Driving and rest rules are separate from working-time rules. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): the opening words of Article 13(1) were added as evidence, and the open question on Belgian adoption was answered from the archived Art. 40. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-19","evidenceIds":["e4","e5"],"note":"Latest start among the quoted parts: Art. 40 of the Royal Decree of 17 October 2016 has its archived wording from 19 March 2025, as the Justel footnote shows; the amending decree of 7 March 2025 is not archived, so its own start clause was not read. Art. 13(1)(q) of Regulation (EC) No 561/2006 is in the consolidation of 31 December 2024 and applied by that day at the latest; the start clause of Regulation (EU) 2020/1054 is not archived. The rule very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived texts show no end date for the rule; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007

- inputSha256: `59cdcd5d1f3bb2c59591f2ec2f8348646b2f6950988e95483f4777f313d73c5e`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (cited), eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (cited), eu-driving-times-regulation-561-2006/p-031606a623d029d7b553eb17 (context), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (context), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (cited), tachograph-royal-decree-2016/p-7efb6b4113494fa6681bf89a (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007","kind":"deadline","title":"A reduced weekly rest is compensated by an equivalent rest taken en bloc before the end of the third following week and attached to another rest of at least nine hours (Regulation (EC) No 561/2006, Article 8(6b) and (7))","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"Iedere reductie van wekelijkse rusttijden wordt gecompenseerd door een equivalente periode van rust die voor het einde van de derde week na de betrokken week en bloc moet worden genomen."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"Indien twee verkorte wekelijkse rusttijden overeenkomstig de derde alinea van lid 6 opeenvolgend worden genomen, wordt de volgende wekelijkse rusttijd voorafgegaan door een rusttijd ter compensatie van die twee verkorte wekelijkse rusttijden."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"Rust die wordt genomen ter compensatie van een verkorte wekelijkse rusttijd moet aansluitend op een andere rusttijd van ten minste negen uur worden genomen."},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-4455dd00a60f7c85e5ad38fe","quote":"In afwijking van de eerste alinea mag een bestuurder die internationaal goederenvervoer verricht, buiten de lidstaat van vestiging twee opeenvolgende verkorte wekelijkse rusttijden nemen, op voorwaarde dat de bestuurder in een willekeurige periode van vier opeenvolgende weken ten minste vier wekelijkse rusttijden neemt, waarvan er ten minste twee normale wekelijkse rusttijden zijn."},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-4455dd00a60f7c85e5ad38fe","quote":"hetzij één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur. De verkorting moet evenwel worden gecompenseerd door een equivalente ononderbroken periode van rust die voor het einde van de derde week na het einde van de afwijkende periode moet worden genomen;"},{"id":"e6","sourceId":"tachograph-royal-decree-2016","passageId":"p-3d3da42ac9bc06e3f5ed5c40","quote":"Art. 41. Het is niet verplicht om de verkorting van wekelijkse rusttijd te compenseren zoals voorzien in artikel 8, lid 6, tweede streepje van Verordening 561/2006, bij gebruik van voertuigen voor truckruns : parades met filantropisch en niet-commercieel karakter, waarbij vrachtwagenchauffeurs onbetaald en op trage snelheid een stad of meerdere dorpen in België met gehandicapte kinderen aan boord doorkruisen."},{"id":"e7","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"De artikelen 5 tot 9 van Verordening 561/2006"},{"id":"e8","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e9","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e10","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Deze vrijstelling geldt tot 31 augustus 2026."},{"id":"e11","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Driver covered by the Regulation who has taken a reduced weekly rest.","evidenceIds":["e1"]},"action":{"text":"Any reduction in weekly rest must be compensated by an equivalent period of rest taken en bloc.","evidenceIds":["e1"]},"conditions":[{"text":"The compensatory rest must be taken attached to another rest period of at least nine hours (Article 8(7)).","evidenceIds":["e3"]}],"exceptions":[{"text":"Two consecutive reduced weekly rests taken under the derogation for international goods transport (Article 8(6), third subparagraph): the next weekly rest must be preceded by a rest compensating for both.","evidenceIds":["e2","e4"]},{"text":"One-off occasional passenger transport under the twelve-day derogation: the reduction must be compensated by an equivalent uninterrupted rest before the end of the third week following the end of the derogation period (Article 8(6a)(b)(ii)).","evidenceIds":["e5"]},{"text":"In Belgium, Articles 5 to 9 of the Regulation do not apply to the transport listed in Article 40 of the Royal Decree of 17 October 2016, points (a) to (o), each with its own limits; the exemption of point (o) (certain electric vans in a pilot project) ran only until 31 August 2026. Point (f), for example, covers vehicles used in connection with sewerage, flood protection, water, gas or electricity services and the maintenance and inspection of roads.","evidenceIds":["e7","e8","e9","e10"]},{"text":"In Belgium, compensation is not required for charitable, non-commercial truck runs under the conditions of Article 41 of the Royal Decree of 17 October 2016. That article still refers to the former place of the rule, Article 8(6), second indent.","evidenceIds":["e6"]}],"timing":[{"text":"Before the end of the third week following the week concerned; the two-consecutive-rests and occasional-passenger cases under exceptions have their own timing.","evidenceIds":["e1","e2","e5"]}],"limitations":["Not checked here: whether the vehicle and journey fall within Articles 2 and 3 of the Regulation, the AETR, and the full text of each point of Article 40 of the Belgian Royal Decree of 17 October 2016 (tachograph-royal-decree-2016). Driving time is distinct from working time.","Regular weekly rests, and weekly rests of more than 45 hours taken as compensation, may not be taken in a vehicle (Article 8(8), lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008).","Source: archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024 and the archived Dutch Justel text of the Royal Decree; later amendments are not archived and stay unknown. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: Article 8(7) attachment rule, the consecutive-reduced-rests and occasional-passenger timings and the Belgian Articles 40 and 41 added with quotations. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-19","evidenceIds":["e11","e12"],"note":"Latest start among the quoted parts: Art. 40 of the Royal Decree of 17 October 2016 has its archived wording from 19 March 2025, as the Justel footnote shows; the amending decree of 7 March 2025 is not archived, so its own start clause was not read. Art. 8(6), (6 bis) and (6 ter) of Regulation (EC) No 561/2006 are in the consolidation of 31 December 2024 and applied by that day at the latest; the start clause of Regulation (EU) 2020/1054 is not archived. Point (o) of Art. 40 ended on 31 August 2026, as the record says; the rule itself continues. The rule very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived texts show no end date for the rule; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b

- inputSha256: `d91e4862af288023b941e9596b3d5bd85632e0bf42416cdecc5b0dd24dc2e104`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-d4f7fe687f7fd7a1768902ed (context), eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (cited), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (context), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (cited), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (cited), eu-driving-times-regulation-561-2006/p-a694eb58040964469d49c634 (context), eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (cited), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (context), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b","kind":"obligation","title":"After 4.5 hours of driving a driver takes a break of at least 45 minutes, or 15 and then 30 minutes within that driving period (Regulation (EC) No 561/2006, Article 7)","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Deze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten die elk zodanig tijdens de periode worden ingelast, dat aan de bepalingen van de eerste alinea wordt voldaan."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Voor een bestuurder in het ongeregeld personenvervoer kan de in de eerste alinea bedoelde onderbreking ook worden vervangen door twee onderbrekingen van ten minste 15 minuten elk, verdeeld over de in de eerste alinea bedoelde rijperiode, op een wijze die voldoet aan de bepalingen van de eerste alinea."},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Een bestuurder die deel uitmaakt van een meervoudige bemanning kan een onderbreking van 45 minuten nemen in een voertuig dat door een andere bestuurder wordt bestuurd, mits de bestuurder die de onderbreking neemt, de bestuurder die het voertuig bestuurt, niet behulpzaam is."},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d6d594c922620a5b29238f4c","quote":"„rijperiode”: de bij elkaar opgetelde rijtijd vanaf het ogenblik dat een bestuurder begint te rijden na een rusttijd of een onderbreking, totdat hij een rusttijd neemt of een onderbreking neemt. Een rijperiode kan al dan niet onderbroken worden;"},{"id":"e6","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"De artikelen 5 tot 9 van Verordening 561/2006"},{"id":"e7","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e8","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e9","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Deze vrijstelling geldt tot 31 augustus 2026."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-5037a783b310e8cc0e78f73a","quote":"„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster."},{"id":"e12","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Driver covered by the Regulation.","evidenceIds":["e1","e2"]},"action":{"text":"After a driving period of four and a half hours the driver must take an uninterrupted break of at least 45 minutes, unless taking a rest period.","evidenceIds":["e1"]},"conditions":[{"text":"A driving period is the accumulated driving time from the moment the driver starts driving after a rest or a break until the next rest or break; it can be continuous or interrupted. It is not elapsed time (Article 4(q)).","evidenceIds":["e5"]},{"text":"A break is a period in which the driver may not drive or do any other work and which is used only to rest (Article 4(d)). A stop used for other work, such as loading, is therefore not a break.","evidenceIds":["e10"]}],"exceptions":[{"text":"Split break: the 45 minutes may be replaced by a break of at least 15 minutes followed by one of at least 30 minutes, both placed within the driving period so that the first paragraph is complied with, that is, without exceeding four and a half hours of driving.","evidenceIds":["e2","e1"]},{"text":"Occasional passenger transport: the break may also be replaced by two breaks of at least 15 minutes each, spread over the driving period in a way that complies with the first paragraph.","evidenceIds":["e3"]},{"text":"Multi-manning: a driver may take a 45-minute break in a vehicle driven by another driver, provided the driver taking the break does not assist the one driving.","evidenceIds":["e4"]},{"text":"In Belgium, Articles 5 to 9 of the Regulation do not apply to the transport listed in Article 40 of the Royal Decree of 17 October 2016, points (a) to (o), each with its own limits; the exemption of point (o) (certain electric vans in a pilot project) ran only until 31 August 2026. Point (f), for example, covers vehicles used in connection with sewerage, flood protection, water, gas or electricity services and the maintenance and inspection of roads.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Reaching a suitable stopping place (Article 12, first paragraph): the driver may depart from Articles 6 to 9, and so from this break rule, if road safety is not jeopardised, and only as far as necessary to ensure the safety of persons, of the vehicle or of its load. The driver must note the nature and reason of the departure by hand on the record sheet, on a printout from the recording equipment or in the duty roster, at the latest on arrival at the suitable stopping place.","evidenceIds":["e11"]}],"timing":[{"text":"The 45-minute break follows at the latest after 4.5 hours of accumulated driving; the parts of a split break fall within that period.","evidenceIds":["e1","e2","e5"]}],"quantities":[{"text":"4.5 hours of driving; 45 minutes; or at least 15 minutes and then at least 30 minutes.","evidenceIds":["e1","e2"]}],"limitations":["Not checked here: exceptions that Member States may allow under Article 14 (transport carried out in exceptional circumstances, with Commission authorisation; urgent cases for at most 30 days), and whether any such exception exists for Belgium; whether the vehicle and journey fall within Articles 2 and 3 of the Regulation, the AETR, and the full text of each point of Article 40 of the Belgian Royal Decree of 17 October 2016 (tachograph-royal-decree-2016). Driving time is distinct from working time.","The further paragraphs of Article 12 (reaching the employer's operational centre or the driver's home for a weekly rest) allow departures from Articles 6(1), 6(2) and 8(2), not from Article 7. The duty to note a departure is also recorded in lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009.","Source: archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024 and the archived Dutch Justel text of the Royal Decree; later amendments are not archived and stay unknown. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: split break tied to the driving period, driving period defined, the occasional-passenger and multi-manning rules and the Belgian Article 40 list added with quotations. Review reset because the digest changed.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im4): the departure allowed by Article 12, the definition of a break in Article 4(d) and the open point on Article 14 were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-19","evidenceIds":["e12","e13"],"note":"Latest start among the quoted parts: Art. 40 of the Royal Decree of 17 October 2016 has its archived wording from 19 March 2025, as the Justel footnote shows; the amending decree of 7 March 2025 is not archived, so its own start clause was not read. The first two paragraphs of Art. 7 of Regulation (EC) No 561/2006 are original text of 2006; the paragraphs marked for Regulations (EU) 2020/1054 and 2024/1258 are in the consolidation of 31 December 2024 and applied by that day at the latest. Point (o) of Art. 40 ended on 31 August 2026, as the record says; the rule itself continues. The rule very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived texts show no end date for the rule; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c

- inputSha256: `41afe2871182f5010ba4f5e16a760047476abfc01267984df86a4e34950d8d9a`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-fe02e3bd2085c3b741d9608b (context), eu-driving-times-regulation-561-2006/p-6dc1967ce4e34520ac468825 (cited), eu-driving-times-regulation-561-2006/p-e6a8c82940e533d332731ddd (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c","kind":"obligation","title":"Multiple transport employers information","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6dc1967ce4e34520ac468825","quote":"Een bestuurder die in dienst is bij of ter beschikking gesteld wordt van meer dan één vervoersonderneming, moet elke onderneming de informatie verschaffen die deze nodig heeft om te voldoen aan hoofdstuk II."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"Driver employed by or available to more than one transport undertaking","evidenceIds":["e1"]},"action":{"text":"Provide each undertaking information needed for Chapter II compliance.","evidenceIds":["e1"]},"limitations":["Check Articles 2–3, Belgian Article 13 derogations, AETR and later amendments; driving time is distinct from working time. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-11","evidenceIds":["e2"],"note":"Art. 29 of Regulation (EC) No 561/2006 brings the Regulation into force on 11 April 2007; Art. 20(3) is not among the exceptions. The consolidation marks the quoted text as original text of 2006 (▼B). The older Regulation (EEC) No 3820/85 may have held a similar rule before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (context by lk-02184638-04e6-420b-9169-c16ce20bef39)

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

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (cited by lk-02184638-04e6-420b-9169-c16ce20bef39)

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

### eu-reach-regulation-1907-2006 p-593c7573af2755d518f22e1a (context by lk-02184638-04e6-420b-9169-c16ce20bef39)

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

### eu-reach-regulation-1907-2006 p-0f7cef38ac2831358a42b610 (context by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580)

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

### eu-reach-regulation-1907-2006 p-f4427e67485e037aa0792851 (cited by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580, lk-16a4d361-ddb7-4736-bfb4-aa73c691b89d)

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

### eu-reach-regulation-1907-2006 p-b196152b124e0262551535e7 (cited by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580, lk-16a4d361-ddb7-4736-bfb4-aa73c691b89d)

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

### eu-reach-regulation-1907-2006 p-9230ea8aaa0ab57b0dd1e4da (cited by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580, lk-16a4d361-ddb7-4736-bfb4-aa73c691b89d)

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

### eu-reach-regulation-1907-2006 p-eed0b9c2e83f3cc98f37b5e9 (context by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580)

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

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580)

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

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (cited by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580)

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

### eu-reach-regulation-1907-2006 p-c36173b0c84fdfb4754a2c3a (context by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580)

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

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (cited by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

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

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (cited by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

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

### eu-reach-regulation-1907-2006 p-190658e8f7d7a0c97aad37f7 (context by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

```text
Artikel 40
Onderzoek van testvoorstellen
▼M3
1.
Het Agentschap onderzoekt elk testvoorstel uiteengezet in een registratie of een rapport van een downstreamgebruiker ten behoeve van de verstrekking van de in de bijlagen IX en X vermelde informatie voor een stof. Prioriteit wordt gegeven aan de registratie van stoffen die PBT-, zPzB-, sensibiliserende en/of kankerverwekkende, mutagene en voor de voortplanting giftige (CMR) eigenschappen hebben of kunnen hebben, en van stoffen in hoeveelheden van meer dan 100 ton per jaar met gebruik dat resulteert in wijdverspreide en diffuse blootstelling, mits zij voldoen aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1.
▼C1
2.
Informatie in verband met testvoorstellen waarin testen met gewervelde dieren voorkomen, worden gepubliceerd op de website van het Agentschap. Het Agentschap publiceert op zijn website de naam van de stof, het gevaarseindpunt waarvoor de test met gewervelde dieren wordt voorgesteld, en de uiterste datum waarop eventuele informatie van derde partijen is vereist. Het Agentschap verzoekt derde partijen om, in de door het Agentschap voorgeschreven vorm, wetenschappelijk valide informatie en studies met betrekking tot de toepasselijke stof en het eindpunt naar graad van gevaarlijkheid waarop het testvoorstel betrekking heeft binnen 45 dagen na de publicatiedatum in te dienen. Bij de vaststelling van zijn besluit overeenkomstig lid 3 houdt het Agentschap rekening met alle ontvangen wetenschappelijk valide informatie en studies.
3.
Het Agentschap stelt op basis van het in lid 1 bedoelde onderzoek een ontwerp op van een van de volgende besluiten, dat volgens de procedure van de artikelen 50 en 51 wordt vastgesteld:
a)
een besluit waarbij de betrokken registranten of downstreamgebruikers worden verplicht de voorgestelde test uit te voeren en waarbij een uiterste termijn wordt gesteld voor de indiening van de samenvatting van de testresultaten, of de uitgebreide onderzoekssamenvatting, indien vereist overeenkomstig bijlage I;
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (context by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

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

### eu-clp-regulation-1272-2008 p-d0654686ded04695f919c3bc (context by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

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

### eu-clp-regulation-1272-2008 p-f6a7cada3320226532858cb3 (cited by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

```text
11) De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”.
```

### eu-clp-regulation-1272-2008 p-7d4bb60f106fa2493facdbb0 (context by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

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

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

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

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234; excerpt; retrieve the complete passage with source.passages)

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

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (context by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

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

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (cited by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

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

### eu-reach-regulation-1907-2006 p-c42a915efe82f521fe2db31b (context by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234)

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

### eu-reach-regulation-1907-2006 p-7009ca38141cea48bad5356b (context by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234, lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

```text
Artikel 14 van Richtlijn 1999/45/EG wordt geschrapt.
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (cited by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234, lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (context by lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234, lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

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

### eu-reach-regulation-1907-2006 p-cb2becad2c0a1f877a0eb532 (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

```text
c)
zodra een beperking is opgelegd.
Voorts wordt de bijgewerkte informatie gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
```

### eu-reach-regulation-1907-2006 p-d551cd1f36c9232f749b1a78 (cited by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

```text
Artikel 33
Verplichting om informatie door te geven over stoffen in voorwerpen
1.
Elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, verstrekt de afnemer van het voorwerp voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
2.
Op verzoek van een consument verstrekt elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, de consument voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
De desbetreffende informatie wordt gratis verstrekt binnen 45 dagen na ontvangst van het verzoek.
```

### eu-reach-regulation-1907-2006 p-db1344ddf3a428cd05580779 (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

```text
Artikel 34
Verplichting om hogerop in de toeleveringsketen informatie door te geven over stoffen en ►M3 mengsels ◄
Alle actoren in de toeleveringsketen van een stof of ►M3 mengsel ◄ geven aan de vorige actor of distributeur in de toeleveringsketen de volgende informatie door:
a)
nieuwe informatie over gevaarlijke eigenschappen, ongeacht het betrokken gebruik;
b)
alle overige informatie die twijfel kan doen ontstaan over de geschiktheid van de risicobeheersmaatregelen die in een aan hen verstrekt veiligheidsinformatieblad zijn vermeld, zulks uitsluitend voor geïdentificeerd gebruik.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen.
```

### eu-reach-regulation-1907-2006 p-78d4d2b4df4ebddfb46e03bc (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

```text
3.
Voordat een besluit wordt genomen over de opname van stoffen in bijlage XIV, doet het Agentschap, met inachtneming van het advies van het Comité lidstaten, aanbevelingen voor stoffen die met voorrang moeten worden opgenomen, waarbij voor elke stof de in lid 1 genoemde gegevens worden vermeld. Normaliter wordt voorrang gegeven aan stoffen met:
a)
PBT- of zPzB-eigenschappen; of
b)
sterk verspreid gebruik; of
c)
grote hoeveelheden.
Bij de vaststelling van het aantal stoffen dat in bijlage XIV wordt opgenomen en de in lid 1 vermelde data wordt ook rekening gehouden met de capaciteit van het Agentschap om de aanvragen binnen de gestelde termijn te behandelen. Het Agentschap doet zijn eerste aanbeveling inzake stoffen die met voorrang in bijlage XIV moeten worden opgenomen, uiterlijk op 1 juni 2009. Het Agentschap doet ten minste om de twee jaar verdere aanbevelingen om additionele stoffen in bijlage XIV op te nemen.
4.
Alvorens zijn aanbevelingen aan de Commissie te zenden, publiceert het Agentschap die op zijn website, onder duidelijke vermelding van de publicatiedatum en met inachtneming van de artikelen 118 en 119 inzake toegang tot informatie. Het Agentschap roept alle belanghebbende partijen op binnen drie maanden na de publicatiedatum opmerkingen te maken, in het bijzonder over vormen van gebruik die van de autorisatieplicht moeten worden vrijgesteld.
Het Agentschap past zijn aanbevelingen aan en houdt daarbij rekening met de ontvangen opmerkingen.
5.
Behoudens lid 6 worden, nadat een stof in bijlage XIV is opgenomen, aan die stof geen nieuwe beperkingen gesteld volgens de procedure van titel VIII die betrekking heeft op de risico's voor de gezondheid van de mens of voor het milieu waarmee het gebruik van de stof als zodanig, in een ►M3 mengsel ◄ of in een voorwerp gepaard gaat, als gevolg van de in bijlage XIV vermelde intrinsieke eigenschappen.
6.
Nadat een stof in bijlage XIV is opgenomen, kunnen aan die stof nieuwe beperkingen worden gesteld volgens de procedure van titel VIII betreffende de risico's voor de gezondheid van de mens of voor het milieu als gevolg van de aanwezigheid van die stof in een voorwerp of voorwerpen.
7.
Stoffen waarvan elk gebruik krachtens titel VIII of krachtens andere Gemeenschapswetgeving verboden is, worden niet in bijlage XIV opgenomen of worden daaruit geschrapt.
8.
Stoffen die op grond van nieuwe informatie niet meer voldoen aan de criteria van artikel 57, worden uit bijlage XIV geschrapt volgens de in artikel 133, lid 4 bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-7d95b8eb8cf9320e142e1339 (cited by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

```text
Artikel 59
Vaststelling van de in artikel 57 bedoelde stoffen
1.
De procedure van de leden 2 tot en met 10 van dit artikel wordt toegepast voor de vaststelling van stoffen die aan de criteria van artikel 57 voldoen en voor de opstelling van een lijst van stoffen die in aanmerking komen om uiteindelijk in bijlage XIV te worden opgenomen. Het Agentschap vermeldt op deze lijst de stoffen die volgens artikel 83, lid 3, onder e), deel uitmaken van zijn werkprogramma.
2.
De Commissie kan het Agentschap verzoeken een dossier overeenkomstig de desbetreffende punten van bijlage XV op te stellen voor stoffen die naar haar oordeel aan de criteria van artikel 57 voldoen. ►M3 Het dossier kan, indien opportuun, beperkt blijven tot een verwijzing naar een vermelding in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008. ◄ Het Agentschap stelt dit dossier ter beschikking van de lidstaten.
3.
Elke lidstaat kan een dossier overeenkomstig bijlage XV opstellen voor stoffen die naar zijn oordeel aan de criteria van artikel 57 voldoen en dat dossier naar het Agentschap zenden. ►M3 Het dossier kan, indien opportuun, beperkt blijven tot een verwijzing naar een vermelding in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008. ◄ Het Agentschap stelt dit dossier binnen 30 dagen na ontvangst ter beschikking van de overige lidstaten.
4.
Het Agentschap plaatst op haar website een bericht dat voor een stof een dossier overeenkomstig bijlage XV is opgesteld. Het Agentschap nodigt alle belanghebbende partijen uit om binnen een vastgestelde termijn hun opmerkingen aan het Agentschap te doen toekomen.
5.
De overige lidstaten of het Agentschap kunnen binnen 60 dagen na de verspreiding opmerkingen over de identificatie van de stof met betrekking tot de criteria van artikel 57 in het dossier aan het Agentschap doen toekomen.
6.
Indien het Agentschap geen opmerkingen ontvangt of maakt, neemt het de stof in de in lid 1 bedoelde lijst op. Het Agentschap kan die stof opnemen in zijn aanbevelingen, als bedoeld in artikel 58, lid 3.
7.
Wanneer opmerkingen worden ontvangen of gemaakt, legt het Agentschap het dossier binnen 15 dagen na het verstrijken van de in lid 5 bedoelde termijn van 60 dagen aan het Comité lidstaten voor.
8.
Indien het Comité lidstaten binnen 30 dagen na de voorlegging met eenparigheid van stemmen overeenstemming bereikt over de identificatie, neemt het Agentschap de stof in de in lid 1 bedoelde lijst op. Het Agentschap kan die stof opnemen in zijn aanbevelingen, als bedoeld in artikel 58, lid 3.
9.
Indien het Comité lidstaten geen overeenstemming met eenparigheid van stemmen bereikt, stelt de Commissie binnen drie maanden na ontvangst van het advies van het Comité lidstaten een ontwerp-voorstel op over de identificatie van de stof. Het uiteindelijke besluit over de identificatie van de stof wordt genomen volgens de in artikel 133, lid 3, bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-757e5bb6dc1bc47834d23ac2 (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

```text
10.
Het Agentschap publiceert en actualiseert de in lid 1 bedoelde lijst onverwijld op zijn website nadat er een besluit over de opneming van een stof is genomen.
HOOFDSTUK 2
Verlening van autorisaties
```

### eu-reach-regulation-1907-2006 p-7aa36d398496eabfc51cc42e (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

```text
HOOFDSTUK 2
Definities en algemene bepaling
```

### eu-reach-regulation-1907-2006 p-4f617aa86353f6ff4884692a (cited by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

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

### eu-reach-regulation-1907-2006 p-4a30529ddeccbbec885d2272 (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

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

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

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

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (cited by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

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

### eu-reach-regulation-1907-2006 p-676667944185de7107e5e85a (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94)

```text
40.
„niet chemisch gewijzigde stof”: stof waarvan de chemische structuur ongewijzigd blijft ook al heeft hij een chemisch proces, een chemische behandeling of een fysische mineralogische transformatie ondergaan, bijvoorbeeld ter verwijdering van onzuiverheden;
41.
„metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden.
```

### eu-reach-regulation-1907-2006 p-b4224420f6ce9f66bd090de3 (context by lk-0aa1060a-f6ac-4a46-8091-78a2a691e91c)

```text
b) het in de handel brengen van D5 en D6 voor gebruik als hulpmiddelen, zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor de behandeling en verzorging van littekens en wonden, het voorkomen van wonden en de verzorging van stoma’s;
c) het in de handel brengen van D5 voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten;
d) het in de handel brengen van D4, D5 en D6 voor gebruik als laboratoriumreagens bij onderzoeks- en ontwikkelingsactiviteiten die onder gecontroleerde omstandigheden worden uitgevoerd.
5. Bij wijze van afwijking is punt 1, b), niet van toepassing op het in de handel brengen van D4, D5 en D6:
— als bestanddeel van een siliconenpolymeer als stof als zodanig;
— als bestanddeel van een siliconenpolymeer in een mengsel waarvoor een vrijstelling krachtens punt 6 geldt.
6. Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:
a) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;
b) D4 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent, of D5 of D6 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als beschermende coatings (met inbegrip van mariene coatings);
c) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 en in artikel 1, lid 2, van Verordening (EU) 2017/746, anders dan de in punt 6, d), genoemde hulpmiddelen;
d) D5 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor het maken van tandafdrukken;
e) D4 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent in het mengsel, of D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als silicone inlegzolen voor paarden, of als hoefijzers;
f) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hechtingsbevorderende middelen;
g) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij 3D-printen;
h) D5 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 3 gewichtsprocent in het mengsel, voor snelle prototyping en het maken van gietvormen, of hoogwaardige toepassingen met stabilisering met behulp van kwartsvulstof;
i) D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik bij tampondruk of de vervaardiging van druktampons;
j) D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van het mengsel, voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten.
7. Bij wijze van afwijking zijn de punten 1 en 2 niet van toepassing op het in de handel brengen voor gebruik, of op het gebruik, van D5 als oplosmiddel voor de chemische reiniging van textiel, leder en bont in strikt gecontroleerde gesloten systemen met recycling of verbranding van het reinigingsoplosmiddel.
▼M47
71. 1-methyl-2-pyrrolidon
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (cited by lk-0aa1060a-f6ac-4a46-8091-78a2a691e91c)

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

### eu-reach-regulation-1907-2006 p-ca5978705e2a22911784e130 (context by lk-0aa1060a-f6ac-4a46-8091-78a2a691e91c)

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

### eu-driving-times-regulation-561-2006 p-692f602701e8a677534ade7b (context by lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a, lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000)

```text
Artikel 5
1.
De minimumleeftijd van conducteurs wordt vastgesteld op 18 jaar.
2.
De minimumleeftijd van bijrijders wordt vastgesteld op 18 jaar. Lidstaten mogen echter de minimumleeftijd voor bijrijders verlagen tot 16 jaar, op voorwaarde dat:
a)
het wegvervoer plaatsvindt binnen een lidstaat en binnen een straal van 50 km rondom de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen deze straal ligt;
b)
de verlaging geschiedt met het oog op de beroepsopleiding; en
c)
dit plaatsvindt conform de nationale arbeidswetgeving van de betreffende lidstaat.
```

### eu-driving-times-regulation-561-2006 p-d4f7fe687f7fd7a1768902ed (cited by lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 6
1.
De dagelijkse rijtijd mag niet meer bedragen dan negen uur.
De dagelijkse rijtijd mag echter worden verlengd tot ten hoogste tien uur, doch niet meer dan twee keer in een week.
2.
De wekelijkse rijtijd mag niet meer bedragen dan 56 uur, waarbij de maximale wekelijkse arbeidstijd als gedefinieerd in Richtlijn 2002/15/EG niet mag worden overschreden.
3.
De totale bij elkaar opgetelde rijtijd gedurende twee opeenvolgende weken mag niet meer bedragen dan 90 uur.
4.
De dagelijkse en wekelijkse rijtijd omvat alle rijtijd binnen het grondgebied van de Gemeenschap of van een derde land.
▼M3
5.
De bestuurder registreert als „andere werkzaamheden” alle tijd besteed volgens de omschrijving in artikel 4, onder e), en alle tijd die hij heeft besteed aan het besturen van een voertuig voor commerciële activiteiten die buiten de werkingssfeer van deze verordening vallen, en registreert alle perioden van „beschikbaarheid” volgens de definitie van artikel 3, onder b), van Richtlijn 2002/15/EG overeenkomstig artikel 34, lid 5, onder b), punt iii), van Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad ( 2 ). Deze registratie gebeurt manueel op een registratieblad of een afdruk of door gebruik van handmatige invoerfaciliteiten op het controleapparaat.
▼B
```

### eu-driving-times-regulation-561-2006 p-6bbf35cc84010e87882d6657 (cited by lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 7
Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt.
Deze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten die elk zodanig tijdens de periode worden ingelast, dat aan de bepalingen van de eerste alinea wordt voldaan.
▼M4
Voor een bestuurder in het ongeregeld personenvervoer kan de in de eerste alinea bedoelde onderbreking ook worden vervangen door twee onderbrekingen van ten minste 15 minuten elk, verdeeld over de in de eerste alinea bedoelde rijperiode, op een wijze die voldoet aan de bepalingen van de eerste alinea.
▼M3
Een bestuurder die deel uitmaakt van een meervoudige bemanning kan een onderbreking van 45 minuten nemen in een voertuig dat door een andere bestuurder wordt bestuurd, mits de bestuurder die de onderbreking neemt, de bestuurder die het voertuig bestuurt, niet behulpzaam is.
▼B
```

### eu-driving-times-regulation-561-2006 p-7addc1c2f58720f7775614e6 (context by lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a, lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c)

```text
Artikel 28
Verordening (EEG) nr. 3820/85 wordt ingetrokken en vervangen door deze verordening.
Niettemin blijft artikel 5, leden 1, 2 en 4 van Verordening (EEG) nr. 3820/85 van toepassing tot de in artikel 15, lid 1, van Richtlijn 2003/59/EG vermelde data.
```

### eu-driving-times-regulation-561-2006 p-764b4abe0dc0a3a746db2e0b (cited by lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a, lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c)

```text
Artikel 29
Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
( 1 ) Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gemeenschappelijke regels voor toegang tot de internationale markt voor touringcar- en autobusdiensten en tot wijziging van Verordening (EG) nr. 561/2006 (PB L 300 van 14.11.2009, blz. 88).
( 2 ) Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad van 4 februari 2014 betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer (PB L 60 van 28.2.2014, blz. 1).
( 3 ) Verordening (EU) nr. 1315/2013 van het Europees Parlement en de Raad van 11 december 2013 betreffende richtsnoeren van de Unie voor de ontwikkeling van het trans-Europees vervoersnetwerk en tot intrekking van Besluit nr. 661/2010/EU (PB L 348 van 20.12.2013, blz. 1).
( 4 ) PB L 15 van 21.1.1998, blz. 14.
( 5 ) Verordening (EU) nr. 1024/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt en tot intrekking van Beschikking 2008/49/EG van de Commissie (“de IMI-verordening”) (PB L 316 van 14.11.2012, blz. 1).
( 6 ) Uitvoeringsverordening (EU) 2016/799 van de Commissie van 18 maart 2016 tot uitvoering van Verordening (EU) nr. 165/2014 van het Europees Parlement en de Raad tot vaststelling van de eisen voor de constructie, het testen, de installatie, de bediening en de reparatie van tachografen en hun onderdelen (PB L 139 van 26.5.2016, blz. 1).
( 7 ) PB L 72 van 25.3.1993, blz. 33.
( 8 ) Richtlijn 2006/22/EG van het Europees Parlement en de Raad van 15 maart 2006 inzake minimumvoorwaarden voor de uitvoering van de Verordeningen (EG) nr. 561/2006 en (EU) nr. 165/2014 en van Richtlijn 2002/15/EG betreffende voorschriften van sociale aard voor het wegvervoer en tot intrekking van Richtlijn 88/599/EEG van de Raad (PB L 102 van 11.4.2006, blz. 35).
( 9 ) PB L 123 van 12.5.2016, blz. 1
( 10 ) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
( *1 ) PB L 102 van 11.4.2006, blz. 1.”
( *2 ) PB L 80 van 23.3.2002, blz. 35.”;
( *3 ) PB L 102 van 11.4.2006, blz. 1 ”
```

### eu-reach-regulation-1907-2006 p-ef6554e9eb4b976cda3379ce (context by lk-0c129510-b685-4d54-bd99-046fb6dbce6a)

```text
EG-nr. 247-714-0
inclusief de volgende afzonderlijke isomeren:
a) 4,4’-methyleendifenyldiisocyanaat:
CAS-nr. 101-68-8
EG-nr. 202-966-0
b) 2,4’-methyleendifenyldiisocyanaat:
CAS-nr. 5873-54-1
EG-nr. 227-534-9
c) 2,2’-methyleendifenyldiisocyanaat:
CAS-nr. 2536-05-2
EG-nr. 219-799-4 ◄
1. Mag na 27 december 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van mengsels die bestemd zijn voor levering aan het grote publiek, tenzij de leveranciers er vóór het in de handel brengen voor zorgen dat de verpakking:
a) beschermende handschoenen bevat die aan de vereisten van Richtlijn 89/686/EEG van de Raad (*9) voldoen;
b) onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels voorzien is van de volgende, zichtbare, leesbare en onuitwisbare vermelding:
„— Bij personen die al voor diisocyanaten gesensibiliseerd zijn, kunnen bij gebruik van dit product allergische reacties optreden.
— Personen die lijden aan astma, eczeem of huidproblemen, moeten contact met dit product, inclusief huidcontact, vermijden.
— Dit product niet bij slechte ventilatie gebruiken, tenzij een beschermend masker met een geschikte gasfilter (type A1 overeenkomstig norm EN 14387) wordt gedragen.”
2. Punt 1, onder a), geldt niet voor smeltlijmen.
57. Cyclohexaan
CAS-nr. 110-82-7
```

### eu-reach-regulation-1907-2006 p-877766a5e384e0be0e108368 (cited by lk-0c129510-b685-4d54-bd99-046fb6dbce6a)

```text
EG-nr. 203-806-2
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van contactlijmen op basis van neopreen in een verpakking van meer dan 350 g die bestemd zijn voor levering aan het grote publiek.
2. Contactlijmen op basis van neopreen die cyclohexaan bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op contactlijmen op basis van neopreen die cyclohexaan bevatten in een concentratie van 0,1 gewichtsprocent of meer en na 27 december 2010 in de handel worden gebracht voor levering aan het grote publiek, zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„— Dit product mag niet worden gebruikt bij slechte ventilatie.
— Dit product mag niet worden gebruikt voor het leggen van vloerbedekking”.
58. Ammoniumnitraat (AN)
CAS-nr. 6484-52-2
EG-nr. 229-347-8
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als stof of in mengsels die meer dan 28 gewichtsprocent stikstof in verhouding tot het ammoniumnitraat bevatten, voor gebruik als vaste, enkelvoudige of samengestelde meststof, tenzij de meststof voldoet aan de technische bepalingen voor meststoffen op basis van ammoniumnitraat en met een hoog stikstofgehalte zoals vastgesteld in bijlage III bij Verordening (EG) nr. 2003/2003 van het Europees Parlement en de Raad inzake meststoffen (*10). ►M54 ◄
▼M6
59. Dichloormethaan
CAS-nr. 75-09-2
EG-nr.: 200-838-9
1. Verfafbijtmiddelen die dichloormethaan bevatten in een concentratie van 0,1 gewichtsprocent of meer mogen niet:
a) voor het eerst op de markt worden gebracht voor levering aan het grote publiek of aan beroepsmatige gebruikers na 6 december 2010;
b) op de markt worden gebracht voor levering aan het grote publiek of aan beroepsmatige gebruikers na 6 december 2011;
c) door beroepsmatige gebruikers worden gebruikt na 6 juni 2012.
Voor de toepassing van deze vermelding wordt verstaan onder:
i) „beroepsmatige gebruiker”: iedere natuurlijke of rechtspersoon, met inbegrip van werknemers en zelfstandigen, die in het kader van zijn beroepsactiviteit buiten een industriële installatie verf afbijt;
```

### eu-reach-regulation-1907-2006 p-6fe7ddde8f96b244b6412dec (cited by lk-0c129510-b685-4d54-bd99-046fb6dbce6a)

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

### eu-reach-regulation-1907-2006 p-c64b487f6aa3e2dfa6dba707 (context by lk-0c129510-b685-4d54-bd99-046fb6dbce6a)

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

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007)

```text
Artikel 2
1.
Deze verordening is van toepassing op wegvervoer:
a)
van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
▼M3
a bis)
met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of
▼B
b)
van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd.
2.
Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:
a)
uitsluitend binnen de Gemeenschap; of
b)
tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte.
3.
De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:
a)
```

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (context by lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (context by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000)

```text
Artikel 3
Deze verordening is niet van toepassing op wegvervoer door:
a)
voertuigen die gebruikt worden voor geregelde diensten van personenvervoer over een traject van niet meer dan 50 km;
▼M3
a bis)
voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
▼B
b)
voertuigen waarvan de toegestane maximumsnelheid niet meer dan 40 km per uur bedraagt;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voorzover het vervoer plaatsvindt in het kader van de taak waarmee deze organen zijn belast en onder hun controle valt;
d)
voertuigen, met inbegrip van voertuigen gebruikt bij niet-commerciële vervoersoperaties met betrekking tot humanitaire hulp, die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
```

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (cited by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden beproefd met het oog op de technische ontwikkeling, reparatie of onderhoud, en nieuwe of vernieuwde voertuigen die nog niet in gebruik zijn genomen;
h)
voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;
▼M3
h bis)
voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;
▼B
i)
commerciële voertuigen die krachtens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel vervoer van personen of goederen worden gebruikt.
```

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (cited by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 4
Voor de toepassing van deze verordening gelden de volgende definities:
a)
„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;
b)
„voertuig”: motorrijtuig, trekker, aanhangwagen of oplegger of een combinatie van deze voertuigen, zoals hierna omschreven:
—
„motorrijtuig”: ieder voertuig, gewoonlijk gebruikt voor het vervoer van personen of goederen, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„trekker”: ieder voertuig, in het bijzonder gebouwd voor het trekken, duwen of in beweging brengen van aanhangwagens, opleggers, werktuigen of machines, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„aanhangwagen”: ieder voertuig, bestemd om aan een motorrijtuig of aan een trekker te worden gekoppeld;
—
„oplegger”: een aanhangwagen welke geen vooras heeft en op zodanige wijze aan de trekker of het motorrijtuig wordt gekoppeld dat een belangrijk deel van zijn eigen gewicht en van het gewicht van zijn lading door de trekker of het motorrijtuig wordt gedragen;
c)
„bestuurder”: iedere persoon die het voertuig bestuurt, zelfs gedurende een korte periode, of die zich in het voertuig bevindt is om het, als onderdeel van zijn verplichtingen, zonodig te kunnen besturen;
d)
„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;
e)
„andere werkzaamheden”: alle activiteiten die worden gedefinieerd als arbeidstijd in artikel 3, onder a), van Richtlijn 2002/15/EG, behalve „rijden”, met inbegrip van alle werkzaamheden voor dezelfde of voor een andere werkgever in of buiten de vervoerssector;
```

### eu-driving-times-regulation-561-2006 p-d6d594c922620a5b29238f4c (cited by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
—
op manuele wijze zoals vereist door artikel 16, lid 2 van Verordening (EEG) nr. 3821/85;
k)
„dagelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd tussen het einde van de ene dagelijkse rusttijd en het begin van de volgende dagelijkse rusttijd of tussen een dagelijkse en een wekelijkse rusttijd;
l)
„wekelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd gedurende een week;
m)
„toegestane maximummassa”: de hoogst toegestane totaalmassa van een voertuig, het laadvermogen daaronder begrepen;
▼M4
n)
“geregeld personenvervoer”: “geregeld vervoer” en “bijzondere vorm van geregeld vervoer” zoals gedefinieerd in artikel 2, respectievelijk punt 2 en punt 3, van Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad ( 1 ), hetzij binnenlands, hetzij internationaal;
n bis)
“ongeregeld personenvervoer”: “ongeregeld vervoer” zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, hetzij binnenlands, hetzij internationaal;
▼B
o)
„meervoudige bemanning”: een situatie waarin er zich tijdens elke rijperiode tussen twee opeenvolgende dagelijkse rusttijden of tussen een dagelijkse rusttijd en een wekelijkse rusttijd ten minste twee bestuurders in het voertuig bevinden om het te besturen. Bij meervoudige bemanning is de aanwezigheid van een andere bestuurder of andere bestuurders gedurende het eerste uur facultatief, maar gedurende de resterende periode verplicht;
p)
„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;
q)
„rijperiode”: de bij elkaar opgetelde rijtijd vanaf het ogenblik dat een bestuurder begint te rijden na een rusttijd of een onderbreking, totdat hij een rusttijd neemt of een onderbreking neemt. Een rijperiode kan al dan niet onderbroken worden;
```

### eu-driving-times-regulation-561-2006 p-345226454060e9557c296290 (cited by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
▼M3
r)
„niet-commercieel vervoer”: elk ander vervoer over de weg dan vervoer voor rekening van derden of voor eigen rekening, waarvoor geen directe of indirecte vergoeding wordt ontvangen en dat geen directe of indirecte inkomsten genereert voor de bestuurder van het voertuig of voor anderen en geen verband houdt met een beroeps- of handelsactiviteit.
▼B
HOOFDSTUK II
BEMANNING, RIJTIJDEN, ONDERBREKINGEN EN RUSTTIJDEN
```

### eu-driving-times-regulation-561-2006 p-1e91e318ee20845929306966 (cited by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000, lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006, lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
02006R0561 — NL — 31.12.2024 — 005.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EG) nr. 561/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 15 maart 2006
tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad
(Voor de EER relevante tekst)
(PB L 102 van 11.4.2006, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EG) Nr. 1073/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD van 21 oktober 2009
L 300
88
14.11.2009
►M2
VERORDENING (EU) Nr. 165/2014 VAN HET EUROPEES PARLEMENT EN VAN DE RAAD van 4 februari 2014
```

### eu-driving-times-regulation-561-2006 p-5498413ebd51948f8f2f01d5 (context by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000, lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006, lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
L 60
1
28.2.2014
►M3
VERORDENING (EU) 2020/1054 VAN HET EUROPEES PARLEMENT EN DE RAAD van 15 juli 2020
L 249
1
31.7.2020
►M4
VERORDENING (EU) 2024/1258 VAN HET EUROPEES PARLEMENT EN DE RAAD van 24 april 2024
L 1258
1
2.5.2024
Gerectificeerd bij:
►C1
Rectificatie, PB L 079, 25.3.2011, blz. 26 (561/2006)
►C2
Rectificatie, PB L 195, 20.7.2016, blz. 83 (561/2006)
▼B
VERORDENING (EG) nr. 561/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
```

### eu-driving-times-regulation-561-2006 p-049ebe81938ca8b78a3398aa (context by lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006, lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 8
1.
Een bestuurder moet dagelijkse en wekelijkse rusttijden nemen.
2.
Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben.
Indien het gedeelte van de dagelijkse rusttijd dat binnen die periode van 24 uur valt ten minste negen doch niet meer dan elf uur bedraagt, wordt deze dagelijkse rusttijd als een verkorte dagelijkse rusttijd aangemerkt.
▼M4
2 bis.
Mits de verkeersveiligheid en de arbeidsomstandigheden van de bestuurder niet in gevaar worden gebracht, mag een bestuurder die eenmalig ongeregeld personenvervoer met een duur van ten minste zes opeenvolgende perioden van 24 uur verricht, afwijken van lid 2, eerste alinea, door de dagelijkse rusttijd één keer te nemen binnen maximaal 25 uur na het einde van de vorige dagelijkse of wekelijkse rusttijd, op voorwaarde dat de totale bij elkaar opgetelde rijtijd voor die dag niet meer dan 7 uur bedraagt. Onder dezelfde voorwaarden mag die afwijking twee keer worden gebruikt voor eenmalig ongeregeld personenvervoer met een duur van ten minste acht opeenvolgende perioden van 24 uur. Het gebruik van die afwijking laat de maximale arbeidstijd uit hoofde van het toepasselijke recht onverlet.
▼B
3.
Een dagelijkse rusttijd mag worden verlengd tot een normale wekelijkse rusttijd of een verkorte wekelijkse rusttijd.
4.
Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben.
5.
In afwijking van lid 2 geldt dat een bestuurder die deel uitmaakt van een meervoudige bemanning, een nieuwe dagelijkse rusttijd van ten minste 9 uur moet hebben genomen binnen 30 uur na het einde van een dagelijkse of wekelijkse rusttijd.
▼M3
6.
Per periode van twee opeenvolgende weken neemt een bestuurder ten minste:
a)
```

### eu-driving-times-regulation-561-2006 p-4455dd00a60f7c85e5ad38fe (cited by lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006, lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007)

```text
twee normale wekelijkse rusttijden, of
b)
één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur.
Een wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd.
In afwijking van de eerste alinea mag een bestuurder die internationaal goederenvervoer verricht, buiten de lidstaat van vestiging twee opeenvolgende verkorte wekelijkse rusttijden nemen, op voorwaarde dat de bestuurder in een willekeurige periode van vier opeenvolgende weken ten minste vier wekelijkse rusttijden neemt, waarvan er ten minste twee normale wekelijkse rusttijden zijn.
Voor de toepassing van dit lid wordt een bestuurder geacht internationaal vervoer te verrichten indien de bestuurder de twee opeenvolgende verkorte wekelijkse rusttijden begint buiten de lidstaat van de vestiging van de werkgever en buiten het land van de woonplaats van de bestuurder.
▼M1
6 bis.
►M4 In afwijking van lid 6 mag een bestuurder die eenmalig ongeregeld personenvervoer verricht, de wekelijkse rusttijd voor maximaal twaalf opeenvolgende perioden van 24 uur na een vorige normale wekelijkse rusttijd uitstellen, mits: ◄
▼M4 —————
▼M1
b)
de bestuurder na gebruikmaking van de afwijking:
i)
hetzij twee normale wekelijkse rusttijden neemt,
ii)
hetzij één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur. De verkorting moet evenwel worden gecompenseerd door een equivalente ononderbroken periode van rust die voor het einde van de derde week na het einde van de afwijkende periode moet worden genomen;
c)
na 1 januari 2014 het betreffende voertuig is uitgerust met controleapparatuur die voldoet aan de eisen die worden genoemd in bijlage I B bij Verordening (EEG) nr. 3821/85, en
d)
```

### eu-driving-times-regulation-561-2006 p-e617ee7b741313f1d1130d7b (cited by lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006, lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007)

```text
na 1 januari 2014 het betreffende voertuig, indien de rit wordt afgelegd tussen 22.00 en 6.00 uur, dubbel bemand is, of de in artikel 7 bedoelde rijperiode beperkt is tot drie uur.
De Commissie volgt nauwlettend welk gebruik van deze afwijking wordt gemaakt om ervoor te zorgen dat de zeer strikte voorwaarden inzake verkeersveiligheid in acht worden genomen, in het bijzonder door te controleren dat de totale bij elkaar opgetelde rijtijd gedurende de periode die onder de afwijking valt, niet buitensporig is. Uiterlijk op 4 december 2012 stelt de Commissie een verslag op waarin de gevolgen van de afwijking voor de verkeersveiligheid alsmede de sociale aspecten ervan worden geëvalueerd. Als de Commissie dit aangewezen acht, doet zij een voorstel tot desbetreffende wijziging van deze verordening.
▼M4
De Commissie onderzoekt de opties voor digitalisering van het in artikel 16, lid 4, bedoelde reisblad in de context van bredere digitaliseringsinspanningen in de wegvervoerssector.
▼M3
6 ter.
Iedere reductie van wekelijkse rusttijden wordt gecompenseerd door een equivalente periode van rust die voor het einde van de derde week na de betrokken week en bloc moet worden genomen.
Indien twee verkorte wekelijkse rusttijden overeenkomstig de derde alinea van lid 6 opeenvolgend worden genomen, wordt de volgende wekelijkse rusttijd voorafgegaan door een rusttijd ter compensatie van die twee verkorte wekelijkse rusttijden.
▼B
7.
Rust die wordt genomen ter compensatie van een verkorte wekelijkse rusttijd moet aansluitend op een andere rusttijd van ten minste negen uur worden genomen.
▼M3
8.
De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen. Zij worden genomen in een passend gendervriendelijk verblijf met geschikte slaapfaciliteiten en sanitaire voorzieningen.
Eventuele kosten voor het verblijf buiten het voertuig worden door de werkgever gedekt.
▼M3
8 bis.
Vervoersondernemingen plannen het werk van de bestuurders zodanig dat zij binnen elke periode van vier opeenvolgende weken kunnen terugkeren naar de exploitatievestiging van de werkgever waar de bestuurder normaal gesproken gestationeerd is en waar zijn normale wekelijkse rusttijd begint in de lidstaat van vestiging van de werkgever, of naar zijn woonplaats, zodat hij ten minste één normale wekelijkse rusttijd of een wekelijkse rusttijd van meer dan 45 uur ter compensatie van een verkorte wekelijkse rusttijd kan nemen.
Indien de bestuurder echter twee opeenvolgende verkorte wekelijkse rusttijden heeft genomen overeenkomstig lid 6, plant de vervoersonderneming het werk van de bestuurder zodanig dat de bestuurder vóór het begin van de normale wekelijkse rusttijd van meer dan 45 uur die ter compensatie wordt genomen, kan terugkeren.
De onderneming licht toe hoe zij die verplichting vervult en houdt de documentatie bij op haar zetel om deze op verzoek ter beschikking te kunnen stellen van de controleautoriteiten.
```

### eu-driving-times-regulation-561-2006 p-031606a623d029d7b553eb17 (context by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007)

```text
▼B
9.
Een wekelijkse rusttijd die in twee weken valt, mag in één van beide weken geteld worden, maar niet in beide.
▼M3
10.
Uiterlijk 21 augustus 2022 beoordeelt de Commissie of meer passende regels kunnen worden vastgesteld ten aanzien van bestuurders die ongeregeld personenvervoer verrichten, zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, en brengt daarvan verslag uit aan het Parlement en aan de Raad.
```

### tachograph-royal-decree-2016 p-6316fc95ea0abb21d980d630 (context by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Art. 39. Voor nationaal vervoer verricht binnen een straal van 50 kilometer rond de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen die straal ligt, wordt de minimumleeftijd van de bijrijders teruggebracht tot 16 jaar, op voorwaarde dat zulks geschiedt met het oog op de beroepsopleiding en binnen de grenzen van de nationale arbeidswetgeving.
```

### tachograph-royal-decree-2016 p-75afb259de943532efa038d0 (cited by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :
a) voertuigen van, of zonder bestuurder gehuurd door, de overheid voor het verrichten van wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b) voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door, landbouw-, tuinbouw-, bosbouw-, veeteelt- of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c) land- en bosbouwtrekkers die worden gebruikt voor land- of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat het voertuig bezit, huurt of least;
d) voertuigen of combinaties van voertuigen met een toegestane maximummassa van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieerd in artikel 2, punt 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst voor het bezorgen van goederen in het kader van de universele dienst.
Deze voertuigen mogen alleen binnen een straal van 100 km rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
e) voertuigen die worden gebruikt voor autorijlessen en -examens met het oog op het behalen van een rijbewijs of een getuigschrift van vakbekwaamheid, voor zover ze niet worden gebruikt voor het commerciële goederen- of personenvervoer;
f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
g) voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
h) speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
i) speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
j) voertuigen voor het ophalen van melk op de boerderijen en het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar de boerderijen;
k) speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
l) voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafval;
m) voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslaghavens en spoorwegterminals;
n) voertuigen voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd, of van de markten naar de plaatselijke slachthuizen binnen een straal van 100 km;
[2 o) voertuigen gebruikt voor goederenvervoer binnen een straal van 100 km rond de vestiging van de onderneming, met een maximale toegelaten massa van ten hoogste 4.250 kg, met een elektrische motor en die het voorwerp uitmaken van het proefproject voorzien bij het koninklijk besluit van 16 april 2023 betreffende het rijbewijs vereist voor door waterstof of met een elektrische motor aangedreven bestelwagens.
Deze vrijstelling geldt tot 31 augustus 2026.]2
----------
(1)<KB 2024-12-08/04, art. 9, 004; Inwerkingtreding : 01-02-2025>
```

### tachograph-royal-decree-2016 p-c229ad25139764327c724ff8 (cited by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>
```

### tachograph-royal-decree-2016 p-3d3da42ac9bc06e3f5ed5c40 (cited by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Art. 41. Het is niet verplicht om de verkorting van wekelijkse rusttijd te compenseren zoals voorzien in artikel 8, lid 6, tweede streepje van Verordening 561/2006, bij gebruik van voertuigen voor truckruns : parades met filantropisch en niet-commercieel karakter, waarbij vrachtwagenchauffeurs onbetaald en op trage snelheid een stad of meerdere dorpen in België met gehandicapte kinderen aan boord doorkruisen.
De bestuurders kunnen slechts eenmaal per jaar, op vrijwillige wijze, deelnemen aan deze truckruns, die zich enkel kunnen afspelen in het weekend.
Deze niet-commerciële verplaatsingen mogen noch een concurrentievoordeel opleveren voor de ondernemingen die eraan deelnemen, noch een negatieve invloed hebben op de verkeersveiligheid.
Zowel het ingevulde deelnemersformulier als een afschrift van het besluit van de Europese Commissie van 22 juni 2011 waarbij België wordt gemachtigd een uitzondering toe te staan op de toepassing van artikel 8 van Verordening 561/2006, dienen zich in het voertuig te bevinden. Beide documenten zijn beschikbaar op de website van de Federale Overheidsdienst Mobiliteit en Vervoer.
HOOFDSTUK 4. - Arbeidstijd van de zelfstandige bestuurders
```

### eu-driving-times-regulation-561-2006 p-57ee29088d55ec48907a3ce9 (context by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004)

```text
g)
voertuigen die worden gebruikt voor autorijlessen en ‐examens met het oog op het verkrijgen van een rijbewijs of een getuigschrift van vakbekwaamheid, op voorwaarde dat deze voertuigen niet worden gebruikt voor het commerciële vervoer van goederen of personen;
▼C1
h)
voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, onderhoud van en toezicht op wegen, de deur-aan-deurophaaldienst voor huishoudelijk afval en de verwijdering ervan, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
▼B
i)
voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
j)
speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
k)
speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
▼C2
l)
voertuigen voor het ophalen van melk op boerderijen en/of voor het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar boerderijen;
▼B
m)
speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
n)
voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafvallen;
```

### eu-driving-times-regulation-561-2006 p-97ac278373b7685ed5c1a7d8 (cited by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004)

```text
o)
voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslagcentra en spoorwegterminals;
p)
voertuigen die voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd of van de markten naar de plaatselijke slachthuizen gebruikt worden binnen een straal van ten hoogste ►M2 100 km ◄ ;
▼M3
q)
voertuigen of samenstellen van voertuigen die bouwmachines vervoeren voor een bouwbedrijf binnen een straal van 100 km rond de vestigingsplaats van de onderneming, op voorwaarde dat het besturen van de voertuigen niet de hoofdactiviteit van de bestuurder is;
r)
voertuigen die worden gebruikt voor de levering van stortklaar beton.
▼B
2.
De lidstaten stellen de Commissie in kennis van de uitzonderingen die zij uit hoofde van lid 1 hebben toegestaan en de Commissie brengt deze ter kennis van de andere lidstaten.
3.
Op voorwaarde dat geen afbreuk wordt gedaan aan de doelstellingen van artikel 1 en de bestuurders voldoende worden beschermd, kan een lidstaat na goedkeuring door de Commissie voor voertuigen die worden gebruikt in van tevoren afgebakende gebieden met een bevolkingsdichtheid van minder dan vijf inwoners per vierkante kilometer op zijn grondgebied in de volgende gevallen beperkte uitzonderingen op deze verordening toestaan:
—
voor nationale geregelde diensten van personenvervoer waarvan de dienstregelingen door de autoriteiten zijn bevestigd, uitzonderingen wat betreft de onderbrekingen, en
—
voor binnenlandse goederenvervoersactiviteiten over de weg voor eigen rekening of voor rekening van derden die geen gevolgen hebben voor de interne markt en die nodig zijn om bepaalde sectoren van de industrie op het grondgebied in stand te houden en waarvoor de uitzonderingsbepalingen van deze verordening een straal van maximaal 100 km voorschrijven.
Het wegvervoer waarop deze uitzonderingen van toepassing zijn, kan, uitsluitend om de rit te beginnen of te beëindigen, een rit omvatten naar een gebied met een bevolkingsdichtheid van vijf of meer inwoners per vierkante kilometer. De aard en omvang van dergelijke maatregelen dienen proportioneel te zijn.
```

### eu-driving-times-regulation-561-2006 p-71b967d8dfaff042ea5d87b4 (context by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004)

```text
Artikel 14
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, kunnen lidstaten, na machtiging door de Commissie, uitzonderingen toestaan op de toepassing van de artikelen 6 tot en met 9 van deze verordening op onder uitzonderlijke omstandigheden verrichte vervoersactiviteiten.
▼M3
2.
In dringende gevallen kunnen de lidstaten onder uitzonderlijke omstandigheden voor een periode van ten hoogste 30 dagen een tijdelijke uitzondering toestaan, die naar behoren wordt gemotiveerd en onmiddellijk ter kennis van de Commissie wordt gebracht. De Commissie maakt deze informatie onmiddellijk bekend op een openbare website.
▼B
3.
De Commissie brengt elke krachtens dit artikel verleende uitzondering ter kennis van de andere lidstaten.
▼M3
```

### eu-driving-times-regulation-561-2006 p-09a4cf69ec9516bcb5d89211 (cited by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 12
Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
▼M3
Mits de verkeersveiligheid niet in gevaar komt, mag de bestuurder in uitzonderlijke omstandigheden ook afwijken van artikel 6, leden 1 en 2, en artikel 8, lid 2, door de dagelijkse en wekelijkse rijtijd met maximaal één uur te overschrijden om de exploitatievestiging van de werkgever of zijn woonplaats te kunnen bereiken voor het nemen van een wekelijkse rusttijd.
De bestuurder mag, onder dezelfde omstandigheden, de dagelijkse en wekelijkse rijtijd met maximaal twee uur overschrijden, op voorwaarde dat onmiddellijk vóór het extra rijden een aaneengesloten onderbreking van 30 minuten is genomen, om de exploitatievestiging van de werkgever of de woonplaats van de bestuurder te bereiken met het oog op het nemen van een normale wekelijkse rusttijd.
De bestuurder moet uiterlijk bij aankomst op de bestemming of op de geschikte stopplaats de reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
Iedere verlenging van de rijtijd wordt gecompenseerd door een equivalente periode van rust, die voor het einde van de derde week na de betrokken week en bloc in combinatie met een rusttijd moet worden genomen.
▼B
```

### eu-driving-times-regulation-561-2006 p-bc58449cd239f4a6ffd73dcd (cited by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 13
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:
a)
voertuigen van, of zonder bestuurder gehuurd door, de overheid voor wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b)
voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door landbouw‐, tuinbouw‐, bosbouw‐, veeteelt of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c)
land‐ en bosbouwtrekkers die worden gebruikt voor land‐ of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat deze voertuigen bezit, huurt of least;
▼M2
d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( 4 ) voor het bezorgen van goederen in het kader van de universele dienst.
▼B
Deze voertuigen mogen alleen binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
▼M3
e)
voertuigen die uitsluitend worden gebruikt op eilanden of regio’s die geïsoleerd zijn van de rest van het nationale grondgebied met een oppervlakte van maximaal 2 300 km2 en die niet met de rest van het nationale grondgebied zijn verbonden door een brug, een wad of een tunnel, geschikt voor het verkeer van motorvoertuigen, en die niet grenzen aan een andere lidstaat;
▼B
f)
voor goederenvervoer gebruikte voertuigen, binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf, die worden aangedreven met aardgas of LPG of elektriciteit, met een toegestane maximummassa, met inbegrip van de massa van de aanhangwagens of opleggers, van niet meer dan 7,5 ton;
```

### tachograph-royal-decree-2016 p-7efb6b4113494fa6681bf89a (context by lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007)

```text
Art. 42.Voor de toepassing van dit besluit gelden voor bestuurders die niet aan de definitie van "zelfstandige bestuurder" voldoen, dezelfde plichten en rechten als die welke ter uitvoering van Richtlijn 2002/15 [1 of bijlage Road-1, deel B, afdeling 3 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 voor mobiele werknemers zijn vastgesteld.
----------
(1)<KB 2024-12-08/04, art. 10, 004; Inwerkingtreding : 01-02-2025>
```

### eu-driving-times-regulation-561-2006 p-2cf6e18a7d42caaa88f745d5 (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
f)
„rust”: iedere ononderbroken periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken;
g)
„dagelijkse rusttijd”: de dagelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale dagelijkse rusttijd” en een „verkorte dagelijkse rusttijd” omvat;
—
„normale dagelijkse rusttijd”: een periode van rust van ten minste elf uur. De normale dagelijkse rusttijd kan ook worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt;
—
„verkorte dagelijkse rusttijd”: een periode van rust van ten minste negen uur doch minder dan elf uur;
h)
„wekelijkse rusttijd”: een wekelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale wekelijkse rusttijd” en een „verkorte wekelijkse rusttijd” omvat:
—
„normale wekelijkse rusttijd”: een periode van rust van ten minste 45 uur;
—
„verkorte wekelijkse rusttijd”: een periode van rust van minder dan 45 uur die, onder de voorwaarden van artikel 8, lid 6, kan worden bekort tot minimaal 24 achtereenvolgende uren;
i)
„week”: de periode tussen 00.00 uur op maandag en 24.00 uur op zondag;
j)
„rijtijd”: de duur van de rijactiviteit zoals geregistreerd:
—
automatisch of semi-automatisch door het controleapparaat zoals bepaald in bijlage I en I B van Verordening (EEG) nr. 3821/85; of
```

### eu-driving-times-regulation-561-2006 p-a694eb58040964469d49c634 (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 11
Elke lidstaat kan voor wegvervoer dat geheel op zijn grondgebied plaatsvindt langere minimumonderbrekingen en ‐rusttijden of kortere maximumrijtijd opleggen dan die welke zijn vastgelegd in de artikelen 6 tot en met 9. In dergelijk geval houdt de lidstaat rekening met de toepasselijke collectieve of andere overeenkomsten tussen de sociale partners. Deze verordening blijft evenwel van toepassing op bestuurders die deelnemen aan internationale vervoersactiviteiten.
```

### eu-driving-times-regulation-561-2006 p-fe02e3bd2085c3b741d9608b (context by lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c)

```text
Artikel 19
▼M3
1.
De lidstaten stellen regelgeving vast inzake sancties voor inbreuken op deze verordening en op Verordening (EU) nr. 165/2014 en nemen alle maatregelen die noodzakelijk zijn voor de uitvoering ervan. Die sancties dienen doeltreffend en in verhouding met de ernst van de inbreuken te zijn, zoals vermeld in bijlage III bij Richtlijn 2006/22/EG van het Europees Parlement en de Raad ( 8 ), evenals een afschrikkende werking te hebben en niet-discriminerend te zijn. Geen enkele inbreuk op deze verordening en op Verordening (EU) nr. 165/2014 mag aan meer dan één sanctie of procedure onderworpen worden. De lidstaten stellen de Commissie in kennis van deze regels en maatregelen, samen met de op nationaal niveau gekozen methode en criteria voor de beoordeling van de evenredigheid. De lidstaten delen eventuele latere wijzigingen die van invloed zijn op de bepalingen onmiddellijk mee. De Commissie stelt de lidstaten in kennis van deze regels en maatregelen en van eventuele wijzigingen daarvan. De Commissie zorgt ervoor dat deze informatie in alle officiële talen van de Unie wordt bekendgemaakt op een speciale openbare website met gedetailleerde informatie over dergelijke sancties die van toepassing zijn in de lidstaten van de Unie.
▼M4
2.
De lidstaten zorgen ervoor dat de bevoegde autoriteiten een sanctie kunnen opleggen aan een onderneming en/of bestuurder voor een inbreuk op deze verordening of op Verordening (EU) nr. 165/2014 die zij op hun grondgebied vaststellen en waarvoor nog geen sanctie is opgelegd, ook wanneer die inbreuk is begaan op het grondgebied van een andere lidstaat of van een derde land.
▼B
Wanneer een inbreuk wordt vastgesteld:
—
die niet is begaan op het grondgebied van de betrokken lidstaat, en
—
die is begaan door een onderneming die in een andere lidstaat of een derde land is gevestigd, of door een bestuurder wiens plaats van tewerkstelling zich aldaar bevindt,
kan een lidstaat, bij wijze van uitzondering, tot 1 januari 2009, in plaats van een sanctie op te leggen, de feiten aangaande de inbreuk ter kennis brengen van de bevoegde instantie van de lidstaat of het derde land waar de onderneming gevestigd is of waar zich de plaats van tewerkstelling van de bestuurder bevindt.
3.
Wanneer een lidstaat voor een bepaalde inbreuk een procedure instelt of een sanctie oplegt, verstrekt hij de bestuurder een schriftelijk bewijs daarvan.
4.
De lidstaten zien erop toe dat er een systeem van evenredige sancties, waaronder eventueel financiële sancties, van kracht is voor inbreuken op deze verordening of Verordening (EEG) nr. 3821/85 door ondernemingen, of door de daarbij betrokken afzenders expediteurs, bevrachters, touroperators, hoofd‐ en onderaannemers en uitzendbureaus voor chauffeurs.
```

### eu-driving-times-regulation-561-2006 p-6dc1967ce4e34520ac468825 (cited by lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c)

```text
Artikel 20
1.
De bestuurder moet alle bewijzen die een lidstaat met betrekking tot sancties of het instellen van een procedure heeft verstrekt, bewaren totdat dezelfde inbreuk op deze verordening niet langer tot een tweede procedure of sanctie uit hoofde van de verordening kan leiden.
2.
De bestuurder legt de in lid 1 bedoelde bewijzen op verzoek over.
3.
Een bestuurder die in dienst is bij of ter beschikking gesteld wordt van meer dan één vervoersonderneming, moet elke onderneming de informatie verschaffen die deze nodig heeft om te voldoen aan hoofdstuk II.
```

### eu-driving-times-regulation-561-2006 p-e6a8c82940e533d332731ddd (context by lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c)

```text
Artikel 21
In die gevallen dat een lidstaat oordeelt dat er zich een inbreuk op deze verordening stelt die de verkeersveiligheid op manifeste wijze in gevaar brengt, machtigt zij de bevoegde autoriteiten het betrokken voertuig stil te leggen tot het ogenblik waarop een einde is gemaakt aan de oorzaak van de inbreuk. Een lidstaat kan de bestuurder verplichten een dagelijkse rusttijd te nemen. Een lidstaat kan tevens in voorkomend geval de vergunning van een onderneming intrekken, schorsen of beperken als die onderneming in de betrokken lidstaat is gevestigd, of het rijbewijs van een bestuurder intrekken, schorsen of beperken. De Commissie, handelend volgens artikel 24, lid 2, ontwikkelt richtsnoeren ter bevordering van een geharmoniseerde toepassing van dit artikel.
```


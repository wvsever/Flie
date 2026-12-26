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
  "detail": "run by the remote factory executor at eb5a4a524b5f0e6818b1010846ee19e33c2511f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at eb5a4a524b5f0e6818b1010846ee19e33c2511f8"
 }
]
```

## lk-db01a635-bcf5-43d6-a14c-595d5dd70379

- inputSha256: `425c6a587daf57946ffbd56209eb226f9a63cc92cc0db33d113c372271761e00`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d551cd1f36c9232f749b1a78 (context), eu-reach-regulation-1907-2006/p-db1344ddf3a428cd05580779 (cited), eu-reach-regulation-1907-2006/p-a902922af71ad1e23f99c848 (context), eu-clp-regulation-1272-2008/p-0acc38704defda54fd3b3b91 (context), eu-clp-regulation-1272-2008/p-74e0b7419f9ac97e44b983ec (cited), eu-clp-regulation-1272-2008/p-7dfc92e69611676889ba8c07 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db01a635-bcf5-43d6-a14c-595d5dd70379","kind":"obligation","title":"REACH Article 34(b) — upstream concerns about risk management measures","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-db1344ddf3a428cd05580779","quote":"geven aan de vorige actor of distributeur in de toeleveringsketen de volgende informatie door:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-db1344ddf3a428cd05580779","quote":"alle overige informatie die twijfel kan doen ontstaan over de geschiktheid van de risicobeheersmaatregelen die in een aan hen verstrekt veiligheidsinformatieblad zijn vermeld, zulks uitsluitend voor geïdentificeerd gebruik."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-db1344ddf3a428cd05580779","quote":"De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-db1344ddf3a428cd05580779","quote":"Alle actoren in de toeleveringsketen van een stof of ►M3 mengsel ◄"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-74e0b7419f9ac97e44b983ec","quote":"Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Actor in a substance or mixture supply chain.","evidenceIds":["e1","e2"]},"action":{"text":"Pass information upstream that could call into question the adequacy of risk-management measures in a supplied safety data sheet.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Identified use; information could call into question suitability of measures.","evidenceIds":["e1","e2"]},{"text":"Distributors, who are not actors in the supply chain, must also pass this information on to the previous actor or distributor (last sentence of article 34).","evidenceIds":["e3"]}],"limitations":["Does not establish that the measures are inadequate; communicate the relevant information, and assess workplace safety separately.","LR5 improvement 2026-12-26: the duty of distributors added.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e4","e5","e6","e7","e8","e9"],"note":"Latest start among the parts: the word \"mixture\" in REACH Art. 34, which Art. 57 of Regulation (EC) No 1272/2008 put in place of \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62 of that regulation). Title IV is not among the titles with a later start in Art. 141(2) and (4) and applies since the entry into force on 1 June 2007 (Art. 141(1)) with the earlier word. The rules on the content of safety data sheets, to which point (b) refers, were amended later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e58ef1b7-59c4-48b3-a891-3065cdbde058

- inputSha256: `4788bbb8273a2a3035a60b25eca0d8858ed2b21e7e10fe5949ea5a15d0f9166b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0f070bc3fd2a4b154040dcb8 (context), eu-reach-regulation-1907-2006/p-f7d0ff5a24ec10770444ee74 (cited), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e58ef1b7-59c4-48b3-a891-3065cdbde058","kind":"reference","title":"REACH precautionary principle and safe substances","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f7d0ff5a24ec10770444ee74","quote":"Deze verordening is gebaseerd op het beginsel dat fabrikanten, importeurs en downstreamgebruikers ervoor moeten zorgen dat zij stoffen vervaardigen, in de handel brengen of gebruiken die niet schadelijk zijn voor de gezondheid van de mens of voor het milieu. Zij is gebaseerd op het voorzorgsbeginsel."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Manufacturer, importer or downstream user","evidenceIds":["e1"]},"action":{"text":"Ensure substances manufactured, placed on the market or used do not adversely affect human health or the environment, as the general principle underpinning REACH.","evidenceIds":["e1"]},"limitations":["Article 1(3) states the principle on which the Regulation is based; it is not a stand-alone duty with its own conditions. The operative duties of a downstream user are in the other articles, such as Articles 34 and 37 to 39.","Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-26: classified as a reference, because the article states a principle and no operative duty.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-06-01","evidenceIds":["e1","e2"],"note":"Art. 1(3) is in Title I of REACH, which is not among the titles with a later start in Art. 141(2) and (4), so it applies from the entry into force on 1 June 2007 (Art. 141(1)). The archived consolidated version shows no later amendment of the quoted text. It states a principle; the operative duties start with their own titles."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d

- inputSha256: `d288fcd4561dfbbaf0e2091a36cc6923f22bbb56ab338ddab702e5c6fe255476`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fe3675b2482262ca67eefc32 (context), eu-clp-regulation-1272-2008/p-405745b0e3832d4c8d0ce39b (cited), eu-clp-regulation-1272-2008/p-d8b472b8b264f6a18d27c7a8 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-amending-regulation-2024-2865/p-c58944fbb536e7780d2adf9e (context), eu-clp-amending-regulation-2024-2865/p-d029ceb961b5521cfe079d26 (cited), eu-clp-amending-regulation-2024-2865/p-42261f18ca80ae08fca0d007 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (cited), eu-clp-application-dates-regulation-2025-2439/p-df7777feabbe958d68afedd7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d","kind":"obligation","title":"CLP Regulation art. 29(3) with Annex II, Part 5 (new wording, applies from 1 January 2028): ready-mixed cement and concrete in the wet state that is hazardous and offered to the public without packaging is accompanied by a copy of the label elements of art. 17","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405745b0e3832d4c8d0ce39b","quote":"Stortklaar cement en beton in natte toestand gaan vergezeld van een afschrift van de etiketteringselementen overeenkomstig artikel 17."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst."},{"id":"e3","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-d029ceb961b5521cfe079d26","quote":"deel 5 wordt vervangen door:\n“DEEL 5: GEVAARLIJKE STOFFEN EN MENGSELS WAAROP ARTIKEL 29, LID 3, VAN TOEPASSING IS\nStortklaar cement en beton in natte toestand gaan vergezeld van een afschrift van de etiketteringselementen overeenkomstig artikel 17."},{"id":"e4","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“3 bis. Artikel 1, punten 14, 15, punt c), 26 en 27, bijlage I, punten 2 en 3, en bijlage II, punt 2, zijn van toepassing met ingang van 1 januari 2028.”"},{"id":"e5","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-ac9bd87bfff7f6e06f31ec77","quote":"mogen stoffen en mengsels tot en met 31 december 2027 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punt 14, punt 15, c), en punt 26 van deze verordening en bijlage I, punten 2 en 3, en bijlage II, punt 2, bij deze verordening."},{"id":"e6","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"}],"actor":{"text":"Whoever offers the ready-mixed cement or wet concrete to the public without packaging; the text names no actor.","evidenceIds":["e1","e2"]},"action":{"text":"Sends a copy of the label elements of art. 17 with the material.","evidenceIds":["e1"]},"conditions":[{"text":"The material is a hazardous mixture named in Part 5 of Annex II and is offered to the public without packaging (art. 29(3)).","evidenceIds":["e2"]}],"timing":[{"text":"This wording of Part 5 was brought in by Annex II, point 2, of Regulation (EU) 2024/2865. That point applies from 1 January 2028 (art. 2(3a) of that regulation, inserted by Regulation (EU) 2025/2439). The consolidated CLP text prints the new wording without this date.","evidenceIds":["e3","e4"]},{"text":"Until 31 December 2027 the new wording may already be followed by way of derogation from the Part 5 that applied on 9 December 2024 (art. 2(6) of Regulation (EU) 2024/2865, added by Regulation (EU) 2025/2439).","evidenceIds":["e5"]}],"limitations":["Verify application dates and scope; a delivery ticket or digital record is not automatically sufficient unless all applicable requirements are met.","The former Part 5, which applies until then, is not archived, so what it says about ready-mixed cement and concrete is UNKNOWN here. Whether a delivery to a professional building site is an offer \"to the public\" is not settled by the texts read; for professional users the safety data sheet rules of REACH art. 31 must be checked separately.","LR5 improvement 2026-12-26: the conditions of art. 29(3) and the start date of the quoted wording added.","LR5 improvement 2026-12-26: the option to use the new wording before 2028 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e4","e3","e6"],"note":"Future rule. Annex II, point 2, of Regulation (EU) 2024/2865, which replaces Part 5, applies from 1 January 2028 (Art. 2(3 bis), inserted by Regulation (EU) 2025/2439; the earlier date was 1 July 2026). Until 31 December 2027 this wording may be followed voluntarily; the former Part 5 is not archived, but recital 20 of Regulation (EU) 2024/2865 says that a rule on ready-mixed cement and wet concrete already existed. The present Art. 29(3) starts earlier, on 1 July 2026 (Art. 1, point 13)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100

- inputSha256: `e2c745b37acc7e3d5d96204c5a5cb5279d1265958e0595e6f32c49635d7ba838`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (cited), eu-ai-act-regulation-2024-1689/p-6c983c5fcebdc0481d942c94 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100","kind":"obligation","title":"AI Act (Regulation (EU) 2024/1689) art. 11(1) with Annex IV, point 1(b), (d) and (e): the technical documentation of a high-risk AI system describes its interaction with outside hardware and software, the forms in which it is placed on the market or put into service, and the hardware it runs on (applies from 2 December 2027 or 2 August 2028)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"hoe het AI-systeem interageert of kan worden gebruikt om te interageren met hardware of software, ook met andere AI-systemen die geen deel uitmaken van het AI-systeem zelf, indien van toepassing;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de beschrijving van alle vormen waarin het AI-systeem in de handel wordt gebracht of in gebruik wordt gesteld, zoals in hardware ingebedde softwarepakketten, downloads of API’s;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de beschrijving van de hardware waarop het AI-systeem moet worden uitgevoerd;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en\nii)\n2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"}],"actor":{"text":"The provider of a high-risk AI system. Art. 11 is worded in the passive and does not name the provider; the provider duties (art. 16) were not quoted here.","evidenceIds":["e4"]},"action":{"text":"Document applicable external hardware/software interactions, forms of market placement or putting into service, and execution hardware.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The AI system is high-risk. The documentation is drawn up before the system is placed on the market or put into service and is kept up to date.","evidenceIds":["e4"]}],"exceptions":[{"text":"SMEs, start-ups included, and small mid-caps may give the Annex IV elements in a simplified way, using the form of the Commission.","evidenceIds":["e5"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to those under art. 6(1) and Annex I (art. 113(c)). Not yet applicable on 26 December 2026.","evidenceIds":["e6"]},{"text":"Systems placed on the market or put into service before that date are covered only if their design changes significantly from that date. Systems meant for use by public authorities have a separate final date (art. 111(2)).","evidenceIds":["e7"]}],"limitations":["Read Article 11 and full Annex IV; not a blanket documentation duty for all software.","Whether a given software product is a high-risk AI system (art. 6) is not decided here.","LR5 improvement 2026-12-26: the high-risk condition of art. 11(1), the simplified form and the application dates of arts. 111 and 113 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e8","e6"],"note":"Future rule. Article 11 of Regulation (EU) 2024/1689 (AI Act), which makes Annex IV binding, is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101

- inputSha256: `f59ada65201b624ce84a233b44e614abfde7e25cc5abd059557df5bfd9d02ebe`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (cited), eu-ai-act-regulation-2024-1689/p-6c983c5fcebdc0481d942c94 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101","kind":"obligation","title":"AI Act (Regulation (EU) 2024/1689) art. 11(1) with Annex IV, point 1(g) and (h): the technical documentation of a high-risk AI system holds a basic description of the user interface and the instructions for use for the deployer (applies from 2 December 2027 or 2 August 2028)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"gebruiksinstructies voor de gebruiksverantwoordelijke en een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt, indien van toepassing."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en\nii)\n2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"}],"actor":{"text":"The provider of a high-risk AI system. Art. 11 is worded in the passive and does not name the provider; the provider duties (art. 16) were not quoted here.","evidenceIds":["e3"]},"action":{"text":"Include the specified interface description and applicable instructions for the deployer.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The AI system is high-risk. The documentation is drawn up before the system is placed on the market or put into service and is kept up to date.","evidenceIds":["e3"]}],"exceptions":[{"text":"SMEs, start-ups included, and small mid-caps may give the Annex IV elements in a simplified way, using the form of the Commission.","evidenceIds":["e4"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to those under art. 6(1) and Annex I (art. 113(c)). Not yet applicable on 26 December 2026.","evidenceIds":["e5"]},{"text":"Systems placed on the market or put into service before that date are covered only if their design changes significantly from that date. Systems meant for use by public authorities have a separate final date (art. 111(2)).","evidenceIds":["e6"]}],"limitations":["Read Article 11 and Annex IV scope; distinguish documentation from delivery of instructions under other provisions.","Whether a given software product is a high-risk AI system (art. 6) is not decided here.","LR5 improvement 2026-12-26: the high-risk condition of art. 11(1), the simplified form and the application dates of arts. 111 and 113 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e7","e5"],"note":"Future rule. Article 11 of Regulation (EU) 2024/1689 (AI Act), which makes Annex IV binding, is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102

- inputSha256: `b5e141e1bc766770223f8e85d58b7c1ebd08e2d895e8e1b95f20a99dec42a06e`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (cited), eu-ai-act-regulation-2024-1689/p-6c983c5fcebdc0481d942c94 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102","kind":"obligation","title":"AI Act (Regulation (EU) 2024/1689) art. 11(1) with Annex IV, point 2(a): the technical documentation of a high-risk AI system describes the methods and steps of its development, including the use of pre-trained systems or tools of third parties (applies from 2 December 2027 or 2 August 2028)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de uitgevoerde methoden en stappen voor de ontwikkeling van het AI-systeem, met inbegrip van, indien relevant, het gebruik van door derden geleverde vooraf getrainde systemen of hulpmiddelen en hoe die zijn gebruikt, geïntegreerd of aangepast door de aanbieder;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en\nii)\n2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"}],"actor":{"text":"The provider of a high-risk AI system. Art. 11 is worded in the passive and does not name the provider; the provider duties (art. 16) were not quoted here.","evidenceIds":["e2"]},"action":{"text":"Document development methods and steps, including relevant use, integration or adaptation of third-party pretrained systems or tools.","evidenceIds":["e1"]},"conditions":[{"text":"The AI system is high-risk. The documentation is drawn up before the system is placed on the market or put into service and is kept up to date.","evidenceIds":["e2"]}],"exceptions":[{"text":"SMEs, start-ups included, and small mid-caps may give the Annex IV elements in a simplified way, using the form of the Commission.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to those under art. 6(1) and Annex I (art. 113(c)). Not yet applicable on 26 December 2026.","evidenceIds":["e4"]},{"text":"Systems placed on the market or put into service before that date are covered only if their design changes significantly from that date. Systems meant for use by public authorities have a separate final date (art. 111(2)).","evidenceIds":["e5"]}],"limitations":["Read complete Annex IV point 2 and applicability; not a claim that every tool requires third-party disclosure.","Whether a given software product is a high-risk AI system (art. 6) is not decided here.","LR5 improvement 2026-12-26: the high-risk condition of art. 11(1), the simplified form and the application dates of arts. 111 and 113 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e6","e4"],"note":"Future rule. Article 11 of Regulation (EU) 2024/1689 (AI Act), which makes Annex IV binding, is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c05-8d95-4ea7-aaf6-3ae074f06104

- inputSha256: `cfa4d43d895d675339759c1bb7e674a84ec0330fdb533db66f0b51ea176856b7`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-2c73b5170e639d03bb43644d (context), eu-clp-regulation-1272-2008/p-6897d85eed5ceb3f05afce46 (cited), eu-clp-regulation-1272-2008/p-c068a7f1465d4125135a13c5 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c05-8d95-4ea7-aaf6-3ae074f06104","kind":"deadline","title":"CLP Annex I 4.3.2.5: PBT and vPvB substance transition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6897d85eed5ceb3f05afce46","quote":"Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.3.2.1 tot en met 4.3.2.4 ingedeeld."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6897d85eed5ceb3f05afce46","quote":"Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.3.2.1 tot en met 4.3.2.4 te worden ingedeeld."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen."}],"actor":{"text":"The manufacturer, importer or downstream user who classifies the substance before placing it on the market (art. 4(1)).","evidenceIds":["e3"]},"action":{"text":"Classifies substances by the criteria of points 4.3.2.1 to 4.3.2.4.","evidenceIds":["e1","e2"]},"timing":[{"text":"From 1 May 2025 at the latest; for substances placed on the market before 1 May 2025 not required until 1 November 2026.","evidenceIds":["e1","e2"]}],"limitations":["Verify current amendments, marketing date and scope; distinguish substance and mixture dates.","LR5 improvement 2026-12-26: the dates moved to the timing and the actor named after art. 4(1).","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e1","e2"],"note":"Latest starting day set by Annex I, point 4.3.2.5, of Regulation (EC) No 1272/2008: \"from 1 May 2025 at the latest\". Substances placed on the market before that day were exempt until 1 November 2026; that exemption has ended. Points 4.3.2.1 to 4.3.2.4 were inserted by Delegated Regulation (EU) 2023/707 (M32), so voluntary earlier use is possible."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c06-8d95-4ea7-aaf6-3ae074f06105

- inputSha256: `b3049dd321fe90a3b63add12b0b991c9c4c828d0d55cf5366c363665f9d3686b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-acb5bec2599a66349782b492 (context), eu-clp-regulation-1272-2008/p-38ebcd2024b08b45db52df28 (cited), eu-clp-regulation-1272-2008/p-9c950b060ede42e4f8eccea9 (cited), eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (context), eu-clp-regulation-1272-2008/p-ac73333b91d61249bc65f767 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c06-8d95-4ea7-aaf6-3ae074f06105","kind":"obligation","title":"CLP Regulation Annex I, table 4.2.2, note 1: for a mixture that contains at least 0.1 % of a category 2 endocrine disruptor for the environment a safety data sheet must be available on request","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-38ebcd2024b08b45db52df28","quote":"Als een hormoonontregelaar met gevolgen voor het milieu van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-38ebcd2024b08b45db52df28","quote":"Noot: de concentratiegrenzen in deze tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent)."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-38ebcd2024b08b45db52df28","quote":"Hormoonontregelaar met gevolgen voor het milieu, categorie 2 | | ≥ 1 % [Noot 1 ]"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 4.2.3.1 tot en met 4.2.3.3 ingedeeld.\nMengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 4.2.3.1, 4.2.3.2 en 4.2.3.3 te worden ingedeeld."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-38ebcd2024b08b45db52df28","quote":"Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.2.2.1 tot en met 4.2.2.3 ingedeeld.\nStoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.2.2.1 tot en met 4.2.2.3 te worden ingedeeld."}],"actor":{"text":"The supplier of the mixture, towards the recipient who asks for the sheet (REACH art. 31(3)); note 1 itself names no actor.","evidenceIds":["e1","e2"]},"action":{"text":"Has a safety data sheet for the mixture available on request.","evidenceIds":["e1"]},"timing":[{"text":"The mixture criteria of section 4.2.3 apply from 1 May 2026 at the latest; mixtures placed on the market before that date need not be classified under them until 1 May 2028 (4.2.3.4). Whether this transition also covers note 1 is not said expressly.","evidenceIds":["e5"]},{"text":"The substance criteria apply from 1 May 2025 at the latest; for substances placed on the market before that date not required until 1 November 2026 (4.2.2.4).","evidenceIds":["e6"]}],"quantities":[{"text":"At least 0.1 % of a category 2 endocrine disruptor for the environment, by weight for solids and liquids and by volume for gases.","evidenceIds":["e1","e3"]},{"text":"Context: from 1 % the mixture itself is classified in category 2.","evidenceIds":["e4"]}],"limitations":["Verify applicable transition dates and current REACH obligations; no independent classification.","LR5 improvement 2026-12-26: the 0.1 % trigger, the classification limit and the transition dates of points 4.2.2.4 and 4.2.3.4 stated.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-01","evidenceIds":["e5"],"note":"Annex I, point 4.2.3.4, of Regulation (EC) No 1272/2008: the mixture criteria, which include table 4.2.2 and its note 1, apply from 1 May 2026 at the latest. For mixtures placed on the market before that day the criteria are not required until 1 May 2028; the text does not say expressly whether this also covers note 1, or whether note 1 applied earlier. This is the later of the possible starts for new mixtures."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106

- inputSha256: `93ae29bea1e6662853fb539b658c89ee3b8cf0c8f213eeab609495dac628f52e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0872254eb302a753c99788f5 (context), eu-clp-regulation-1272-2008/p-04ec103901acc37c9a57af63 (cited), eu-clp-regulation-1272-2008/p-060fa2ee9cd0ff6e640a48e8 (context), eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106","kind":"obligation","title":"CLP Regulation Annex I, table 3.6.2, note 1: for a mixture that contains at least 0.1 % of a category 2 carcinogen a safety data sheet is made available on request","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-04ec103901acc37c9a57af63","quote":"Als een kankerverwekkende stof van categorie 2 in een concentratie van ten minste 0,1 % in het mengsel aanwezig is, wordt op verzoek een veiligheidsinformatieblad voor het mengsel beschikbaar gesteld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-04ec103901acc37c9a57af63","quote":"De concentratiegrenzen in bovenstaande tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent)."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-04ec103901acc37c9a57af63","quote":"Kankerverwekkend, categorie 2 | — | — | ≥ 1,0 % [noot 1]"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"}],"actor":{"text":"The supplier of the mixture, towards the recipient who asks for the sheet (REACH art. 31(3)); note 1 itself names no actor.","evidenceIds":["e1","e2"]},"action":{"text":"Makes a safety data sheet for the mixture available on request.","evidenceIds":["e1"]},"conditions":[{"text":"REACH art. 31(3)(b) sets the duty for mixtures that do not meet the criteria for classification as hazardous but contain at least 0.1 % by weight (non-gaseous mixtures). The rules for mixtures that are classified as hazardous (art. 31(1)) are not restated here.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"At least 0.1 % of a category 2 carcinogen, by weight for solids and liquids and by volume for gases.","evidenceIds":["e1","e4"]},{"text":"Context: from 1.0 % the mixture itself is classified as a category 2 carcinogen.","evidenceIds":["e5"]}],"limitations":["Read full table and current REACH Article 31; this is not the mixture classification threshold or a safe exposure level.","LR5 improvement 2026-12-26: the 0.1 % trigger, its unit, the classification limit and the link with REACH art. 31(3) stated.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e6","e7"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. Note 1 itself is original text (mark B) and is part of the mixture criteria of Title II, which apply from 1 June 2015 (Art. 62), as does the quoted Art. 31(3) of REACH (Art. 59). But table 3.6.2, quoted for the 1.0 % limit, comes in its present form from Regulation (EU) No 487/2013 (M4, published 1 June 2013). The start clause of that act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-002612de-23f0-4659-b3e2-1309738ddc61

- inputSha256: `2cf3e6e21f2cfb0fd7504b90e751f01cf182023273110bca0cc38c231add9188`
- dependencyDigests: `{"lk-07fde9d5-43cc-4389-8f09-8562242e5fac": "4ddb4dfaaedd277de885bca8b87ac2e28a1386fb109cb8e63c9f321133c097d1"}`
- passages: pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (cited), pipelines-works-royal-decree-1988/p-47a0b23ea1202b2d0795436a (cited), pipelines-works-royal-decree-1988/p-37dda205312d282f0a8f92b1 (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-002612de-23f0-4659-b3e2-1309738ddc61","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 3, third paragraph (chapter II, from 1 July 2019): within fifteen working days after the notification by the client or designer the transporters give the useful available information on existing installations, with location plans, and the safety rules for before and after the start of the works","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"De bepalingen van dit artikel zijn van toepassing op de werken die geen kleine geplande werken zijn, noch herstellingswerken die spoed eisen."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"Binnen vijftien werkdagen na de ontvangst van deze kennisgeving, geven de vervoerders de nuttige beschikbare inlichtingen over de bestaande vervoerinstallaties"},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"waaronder de situatieplannen van de bestaande en, in voorkomend geval, de in ontwerp zijnde vervoerinstallaties alsook de veiligheidsvoorschriften die voor en na de start van de werken moeten worden nageleefd."},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>"}],"actor":{"text":"The transporters (holders of a transport permit) that received the notification.","evidenceIds":["e4"]},"action":{"text":"Give the client or designer the useful available information on the existing installations, including location plans of existing and, where applicable, planned installations, and the safety rules to follow before and after the start of the works.","evidenceIds":["e4","e11"]},"conditions":[{"text":"Applies to works that are neither small planned works nor urgent repair works, under chapter II, that is, when the works do not fall under chapter III (works whose client is a transporter or a recognised operator of underground public utility works).","evidenceIds":["e1","e7"]}],"timing":[{"text":"Within fifteen working days after receiving the notification.","evidenceIds":["e4"]}],"quantities":[{"text":"Fifteen working days.","evidenceIds":["e4"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","The decree does not say what happens if a transporter does not answer within fifteen working days; art. 5 (separate proposition) bars works in a protected zone until the contractor has received the information from all transporters concerned.","Split on 26 December 2026 from lk-e2500539-d84e-43a5-a6c4-f592766650ca; this record states only the answer of the transporters within fifteen working days (art. 3, third paragraph).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e2500539-d84e-43a5-a6c4-f592766650ca","evidenceIds":["e4"],"note":"Atomic successor: the answer of the transporters within fifteen working days (art. 3, third paragraph)."},{"type":"DEPENDS_ON","target":"lk-07fde9d5-43cc-4389-8f09-8562242e5fac","evidenceIds":["e4"],"note":"The term starts with the notification stated there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e12","e13"],"note":"Start of the present wording of Arts. 2 and 3 of the Royal Decree of 21 September 1988, as replaced by the Royal Decree of 22 April 2019 (Justel markers). The definitions in Art. 1 have the same start. An earlier wording of the decree applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-0c794476-255b-4aaa-b7bb-d0fdcbc8ae9c

- inputSha256: `8499d0e0fe59912e690cd6847ec6f5ca72ede643f5590ea3a5b8d3762d5db7ee`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (context), ghent-infrastructure-works-regulation-2021/p-28c65a554e44af7eabfbf693 (cited), ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c794476-255b-4aaa-b7bb-d0fdcbc8ae9c","kind":"prohibition","title":"Ghent NINF regulation, interpretative note to art. 38: the site zone may not be used to park passenger cars; site vans or trucks may stand in it only if needed for the works and in line with the permit, and otherwise park lawfully elsewhere","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De werfzone mag niet gebruikt worden voor het parkeren van personenvoertuigen. Het stallen van werfwagens"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"(lichte vrachtwagens of vrachtwagens) binnen de werfzone kan enkel indien dit noodzakelijk is voor de"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"uitvoering van de werken en voor zover dit conform is met de verleende vergunning. Zoniet moet er reglementair"},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"geparkeerd worden op een andere plaats."}],"actor":{"text":"Whoever uses the site zone of works in Ghent; the note does not name the actor. For Flie: the contractor and its workers.","evidenceIds":["e1"]},"action":{"text":"Do not park passenger cars in the site zone; keep site vans or trucks there only if needed for the works and in line with the permit; otherwise park lawfully elsewhere.","evidenceIds":["e1","e8","e22","e23"]},"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e13"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: this parking rule can be shown as information for a Ghent site; Flie tracks no vehicles or locations.","LR5 improvement 2026-12-24: after two Opus final reviews, the instruction to park lawfully elsewhere is added to the parking rule (claude-w25-rev-a f1, claude-w25-rev-b f1). Quotations re-read against the archived text.","Split on 26 December 2026 from lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d; this record states only the use of the site zone for vehicles.","The storage regime of art. 38 is stated in lk-a202c2f2-97dd-4f99-af9e-0d2b2e571a75.","LR5 improvement 2026-12-26: remarks on storage that belong to the sibling record removed.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d","evidenceIds":["e1"],"note":"Atomic successor: the use of the site zone for vehicles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e13"],"note":"Art. 69 of the Ghent regulation on infrastructure and utility works: in force from 1 April 2021, except chapter III (annual authorisation). Art. 38, on which this record rests, is outside that chapter. Permits given before that date stay valid under the transitional rule of art. 69. The archived copy is the text approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87

- inputSha256: `4f187de01dd28f4ea30f3890e9be030b0c47c6fb81798bd6c234dbd93e290cdf`
- dependencyDigests: `{}`
- passages: vehicle-technical-royal-decree-1968/p-41a26f23fe4c6fb245ed3776 (context), vehicle-technical-royal-decree-1968/p-4ae2b15c048342e2c4cb7008 (cited), vehicle-technical-royal-decree-1968/p-f728424dcb8210f9a132d901 (cited), vehicle-technical-royal-decree-1968/p-28c726b1879e930efa0556f5 (context), vehicle-technical-royal-decree-1968/p-5586fee48b8b82d1e2175477 (context), vehicle-technical-royal-decree-1968/p-065bffd0c9260ab2872f39c8 (cited), vehicle-technical-royal-decree-1968/p-da87c138bf6eff6a780c0723 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87","kind":"obligation","title":"Technical regulation of cars (royal decree of 15 March 1968), art. 28: vehicles used to build, maintain, supervise or inspect the road network and installations on, above or under the roads may carry one or two orange-yellow flashing lights; tow trucks and vehicles wider than 3 m must; the minister may allow other vehicles","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e8","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-4ae2b15c048342e2c4cb7008","quote":"De takelauto's en de voertuigen waarvan de breedte meer dan 3 m bedraagt moeten"},{"id":"e9","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-4ae2b15c048342e2c4cb7008","quote":"de voertuigen die gebruikt worden voor de aanleg, het onderhoud, het toezicht of de controle van het wegennet en van de inrichtingen op, boven of onder de wegen"},{"id":"e10","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-4ae2b15c048342e2c4cb7008","quote":"oranje-gele knipperlichten voeren die zo geplaatst zijn dat zij in alle richtingen zichtbaar zijn."},{"id":"e11","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-f728424dcb8210f9a132d901","quote":"Minister bevoegd voor het wegverkeer of zijn gemachtigde]12 andere voertuigen toelaten"},{"id":"e12","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-065bffd0c9260ab2872f39c8","quote":"(12)<KB 2022-03-09/07, art. 2, 091; Inwerkingtreding : 08-04-2022>"},{"id":"e13","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-f728424dcb8210f9a132d901","quote":"<KB 1988-05-09/33, art. 2, 003; Inwerkingtreding : 11-07-1988>"}],"actor":{"text":"Whoever puts such a vehicle on the road; the text addresses the vehicles.","evidenceIds":["e8","e9"]},"action":{"text":"Fit one or two orange-yellow flashing lights where the vehicle must carry them; fit them on the other listed vehicles only if wanted.","evidenceIds":["e8","e9","e10"]},"conditions":[{"text":"The lights are placed so that they are visible in all directions.","evidenceIds":["e10"]}],"exceptions":[{"text":"The minister for road traffic or a delegate may allow other vehicles to carry them.","evidenceIds":["e11"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026). Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","The two cases of § 1 are listed as 1° and 2° without a connecting word; the 1975 wording (\"of\") and the report point to either case sufficing, but the Code itself does not say so and the French text was not read. Art. 28 of the technical regulation of cars (`vehicle-technical-royal-decree-1968`, Justel consolidation without version dates, read on 10 December 2026) appears in the copy in a general version and in Walloon, Brussels and Flemish versions; the quoted sentences are taken from the general version and the list of vehicles reads the same in the regional versions checked. Whether a contractor's vehicle that serves a site but not the road network or installations on, above or under the roads is covered, and any ministerial authorisation, were not established. Specific duties in § 2 for tow trucks, agricultural vehicles and others are not covered.","Fitting the lights does not allow their use: use is governed by the road code. Other vehicles listed in art. 28 and the special permits of the regions were not listed here.","Split on 26 December 2026 from lk-274f12b5-3836-4dc7-8246-30740dd9974b; this record states only which vehicles may or must carry the lights.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-274f12b5-3836-4dc7-8246-30740dd9974b","evidenceIds":["e8"],"note":"Atomic successor: which vehicles may or must carry the lights."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-08","evidenceIds":["e11","e12","e13"],"note":"Latest start among the parts stated: art. 28, § 2, 1°, c), point 5 of the royal decree of 15 March 1968 names the minister for road traffic or a delegate in the wording of the royal decree of 9 March 2022, in force on 8 April 2022 (marker 12 in the general version). The main rule on who must or may carry the lights is older: the marker at point 5 gives the royal decree of 9 May 1988, in force on 11 July 1988. The Walloon, Brussels and Flemish versions of the article have their own markers."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4d339ce5-f22f-466e-98c9-e5bf589ee403

- inputSha256: `f22947f8960900e41b8fadb988c90372a9ea58b1e7b6b9bd5c6f3d80790b8409`
- dependencyDigests: `{"lk-797e836b-ad47-461b-9d57-b8e45455df42": "3aa14e357f6a58b370031a080cb8de7e749ba488a66233a7859b3dc445e858de"}`
- passages: flemish-energy-decree-2009/p-5af36b96e82dadebd35605eb (context), flemish-energy-decree-2009/p-33f28e5774e123ef79c2683d (cited), flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (context), flemish-energy-decree-2009/p-98d31684e3ee09b60910b22c (context), flemish-energy-decree-2009/p-11dcd52568b9b8585b8b35a9 (cited), flemish-energy-decree-2009/p-ae189a9619895107a530e8d3 (context), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context), flemish-energy-decree-2009/p-99e5af68e6edc6cf584259e7 (cited), flemish-energy-decree-2009/p-3c97ca3c283912f4ee4719c3 (cited), flemish-energy-decree-2009/p-5d326a5954229dc86cf02802 (context), flemish-energy-decree-2009/p-96a32c9eafa2c468cc641349 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4d339ce5-f22f-466e-98c9-e5bf589ee403","kind":"financial","title":"Flemish Energy Decree art. 13.4.10 § 1/0/1: if the energy expert does not deliver the corrected EPC within the term of the VEKA notice, VEKA imposes a fine of EUR 500 and a new term, and after that EUR 10 per day","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"§1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-11dcd52568b9b8585b8b35a9","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief."},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-3c97ca3c283912f4ee4719c3","versionId":"1540878","versionStart":"2026-03-21","quote":"Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden."},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-96a32c9eafa2c468cc641349","versionId":"1540878","versionStart":"2026-03-21","quote":"De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar"}],"actor":{"text":"VEKA, against the energy expert in default.","evidenceIds":["e6","e7"]},"action":{"text":"Gives notice to comply within a set term; after that term imposes a fine and sets a new term; after the new term imposes a fine in the form of a penalty payment.","evidenceIds":["e6","e7"]},"conditions":[{"text":"Breach of the duty to deliver a corrected EPC (§ 1, second paragraph, or § 1/0).","evidenceIds":["e6"]},{"text":"The procedure of art. 13.4.8 applies correspondingly (§ 4): VEKA notifies the fine with reasons by registered letter; the person concerned may send counter-arguments by registered letter within thirty days, after which the decision is final; payment within sixty days after the notification; the claim lapses after five years.","evidenceIds":["e11","e12","e13","e14","e15"]}],"quantities":[{"text":"EUR 500 after the first term; EUR 10 for each day the new term is exceeded.","evidenceIds":["e9","e10"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Distinguish discretionary sanctions from mandatory post-default penalties, hearing requirement and separate suspension breach. Verify exact subsection.","Split on 26 December 2026 from lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a; this record states only the fines after default (§ 1/0/1).","LR5 improvement 2026-12-26: the procedure of art. 13.4.8 read and stated.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a","evidenceIds":["e6"],"note":"Atomic successor: the fines after default (§ 1/0/1)."},{"type":"DEPENDS_ON","target":"lk-797e836b-ad47-461b-9d57-b8e45455df42","evidenceIds":["e6"],"note":"The fines punish the breach of that order."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e6","e7","e11","e12"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.10 of the Energy Decree of 8 May 2009, which holds the notice and both fines (§ 1/0/1), and of art. 13.4.8 on the procedure, which has the same start. The act that made this version is not archived, so an earlier wording may have applied before this date and a transitional rule was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-608832f4-cb9a-47e7-88b2-d4505472b646

- inputSha256: `861a4183790a8c64b3d34b9c466a23d0261ebe41891923eec97ee899d9f82790`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-37dda205312d282f0a8f92b1 (context), pipelines-works-royal-decree-1988/p-c218bbbc97c7ee129e09cb22 (cited), pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (cited), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (cited), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-47a0b23ea1202b2d0795436a (context), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-608832f4-cb9a-47e7-88b2-d4505472b646","kind":"prohibition","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 5 (chapter II, from 1 July 2019; not for clients that are transporters or recognised operators of underground public-utility works, to whom chapter III applies): except for urgent repairs, which need prior telephone contact and consultation with the transporters (art. 5/1), works in a protected zone may not start before the contractor has received the useful information from all transporters concerned, and may only be carried out after the contractor, in the transporter's presence, has located the installation with trial trenches (proefsleuven) and taken all protective measures; the transporter may waive the trenches or its presence, not the protective measures; the transporter draws up an on-site findings document signed by contractor and transporter that must be available on site at all times, and the contractor keeps the marking of the pipeline route on site","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"Behoudens bij de in artikel 5/1 bedoelde herstellingswerken die spoed eisen"},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"kan tot de uitvoering van de werken in een beschermde zone niet worden overgegaan dan nadat de aannemer in antwoord op zijn, in de artikelen 3, derde lid, en 4, derde lid, bedoelde, kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in de artikelen 3, derde lid, en 4, derde lid, ontvangen heeft."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"De aannemer is verantwoordelijk voor het instandhouden van de markering van het trac"},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de beschermde zone: de zone die de vervoerinstallaties inkadert op 15 meter aan weerszijden van hun inplanting, in voorkomend geval uitgebreid tot de zone waar de uitvoering van de werken de stabiliteit van de voormelde zone of de integriteit van de vervoerinstallaties kan schaden"},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden"},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"Gedurende deze werken treft de bouwheer of zijn aannemer niettemin al de passende maatregelen ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen."},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"Herstellingswerken die spoed eisen mogen in een beschermde zone onmiddellijk worden aangevat, nadat de aannemer (of de bouwheer) zich vergewist heeft van de aanwezigheid van de betrokken vervoerders, deze vervoerders telefonisch ervan in kennis heeft gesteld en met hen heeft overlegd over de te volgen werkmethode en veiligheidsmaatregelen."},{"id":"e14","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"Deze kennisgeving wordt binnen vierentwintig uur per brief, e-mail of via een melding via het centraal meldpunt bevestigd met ontvangstbewijs."},{"id":"e15","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e16","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e17","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"(1)<KB 2019-04-22/17, art. 5, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e18","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e2cbbd99ccae0ae2383355a6","quote":"(1)<Ingevoegd bij KB 2019-04-22/17, art. 3, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e19","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>"}],"actor":{"text":"The contractor carrying out works in a protected zone for a client who does not fall under chapter III; the transporter(s) concerned for the findings document.","evidenceIds":["e2","e3","e5","e11","e12"]},"action":{"text":"Does not start works in the protected zone until the useful available information from all transporters concerned has been received; carries out the works only after locating the installations by trial trenches in the transporter's presence and taking all protective measures; signs the on-site findings document drawn up by the transporter, which must be consultable on site at all times; maintains the marking of the installation route on site as fixed in that document.","evidenceIds":["e2","e3","e5","e7"]},"conditions":[{"text":"Chapter II, and so art. 5, applies only when the works do not fall under chapter III. Chapter III applies when the client is a transporter or a recognised operator of underground public-utility works (arts. 2 and 6); arts. 6/2 to 6/4 then hold the rules.","evidenceIds":["e11","e12"]},{"text":"Protected zone: 15 m on either side of the installation, extended where works can harm the zone's stability or the installation's integrity.","evidenceIds":["e8"]},{"text":"If the transporter does not come to the site, it draws up a document with its assessment and sends it to the contractor.","evidenceIds":["e6"]},{"text":"The contractor's duties leave the transporter's own duties under the technical code unaffected.","evidenceIds":["e9"]}],"exceptions":[{"text":"Urgent repair works (art. 5/1) are excluded from the bar on starting. They may start at once only after the contractor or the client has checked which transporters are concerned, informed them by telephone and consulted them on the working method and the safety measures. The notice is confirmed within twenty-four hours by letter, e-mail or the central point, with proof of receipt. All suitable measures to keep the installations safe are still taken. The full rule, with the limits on mechanical means, is in lk-cbb03225-601b-494d-9d84-41969acb02c5.","evidenceIds":["e1","e10","e13","e14"]},{"text":"Limited waiver: the transporter may decide that no trial trenches are dug, or that it need not be present when they are dug; that choice is recorded in the findings document. The duty to take all protective measures is not part of this waiver.","evidenceIds":["e4"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","The obligation to keep the findings document consultable on site \"at all times\" is the only on-site document duty in art. 5 (art. 5/1 has its own for urgent repairs); the decree does not say in which form (paper or digital) it is kept. Whether a digital copy on a phone satisfies \"te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken\" was not established.","LR5 improvement 2026-12-26: the waiver limited to the trial trenches and the presence of the transporter; the technical code and the protection duty during urgent repairs added.","LR5 improvement 2026-12-26: the scope of chapter II against chapter III (arts. 2 and 6) added.","LR5 improvement 2026-12-26: the on-site document of art. 5/1 mentioned.","LR5 improvement 2026-12-26: the conditions of art. 5/1 for urgent repairs added.","Art. 5 is kept in one record because its steps (information, trial trenches, findings document, marking) follow each other for the same works. The text does not say who keeps the findings document available on site.","LR5 improvement 2026-12-26: the action no longer names the contractor as the keeper of the findings document, because the text names no one.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e15","e16","e17","e18","e19"],"note":"Start of the present wording of Arts. 2, 5, 5/1 and 6 of the Royal Decree of 21 September 1988, as replaced or inserted by the Royal Decree of 22 April 2019 (Justel markers). The definitions in Art. 1 have the same start. An earlier wording of the decree applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f

- inputSha256: `6bca21119d6ca127c414877ce3007481787cded20e202688b9faaabfc585196d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5a1087e678330f8392145bde (context), flemish-vlarem-ii-1995/p-708dcd5c53bb0456b9209ea1 (cited), flemish-vlarem-ii-1995/p-8de5ce5db15598241ea54e7e (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f","kind":"obligation","title":"VLAREM II art. 6.5.1.2 (chapter 6.5: private storage installations whose heating-oil tank holds less than 5,000 kg and that serve the heating of a building used mainly as a dwelling, version from 1 March 2009): the storage installation is protected against mechanical damage and any deterioration, including corrosion; pipes, couplings, taps and fittings are kept leak-tight at all times; inaccessible pipes are laid in a fuel-tight trough or pipe that slopes to an accessible collection pit; for tanks first filled before 1 August 1995 the construction and installation rules do not apply (art. 6.5.7.1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-708dcd5c53bb0456b9209ea1","versionStart":"2009-03-01","quote":"De opslaginstallaties dienen beschermd tegen mechanische beschadigingen en elke vorm van aantasting o.a. door corrosie. De dichtheid van leidingen, koppelingen, kranen en toebehoren dient te allen tijde verzekerd. Niet toegankelijke leidingen dienen in een brandstofdichte greppel of buis geplaatst. Deze greppel of buis helt af naar een toegankelijke opvangput."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."}],"actor":{"text":"Whoever is responsible for a private heating-oil storage installation within chapter 6.5 (art. 6.5.1.1). The article is worded passively and does not name the responsible person.","evidenceIds":["e1","e2"]},"action":{"text":"Protects the storage installation against mechanical damage and any form of deterioration, including corrosion; keeps pipes, couplings, taps and fittings leak-tight at all times; lays inaccessible pipes in a fuel-tight trough or pipe that slopes to an accessible collection pit.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank holds less than 5,000 kg; the storage installation is the whole of the fixed tank(s), the overfill protection, the pipes, any bund and leak-detection system and all fittings up to the combustion installation, serving the heating of a building used mainly as a dwelling (art. 6.5.1.1, version from 1 January 2025).","evidenceIds":["e2","e3"]},{"text":"Negative case: on this text a fuel tank for plant or vehicles, a heating-oil tank of 5,000 kg or more, or one that does not serve the heating of a building used mainly as a dwelling is not within chapter 6.5; other VLAREM II chapters that may govern such storage were not researched here.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Existing tanks (first filled before 1 August 1995): the rules of chapter 6.5 on construction and installation methods do not apply (art. 6.5.7.1, version from 1 January 2025). On its wording the trough or pipe for inaccessible pipes is such a rule. Whether the protection against damage and corrosion is one was not established. Leak-tightness \"at all times\" reads as an operating duty and so still applies; the article does not say this expressly. A replacement tank must comply.","evidenceIds":["e4","e5","e6"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording of arts. 6.5.1.1 and 6.5.1.2. The authentic Belgian Official Gazette text was not checked.","The three sentences of art. 6.5.1.2 (protection, leak-tightness, containment of inaccessible pipes) share one actor, one installation and the same unconditional trigger and have no condition, exception or deadline of their own, so they are kept as one record.","LR5 improvement 2026-12-25: title, actor and a condition now state the chapter 6.5 scope of art. 6.5.1.1 (private heating-oil tank under 5,000 kg serving the heating of a building used mainly as a dwelling), with a negative case.","LR5 improvement 2026-12-26: the exception for existing tanks (art. 6.5.7.1) added.","LR5 improvement 2026-12-26: an outdated remark on the transitional rules removed.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e5","e1"],"note":"Latest start among the parts: arts. 6.5.1.1 (scope) and 6.5.7.1 (existing tanks) of VLAREM II are archived in their versions from 1 January 2025. Art. 6.5.1.2, which holds the duty, stands in its version from 1 March 2009, so the duty itself is older; the earlier scope text is not quoted. The other transitional rule of the chapter, art. 6.5.7.2, only concerns the dates of periodic checks."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-76337821-244e-43b9-8ee9-336b82f17a63

- inputSha256: `2cf16d4af222fd4dd477ffdcddf4f724ba61da792dc22cb6fd820ad05e058cf1`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (context), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (cited), gazette-1999-05-21-works-signalling-annexes/p-8452849a19b6df655b9c7a98 (cited), gazette-1999-05-21-works-signalling-annexes/p-ac803139c422fc169e8111ba (cited), gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (cited), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (context), road-works-signalling-ministerial-decree-1999/p-b3b245ed458a04f704990fc2 (context), road-works-signalling-ministerial-decree-1999/p-bfd8f4a98f237b4cfc1906c1 (cited), road-works-signalling-ministerial-decree-1999/p-8920ea556138f9cdc68bea61 (cited), road-works-signalling-ministerial-decree-1999/p-8bb67c271bc860135daf8eca (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context), road-works-signalling-ministerial-decree-1999/p-e4a64397e1703f69fb0c56e1 (context), road-works-signalling-ministerial-decree-1999/p-4bcddb812225bb75c0e92373 (cited), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76337821-244e-43b9-8ee9-336b82f17a63","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 6 (category 5: works in daylight with clear sight up to about 200 m; from 1 October 1999; repealed for the Walloon Region from 1 March 2021): the signalling of the category that matches the speed limit applies, with listed reliefs on lighting, guidance, signs and fencing; when sight by day falls below about 200 m the works stop and normal traffic is restored or, if that cannot be done, the signalling stays and is completed with amber flashing lights","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-abafdf72cefc4c0239451b28","quote":"Art. 6. Chantiers de 5ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-abafdf72cefc4c0239451b28","quote":"La signalisation prévue aux articles 2.1.1. et 2.1.2. du présent arrêté"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-8452849a19b6df655b9c7a98","quote":"prévue à l’article 3 du présent arrêté est applicable."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-ac803139c422fc169e8111ba","quote":"ou inférieure à 50 km/h, la signalisation prévue à l’article 4 du présent"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-ac803139c422fc169e8111ba","quote":"6.5. Pendant le jour, lorsqu’il n’est plus possible de voir distincte-"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"ment jusqu’à une distance d’environ 200 m les travaux sont arrêtés et la"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"circulation normale est rétablie."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"Si, pour des raisons fortuites, la circulation normale ne peut pas être"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"rétablie, la signalisation du chantier est maintenue et complétée,"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-ac803139c422fc169e8111ba","quote":"l’article 5 du présent arrêté est applicable."},{"id":"e14","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"wordt de geleiding aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit. Zij worden op ten hoogste 10 m van elkaar geplaatst. De verkeersborden D1 en een verlichting zijn niet noodzakelijk."},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"worden op de autosnelwegen de verkeersborden van het model F79 tot F85 geplaatst op 1.500 m en herhaald op 750 m."},{"id":"e16","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"Zij moeten niet herhaald worden aan de linkerkant van de rijbaan."},{"id":"e17","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"wordt op de autosnelwegen het verkeersbord C43 dat de snelheid beperkt tot 70 km/h geplaatst op 250 m. Het moet niet herhaald worden."},{"id":"e18","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"2° is voor de zijdelingse signalisatie een verlichting niet noodzakelijk."},{"id":"e19","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"Evenwel moeten de geleiding op afstand, de zijdelingse afbakening en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt en van het werk zelf, niet verlicht zijn."},{"id":"e20","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"6.2. Op de openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h, is de signalisatie voorzien in artikel 3 van dit besluit van toepassing."},{"id":"e21","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"wanneer aan het begin van werk, een inrichting van type II van bijlage 3 bij dit besluit is geplaatst, moeten geen verkeersborden van het model F79 tot F85 en geen zijdelingse afbakening geplaatst zijn."},{"id":"e22","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"6.3. Op de openbare wegen waar de maximum toegelaten snelheid gelijk is aan of lager dan 50 km/h, is de signalisatie voorzien in artikel 4 van dit besluit van toepassing."},{"id":"e23","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-8920ea556138f9cdc68bea61","quote":"mag de inrichting van bijlage 4 bij dit besluit vervangen worden door een voertuig dat uitgerust is overeenkomstig artikel 7.1.1° van dit besluit. Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt bovendien een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden is gericht, die de verplichte rijrichting aangeeft, aangebracht."},{"id":"e24","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-8920ea556138f9cdc68bea61","quote":"6.4. Voor de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen is de signalisatie voorzien in artikel 5 van dit besluit van toepassing. Evenwel is geen verlichting vereist."},{"id":"e25","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-8920ea556138f9cdc68bea61","quote":"Het verkeersbord F47 en het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, worden geplaatst overeenkomstig de voorschriften voor elke categorie van werken."},{"id":"e26","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e27","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-4bcddb812225bb75c0e92373","quote":"- tot de 5e categorie, de werken die uitgevoerd worden tussen het aanbreken van de dag en het vallen van de avond en wanneer het mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;"},{"id":"e28","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e29","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."}],"actor":{"text":"Whoever signals category 5 works (works carried out in daylight with good visibility).","evidenceIds":["e1"]},"action":{"text":"Apply the signalling of the category matching the road's speed (arts. 2, 3, 4 or 5), with the reliefs art. 6 grants.","evidenceIds":["e2","e4","e5","e13"]},"conditions":[{"text":"Category 5 covers works carried out between dawn and dusk while one can see clearly up to about 200 m (art. 1.11).","evidenceIds":["e27"]},{"text":"Roads above 90 km/h, works that strongly hinder traffic (art. 6.1.1): the guidance uses type II devices of annex 2 at most 10 m apart, without D1 signs or lighting; on motorways signs F79 to F85 stand at 1,500 m and again at 750 m and need not be repeated on the left side, and the C43 sign of 70 km/h stands at 250 m and need not be repeated; lateral signalling needs no lighting.","evidenceIds":["e14","e15","e16","e17","e18"]},{"text":"Roads above 90 km/h, works that hinder traffic little (art. 6.1.2): art. 2.2 applies, without lighting of the guidance, the lateral marking and the separation for pedestrians, cyclists and moped riders.","evidenceIds":["e19"]},{"text":"Roads above 50 and up to 90 km/h (art. 6.2): art. 3 applies, without that lighting; with a type II device of annex 3 at the start of the works, signs F79 to F85 and the lateral marking are not needed.","evidenceIds":["e20","e21"]},{"text":"Roads up to 50 km/h (art. 6.3): art. 4 applies, without that lighting; the annex 4 device may be replaced by a vehicle equipped as in art. 7.1.1°, and if at least part of the works is on the carriageway a D1 sign with its arrow pointing down at about 45° is then also placed.","evidenceIds":["e22","e23"]},{"text":"Works outside the carriageway that endanger pedestrians, cyclists or moped riders (art. 6.4): art. 5 applies, without lighting.","evidenceIds":["e24"]},{"text":"In every case the F47 sign and the panel with the person responsible follow the rules of the matching category.","evidenceIds":["e25"]}],"exceptions":[{"text":"If normal traffic cannot be restored for incidental reasons, the signalling stays in place and the guidance and lateral signalling are completed with amber flashing lights.","evidenceIds":["e10","e11"]}],"timing":[{"text":"When during the day one can no longer see clearly up to about 200 m, the works are stopped and normal traffic is restored.","evidenceIds":["e7","e8","e9"]},{"text":"In force from 1 October 1999: the first day of the fifth month after publication in the Gazette of 21 May 1999 (art. 13).","evidenceIds":["e26"]}],"quantities":[{"text":"Visibility threshold of about 200 m.","evidenceIds":["e8"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). From 1 June 2027 the Flemish traffic regulation of 19 July 2024 (art. 55) and the Brussels Code of the public road replace the 1975 Road Code there; neither names this ministerial decree, so whether it survives in Flanders and Brussels after that date is unknown.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The reliefs are quoted from the Dutch Justel text; the older quotes come from the French column of the Gazette.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-26: the reliefs that go beyond lighting, the D1 condition and the article-specific start date added.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e28","e29","e26"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7, among them art. 6, have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule for older authorisations. The Justel copy stops at 11 February 2021; the effect of the new traffic codes from 1 June 2027 and later amendments were not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-797e836b-ad47-461b-9d57-b8e45455df42

- inputSha256: `3aa14e357f6a58b370031a080cb8de7e749ba488a66233a7859b3dc445e858de`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5af36b96e82dadebd35605eb (context), flemish-energy-decree-2009/p-33f28e5774e123ef79c2683d (cited), flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-797e836b-ad47-461b-9d57-b8e45455df42","kind":"obligation","title":"Flemish Energy Decree art. 13.4.10 §§ 1 and 1/0: VEKA may oblige the energy expert to draw up a corrected EPC within thirty days, at the cost of the expert, and to hand it to the owner or user, or to VEKA","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"In afwijking van het tweede lid kan het VEKA bepalen dat de energiedeskun-dige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"In afwijking van het eerste lid kan het VEKA bepalen dat de energiedeskundige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-33f28e5774e123ef79c2683d","versionId":"1540880","versionStart":"2026-03-21","quote":"De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige."}],"actor":{"text":"The energy expert, when VEKA so orders.","evidenceIds":["e2","e4"]},"action":{"text":"Draws up a new EPC that matches the findings of the check and hands it to the owner or user of the building; if VEKA so decides, to VEKA, which passes it on.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"§ 1: after a check as meant in that paragraph; § 1/0: when VEKA finds that the EPC does not match the inspection protocol or the findings made.","evidenceIds":["e1","e4"]}],"timing":[{"text":"Within thirty days.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"All costs of the new EPC are for the energy expert.","evidenceIds":["e9"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Distinguish discretionary sanctions from mandatory post-default penalties, hearing requirement and separate suspension breach. Verify exact subsection.","Split on 26 December 2026 from lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a; this record states only the order to draw up a corrected EPC (§§ 1 and 1/0).","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a","evidenceIds":["e2"],"note":"Atomic successor: the order to draw up a corrected EPC (§§ 1 and 1/0)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e4"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.10 of the Energy Decree of 8 May 2009, which holds the order to draw up a new certificate (§§ 1 and 1/0). The act that made this version is not archived, so an earlier wording may have applied before this date and a transitional rule was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-d551cd1f36c9232f749b1a78 (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

```text
Artikel 33
Verplichting om informatie door te geven over stoffen in voorwerpen
1.
Elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, verstrekt de afnemer van het voorwerp voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
2.
Op verzoek van een consument verstrekt elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, de consument voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
De desbetreffende informatie wordt gratis verstrekt binnen 45 dagen na ontvangst van het verzoek.
```

### eu-reach-regulation-1907-2006 p-db1344ddf3a428cd05580779 (cited by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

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

### eu-reach-regulation-1907-2006 p-a902922af71ad1e23f99c848 (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

```text
Artikel 35
Toegang van werknemers tot informatie
Werknemers en hun vertegenwoordigers krijgen van hun werkgever toegang tot de overeenkomstig de artikelen 31 en 32 verstrekte informatie over de stoffen of ►M3 mengsels ◄ die zij bij hun werk gebruiken of waaraan zij bij hun werk kunnen worden blootgesteld.
```

### eu-clp-regulation-1272-2008 p-0acc38704defda54fd3b3b91 (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

```text
— punt 5.1, onder a) en b),
— punt 6.1, onder a) en b);
h) bijlage III, deel A, afdeling b) Niet-aquatisch milieu, punt 1.1, onder a) en b);
i) bijlage V, deel A, punten 3 en 4;
j) bijlage V, deel B, punt 9;
k) bijlage VI, deel A, derde kolom van de tabel onder punt 2;
l) bijlage VI, deel B, punt 1, eerste alinea, en eerste kolom van de tabel onder punt 3;
m) bijlage VIII, aanhangsel 1, tweede kolom van de tabel;
n) bijlage VIII, aanhangsel 2, tweede kolom van de tabel.
3) In bijlage VI, deel B, punt 1, derde alinea, eerste streepje, en vijfde alinea, worden de woorden „bijlage I” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”.
4) In bijlage VI, deel B, punt 4.2, laatste alinea, worden de woorden „bijlage I van Richtlijn 67/548/EEG (19e aanpassing)” vervangen door „deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008”.
```

### eu-clp-regulation-1272-2008 p-74e0b7419f9ac97e44b983ec (cited by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

```text
Artikel 57
Wijziging van Verordening (EG) Nr. 1907/2006 vanaf de inwerkingtreding van deze verordening
Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:
1) Artikel 14, lid 2, wordt als volgt gewijzigd:
a) punt b) wordt vervangen door:
„b)
de specifieke concentratiegrenzen die zijn vastgesteld in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels ( *3 );
b bis)
voor als gevaarlijk voor het aquatisch milieu ingedeelde stoffen en indien in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 een vermenigvuldigingsfactor (M-factor) is vermeld, de ondergrens van bijlage I, tabel 1.1, bij die verordening, aangepast volgens de berekeningsmethode van bijlage I, deel 4.1, bij die verordening;
b) punt e) wordt vervangen door:
„e)
de specifieke concentratiegrenzen in een overeengekomen vermelding in de inventaris van indelingen en etiketteringen bedoeld in artikel 42 van Verordening (EG) nr. 1272/2008;
e bis)
voor als gevaarlijk voor het aquatisch milieu ingedeelde stoffen en indien een M-factor is bepaald in een overeengekomen vermelding in de inventaris van indelingen en etiketteringen bedoeld in artikel 42 van Verordening (EG) nr. 1272/2008, de ondergrens van bijlage I, tabel 1.1, bij die verordening, aangepast volgens de berekeningsmethode bij bijlage I, deel 4.1, bij die verordening,”.
2) Artikel 31 wordt als volgt gewijzigd:
a) lid 8 wordt vervangen door:
„8.
Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd.”;
b) het volgende lid wordt toegevoegd:
„10.
```

### eu-clp-regulation-1272-2008 p-7dfc92e69611676889ba8c07 (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

```text
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.”.
3) Artikel 56, lid 6, punt b), wordt vervangen door:
„b)
onder de laagste van de in Richtlijn 1999/45/EG of in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde concentratiegrenzen voor indeling van het mengsel als gevaarlijk, wat betreft alle overige stoffen.”.
4) In artikel 59 worden de leden 2 en 3 als volgt gewijzigd:
a) lid 2, tweede volzin, wordt vervangen door:
„Het dossier kan, indien opportuun, beperkt blijven tot een verwijzing naar een vermelding in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008.”;
b) lid 3, tweede volzin, wordt vervangen door:
„Het dossier kan, indien opportuun, beperkt blijven tot een verwijzing naar een vermelding in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008.”.
5) In artikel 76, lid 1, onder c), worden de woorden „titel XI” vervangen door „titel V van Verordening (EG) nr. 1272/2008”.
6) Artikel 77 wordt als volgt gewijzigd:
a) lid 2, onder e), eerste zin, wordt vervangen door:
„e)
het opzetten en beheren van een of meer databanken met informatie over alle geregistreerde stoffen, de inventaris van indelingen en etiketteringen en de lijst van geharmoniseerde indelingen en etiketteringen zoals opgesteld overeenkomstig Verordening (EG) nr. 1272/2008.”;
b) in lid 3, onder a), worden de woorden „titel VI tot en met XI” vervangen door „de titels VI tot en met X”.
7) Titel XI wordt geschrapt.
8) Bijlage XV, delen I en II, worden als volgt gewijzigd:
a) deel I wordt als volgt gewijzigd:
```

### eu-clp-regulation-1272-2008 p-d0654686ded04695f919c3bc (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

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

### eu-clp-regulation-1272-2008 p-f6a7cada3320226532858cb3 (cited by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

```text
11) De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”.
```

### eu-clp-regulation-1272-2008 p-7d4bb60f106fa2493facdbb0 (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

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

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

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

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379; excerpt; retrieve the complete passage with source.passages)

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

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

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

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (cited by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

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

### eu-reach-regulation-1907-2006 p-c42a915efe82f521fe2db31b (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379)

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

### eu-reach-regulation-1907-2006 p-7009ca38141cea48bad5356b (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379, lk-e58ef1b7-59c4-48b3-a891-3065cdbde058)

```text
Artikel 14 van Richtlijn 1999/45/EG wordt geschrapt.
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (cited by lk-db01a635-bcf5-43d6-a14c-595d5dd70379, lk-e58ef1b7-59c4-48b3-a891-3065cdbde058)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (context by lk-db01a635-bcf5-43d6-a14c-595d5dd70379, lk-e58ef1b7-59c4-48b3-a891-3065cdbde058)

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

### eu-reach-regulation-1907-2006 p-0f070bc3fd2a4b154040dcb8 (context by lk-e58ef1b7-59c4-48b3-a891-3065cdbde058)

```text
HOOFDSTUK 1
Doel, toepassingsgebied en toepassing
```

### eu-reach-regulation-1907-2006 p-f7d0ff5a24ec10770444ee74 (cited by lk-e58ef1b7-59c4-48b3-a891-3065cdbde058)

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

### eu-reach-regulation-1907-2006 p-a07f77b8a62028b95d18ec41 (context by lk-e58ef1b7-59c4-48b3-a891-3065cdbde058)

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

### eu-clp-regulation-1272-2008 p-fe3675b2482262ca67eefc32 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
e) op het moment van navullen is de leverancier ter plaatse beschikbaar voor onderhoud en onmiddellijke bijstand, inclusief noodhulp;
f) de navulpunten kunnen alleen buitenshuis en buiten de kantooruren worden uitgebaat als er onmiddellijke hulp kan worden geboden;
g) de via een navulpunt verstrekte stoffen of mengsels reageren niet met elkaar op een wijze die de klanten of het personeel in gevaar kan brengen;
h) het personeel van de leverancier krijgt een passende opleiding om de veiligheidsrisico’s voor consumenten, professionele gebruikers en zichzelf tot een minimum te beperken;
i) voor elke navulverpakking wordt er voldaan aan de in titel III van deze verordening vastgestelde voorschriften inzake de voorlichting over gevaren in de vorm van etikettering;
j) voor elke navulverpakking wordt er voldaan aan de in titel IV van deze verordening vastgestelde voorschriften inzake verpakking;
k) gevaarlijke stoffen of mengsels worden niet verstrekt via een navulpunt indien is voldaan aan de criteria voor indeling in een van de volgende gevarenklassen of onderverdelingen:
i) acute toxiciteit, alle categorieën;
ii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, alle categorieën;
iii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv) huidcorrosie, categorie 1, alle subcategorieën;
v) ernstig oogletsel, categorie 1;
vi) sensibilisatie van de luchtwegen, alle categorieën;
vii) sensibilisatie van de huid, alle categorieën;
viii) aspiratiegevaar;
ix) mutageniteit in geslachtscellen, alle categorieën;
x) kankerverwekkendheid, alle categorieën;
xi) voortplantingstoxiciteit, alle categorieën;
xii) ontvlambare gassen, alle categorieën;
xiii) ontvlambare vloeistoffen, categorieën 1 en 2;
```

### eu-clp-regulation-1272-2008 p-405745b0e3832d4c8d0ce39b (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
xiv) ontvlambare vaste stoffen, alle categorieën;
xv) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
xvi) hormoonontregelende werking met gevolgen voor het milieu, alle categorieën;
xvii) persistent, bioaccumulerend en toxisch;
xviii) zeer persistent en zeer bioaccumulerend;
xix) persistent, mobiel en toxisch;
xx) zeer persistent en zeer mobiel.
In afwijking van punt a) mag één enkel etiket op het navulpunt worden gebruikt voor verschillende stoffen of mengsels waarvoor de in artikel 17, lid 1, bedoelde etiketteringselementen identiek zijn, mits het etiket duidelijk de naam vermeldt van elke stof of elk mengsel waarop het van toepassing is.
▼B
4. DEEL 4: SPECIAAL VOORSCHRIFT VOOR DE ETIKETTERING VAN GEWASBESCHERMINGSMIDDELEN
Onverminderd de overeenkomstig artikel 16 van Richtlijn 91/414/EEG en bijlage V bij die richtlijn te verstrekken informatie moet in de etikettering van onder die richtlijn vallende gewasbeschermingsmiddelen de volgende zin worden opgenomen:
EUH401 — „Volg de gebruiksaanwijzing om gevaar voor de menselijke gezondheid en het milieu te voorkomen”.
▼M37
DEEL 5: GEVAARLIJKE STOFFEN EN MENGSELS WAAROP ARTIKEL 29, LID 3, VAN TOEPASSING IS
Stortklaar cement en beton in natte toestand gaan vergezeld van een afschrift van de etiketteringselementen overeenkomstig artikel 17.
Voor een stof die of mengsel dat in een tankstation wordt geleverd en rechtstreeks in een houder wordt gepompt die integrerend deel uitmaakt van een voertuig en waaruit de stof of het mengsel normaliter niet wordt verwijderd, worden de in artikel 17 bedoelde etiketteringselementen op een zichtbare plaats op de desbetreffende pomp aangebracht. Wanneer voertuigbrandstoffen in een tankstation in draagbare houders worden gepompt die bestemd zijn om brandstof te bevatten, zijn de in artikel 17 bedoelde etiketteringselementen niet alleen zichtbaar op de pomp aangebracht maar wordt een fysieke kopie ervan ook op de houders aangebracht.
▼B
BIJLAGE III
LIJST VAN GEVARENAANDUIDINGEN, AANVULLENDE GEVARENAANDUIDINGEN EN AANVULLENDE ETIKETTERINGSELEMENTEN
1. Deel 1: gevarenaanduidingen
```

### eu-clp-regulation-1272-2008 p-d8b472b8b264f6a18d27c7a8 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
▼M2
De gevarenaanduidingen worden gebruikt overeenkomstig de delen 2, 3, 4 en 5 van bijlage I.
Bij de keuze van de gevarenaanduidingen overeenkomstig de artikelen 21 en 27 mogen de leveranciers de in deze bijlage opgenomen gecombineerde gevarenaanduidingen gebruiken.
Overeenkomstig artikel 27 kunnen de volgende voorrangsbeginselen voor de gevarenaanduidingen op het etiket worden gehanteerd:
a) als de gevarenaanduiding H410 „Zeer giftig voor in het water levende organismen, met langdurige gevolgen” wordt toegekend, mag de gevarenaanduiding H400 „Zeer giftig voor in het water levende organismen” worden weggelaten;
▼M12
b) als de gevarenaanduiding H314 „Veroorzaakt ernstige brandwonden en oogletsel” wordt toegekend, mag de gevarenaanduiding H318 „Veroorzaakt ernstig oogletsel” worden weggelaten;
▼M32
c) als de gevarenaanduiding EUH441 „Sterke accumulatie in het milieu en levende organismen, met inbegrip van mensen” wordt toegekend, mag de gevarenaanduiding EUH440 „Accumulatie in het milieu en levende organismen, met inbegrip van mensen” worden weggelaten;
d) als de gevarenaanduiding EUH451 „Kan zeer langdurige en diffuse verontreiniging van watervoorraden veroorzaken” wordt toegekend, mag de gevarenaanduiding EUH450 „Kan langdurige en diffuse verontreiniging van watervoorraden veroorzaken” worden weggelaten.
▼M2
De gecombineerde gevarenaanduidingen van tabel 1.2 mogen worden gebruikt om de toedienings- of blootstellingsroute aan te geven.
▼B
Tabel 1.1
Gevarenaanduidingen voor materiële gevaren
▼M2 —————
▼B
H200 ►M2 ◄ | Taal | 2.1 — Ontplofbare stoffen, instabiel
| BG | Нестабилен експлозив.
| ES | Explosivo inestable.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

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

### eu-clp-regulation-1272-2008 p-85de53858830bd1745a1ecdb (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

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

### eu-clp-amending-regulation-2024-2865 p-c58944fbb536e7780d2adf9e (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
viii)
aspiratiegevaar;
ix)
mutageniteit in geslachtscellen, alle categorieën;
x)
kankerverwekkendheid, alle categorieën;
xi)
voortplantingstoxiciteit, alle categorieën;
xii)
ontvlambare gassen, alle categorieën;
xiii)
ontvlambare vloeistoffen, categorieën 1 en 2;
xiv)
ontvlambare vaste stoffen, alle categorieën;
xv)
hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
xvi)
hormoonontregelende werking met gevolgen voor het milieu, alle categorieën;
xvii)
persistent, bioaccumulerend en toxisch;
```

### eu-clp-amending-regulation-2024-2865 p-d029ceb961b5521cfe079d26 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
xviii)
zeer persistent en zeer bioaccumulerend;
xix)
persistent, mobiel en toxisch;
xx)
zeer persistent en zeer mobiel.
In afwijking van punt a) mag één enkel etiket op het navulpunt worden gebruikt voor verschillende stoffen of mengsels waarvoor de in artikel 17, lid 1, bedoelde etiketteringselementen identiek zijn, mits het etiket duidelijk de naam vermeldt van elke stof of elk mengsel waarop het van toepassing is.”;
2)
deel 5 wordt vervangen door:
“DEEL 5: GEVAARLIJKE STOFFEN EN MENGSELS WAAROP ARTIKEL 29, LID 3, VAN TOEPASSING IS
Stortklaar cement en beton in natte toestand gaan vergezeld van een afschrift van de etiketteringselementen overeenkomstig artikel 17.
Voor een stof die of mengsel dat in een tankstation wordt geleverd en rechtstreeks in een houder wordt gepompt die integrerend deel uitmaakt van een voertuig en waaruit de stof of het mengsel normaliter niet wordt verwijderd, worden de in artikel 17 bedoelde etiketteringselementen op een zichtbare plaats op de desbetreffende pomp aangebracht. Wanneer voertuigbrandstoffen in een tankstation in draagbare houders worden gepompt die bestemd zijn om brandstof te bevatten, zijn de in artikel 17 bedoelde etiketteringselementen niet alleen zichtbaar op de pomp aangebracht maar wordt een fysieke kopie ervan ook op de houders aangebracht.”.
BĲLAGE III
In bijlage VI wordt deel 2 vervangen door:
“2. DEEL 2: DOSSIERS VOOR GEHARMONISEERDE INDELINGEN EN ETIKETTERINGEN
Dit deel bevat de algemene beginselen voor het opstellen van dossiers waarin een geharmoniseerde indeling en etikettering worden voorgesteld en gemotiveerd.
Voor de opzet en het formaat van dossiers worden de desbetreffende gedeelten van de hoofdstukken 1, 2 en 3 van bijlage I bij Verordening (EG) nr. 1907/2006 gevolgd.
Voor alle dossiers wordt eventuele relevante informatie uit de registratiedossiers in aanmerking genomen en kan alle verdere beschikbare informatie worden gebruikt. Bij gebruik van informatie over de gevaren die niet eerder aan het Agentschap is voorgelegd, wordt een deugdelijke onderzoekssamenvatting in het dossier opgenomen.
Een dossier voor geharmoniseerde indeling en etikettering bevat het volgende:
—
```

### eu-clp-amending-regulation-2024-2865 p-42261f18ca80ae08fca0d007 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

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

### eu-clp-application-dates-regulation-2025-2439 p-2e771df0230b297d19153f7a (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 1
Wijziging van Verordening (EU) 2024/2865
```

### eu-clp-application-dates-regulation-2025-2439 p-aa2edba3454e27b076a45e53 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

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

### eu-clp-application-dates-regulation-2025-2439 p-ac9bd87bfff7f6e06f31ec77 (cited by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
;
f)
het volgende lid wordt toegevoegd:
“6. In afwijking van artikel 30, artikel 31, lid 3, artikel 48 van Verordening (EG) nr. 1272/2008, en bijlage I, punt 1.2.1, en bijlage II, deel 5, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024 mogen stoffen en mengsels tot en met 31 december 2027 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punt 14, punt 15, c), en punt 26 van deze verordening en bijlage I, punten 2 en 3, en bijlage II, punt 2, bij deze verordening.”.
```

### eu-clp-application-dates-regulation-2025-2439 p-df7777feabbe958d68afedd7 (context by lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d)

```text
Artikel 2
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 26 november 2025.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
M. BJERRE
(1) Advies van 23 oktober 2025 (nog niet bekendgemaakt in het Publicatieblad).
(2) Standpunt van het Europees Parlement van 23 oktober 2025 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 17 november 2025.
(3) Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 (PB L 353 van 31.12.2008, blz. 1, ELI: http://data.europa.eu/eli/reg/2008/1272/oj).
(4) Verordening (EU) 2024/2865 van het Europees Parlement en de Raad van 23 oktober 2024 tot wijziging van Verordening (EG) nr. 1272/2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels (PB L, 2024/2865, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2865/oj).
(5) Voorstel voor een verordening van het Europees Parlement en de Raad tot wijziging van de Verordeningen (EG) nr. 1272/2008, (EG) nr. 1223/2009 en (EU) 2019/1009 met betrekking tot vereenvoudiging van bepaalde vereisten en procedures voor chemische producten, COM(2025) 531.
ELI: http://data.europa.eu/eli/reg/2025/2439/oj
ISSN 1977-0758 (electronic edition)
```

### eu-ai-act-regulation-2024-1689 p-5c22ea4e81264bdd1b658ec2 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
a)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt als leugendetector of soortgelijke hulpmiddelen;
b)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt om risico’s te beoordelen, waaronder een veiligheidsrisico, een risico op illegale migratie of een gezondheidsrisico, uitgaat van een natuurlijke persoon die voornemens is het grondgebied van een lidstaat te betreden of dat heeft gedaan;
c)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt om bevoegde overheidsinstanties bij te staan bij de behandeling van aanvragen voor asiel, visa of verblijfsvergunningen en bij de behandeling van aanverwante klachten in verband met het al dan niet in aanmerking komen van de natuurlijke personen die een aanvraag voor een status indienen, met inbegrip van hieraan gerelateerde beoordelingen van de betrouwbaarheid van bewijsmateriaal;
d)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties, of door instellingen, organen of instanties van de Unie, te worden gebruikt in het kader van migratie-, asiel- of grenstoezichtsbeheer, met het oog op het opsporen, herkennen of identificeren van natuurlijke personen, met uitzondering van de verificatie van reisdocumenten.
8.
Rechtsbedeling en democratische processen:
a)
AI-systemen die bedoeld zijn om door of namens een gerechtelijke instantie te worden gebruikt om een gerechtelijke instantie te ondersteunen bij het onderzoeken en uitleggen van feiten of de wet en bij de toepassing van het recht op een concrete reeks feiten of om te worden gebruikt op soortgelijke wijze in het kader van alternatieve geschillenbeslechting;
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het beïnvloeden van de uitslag van een verkiezing of referendum of van het stemgedrag van natuurlijke personen bij de uitoefening van hun stemrecht bij verkiezingen of referenda. Dit geldt niet voor AI-systemen aan de output waarvan natuurlijke personen niet rechtstreeks worden blootgesteld, zoals instrumenten die worden gebruikt om politieke campagnes te organiseren, te optimaliseren of te structureren vanuit administratief of logistiek oogpunt.
BIJLAGE IV
Technische documentatie als bedoeld in artikel 11, lid 1
De technische documentatie als bedoeld in artikel 11, lid 1, bevat ten minste de volgende informatie, zoals van toepassing op het betreffende AI-systeem:
1.
Een algemene beschrijving van het AI-systeem, met daarin:
a)
```

### eu-ai-act-regulation-2024-1689 p-3f0e0d41ab3f9df350ba1d6f (cited by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
het beoogde doel, de naam van de aanbieder en de versie van het systeem, waarbij het verband met eerdere versies duidelijk gemaakt wordt;
b)
hoe het AI-systeem interageert of kan worden gebruikt om te interageren met hardware of software, ook met andere AI-systemen die geen deel uitmaken van het AI-systeem zelf, indien van toepassing;
c)
de versies van de betreffende software of firmware en eventuele eisen met betrekking tot versie-updates;
d)
de beschrijving van alle vormen waarin het AI-systeem in de handel wordt gebracht of in gebruik wordt gesteld, zoals in hardware ingebedde softwarepakketten, downloads of API’s;
e)
de beschrijving van de hardware waarop het AI-systeem moet worden uitgevoerd;
f)
indien het AI-systeem een component vormt van producten, foto’s of illustraties: de externe kenmerken, markeringen en interne lay-out van die producten;
g)
een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt;
h)
gebruiksinstructies voor de gebruiksverantwoordelijke en een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt, indien van toepassing.
2.
Een gedetailleerde beschrijving van de elementen van het AI-systeem en van het proces voor de ontwikkeling ervan, waaronder:
a)
de uitgevoerde methoden en stappen voor de ontwikkeling van het AI-systeem, met inbegrip van, indien relevant, het gebruik van door derden geleverde vooraf getrainde systemen of hulpmiddelen en hoe die zijn gebruikt, geïntegreerd of aangepast door de aanbieder;
b)
```

### eu-ai-act-regulation-2024-1689 p-6f6e358da9727b6542d06099 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
de ontwerpspecificaties van het systeem, met name de algemene logica van het AI-systeem en van de algoritmen; de belangrijkste ontwerpkeuzen, waaronder de motivering en de gedane aannamen, ook met betrekking tot personen of groepen personen ten aanzien van wie het systeem bedoeld is om te worden gebruikt; de belangrijkste classificatiekeuzen; voor welke optimalisatie het systeem is ontworpen en de relevantie van de verschillende parameters; de beschrijving van de verwachte output en outputkwaliteit van het systeem; de beslissingen ten aanzien van eventuele afwegingen met betrekking tot technische oplossingen die zijn vastgesteld om te voldoen aan de eisen van hoofdstuk III, afdeling 2;
c)
de beschrijving van de systeemarchitectuur met een toelichting bij hoe softwarecomponenten op elkaar voortbouwen of elkaar informatie aanleveren en hoe de integratie in de algemene verwerking plaatsvindt; de rekenhulpmiddelen die zijn gebruikt voor het ontwikkelen, trainen, testen en valideren van het AI-systeem;
d)
indien relevant, de datavereisten voor de informatiebladen waarop de trainingsmethoden en -technieken zijn beschreven en de gebruikte reeksen trainingsdata, met inbegrip van een algemene beschrijving van deze datasets en informatie over de herkomst, reikwijdte en belangrijkste kenmerken ervan; hoe de data zijn verkregen en geselecteerd; labelingprocedures (bv. voor gecontroleerd leren), methoden voor dataopschoning (bv. opsporing van uitschieters);
e)
een beoordeling van de in overeenstemming met artikel 14 benodigde maatregelen op het gebied van menselijk toezicht, waaronder een beoordeling van de benodigde technische maatregelen voor de vereenvoudiging van de interpretatie van de output van AI-systemen door gebruiksverantwoordelijken, in overeenstemming met artikel 13, lid 3, punt d);
f)
indien van toepassing, een gedetailleerde beschrijving van vooraf bepaalde wijzigingen in het AI-systeem en de prestaties ervan, samen met alle relevante informatie die verband houdt met de technische oplossingen die zijn ingevoerd om de voortdurende naleving door het AI-systeem van de relevante eisen van hoofdstuk III, afdeling 2, te waarborgen;
g)
de gebruikte validatie- en testprocedures, waaronder informatie over de gebruikte validatie- en testdata en de belangrijkste kenmerken ervan; de statistieken die worden gebruikt voor het meten van de nauwkeurigheid, robuustheid, en naleving van andere relevante eisen van hoofdstuk III, afdeling 2, evenals mogelijk discriminerende gevolgen; logbestanden over en alle verslagen van tests die zijn gedateerd en ondertekend door de verantwoordelijken, waaronder met betrekking tot vooraf vastgestelde wijzigingen als bedoeld in punt f);
h)
gehanteerde cyberbeveiligingsmaatregelen.
3.
Gedetailleerde informatie over de monitoring, werking en controle van het AI-systeem, meer bepaald met betrekking tot: de mogelijkheden en beperkingen op het gebied van de prestaties van het systeem, waaronder de verschillende maten van nauwkeurigheid voor specifieke personen of groepen personen waarvoor het systeem bedoeld is om te worden gebruikt en het totale verwachte nauwkeurigheidsniveau in verhouding tot het beoogde doel; de voorzienbare onbedoelde resultaten en risicobronnen voor de gezondheid en veiligheid, de grondrechten en discriminatie gelet op het beoogde doel van het AI-systeem; de in overeenstemming met artikel 14 benodigde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van AI-systemen door gebruiksverantwoordelijken te vergemakkelijken; specificaties over inputdata, indien van toepassing.
4.
Een beschrijving van de geschiktheid van de prestatiestatistieken voor het specifieke AI-systeem.
5.
Een gedetailleerde beschrijving van het systeem voor risicobeheer overeenkomstig artikel 9.
6.
```

### eu-ai-act-regulation-2024-1689 p-1e646a810cbb6185380a119d (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
g)
en passende maatregelen om mogelijke overeenkomstig punt f) vastgestelde vertekeningen op te sporen, te voorkomen en te beperken;
h)
het identificeren van relevante leemten of tekortkomingen in de data die naleving van deze verordening in de weg staan, en de manier waarop deze leemten en tekortkomingen kunnen worden aangepakt.
3.
Datasets voor training, validatie en tests zijn relevant, voldoende representatief, en zoveel mogelijk foutenvrij en volledig met het oog op het beoogde doel. De datasets hebben bovendien de passende statistische kenmerken, onder meer, waar van toepassing, met betrekking tot de personen of groepen personen ten aanzien van wie de AI-systemen met een hoog risico moeten worden gebruikt. Deze kenmerken van de datasets kunnen op het niveau van de afzonderlijke datasets of combinatie daarvan worden verwezenlijkt.
4.
Ten aanzien van datasets wordt, voor zover vereist gezien het beoogde doel hiervan, rekening gehouden met de eigenschappen of elementen die specifiek zijn voor een bepaalde geografische, contextuele, functionele of gedragsomgeving waarin het AI-systeem met een hoog risico moet worden gebruikt.
▼M1 —————
▼M1
6.
Voor de ontwikkeling van AI-systemen met een hoog risico die geen technieken voor de training van AI-modellen gebruiken, zijn de leden 2, 3 en 4 van dit artikel en artikel 4 bis, lid 1, uitsluitend van toepassing op de datasets voor tests.
▼B
```

### eu-ai-act-regulation-2024-1689 p-1c95c6f70291caf1e55973c9 (cited by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 11
Technische documentatie
1.
De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd.
▼M1
Die technische documentatie wordt op zodanige wijze opgesteld dat wordt aangetoond dat het AI-systeem met een hoog risico in overeenstemming is met de eisen van deze afdeling en dat nationale bevoegde autoriteiten en aangemelde instanties over de noodzakelijke, op heldere en begrijpelijke wijze gestelde informatie beschikken om de overeenstemming van het AI-systeem met deze voorschriften te kunnen beoordelen. De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken. Daartoe stelt de Commissie een vereenvoudigd formulier voor technische documentatie op dat is afgestemd op de behoeften van kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen. Kmo’s, met inbegrip van start-ups, of kleine midcapondernemingen die ervoor kiezen de in bijlage IV vereiste informatie op vereenvoudigde wijze te verstrekken, gebruiken het in dit lid bedoelde formulier. Aangemelde instanties aanvaarden het formulier met het oog op de conformiteitsbeoordeling.
▼B
2.
Wanneer een AI-systeem met een hoog risico dat verband houdt met een product dat valt onder de in bijlage I, afdeling A, opgenomen harmonisatiewetgeving van de Unie in de handel wordt gebracht of in gebruik wordt gesteld, wordt een enkel technisch document opgesteld dat alle informatie bevat zoals uiteengezet in lid 1, alsook de informatie die vereist is op grond van die rechtshandelingen.
3.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om, waar nodig, bijlage IV te wijzigen om, in het licht van de technische vooruitgang, te waarborgen dat in de technische documentatie alle noodzakelijke informatie wordt verstrekt om de overeenstemming van het systeem met de eisen van deze afdeling te kunnen beoordelen.
```

### eu-ai-act-regulation-2024-1689 p-6c983c5fcebdc0481d942c94 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 12
Registratie
1.
AI-systemen met een hoog risico zijn dusdanig technisch vormgegeven dat gebeurtenissen gedurende de levenscyclus van het systeem automatisch worden geregistreerd („logs”).
2.
Teneinde ervoor te zorgen dat de werking van het AI-systeem met een hoog risico een niveau van traceerbaarheid heeft dat passend is voor het beoogde doel van het systeem, maken loggingfuncties het mogelijk om gebeurtenissen te registreren die relevant zijn ter:
a)
identificatie van situaties die ertoe kunnen leiden dat het AI-systeem met een hoog risico een risico vormt in de zin van artikel 79, lid 1, of dat er een substantiële wijziging optreedt;
b)
facilitering van de in artikel 72 bedoelde monitoring na het in de handel brengen, en
c)
monitoring van de werking van in artikel 26, lid 5, bedoelde AI-systemen met een hoog risico.
3.
Voor AI-systemen met een hoog risico als bedoeld in punt 1, a), van bijlage III voorzien de loggingcapaciteiten ten minste in:
a)
de registratie van de duur van elk gebruik van het systeem (begindatum en -tijd en einddatum en -tijd van elk gebruik);
b)
de referentiedatabank aan de hand waarvan de inputdata zijn gecontroleerd door het systeem;
c)
de inputdata ten aanzien waarvan de zoekopdracht een match heeft opgeleverd;
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

### eu-clp-regulation-1272-2008 p-2c73b5170e639d03bb43644d (context by lk-f7ac6c05-8d95-4ea7-aaf6-3ae074f06104)

```text
b) resultaten van onderzoek naar toxiciteit op lange termijn bij vissen;
c) resultaten van groeiremmingsonderzoek bij algen of waterplanten;
d) of de stof al dan niet voldoet aan de criteria voor indeling als kankerverwekkend, categorie 1A of 1B (toegekende gevarenaanduidingen: H350 of H350i), mutageen in geslachtscellen, categorie 1A of 1B (toegekende gevarenaanduiding: H340), giftig voor de voortplanting, categorie 1A, 1B of 2 (toegekende gevarenaanduidingen: H360, H360F, H360D, H360FD, H360Fd, H360fD, H361, H361f, H361d of H361fd), of specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 1 of 2 (toegekende gevarenaanduidingen: H372 of H373);
e) of de stof al dan niet voldoet aan de criteria voor indeling als hormoonontregelaar (categorie 1) met gevolgen voor de menselijke gezondheid of het milieu (toegekende gevarenaanduidingen: EUH380 of EUH430);
f) resultaten van onderzoek naar toxiciteit op lange termijn bij terrestrische organismen; ongewervelde dieren en planten;
g) resultaten van onderzoek naar toxiciteit op lange termijn bij organismen in het sediment;
h) resultaten van onderzoek naar toxiciteit op lange termijn of giftigheid voor de voortplanting bij vogels;
i) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond.
4.3.2.4. Bewijskracht en de mening van deskundigen
4.3.2.4.1. Bij de toepassing van de bepaling van de bewijskracht met behulp van de mening van deskundigen, zoals bedoeld in punt 1.1.1, worden alle beschikbare relevante wetenschappelijke gegevens tezamen genomen, zoals:
a) in-vivostudies of andere studies (bv. in vitro, in silico);
b) informatie afkomstig uit de categoriebenadering (groepering, „read-across”);
c) gegevens van analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast, en die informatie verschaffen over P-, zP-, B-, zB- en T-eigenschappen;
d) resultaten van monitoring en modellering;
e) ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken;
f) epidemiologische en klinische studies;
g) goed gedocumenteerde casusverslagen, collegiaal getoetste gepubliceerde studies en waarnemingen;
h) alle aanvullende aanvaardbare gegevens.
Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Bij de bepaling van de bewijskracht worden alle beschikbare resultaten, ongeacht de conclusies waartoe deze afzonderlijk kunnen leiden, meegenomen.
4.3.2.4.2. Bij de toepassing van de bepaling van de bewijskracht wordt, naast de in de punten 4.3.2.3.1, 4.3.2.3.2 en 4.3.2.3.3 bedoelde informatie, de volgende informatie in aanmerking genomen als onderdeel van de wetenschappelijke beoordeling van de informatie die relevant is voor de P-, zP-, B-, zB- en T-eigenschappen:
```

### eu-clp-regulation-1272-2008 p-6897d85eed5ceb3f05afce46 (cited by lk-f7ac6c05-8d95-4ea7-aaf6-3ae074f06104)

```text
a) indicatie van P- of zP-eigenschappen:
i) resultaten van testen op gemakkelijke biologische afbreekbaarheid;
ii) resultaten van andere screeningtesten voor afbraak (bv. de „enhanced ready test”, testen voor intrinsieke biologische afbreekbaarheid);
iii) resultaten van goed ontwikkelde en betrouwbare (Q)SAR-modellen voor biodegradatie;
iv) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
b) indicatie van B- of zB-eigenschappen:
i) de verdelingscoëfficiënt octanol/water, proefondervindelijk bepaald of geraamd aan de hand van goed ontwikkelde en betrouwbare (Q)SAR-modellen;
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
c) indicatie van T-eigenschappen:
i) aquatische toxiciteit op korte termijn (bv. resultaten van onderzoek naar acute toxiciteit bij ongewervelde dieren, algen of waterplanten of vissen, in-vitro-onderzoek naar acute toxiciteit met viscellijn);
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
4.3.2.5. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.3.2.1 tot en met 4.3.2.4 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.3.2.1 tot en met 4.3.2.4 te worden ingedeeld.
4.3.3. Indelingscriteria voor mengsels
4.3.3.1. Een mengsel wordt respectievelijk als PBT of zPzB ingedeeld als ten minste één bestanddeel in het mengsel is ingedeeld als respectievelijk PBT of zPzB en ten minste in een hoeveelheid aanwezig is die overeenstemt met 0,1 gewichtsprocent.
4.3.3.2. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van punt 4.3.3.1 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van punt 4.3.3.1 te worden ingedeeld.
4.3.4. Voorlichting over de gevaren
```

### eu-clp-regulation-1272-2008 p-c068a7f1465d4125135a13c5 (context by lk-f7ac6c05-8d95-4ea7-aaf6-3ae074f06104)

```text
4.3.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 4.3.1 vermelde etiketteringselementen gebruikt.
Tabel 4.3.1
Etiketteringselementen voor PBT- en zPzB-eigenschappen
| PBT | zPzB
Symbool/pictogram
Signaalwoord | Gevaar | Gevaar
Gevarenaanduiding | ►C15 EUH440: Accumulatie in het milieu en levende organismen, met inbegrip van mensen ◄ | ►C15 EUH441: Sterke accumulatie in het milieu en levende organismen, met inbegrip van mensen ◄
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P273 | P201 P202 P273
Veiligheidsaanbevelingen i.v.m. reactie | P391 | P391
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
4.3.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.3.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.3.4.1.
4.3.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.3.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.3.4.1.
4.4. Persistente, mobiele en toxische of zeer persistente, zeer mobiele eigenschappen
4.4.1. Definities en algemene overwegingen
4.4.1.1. Voor de toepassing van punt 4.4 wordt verstaan onder:
„PMT”: een persistente, mobiele en toxische stof die of een persistent, mobiel en toxisch mengsel dat voldoet aan de indelingscriteria van punt 4.4.2.1;
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-f7ac6c05-8d95-4ea7-aaf6-3ae074f06104)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-f7ac6c05-8d95-4ea7-aaf6-3ae074f06104)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-f7ac6c05-8d95-4ea7-aaf6-3ae074f06104)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-acb5bec2599a66349782b492 (context by lk-f7ac6c06-8d95-4ea7-aaf6-3ae074f06105)

```text
▼M32
4.2.2.2. Indelingsgrondslag
4.2.2.2.1. De indeling vindt plaats aan de hand van de hierboven vermelde toepasselijke criteria en een bepaling van de bewijskracht van elk van de criteria (zie punt 4.2.2.3) en van de bewijskracht van de totale hoeveelheid informatie (zie punt 1.1.1). De indeling als hormoonontregelaar met gevolgen voor het milieu is bedoeld om te worden gebruikt voor stoffen die een met hormonen samenhangend schadelijk effect op het niveau van de populatie of deelpopulatie veroorzaken of kunnen veroorzaken.
4.2.2.2.2. Schadelijke effecten die uitsluitend niet-specifieke gevolgen zijn van andere toxische effecten komen niet in aanmerking voor de identificatie van een stof als hormoonontregelaar met gevolgen voor het milieu.
4.2.2.3. Bewijskracht en de mening van deskundigen
4.2.2.3.1. De indeling als hormoonontregelaar met gevolgen voor het milieu vindt plaats op basis van een bepaling van de totale bewijskracht met behulp van de mening van deskundigen (zie punt 1.1.1). Dit betekent dat alle beschikbare informatie die relevant is voor de vaststelling van hormoonontregeling met gevolgen voor het milieu, naast elkaar wordt gelegd, bijvoorbeeld:
a) in-vivostudies of andere studies (bv. in vitro, in silico) die schadelijke effecten, endocriene activiteit of een biologisch plausibel verband bij dieren voorspellen;
b) gegevens over analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast;
c) een mogelijk daarnaast op te nemen beoordeling van stoffen die chemisch verwant zijn aan de onderzochte stof (groepering, „read-across”), met name wanneer de hoeveelheid informatie over de stof beperkt is;
d) alle aanvullende relevante en aanvaardbare wetenschappelijke gegevens.
4.2.2.3.2. Bij de toepassing van de bepaling van de bewijskracht en de mening van deskundigen worden bij de in punt 4.2.2.3.1 bedoelde beoordeling van de wetenschappelijke gegevens met name alle volgende factoren in aanmerking genomen:
a) zowel positieve als negatieve resultaten;
b) de relevantie van de onderzoeksopzet voor de beoordeling van schadelijke effecten — ook op het niveau van de populatie of deelpopulatie — en voor de beoordeling van de endocriene activiteit;
c) de schadelijke effecten op de voortplanting en de groei of ontwikkeling alsook andere relevante schadelijke effecten die waarschijnlijk een impact op populaties of deelpopulaties hebben.
d) de kwaliteit en de consistentie van de gegevens, rekening houdend met het patroon en de samenhang van de resultaten binnen en tussen onderzoeken met een soortgelijke opzet, alsook met betrekking tot verschillende soorten;
e) het onderzoek naar de blootstellingsroute, de toxicokinetiek en het metabolisme;
f) het concept van de limietdosis (limietconcentratie) en de internationale richtsnoeren inzake aanbevolen maximale doses (concentraties) en betreffende de beoordeling van verstorende effecten van excessieve toxiciteit;
g) indien beschikbaar, adequate, betrouwbare en representatieve praktijk- of monitoringgegevens of resultaten van populatiemodellen.
4.2.2.3.3. Aan de hand van een bepaling van de bewijskracht wordt het verband tussen de endocriene activiteit en de schadelijke effecten vastgesteld op basis van de biologische plausibiliteit, die wordt bepaald in het licht van de beschikbare wetenschappelijke kennis. Het biologisch plausibele verband hoeft niet te worden aangetoond met stofspecifieke gegevens.
4.2.2.3.4. Met gebruikmaking van een bepaling van de bewijskracht wordt bij de beoordeling van de indeling van de stof als hormoonontregelaar met gevolgen voor het milieu overeenkomstig punt 4.2 rekening gehouden met gegevens die in aanmerking worden genomen voor de indeling van een stof als een hormoonontregelaar met gevolgen voor de menselijke gezondheid zoals bedoeld in punt 3.11.
```

### eu-clp-regulation-1272-2008 p-38ebcd2024b08b45db52df28 (cited by lk-f7ac6c06-8d95-4ea7-aaf6-3ae074f06105)

```text
4.2.2.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.2.2.1 tot en met 4.2.2.3 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.2.2.1 tot en met 4.2.2.3 te worden ingedeeld.
4.2.3. Indelingscriteria voor mengsels
4.2.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
4.2.3.1.1. Een mengsel wordt als hormoonontregelaar met gevolgen voor het milieu ingedeeld als ten minste één bestanddeel als hormoonontregelaar met gevolgen voor het milieu, categorie 1 of 2, is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 4.2.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of categorie 2 in het mengsel aanwezig is.
Tabel 4.2.2.
Algemene concentratiegrenzen voor als hormoonontregelaar met gevolgen voor het milieu ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld als: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Hormoonontregelaar met gevolgen voor het milieu, categorie 1 | Hormoonontregelaar met gevolgen voor het milieu, categorie 2
Hormoonontregelaar met gevolgen voor het milieu, categorie 1 | ≥ 0,1 %
Hormoonontregelaar met gevolgen voor het milieu, categorie 2 | | ≥ 1 % [Noot 1 ]
Noot: de concentratiegrenzen in deze tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
Noot 1: Als een hormoonontregelaar met gevolgen voor het milieu van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
4.2.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
4.2.3.2.1.
De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als hormoonontregelaar met gevolgen voor het milieu zijn ingedeeld. Per geval kan worden overwogen testgegevens over het mengsel als geheel voor de indeling te gebruiken wanneer die een hormoonontregeling met gevolgen voor het milieu aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijkt. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis (concentratie) en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van de testsystemen. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
4.2.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
4.2.3.3.1. Wanneer het mengsel zelf niet op hormoonontregeling met gevolgen voor het milieu is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 4.2.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden die gegevens gebruikt overeenkomstig de extrapolatiebeginselen in punt 1.1.3.
4.2.3.4. Toepassing in de tijd
```

### eu-clp-regulation-1272-2008 p-9c950b060ede42e4f8eccea9 (cited by lk-f7ac6c06-8d95-4ea7-aaf6-3ae074f06105)

```text
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 4.2.3.1 tot en met 4.2.3.3 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 4.2.3.1, 4.2.3.2 en 4.2.3.3 te worden ingedeeld.
4.2.4. Voorlichting over de gevaren
4.2.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (Hormoonontregeling met gevolgen voor het milieu) voldoen, worden de in tabel 4.2.3 vermelde etiketteringselementen gebruikt.
Tabel 4.2.3
Etiketteringselementen voor hormoonontregeling met gevolgen voor het milieu
Indeling | Categorie 1 | Categorie 2
Symbool/pictogram
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | EUH430: Kan hormoonontregeling in het milieu veroorzaken | EUH431: Wordt ervan verdacht hormoonontregeling in het milieu te veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P273 | P201 P202 P273
Veiligheidsaanbevelingen i.v.m. reactie | P391 | P391
Veiligheidsaanbeveling i.v.m. opslag | P405 | P405
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
4.2.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.2.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.2.4.1.
4.2.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.2.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.2.4.1.
```

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context by lk-f7ac6c06-8d95-4ea7-aaf6-3ae074f06105, lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106)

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

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-f7ac6c06-8d95-4ea7-aaf6-3ae074f06105, lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106)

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

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-f7ac6c06-8d95-4ea7-aaf6-3ae074f06105, lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106)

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

### eu-clp-regulation-1272-2008 p-ac73333b91d61249bc65f767 (context by lk-f7ac6c06-8d95-4ea7-aaf6-3ae074f06105)

```text
4.3. Persistente, bioaccumulerende en toxische of zeer persistente, zeer bioaccumulerende eigenschappen
4.3.1. Definities en algemene overwegingen
4.3.1.1. Voor de toepassing van punt 4.3 wordt verstaan onder:
„PBT”: een persistente, bioaccumulerende en toxische stof die of een persistent, bioaccumulerend en toxisch mengsel dat voldoet aan de indelingscriteria van punt 4.3.2.1;
„zPzB”: een zeer persistente en zeer bioaccumulerende stof die of een zeer persistent en zeer bioaccumulerend mengsel dat voldoet aan de indelingscriteria van punt 4.3.2.2.
4.3.1.2. De gevarenklasse „persistente, bioaccumulerende en toxische of zeer persistente, zeer bioaccumulerende eigenschappen” wordt onderverdeeld in:
— PBT-eigenschappen en
— zPzB-eigenschappen.
4.3.2. Indelingscriteria voor stoffen
4.3.2.1. Indelingscriteria voor PBT
Een stof wordt als PBT-stof beschouwd wanneer zij aan de persistentie-, bioaccumulatie- en toxiciteitscriteria van de punten 4.3.2.1.1 tot en met 4.3.2.1.3 voldoet, en overeenkomstig punt 4.3.2.3 is beoordeeld.
4.3.2.1.1. Persistentie
Een stof wordt geacht te voldoen aan het persistentiecriterium (P) wanneer aan een van de volgende voorwaarden is voldaan:
a) de halfwaardetijd in zeewater is langer dan 60 dagen;
b) de halfwaardetijd in zoet of estuarien water is langer dan 40 dagen;
c) de halfwaardetijd in marien sediment is langer dan 180 dagen;
d) de halfwaardetijd in zoetwatersediment of sediment van estuaria is langer dan 120 dagen;
e) de halfwaardetijd in de bodem is langer dan 120 dagen.
4.3.2.1.2. Bioaccumulatie
Een stof wordt geacht te voldoen aan het bioaccumulatiecriterium (B) wanneer de bioconcentratiefactor bij aquatische soorten groter is dan 2 000 .
```

### eu-clp-regulation-1272-2008 p-0872254eb302a753c99788f5 (context by lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106)

```text
a) tumortype en achtergrondincidentie;
b) respons op verschillende locaties;
c) progressie naar maligniteit;
d) gereduceerde latentietijd van tumoren.
e) respons bij één of beide geslachten;
f) respons bij één of bij verschillende diersoorten;
g) structurele verwantschap met een of meer stoffen waarvan de kankerverwekkendheid voldoende bewezen is;
h) blootstellingsroutes,
i) vergelijking van absorptie, distributie, metabolisme en excretie bij proefdieren en mensen;
j) de mogelijkheid van een verstorend effect van excessieve toxiciteit bij testdoses;
k) de werkingswijze en de relevantie ervan voor mensen, zoals cytotoxiciteit met groeibevordering, mitogenese, immunosuppressie, mutageniteit.
Mutageniteit: Erkend wordt dat genetische gebeurtenissen een sleutelrol spelen in het algehele proces van kankerontwikkeling. Daarom kunnen in-vivobewijzen voor mutagene activiteit erop duiden dat een stof mogelijk kankerverwekkende effecten heeft.
3.6.2.2.7. Een stof die niet op kankerverwekkendheid is getest, kan in bepaalde gevallen in categorie 1A, 1B of 2 worden ingedeeld op basis van tumorgegevens voor een stof met een verwante structuur, gecombineerd met substantiële ondersteuning op grond van de overweging van andere belangrijke factoren, zoals de vorming van gemeenschappelijke belangrijke metabolieten, bijvoorbeeld in het geval van kleurstoffen op basis van benzidinecongeneren.
3.6.2.2.8. Bij de indeling wordt er rekening mee gehouden of de stof bij een of meer vermelde routes wordt geabsorbeerd; tevens wordt er rekening mee gehouden of er uitsluitend plaatselijke tumoren zijn op de plaats van toediening voor de geteste route(s), en of passende tests voor een of meer andere belangrijke routes uitwijzen dat de stof niet kankerverwekkend is.
3.6.2.2.9. Het is belangrijk dat bij de indeling alle bekende gegevens over de fysisch-chemische, toxicokinetische en toxicodynamische eigenschappen van de stoffen, alsook alle beschikbare relevante informatie over chemisch verwante stoffen (structuur-activiteitsrelaties) in overweging wordt genomen.
3.6.3. Indelingscriteria voor mengsels
3.6.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.6.3.1.1. Het mengsel wordt als kankerverwekkende stof ingedeeld wanneer ten minste één bestanddeel als kankerverwekkende stof van categorie 1A, 1B of 2 is ingedeeld en ten minste in een hoeveelheid van de in tabel 3.6.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1A, categorie 1B en categorie 2 aanwezig is.
▼M4
Tabel 3.6.2.
```

### eu-clp-regulation-1272-2008 p-04ec103901acc37c9a57af63 (cited by lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106)

```text
Algemene concentratiegrenzen voor als kankerverwekkend ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Kankerverwekkend, categorie 1 | Kankerverwekkend, categorie 2
Categorie 1A | Categorie 1B
Kankerverwekkend, categorie 1A | ≥ 0,1 % | — | —
Kankerverwekkend, categorie 1B | — | ≥ 0,1 % | —
Kankerverwekkend, categorie 2 | — | — | ≥ 1,0 % [noot 1]
▼B
Noot:
De concentratiegrenzen in bovenstaande tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
Noot 1:
Als een kankerverwekkende stof van categorie 2 in een concentratie van ten minste 0,1 % in het mengsel aanwezig is, wordt op verzoek een veiligheidsinformatieblad voor het mengsel beschikbaar gesteld.
3.6.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.6.3.2.1. De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als kankerverwekkend zijn ingedeeld. Per geval kan worden overwogen testgegevens over mengsels voor de indeling te gebruiken wanneer die effecten aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijken. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van testsystemen voor kankerverwekkendheid. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
3.6.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.6.3.3.1. Wanneer het mengsel zelf niet op gevaar voor kankerverwekkendheid is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 3.6.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieregels in punt 1.1.3.
3.6.4. Voorlichting over de gevaren
3.6.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.6.3 vermelde etiketteringselementen gebruikt.
▼M4
Tabel 3.6.3.
```

### eu-clp-regulation-1272-2008 p-060fa2ee9cd0ff6e640a48e8 (context by lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106)

```text
Etiketteringselementen voor kankerverwekkendheid
Indeling | Categorie 1 (Categorie 1A of 1B) | Categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing
Gevaren-aanduiding | H350: Kan kanker veroorzaken (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H351: Verdacht van het veroorzaken van kanker (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is)
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P280 | P201 P202 P280
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P313 | P308 + P313
Veiligheidsaanbevelingen i.v.m. opslag | P405 | P405
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501
▼B
3.7. Voortplantingstoxiciteit
3.7.1. Definities en algemene overwegingen
▼M19
3.7.1.1. Onder „voortplantingstoxiciteit” wordt verstaan alle schadelijke effecten op de seksuele functie en de vruchtbaarheid van volwassen mannen en vrouwen, alsmede ontwikkelingstoxiciteit bij het nageslacht die zich voordoen na blootstelling aan een stof of mengsel. Onderstaande definities zijn afgeleid van de werkdefinities die overeengekomen zijn in IPCS/EHC-document nr. 225, Principles for Evaluating Health Risks to Reproduction Associated with Exposure to Chemicals. Wat de indeling betreft, vallen genetische erfelijke effecten op het nageslacht onder mutageniteit in geslachtscellen (afdeling 3.5), omdat het bij het huidige indelingssysteem beter wordt geacht deze effecten in een afzonderlijke gevarenklasse onder te brengen.
In dit indelingssysteem wordt voortplantingstoxiciteit onderverdeeld in:
a) schadelijke effecten op de seksuele functie en de vruchtbaarheid;
b) schadelijke effecten op de ontwikkeling van het nageslacht.
Van sommige reprotoxische effecten kan niet duidelijk worden bepaald of zij de seksuele functie en de vruchtbaarheid aantasten of ontwikkelingsstoornissen veroorzaken. Desalniettemin worden stoffen en mengsels met deze effecten ingedeeld als met een algemene gevarenaanduiding.
▼B
3.7.1.2. De gevarenklasse voortplantingstoxiciteit is met het oog op de indeling onderverdeeld in:
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106)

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

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106)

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

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (context by lk-f7ac6c07-8d95-4ea7-aaf6-3ae074f06106)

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

### pipelines-works-royal-decree-1988 p-d706e4d2bb6c0e5462a4b30c (cited by lk-002612de-23f0-4659-b3e2-1309738ddc61, lk-608832f4-cb9a-47e7-88b2-d4505472b646)

```text
Art. 2.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-47a0b23ea1202b2d0795436a (cited by lk-002612de-23f0-4659-b3e2-1309738ddc61, lk-608832f4-cb9a-47e7-88b2-d4505472b646)

```text
Art. 3.[1 De bepalingen van dit artikel zijn van toepassing op de werken die geen kleine geplande werken zijn, noch herstellingswerken die spoed eisen.
Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in, ten einde te weten of de ontworpen werken zich in een beschermde zone bevinden. Daartoe raadpleegt hij het centraal meldpunt om te weten of de ontworpen werken zich in een beschermde zone bevinden.
De bouwheer of, namens deze, de ontwerper verwittigt onmiddellijk de vervoerders van de aard, de planning en de plaats van de ontworpen werken door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na de ontvangst van deze kennisgeving, geven de vervoerders de nuttige beschikbare inlichtingen over de bestaande vervoerinstallaties, waaronder de situatieplannen van de bestaande en, in voorkomend geval, de in ontwerp zijnde vervoerinstallaties alsook de veiligheidsvoorschriften die voor en na de start van de werken moeten worden nageleefd.
Na ontvangst van die inlichtingen pleegt de bouwheer of, namens deze, de ontwerper met de vervoerders overleg over de omvang van de beschermde zone en over de maatregelen die moeten worden genomen ter beveiliging en instandhouding van de vervoerinstallaties. Bij dit overleg wordt nagegaan welke algemene en gebeurlijk bijzondere richtlijnen eigen aan iedere vervoerinstallatie bij het uitvoeren van werken in hun nabijheid moeten worden nageleefd, alsook de methoden van plaatsbepaling die vereist zijn in het geval van de ontworpen werken.
De bouwheer of, namens deze, de ontwerper deelt aan de aannemer de ingewonnen inlichtingen en de te nemen maatregelen mee.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-37dda205312d282f0a8f92b1 (context by lk-002612de-23f0-4659-b3e2-1309738ddc61, lk-608832f4-cb9a-47e7-88b2-d4505472b646)

```text
Art. 4.[1 De bepalingen van dit artikel zijn van toepassing op alle werken uitgezonderd de in artikel 5/1 bedoelde herstellingswerken die spoed eisen.
Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties.
De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen deze vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties, met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden.
Na ontvangst van die inlichtingen pleegt de aannemer overleg met de vervoerders en voorziet in de beschermde zone de bijkomende maatregelen die moeten genomen worden ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren.
De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-e306bcb22b1291ec6570a257 (cited by lk-002612de-23f0-4659-b3e2-1309738ddc61, lk-608832f4-cb9a-47e7-88b2-d4505472b646)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1° de werken: alle werken die onder, op of boven openbaar domein of particuliere eigendommen worden uitgevoerd en vervoerinstallaties kunnen schaden, onder meer het bouwen, het afbreken, het aanleggen van draineerbuizen, het diepploegen en diepwoelen, uitgraven of uitvoeren van grondwerk op een diepte van meer dan vijftig centimeter, het aanaarden, het boren, het persen, het inheien van palen of schuttingsplanken, het opstapelen op de grond van zware voorwerpen, het wijzigen van het grondprofiel, het aanplanten of verwijderen van diepwortelende planten, mijn-, graverij- of groefwerken, het verkeer met zware werktuigen buiten de hiervoor aangelegde wegen, het gebruik van springstoffen, het ruimen van grachten;
2° de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;
3° de ontwerper: elke natuurlijke persoon of rechtspersoon belast met de studie van de uit te voeren werken en het opstellen van een ontwerp;
4° de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;
5° de vervoerder: de houder van een vervoersvergunning;
6° de beschermde zone: de zone die de vervoerinstallaties inkadert op 15 meter aan weerszijden van hun inplanting, in voorkomend geval uitgebreid tot de zone waar de uitvoering van de werken de stabiliteit van de voormelde zone of de integriteit van de vervoerinstallaties kan schaden, uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut;
7° de uitbater van ondergrondse bouwwerken van openbaar nut: de uitbater van ondergrondse bouwwerken aangewend als openbare nutsvoorzieningen, die regelmatige en veelvuldige ingrepen vergen, te weten de netten van de distributiediensten van water, elektriciteit, gas, stoom, warmte en warmwater, de netten van stadsverwarming, de netten van teledistributie en telecommunicatie, de rioleringsnetten, en de netten voor vervoer van elektriciteit door middel van ondergrondse kabels;
8° het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken; deze toepassing mag enkel worden geëxploiteerd door rechtspersonen die hiervoor zijn aangesteld door de minister bevoegd voor Energie. Met "centraal meldpunt" wordt ook bedoeld een met het centraal meldpunt verbonden en door een bevoegde gewestelijke overheid erkende internettoepassing met gelijkaardige doelstelling;
9° de kleine geplande werken: de werken zoals die van aansluiting, onderhoud, controle, bescherming en opzoeking, waarvoor enkel uitgravingen van geringe omvang nodig zijn. Het diepwoelen, diepploegen en het ruimen van grachten zijn eveneens kleine geplande werken;
10° de herstellingswerken die spoed eisen: elke interventie als reactie op een incident dat de veiligheid van personen of goederen in het gedrang brengt, of voor het behoud van de openbare dienstverlening. Worden onder andere beschouwd als herstellingswerken die spoed eisen: het lek op een water- of gasleiding, de onderbreking van een netwerk, een elektrisch incident, het dreigend risico van een incident op een kabel of leiding, de verzakking van de wegenis;
11° het manueel werken: het werken zonder hulpmiddelen die aangedreven zijn door een externe energiebron. Het werken met een zuigwagen met een zachte kop wordt gelijkgesteld met manueel werken;
12° de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen: de code zoals goedgekeurd door het ministerieel besluit van 7 juni 2017 tot goedkeuring van de Technische Code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen.]1
----------
(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK II. - Uitvoering van werken in een beschermde zone in het algemeen.
```

### ghent-infrastructure-works-regulation-2021 p-6a5946ba62e3cd1bf8af7a09 (context by lk-0c794476-255b-4aaa-b7bb-d0fdcbc8ae9c)

```text
herstel. De kosten zijn inclusief administratieve en personeelskosten.
De Stad Gent kan ambtshalve herstel starten op de eerstvolgende werkdag na het verwittigen van de
opdrachtgever die verantwoordelijk is voor het slechte herstel. Als herstel nodig is omwille van acute
veiligheidsredenen, dan kan dit onmiddellijk.
De Stad Gent stuurt bewijsmateriaal (beeldmateriaal) naar de opdrachtgever van het slecht herstelde
werk.
De Stad Gent factureert de kosten (inclusief administratieve en personeelskosten) door aan de
opdrachtgever verantwoordelijk voor het slecht herstelde werk of de aannemer die herstelt richt de
factuur rechtstreeks aan die opdrachtgever.
Buiten de sperperiode van werken geeft de Stad Gent de opdrachtgever die verantwoordelijk is voor
slecht herstel steeds de kans om verbeterd herstel af te dwingen bij haar uitvoerder zoals beschreven
in art. 37.3.
Reglement over infrastructuur- en nutswerken in Gent - pag 37 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28c65a554e44af7eabfbf693 (cited by lk-0c794476-255b-4aaa-b7bb-d0fdcbc8ae9c)

```text
Artikel 38. Stockage
Interpretatieve nota Stad Gent
De werfzone mag niet gebruikt worden voor het parkeren van personenvoertuigen. Het stallen van werfwagens
(lichte vrachtwagens of vrachtwagens) binnen de werfzone kan enkel indien dit noodzakelijk is voor de
uitvoering van de werken en voor zover dit conform is met de verleende vergunning. Zoniet moet er reglementair
geparkeerd worden op een andere plaats.
Stockage wordt ten laatste vijf werkdagen na het uitvoeren van het herstel van de werken beëindigd.
Materialen voor de werken (zoals buizen, kabels,…), niet ingeschreven voertuigen, toestellen e.d.
mogen slechts op het openbaar domein gestockeerd worden in de zones zoals aangegeven in het
geldige signalisatieplan.
De materialen worden op een veilige plaats gestapeld in afwachting van hergebruik of wegname.
Deze plaats wordt bepaald in overleg met de contactpersoon van de Stad Gent of de politie.
De stockage kan ten vroegste vijf werkdagen voor de aanvang van de werken beginnen, tenzij anders
afgesproken. De stockage (inclusief alle vuilnis, aarde, resten van materialen enz.) wordt beëindigd
vijf werkdagen na het uitvoeren van het herstel van de werken. Deze termijn kan mits toelating van
de politie of de contactpersoon van de Stad Gent verlengd worden. De stockage wordt beveiligd en
gesignaleerd conform de toelating afgeleverd door de politie of de contactpersoon van de Stad Gent.
Bij langdurig stilleggen van de werken (na 1 maand stilstand) wordt de stockage onmiddellijk
verwijderd van het openbaar domein, tenzij anders afgesproken en voor zover in overeenstemming
met de signalisatievergunning (indien van toepassing).
```

### ghent-infrastructure-works-regulation-2021 p-40ebc12a29a94fcbca3a6684 (context by lk-0c794476-255b-4aaa-b7bb-d0fdcbc8ae9c)

```text
Het nutsbedrijf / de opdrachtgever verwijdert minstens tweemaal per week de niet-herbruikbare
materialen van het openbaar domein, tenzij andersluidende afspraken werden gemaakt op het
voorafgaandelijk overleg. Sowieso moet het openbaar domein in het weekend en in vakantieperiodes
vrij zijn van niet herbruikbare materialen. Op sommige plaatsen in de Stad Gent, zoals bijvoorbeeld
in het centrum, of bij bepaalde gebeurtenissen of manifestaties, zoals bijvoorbeeld een markt of een
optreden, kan de Stad Gent verplichten dat de niet-herbruikbare materialen afkomstig van de
opbraak met een hogere frequentie, of zelfs dagelijks van het openbaar domein wordt verwijderd.
Bij vaststelling van stockage die niet voldoet aan de regels kan de Stad Gent de opdrachtgever
aanmanen om de stockage te verwijderen en hiervoor een termijn opleggen. Als de stockage na de
opgelegde termijn niet is verwijderd, dan kan de Stad Gent de stockage ambtshalve laten verwijderen
en de kosten (inclusief administratieve kosten) verhalen op de opdrachtgever. In het geval van een
acuut veiligheidsprobleem kan de Stad Gent de stockage onmiddellijk ambtshalve laten verwijderen.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (inclusief datum)
als bewijs.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-0c794476-255b-4aaa-b7bb-d0fdcbc8ae9c)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-0c794476-255b-4aaa-b7bb-d0fdcbc8ae9c)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-0c794476-255b-4aaa-b7bb-d0fdcbc8ae9c)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

### vehicle-technical-royal-decree-1968 p-41a26f23fe4c6fb245ed3776 (context by lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87)

```text
Het type D is slechts toegestaan voor voertuigen waarvan de afstand tussen de lichtdoorlatende vlakken van de richtingaanwijzers vóór en achter niet groter is dan 6 m.
2. De aanhangwagens moeten op de achterzijde van twee richtingaanwijzers zijn voorzien.
3. Aanvullende richtingaanwijzers mogen op de zijkanten van de voertuigen worden aangebracht, doch moeten voldoen aan de in punt 4 hierna gestelde eisen.
4. Alleen vaste knipperende richtingaanwijzers zijn toegestaan.
De frequentie van de knipperingen moet gelegen zijn tussen 60 en 120 periodes per minuut.
De kleur van deze lichten moet wit of oranje naar voren en rood of oranje naar achteren zijn.
Een uit twee aan dezelfde zijde geplaatste lichten bestaande richtingaanwijzer is toegelaten indien het verspringen van deze lichten van gelijke frequentie is.
De onderlinge afstand tussen de linker en de rechter richtingaanwijzer moet, zowel aan de voor- als aan de achterzijde, minstens 60 cm bedragen.
De hoogte van de richtingaanwijzers is minimaal (35 cm), en maximaal 190 cm. <KB 11-03-1977, art. 5>
De voor autobusdiensten aangewende voertuigen mogen voorzien zijn van een bijkomende richtingaanwijzer achteraan het voertuig. Dit bijkomend licht moet op een hoogte tussen 250 en 290 cm geplaatst zijn.
De richtingaanwijzers moeten waarneembaar zijn aan de voorzijde of aan de achterzijde, naargelang het geval, voor een waarnemer die zich in het verticale langsvlak door het midden van het voertuig bevindt, op een afstand van 10 m van het voertuig.
Nochtans moeten de richtingaanwijzers op de zijkant van het type B en C, slechts zichtbaar zijn voor een waarnemer die zich op 10 m achter de richtingaanwijzer en op 1 m van de zijkant van het voertuig bevindt.
Wanneer een auto een aanhangwagen of een oplegger trekt moet deze sleep uitgerust zijn met richtingaanwijzers op de zijkanten. Deze richtingaanwijzers moeten op een afstand van ten hoogste 1,80 m van de voorzijde van de auto geplaatst zijn.
(Deze bepaling is van toepassing op de auto's waarvoor de aanvraag om type-goedkeuring werd ingediend na 1 januari 1976.) <KB 11-08-1976, art. 9>
(Voor de auto's die het voorwerp hebben uitgemaakt van een type-goedkeuring vóór die datum, mogen de richtingaanwijzers tegen de zijkant ofwel op het trekkend voertuig geplaatst worden ofwel op het getrokken voertuig.) <KB 11-08-1976, art. 9>
5. De voertuigen of de voertuigcombinaties mogen voorzien zijn van een inrichting waarmede alle richtingaanwijzers van het voertuig gelijktijdig door een afzonderlijke schakelaar kunnen worden bediend. De werking van deze inrichting moet door een optisch of akoestisch signaal aan de bestuurder worden kenbaar gemaakt.
6. De vóór 15 juni 1968 in dienst gestelde voertuigen moeten, wanneer zij niet kunnen voldoen aan de voorschriften van § 2, 1°, b, 1 tot 5, uitgerust zijn met richtingaanwijzers die tot één van volgende types van lichten behoren :
ofwel een inrichting bestaande uit een verstelbare wijzer die ten minste 0,15 m buiten de omtrek van het voertuig op de rechter- of de linkerzijde, volgens het geval, uitsteekt wanneer hij in werking is.
Indien de verstelbare wijzer een vaste stand aanneemt wanneer hij in werking is, moet hij een permanent of een knipperlicht vertonen.
Indien de verstelbare wijzer op en neer beweegt wanneer hij in werking is, moet hij een permanent licht vertonen.
```

### vehicle-technical-royal-decree-1968 p-4ae2b15c048342e2c4cb7008 (cited by lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87)

```text
ofwel een inrichting met vaste stand en knipperlicht, op de rechter- en linkerzijwand van het voertuig aangebracht;
ofwel een inrichting met vaste stand en knipperlicht, op de rechter- en linkerzijde van het voor- en achtereind van het voertuig aangebracht.
Die lichten mogen met de standlichten en achterlichten of de stoplichten ingebouwd worden.
De kleur van het door de richtingaanwijzers uitgestraalde licht is :
naar voren wit of oranje;
naar achter rood of oranje.
Die richtingaanwijzers moeten zodanig op het voertuig aangebracht zijn dat de door die lichten gegeven aanduidingen zowel 's nachts als overdag en zowel vóór als achter het voertuig zichtbaar zijn voor een waarnemer die zich bevindt in het vlak dat evenwijdig is met het overlangs vlak van symmetrie en het voertuig terzijde aan de kant der richtingaanwijzers begrenst. De richtingaanwijzers moeten 's nachts, bij helder weer, van op ten minste 150 m afstand, en overdag, bij zonnig weer, van op ten minste 20 meter afstand zichtbaar zijn.
Het hoogste punt van die richtingaanwijzer mag zich op niet meer dan 1,90 m boven de grond bevinden als het voertuig ledig is.
[3 7. Er mogen twee facultatieve richtingaanwijzers achteraan worden geïnstalleerd op alle voertuigen van de categorieën M2, M3, N2, N3, O2, O3 en O4.
Indien facultatieve richtingaanwijzers worden geïnstalleerd, moeten deze worden geplaatst op een hoogte die verenigbaar is met de toepasselijke voorschriften met betrekking tot de breedte, de symmetrie van de lichten, en op een verticale afstand die zo groot is als de vorm van de carrosserie mogelijk maakt, maar niet minder dan 600 mm boven de verplichte lichten.
In de breedterichting moet de afstand tussen de binnenranden van de zichtbare vlakken in de richting van de referentieas ten minste 600 mm bedragen. Deze afstand mag tot 400 mm worden teruggebracht wanneer de grootste breedte van het voertuig minder dan 1 300 mm bedraagt.]3
c) Bijzondere lichten.
1. De voertuigen voor traag vervoer en het materieel van speciale constructie mogen tijdens het werk te gebruiken projectoren voeren, voor zover de bediening ervan onafhankelijk is van die van de andere lichten.
2. De voertuigen die aangewend worden voor een taxidienst moeten voorzien zijn van een lichtinstallatie op het dak, gekoppeld aan de taximeter.
De eisen waaraan die installaties moeten voldoen worden door de Minister van Verkeerswezen bepaald.
3. De voertuigen van een openbare of een bijzondere autobusdienst mogen een verlichtingsinrichting van witte of gele kleur voeren om de aanduidingen betreffende de gevolgde weg of de bestemming te geven.
4. [13 De voertuigen van de politiediensten, de niet gebanaliseerde voertuigen van de dienst wegcontrole van het Bestuur van de Verkeersreglementering en van de Infrastructuur te Land, de niet gebanaliseerde voertuigen van de Administratie der Douane en Accijnzen aangeduid door de Minister van Financiën, de niet gebanaliseerde voertuigen van de militaire politie en van de diensten voor het ophalen en vernietigen van explosieven aangeduid door de Minister van Landsverdediging, de voertuigen van de Federale Overheidsdienst van Justitie bestemd voor het vervoer van gedetineerden en voor het Openbaar Ministerie, het dienstvoertuig van de provinciegouverneurs, de herkenbare voertuigen van de inspectiediensten van de gewesten en van de maatschappijen voor openbaar vervoer belast met wegcontrole, de ziekenauto's, de voertuigen voor dringende medische interventie van de dienst 112, de brandweervoertuigen, de voertuigen van de Civiele Bescherming, de voertuigen voor hulpverlening van de Nationale Maatschappij der Belgische Spoorwegen, de voertuigen voor hulpverlening van Infrabel, de voertuigen voor hulpverlening bij ernstig incident veroorzaakt door water, gas, elektriciteit of radioactieve stoffen, de niet gebanaliseerde voertuigen van de noodplanningscoördinators, mogen vooraan of op het dak één of meer blauwe knipperlichten voeren.]13
Bij wijze van uitzondering kan de [11 Minister bevoegd voor het wegverkeer of zijn gemachtigde]11 de toelating verlenen om andere voertuigen, bestemd voor een openbare dienst, vooraan of op het dak uit te rusten met één of meerdere blauwe knipperlichten.) <KB 1995-04-10/15, art. 2, A, 016; Inwerkingtreding : 01-07-1995>
(5. De takelauto's en de voertuigen waarvan de breedte meer dan 3 m bedraagt moeten één of twee oranje-gele knipperlichten voeren die zodanig geplaatst zijn dat zij in alle richtingen zichtbaar zijn.
De voertuigen die speciaal bestemd zijn voor wegenhulp, de voertuigen die gebruikt worden voor de aanleg, het onderhoud, het toezicht of de controle van het wegennet en van de inrichtingen op, boven of onder de wegen, de voertuigen gebruikt voor het opruimen van vuilnis, de trage voertuigen voor landbouwgebruik, de voertuigen gebruikt voor uitzonderlijk vervoer evenals de begeleidende voertuigen ervan [10 , het openings- en sluitingsvoertuig van de wielerwedstrijden zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alle-terreinwedstrijden]10 en de door de Minister van Landsverdediging aangeduide voertuigen van de Krijgsmacht mogen één of twee oranje-gele knipperlichten voeren die zo geplaatst zijn dat zij in alle richtingen zichtbaar zijn.
```

### vehicle-technical-royal-decree-1968 p-f728424dcb8210f9a132d901 (cited by lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87)

```text
Bij uitzondering kan de [12 Minister bevoegd voor het wegverkeer of zijn gemachtigde]12 andere voertuigen toelaten één of twee oranje-gele knipperlichten te voeren.) <KB 1988-05-09/33, art. 2, 003; Inwerkingtreding : 11-07-1988>
[9 De voertuigen, andere dan deze die vermeld zijn in het eerste, tweede of derde lid van dit punt, en die overeenkomstig artikel 9.7.2° van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, op de pechstrook rijden, mogen alleen in dat geval één of twee oranjegele knipperlichten voeren die zo geplaatst zijn dat zij in alle richtingen zichtbaar zijn.]9
(6. De voertuigen van de wegenhulp en die van de autorijscholen mogen op het dak een verlicht paneel voeren. Dit paneel mag geen enkel vlak of opschrift vertonen bestaande uit reflecterend of fluorescerend materiaal.) <KB 11-08-1976, art. 9>
(7. De lijkwagens mogen op de vier hoeken van de wagen een witlicht voeren.) <KB 11-08-1976, art. 9>
8. De Minister van Verkeerswezen kan, onder de door hem gestelde voorwaarden, het aanbrengen van bepaalde lichten op voertuigen, aangewend voor publicitaire doeleinden, toelaten.
9. [6 ...]6
2° Lichtsterkte.
a)
1. Bij de goedkeuring van het voertuig, dienen de lichten, hun montage en hun voedingssysteem zodanig te zijn dat zij, in de richting evenwijdig met de lengteas van het voertuig, en onder de in punt b) bepaalde metingsvoorwaarden, de minimum en maximum lichtsterkte uitgedrukt in candela, de in onderstaande tabel vermelde waarden eerbiedigen :
Minimum Maximum
--- ---
Voor de lichten met een niveau :
standlichten 3 60
achterlichten 1,5 12
stoplichten 20 100
richtingsaanwijzers
vooraan 88 700
richtingsaanwijzers
achteraan 25 200
achteruitrijlichten 40 600
```

### vehicle-technical-royal-decree-1968 p-28c726b1879e930efa0556f5 (context by lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87)

```text
[achtermistlichten
alleen of per paar 75 300
uitsluitend per paar 65 300]
<KB 11-08-1976, art. 9>
Voor de lichten met twee niveaus :
`s nachts :
stoplichten 15 80
richtingsaanwijzers
achteraan 20 120
overdag :
stoplichten 65 520
richtingsaanwijzers
achteraan 88 700
[1 dagrijlichten 400 1200]1
2. Voor de in dienst zijnde voertuigen mogen de gemeten lichtsterkten niet lager zijn dan 50 pct. van de minima, noch hoger dan de maxima die opgegeven zijn in de tabel onder punt 1.
Deze voorschriften zijn niet van toepassing voor voertuigen die sedert lange tijd stilstaan.
b) De metingen gebeuren met stilstaande motor en met een elektromotorische kracht aan de polen die gestabiliseerd is. De stabilisatie wordt geacht bereikt te zijn wanneer de grootlichten ongeveer twintig seconden gebrand hebben na het afzetten van de motor.
Tijdens de meting van de lichtsterkte van de lichten, mag slechts het licht dat getest wordt, branden. Wanneer ingevolge de voorschriften voor de montage, andere lichten simultaan gaan branden, moet hun aantal beperkt worden tot het minimum, mogelijk door de bedieningsknoppen. Alle electrische apparaten andere dan de lichten zijn buiten dienst.
Bij de richtingaanwijzers wordt de piekwaarde in acht genomen als waarde, d.w.z. de maximum waarde die tijdens elke werkingscyclus wordt bereikt.
c) De in de tabel onder a), 1, vermelde maximumwaarden voor de richtingaanwijzers, gelden niet voor de laterale herhalers.
```

### vehicle-technical-royal-decree-1968 p-5586fee48b8b82d1e2175477 (context by lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87; excerpt; retrieve the complete passage with source.passages)

```text
3. De gedragen machine voor landbouw of bosbouw die meer dan 100 cm buiten het voor- of achtereinde van de landbouw- of bosbouwtrekker uitsteekt, moet worden aangeduid door :
1° twee vierkante panelen met minimale afmetingen van 420 millimeter per zijde of twee rechthoekige panelen met minimale afmetingen van 280 x 560 of 140 x 800 millimeter met diagonale afwisselend rode en witte retroreflecterende strepen volgens een hoek van 45° tot 60° en met een breedte van 70 tot 100 millimeter. De retroreflecterende strepen beantwoorden aan de colorimetrische specificaties en ten minste aan de retroreflectiecoëfficiënt van de producten van de klasse RA2 van de norm NBN EN 12899-1;
of twee vierkante panelen van 280 millimeter per zijde tot minder dan 420 millimeter per zijde met diagonale afwisselend rode en witte retroreflecterende strepen volgens een hoek van 45° tot 60° en met een breedte van 70 tot 100 millimeter. De retroreflecterende strepen beantwoorden aan de colorimetrische specificaties bij nacht en ten minste aan de fotometrische specificaties van de producten voor retroreflecterende markeringen van klasse C van Reglement nr.104 houdende uniforme voorschriften betreffende de goedkeuring van retroreflecterende markeringen voor voertuigen van de categorieën M, N en O, dat het addendum 103 vormt bij de Overeenkomst van Genève van 20 maart 1958, herzien op 10 november 1967 en 16 oktober 1995 betreffende het aannemen van de eenvormige technische voorschriften voor wielvoertuigen, uitrustingsstukken en onderdelen die kunnen worden aangebracht of gebruikt op wielvoertuigen en de voorwaarden voor wederzijdse erkenning van goedkeuringen verleend op basis van deze eisen.
Op elk paneel moet ten minste een van de retroreflecterende strepen voorzien zijn van een markering die ten minste bestaat uit :
- het merk of elk ander identificatiemiddel van de fabrikant of van zijn vertegenwoordiger als het niet om de fabrikant gaat;
- de door de FOD Mobiliteit en Vervoer erkende identificatiecode van het product, waardoor de gelijkvormigheid ervan met de colorimetrische en fotometrische voorschriften vermeld onder hetzij het eerste lid hetzij het tweede lid kan worden bepaald en gewaarborgd, met verwijzing naar een nationale of internationale norm of naar elke andere code die van dien aard is dat ze deze gelijkvormigheid kan staven;
Elke fabrikant en elke verbouwer van retroreflecterend materiaal waarborgt de gelijkvormigheid van het geleverde product met de vereiste voorschriften op het gebied van retroreflectie en colorimetrie met een certificaat van overeenstemming met een nationale of internationale norm dat voldoet aan de in het eerste of tweede lid vermelde voorschriften :
Elke fabrikant van retroreflecterend materiaal moet de eenvormigheid van het geleverde product met gepaste periodieke verificatiemethodes waarborgen. Hiertoe moet de fabrikant :
- ofwel beschikken over een laboratorium dat voldoende is uitgerust voor de uitvoering van de noodzakelijke proeven;
- ofwel de proeven betreffende de gelijkvormigheid van het geleverde product toevertrouwen aan een door de FOD Mobiliteit en Vervoer aangeduid laboratorium of door een bevoegde overheid van een lidstaat van de Europese Unie.
De resultaten van de controles op de gelijkvormigheid van het geleverde product moeten worden opgetekend en gedurende minstens een jaar ter beschikking worden gehouden van de bevoegde overheden.
Elke verbouwer van retroreflecterend materiaal moet de gelijkvormigheid van zijn productie met gepaste periodieke verificatiemethodes waarborgen. Hiertoe moet de verbouwer de proeven in verband met de gelijkvormigheid van de productie toevertrouwen aan een door de FOD Mobiliteit en Vervoer aangeduid laboratorium of door de bevoegde overheid van een lidstaat van de Europese Unie.
De resultaten van de controles op de gelijkvormigheid van de productie moeten worden opgetekend en gedurende minstens een jaar ter beschikking worden gehouden van de bevoegde overheden.
De panelen, bedoeld in het eerste of in het tweede lid, worden lateraal en symmetrisch geplaatst op elke zijkant van de gedragen machine. Daarbij moet een van de paneelzijden zich op minder dan 100 cm van het ten opzichte van de landbouw -of bosbouwtrekker verst gelegen voor- of achtereinde van de gedragen machine bevinden, naargelang dat de gedragen machine zich vooraan of achteraan op de landbouw -of bosbouwtrekker bevindt.
Wanneer de gedragen machine voor landbouw of bosbouw zich aan de achterzijde van de landbouw -of bosbouwtrekker bevindt, en tussen 400 cm niet inbegrepen en 700 cm inbegrepen buiten deze laatste uitsteekt, worden bijkomende panelen ten aanzien van die voorzien in het vorige lid lateraal en symmetrisch geplaatst op elke zijkant van de gedragen machine. Hierbij moet een van de paneelzijden zich tussen minimum 100 cm en maximum 300 cm van de het dichtst bij de landbouw -of bosbouwtrekker gelegen buitenrand van de gedragen machine bevinden.
De onderste rand van de panelen is geplaatst op een hoogte tussen minimaal 40 cm en maximaal 200 cm gemeten vanaf de grond. De panelen zijn zodanig bevestigd dat ze zelf geen hindernis vormen.
De panelen moeten vast zijn en zich bevinden in vlakken evenwijdig met het verticale vlak dat door de lengteas van het voertuig loopt.
2° een paneel overeenkomstig punt 1°, eerste of tweede lid, respectievelijk uiterst vooraan geplaatst en uiterst achteraan al naargelang de machine zich vooraan of achteraan de landbouw- of bosbouwtrekker bevindt, in een loodrecht vlak op het verticale vlak doorheen de lengteas van de landbouw- of bosbouwtrekker. De toegestane afwijking bedraagt + 3°. De onderste rand van het paneel is geplaatst op een hoogte tussen minimaal 40 cm en maximaal 200 cm gemeten vanaf de grond. Het is zodanig bevestigd dat het op zichzelf geen hindernis vormt.
3° een zijdelings georiënteerde niet-driehoekige oranje reflector op elke zijkant van de gedragen machine. Het hoogste punt van het weerkaatsende gedeelte van de zi
[... 1055 more characters]
```

### vehicle-technical-royal-decree-1968 p-065bffd0c9260ab2872f39c8 (cited by lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87)

```text
De zijreflectoren moeten vast zijn en zich bevinden in vlakken evenwijdig met het verticale vlak dat door de lengteas van het voertuig loopt.
4. De gedragen machines voor landbouw of bosbouw waarvan de breedte groter is dan 255 cm en kleiner of gelijk aan 300 cm en die de buitenomtrek van de trekker lateraal zodanig overschrijden dat hun uiterste zijkant zich op meer dan 40 cm van de buitenrand van het lichtdoorlatend gedeelte van de standlichten van de landbouw -of bosbouwtrekker bevindt, moeten door omtreklichten en reflectoren worden gesignaleerd.
De lichten en reflectoren die aan de voorzijde zichtbaar zijn, moeten wit zijn, deze die aan de achterzijde zichtbaar zijn, moeten rood zijn.
Het lichtdoorlatende of het lichtweerkaatsende gedeelte van deze lichten en reflectoren moet zich op minder dan 40 cm van het verst uitstekende gedeelte van de gedragen machine bevinden.]5
[7 § 7. De Minister van Binnenlandse Zaken, voor wat betreft de voertuigen van de brandweerdiensten, de prezones en hulpverleningszones, de civiele Bescherming en de Minister van Volksgezondheid, voor wat betreft de ambulances en de voertuigen voor dringende medische interventie, kunnen een bijkomende signalisatie opleggen volgens de door hen bepaalde voorwaarden.
De Minister van Binnenlandse zaken en de Minister van Volksgezondheid, elk wat hem betreft, delen voorafgaandelijk aan de Minister die bevoegd is voor het wegverkeer, de montagevoorwaarden van deze signalisatie mee.]7
----------
(1)<KB 2010-03-25/07, art. 2, 046; Inwerkingtreding : 22-04-2010>
(2)<KB 2010-05-07/12, art. 2, 047; Inwerkingtreding : 14-06-2010>
(3)<KB 2010-08-18/14, art. 1, 048; Inwerkingtreding : 11-09-2010>
(4)<KB 2013-07-10/38, art. 3,1°,2°, 056; Inwerkingtreding : 01-09-2013>
(5)<KB 2013-07-10/38, art. 3,3°, 056; Inwerkingtreding : 01-09-2014>
(6)<KB 2013-07-12/27, art. 1, 057; Inwerkingtreding : 24-08-2013>
(7)<KB 2013-07-12/27, art. 2, 057; Inwerkingtreding : 24-08-2013>
(8)<KB 2013-10-18/24, art. 6, 059; Inwerkingtreding : 05-12-2013>
(9)<KB 2014-01-29/13, art. 1, 061; Inwerkingtreding : 01-03-2014>
(10)<KB 2019-09-16/02, art. 1, 086; Inwerkingtreding : 01-01-2020>
(11)<KB 2022-03-09/07, art. 1, 091; Inwerkingtreding : 08-04-2022>
(12)<KB 2022-03-09/07, art. 2, 091; Inwerkingtreding : 08-04-2022>
(13)<KB 2024-01-21/03, art. 1, 104; Inwerkingtreding : 11-02-2024>
```

### vehicle-technical-royal-decree-1968 p-da87c138bf6eff6a780c0723 (context by lk-1f097a0d-56e2-425a-ba6d-4d5ca534bf87)

```text
Art. 28_WAALS_GEWEST.
<KB 12-12-1975, art. 14> Lichten en reflectoren.
§ 1. Definities.
Voor de toepassing van het bepaalde in dit artikel, wordt verstaan onder :
1° " Grootlicht " : het voertuiglicht dat dient om de weg vóór het voertuig over een grote afstand te verlichten.
2° " Dimlicht " : het voertuiglicht dat dient om de weg vóór het voertuig te verlichten zonder de bestuurders van tegemoetkomende voertuigen en andere weggebruikers te verblinden of te hinderen.
3° " Standlicht " : het voertuiglicht dat, van voren gezien, dient om de aanwezigheid en de breedte van het voertuig aan te geven.
4° " Achterlicht " : het voertuiglicht dat, van achteren gezien, dient om de aanwezigheid en de breedte van het voertuig aan te geven.
5° " Stoplicht " : het voertuiglicht dat dient om andere weggebruikers die zich achter het voertuig bevinden kenbaar te maken dat de bestuurder de bedrijfsreminrichting bedient.
6° " Kentekenplaatverlichting " : de inrichting die dient om de kentekenplaat aan de achterzijde van het voertuig te verlichten.
7° " Richtingsaanwijzer " : het voertuiglicht dat dient om andere weggebruikers ervan te verwittigen dat de bestuurder het voornemen heeft naar rechts of links van richting te veranderen.
8° " Omtreklicht " : het voertuiglicht dat, hetzij van voren, hetzij van achteren gezien, dient om de buitenomtrek van het voertuig aan te geven.
9° " Parkeerlicht " : het voertuiglicht dat, hetzij van voren, hetzij van achteren gezien, dient om de aanwezigheid van het geparkeerde voertuig aan te geven.
10° " Mistlicht voor " : het voertuiglicht dat dient om de verlichting van de weg in geval van mist, sneeuwval, dichte regen of stofwolken te verbeteren.
11° " Mistlicht achter " : het voertuiglicht dat dient om bij dichte mist de andere weggebruikers die zich achter het voertuig bevinden te verwittigen.
12° " Achteruitrijlicht " : het voertuiglicht dat dient om de weg achter het voertuig te verlichten en om de andere weggebruikers te waarschuwen dat het voertuig achteruit rijdt of gaat rijden.
13° " Zoeklicht " : het voertuiglicht dat dient om objecten in de nabijheid van het voertuig te verlichten.
14° " Voorreflector " : de inrichting die dient om de aanwezigheid van een voertuig kenbaar te maken door reflectie van licht, uitgestraald door een lichtbron die niet met het voertuig is verbonden, waarbij de waarnemer vóór het voertuig en bij genoemde lichtbron is opgesteld.
15° " Achterreflector " : de inrichting die dient om de aanwezigheid van een voertuig kenbaar te maken door reflectie van licht, uitgestraald door een lichtbron die niet met het voertuig is verbonden, waarbij de waarnemer achter het voertuig en bij genoemde lichtbron is opgesteld.
16° " Zijreflector " : de inrichting die dient om de aanwezigheid van een voertuig kenbaar te maken door reflectie van licht, uitgestraald door een lichtbron die niet met het voertuig is verbonden, waarbij de waarnemer terzijde van het voertuig en bij genoemde lichtbron is opgesteld.
```

### flemish-energy-decree-2009 p-5af36b96e82dadebd35605eb (context by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403, lk-797e836b-ad47-461b-9d57-b8e45455df42)

```text
Als het VEKA vaststelt dat niet aan de verplichtingen met betrekking tot gebouwautomatisering en controlesystemen, vastgesteld door of krachtens artikel 11.1/1.2, is voldaan, kan het VEKA aan de natuurlijke persoon of de rechtspersoon die verantwoordelijk is voor het nakomen van die verplichting een administratieve geldboete opleggen van 500 euro tot en met 200.000 euro.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-33f28e5774e123ef79c2683d (cited by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403, lk-797e836b-ad47-461b-9d57-b8e45455df42)

```text
§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige.
In afwijking van het tweede lid kan het VEKA bepalen dat de energiedeskun-dige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige.
In afwijking van het eerste lid kan het VEKA bepalen dat de energiedeskundige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd.
Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden.
§ 1/1. Als het VEKA vaststelt dat een geschorste energiedeskundige in strijd met de schorsingsvoorwaarden toch actief optreedt als energiedeskundige, legt het VEKA hem een boete op van 500 euro per ingediend energieprestatiecertificaat.
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (context by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403, lk-797e836b-ad47-461b-9d57-b8e45455df42)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-98d31684e3ee09b60910b22c (context by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403)

```text
§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2.
§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro.
In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro.
Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3.
§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een
minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen.
Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken.
Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan.
Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1.
§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro.
```

### flemish-energy-decree-2009 p-11dcd52568b9b8585b8b35a9 (cited by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403)

```text
§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-ae189a9619895107a530e8d3 (context by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403)

```text
§ 1. Het VEKA legt, na de betrokkenen te hebben gehoord of daartoe naar behoren te hebben opgeroepen, aan iedere natuurlijke persoon of rechtspersoon in de volgende gevallen per inbreuk een administratieve geldboete op die niet lager is dan 150 euro, en niet hoger dan 20.000 euro:
1° bij het zonder machtiging van de betrokken netbeheerder handelingen uitvoeren op het distributienet of op het plaatselijk vervoernet voor elektriciteit;
2° bij het zonder machtiging de aansluiting op het distributienet of op het plaatselijk vervoernet voor elektriciteit manipuleren;
3° bij het niet uitvoeren van de meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement;
4° bij het bezorgen van informatie die niet consistent of in overeenstemming met de werkelijkheid is in het kader van meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement.
```

### flemish-energy-decree-2009 p-9c18a48977803fd916414ca1 (context by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403)

```text
§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden.
De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen.
Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd.
```

### flemish-energy-decree-2009 p-99e5af68e6edc6cf584259e7 (cited by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403)

```text
§ 1. Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen waarom de boete wordt opgelegd en met verwijzing naar de artikelen die van toepassing zijn. In voorkomend geval wordt de berekening bijgevoegd.
Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief.
Het VEKA kan zijn beslissing herroepen of het bedrag van de administratieve geldboete aanpassen als die tegenargumenten gegrond blijken te zijn. In dat geval vindt binnen de dertig dagen na het ontvangen van de tegenargumenten van de betrokkene een nieuwe kennisgeving plaats.
```

### flemish-energy-decree-2009 p-3c97ca3c283912f4ee4719c3 (cited by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403)

```text
§ 2. Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden.
Het VEKA kan uitstel van betaling verlenen voor een termijn die het zelf bepaalt.
```

### flemish-energy-decree-2009 p-5d326a5954229dc86cf02802 (context by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403)

```text
§ 3. Indien de betrokkene in gebreke blijft bij het betalen van de administratieve geldboete, wordt de geldboete bij dwangbevel ingevorderd.
Het dwangbevel wordt geviseerd en uitvoerbaar verklaard door een ambtenaar die daartoe door de Vlaamse Regering wordt aangewezen.
Het dwangbevel wordt betekend bij gerechtsdeurwaardersexploot of per aangetekende zending. Op het dwangbevel zijn de bepalingen van toepassing van deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging.
```

### flemish-energy-decree-2009 p-96a32c9eafa2c468cc641349 (cited by lk-4d339ce5-f22f-466e-98c9-e5bf589ee403)

```text
§ 4. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen van de dag waarop ze is ontstaan.
De verjaring wordt gestuit op de wijze en onder de voorwaarden die bepaald zijn in artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### pipelines-works-royal-decree-1988 p-c218bbbc97c7ee129e09cb22 (cited by lk-608832f4-cb9a-47e7-88b2-d4505472b646)

```text
Art. 5.[1 Behoudens bij de in artikel 5/1 bedoelde herstellingswerken die spoed eisen, kan tot de uitvoering van de werken in een beschermde zone niet worden overgegaan dan nadat de aannemer in antwoord op zijn, in de artikelen 3, derde lid, en 4, derde lid, bedoelde, kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in de artikelen 3, derde lid, en 4, derde lid, ontvangen heeft.
Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen.
De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven. In voorkomend geval wordt de keuze van afwijking in het document van vaststelling bedoeld in het vierde lid opgenomen.
De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken. Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer.
De aannemer is verantwoordelijk voor het instandhouden van de markering van het tracé van de vervoerinstallaties op de werf zoals zij werd vastgelegd in het document van vaststelling bedoeld in het vierde lid.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-e2cbbd99ccae0ae2383355a6 (cited by lk-608832f4-cb9a-47e7-88b2-d4505472b646)

```text
Art. 5/1. [1 Herstellingswerken die spoed eisen.
Herstellingswerken die spoed eisen mogen in een beschermde zone onmiddellijk worden aangevat, nadat de aannemer (of de bouwheer) zich vergewist heeft van de aanwezigheid van de betrokken vervoerders, deze vervoerders telefonisch ervan in kennis heeft gesteld en met hen heeft overlegd over de te volgen werkmethode en veiligheidsmaatregelen. Deze kennisgeving wordt binnen vierentwintig uur per brief, e-mail of via een melding via het centraal meldpunt bevestigd met ontvangstbewijs.
Gedurende deze werken treft de bouwheer of zijn aannemer niettemin al de passende maatregelen ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren.
Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen.
Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht door de aannemer.
De werken met gebruik van mechanische middelen in de beschermde zone worden stopgezet totdat de vervoerder(s) ter plaatse is/zijn om zijn/hun toestemming tot verderzetting van de werken te geven en om eventueel bijkomende maatregelen op te leggen.
In voorkomend geval zal het gebruik van mechanische middelen toegelaten worden zodra de vervoerder via telefoon, e-mail of fax meedeelt dat, rekening houdend met de ligging van de vervoersinstallaties, de ligging en de omvang van de werken en desgevallend bijkomende maatregelen, deze werken met mechanische middelen mogen uitgevoerd worden
Indien verderzetting met mechanische middelen niet toegelaten wordt en een voorlopige oplossing in het kader van de spoedeisende herstelling niet aangewezen is, zal de vervoerder onmiddellijk actie nemen om na de melding van de stopzetting van de werken op de betrokken locatie de leiding op tegensprekelijke wijze tussen de vervoerder en de aannemer uit te zetten. Desgevallend worden bijkomende maatregelen opgelegd om hem, indien mogelijk, de toestemming tot verderzetting van de werken te verstrekken. Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 3, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK III. [1 - Uitvoering van werken door vervoerders of uitbaters van ondergrondse bouwwerken van openbaar nut.]1
----------
(1)<KB 2019-04-22/17, art. 4, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-0d7bd2b5b1c5ac751ee5298f (context by lk-608832f4-cb9a-47e7-88b2-d4505472b646)

```text
Tekst
HOOFDSTUK I. - Begripsbepalingen.
```

### pipelines-works-royal-decree-1988 p-d005a8d707b3a97f83022a68 (cited by lk-608832f4-cb9a-47e7-88b2-d4505472b646)

```text
Art. 6.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde.]1
----------
(1)<KB 2019-04-22/17, art. 5, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-c5b3530fa4aa01619f09f5fb (context by lk-608832f4-cb9a-47e7-88b2-d4505472b646)

```text
Art. 6/1. [1 Algemene informatieverstrekking.
De vervoerders stellen jaarlijks voor het einde van de maand januari een digitale versie van de meest recente gegevens betreffende de aanwezigheid van de vervoersinstallaties alsook van hun geplande nieuwe vervoersinstallaties in het exploitatiegebied van elke betrokken uitbater van ondergrondse bouwwerken van openbaar nut gratis ter beschikking van deze laatsten. Deze informatie bestaat minstens uit de geografische coördinaten in Lambert 72, op schaal 1/10.000e, van de beschermde zones en uit de contactgegevens van elke betrokken vervoerder, met inbegrip van het telefoonnummer van een centrale dispatching of gelijkwaardig die 24/24h en 7/7d bereikbaar is.
Elke relevante wijziging aan die informatie wordt aan de uitbaters van ondergrondse bouwwerken van openbaar nut meegedeeld via een nieuwe digitale versie.
De uitbater van ondergrondse bouwwerken van openbaar nut of de vervoerder die werken wenst uit te voeren deelt aan de aannemer de informatie bedoeld in het eerste en tweede lid, die hij van de vervoerders heeft ontvangen en die nuttig is voor de uitvoering van de werken in het kader van de specifieke opdracht mee en wijst hem op de verplichtingen opgelegd door dit besluit. Deze overdracht van informatie ontheft de aannemer niet van zijn verplichtingen om via de voorziene procedure melding te doen en informatie aan te vragen.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### flemish-vlarem-ii-1995 p-5a1087e678330f8392145bde (context by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 5bis.19.8.4.5.10. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-708dcd5c53bb0456b9209ea1 (cited by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.1.2. (vanaf 2009-03-01)
De opslaginstallaties dienen beschermd tegen mechanische beschadigingen en elke vorm van aantasting o.a. door corrosie. De dichtheid van leidingen, koppelingen, kranen en toebehoren dient te allen tijde verzekerd. Niet toegankelijke leidingen dienen in een brandstofdichte greppel of buis geplaatst. Deze greppel of buis helt af naar een toegankelijke opvangput.
```

### flemish-vlarem-ii-1995 p-8de5ce5db15598241ea54e7e (context by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.1.4. (vanaf 2009-03-01)
Alle openingen en aansluitingen aan de houder dienen geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders dienend voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### gazette-1999-05-21-works-signalling-annexes p-b5181ad4f03523b5b29a6329 (context by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
5.2.2. Chantiers qui sont établis sur une distance de moins de 20 m 5.2.2. Werken die ingeplant zijn over een afstand van minder dan
environ : tout le chantier est balisé soit par un dispositif suffisamment ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een
rigide, soit par un filet de protection, et éclairé de manière adéquate au voldoende stevige inrichting, hetzij door een beschermnet, en op
moyen de lampes de couleur blanche ou jaunâtre. gepaste manier verlicht met witte of geelachtige lampen.
5.3. Chantiers établis sur les accotements sur lesquels les piétons 5.3. Werken die uitgevoerd worden op de bermen die de voetgangers
doivent circuler à défaut de trottoirs. moeten volgen tengevolge van het ontbreken van trottoirs.
5.3.1° Le chantier est délimité soit par un dispositif de l’annexe 4 au 5.3.1° Het werk wordt afgebakend hetzij met een inrichting van
présent arrêté, soit par un des dispositifs du type II de l’annexe 2 au bijlage 4 bij dit besluit, hetzij met een van de middelen van type II van
présent arrêté, soit par un filet de protection. bijlage 2 bij dit besluit, hetzij met een beschermnet.
Le chantier est éclairé de manière adéquate au moyen de lampes de Het werk wordt op gepaste manier verlicht met witte of geelachtige
couleur blanche ou jaunâtre. lampen.
5.3.2° Un couloir d’au moins 1,00 m de largeur doit rester disponible 5.3.2° Er moet een gang van ten minste 1,00 m breed beschikbaar
pour les piétons. blijven voor de voetgangers.
```

### gazette-1999-05-21-works-signalling-annexes p-abafdf72cefc4c0239451b28 (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Art. 6. Chantiers de 5ème catégorie. Art. 6. Werken van 5e categorie.
6.1. Sur les autoroutes et sur les autres voies publiques où la vitesse 6.1. Op de autosnelwegen en op andere openbare wegen waar de
maximale autorisée est supérieure à 90 km/h. maximum toegelaten snelheid hoger is dan 90 km/h.
6.1.1. Chantiers gênant fortement la circulation. 6.1.1. Werken die het verkeer sterk hinderen.
La signalisation prévue aux articles 2.1.1. et 2.1.2. du présent arrêté De signalisatie voorzien in de artikelen 2.1.1. en 2.1.2. van dit besluit
est applicable. zijn van toepassing.
Toutefois : Evenwel :
1° pour la signalisation à distance : 1° voor de signalisatie op afstand :
- le guidage est réalisé par un des dispositifs du type II de l’annexe 2 - wordt de geleiding aangebracht door een van de middelen van type
au présent arrêté. Ils sont placés à une distance maximale de 10 m. Les II van bijlage 2 bij dit besluit. Zij worden op ten hoogste 10 m van elkaar
signaux D1 et un éclairage ne sont pas nécessaires. geplaatst. De verkeersborden D1 en een verlichting zijn niet noodza-
kelijk.
- sur les autoroutes, les signaux du modèle F79 à F85 sont placés à - worden op de autosnelwegen de verkeersborden van het model F79
1.500 m et répétés à 750 m. Ces signaux peuvent être incorporés dans le tot F85 geplaatst op 1.500 m en herhaald op 750 m. Deze borden mogen
dispositif du type I de l’annexe 3 au présent arrêté. Ils ne doivent pas opgenomen worden in de inrichting van type I van bijlage 3 tot dit
être répétés à gauche de la chaussée. besluit. Zij moeten niet herhaald worden aan de linkerkant van de
rijbaan.
- sur les autoroutes, le signal C43 qui limite la vitesse à 70 km/h est - wordt op de autosnelwegen het verkeersbord C43 dat de snelheid
placé à 250 m. Il ne doit pas être répété. beperkt tot 70 km/h geplaatst op 250 m. Het moet niet herhaald
worden.
```

### gazette-1999-05-21-works-signalling-annexes p-8452849a19b6df655b9c7a98 (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
2° pour la signalisation latérale un éclairage n’est pas nécessaire. 2° is voor de zijdelingse signalisatie een verlichting niet noodzakelijk.
17820 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
6.1.2. Chantiers gênant peu la circulation 6.1.2. Werken die het verkeer weinig hinderen.
La signalisation prévue à l’article 2.2. du présent arrêté est applicable. De signalisatie voorzien in artikel 2.2. van dit besluit is van
toepassing.
Toutefois, le guidage à distance, la signalisation latérale et la Evenwel moeten de geleiding op afstand, de zijdelingse afbakening
séparation de la circulation des piétons, des cyclistes et des conducteurs en de afbakening die het verkeer van de voetgangers, de fietsers en de
de cyclomoteurs à deux roues des autres usagers et du chantier bestuurders van tweewielige bromfietsen van dat van de andere
lui-même ne doivent pas être éclairés. weggebruikers scheidt en van het werk zelf, niet verlicht zijn.
6.2. Sur les voies publiques où la vitesse maximale autorisée est 6.2. Op de openbare wegen waar de maximum toegelaten snelheid
supérieure à 50 km/h et inférieure ou égale à 90 km/h, la signalisation hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h, is de
prévue à l’article 3 du présent arrêté est applicable. signalisatie voorzien in artikel 3 van dit besluit van toepassing.
Toutefois : Evenwel :
- la signalisation latérale et la séparation de la circulation des piétons, - de zijdelingse afbakening en de afbakening die het verkeer van de
des cyclistes et des conducteurs de cyclomoteurs à deux roues de la voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen
circulation des autres usagers et du chantier lui-même ne doivent pas van het verkeer van de andere weggebruikers scheidt en van het werk
être éclairées. zelf, moeten niet verlicht zijn.
- lorsqu’au début du chantier, un dispositif du type II de l’annexe 3 - wanneer aan het begin van werk, een inrichting van type II van
au présent arrêté est placé, aucun signal du modèle F79 à F85 ni aucune bijlage 3 bij dit besluit is geplaatst, moeten geen verkeersborden van het
signalisation latérale ne doivent pas être placés. model F79 tot F85 en geen zijdelingse afbakening geplaatst zijn.
```

### gazette-1999-05-21-works-signalling-annexes p-ac803139c422fc169e8111ba (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
6.3. Sur les voies publiques où la vitesse maximale autorisée est égale 6.3. Op de openbare wegen waar de maximum toegelaten snelheid
ou inférieure à 50 km/h, la signalisation prévue à l’article 4 du présent gelijk is aan of lager dan 50 km/h, is de signalisatie voorzien in artikel 4
arrêté est applicable. van dit besluit van toepassing.
Toutefois : Evenwel :
- la signalisation latérale et la séparation de la circulation des piétons, - zijn de zijdelingse afbakening en de afbakening die het verkeer van
des cyclistes et des conducteurs de cyclomoteurs à deux roues de la de voetgangers, de fietsers en de bestuurders van tweewielige brom-
circulation des autres usagers et du chantier lui-même ne sont pas fietsen van het verkeer van de andere weggebruikers scheidt en van het
éclairées. werk zelf, niet verlicht.
- le dispositif de l’annexe 4 au présent arrêté peut être remplacé par - mag de inrichting van bijlage 4 bij dit besluit vervangen worden
un véhicule équipé conformément à l’article 7.1.1° du présent arrêté. Si door een voertuig dat uitgerust is overeenkomstig artikel 7.1.1° van dit
une partie au moins du chantier se trouve sur la chaussée, un signal D1, besluit. Indien minstens een gedeelte van het werk op de rijbaan ligt,
dont la flèche est inclinée à environ 45° vers le sol, est placé pour wordt bovendien een verkeersbord D1 waarvan de pijl onder een hoek
indiquer la direction obligatoire. van ongeveer 45° naar beneden is gericht, die de verplichte rijrichting
aangeeft, aangebracht.
6.4. Pour les chantiers qui sont implantés en dehors de la chaussée et 6.4. Voor de werken die ingeplant zijn buiten de rijbaan maar die een
qui constituent un danger pour les piétons, les cyclistes et les gevaar betekenen voor de voetgangers, de fietsers en de bestuurders
conducteurs de cyclomoteurs à deux roues, la signalisation prévue à van tweewielige bromfietsen is de signalisatie voorzien in artikel 5 van
l’article 5 du présent arrêté est applicable. Toutefois, l’éclairage n’est pas dit besluit van toepassing. Evenwel is geen verlichting vereist.
obligatoire.
6.5. Pendant le jour, lorsqu’il n’est plus possible de voir distincte- 6.5. Wanneer het tijdens de dag niet meer mogelijk is duidelijk te zien
```

### gazette-1999-05-21-works-signalling-annexes p-fe92a0dae3019b6b5e8f0765 (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
ment jusqu’à une distance d’environ 200 m les travaux sont arrêtés et la tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het
circulation normale est rétablie. normale verkeer hersteld.
Si, pour des raisons fortuites, la circulation normale ne peut pas être Indien om een of andere reden het normaal verkeer niet kan worden
rétablie, la signalisation du chantier est maintenue et complétée, hersteld, blijft de signalisatie van het werk staan en worden de
s’agissant de la signalisation de guidage et latérale, par des feux signalisatie van de geleiding en de zijdelingse signalisatie aangevuld
jaune-orange clignotants. met oranjegele knipperlichten.
Le signal F47 et le panneau indiquant en jaune sur fond noir le nom Het verkeersbord F47 en het bord waarop in het geel, op een zwarte
du responsable de la signalisation et son numéro de téléphone, sont achtergrond, de naam staat van de verantwoordelijke voor de signali-
placés conformément aux dispositions qui sont applicables pour satie en diens telefoonnummer, worden geplaatst overeenkomstig de
chaque catégorie de chantier. voorschriften voor elke categorie van werken.
```

### gazette-1999-05-21-works-signalling-annexes p-c545f8a5c2e7f2eaa0c373cb (context by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Art. 7. Chantiers de 6ème catégorie. Art. 7. Werken van 6e categorie.
7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou 7.1. Werken uitgevoerd geheel of gedeeltelijk op de rijbaan en/of op
sur la piste cyclable et à moins de 0,50 m du bord de celle-ci. het fietspad en op minder dan 0,50 m van de rand ervan.
7.1.1° sur les voies publiques où la vitesse maximale autorisée est 7.1.1° op openbare wegen waarop de maximum toegelaten snelheid
inférieure ou égale à 50 km à l’heure : lager is dan of gelijk aan 50 km per uur :
Le véhicule utilisé pour les chantiers est, sur les parties avant et Het voertuig gebruikt bij de werken is op de voor- en achterkant
arrière, pourvu de bandes alternées de couleur rouge et blanche de voorzien van afwisselend rode en witte strepen van ten minste 0,10 m
0,10 m de largeur au minimum et inclinées d’environ 45° par rapport à breed, die met de verticale as van het voertuig een hoek van ongeveer
la verticale du véhicule. 45° vormen.
Si la structure de ce véhicule ne permet pas d’avoir une surface d’au Indien de structuur van dit voertuig niet toelaat een oppervlakte van
moins 1,00 m2 divisée en bandes ou si la hauteur de ces bandes est ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen
inférieure à 0,50 m, un panneau d’au moins 0,50 m de hauteur et d’une minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde
largeur approximativement égale à celle du véhicule, revêtu des mêmes afwisselende strepen, met een hoogte van ten minste 0,50 m en een
bandes alternées, est fixé au véhicule. breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig
vastgemaakt.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17821
Ce véhicule est également équipé : Dit voertuig is eveneens uitgerust met :
- d’au moins deux feux jaune-orange clignotants, placés au-dessus du - ten minste twee oranjegele knipperlichten bovenop het voertuig
véhicule. aangebracht.
Ces feux peuvent clignoter indépendamment, simultanément ou en Deze lichten mogen onafhankelijk, gelijktijdig of opeenvolgend
```

### road-works-signalling-ministerial-decree-1999 p-b3b245ed458a04f704990fc2 (context by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
5.3.1° Het werk wordt afgebakend hetzij met een inrichting van bijlage 4 bij dit besluit, hetzij met een van de middelen van type II van bijlage 2 bij dit besluit, hetzij met een beschermnet.
Het werk wordt op gepaste manier verlicht met witte of geelachtige lampen.
5.3.2° Er moet een gang van ten minste 1,00 m breed beschikbaar blijven voor de voetgangers.
```

### road-works-signalling-ministerial-decree-1999 p-bfd8f4a98f237b4cfc1906c1 (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Art. 6. Werken van 5e categorie.
6.1. Op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h.
6.1.1. Werken die het verkeer sterk hinderen.
De signalisatie voorzien in de artikelen 2.1.1. en 2.1.2. van dit besluit zijn van toepassing.
Evenwel :
1° voor de signalisatie op afstand :
- wordt de geleiding aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit. Zij worden op ten hoogste 10 m van elkaar geplaatst. De verkeersborden D1 en een verlichting zijn niet noodzakelijk.
- worden op de autosnelwegen de verkeersborden van het model F79 tot F85 geplaatst op 1.500 m en herhaald op 750 m. Deze borden mogen opgenomen worden in de inrichting van type I van bijlage 3 tot dit besluit. Zij moeten niet herhaald worden aan de linkerkant van de rijbaan.
- wordt op de autosnelwegen het verkeersbord C43 dat de snelheid beperkt tot 70 km/h geplaatst op 250 m. Het moet niet herhaald worden.
2° is voor de zijdelingse signalisatie een verlichting niet noodzakelijk.
6.1.2. Werken die het verkeer weinig hinderen.
De signalisatie voorzien in artikel 2.2. van dit besluit is van toepassing.
Evenwel moeten de geleiding op afstand, de zijdelingse afbakening en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt en van het werk zelf, niet verlicht zijn.
6.2. Op de openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h, is de signalisatie voorzien in artikel 3 van dit besluit van toepassing.
Evenwel :
- de zijdelingse afbakening en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van het verkeer van de andere weggebruikers scheidt en van het werk zelf, moeten niet verlicht zijn.
- wanneer aan het begin van werk, een inrichting van type II van bijlage 3 bij dit besluit is geplaatst, moeten geen verkeersborden van het model F79 tot F85 en geen zijdelingse afbakening geplaatst zijn.
6.3. Op de openbare wegen waar de maximum toegelaten snelheid gelijk is aan of lager dan 50 km/h, is de signalisatie voorzien in artikel 4 van dit besluit van toepassing.
Evenwel :
- zijn de zijdelingse afbakening en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van het verkeer van de andere weggebruikers scheidt en van het werk zelf, niet verlicht.
```

### road-works-signalling-ministerial-decree-1999 p-8920ea556138f9cdc68bea61 (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
- mag de inrichting van bijlage 4 bij dit besluit vervangen worden door een voertuig dat uitgerust is overeenkomstig artikel 7.1.1° van dit besluit. Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt bovendien een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden is gericht, die de verplichte rijrichting aangeeft, aangebracht.
6.4. Voor de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen is de signalisatie voorzien in artikel 5 van dit besluit van toepassing. Evenwel is geen verlichting vereist.
6.5. Wanneer het tijdens de dag niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het normale verkeer hersteld.
Indien om een of andere reden het normaal verkeer niet kan worden hersteld, blijft de signalisatie van het werk staan en worden de signalisatie van de geleiding en de zijdelingse signalisatie aangevuld met oranjegele knipperlichten.
Het verkeersbord F47 en het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, worden geplaatst overeenkomstig de voorschriften voor elke categorie van werken.
```

### road-works-signalling-ministerial-decree-1999 p-8bb67c271bc860135daf8eca (context by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Art. 7. Werken van 6e categorie.
7.1. Werken uitgevoerd geheel of gedeeltelijk op de rijbaan en/of op het fietspad en op minder dan 0,50 m van de rand ervan.
7.1.1° op openbare wegen waarop de maximum toegelaten snelheid lager is dan of gelijk aan 50 km per uur :
Het voertuig gebruikt bij de werken is op de voor- en achterkant voorzien van afwisselend rode en witte strepen van ten minste 0,10 m breed, die met de verticale as van het voertuig een hoek van ongeveer 45° vormen.
Indien de structuur van dit voertuig niet toelaat een oppervlakte van ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde afwisselende strepen, met een hoogte van ten minste 0,50 m en een breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig vastgemaakt.
Dit voertuig is eveneens uitgerust met :
- ten minste twee oranjegele knipperlichten bovenop het voertuig aangebracht.
Deze lichten mogen onafhankelijk, gelijktijdig of opeenvolgend knipperen;
- een verkeersbord A31 gericht naar het betrokken verkeer; de zijde van dit verkeersbord mag niet minder zijn dan 0,70 m en zijn onderrand mag zich, in de mate van het mogelijke, niet op minder dan 1,50 m boven de grond bevinden.
7.1.2° Indien de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h, wordt bovendien een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, die de verplichte rijrichting aangeeft, aangebracht. Indien het verkeer aan de ene en de andere kant van het voertuig toegelaten is, wordt een verkeersbord F21 aangebracht op het midden van het voertuig. Deze verkeersborden worden gericht naar het betrokken verkeer en in de mate van het mogelijke aangebracht op een hoogte van ten minste 1,50 m. Het verkeersbord D1 heeft een diameter van ten minste 0,70 m. Het verkeersbord F21 meet ten minste 0,60 m x 0,40 m.
7.1.3° Indien de maximum toegelaten snelheid hoger is dan 90 km per uur wordt het voertuig uitgerust met de inrichting van type II van bijlage 3 bij dit besluit.
Dit voertuig wordt op ongeveer 500 m aangekondigd door een voorsignalisatievoertuig waarop de inrichting van type I van bijlage 3 bij dit besluit is aangebracht en waarop het verkeersbord A31 en eventueel het verkeersbord F79 zijn aangebracht.
7.2. Het voertuig dat gebruikt wordt voor werken uitgevoerd buiten de rijbaan en/of het fietspad op ten minste 0,50 m van de rand ervan, is uitgerust zoals voorzien in artikel 7.1.1°.
7.3. Indien het bij de werken gebruikte voertuig niet kan voorzien worden van de hierboven voorziene uitrusting, wordt het vergezeld door een veiligheidsvoertuig dat deze uitrusting voert.
7.4. De voertuigen die gebruikt worden voor het berijdbaar houden van de wegen in de winter worden minstens uitgerust met twee oranjegele knipperlichten bovenop het voertuig.
7.5. De voertuigen voor het onderhoud van de wegen, wanneer de afmetingen en de structuur ervan het onmogelijk maken om de signalisatie vereist bij dit artikel aan te brengen, worden minstens uitgerust met twee oranjegele knipperlichten bovenop het voertuig en het verkeersbord A31.
Het verkeersbord A31 heeft in dit geval een zijde van ten minste 0,40 m.
```

### road-works-signalling-ministerial-decree-1999 p-453252e6a5562c611f3f53e4 (context by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer, afgegeven voor de datum van de inwerkingtreding van dit besluit, mag de signalisatie voor de werken geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart 1977 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg, met uitzondering voor de werken van de 1ste categorie.
HOOFDSTUK V. - Inwerkingtreding.
```

### road-works-signalling-ministerial-decree-1999 p-a5189d61b69a91c56a96fb0a (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad.
BIJLAGEN.
Art. N1. Bijlage 1. Onderborden.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17823).
Art. N2. Bijlage 2. Bakens voor de signalisatie op afstand, voor de zijdelingse signalisatie en op de fysische afscheiding.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17824-17827).
Art. N3. Bijlage 3. Boorden voor de signalisatie op afstand.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17828-17829).
Art. N4. Bijlage 4. Hekken voor signalisatie van werf.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17830).
```

### road-works-signalling-ministerial-decree-1999 p-d0d4966b031a62883b1dc4cb (context by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Handtekening
Brussel, 7 mei 1999.
De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE
De Staatssecretaris voor Veiligheid,
J. PEETERS
```

### road-works-signalling-ministerial-decree-1999 p-e4a64397e1703f69fb0c56e1 (context by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Artikel 1. Algemene bepalingen.
1.1. De signalisatie van de werken moet aangebracht worden met de meeste zorg en moet tijdens de volledige duur van de werken zuiver en instandgehouden worden zodanig dat zij voor de weggebruikers identificeerbaar blijft.
1.2.1. Ter verzekering van de veiligheid van het verkeer mag de toelating, voorzien in artikel 78.1.1. van het algemeen reglement op de politie van het wegverkeer, naast de door dit besluit opgelegde maatregelen, aanvullende verkeerstekens voorzien.
De toelating moet zich op het werk bevinden en vertoond worden op elk verzoek van de bevoegde overheid.
1.2.2. Het werk mag slechts beginnen wanneer de signalisatie aangebracht is.
1.3.1. Al de verkeersborden moeten van het retroflecterend type of van het type met eigen verlichting zijn.
De afwisselende witte en rode strepen bedoeld in de artikelen 7.1.1° en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn.
1.3.2. De bepalingen betreffende de afmetingen en de plaatsing van de verkeerstekens en van de onderborden, voorzien in het ministerieel besluit van 11 oktober 1976, waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald, zijn van toepassing.
1.4. Wanneer een verlichtingstoestel voorzien is, werkt het tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m.
Bij helder weer moet de verlichting de signalisatie zichtbaar maken op ten minste 150 m.
Wanneer een verlichting is voorzien om het werk of om een hindernis te signaleren of af te bakenen, mogen de witte of geelachtige lampen vervangen worden door oranjegele knipperlichten. De lichten mogen onafhankelijk, gelijktijdig of opeenvolgend knipperen.
1.5.1. De verkeerstekens worden overeenkomstig de bepalingen van artikel 78.1.2. van het algemeen reglement op de politie van het wegverkeer, weggenomen zodra het werk beëindigd is. Dit geldt eveneens voor het signalisatiemateriaal en voor de borden waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
1.5.2. Buiten de werkuren, ondermeer 's avonds evenals gedurende de weekends en telkens als het werk voor een bepaalde tijd onderbroken wordt, worden de verkeersborden die er alsdan niet meer nodig zijn, afdoende bedekt of weggenomen.
1.6. Indien aan het begin van het werk een hek geplaatst wordt, beslaat het een breedte die minstens gelijk is aan deze welke nodig is om het werk in alle veiligheid te kunnen uitvoeren.
1.7. Wanneer de inplanting van een werk een omlegging van het verkeer meebrengt, wordt een volledige reisweg van deze omlegging gesignaleerd.
Indien het begin van de omlegging niet samenvalt met dat van het werk, moet de signalisatie geplaatst worden op de plaats waar deze omlegging aanvangt.
1.8. Behoudens in uitzonderlijke gevallen mogen de verkeersborden C43 geen andere snelheidsbeperkingen aanduiden dan die welke door dit besluit voorzien zijn.
1.9. In beginsel wordt de signalisatie op afstand slechts aangebracht op de openbare weg waar het werk uitgevoerd wordt.
Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op andere openbare wegen aangebracht worden.
1.10. Inrichtingen bestemd om botsingen te absorberen, al dan niet op een voertuig bevestigd, mogen gebruikt worden.
```

### road-works-signalling-ministerial-decree-1999 p-4bcddb812225bb75c0e92373 (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
1.11. Wanneer op een openbare weg verschillende snelheidsbeperkingen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid rekening gehouden om de categorie van het werk vast te stellen.
De werken worden in zes categorieën gerangschikt.
Behoren :
- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;
- tot de 2e categorie, de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h;
- tot de 3e categorie, de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;
- tot de 4e categorie, de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen;
- tot de 5e categorie, de werken die uitgevoerd worden tussen het aanbreken van de dag en het vallen van de avond en wanneer het mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- tot de 6e categorie, de mobiele werken die vanwege hun relatief lage verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het uitvoeren van werken slechts kortstondig het verkeer hinderen.
```

### road-works-signalling-ministerial-decree-1999 p-b0ea9bc2c303776ee07b102e (context by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Art. 2. Werken van 1e categorie.
2.1. Werken die het verkeer sterk hinderen.
Het betreft werken die op welke plaats ook, zo breed zijn dat ten minste één rijstrook of de breedte van één rijstrook onttrokken wordt aan het verkeer op de rijbaan.
2.1.1. Op de autosnelwegen.
2.1.1.1° Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf het verkeersbord A31; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het werk. Indien de plaatsgesteldheid het toelaat, wordt een geleiding vanaf dit verkeersbord uitgezet.
Indien het verkeersbord A31 geplaatst wordt op een plaats die verder af ligt, moet de afstand waarop het werk opgesteld is, bij benadering vermeld worden op een onderbord van het type I van bijlage 1 bij dit besluit.
In dit geval begint de geleiding eveneens op deze plaats.
De geleiding wordt aangebracht door de middelen van type I van bijlage 2 bij dit besluit.
Deze bakens zijn ten hoogste 5 m van elkaar verwijderd.
Er worden ten minste twee verkeersborden D1, waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de bakens, op ongeveer 50 m van elkaar.
Afwisselend wordt minstens één baken op twee voorzien van een verlichting met witte of geelachtige lampen.
De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval, worden de verkeersborden A31 en D1 opgenomen in de inrichting.
c) De verkeersborden van het model F79 tot F85 worden geplaatst op 1.500 m en herhaald op 1.000 m en op 250 m.
Op het eerste verkeersbord wordt een oranjegeel knipperlicht aangebracht.
d) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt geplaatst op 1.100 m; het wordt op 300 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
Een verkeersbord C43 dat de snelheid beperkt tot 70 km/h wordt geplaatst op 500 m en herhaald op 150 m.
Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een verkeersbord C43 geplaatst, dat de snelheid beperkt tot 50 km/h.
De toelating waarvan sprake in artikel 1.2.1. van dit besluit mag bovendien voorbij het verkeersbord A31 een snelheidsbeperking tot 30 km/h voorzien.
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Art. 74. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. De verkeersborden
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13101)
IL. Vermelding van de lengte van de werken
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
IS. Aanduiding uitrit
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
F79c et F79d : korte invoeging
Art. N2. Bijlage 2. De bakens en kegels
Bij de types Ia.2, Ib.2 en IIc (bakens) voldoet de retroreflectie van de afwisselend rode en witte strepen aan klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig.
Voor type IId (kegels) voldoet de retroreflectie van de afwisselend rode en witte strepen aan de klasse R2A van de norm NBN EN 13422 of gelijkwaardig.
Afmetingen zijn in millimeters.
TYPE I. Bakens voor de signalisatie vóór het werk
Type Ia.2. Rechts van de bestuurder Type Ib.2. Links van de bestuurder
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
TYPE II. Bakens voor zijdelingse signalisatie
Type IIc Type IId. Kegels
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13103)
TYPE III. Bakens of vasthoudinrichting voor fysieke afscheiding.
```

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```


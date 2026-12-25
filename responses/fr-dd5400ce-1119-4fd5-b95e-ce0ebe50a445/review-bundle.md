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
  "seconds": 8.6,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039

- inputSha256: `61fc7f259f675c8d94d6729fb489eaa454a7470b421df00627b7e6cedcbd1661`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-c104dc3a25c3c7fa91c1b676 (cited), eu-reach-regulation-1907-2006/p-3322fd2f0a6771672b0a6645 (context), eu-clp-regulation-1272-2008/p-3cd9bb09d59659049b69704d (context), eu-clp-regulation-1272-2008/p-3b756b376540ea2314d4a727 (cited), eu-clp-regulation-1272-2008/p-533c4bf280d2c64e3ed39a0a (cited), eu-clp-regulation-1272-2008/p-01117a3835d78b13debedc44 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039","kind":"obligation","title":"REACH art. 31(1)(c): the supplier of a substance on the Candidate List for reasons other than points (a) and (b) provides a safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3b756b376540ea2314d4a727","quote":"Verordening (EG) nr. 1907/2006 zal met ingang van 1 juni 2015 als volgt gewijzigd worden:"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-533c4bf280d2c64e3ed39a0a","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"}],"actor":{"text":"The supplier of the substance: a manufacturer, importer, downstream user or distributor who places it on the market.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provides the recipient of the substance with a safety data sheet drawn up in accordance with Annex II.","evidenceIds":["e1"]},"conditions":[{"text":"The substance is included in the list established under art. 59(1) for reasons other than those in art. 31(1)(a) and (b).","evidenceIds":["e3"]},{"text":"The recipient is a downstream user or distributor to whom the substance is supplied.","evidenceIds":["e4"]}],"exceptions":[{"text":"Under art. 31(4) the sheet need not be provided for dangerous substances or mixtures offered or sold to the general public with sufficient information to take the necessary protective measures, unless a downstream user or distributor asks for it. Whether a substance listed only on the ground of point (c) counts as \"dangerous\" for this exception is UNKNOWN.","evidenceIds":["e5"]}],"timing":[{"text":"Free of charge, on paper or electronically, at the latest on the date on which the substance is first supplied.","evidenceIds":["e6"]}],"limitations":["The Candidate List was not consulted. Whether a given substance is listed, and on what ground, must be checked in the current list.","Inclusion in the list is not the same as inclusion in Annex XIV (authorisation).","Point (c) concerns substances. Mixtures that contain a listed substance follow art. 31(3), which sets its own conditions.","Title IV does not apply to certain finished mixtures for the end user, such as medicines and cosmetic products (art. 2(6)). That exclusion concerns mixtures and is not an exemption for a substance supplied as such. Other limits of art. 2 were not examined.","Read in the archived Dutch consolidation of 22 June 2026. The Official Journal texts of the amending acts and later changes were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e7","e8","e5","e9","e10","e11"],"note":"Latest start among the parts: the present text of REACH Art. 31(4), used here as an exception, was inserted from 1 June 2015 by Art. 59(2)(c) of Regulation (EC) No 1272/2008. The duty in Art. 31(1)(c) itself is older: the word \"mixture\" dates from 20 January 2009 (calculated, Art. 57 and 62 of that regulation), and an earlier wording applied before that. The current content requirements of Annex II have their own, later dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a

- inputSha256: `22ff64bcfd4306377138b26d7fd23a50f8eb704675936b94ac53432206450e99`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-fbb004fdc46020524e617224 (context), eu-reach-regulation-1907-2006/p-b21c28c8e75ebf0f37dcfc9d (cited), eu-reach-regulation-1907-2006/p-d46b4cb1dd5127f2324400a5 (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context), eu-reach-regulation-1907-2006/p-720050bebbeb8c179b77d97e (context), eu-reach-regulation-1907-2006/p-a7a92a8b7357a56d3b91b987 (cited), eu-reach-regulation-1907-2006/p-e686d71f5593fea7c13c3ec6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a","kind":"obligation","title":"REACH Annex I 0.7 — exposure scenarios attached to supplied SDS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b21c28c8e75ebf0f37dcfc9d","quote":"Indien de stof in de handel wordt gebracht, worden de toepasselijke blootstellingsscenario's, met inbegrip van de risicobeheersmaatregelen en operationele omstandigheden, overeenkomstig bijlage II in een bijlage bij het veiligheidsinformatieblad vermeld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7a92a8b7357a56d3b91b987","quote":"In het chemischeveiligheidsrapport wordt de chemischeveiligheidsbeoordeling gedocumenteerd die overeenkomstig de leden 2 tot en met 7 en bijlage I wordt uitgevoerd"}],"actor":{"text":"Manufacturer or importer preparing applicable exposure scenarios for a substance placed on the market.","evidenceIds":["e1"]},"action":{"text":"Include applicable exposure scenarios, risk-management measures and operational conditions in an annex to the safety data sheet.","evidenceIds":["e1"]},"conditions":[{"text":"Applicable exposure scenarios; substance placed on the market.","evidenceIds":["e1"]}],"limitations":["Read Article 31(7), Article 14 and Annex II together; this does not require exposure scenarios for every SDS irrespective of applicability.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2","e3"],"note":"Annex I governs the chemical safety assessment and report under REACH Art. 14, in Title II, which applies since 1 June 2008 (Art. 141(2)). Art. 141 does not mention Annex I itself; if it is read as in force with the Regulation, the start is 1 June 2007. The quoted sentence of point 0.7 carries the marker for the original text as corrected in 2007. The current Annex II, to which it refers, has its own, later dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d

- inputSha256: `fe206ac21af4e0616310df145fb80309160e2be60c2a3066c1361d23172cd75d`
- dependencyDigests: `{"lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234": "ca8dc76879349e42bd6408420ca9723c181693af15ab2ad1967acc7b8cca2bd9"}`
- passages: eu-reach-regulation-1907-2006/p-3ab8c8c096a20fac97f8fd66 (cited), eu-reach-regulation-1907-2006/p-e571e655b5e613a0a76d0342 (cited), eu-reach-regulation-1907-2006/p-687c240e00982f442c81be8f (cited), eu-reach-regulation-1907-2006/p-f4a2eef3daa1605daeeef493 (cited), eu-reach-regulation-1907-2006/p-190658e8f7d7a0c97aad37f7 (context), eu-reach-regulation-1907-2006/p-773fac9bd20bf4bbeb911b74 (context), eu-reach-regulation-1907-2006/p-e5eba2ac8f73340b35fe4a69 (cited), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (cited), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (cited), eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d","kind":"obligation","title":"REACH Article 38(1): downstream users report to the Agency before starting or continuing certain uses of a registered substance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e571e655b5e613a0a76d0342","quote":"Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e571e655b5e613a0a76d0342","quote":"overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e571e655b5e613a0a76d0342","quote":"een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f)."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c)."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4a2eef3daa1605daeeef493","quote":"Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e5eba2ac8f73340b35fe4a69","quote":"De downstreamgebruiker van een stof, als zodanig of in een ►M3 mengsel ◄ , stelt een chemischeveiligheidsrapport overeenkomstig bijlage XII op voor elk gebruik dat niet overeenkomt met de voorwaarden die beschreven zijn in een blootstellingsscenario dat, of in voorkomend geval in een gebruiks- en blootstellingscategorie die, hem in een veiligheidsinformatieblad is verstrekt of voor elk gebruik dat hem door zijn leverancier is afgeraden."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e5eba2ac8f73340b35fe4a69","quote":"de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ab8c8c096a20fac97f8fd66","quote":"de downstreamgebruiker gebruikt de stof voor onderzoek en ontwikkeling gericht op producten en procedés, en de risico's voor de gezondheid van de mens en voor het milieu worden afdoende beheerst, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"De bepalingen van de titels II, V, VI en VII zijn niet van toepassing voor zover een stof wordt gebruikt:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"in geneesmiddelen voor menselijk of diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor diergeneeskundig gebruik ( 6 ) en Richtlijn 2001/83/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor menselijk gebruik ( 7 ) vallen;"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"in levensmiddelen of diervoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"Vrijgesteld van de titels II, V en VI zijn:"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"de in bijlage IV opgenomen stoffen, omdat vanwege hun intrinsieke eigenschappen de risico's die ze veroorzaken op grond van toereikende informatie minimaal worden geacht;"},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"de onder bijlage V vallende stoffen, omdat registratie van deze stoffen ongeschikt of onnodig wordt geacht en omdat het feit dat zij van deze titels zijn vrijgesteld, de doelstellingen van deze verordening onverlet laat;"},{"id":"e16","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b1dde55bfca38f7c8047a24c","quote":"overeenkomstig titel II geregistreerde stoffen, als zodanig of in ►M3 mengsels ◄ , die uit de Gemeenschap worden uitgevoerd door een actor in de toeleveringsketen en in de Gemeenschap worden wederingevoerd door dezelfde of een andere actor in dezelfde toeleveringsketen die aantoont:"},{"id":"e17","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b1dde55bfca38f7c8047a24c","quote":"stoffen, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, die zijn geregistreerd overeenkomstig titel II en die in de Gemeenschap worden teruggewonnen indien:"},{"id":"e18","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e19","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e20","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e21","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user of a substance registered upstream under Article 6 or 18.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must report the information listed in Article 38(2) to the Agency before commencing or continuing a particular use of the substance, where one of the reporting triggers applies.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Trigger (a): the downstream user has to prepare a chemical safety report under Article 37(4), that is, for any use outside the conditions described in an exposure scenario, or where appropriate a use and exposure category, communicated in a safety data sheet, or for any use the supplier advises against, unless an Article 37(4) exemption applies.","evidenceIds":["e1","e2","e7"]},{"text":"Trigger (b): the downstream user relies on the exemption in Article 37(4)(c) (use of less than 1 tonne per year in total) or (f) (use for product and process orientated research and development with risks adequately controlled).","evidenceIds":["e1","e3","e8","e9"]}],"exceptions":[{"text":"Article 38(5): reporting under paragraphs 1–4 is not required for a substance, on its own or in a mixture, used in quantities strictly below one tonne per year for the particular use, unless the downstream user relies on Article 37(4)(c). This exception does not itself create a reporting trigger.","evidenceIds":["e4","e5"]},{"text":"Title V, which contains Articles 37 to 39, does not apply to the extent that a substance is used in medicinal products for human or veterinary use, or in food or feedingstuffs, within the scope of the legislation named in Article 2(5).","evidenceIds":["e10","e11","e12"]},{"text":"Article 2(7) exempts from Title V the substances in Annex IV, substances covered by Annex V, and, under the conditions listed there, registered substances that are exported and re-imported and registered substances that are recovered in the Community.","evidenceIds":["e13","e14","e15","e16","e17"]}],"timing":[{"text":"Article 38(1): the report is made before the particular use is commenced or continued.","evidenceIds":["e1"]},{"text":"Article 39(2): downstream users must comply with Article 38 within six months of receiving a registration number communicated by their suppliers in a safety data sheet. This compliance period runs from that receipt; the text does not give a new period for each later use or change.","evidenceIds":["e6"]}],"quantities":[{"text":"Less than one tonne of the substance per year for the particular use; exactly one tonne is outside this exemption. Distinguish from the total annual use test in Article 37(4)(c).","evidenceIds":["e4","e5"]}],"limitations":["Article 38(1) and Article 39(2) are both quoted; how they combine for a use that starts after the six months have ended is not stated in the archived text and is not decided here. Later changes to reported information fall under Article 38(3) (without delay). Article 38(5) is an exception, not a trigger.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234","evidenceIds":["e6"],"note":"Article 39(2) sets the six-month period for complying with Article 38."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e7","e8","e16","e18","e19","e20","e21"],"note":"Latest start among the parts: the word \"mixture\" in REACH Art. 2(7), 37(4) and 38(5), which Art. 57 of Regulation (EC) No 1272/2008 put in place of \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62 of Regulation (EC) No 1272/2008). Art. 37 to 39 are in Title V of REACH, which applies since 1 June 2008 (Art. 141(2)) with the earlier word. Annexes IV and V, to which Art. 2(7) refers, have their own amendment dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2abf39a1-6a24-4882-acee-d232f47e28b6

- inputSha256: `da60d747e5846da8807d4a0a9af01cac8e32b9b54bd15ab0bf0a78c9a17a7690`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6fe7ddde8f96b244b6412dec (context), eu-reach-regulation-1907-2006/p-c64b487f6aa3e2dfa6dba707 (cited), eu-reach-regulation-1907-2006/p-46c46a51c2c5640cdde3e617 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2abf39a1-6a24-4882-acee-d232f47e28b6","kind":"prohibition","title":"REACH Annex XVII entry 60: acrylamide for grouting","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c64b487f6aa3e2dfa6dba707","quote":"Acrylamide"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c64b487f6aa3e2dfa6dba707","quote":"Mag na 5 november 2012 niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 0,1 gewichtsprocent of meer voor voegwerk."}],"actor":{"text":"Suppliers and users of acrylamide substances or mixtures intended for grouting.","evidenceIds":["e1","e2"]},"action":{"text":"Do not place on the market or use for grouting above or at the stated concentration.","evidenceIds":["e2"]},"timing":[{"text":"After 5 November 2012.","evidenceIds":["e2"]}],"quantities":[{"text":"At least 0.1% by weight.","evidenceIds":["e2"]}],"limitations":["Entry 60. Do not equate every acrylic product with acrylamide; verify substance identity, intended use and reliable product composition.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-11-06","evidenceIds":["e2"],"note":"First day after 5 November 2012, the date in entry 60 after which the restriction applies."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2cec0c0d-d271-42ca-a184-bd03fd371d13

- inputSha256: `b9844c8384267607d288d1b0917f6d5d833f53e583c9d7a9e41b51c4b882b275`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-687c240e00982f442c81be8f (context), eu-reach-regulation-1907-2006/p-f4a2eef3daa1605daeeef493 (cited), eu-reach-regulation-1907-2006/p-190658e8f7d7a0c97aad37f7 (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2cec0c0d-d271-42ca-a184-bd03fd371d13","kind":"deadline","title":"REACH Article 39(1) — downstream-user Article 37 deadline","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4a2eef3daa1605daeeef493","quote":"Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user receiving a registration number via a supplier safety data sheet.","evidenceIds":["e1"]},"action":{"text":"Comply with Article 37 requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Receipt of registration number communicated in the supplier safety data sheet.","evidenceIds":["e1"]}],"timing":[{"text":"Within twelve months of receipt.","evidenceIds":["e1"]}],"limitations":["Read Article 37 for actual duties and exemptions; this does not establish a general grace period for occupational safety.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2"],"note":"Art. 39 is in Title V of REACH, which applies since 1 June 2008 (Art. 141(2)). Art. 39(1) carries the marker for the original text as corrected in 2007. The twelve months run separately for each registration number received. Art. 37, to which the rule refers, was amended later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-32c087e1-4fa2-43e8-912d-ad5c696170e1

- inputSha256: `434549c9155805da22ab6c74eb3510254f29deaddd81a95d00a01ed471a6752b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-fd04057003a78fa3aff8ee95 (cited), eu-reach-regulation-1907-2006/p-f1ae219f6e8f5d7819f9ff20 (cited), eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (cited), eu-reach-regulation-1907-2006/p-5893554e8767b045ca3c0937 (context), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1","kind":"prohibition","title":"REACH Annex XVII entry 51(3): articles may not be placed on the market with 0.1% or more of DEHP, DBP, BBP or DIBP, alone or together, in the plasticised material","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"Mogen niet in de handel worden gebracht na 7 juli 2020 in voorwerpen, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in het voorwerp."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"voorwerpen die uitsluitend voor industrieel of landbouwgebruik zijn bestemd, of uitsluitend voor gebruik in de openlucht, op voorwaarde dat geen weekgemaakt materiaal in contact met de menselijke slijmvliezen of in langdurig contact met de menselijke huid komt;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fd04057003a78fa3aff8ee95","quote":"Bis(2-ethylhexyl)ftalaat (DEHP)\nCAS-nr. 117-81-7\nEG-nr. 204-211-0\nDibutylftalaat (DBP)\nCAS-nr. 84-74-2\nEG-nr. 201-557-4\nBenzylbutylftalaat (bbp)\nCAS-nr. 85-68-7\nEG-nr. 201-622-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"Diisobutylftalaat (DIBP)\nCAS-nr. 84-69-5\nEG-nr. 201-553-2"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"b) luchtvaartuigen die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die luchtvaartuigen, voor zover die voorwerpen van essentieel belang zijn voor de veiligheid en luchtwaardigheid van de luchtvaartuigen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"c) motorvoertuigen binnen het toepassingsgebied van Richtlijn 2007/46/EG die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die voertuigen, voor zover die voertuigen zonder die voorwerpen niet kunnen functioneren zoals bedoeld;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"d) voorwerpen die vóór 7 juli 2020 in de handel zijn gebracht;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"e) meetinstrumenten voor gebruik in het laboratorium, of onderdelen daarvan;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"f) materialen en voorwerpen bestemd om met levensmiddelen in contact te komen binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 of Verordening (EU) nr. 10/2011 van de Commissie (*21);"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"g) medische hulpmiddelen binnen het toepassingsgebied van de Richtlijnen 90/385/EEG, 93/42/EEG of 98/79/EG, of onderdelen daarvan;"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"h) elektrische en elektronische apparatuur binnen het toepassingsgebied van Richtlijn 2011/65/EU;"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"i) de primaire verpakking van geneesmiddelen binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG of Richtlijn 2001/83/EG;"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"j) speelgoed en kinderverzorgingsartikelen zoals bedoeld in punt 1 of punt 2."},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"een van de volgende homogene materialen:\n— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;\n— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;\n— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;\n— kleefstoffen, afdichtingsmiddelen, verf en inkt;\nb)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;"}],"actor":{"text":"Anyone placing on the market articles that contain the entry 51 phthalates.","evidenceIds":["e1"]},"action":{"text":"May not place such articles on the market when the concentration of the listed phthalates, individually or in any combination, is 0.1% or more by weight of the plasticised material in the article, unless a point 4 exception applies.","evidenceIds":["e1"]},"conditions":[{"text":"The phthalates are bis(2-ethylhexyl) phthalate (DEHP, CAS 117-81-7), dibutyl phthalate (DBP, CAS 84-74-2), benzyl butyl phthalate (BBP, CAS 85-68-7) and diisobutyl phthalate (DIBP, CAS 84-69-5).","evidenceIds":["e3","e4"]},{"text":"Plasticised material means one of these homogeneous materials: PVC, PVDC, PVA and polyurethanes; any other polymer, including foams and rubber, except silicone rubber and natural latex coatings; surface coatings, non-slip coatings, finishes, decals and printed designs; adhesives, sealants, paints and inks.","evidenceIds":["e14"]}],"exceptions":[{"text":"(a) Articles exclusively for industrial or agricultural use, or exclusively for use in the open air, provided that no plasticised material comes into contact with human mucous membranes or into prolonged contact with human skin. Prolonged contact means continuous contact of more than 10 minutes, or intermittent contact over a period of 30 minutes, per day.","evidenceIds":["e2","e14"]},{"text":"(b) Aircraft placed on the market before 7 January 2024, and articles, whenever placed on the market, exclusively for the maintenance or repair of those aircraft where essential for safety and airworthiness.","evidenceIds":["e5"]},{"text":"(c) Motor vehicles within Directive 2007/46/EC placed on the market before 7 January 2024, and articles, whenever placed on the market, exclusively for the maintenance or repair of those vehicles where they cannot function as intended without them.","evidenceIds":["e6"]},{"text":"(d) Articles placed on the market before 7 July 2020.","evidenceIds":["e7"]},{"text":"(e) Measuring devices for laboratory use, or parts of them.","evidenceIds":["e8"]},{"text":"(f) Food contact materials and articles within Regulation (EC) No 1935/2004 or Commission Regulation (EU) No 10/2011.","evidenceIds":["e9"]},{"text":"(g) Medical devices within Directives 90/385/EEC, 93/42/EEC or 98/79/EC, or parts of them.","evidenceIds":["e10"]},{"text":"(h) Electrical and electronic equipment within Directive 2011/65/EU.","evidenceIds":["e11"]},{"text":"(i) Immediate packaging of medicinal products within Regulation (EC) No 726/2004, Directive 2001/82/EC or Directive 2001/83/EC.","evidenceIds":["e12"]},{"text":"(j) Toys and childcare articles covered by point 1 or 2, which have their own rules.","evidenceIds":["e13"]}],"timing":[{"text":"The ban applies after 7 July 2020.","evidenceIds":["e1"]}],"quantities":[{"text":"0.1% or more by weight of the plasticised material in the article, for each phthalate alone or for any combination.","evidenceIds":["e1"]}],"limitations":["Entry 51 points 3 to 5. Construction work by professionals is not in itself 'exclusively industrial use'; the entry does not define that term. Definition records: lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105 (plasticised material) and lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110 (prolonged skin contact). Points 1 and 2 on toys and childcare articles are not stated here. The directives and regulations named in the exceptions were not read; some may have been replaced.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-08","evidenceIds":["e1","e7"],"note":"First day after 7 July 2020, the date in entry 51, point 3, after which articles may not be placed on the market. The date of 7 January 2024 in points 4(b) and (c) marks which aircraft and vehicles are exempt; it is not a start date of the ban."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-442912f8-44e1-429a-9dc0-af77221fec81

- inputSha256: `ef59771be18cec45fec23a8d9181d3cd6837b6081a3d42085b4bbcf5370f452a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-cb2becad2c0a1f877a0eb532 (context), eu-reach-regulation-1907-2006/p-d551cd1f36c9232f749b1a78 (cited), eu-reach-regulation-1907-2006/p-db1344ddf3a428cd05580779 (context), eu-reach-regulation-1907-2006/p-78d4d2b4df4ebddfb46e03bc (context), eu-reach-regulation-1907-2006/p-7d95b8eb8cf9320e142e1339 (cited), eu-reach-regulation-1907-2006/p-757e5bb6dc1bc47834d23ac2 (context), eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context), eu-reach-regulation-1907-2006/p-4f617aa86353f6ff4884692a (cited), eu-reach-regulation-1907-2006/p-4a30529ddeccbbec885d2272 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-442912f8-44e1-429a-9dc0-af77221fec81","kind":"obligation","title":"REACH Article 33(2): article suppliers answer a consumer request on listed substances above 0.1% free of charge within 45 days","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d551cd1f36c9232f749b1a78","quote":"Op verzoek van een consument verstrekt elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, de consument voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d551cd1f36c9232f749b1a78","quote":"De desbetreffende informatie wordt gratis verstrekt binnen 45 dagen na ontvangst van het verzoek."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7d95b8eb8cf9320e142e1339","quote":"De procedure van de leden 2 tot en met 10 van dit artikel wordt toegepast voor de vaststelling van stoffen die aan de criteria van artikel 57 voldoen en voor de opstelling van een lijst van stoffen die in aanmerking komen om uiteindelijk in bijlage XIV te worden opgenomen."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4f617aa86353f6ff4884692a","quote":"„voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door de chemische samenstelling;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Supplier of an article: a producer or importer of an article, a distributor or another actor in the supply chain placing an article on the market.","evidenceIds":["e1","e5"]},"action":{"text":"Must, on request of a consumer, provide the consumer with sufficient information, available to the supplier, to allow safe use of the article, including at least the name of the substance, free of charge.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The article contains a substance that meets the criteria of Article 57 and is identified in accordance with Article 59(1), the procedure for identifying such substances and establishing the candidate list for Annex XIV.","evidenceIds":["e1","e3"]},{"text":"Article means an object which during production is given a special shape, surface or design which determines its function to a greater degree than its chemical composition.","evidenceIds":["e4"]},{"text":"A consumer requests the information. Consumers are not recipients of an article under Article 3(35); the duty towards industrial or professional users and distributors is in Article 33(1).","evidenceIds":["e1","e6"]}],"timing":[{"text":"Within 45 days of receipt of the request.","evidenceIds":["e2"]}],"quantities":[{"text":"Concentration above 0.1% weight by weight (w/w); exactly 0.1% does not meet this threshold.","evidenceIds":["e1"]}],"limitations":["Denominator not settled here: the archived text does not say whether, for a complex product assembled from several articles, the 0.1% is measured per constituent article or on the whole product. An independent reviewer reports that the Court of Justice (C-106/14, 10 September 2015) decided for each constituent article that keeps its status as an article. That judgment is not in the archive, so this record does not state it as a verified rule; until it is archived and checked, a result based on total product weight should not be treated as proof that the duty does not apply.","The archived Dutch wording links Article 59(1) to the measured concentration; Article 59(1) itself is about identifying the substances and the list, and the record reads it that way. The authoritative language versions and the current Candidate List were not checked. Article 33(1) imposes a separate supply-chain duty.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e7","e8"],"note":"Latest start among the parts this record uses. Art. 33 (title IV) carries no later amendment marker and entered into force on 1 June 2007 (Art. 141(1)), but the duty depends on substances identified under Arts. 57 and 59, and title VII applies from 1 June 2008 (Art. 141(2)). For a given substance the duty starts only once it is identified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-47134f61-ecf3-4f82-97c0-7e12309605a3

- inputSha256: `a42e53e49f1f49ce4cb6df261db28011fc0c5bd47139c324eced13a280fc863b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6de48dc9d3b098cf20105cfc (cited), eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (cited), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (context), eu-reach-regulation-1907-2006/p-035474a0febb7af305d3ab48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47134f61-ecf3-4f82-97c0-7e12309605a3","kind":"obligation","title":"REACH Annex XVII entry 63(18): suppliers must give enforcement authorities, on request, evidence that PVC claimed as recovered is recovered","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten dienen bij de nationale handhavingsautoriteiten op verzoek bewijsstukken in ter staving van de claims dat het pvc in die voorwerpen van terugwinning afkomstig is."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Claims dat het pvc in ingevoerde voorwerpen afkomstig is van terugwinning, moeten vergezeld gaan van een door een onafhankelijke derde afgegeven certificaat dat de traceerbaarheid en het gehalte aan gerecycleerd materiaal op gelijkwaardige wijze aantoont."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Certificaten die de traceerbaarheid en het gehalte aan gerecycleerd materiaal aantonen, zoals die welke zijn ontwikkeld overeenkomstig EN 15343:2007 of gelijkwaardige erkende normen, kunnen worden gebruikt om dergelijke claims voor in de Unie geproduceerde pvc-voorwerpen te staven."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Punt 15 is van toepassing met ingang van 29 november 2024."}],"actor":{"text":"Suppliers of PVC articles containing recovered rigid PVC.","evidenceIds":["e1"]},"action":{"text":"Must submit to the national enforcement authorities, on their request, documentary evidence substantiating the claim that the PVC in the articles is recovered.","evidenceIds":["e1"]},"conditions":[{"text":"PVC articles produced in the Union: certificates proving traceability and recycled content, such as those developed under EN 15343:2007 or equivalent recognised standards, may be used to substantiate the claim. This is an option, not the only permitted evidence.","evidenceIds":["e3"]},{"text":"Imported articles: the claim must be accompanied by a certificate issued by an independent third party that gives equivalent proof of traceability and recycled content.","evidenceIds":["e2"]}],"timing":[{"text":"On request of the national enforcement authorities.","evidenceIds":["e1"]}],"limitations":["Entry 63 point 18, evidence paragraph. The duty rests on the supplier; it is not a general certification duty for contractors who buy or install the articles. EN 15343:2007 is not archived and was not read. The Belgian enforcement authority was not identified. The text sets no period for answering a request.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-11-29","evidenceIds":["e4"],"note":"Point 16 of entry 63: point 15, the lead limit for PVC, applies from 29 November 2024. The evidence duty stands in point 18, which derogates from that limit, and has no start date of its own. It may have bound suppliers earlier: the act that inserted it, Regulation (EU) 2023/923, was published on 8 May 2023 and its start clause is not archived."},"applicationUntil":{"status":"UNKNOWN","note":"The evidence duty has no end date of its own, but the derogation of point 18 in which it stands ends on 28 May 2033. Whether the duty ends then is not stated."},"verifiedOn":"2026-12-24"}}
```

## lk-48e61984-8539-44f2-91e3-7ae86901cda1

- inputSha256: `9c32fde931f04701c340a2e71008354091147c157ce2b14df913303ef6e3c5e3`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-8b1124ad98d59d291e7a6e33 (cited), eu-reach-regulation-1907-2006/p-a39340826c54d108933b61c5 (cited), eu-reach-regulation-1907-2006/p-e0c5f9bc216588c34d9805d1 (cited), eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (context), eu-reach-regulation-1907-2006/p-17708bf335fdf3487c05527b (context), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-024cd4adbf17ecf81be171a4 (cited), eu-reach-regulation-1907-2006/p-3f4ed0d3b57648421ff58c8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48e61984-8539-44f2-91e3-7ae86901cda1","kind":"threshold","title":"REACH Annex XVII entry 23(1): mixtures and articles made from the listed plastics may not be placed on the market with 0.01% cadmium or more","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a39340826c54d108933b61c5","quote":"Het is verboden uit de bovengenoemde kunststoffen vervaardigde mengsels en voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer van de kunststof."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a39340826c54d108933b61c5","quote":"De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8b1124ad98d59d291e7a6e33","quote":"1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a39340826c54d108933b61c5","quote":"— polyvinylchloride en copolymeren daarvan (pvc) [3904 10] [3904 21]\n— polyurethaan (PUR) [3909 50]\n— polyethyleen met lage dichtheid (LDPE), met uitzondering van polyethyleen met lage dichtheid dat wordt gebruikt voor de vervaardiging van gekleurde basispolymeren [3901 10]\n— celluloseacetaat (CA) [3912 11]\n— celluloseacetaatbutyraat (CAB) [3912 11]\n— epoxyharsen [3907 30]\n— melamineformaldehydeharsen (MF) [3909 20]\n— ureumformaldehydeharsen (UF) [3909 10]\n— onverzadigde polyesters (UP) [3907 91]\n— polyethyleentereftalaat (pet) [3907 60]\n— polybutyleentereftalaat (PBT)\n— kristallijn/standaard polystyreen [3903 11]\n— acrylonitril-methylmethacrylaat (AMMA)\n— vernet polyethyleen (VPE)\n— slag-/schokvast polystyreen\n— polypropyleen (PP) [3902 10]"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"3. De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"4. De tweede alinea van punt 1 is echter niet van toepassing op:\n— uit pvc-afval vervaardigde mengsels (hierna „nuttig toegepast pvc” te noemen),\n— mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a39340826c54d108933b61c5","quote":"De eerste en tweede alinea zijn van toepassing onverminderd Richtlijn 94/62/EG (*13) en op grond daarvan vastgestelde besluiten."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-024cd4adbf17ecf81be171a4","quote":"VERORDENING (EU) Nr. 494/2011 VAN DE COMMISSIE van 20 mei 2011\nL 134\n2\n21.5.2011"}],"actor":{"text":"Anyone placing on the market mixtures or articles made from the plastics listed in point 1.","evidenceIds":["e1","e4"]},"action":{"text":"May not place mixtures or articles made from the listed plastics on the market when their cadmium concentration is 0.01% or more by weight of the plastic.","evidenceIds":["e1"]},"conditions":[{"text":"The mixture or article is made from one of the plastics listed in point 1: PVC and its copolymers, polyurethane, low-density polyethylene (LDPE), cellulose acetate, cellulose acetate butyrate, epoxy resins, melamine-formaldehyde resins, urea-formaldehyde resins, unsaturated polyesters, PET, PBT, crystal/standard polystyrene, acrylonitrile methyl methacrylate, cross-linked polyethylene (VPE), high-impact polystyrene or polypropylene. LDPE used to produce coloured masterbatch is not in the list. Other plastics are outside point 1.","evidenceIds":["e3","e4"]},{"text":"The concentration is expressed as cadmium metal and measured against the weight of the plastic.","evidenceIds":["e1"]},{"text":"The rule applies without prejudice to Directive 94/62/EC and the decisions based on it.","evidenceIds":["e7"]}],"exceptions":[{"text":"The marketing ban of the second paragraph does not apply to articles placed on the market before 10 December 2011. The text does not extend this exception to the ban on use in the first paragraph.","evidenceIds":["e2","e3"]},{"text":"Point 3: points 1 and 2 do not apply to articles coloured with mixtures containing cadmium for safety reasons.","evidenceIds":["e5"]},{"text":"Point 4: the marketing ban of the second paragraph does not apply to mixtures produced from PVC waste (recovered PVC), nor to mixtures and articles containing recovered PVC with at most 0.1% cadmium by weight of the plastic in the listed rigid PVC applications.","evidenceIds":["e6"]}],"quantities":[{"text":"0.01% or more by weight of the plastic, expressed as cadmium metal: marketing prohibited.","evidenceIds":["e1"]}],"limitations":["Entry 23 point 1, second paragraph (placing on the market). The first paragraph separately says that cadmium may not be used in mixtures and articles made from the same plastics and states no concentration there; this record does not state that rule on use. Point 4 is set out in record lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2. Not a restriction on all polymers. The tariff codes in the list were not checked against the current customs tariff.","Directive 94/62/EC and the measures based on it were not read. Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-12-10","evidenceIds":["e2","e8"],"note":"The marketing ban of entry 23 point 1 does not apply to articles placed on the market before 10 December 2011, so it is read as applying from that day. The quoted wording comes from Regulation (EU) No 494/2011, published on 21 May 2011, whose start clause is not archived. An earlier cadmium restriction applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d

- inputSha256: `4687bdaf2805dbbbf150f944f0c3add4a73531232688c83200a59c62b64c4b17`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a39340826c54d108933b61c5 (context), eu-reach-regulation-1907-2006/p-e0c5f9bc216588c34d9805d1 (cited), eu-reach-regulation-1907-2006/p-17708bf335fdf3487c05527b (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-95370cce49b26c6ff0ebc545 (context), eu-reach-regulation-1907-2006/p-85390c20401b48f538e5796e (cited), eu-reach-regulation-1907-2006/p-aad40eaafe01048250535fef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d","kind":"threshold","title":"REACH Annex XVII entry 23(2): cadmium limits for paints of codes 3208 and 3209 and for painted articles placed on the market","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"Mogen in verf met de codes [3208 ] [3209 ] niet worden gebruikt of in de handel worden gebracht in een concentratie (uitgedrukt in Cd metaal) van 0,01 gewichtsprocent of meer."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"Voor verf met de codes [3208 ] [3209 ] met een zinkgehalte van meer dan 10 gewichtsprocent van de verf mag de cadmiumconcentratie (uitgedrukt in Cd metaal) geen 0,1 gewichtsprocent of meer bedragen."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"Het is verboden geverfde voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt in Cd metaal) van 0,1 gewichtsprocent of meer van de verf op het geverfde voorwerp."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-85390c20401b48f538e5796e","quote":"VERORDENING (EU) 2016/217 VAN DE COMMISSIE van 16 februari 2016\nL 40\n5\n17.2.2016"}],"actor":{"text":"Anyone using or placing on the market paints of codes 3208 and 3209, and anyone placing painted articles on the market.","evidenceIds":["e1","e3"]},"action":{"text":"May not use cadmium in paints of codes 3208 and 3209, or place such paints on the market, at or above the limit for the paint; may not place painted articles on the market at or above the limit for the paint on the article.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Paint limb: the paint falls under code 3208 or 3209. Which limit applies depends on the zinc content of the paint.","evidenceIds":["e1","e2"]},{"text":"Painted-article limb: covers placing painted articles on the market. This paragraph does not mention use, and it states no separate limit by zinc content.","evidenceIds":["e3"]}],"exceptions":[{"text":"Point 3: points 1 and 2 do not apply to articles coloured with mixtures containing cadmium for safety reasons. The exception is worded for articles.","evidenceIds":["e4"]}],"quantities":[{"text":"Paint of codes 3208 and 3209 with a zinc content of 10% or less by weight of the paint: a cadmium concentration of 0.01% or more by weight, expressed as cadmium metal, is prohibited.","evidenceIds":["e1","e2"]},{"text":"Paint of codes 3208 and 3209 with a zinc content of more than 10% by weight of the paint: the cadmium concentration, expressed as cadmium metal, may not be 0.1% or more by weight.","evidenceIds":["e2"]},{"text":"Painted articles placed on the market: a cadmium concentration, expressed as cadmium metal, of 0.1% or more by weight of the paint on the painted article is prohibited.","evidenceIds":["e3"]}],"limitations":["Entry 23 points 2 and 3. The three limits are kept in one record because they are the tiers of one point of the entry; no other record on entry 23 paints was found. The content of codes 3208 and 3209 was not checked against the current customs tariff. The text does not define 'for safety reasons'.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e5","e6"],"note":"The present wording of entry 23 point 2, on paints and painted articles, comes from Regulation (EU) 2016/217, published on 17 February 2016. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. The exception of point 3 is older. An earlier wording of point 2 applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-54064f41-fc07-42bf-846c-e504093c493b

- inputSha256: `f595a4c8d2495fd4f3191e5f3c1d9885faf88337b302efdcdb066db09d02a05d`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a0f963365c88c55c17502809 (context), eu-reach-regulation-1907-2006/p-c835b1fff3ba2f0aa2765241 (cited), eu-reach-regulation-1907-2006/p-7cf62e260b673fc8fcd2b1e5 (context), eu-reach-regulation-1907-2006/p-33c34046870c8c46d54021a6 (context), eu-reach-regulation-1907-2006/p-aef2bd0f275847af20e4ac0a (cited), eu-reach-regulation-1907-2006/p-420b4f367535e713705a79a9 (cited), eu-reach-regulation-1907-2006/p-c91441e0c578e5526eb9b56f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54064f41-fc07-42bf-846c-e504093c493b","kind":"prohibition","title":"REACH Annex XVII entry 77 point 1: articles releasing formaldehyde above the emission limits may not be placed on the market after 6 August 2026","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"Mogen na 6 augustus 2026 niet in de handel worden gebracht in voorwerpen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde die uit die voorwerpen vrijkomt hoger is dan:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"0,062 mg/m3 voor meubels en voorwerpen op houtbasis;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"0,080 mg/m3 voor andere voorwerpen dan meubels en voorwerpen op houtbasis."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"De eerste alinea is niet van toepassing op:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"voorwerpen in bouwwerken die uitsluitend buiten de bouwschil en de dampwerende laag worden gebruikt en waaruit geen formaldehyde in de binnenlucht vrijkomt;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"voorwerpen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij het daaruit vrijkomende formaldehyde onder voorzienbare gebruiksomstandigheden leidt tot blootstelling van het grote publiek;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"77. Formaldehyde\nCAS-nr. 50-00-0\nEG-nr. 200-001-8\nen formaldehydeafgevende stoffen"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"a) voorwerpen waarin formaldehyde of formaldehydeafgevende stoffen van nature aanwezig zijn in de materialen waarvan die voorwerpen zijn gemaakt;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"b) voorwerpen die uitsluitend bestemd zijn voor gebruik buitenhuis onder voorzienbare omstandigheden;"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"e) voorwerpen waarvoor de beperking van vermelding 72 geldt;"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"f) voorwerpen die biociden zijn, die onder het toepassingsgebied van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23) vallen;"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"g) hulpmiddelen die onder het toepassingsgebied van Verordening (EU) 2017/745 vallen;"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"h) persoonlijke beschermingsmiddelen die onder het toepassingsgebied van Verordening (EU) 2016/425 vallen;"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"i) voorwerpen die bestemd zijn om direct of indirect met levensmiddelen in contact te komen, en onder het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen;"},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c835b1fff3ba2f0aa2765241","quote":"j) tweedehandsartikelen."},{"id":"e16","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-aef2bd0f275847af20e4ac0a","quote":"De formaldehyde die vrijkomt uit de in punt 1, eerste alinea, van vermelding 77 bedoelde voorwerpen, wordt gemeten in de lucht van een testruimte onder de volgende cumulatieve referentieomstandigheden:"},{"id":"e17","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-420b4f367535e713705a79a9","quote":"Indien gegevens van een testmethode onder de hierboven uiteengezette referentieomstandigheden ontbreken of ongeschikt zijn voor het meten van het formaldehyde die uit een bepaald voorwerp vrijkomt, mogen er gegevens worden gebruikt die zijn verkregen met een testmethode onder niet-referentieomstandigheden, mits er een wetenschappelijk verantwoorde correlatie bestaat tussen de resultaten van de gebruikte testmethode en de referentieomstandigheden."}],"actor":{"text":"Anyone placing covered articles on the market.","evidenceIds":["e1"]},"action":{"text":"Must not place articles on the market if the concentration of formaldehyde released from them, under the test conditions of Appendix 14, exceeds the limit for that type of article.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The restriction covers formaldehyde and formaldehyde-releasing substances in articles.","evidenceIds":["e7","e1"]},{"text":"The released formaldehyde is measured in the air of a test chamber under the cumulative reference conditions of Appendix 14 point 1. If data under those conditions are missing or unsuitable for the article, data from other test conditions may be used only if there is a scientifically justified correlation with the reference conditions.","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"Articles in which formaldehyde or formaldehyde-releasing substances are naturally present in the materials from which the articles are made (point 1(a)).","evidenceIds":["e4","e8"]},{"text":"Articles intended only for outdoor use under foreseeable conditions (point 1(b)).","evidenceIds":["e4","e9"]},{"text":"Articles in construction works used only outside the building envelope and the vapour barrier that release no formaldehyde into indoor air (point 1(c)).","evidenceIds":["e4","e5"]},{"text":"Articles intended only for industrial or professional use, unless the formaldehyde they release leads to exposure of the general public under foreseeable conditions of use (point 1(d)).","evidenceIds":["e4","e6"]},{"text":"Articles to which the restriction in entry 72 applies (point 1(e)).","evidenceIds":["e4","e10"]},{"text":"Articles that are biocides within the scope of Regulation (EU) No 528/2012 (point 1(f)).","evidenceIds":["e4","e11"]},{"text":"Devices within the scope of Regulation (EU) 2017/745 (point 1(g)).","evidenceIds":["e4","e12"]},{"text":"Personal protective equipment within the scope of Regulation (EU) 2016/425 (point 1(h)).","evidenceIds":["e4","e13"]},{"text":"Articles intended to come into direct or indirect contact with food within the scope of Regulation (EC) No 1935/2004 (point 1(i)).","evidenceIds":["e4","e14"]},{"text":"Second-hand articles (point 1(j)).","evidenceIds":["e4","e15"]}],"timing":[{"text":"After 6 August 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 0.062 mg/m3 for furniture and wood-based articles.","evidenceIds":["e2"]},{"text":"More than 0.080 mg/m3 for articles other than furniture and wood-based articles.","evidenceIds":["e3"]}],"limitations":["Entry 77 point 1 only. The separate restriction on formaldehyde in the interior of road vehicles (point 2, after 6 August 2027) is not covered. Not a general occupational exposure limit or a site indoor-air standard. Verify article scope and test evidence.","Point 1(a) is stated as the archived Dutch text words it (\"van nature aanwezig zijn\"). A reviewer notes that the English version refers to formaldehyde that is exclusively naturally present; no English version is archived, so whether the exception covers articles with both natural and added formaldehyde is UNKNOWN and must not be assumed.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-07","evidenceIds":["e1"],"note":"First day after 6 August 2026: entry 77 point 1 bans the articles \"after 6 August 2026\"."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-596c8184-ccab-4527-9e90-d5cf23b79eb5

- inputSha256: `8b5ce1c6ad7d3436b00a7797b9dfe7ec28a36482292f3350ec4befa4051d7452`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ed4bf9216d9c5365b9f37521 (context), eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (cited), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-596c8184-ccab-4527-9e90-d5cf23b79eb5","kind":"obligation","title":"REACH Annex II 0.2.5: date, revision marking and change notice on the safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling or revising a safety data sheet.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must state on the first page the date on which the safety data sheet was compiled. For a revised safety data sheet, must state on the first page the date of compilation marked as \"Revision: (date)\" and one or more indications of which version is replaced, such as a version number, a revision number or the date of supersession. When a revised version is provided to recipients, must bring the changes to their attention in section 16.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Revision date, revision marking and indication of the replaced version: only for revised safety data sheets.","evidenceIds":["e3"]},{"text":"Notice of the changes: when the sheet has been revised and the new, revised version is provided to recipients.","evidenceIds":["e2"]}],"exceptions":[{"text":"The changes need not be brought to attention in section 16 if they are indicated elsewhere.","evidenceIds":["e2"]}],"limitations":["The version metadata alone does not establish that the SDS is legally current. Article 31(9) governs update triggers and distribution.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e4","e5"],"note":"The quoted text of REACH Annex II, point 0.2.5, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35

- inputSha256: `51b9cbc616865a5b35f90485d6e41315aa852386bc0902b948563d8867ce51ea`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-249dd8ba05132840531114dc (context), eu-reach-regulation-1907-2006/p-7ef7e4bc8a2a7ad4d2eb612c (cited), eu-reach-regulation-1907-2006/p-f4cac420ae39a5a34e8d4111 (cited), eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35","kind":"prohibition","title":"REACH Annex XVII entry 19(3)-(4): arsenic compounds may not be used to preserve wood, except type C CCA treatment under strict conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7ef7e4bc8a2a7ad4d2eb612c","quote":"Mogen niet worden gebruikt voor de verduurzaming van hout. Evenmin mag aldus behandeld hout in de handel worden gebracht."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7ef7e4bc8a2a7ad4d2eb612c","quote":"stoffen en mengsels voor de verduurzaming van hout mogen alleen worden gebruikt in industriële installaties die van vacuüm- of druktechnologie gebruikmaken om hout te impregneren, als het oplossingen van anorganische verbindingen van koper, chroom en arseen (CCA) van type C zijn en als zij toegelaten zijn overeenkomstig artikel 5, lid 1, van Richtlijn 98/8/EG. Aldus behandeld hout mag niet in de handel worden gebracht voordat het verduurzamingsmiddel volledig is gefixeerd;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7ef7e4bc8a2a7ad4d2eb612c","quote":"b) hout dat overeenkomstig punt a) met CCA-oplossingen is behandeld, mag voor professionele en industriële toepassingen in de handel worden gebracht, indien de structurele integriteit van het hout vereist is voor de veiligheid van mensen of vee en het onwaarschijnlijk is dat mensen er gedurende de levensduur van dit hout mee in aanraking komen:\n— voor de utiliteitsbouw;\n— voor bruggen;\n— als constructiehout in zoetwatergebieden en in brak water, bv. voor aanlegsteigers en bruggen;\n— voor geluidsbarrières;\n— voor lawineweringen;\n— voor veiligheidshekken en vangrails langs snelwegen;\n— als afrasteringspalen van rond naaldhout zonder bast, voor de veeteelt;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"— voor steunmuren;\n— voor telefoon- en elektriciteitspalen;\n— als ondergrondse dwarsliggers;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"c) de leveranciers zorgen er vóór het in de handel brengen voor dat al het in de handel gebrachte behandelde hout, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels, wordt gekenmerkt met de tekst „Uitsluitend voor professionele en industriële toepassingen. Bevat arseen.” Bovendien moet het in de handel gebrachte hout zijn voorzien van een label met de tekst „Draag handschoenen bij het omgaan met dit hout. Draag een stofmasker en oogbescherming bij het zagen of anderszins bewerken van dit hout. Afval van dit hout moet door een daartoe gemachtigde onderneming als gevaarlijk afval worden behandeld.”;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"d) het in punt a) bedoelde behandelde hout mag niet worden gebruikt:\n— voor de woningbouw, ongeacht het doel;\n— voor toepassingen waarbij gevaar van herhaald huidcontact bestaat;\n— in zee;\n— voor landbouwdoeleinden, met uitzondering van gebruik als afrasteringspalen voor de veeteelt of voor utiliteitsgebouwen zoals bedoeld in punt b);\n— voor toepassingen waarbij het behandelde hout in contact kan komen met tussenproducten of eindproducten die bestemd zijn voor menselijke of dierlijke consumptie."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"5. Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:\n— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;\n— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:\n— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;\n— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009\nL 164\n7\n26.6.2009"}],"actor":{"text":"Anyone using arsenic compounds to preserve wood, and anyone placing wood treated in that way on the market.","evidenceIds":["e1"]},"action":{"text":"May not use arsenic compounds to preserve wood and may not place wood treated in that way on the market, unless a derogation in points 4 to 7 applies.","evidenceIds":["e1"]},"exceptions":[{"text":"Point 4(a), treatment: substances and mixtures may be used only in industrial installations that impregnate wood by vacuum or pressure, only if they are solutions of inorganic copper, chromium and arsenic compounds (CCA) of type C, and only if authorised under Article 5(1) of Directive 98/8/EC. The treated wood may not be placed on the market before the preservative is completely fixed.","evidenceIds":["e2"]},{"text":"Point 4(b), marketing: wood treated under point 4(a) may be placed on the market for professional and industrial use only if the structural integrity of the wood is required for the safety of people or livestock AND contact with people during its service life is unlikely.","evidenceIds":["e3"]},{"text":"Point 4(b) lists the applications: non-residential buildings (utiliteitsbouw); bridges; structural timber in fresh water areas and brackish water such as jetties and bridges; noise barriers; avalanche control; highway safety fencing and barriers; debarked round conifer livestock fence posts; retaining walls; electric power and telephone poles; underground railway sleepers.","evidenceIds":["e3","e4"]},{"text":"Point 4(c): before placing on the market, suppliers must ensure that all the treated wood carries the text on professional and industrial use only and arsenic content; wood placed on the market must also carry a label on gloves, dust mask, eye protection and disposal as hazardous waste by an authorised undertaking.","evidenceIds":["e5"]},{"text":"Point 4(d): the wood treated under point 4(a) may not be used in housing whatever the purpose, where there is a risk of repeated skin contact, in the sea, for agricultural purposes other than livestock fence posts or the buildings of point 4(b), or where it may come into contact with intermediate or finished products for human or animal consumption.","evidenceIds":["e6"]},{"text":"Point 5: wood treated with arsenic compounds that was in use in the Community before 30 September 2007, or was placed on the market under point 4, may stay in place and continue to be used until the end of its service life.","evidenceIds":["e7"]},{"text":"Point 6: type C CCA-treated wood that was in use in the Community before 30 September 2007, or was placed on the market under point 4, may be used, reused or placed on the market only under the conditions of point 4(b), (c) and (d).","evidenceIds":["e8"]},{"text":"Point 7: for wood treated with other types of CCA solution that was in use in the Community before 30 September 2007, Member States may allow use, reuse or marketing under the conditions of point 4(b), (c) and (d). Without such permission point 7 gives no derogation.","evidenceIds":["e9"]}],"timing":[{"text":"30 September 2007 is the reference date for wood already in use under points 5, 6 and 7.","evidenceIds":["e7","e8","e9"]}],"limitations":["Entry 19 points 3 to 7. The archive holds neither Directive 98/8/EC nor Regulation (EU) No 528/2012 on biocidal products, so the current authorisation regime and whether any type C CCA product is authorised are unknown. Whether Belgium gave a permission under point 7 is unknown. The housing ban of point 4(d) is set out in record lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168. Points 1 and 2 (fouling and industrial water) are not covered.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e10","e11"],"note":"The quoted text of entry 19 points 3 to 7 comes from Regulation (EC) No 552/2009, published on 26 June 2009. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. 30 September 2007, named in points 5 to 7, is a reference date for wood already in use and not the start of this wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc

- inputSha256: `56a799967b4d21bd24e93f53e3c7e5ed4eb2357336d55d2e00a764769145412b`
- dependencyDigests: `{"lk-e3d1db20-1294-4f85-87fb-b8797cb21f32": "31092f2794e0172b8da00eb2f285c6770aacf7b349ecc708d1714df6d1ebbd57", "lk-f7738340-e560-4d7a-9232-113c839d0115": "1fd534623d64fc2a4590f3fa924f0425711cafbbb3f3e26459b28aa885de1a5d"}`
- passages: eu-reach-regulation-1907-2006/p-b24307b2de743611584f52ee (context), eu-reach-regulation-1907-2006/p-5c7a6b0b5a2585121cf54f8d (cited), eu-reach-regulation-1907-2006/p-47766ef72cf4b5a7667e94d4 (context), eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (context), eu-reach-regulation-1907-2006/p-ca5978705e2a22911784e130 (cited), eu-reach-regulation-1907-2006/p-5cdce40254c4a95eda91574f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc","kind":"obligation","title":"REACH Annex XVII entry 74: diisocyanate training records and renewal","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5c7a6b0b5a2585121cf54f8d","quote":"Het succesvol voltooien van de in de punten 4 en 5 bedoelde opleiding moet door de werkgever of de zelfstandige worden gedocumenteerd."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5c7a6b0b5a2585121cf54f8d","quote":"De opleiding wordt ten minste om de vijf jaar vernieuwd."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid."}],"actor":{"text":"Employer or self-employed person subject to entry 74 training requirements.","evidenceIds":["e1"]},"action":{"text":"Document successful completion of the training in points 4 and 5.","evidenceIds":["e1"]},"conditions":[{"text":"Industrial or professional use covered by entry 74 point 1, for which the concentration exception does not apply (0.1% by weight or more, individually or in combination).","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Renew training at least every five years.","evidenceIds":["e2"]}],"limitations":["Entry 74 point 8. This retains completion documentation and the renewal interval as linked training-record requirements; a further atomic split would require a separately verified need. A verified combined concentration below 0.1% by weight does not trigger point 1 training; unknown composition is not an exception. Supports evidence and reminders without automatic job blocking.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-e3d1db20-1294-4f85-87fb-b8797cb21f32","evidenceIds":["e3","e4","e5"],"note":"Point 1 supplies the professional-use training trigger."},{"type":"DEPENDS_ON","target":"lk-f7738340-e560-4d7a-9232-113c839d0115","evidenceIds":["e1"],"note":"Point 8 documents completion of the application-specific training referred to in points 4 and 5."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-08-25","evidenceIds":["e3"],"note":"First day after 24 August 2023, when the training condition of entry 74 point 1 starts. Point 8, on documentation and renewal, has no start date of its own and is dated with the training duty it serves."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6

- inputSha256: `fb50f9baf37fbd0951b26533b0b7495c921d69914eb9d0ee533669a442cd42e2`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-17708bf335fdf3487c05527b (context), eu-reach-regulation-1907-2006/p-7b8d314d041f986dbffa4555 (cited), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-024cd4adbf17ecf81be171a4 (cited), eu-reach-regulation-1907-2006/p-3f4ed0d3b57648421ff58c8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6","kind":"prohibition","title":"REACH Annex XVII entry 23(8): brazing fillers may not contain, or be placed on the market with, 0.01% cadmium or more","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7b8d314d041f986dbffa4555","quote":"Mag niet worden gebruikt in hardsoldeer in concentraties van 0,01 gewichtsprocent of meer."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7b8d314d041f986dbffa4555","quote":"Het is verboden hardsoldeer met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer in de handel te brengen."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7b8d314d041f986dbffa4555","quote":"Voor de toepassing van dit punt wordt onder hardsolderen een verbindingstechniek verstaan waarbij legeringen worden gebruikt en die bij temperaturen van meer dan 450 °C wordt uitgevoerd."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7b8d314d041f986dbffa4555","quote":"Punt 8 is echter niet van toepassing op hardsoldeer dat voor defensie- en lucht- en ruimtevaarttoepassingen wordt gebruikt, of op hardsoldeer dat om veiligheidsredenen wordt gebruikt."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-024cd4adbf17ecf81be171a4","quote":"VERORDENING (EU) Nr. 494/2011 VAN DE COMMISSIE van 20 mei 2011\nL 134\n2\n21.5.2011"}],"actor":{"text":"Anyone using cadmium in brazing fillers, and anyone placing brazing fillers on the market.","evidenceIds":["e1","e2"]},"action":{"text":"May not use cadmium in brazing fillers at 0.01% or more by weight, and may not place brazing fillers with a cadmium concentration of 0.01% or more by weight on the market.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For this point brazing is a joining technique that uses alloys and is carried out at temperatures above 450 °C.","evidenceIds":["e3"]}],"exceptions":[{"text":"Point 9: point 8 does not apply to brazing fillers used in defence and aerospace applications, nor to brazing fillers used for safety reasons.","evidenceIds":["e4"]}],"quantities":[{"text":"Use of cadmium in brazing fillers: concentrations of 0.01% or more by weight are prohibited.","evidenceIds":["e1"]},{"text":"Placing brazing fillers on the market: a cadmium concentration of 0.01% or more by weight, expressed as cadmium metal, is prohibited.","evidenceIds":["e2"]}],"limitations":["Entry 23 points 8 and 9. The first sentence concerns cadmium used in the filler and the second concerns marketing the filler. The entry has no separate sentence on a worker or contractor who brazes with a filler already bought; whether the first sentence reaches that use is not settled here and stays unknown. The text does not define 'for safety reasons'.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e5","e6"],"note":"The quoted text of entry 23 points 8 and 9 comes from Regulation (EU) No 494/2011, published on 21 May 2011. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. 10 December 2011, named in points 1 and 11 of the entry, is not stated for point 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c

- inputSha256: `9e4d3e4f6a8057942846599f9c4e24016793e0de4e55d28b4580daf527406981`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4b7d5d067e659e4a83ca8807 (context), eu-reach-regulation-1907-2006/p-5bd50b8d2ba24ae9a01b9f17 (cited), eu-reach-regulation-1907-2006/p-6ad8524fd6d2f9c172137e73 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c","kind":"obligation","title":"REACH Annex II section 6: the safety data sheet recommends measures for accidental release","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5bd50b8d2ba24ae9a01b9f17","quote":"In deze rubriek van het veiligheidsinformatieblad moeten aanbevelingen worden opgenomen voor passende maatregelen wanneer de stof of het mengsel wordt geloosd, lekt of vrijkomt, om schadelijke gevolgen voor personen, eigendommen en het milieu te voorkomen of tot een minimum te beperken."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5bd50b8d2ba24ae9a01b9f17","quote":"Wanneer het gevaar in aanzienlijke mate afhangt van de geloosde hoeveelheid moet voor de maatregelen ook een onderscheid worden gemaakt tussen grote en kleine lozingen."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5bd50b8d2ba24ae9a01b9f17","quote":"Wanneer volgens de procedures voor insluiting en terugwinning verschillende praktijken vereist zijn, moeten die in het veiligheidsinformatieblad worden vermeld."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Must include recommendations for the appropriate response to spills, leaks or releases, to prevent or minimise adverse effects on persons, property and the environment. Must distinguish between responses to large and small spills where the spill volume has a significant impact on the hazard. Must state the different practices where the procedures for containment and recovery require them.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Large and small spills: only where the hazard depends to a significant extent on the quantity spilled. The text gives no numerical limit.","evidenceIds":["e2"]},{"text":"Different practices: only where the containment and recovery procedures indicate that they are required.","evidenceIds":["e3"]}],"limitations":["Introduction of Annex II section 6 only; the detailed content of the subsections of section 6 is separate. This is a document-content requirement, not an actual emergency-response instruction. Follow the substance-specific SDS and qualified safety procedures.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e4","e5"],"note":"The quoted text of REACH Annex II, section 6, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039)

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

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039)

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

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039)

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

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-442912f8-44e1-429a-9dc0-af77221fec81)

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

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-442912f8-44e1-429a-9dc0-af77221fec81)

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

### eu-reach-regulation-1907-2006 p-676667944185de7107e5e85a (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
40.
„niet chemisch gewijzigde stof”: stof waarvan de chemische structuur ongewijzigd blijft ook al heeft hij een chemisch proces, een chemische behandeling of een fysische mineralogische transformatie ondergaan, bijvoorbeeld ter verwijdering van onzuiverheden;
41.
„metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden.
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039)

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

### eu-reach-regulation-1907-2006 p-c104dc3a25c3c7fa91c1b676 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039)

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

### eu-reach-regulation-1907-2006 p-3322fd2f0a6771672b0a6645 (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039)

```text
De nieuwe gedagtekende versie van de informatie, voorzien van de vermelding „Herziening van ... (datum)”, wordt gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
▼M3
10.
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.
▼C1
```

### eu-clp-regulation-1272-2008 p-3cd9bb09d59659049b69704d (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039)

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

### eu-clp-regulation-1272-2008 p-3b756b376540ea2314d4a727 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039)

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

### eu-clp-regulation-1272-2008 p-533c4bf280d2c64e3ed39a0a (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039)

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

### eu-clp-regulation-1272-2008 p-01117a3835d78b13debedc44 (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039)

```text
b) in de kolom „Beperkingsvoorwaarden” van de tabel wordt vermelding 28 als volgt gewijzigd:
i) punt 1, tweede streepje, wordt vervangen door:
— „—
hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.”;
ii) punt 2, onder d), wordt vervangen door:
„d)
kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen.”.
```

### eu-clp-regulation-1272-2008 p-d0654686ded04695f919c3bc (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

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

### eu-clp-regulation-1272-2008 p-f6a7cada3320226532858cb3 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
11) De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”.
```

### eu-clp-regulation-1272-2008 p-7d4bb60f106fa2493facdbb0 (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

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

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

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

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d; excerpt; retrieve the complete passage with source.passages)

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

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d, lk-596c8184-ccab-4527-9e90-d5cf23b79eb5, lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35, lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6, lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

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

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d, lk-596c8184-ccab-4527-9e90-d5cf23b79eb5, lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35, lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6, lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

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

### eu-reach-regulation-1907-2006 p-c42a915efe82f521fe2db31b (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35, lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6)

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

### eu-reach-regulation-1907-2006 p-fbb004fdc46020524e617224 (context by lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a)

```text
2.
een beoordeling van de gevaren van fysisch-chemische eigenschappen voor de gezondheid van de mens;
3.
een beoordeling van de gevaren voor het milieu;
4.
een PBT- en zPzB-beoordeling.
0.6.2. Overeenkomstig de hoofdstukken 5 en 6 van deze bijlage omvat de chemischeveiligheidsbeoordeling in de in punt 0.6.3 bedoelde gevallen ook de volgende stappen 5 en 6:
5.
een beoordeling van de blootstelling
5.1.
de opstelling van blootstellingsscenario's (of de vaststelling van passende gebruiks- en blootstellingscategorieën, indien opportuun);
5.2.
het schatten van de blootstelling;
6.
een risicokarakterisering.
▼M51
0.6.3. Indien de fabrikant of importeur op grond van de stappen 1 tot en met 4 concludeert dat de stof of, in voorkomend geval, nanovormen daarvan voldoet of voldoen aan de criteria voor een van de volgende gevarenklassen of -categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 of als PBT of zPzB moet of moeten worden beschouwd, moet de chemischeveiligheidsbeoordeling overeenkomstig de hoofdstukken 5 en 6 van deze bijlage ook de stappen 5 en 6 omvatten:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
```

### eu-reach-regulation-1907-2006 p-b21c28c8e75ebf0f37dcfc9d (cited by lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a)

```text
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1.
▼M10
0.6.4. Een samenvatting van alle relevante informatie die bij de behandeling van de bovengenoemde punten is gebruikt, wordt opgenomen in de desbetreffende rubriek van het chemischeveiligheidsrapport (zie hoofdstuk 7).
▼C1
0.7. Het belangrijkste onderdeel van het gedeelte van het chemischeveiligheidsrapport over de blootstelling is de beschrijving van de blootstellingsscenario's die van toepassing zijn bij vervaardiging door de fabrikant, bij eigen gebruik door de fabrikant of de importeur alsmede van de blootstellingsscenario's die de fabrikant of importeur aanbevelen voor het geïdentificeerde gebruik.
Een blootstellingsscenario is de reeks voorwaarden waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze reeksen voorwaarden bevatten een beschrijving van zowel de risicobeheersmaatregelen als de operationele omstandigheden die de fabrikant of importeur heeft toegepast en die hij downstreamgebruikers aanbeveelt toe te passen.
Indien de stof in de handel wordt gebracht, worden de toepasselijke blootstellingsscenario's, met inbegrip van de risicobeheersmaatregelen en operationele omstandigheden, overeenkomstig bijlage II in een bijlage bij het veiligheidsinformatieblad vermeld.
0.8. Hoe gedetailleerd een blootstellingsscenario moet worden beschreven, zal per geval sterk verschillen en is afhankelijk van het gebruik van een stof, de gevaarlijke eigenschappen ervan en de hoeveelheid informatie waarover de fabrikant of importeur beschikt. In blootstellingsscenario's kunnen de passende risicobeheersmaatregelen voor verschillende afzonderlijke processen of gebruiksvormen van een stof worden beschreven. Een blootstellingsscenario kan zodoende een breed scala van processen of gebruiksvormen bestrijken. Naar blootstellingsscenario's die een groot aantal verschillende processen of gebruiken omvatten, kan worden verwezen onder de benaming blootstellingscategorieën. In het vervolg van deze bijlage I en bijlage II omvat de term „blootstellingsscenario” tevens eventuele blootstellingscategorieën.
0.9. Wanneer informatie overeenkomstig bijlage XI niet noodzakelijk is, wordt dit feit in de desbetreffende rubriek van het chemischeveiligheidsrapport vermeld en wordt daarbij verwezen naar de motivering in het technisch dossier. Het feit dat geen informatie vereist is, wordt ook in het veiligheidsinformatieblad vermeld.
0.10. De risico's die samenhangen met specifieke effecten, zoals de aantasting van de ozonlaag, het vermogen tot vorming van fotochemische ozon, sterke geuren en bederf, waarvoor de procedures van de punten 1 tot en met 6 niet uitvoerbaar zijn, worden per geval beoordeeld en de fabrikant of importeur geeft in het chemischeveiligheidsrapport een volledige beschrijving en motivering van deze beoordelingen en een samenvatting in het veiligheidsinformatieblad.
0.11. Bij de beoordeling van het risico dat verbonden is aan het gebruik van een of meerdere stoffen in een specifiek ►M3 mengsel ◄ (bijvoorbeeld een legering) wordt rekening gehouden met de wijze waarop de samenstellende stoffen in de chemische matrix zijn gebonden.
▼M51
0.11 bis. Indien de chemischeveiligheidsbeoordeling betrekking heeft op nanovormen, moet een passende meeteenheid voor de beoordeling en presentatie van de resultaten van de stappen 1 tot en met 6 van de in de punten 0.6.1 en 0.6.2 beschreven chemischeveiligheidsbeoordeling worden overwogen, en moet de motivering daarvan in het chemischeveiligheidsrapport worden vermeld en in het veiligheidsinformatieblad worden samengevat. De voorkeur gaat daarbij uit naar een presentatie met behulp van meerdere meeteenheden, waaronder een meeteenheid naar massa. Indien mogelijk, wordt een methode voor de onderlinge omrekening aangegeven.
▼C1
0.12. Wanneer de in deze bijlage beschreven methoden niet geschikt zijn, worden in het chemischeveiligheidsrapport de gebruikte alternatieve methoden gedetailleerd beschreven en gemotiveerd.
0.13. In deel A van het chemischeveiligheidsrapport wordt een verklaring opgenomen dat de in de desbetreffende blootstellingsscenario's voor het eigen gebruik van de fabrikant of importeur geschetste risicobeheersmaatregelen door de fabrikant of importeur worden toegepast en dat de blootstellingsscenario's voor het geïdentificeerde gebruik worden meegedeeld aan de distributeurs en downstreamgebruikers in het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-d46b4cb1dd5127f2324400a5 (context by lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a)

```text
1. BEOORDELING VAN DE GEVAREN VOOR DE GEZONDHEID VAN DE MENS
1.0. Inleiding
▼M10
1.0.1. De beoordeling van de gevaren voor de gezondheid van de mens is bedoeld om de indeling van een stof overeenkomstig Verordening (EG) nr. 1272/2008 te bepalen en om de blootstellingsniveaus te bepalen die bij de blootstelling van de mens aan de stof niet mogen worden overschreden. Dit blootstellingsniveau wordt de afgeleide dosis zonder effect (derived no-effect level — DNEL) genoemd.
1.0.2. Bij de beoordeling van de gevaren voor de menselijke gezondheid wordt gekeken naar het toxicokinetisch profiel (met name absorptie, metabolisme, distributie en eliminatie) van de stof en van de volgende groepen van effecten:
1)
acute effecten zoals acute toxiciteit, irritatie en corrosiviteit;
2)
sensibilisering;
3)
toxiciteit bij herhaalde toediening, en
4)
CMR-effecten (kankerverwekkendheid, mutageniteit voor kiemcellen en voortplantingstoxiciteit).
Op basis van alle beschikbare informatie wordt indien nodig ook naar andere effecten gekeken.
▼C1
1.0.3. De beoordeling van de gevaren omvat de volgende vier stappen:
stap 1
:
evaluatie van andere informatie dan over de mens;
stap 2
```

### eu-reach-regulation-1907-2006 p-7009ca38141cea48bad5356b (context by lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-2cec0c0d-d271-42ca-a184-bd03fd371d13, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
Artikel 14 van Richtlijn 1999/45/EG wordt geschrapt.
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (cited by lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-2cec0c0d-d271-42ca-a184-bd03fd371d13, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (context by lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-2cec0c0d-d271-42ca-a184-bd03fd371d13, lk-442912f8-44e1-429a-9dc0-af77221fec81)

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

### eu-reach-regulation-1907-2006 p-720050bebbeb8c179b77d97e (context by lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a)

```text
Artikel 13
Algemene voorschriften voor het verkrijgen van informatie over de intrinsieke eigenschappen van stoffen
1.
Informatie over de intrinsieke eigenschappen van stoffen kan met andere middelen dan proeven worden verkregen, op voorwaarde dat voldaan wordt aan de voorwaarden in bijlage XI. In het bijzonder voor humane toxiciteit zal, indien mogelijk, informatie worden verzameld op andere wijzen dan via proeven met gewervelde dieren, maar via het gebruik van alternatieve methoden, zoals in-vitromethoden of kwalitatieve of kwantitatieve structuuractiviteitsrelaties of op grond van informatie over qua structuur verwante stoffen (groeperen of read across). Proeven overeenkomstig bijlage VIII, punten 8.6 en 8.7, bijlage IX en bijlage X mogen achterwege worden gelaten wanneer zulks gerechtvaardigd wordt door informatie over blootstelling en uitgevoerde risicobeheersmaatregelen overeenkomstig bijlage XI, punt 3.
2.
Deze methoden moeten regelmatig worden herzien en verbeterd om het aantal proeven op gewervelde dieren en het aantal betrokken dieren te verminderen. Indien nodig zal de Commissie na raadpleging van de belanghebbenden zo spoedig mogelijk een voorstel indienen tot wijziging van de volgens de in artikel 133, lid 4, bedoelde procedure aangenomen verordening van de Commissie betreffende testmethoden en, indien van toepassing, de bijlagen bij deze verordening om dierproeven te vervangen, in aantal te verminderen of te verfijnen. Wijzigingen op deze verordening van de Commissie worden vastgesteld volgens de in lid 3 beschreven procedure en wijzigingen op de bijlagen bij deze verordening worden vastgesteld volgens de in artikel 131 genoemde procedure.
3.
Indien proeven op stoffen nodig zijn om informatie over de intrinsieke eigenschappen van stoffen te verkrijgen, worden die uitgevoerd overeenkomstig de testmethoden die zijn vastgesteld in een verordening van de Commissie of overeenkomstig andere internationale testmethoden die door de Commissie of het Agentschap als passend zijn erkend. De Commissie neemt deze verordening, bedoeld om de niet-essentiële onderdelen van deze verordening te wijzigen door deze aan te vullen, aan volgens de procedure bedoeld in artikel 133, lid 4.
Informatie over de intrinsieke eigenschappen van stoffen kan overeenkomstig andere testmethoden worden verkregen, mits aan de voorwaarden van bijlage XI wordt voldaan.
4.
Ecotoxicologische en toxicologische proeven en analyses worden uitgevoerd met inachtneming van de in Richtlijn 2004/10/EG vastgestelde beginselen van goede laboratoriumpraktijken of andere internationale door de Commissie of het Agentschap als gelijkwaardig erkende normen alsmede de bepalingen van Richtlijn 86/609/EEG, indien van toepassing.
5.
Indien een stof reeds is geregistreerd, kan een nieuwe registrant verwijzen naar de eerder voor die stof ingediende onderzoekssamenvattingen of uitgebreide onderzoekssamenvattingen, mits hij kan aantonen dat de stof die hij registreert dezelfde is als de eerder geregistreerde stof, ook wat de zuiverheidsgraad en de aard van de onzuiverheden betreft, en de eerdere registrant(en) toestemming heeft/hebben gegeven voor het verwijzen naar de volledig onderzoeksverslagen met het oog op de registratie.
Voor de verstrekking van de informatie van punt 2 van bijlage VI mag een nieuwe registrant echter niet naar dergelijke onderzoeken verwijzen.
```

### eu-reach-regulation-1907-2006 p-a7a92a8b7357a56d3b91b987 (cited by lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a)

```text
Artikel 14
Chemischveiligheidsrapport en verplichting om risicobeperkende maatregelen toe te passen en aan te bevelen
1.
Onverminderd artikel 4 van Richtlijn 98/24/EG moet voor elke volgens dit hoofdstuk registratieplichtige stof in hoeveelheden van 10 ton of meer per jaar per registrant een chemischeveiligheidsbeoordeling worden uitgevoerd en een chemischeveiligheidsrapport worden opgesteld.
In het chemischeveiligheidsrapport wordt de chemischeveiligheidsbeoordeling gedocumenteerd die overeenkomstig de leden 2 tot en met 7 en bijlage I wordt uitgevoerd voor hetzij elke stof als zodanig, hetzij elke stof in een ►M3 mengsel ◄ , een voorwerp of groep stoffen.
▼M3
2.
De chemische veiligheidsbeoordeling overeenkomstig lid 1 is niet verplicht voor een stof die aanwezig is in een preparaat indien de concentratie van die stof in het preparaat lager is dan:
a)
de ondergrens van artikel 11, lid 3, van Verordening (EG) nr. 1272/2008,
b)
0,1 gewichtsprocent (g/g) indien de stof aan de criteria in bijlage XIII van deze verordening voldoet.
▼C1
3.
De chemischeveiligheidsbeoordeling van een stof omvat de volgende stappen:
a)
een beoordeling van het gevaar voor de gezondheid van de mens;
b)
een beoordeling van fysisch-chemische gevaarsaspecten;
c)
```

### eu-reach-regulation-1907-2006 p-e686d71f5593fea7c13c3ec6 (context by lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a)

```text
een beoordeling van het gevaar voor het milieu;
d)
een beoordeling van de mate waarin de stof persistent, bioaccumulerend en toxisch is (PBT) en een beoordeling van de mate waarin de stof zeer persistent en zeer bioaccumulerend is (zPzB).
▼M3
4.
Indien de registrant als gevolg van de uitvoering van de stappen a) tot en met d) van lid 3 de conclusie trekt dat de stof voldoet aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1,
of na beoordeling als een PBT of zPzB wordt beschouwd, moet de veiligheidsbeoordeling tevens de volgende aanvullende stappen omvatten:
▼C1
a)
beoordeling van de blootstelling, inclusief de ontwikkeling van het (de) blootstellingsscenario('s) (of, in voorkomend geval, de vaststelling van de betrokken gebruiks- en blootstellingscategorie) en schatting van de blootstelling;
b)
een risicokarakterisering.
```

### eu-reach-regulation-1907-2006 p-3ab8c8c096a20fac97f8fd66 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
d)
door de downstreamgebruiker wordt een blootstellingsscenario toegepast of aanbevolen dat ten minste de voorwaarden omvat die beschreven zijn in het aan hem in het veiligheidsinformatieblad verstrekte blootstellingsscenario;
e)
de stof komt in een ►M3 mengsel ◄ voor in een lagere concentratie dan de concentraties die zijn vermeld in artikel 14, lid 2;
f)
de downstreamgebruiker gebruikt de stof voor onderzoek en ontwikkeling gericht op producten en procedés, en de risico's voor de gezondheid van de mens en voor het milieu worden afdoende beheerst, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu.
5.
Door elke downstreamgebruiker worden passende maatregelen vastgesteld, toegepast en, indien passend, aanbevolen om de risico's afdoende te beheersen die zijn vastgesteld in:
a)
de aan hem verstrekte veiligheidsinformatiebladen; of
b)
zijn eigen chemischeveiligheidsbeoordeling;
c)
enige informatie over risicobeheersmaatregelen die hem overeenkomstig artikel 32 is verstrekt.
6.
Wanneer een downstreamgebruiker geen chemischeveiligheidsrapport overeenkomstig lid 4, onder c), opstelt beoordeelt hij het gebruik van de stof, en treft hij passende risicobeheersmaatregelen om ervoor te zorgen dat de risico's voor de gezondheid van de mens en voor het milieu afdoende worden beheerst. Deze informatie wordt opgenomen in de door hem opgestelde veiligheidsinformatiebladen.
7.
Downstreamgebruikers zorgen ervoor dat hun chemischeveiligheidsrapporten steeds worden bijgewerkt en beschikbaar zijn.
8.
Het overeenkomstig lid 4 van dit artikel opgestelde chemischeveiligheidsrapport hoeft geen betrekking te hebben op de risico's voor de gezondheid van de mens die voortvloeien uit de in artikel 14, lid 5, vermelde vormen van eindgebruik.
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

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

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-2cec0c0d-d271-42ca-a184-bd03fd371d13)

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

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-2cec0c0d-d271-42ca-a184-bd03fd371d13)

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

### eu-reach-regulation-1907-2006 p-190658e8f7d7a0c97aad37f7 (context by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-2cec0c0d-d271-42ca-a184-bd03fd371d13)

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

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (context by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
Artikel 36
Verplichting om informatie te bewaren
1.
Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het ►M3 mengsel ◄ voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
2.
Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het ►M3 mengsel ◄ in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
TITEL V
DOWNSTREAMGEBRUIKERS
```

### eu-reach-regulation-1907-2006 p-e5eba2ac8f73340b35fe4a69 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
Artikel 37
Beoordeling van de chemische veiligheid door downstreamgebruikers en verplichting om risicobeperkende maatregelen vast te stellen, toe te passen en aan te bevelen
1.
Downstreamgebruikers of distributeurs mogen informatie verstrekken om te helpen bij de opstelling van een registratie.
2.
Elke downstreamgebruiker heeft het recht een bepaald gebruik, minimaal in de vorm van de beknopte algemene beschrijving van het gebruik, schriftelijk (op papier of elektronisch) aan de fabrikant, importeur, downstreamgebruiker of distributeur die hem een stof als zodanig of in een ►M3 mengsel ◄ levert, mee te delen teneinde er een geïdentificeerd gebruik van te maken. Bij het meedelen van een gebruik verstrekt hij voldoende informatie om de fabrikant, importeur of downstreamgebruiker die de stof heeft geleverd, in staat te stellen een blootstellingsscenario of in voorkomend geval een gebruiks- en blootstellingscategorie, voor dit gebruik op te stellen in het kader van de chemischeveiligheidsbeoordeling door de fabrikant, importeur of downstreamgebruiker.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen. Downstreamgebruikers die deze informatie ontvangen, kunnen een blootstellingsscenario voor de geïdentificeerde vorm(en) van gebruik opstellen, of de informatie doorgeven aan de vorige actor in de toeleveringsketen.
3.
Voor geregistreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan de verplichtingen van artikel 14 voordat hij de stof als zodanig of in een ►M3 mengsel ◄ levert aan de downstreamgebruiker die het in lid 2 van dit artikel bedoelde verzoek doet, mits het verzoek ten minste een maand voor de levering is gedaan, of binnen een maand na het verzoek indien dat later is.
Voor geleidelijk geïntegreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan dit verzoek en aan de verplichtingen van artikel 14 voor het verstrijken van de toepasselijke in artikel 23 gestelde termijn, mits de downstreamgebruiker zijn verzoek ten minste twaalf maanden voor die uiterste termijn doet.
Indien de fabrikant, importeur of downstreamgebruiker na beoordeling van het gebruik overeenkomstig artikel 14 niet in staat is het om redenen van bescherming van de gezondheid van de mens of van het milieu als een geïdentificeerd gebruik op te nemen, deelt hij onverwijld schriftelijk aan het Agentschap en de downstreamgebruiker de reden(en) voor dat besluit mee en verstrekt hij downstreamgebruikers de stof niet zonder de redenen op te nemen in de in artikel 31 of 32 bedoelde informatie. De fabrikant of importeur vermeldt dit gebruik in bijlage VI, punt 3.7, in zijn bijwerking van de registratie overeenkomstig artikel 22, lid 1, onder d).
4.
De downstreamgebruiker van een stof, als zodanig of in een ►M3 mengsel ◄ , stelt een chemischeveiligheidsrapport overeenkomstig bijlage XII op voor elk gebruik dat niet overeenkomt met de voorwaarden die beschreven zijn in een blootstellingsscenario dat, of in voorkomend geval in een gebruiks- en blootstellingscategorie die, hem in een veiligheidsinformatieblad is verstrekt of voor elk gebruik dat hem door zijn leverancier is afgeraden.
De downstreamgebruiker hoeft geen chemischeveiligheidsrapport op te stellen in de volgende gevallen:
a)
het is niet verplicht, overeenkomstig artikel 31, bij de stof of het ►M3 mengsel ◄ een veiligheidsinformatieblad te verstrekken;
b)
zijn leverancier is niet verplicht, overeenkomstig artikel 14, een chemischeveiligheidsrapport op te stellen;
c)
de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar;
```

### eu-reach-regulation-1907-2006 p-a07f77b8a62028b95d18ec41 (context by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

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

### eu-reach-regulation-1907-2006 p-a7ea385996f766e3e8ff88ef (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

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

### eu-reach-regulation-1907-2006 p-21c708815638de2519f21b00 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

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

### eu-reach-regulation-1907-2006 p-b1dde55bfca38f7c8047a24c (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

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

### eu-reach-regulation-1907-2006 p-7aa36d398496eabfc51cc42e (context by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
HOOFDSTUK 2
Definities en algemene bepaling
```

### eu-reach-regulation-1907-2006 p-6fe7ddde8f96b244b6412dec (context by lk-2abf39a1-6a24-4882-acee-d232f47e28b6)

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

### eu-reach-regulation-1907-2006 p-c64b487f6aa3e2dfa6dba707 (cited by lk-2abf39a1-6a24-4882-acee-d232f47e28b6)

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

### eu-reach-regulation-1907-2006 p-46c46a51c2c5640cdde3e617 (context by lk-2abf39a1-6a24-4882-acee-d232f47e28b6)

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

### eu-reach-regulation-1907-2006 p-fd04057003a78fa3aff8ee95 (cited by lk-32c087e1-4fa2-43e8-912d-ad5c696170e1)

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

### eu-reach-regulation-1907-2006 p-f1ae219f6e8f5d7819f9ff20 (cited by lk-32c087e1-4fa2-43e8-912d-ad5c696170e1)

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

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (cited by lk-32c087e1-4fa2-43e8-912d-ad5c696170e1)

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

### eu-reach-regulation-1907-2006 p-5893554e8767b045ca3c0937 (context by lk-32c087e1-4fa2-43e8-912d-ad5c696170e1)

```text
11. Op partijen granulaat dat of mulch die voor gebruik als instrooimateriaal voor kunstgrasvelden of in losse vorm voor speelplaatsen of in sporttoepassingen in de handel wordt gebracht, wordt een uniek identificatienummer aangebracht.
12. De punten 9, 10 en 11 zijn van toepassing met ingang van 10 augustus 2022.
13. Granulaat dat of mulch die op 9 augustus 2022 in de Unie in gebruik is als instrooimateriaal in kunstgrasvelden of in losse vorm op speelplaatsen of in sporttoepassingen, mag blijven liggen en ter plaatse met hetzelfde doel blijven worden gebruikt.
14. Voor de toepassing van de punten 9 tot en met 13 wordt verstaan onder:
a) “granulaat”: mengsels van vaste deeltjes van 1 tot 4 mm, vervaardigd van rubber of ander gevulkaniseerd of polymeer materiaal, gerecycleerd of nieuw, of verkregen uit een natuurlijke bron;
b) “mulch”: mengsels van vaste deeltjes in de vorm van schilfers met een lengte van 4 tot en met 130 mm en een breedte van 10 tot en met 15 mm, vervaardigd van rubber of ander gevulkaniseerd of polymeermateriaal, gerecycleerd of nieuw, of verkregen uit een natuurlijke bron;
c) “instrooimateriaal voor kunstgrasvelden”: granulaat dat in kunstgrasvelden wordt gebruikt om de sporttechnische kenmerken van het kunstgras te verbeteren;
d) “gebruik in losse vorm voor speelplaatsen of in sporttoepassingen”: elk gebruik van granulaat of mulch in losse vorm op speelplaatsen of voor andere sportdoeleinden dan als instrooimateriaal voor kunstgrasvelden. ◄
▼M80
50 bis. Polycyclische aromatische koolwaterstoffen (pak’s)
a) Acenafteen, CAS-nr. 83-32-9, EG-nr. 201-469-6
b) Acenaftyleen, CAS-nr. 208-96-8, EG-nr. 205-917-1
c) Antraceen, CAS-nr. 120-12-7, EG-nr. 204-371-1
d) Benzo[a]antraceen, CAS-nr. 56-55-3, EG-nr. 200-280-6
e) Benzo[a]pyreen, CAS-nr. 50-32-8, EG-nr. 200-028-5 (Benzo[def]chryseen)
f) Benzo[b]fluorantheen, CAS-nr. 205-99-2, EG-nr. 205-911-9 (Benzo[e]acefenantryleen)
g) Benzo[e]pyreen, CAS-nr. 192-97-2, EG-nr. 205-892-7
h) Benzo[ghi]peryleen, CAS-nr. 191-24-2, EG-nr. 205-883-8
i) Benzo[j]fluorantheen, CAS-nr. 205-82-3, EG-nr. 205-910-3
j) Benzo[k]fluorantheen, CAS-nr. 207-08-9, EG-nr. 205-916-6
```

### eu-reach-regulation-1907-2006 p-69f8d5c827be5c21503d2891 (context by lk-32c087e1-4fa2-43e8-912d-ad5c696170e1)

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

### eu-reach-regulation-1907-2006 p-cb2becad2c0a1f877a0eb532 (context by lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
c)
zodra een beperking is opgelegd.
Voorts wordt de bijgewerkte informatie gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
```

### eu-reach-regulation-1907-2006 p-d551cd1f36c9232f749b1a78 (cited by lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
Artikel 33
Verplichting om informatie door te geven over stoffen in voorwerpen
1.
Elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, verstrekt de afnemer van het voorwerp voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
2.
Op verzoek van een consument verstrekt elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, de consument voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
De desbetreffende informatie wordt gratis verstrekt binnen 45 dagen na ontvangst van het verzoek.
```

### eu-reach-regulation-1907-2006 p-db1344ddf3a428cd05580779 (context by lk-442912f8-44e1-429a-9dc0-af77221fec81)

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

### eu-reach-regulation-1907-2006 p-78d4d2b4df4ebddfb46e03bc (context by lk-442912f8-44e1-429a-9dc0-af77221fec81)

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

### eu-reach-regulation-1907-2006 p-7d95b8eb8cf9320e142e1339 (cited by lk-442912f8-44e1-429a-9dc0-af77221fec81)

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

### eu-reach-regulation-1907-2006 p-757e5bb6dc1bc47834d23ac2 (context by lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
10.
Het Agentschap publiceert en actualiseert de in lid 1 bedoelde lijst onverwijld op zijn website nadat er een besluit over de opneming van een stof is genomen.
HOOFDSTUK 2
Verlening van autorisaties
```

### eu-reach-regulation-1907-2006 p-4f617aa86353f6ff4884692a (cited by lk-442912f8-44e1-429a-9dc0-af77221fec81)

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

### eu-reach-regulation-1907-2006 p-4a30529ddeccbbec885d2272 (context by lk-442912f8-44e1-429a-9dc0-af77221fec81)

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

### eu-reach-regulation-1907-2006 p-6de48dc9d3b098cf20105cfc (cited by lk-47134f61-ecf3-4f82-97c0-7e12309605a3)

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

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (cited by lk-47134f61-ecf3-4f82-97c0-7e12309605a3)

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

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (context by lk-47134f61-ecf3-4f82-97c0-7e12309605a3)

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

### eu-reach-regulation-1907-2006 p-035474a0febb7af305d3ab48 (context by lk-47134f61-ecf3-4f82-97c0-7e12309605a3)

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

### eu-reach-regulation-1907-2006 p-8b1124ad98d59d291e7a6e33 (cited by lk-48e61984-8539-44f2-91e3-7ae86901cda1)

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

### eu-reach-regulation-1907-2006 p-a39340826c54d108933b61c5 (cited by lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d)

```text
— polyvinylchloride en copolymeren daarvan (pvc) [3904 10] [3904 21]
— polyurethaan (PUR) [3909 50]
— polyethyleen met lage dichtheid (LDPE), met uitzondering van polyethyleen met lage dichtheid dat wordt gebruikt voor de vervaardiging van gekleurde basispolymeren [3901 10]
— celluloseacetaat (CA) [3912 11]
— celluloseacetaatbutyraat (CAB) [3912 11]
— epoxyharsen [3907 30]
— melamineformaldehydeharsen (MF) [3909 20]
— ureumformaldehydeharsen (UF) [3909 10]
— onverzadigde polyesters (UP) [3907 91]
— polyethyleentereftalaat (pet) [3907 60]
— polybutyleentereftalaat (PBT)
— kristallijn/standaard polystyreen [3903 11]
— acrylonitril-methylmethacrylaat (AMMA)
— vernet polyethyleen (VPE)
— slag-/schokvast polystyreen
— polypropyleen (PP) [3902 10]
Het is verboden uit de bovengenoemde kunststoffen vervaardigde mengsels en voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer van de kunststof.
De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht.
De eerste en tweede alinea zijn van toepassing onverminderd Richtlijn 94/62/EG (*13) en op grond daarvan vastgestelde besluiten.
Uiterlijk op 19 november 2012 zal de Commissie het Europees Agentschap voor chemische stoffen overeenkomstig artikel 69 verzoeken een dossier overeenkomstig de voorschriften van bijlage XV samen te stellen om te beoordelen of het gebruik van cadmium en cadmiumverbindingen in andere kunststoffen dan die welke in punt 1 zijn vermeld, moet worden beperkt. ►M35
```

### eu-reach-regulation-1907-2006 p-e0c5f9bc216588c34d9805d1 (cited by lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d)

```text
2. Mogen in verf met de codes [3208 ] [3209 ] niet worden gebruikt of in de handel worden gebracht in een concentratie (uitgedrukt in Cd metaal) van 0,01 gewichtsprocent of meer.
Voor verf met de codes [3208 ] [3209 ] met een zinkgehalte van meer dan 10 gewichtsprocent van de verf mag de cadmiumconcentratie (uitgedrukt in Cd metaal) geen 0,1 gewichtsprocent of meer bedragen.
Het is verboden geverfde voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt in Cd metaal) van 0,1 gewichtsprocent of meer van de verf op het geverfde voorwerp. ◄
3. De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd.
4. De tweede alinea van punt 1 is echter niet van toepassing op:
— uit pvc-afval vervaardigde mengsels (hierna „nuttig toegepast pvc” te noemen),
— mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:
—
a) profielen en stijve platen voor bouwtoepassingen,
b) deuren, ramen, luiken, muren, jaloezieën, hekken en dakgoten,
c) dekken en terrassen,
d) kabelgoten,
e) leidingen voor water dat geen drinkwater is, indien het nuttige toegepaste pvc in de middelste laag van een meerlagige leiding wordt gebruikt en geheel wordt bedekt door een laag van nieuw geproduceerd pvc dat aan de bepalingen van punt 1 voldoet.
Alvorens mengsels en voorwerpen die nuttig toegepast pvc bevatten voor het eerst in de handel te brengen, zorgen leveranciers ervoor dat zij voorzien zijn van de volgende zichtbare, leesbare en onuitwisbare vermelding: „Bevat nuttig toegepast pvc”, dan wel van het volgende pictogram:
Overeenkomstig artikel 69 van deze richtlijn zal de in punt 4 genoemde uitzondering vóór 31 december 2017 worden herzien, met name om de grenswaarde voor cadmium te verlagen en de uitzondering voor de onder a) tot en met e) genoemde toepassingen opnieuw te beoordelen. ◄
5. Voor de toepassing van deze vermelding wordt onder „cadmeren” verstaan het aanbrengen van lagen of bekledingen van metallisch cadmium op een metaaloppervlak.
Mogen niet worden gebruikt voor het cadmeren van metalen voorwerpen of onderdelen van voorwerpen die in de hierna genoemde sectoren/toepassingen worden gebruikt:
a) apparatuur en machines voor
— de voedingsindustrie [8210] [8417 20] [8419 81] [8421 11] [8421 22] [8422] [8435] [8437] [8438] [8476 11]
— de landbouw [8419 31] [8424 81] [8432] [8433] [8434] [8436]
```

### eu-reach-regulation-1907-2006 p-62c9fc3cd4f824bc6a22ad43 (context by lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35)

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

### eu-reach-regulation-1907-2006 p-17708bf335fdf3487c05527b (context by lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d, lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6)

```text
— koelen en invriezen [8418]
— drukkerijen en boekbinderijen [8440] [8442] [8443]
b) apparatuur en machines voor de fabricage van
— huishoudapparaten [7321] [8421 12] [8450] [8509] [8516]
— meubilair [8465] [8466] [9401] [9402] [9403] [9404]
— toiletartikelen en sanitaire artikelen [7324]
— centrale verwarming en klimaatregeling [7322] [8403] [8404] [8415]
Ongeacht gebruik of eindbestemming is het in alle gevallen verboden gecadmeerde voorwerpen of componenten van die voorwerpen die in de onder a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de onder b) genoemde sectoren worden vervaardigd, in de handel te brengen.
6. Punt 5 is ook van toepassing op gecadmeerde voorwerpen en componenten van die voorwerpen die in de hierna onder de punten a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de hierna onder b) genoemde sectoren worden vervaardigd:
a) apparatuur en machines voor de fabricage van
— papier en karton [8419 32] [8439] [8441] textiel en kleding [8444] [8445] [8447] [8448] [8449] [8451] [8452];
b) apparatuur en machines voor de fabricage van
— verladingsmaterieel [8425] [8426] [8427] [8428] [8429] [8430] [8431]
— weg- en landbouwvoertuigen [hoofdstuk 87]
— treinen [hoofdstuk 86]
— schepen [hoofdstuk 89].
7. De beperkingen in de punten 5 en 6 zijn echter niet van toepassing op:
— voorwerpen en componenten van voorwerpen die worden gebruikt in lucht- en ruimtevaart, mijnbouw, „offshore” en de nucleaire sector waarbij van de toepassingen een hoog veiligheidsniveau wordt geëist, en tevens op veiligheidsvoorzieningen in weg- en landbouwvoertuigen, treinen en schepen;
— elektrische contacten, ongeacht de sector waarin zij worden toegepast, indien dat nodig is voor de betrouwbaarheid van de toestellen waarin zij worden geïnstalleerd.
►M13
```

### eu-reach-regulation-1907-2006 p-024cd4adbf17ecf81be171a4 (cited by lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6)

```text
►M10
VERORDENING (EU) Nr. 252/2011 VAN DE COMMISSIE van 15 maart 2011
L 69
3
16.3.2011
►M11
VERORDENING (EU) Nr. 253/2011 VAN DE COMMISSIE van 15 maart 2011
L 69
7
16.3.2011
►M12
VERORDENING (EU) Nr. 366/2011 VAN DE COMMISSIE van 14 april 2011
L 101
12
15.4.2011
►M13
VERORDENING (EU) Nr. 494/2011 VAN DE COMMISSIE van 20 mei 2011
L 134
2
21.5.2011
```

### eu-reach-regulation-1907-2006 p-3f4ed0d3b57648421ff58c8d (context by lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6)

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

### eu-reach-regulation-1907-2006 p-95370cce49b26c6ff0ebc545 (context by lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d)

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

### eu-reach-regulation-1907-2006 p-85390c20401b48f538e5796e (cited by lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d)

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

### eu-reach-regulation-1907-2006 p-aad40eaafe01048250535fef (context by lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d)

```text
►M38
VERORDENING (EU) 2016/1017 VAN DE COMMISSIE van 23 juni 2016
L 166
1
24.6.2016
M39
VERORDENING (EU) 2016/1688 VAN DE COMMISSIE van 20 september 2016
L 255
14
21.9.2016
►M40
VERORDENING (EU) 2016/2235 VAN DE COMMISSIE van 12 december 2016
L 337
3
13.12.2016
M41
VERORDENING (EU) 2017/227 VAN DE COMMISSIE van 9 februari 2017
L 35
6
10.2.2017
```

### eu-reach-regulation-1907-2006 p-a0f963365c88c55c17502809 (context by lk-54064f41-fc07-42bf-846c-e504093c493b)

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

### eu-reach-regulation-1907-2006 p-c835b1fff3ba2f0aa2765241 (cited by lk-54064f41-fc07-42bf-846c-e504093c493b)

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

### eu-reach-regulation-1907-2006 p-7cf62e260b673fc8fcd2b1e5 (context by lk-54064f41-fc07-42bf-846c-e504093c493b)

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

### eu-reach-regulation-1907-2006 p-ed4bf9216d9c5365b9f37521 (context by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5)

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

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (cited by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5; excerpt; retrieve the complete passage with source.passages)

```text
[... 1120 characters before]
voorlichten over de gevaren van een stof of mengsel en informatie moet verstrekken over hoe de stof of het mengsel veilig kan worden opgeslagen, gehanteerd en verwijderd.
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
Aanvullende veiligheids- en milieu-informatie is vereist om te voldoen aan de behoeften van zeevarenden en andere personen die werkzaam zijn in het bulkvervoer van gevaarlijke goederen op zee of over de binnenwateren met bulkcarriers of tankschepen waarop de regelgeving van de Internationale Maritieme Organisatie (IMO) of
[... 1327 characters after]
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (context by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5)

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

### eu-reach-regulation-1907-2006 p-c5f016de1d8ba74d625c246d (context by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5, lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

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

### eu-reach-regulation-1907-2006 p-046756fe7e69ca2ea27adec8 (cited by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5, lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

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

### eu-reach-regulation-1907-2006 p-8e3641eeb011bb1cc2600dd3 (context by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5, lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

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

### eu-reach-regulation-1907-2006 p-249dd8ba05132840531114dc (context by lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35)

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

### eu-reach-regulation-1907-2006 p-7ef7e4bc8a2a7ad4d2eb612c (cited by lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35)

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

### eu-reach-regulation-1907-2006 p-f4cac420ae39a5a34e8d4111 (cited by lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35)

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

### eu-reach-regulation-1907-2006 p-b24307b2de743611584f52ee (context by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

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

### eu-reach-regulation-1907-2006 p-5c7a6b0b5a2585121cf54f8d (cited by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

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

### eu-reach-regulation-1907-2006 p-47766ef72cf4b5a7667e94d4 (context by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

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

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (context by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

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

### eu-reach-regulation-1907-2006 p-ca5978705e2a22911784e130 (cited by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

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

### eu-reach-regulation-1907-2006 p-5cdce40254c4a95eda91574f (context by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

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

### eu-reach-regulation-1907-2006 p-7b8d314d041f986dbffa4555 (cited by lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6)

```text
8. Mag niet worden gebruikt in hardsoldeer in concentraties van 0,01 gewichtsprocent of meer.
Het is verboden hardsoldeer met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer in de handel te brengen.
Voor de toepassing van dit punt wordt onder hardsolderen een verbindingstechniek verstaan waarbij legeringen worden gebruikt en die bij temperaturen van meer dan 450 °C wordt uitgevoerd.
9. Punt 8 is echter niet van toepassing op hardsoldeer dat voor defensie- en lucht- en ruimtevaarttoepassingen wordt gebruikt, of op hardsoldeer dat om veiligheidsredenen wordt gebruikt.
10. Mag niet worden gebruikt of in de handel worden gebracht in een concentratie van 0,01 gewichtsprocent of meer van het metaal in:
i) metalen kralen en andere metalen onderdelen voor de vervaardiging van juwelen,
ii) metalen delen van juwelen, namaakjuwelen en haaraccessoires, met inbegrip van:
— armbanden, kettingen en ringen,
— piercingsieraden,
— polshorloges en polssieraden,
— broches en manchetknopen.
►C5
11. Punt 10 is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht, of op juwelen die op 10 december 2011 meer dan 50 jaar oud zijn. ◄ ◄
24. Monomethyltetrachloordifenylmethaan
Handelsnaam: Ugilec 141
CAS-nr. 76253-60-6
1. Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
2. Punt 1 is echter niet van toepassing op:
a) installaties en apparaten die op 18 juni 1994 reeds in bedrijf waren, tot de afdanking van deze installaties en apparaten;
```

### eu-reach-regulation-1907-2006 p-bed4ea6bff2eabf9d0d47c4e (context by lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6)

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

### eu-reach-regulation-1907-2006 p-4b7d5d067e659e4a83ca8807 (context by lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

```text
4.1.2. Geef aan:
a)
of onmiddellijke medische verzorging vereist is en of na een blootstelling uitgestelde effecten kunnen worden verwacht;
b)
of het wenselijk is de blootgestelde persoon in de frisse lucht te brengen;
c)
of het wenselijk is kleding en schoenen van de blootgestelde persoon te verwijderen en te hanteren, en
d)
of persoonlijke beschermingsmiddelen wenselijk zijn voor de personen die de eerste hulp verlenen.
4.2. Belangrijkste acute en uitgestelde symptomen en effecten
Verstrek kort samengevatte informatie over de belangrijkste acute en uitgestelde symptomen en effecten van blootstelling.
4.3. Vermelding van eventueel noodzakelijke onmiddellijke medische verzorging en speciale behandeling
Verstrek zo nodig informatie over klinische proeven en medische monitoring voor uitgestelde effecten, alsook specifieke details over tegengiffen (wanneer die bekend zijn) en contra-indicaties.
Voor sommige stoffen of mengsels kan het van belang zijn nadrukkelijk te vermelden dat speciale voorzieningen voor specifieke en onmiddellijke verzorging op de werkplek beschikbaar moeten zijn.
5. RUBRIEK 5: Brandbestrijdingsmaatregelen
Beschrijf in deze rubriek van het veiligheidsinformatieblad de voorschriften voor de bestrijding van een brand veroorzaakt door of in de nabijheid van de stof of het mengsel.
5.1. Blusmiddelen
Geschikte blusmiddelen:
verstrek informatie over de geschikte blusmiddelen.
Ongeschikte blusmiddelen:
```

### eu-reach-regulation-1907-2006 p-5bd50b8d2ba24ae9a01b9f17 (cited by lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

```text
geef aan of bepaalde blusmiddelen ongeschikt zijn in een specifieke situatie waarbij de stof of het mengsel betrokken is (bv. vermijd middelen onder hoge druk, die zouden kunnen leiden tot het ontstaan van een potentieel explosief mengsel van stof en lucht).
5.2. Speciale gevaren die door de stof of het mengsel worden veroorzaakt
Verstrek informatie over gevaren die door de stof of het mengsel kunnen worden veroorzaakt, zoals gevaarlijke verbrandingsproducten die zich vormen wanneer de stof of het mengsel brandt, bijvoorbeeld: “kan bij brand giftige koolmonoxidedampen produceren” of “produceert bij verbranding zwavel- en stikstofoxiden”.
5.3. Advies voor brandweerlieden
Geef advies over beschermende maatregelen die bij de bluswerkzaamheden moeten worden genomen, zoals “recipiënten met een waterstraal koel houden”, en over speciale beschermende uitrusting voor brandweerlieden, zoals laarzen, overalls, handschoenen, oog- en gezichtsmaskers en ademhalingsapparatuur.
6. RUBRIEK 6: Maatregelen bij het accidenteel vrijkomen van de stof of het mengsel
In deze rubriek van het veiligheidsinformatieblad moeten aanbevelingen worden opgenomen voor passende maatregelen wanneer de stof of het mengsel wordt geloosd, lekt of vrijkomt, om schadelijke gevolgen voor personen, eigendommen en het milieu te voorkomen of tot een minimum te beperken. Wanneer het gevaar in aanzienlijke mate afhangt van de geloosde hoeveelheid moet voor de maatregelen ook een onderscheid worden gemaakt tussen grote en kleine lozingen. Wanneer volgens de procedures voor insluiting en terugwinning verschillende praktijken vereist zijn, moeten die in het veiligheidsinformatieblad worden vermeld.
6.1. Persoonlijke voorzorgsmaatregelen, beschermingsmiddelen en noodprocedures
6.1.1. Voor andere personen dan de hulpdiensten
Verstrek advies in verband met het onopzettelijk lozen of vrijkomen van de stof of het mengsel, zoals:
a)
het dragen van passende beschermende uitrusting (met inbegrip van de persoonlijke beschermingsmiddelen in rubriek 8 van het veiligheidsinformatieblad) om besmetting van de huid, de ogen en de eigen kleding te voorkomen;
b)
verwijdering van ontstekingsbronnen, maatregelen voor voldoende ventilatie, tegengaan van stofvorming, en
c)
noodprocedures zoals de noodzaak om de gevarenzone te evacueren of een deskundige te raadplegen.
6.1.2. Voor de hulpdiensten
Verstrek advies over de geschiktheid van stoffen voor persoonlijke beschermende kleding (zoals “geschikt: butyleen”; “niet geschikt: pvc”).
6.2. Milieuvoorzorgsmaatregelen
Verstrek advies over milieuvoorzorgsmaatregelen die moeten worden genomen in verband met het onopzettelijk lozen of vrijkomen van de stof of het mengsel, zoals vermijden dat het product in afvoerkanalen, oppervlaktewater of grondwater terechtkomt.
```

### eu-reach-regulation-1907-2006 p-6ad8524fd6d2f9c172137e73 (context by lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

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


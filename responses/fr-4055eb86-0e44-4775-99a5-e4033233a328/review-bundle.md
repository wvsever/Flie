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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at eb5a4a524b5f0e6818b1010846ee19e33c2511f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at eb5a4a524b5f0e6818b1010846ee19e33c2511f8"
 }
]
```

## lk-0d08cc17-fde0-411d-aa8b-7554d7f0c83e

- inputSha256: `602733060d8b6b3ba4ef7f068d351567f2504f3b5a55b8798e87571951b7552b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context), eu-reach-regulation-1907-2006/p-4f617aa86353f6ff4884692a (cited), eu-reach-regulation-1907-2006/p-4a30529ddeccbbec885d2272 (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d08cc17-fde0-411d-aa8b-7554d7f0c83e","kind":"definition","title":"REACH producer of an article","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4f617aa86353f6ff4884692a","quote":"„producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Actor assessing supply-chain role","evidenceIds":["e1"]},"action":{"text":"Treat a natural or legal person producing or assembling an article in the Community as its producer.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-06-01","evidenceIds":["e1","e2"],"note":"Art. 3(4) is in Title I of REACH, which is not among the titles with a later start in Art. 141(2) and (4), so it applies from the entry into force on 1 June 2007 (Art. 141(1)). The archived consolidated version shows no later amendment of the quoted text. The duties that use this definition start with their own titles, some from 1 June 2008 or later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a

- inputSha256: `2b9b9fa371ff631f6c38f7cff780490b268e68405f943c7b8dfea76f85423eb4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e5eba2ac8f73340b35fe4a69 (context), eu-reach-regulation-1907-2006/p-3ab8c8c096a20fac97f8fd66 (cited), eu-reach-regulation-1907-2006/p-e571e655b5e613a0a76d0342 (context), eu-reach-regulation-1907-2006/p-687c240e00982f442c81be8f (context), eu-reach-regulation-1907-2006/p-f4a2eef3daa1605daeeef493 (cited), eu-reach-regulation-1907-2006/p-190658e8f7d7a0c97aad37f7 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (cited), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (cited), eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context), eu-reach-regulation-1907-2006/p-e218e4b87ff9747589439e4e (context), eu-reach-regulation-1907-2006/p-d71506be484c3e8124b2382f (cited), eu-reach-regulation-1907-2006/p-e520974aedb1bdbbfd02197a (cited), eu-reach-regulation-1907-2006/p-4d14e1ce149b75435d1f1fdd (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-clp-regulation-1272-2008/p-0acc38704defda54fd3b3b91 (context), eu-clp-regulation-1272-2008/p-74e0b7419f9ac97e44b983ec (cited), eu-clp-regulation-1272-2008/p-7dfc92e69611676889ba8c07 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a","kind":"obligation","title":"REACH Article 37(7) — downstream-user chemical safety report maintenance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ab8c8c096a20fac97f8fd66","quote":"Downstreamgebruikers zorgen ervoor dat hun chemischeveiligheidsrapporten steeds worden bijgewerkt en beschikbaar zijn."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4a2eef3daa1605daeeef493","quote":"Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"Vrijgesteld van de titels II, V en VI zijn:\na)\nde in bijlage IV opgenomen stoffen"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"de onder bijlage V vallende stoffen, omdat registratie van deze stoffen ongeschikt of onnodig wordt geacht"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b1dde55bfca38f7c8047a24c","quote":"overeenkomstig titel II geregistreerde stoffen, als zodanig of in ►M3 mengsels ◄ , die uit de Gemeenschap worden uitgevoerd door een actor in de toeleveringsketen en in de Gemeenschap worden wederingevoerd door dezelfde of een andere actor in dezelfde toeleveringsketen die aantoont:"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b1dde55bfca38f7c8047a24c","quote":"stoffen, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, die zijn geregistreerd overeenkomstig titel II en die in de Gemeenschap worden teruggewonnen indien:"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d71506be484c3e8124b2382f","quote":"10. De volgende stoffen, indien zij niet chemisch worden gewijzigd:"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e520974aedb1bdbbfd02197a","quote":"Vloeibaar petroleumgas, aardgascondensaat, procesgassen en componenten daarvan, cokes, cementklinker, magnesia."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"De bepalingen van de titels II, V, VI en VII zijn niet van toepassing voor zover een stof wordt gebruikt:"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-74e0b7419f9ac97e44b983ec","quote":"Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:"},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d71506be484c3e8124b2382f","quote":"2. Stoffen die ontstaan bij een chemische reactie die optreedt als gevolg van de opslag van een andere stof, een ander ►M3 mengsel ◄ of een ander voorwerp."},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 987/2008 VAN DE COMMISSIE van 8 oktober 2008\nL 268\n14\n9.10.2008"},{"id":"e16","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user with a chemical safety report.","evidenceIds":["e1"]},"action":{"text":"Maintain up-to-date and available chemical safety reports.","evidenceIds":["e1"]},"conditions":[{"text":"A downstream-user chemical safety report exists.","evidenceIds":["e1"]}],"exceptions":[{"text":"Title V, and so art. 37, does not apply to substances of Annex IV and substances covered by Annex V (art. 2(7)(a) and (b)). Annex V, point 10, names among others cement clinker and liquefied petroleum gas, if not chemically modified.","evidenceIds":["e3","e4","e7","e8"]},{"text":"The same exemption covers registered substances that are exported and re-imported in the same supply chain, and registered substances recovered in the Union, each under the conditions of art. 2(7)(c) and (d).","evidenceIds":["e5","e6"]},{"text":"Title V also does not apply to a substance as far as it is used in medicines, food or feed (art. 2(5)).","evidenceIds":["e9"]}],"timing":[{"text":"The requirements of art. 37 must be met within twelve months after receiving a registration number that the supplier communicates in a safety data sheet (art. 39(1)).","evidenceIds":["e2"]}],"limitations":["Article 37(4) determines whether a report is required; do not infer every downstream user must prepare one.","LR5 improvement 2026-12-26: the starting period of art. 39(1) added.","The exemptions concern Title V only. The rules on safety data sheets (Title IV) and the law on chemical agents at work are separate and were not read for this record.","LR5 improvement 2026-12-26: the exemptions of art. 2(5) and (7) from Title V added.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e1","e5","e6","e10","e11","e12","e13","e14","e15","e16"],"note":"Latest start among the parts: the word \"mixtures\" in REACH Art. 2(7), used here for the exceptions, which Art. 57 of Regulation (EC) No 1272/2008 put in place of \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62 of that regulation). Title V, with Art. 37(7) and 39, applies since 1 June 2008 (Art. 141(2)); the duty itself shows no later amendment. Annexes IV and V were replaced by Regulation (EC) No 987/2008, published on 9 October 2008; its start clause is not archived, but the consolidated text shows Regulation (EC) No 1272/2008 changing words in that new Annex V, so it is read as already in force by this date. Under Art. 39(1) the twelve months run separately for each registration number received."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d

- inputSha256: `2b04cd8a2954d344c4854d17c69ec04197d439da094bd816426c8518859e5980`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e5eba2ac8f73340b35fe4a69 (context), eu-reach-regulation-1907-2006/p-3ab8c8c096a20fac97f8fd66 (cited), eu-reach-regulation-1907-2006/p-e571e655b5e613a0a76d0342 (context), eu-reach-regulation-1907-2006/p-687c240e00982f442c81be8f (context), eu-reach-regulation-1907-2006/p-f4a2eef3daa1605daeeef493 (cited), eu-reach-regulation-1907-2006/p-190658e8f7d7a0c97aad37f7 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (cited), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (cited), eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context), eu-reach-regulation-1907-2006/p-e218e4b87ff9747589439e4e (context), eu-reach-regulation-1907-2006/p-d71506be484c3e8124b2382f (cited), eu-reach-regulation-1907-2006/p-e520974aedb1bdbbfd02197a (cited), eu-reach-regulation-1907-2006/p-4d14e1ce149b75435d1f1fdd (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-clp-regulation-1272-2008/p-0acc38704defda54fd3b3b91 (context), eu-clp-regulation-1272-2008/p-74e0b7419f9ac97e44b983ec (cited), eu-clp-regulation-1272-2008/p-7dfc92e69611676889ba8c07 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d","kind":"obligation","title":"REACH Article 37(5) — downstream-user risk-management measures","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ab8c8c096a20fac97f8fd66","quote":"Door elke downstreamgebruiker worden passende maatregelen vastgesteld, toegepast en, indien passend, aanbevolen om de risico's afdoende te beheersen die zijn vastgesteld in:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ab8c8c096a20fac97f8fd66","quote":"de aan hem verstrekte veiligheidsinformatiebladen; of"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ab8c8c096a20fac97f8fd66","quote":"zijn eigen chemischeveiligheidsbeoordeling;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ab8c8c096a20fac97f8fd66","quote":"enige informatie over risicobeheersmaatregelen die hem overeenkomstig artikel 32 is verstrekt."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4a2eef3daa1605daeeef493","quote":"Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"Vrijgesteld van de titels II, V en VI zijn:\na)\nde in bijlage IV opgenomen stoffen"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"de onder bijlage V vallende stoffen, omdat registratie van deze stoffen ongeschikt of onnodig wordt geacht"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b1dde55bfca38f7c8047a24c","quote":"overeenkomstig titel II geregistreerde stoffen, als zodanig of in ►M3 mengsels ◄ , die uit de Gemeenschap worden uitgevoerd door een actor in de toeleveringsketen en in de Gemeenschap worden wederingevoerd door dezelfde of een andere actor in dezelfde toeleveringsketen die aantoont:"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b1dde55bfca38f7c8047a24c","quote":"stoffen, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, die zijn geregistreerd overeenkomstig titel II en die in de Gemeenschap worden teruggewonnen indien:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d71506be484c3e8124b2382f","quote":"10. De volgende stoffen, indien zij niet chemisch worden gewijzigd:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e520974aedb1bdbbfd02197a","quote":"Vloeibaar petroleumgas, aardgascondensaat, procesgassen en componenten daarvan, cokes, cementklinker, magnesia."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"De bepalingen van de titels II, V, VI en VII zijn niet van toepassing voor zover een stof wordt gebruikt:"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-74e0b7419f9ac97e44b983ec","quote":"Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:"},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e16","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e17","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d71506be484c3e8124b2382f","quote":"2. Stoffen die ontstaan bij een chemische reactie die optreedt als gevolg van de opslag van een andere stof, een ander ►M3 mengsel ◄ of een ander voorwerp."},{"id":"e18","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 987/2008 VAN DE COMMISSIE van 8 oktober 2008\nL 268\n14\n9.10.2008"},{"id":"e19","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Identify and apply appropriate risk-management measures and recommend them where appropriate to control the identified risks adequately.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Risks identified in supplied safety data sheets, own chemical safety assessment, or Article 32 information.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Title V, and so art. 37, does not apply to substances of Annex IV and substances covered by Annex V (art. 2(7)(a) and (b)). Annex V, point 10, names among others cement clinker and liquefied petroleum gas, if not chemically modified.","evidenceIds":["e6","e7","e10","e11"]},{"text":"The same exemption covers registered substances that are exported and re-imported in the same supply chain, and registered substances recovered in the Union, each under the conditions of art. 2(7)(c) and (d).","evidenceIds":["e8","e9"]},{"text":"Title V also does not apply to a substance as far as it is used in medicines, food or feed (art. 2(5)).","evidenceIds":["e12"]}],"timing":[{"text":"Within twelve months after receiving a registration number that the supplier communicates in a safety data sheet (art. 39(1)). Rules on chemical agents at work may ask for measures earlier; they were not read for this record.","evidenceIds":["e5"]}],"limitations":["Specific risk management is substance, use and exposure dependent; the proposition does not replace a workplace risk assessment.","LR5 improvement 2026-12-26: the starting period of art. 39(1) added.","The exemptions concern Title V only. The rules on safety data sheets (Title IV) and the law on chemical agents at work are separate and were not read for this record.","LR5 improvement 2026-12-26: the exemptions of art. 2(5) and (7) from Title V added.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e1","e8","e9","e13","e14","e15","e16","e17","e18","e19"],"note":"Latest start among the parts: the word \"mixtures\" in REACH Art. 2(7), used here for the exceptions, which Art. 57 of Regulation (EC) No 1272/2008 put in place of \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62 of that regulation). Title V, with Art. 37(5) and 39, applies since 1 June 2008 (Art. 141(2)); the duty itself shows no later amendment. Annexes IV and V were replaced by Regulation (EC) No 987/2008, published on 9 October 2008; its start clause is not archived, but the consolidated text shows Regulation (EC) No 1272/2008 changing words in that new Annex V, so it is read as already in force by this date. Under Art. 39(1) the twelve months run separately for each registration number received."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9

- inputSha256: `8beb4c3a2653e46b3f122a04b2e96c1a7c11c720289d2e36232c6251b2294435`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a902922af71ad1e23f99c848 (context), eu-reach-regulation-1907-2006/p-773fac9bd20bf4bbeb911b74 (cited), eu-reach-regulation-1907-2006/p-e5eba2ac8f73340b35fe4a69 (context), eu-clp-regulation-1272-2008/p-0acc38704defda54fd3b3b91 (context), eu-clp-regulation-1272-2008/p-74e0b7419f9ac97e44b983ec (cited), eu-clp-regulation-1272-2008/p-7dfc92e69611676889ba8c07 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9","kind":"obligation","title":"REACH Article 36(1) — retain compliance information for ten years","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-773fac9bd20bf4bbeb911b74","quote":"Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-773fac9bd20bf4bbeb911b74","quote":"voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-74e0b7419f9ac97e44b983ec","quote":"Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Manufacturer, importer, downstream user or distributor.","evidenceIds":["e1","e2"]},"action":{"text":"Collect and keep information needed to comply with REACH available.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Last manufacture, import, supply or use of the substance or mixture.","evidenceIds":["e1","e2"]}],"timing":[{"text":"At least ten years following the last relevant activity.","evidenceIds":["e1","e2"]}],"limitations":["Not a general retention period for every business document or personal record. Determine the relevant last activity and documents; Article 36(2) addresses transfers and cessation.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e1","e3","e4","e5","e6","e7"],"note":"Latest start among the parts: the word \"mixture\" in REACH Art. 36(1), which Art. 57 of Regulation (EC) No 1272/2008 put in place of \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62 of that regulation). Title IV is not among the titles with a later start in Art. 141(2) and (4) and applies since the entry into force on 1 June 2007 (Art. 141(1)) with the earlier word."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08

- inputSha256: `f76999e093bf3edfed0e5201982471357dad02c21cdf5baf25bb455b86cc2fbd`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08","kind":"obligation","title":"CLP Article 28(3): precautionary statement count","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Supplier selecting precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Limit label precautionary statements to six unless more are needed to indicate the nature and severity of hazards.","evidenceIds":["e1"]},"exceptions":[{"text":"More than six where required to indicate nature and severity.","evidenceIds":["e1"]}],"limitations":["Do not apply as a truncation rule to an SDS or workplace instructions.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. Art. 28 is in Title III. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a

- inputSha256: `0e129a019bed85d26bffbf3e783c79e26427900a9536469175d6fea24f728f29`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f9b3eb0890d6a4a2a93ecf00 (context), eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (cited), eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-d684eb7d2340880b6f00503e (context), eu-clp-amending-regulation-2024-2865/p-b9791d4fe172feaaaaeb141d (cited), eu-clp-amending-regulation-2024-2865/p-798fbb772084a84090a9af02 (context), eu-clp-amending-regulation-2024-2865/p-aba26ade3d73dcc6e97f1073 (context), eu-clp-amending-regulation-2024-2865/p-f18e773a77747da7872d898c (cited), eu-clp-amending-regulation-2024-2865/p-7fec5d892258da049f861fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a","kind":"obligation","title":"CLP Article 34 bis(1)–(2): physical label and digital-only exception","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cddf77ba4b912b95d2d944b5","quote":"De in artikel 17 bedoelde etiketteringselementen voor stoffen en mengsels worden verstrekt op een etiket in fysieke vorm (“fysiek etiket”)."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cddf77ba4b912b95d2d944b5","quote":"In afwijking van lid 1 is het leveranciers toegestaan de in punt 1.6 van bijlage I vermelde etiketteringselementen uitsluitend op een digitaal etiket te verstrekken."},{"id":"e3","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e4","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-b9791d4fe172feaaaaeb141d","quote":"17)\naan titel III wordt het volgende hoofdstuk toegevoegd:"},{"id":"e5","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-f18e773a77747da7872d898c","quote":"11)\nhet volgende punt wordt toegevoegd:\n“1.6. Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt\nAanvullende informatie zoals bedoeld in artikel 25, lid 3.”"}],"actor":{"text":"Suppliers responsible for labels.","evidenceIds":["e1","e2"]},"action":{"text":"Provide Article 17 elements on physical labels; digital labels may supplement them.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Only Annex I point 1.6 elements may be provided solely digitally under this exception.","evidenceIds":["e1","e2"]}],"limitations":["Verify amended application dates and Annex I 1.6; never treat an internal QR link as replacement for all physical labels.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e3","e4","e5"],"note":"Chapter 3 of Title III (Art. 34 bis and 34 ter) was added to Regulation (EC) No 1272/2008 by Art. 1, point 17, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2) of that regulation). Regulation (EU) 2025/2439 replaced that paragraph but kept the date for point 17. Annex I, point 1.6, which names the elements that may be digital only (the supplementary information of Art. 25(3)), starts on the same day (Annex I, point 11). The duty to put a label on the packaging is older; this record holds the wording on physical and digital labels."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b

- inputSha256: `7d51d692b6bd971d8dfae2a0e22984250d37999d90fd86cc2b32fcffc23dbcc1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f9b3eb0890d6a4a2a93ecf00 (context), eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (cited), eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-d684eb7d2340880b6f00503e (context), eu-clp-amending-regulation-2024-2865/p-b9791d4fe172feaaaaeb141d (cited), eu-clp-amending-regulation-2024-2865/p-798fbb772084a84090a9af02 (context), eu-clp-amending-regulation-2024-2865/p-aba26ade3d73dcc6e97f1073 (context), eu-clp-amending-regulation-2024-2865/p-f18e773a77747da7872d898c (cited), eu-clp-amending-regulation-2024-2865/p-7fec5d892258da049f861fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b","kind":"obligation","title":"CLP Article 34 bis(2): alternative free supply of digital-only label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cddf77ba4b912b95d2d944b5","quote":"Indien de in punt 1.6 van bijlage I vermelde etiketteringselementen uitsluitend op een digitaal etiket worden verstrekt, verstrekken leveranciers die etiketteringselementen op mondeling of schriftelijk verzoek of, wanneer het digitale etiket tijdelijk niet beschikbaar is op het moment van aankoop van de stof of het mengsel, op alternatieve wijze."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cddf77ba4b912b95d2d944b5","quote":"De leveranciers verstrekken deze elementen onafhankelijk van een aankoop en kosteloos."},{"id":"e3","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e4","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-b9791d4fe172feaaaaeb141d","quote":"17)\naan titel III wordt het volgende hoofdstuk toegevoegd:"},{"id":"e5","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-f18e773a77747da7872d898c","quote":"11)\nhet volgende punt wordt toegevoegd:\n“1.6. Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt\nAanvullende informatie zoals bedoeld in artikel 25, lid 3.”"}],"actor":{"text":"Suppliers using permitted digital-only label elements.","evidenceIds":["e1","e2"]},"action":{"text":"Provide the elements on oral or written request or alternatively when unavailable at purchase; free and independent of purchase.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Annex I point 1.6 elements provided exclusively on digital label.","evidenceIds":["e1","e2"]}],"limitations":["Verify application dates and complete scope.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e3","e4","e5"],"note":"Chapter 3 of Title III (Art. 34 bis and 34 ter) was added to Regulation (EC) No 1272/2008 by Art. 1, point 17, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2) of that regulation). Regulation (EU) 2025/2439 replaced that paragraph but kept the date for point 17. Annex I, point 1.6, which names the elements that may be digital only, starts on the same day (Annex I, point 11)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c

- inputSha256: `85021eabbb8ae538cafd36f7fbe4f0c36d68c2ee681cb53c50335ec465536aee`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (context), eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (cited), eu-clp-regulation-1272-2008/p-db6da452ef5227c804e3cd62 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-d684eb7d2340880b6f00503e (context), eu-clp-amending-regulation-2024-2865/p-b9791d4fe172feaaaaeb141d (cited), eu-clp-amending-regulation-2024-2865/p-798fbb772084a84090a9af02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c","kind":"obligation","title":"CLP Article 34 ter(1)(a)–(d): digital label availability and access","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"alle in artikel 17, lid 1, bedoelde etiketteringselementen worden tezamen op één plaats en gescheiden van andere informatie verstrekt;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"de informatie op het digitale etiket is doorzoekbaar;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"de informatie op het digitale etiket is toegankelijk voor alle gebruikers in de Unie en blijft toegankelijk voor een periode van ten minste tien jaar of voor een langere periode indien vereist krachtens andere Uniewetgeving;"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"het digitale etiket is gratis toegankelijk, zonder verplichte registratie en zonder dat het nodig is om toepassingen te downloaden of installeren of een wachtwoord te verstrekken;"},{"id":"e5","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e6","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-b9791d4fe172feaaaaeb141d","quote":"17)\naan titel III wordt het volgende hoofdstuk toegevoegd:"}],"actor":{"text":"Supplier affixing the data carrier under Article 31(1 bis).","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Provide grouped, searchable and freely accessible digital label information without registration, download, installation or password.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Accessible at least ten years, or longer where other EU law requires.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Verify application dates; separate public statutory label access from authenticated internal inventories.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e5","e6"],"note":"Chapter 3 of Title III (Art. 34 bis and 34 ter) was added to Regulation (EC) No 1272/2008 by Art. 1, point 17, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2) of that regulation). Regulation (EU) 2025/2439 replaced that paragraph but kept the date for point 17. Art. 34 ter(1) points to Art. 31(1 bis) for the data carrier; in the archived text the rule on the data carrier stands in Art. 31(1 ter), which starts on the same day (point 15(b))."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d

- inputSha256: `5a7194b2f43fdb1bab9f650b141915b9215fb9ff386a8f197da73d12dcaa6695`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (context), eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (cited), eu-clp-regulation-1272-2008/p-db6da452ef5227c804e3cd62 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-d684eb7d2340880b6f00503e (context), eu-clp-amending-regulation-2024-2865/p-b9791d4fe172feaaaaeb141d (cited), eu-clp-amending-regulation-2024-2865/p-798fbb772084a84090a9af02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d","kind":"obligation","title":"CLP Article 34 ter(1)(e)–(h): digital label usability","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"de informatie op het digitale etiket wordt zodanig gepresenteerd dat ook rekening wordt gehouden met de behoeften van kwetsbare groepen en de nodige aanpassingen worden zo nodig ondersteund om de toegang tot de informatie voor die groepen te vergemakkelijken;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"de informatie op het digitale etiket is toegankelijk met niet meer dan twee klikken;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"het digitale etiket is toegankelijk via algemeen gangbare digitale technologieën en is compatibel met alle belangrijke besturingssystemen en browsers;"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"als de informatie op het digitale etiket in meer dan één taal toegankelijk is, mag de taalkeuze niet afhankelijk zijn van de geografische locatie waar toegang wordt verkregen tot die informatie."},{"id":"e5","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e6","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-b9791d4fe172feaaaaeb141d","quote":"17)\naan titel III wordt het volgende hoofdstuk toegevoegd:"}],"actor":{"text":"Supplier providing digital label via Article 31(1 bis) data carrier.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Support vulnerable users, at most two clicks, common technologies and major OS/browser compatibility, and non-geographic language selection when multilingual.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Verify application dates and technical delegated acts; this is a statutory label context, not every Flie page.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e5","e6"],"note":"Chapter 3 of Title III (Art. 34 bis and 34 ter) was added to Regulation (EC) No 1272/2008 by Art. 1, point 17, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2) of that regulation). Regulation (EU) 2025/2439 replaced that paragraph but kept the date for point 17. Art. 34 ter(1) points to Art. 31(1 bis) for the data carrier; in the archived text the rule on the data carrier stands in Art. 31(1 ter), which starts on the same day (point 15(b))."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e

- inputSha256: `e3e25d8a5579e7ddc1b2c352220da5326f6fbb7f8d419bb61ed47ad0399d43fe`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cddf77ba4b912b95d2d944b5 (context), eu-clp-regulation-1272-2008/p-a0ce4b941fde327e1fb87392 (cited), eu-clp-regulation-1272-2008/p-db6da452ef5227c804e3cd62 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-d684eb7d2340880b6f00503e (context), eu-clp-amending-regulation-2024-2865/p-b9791d4fe172feaaaaeb141d (cited), eu-clp-amending-regulation-2024-2865/p-798fbb772084a84090a9af02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e","kind":"prohibition","title":"CLP Article 34 ter(2): digital label usage tracking","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0ce4b941fde327e1fb87392","quote":"Het is verboden gebruiksinformatie te traceren, te analyseren of te gebruiken voor doeleinden die verder gaan dan wat absoluut noodzakelijk is voor het verstrekken van digitale etikettering."},{"id":"e2","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e3","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-b9791d4fe172feaaaaeb141d","quote":"17)\naan titel III wordt het volgende hoofdstuk toegevoegd:"}],"actor":{"text":"Provider of digital labelling under Article 34 ter.","evidenceIds":["e1"]},"action":{"text":"Do not track, analyse or use usage information beyond what is absolutely necessary to provide digital labelling.","evidenceIds":["e1"]},"limitations":["Verify application dates and GDPR separately; avoid advertising or unnecessary analytics on statutory digital label pages.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Chapter 3 of Title III (Art. 34 bis and 34 ter) was added to Regulation (EC) No 1272/2008 by Art. 1, point 17, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2) of that regulation). Regulation (EU) 2025/2439 replaced that paragraph but kept the date for point 17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10

- inputSha256: `5392269d747dd198970eed4696ac6f974276f75a865d9ae7cc28104e659e9aeb`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4c4dc9f1932df812beb3db24 (context), eu-clp-regulation-1272-2008/p-6ead6c1fb244c1365c4f8521 (cited), eu-clp-regulation-1272-2008/p-148d3023ea0bafbfadc6bcdd (context), eu-clp-amending-regulation-2024-2865/p-e8793fbbb9c412c4f7a2b92f (context), eu-clp-amending-regulation-2024-2865/p-6d52d21cf001bf1fdaa63a06 (cited), eu-clp-amending-regulation-2024-2865/p-a8589b7fbd805958edf1bbc0 (context), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (cited), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-amending-regulation-2024-2865/p-ff3dc2758b2e89e59e3a1b4d (context), eu-clp-amending-regulation-2024-2865/p-aab2b6133e0c532300a4c269 (cited), eu-clp-amending-regulation-2024-2865/p-368806ab09130b7079048d3d (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10","kind":"obligation","title":"CLP Article 37(6): new information affecting harmonised classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6ead6c1fb244c1365c4f8521","quote":"Fabrikanten, importeurs en downstreamgebruikers die over nieuwe informatie beschikken die tot een wijziging kan leiden van de geharmoniseerde indeling en etikettering van stoffen in deel 3 van bijlage VI dienen bij de bevoegde instantie in een van de lidstaten waar de stoffen in de handel zijn gebracht een voorstel in overeenkomstig lid 2, tweede alinea."},{"id":"e2","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-6d52d21cf001bf1fdaa63a06","quote":"1. Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a18ed797936fc5af00a04180","quote":"►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024"},{"id":"e4","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-aab2b6133e0c532300a4c269","quote":"de leden 5 en 6 worden vervangen door:"},{"id":"e5","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e6","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027.”"},{"id":"e7","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“3 bis. Artikel 1, punten 14, 15, punt c), 26 en 27, bijlage I, punten 2 en 3, en bijlage II, punt 2, zijn van toepassing met ingang van 1 januari 2028.”"}],"actor":{"text":"Manufacturers, importers and downstream users holding relevant new information.","evidenceIds":["e1"]},"action":{"text":"Submit a proposal under Article 37(2), second subparagraph, to a competent authority of a Member State where substances were marketed.","evidenceIds":["e1"]},"conditions":[{"text":"New information could change harmonised Annex VI Part 3 classification and labelling.","evidenceIds":["e1"]}],"limitations":["Distinguish scientific evidence from incident records; specialist assessment needed.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-10","evidenceIds":["e2","e3","e4","e5","e6","e7"],"note":"Entry into force of Regulation (EU) 2024/2865, whose Art. 1, point 20, replaced Art. 37(5) and (6) of Regulation (EC) No 1272/2008. The day is calculated: the twentieth day after publication on 20 November 2024 (Art. 2(1)). Point 20 is not in the lists of points that apply later (Art. 2(2), (3) and (3 bis), as replaced or inserted by Regulation (EU) 2025/2439). Art. 37 is in Title V, which Art. 62 does not postpone; an earlier wording of paragraph 6 may have applied before, but it is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8ea88a39-7eac-49e1-9d25-9b893cc36454

- inputSha256: `7f27b82fe63550bac2bd709f220b4af7bb6039753baeb47d2811d74875bd4910`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (context), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (cited), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (context), eu-reach-regulation-1907-2006/p-5c774e9eb0cca676d0ee45b2 (context), eu-reach-regulation-1907-2006/p-f6698efb2b55f2c6fd4b81b8 (cited), eu-reach-regulation-1907-2006/p-cb0d2a5265baea2ab6c87e20 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-e218e4b87ff9747589439e4e (context), eu-reach-regulation-1907-2006/p-d71506be484c3e8124b2382f (cited), eu-reach-regulation-1907-2006/p-e520974aedb1bdbbfd02197a (context), eu-clp-regulation-1272-2008/p-0acc38704defda54fd3b3b91 (context), eu-clp-regulation-1272-2008/p-74e0b7419f9ac97e44b983ec (cited), eu-clp-regulation-1272-2008/p-7dfc92e69611676889ba8c07 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ea88a39-7eac-49e1-9d25-9b893cc36454","kind":"exception","title":"REACH Annex IV substance exemption","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"Vrijgesteld van de titels II, V en VI zijn:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"de in bijlage IV opgenomen stoffen, omdat vanwege hun intrinsieke eigenschappen de risico's die ze veroorzaken op grond van toereikende informatie minimaal worden geacht;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f6698efb2b55f2c6fd4b81b8","quote":"▼M2\nBIJLAGE IV\nVRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER a)"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 987/2008 VAN DE COMMISSIE van 8 oktober 2008\nL 268\n14\n9.10.2008"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d71506be484c3e8124b2382f","quote":"2. Stoffen die ontstaan bij een chemische reactie die optreedt als gevolg van de opslag van een andere stof, een ander ►M3 mengsel ◄ of een ander voorwerp."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-74e0b7419f9ac97e44b983ec","quote":"Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Actor assessing registration and evaluation scope for Annex IV substances","evidenceIds":["e1","e2"]},"action":{"text":"Titles II, V and VI do not apply to listed Annex IV substances, subject to verifying identity and scope.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Substance listed in Annex IV.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Cautious date for the exemption with the present list of Annex IV. Art. 2(7)(a) of REACH itself shows no later amendment, and Titles II, V and VI, from which it exempts, apply since 1 June 2008 (Art. 141(2)), so the exemption already had effect from then with the earlier list. Regulation (EC) No 987/2008, published on 9 October 2008, replaced Annexes IV and V. Its start clause is not archived, but the consolidated text shows Regulation (EC) No 1272/2008 changing words in the new Annex V, so the replacement is read as already in force when that regulation entered into force. That day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f

- inputSha256: `4bcb8d9ee37828423cecb259f95914136ea493cea8b8c511cc7cb4985fcf86fd`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-db1344ddf3a428cd05580779 (context), eu-reach-regulation-1907-2006/p-a902922af71ad1e23f99c848 (cited), eu-reach-regulation-1907-2006/p-773fac9bd20bf4bbeb911b74 (context), eu-clp-regulation-1272-2008/p-0acc38704defda54fd3b3b91 (context), eu-clp-regulation-1272-2008/p-74e0b7419f9ac97e44b983ec (cited), eu-clp-regulation-1272-2008/p-7dfc92e69611676889ba8c07 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f","kind":"obligation","title":"REACH Article 35 — employee access to chemical safety information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a902922af71ad1e23f99c848","quote":"Werknemers en hun vertegenwoordigers krijgen van hun werkgever toegang tot de overeenkomstig de artikelen 31 en 32 verstrekte informatie over de stoffen of"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a902922af71ad1e23f99c848","quote":"die zij bij hun werk gebruiken of waaraan zij bij hun werk kunnen worden blootgesteld."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-74e0b7419f9ac97e44b983ec","quote":"Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Employer.","evidenceIds":["e1","e2"]},"action":{"text":"Give workers and their representatives access to information supplied under Articles 31 and 32.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Substances or mixtures used by workers or to which they may be exposed at work.","evidenceIds":["e1","e2"]}],"limitations":["Article 35 does not prescribe a particular software portal or communication format. Check Belgian workplace information and training duties independently.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e1","e3","e4","e5","e6","e7"],"note":"Latest start among the parts: the word \"mixtures\" in REACH Art. 35, which Art. 57 of Regulation (EC) No 1272/2008 put in place of \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62 of that regulation). Title IV is not among the titles with a later start in Art. 141(2) and (4) and applies since the entry into force on 1 June 2007 (Art. 141(1)) with the earlier word. The content of the information under Arts. 31 and 32, to which the rule refers, was amended later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a0e931a9-797c-4080-8aa1-289a836b9dc2

- inputSha256: `ecce4e228dd181b73c95534d3187672ef98927c45c1520e1088e374c986502a6`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-4cc2465851bc3481408dccbf (cited), eu-ai-act-regulation-2024-1689/p-8b57b06bbb8864f1a33f2266 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0e931a9-797c-4080-8aa1-289a836b9dc2","kind":"deadline","title":"AI Act Article 113: staged high-risk application dates","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4cc2465851bc3481408dccbf","quote":"02024R1689 — NL — 27.07.2026 — 001.001"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4cc2465851bc3481408dccbf","quote":"24.7.2026"}],"actor":{"text":"Operators subject to the relevant Chapter III sections.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Distinguish the two high-risk categories when applying Chapter III sections 1–3.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Article 6(2)/Annex III versus Article 6(1)/Annex I classification.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Article 6(5) excluded from this schedule.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"2 December 2027 for Annex III systems; 2 August 2028 for Annex I systems.","evidenceIds":["e1","e2","e3"]}],"limitations":["Not a blanket postponement; verify Article 6, Article 113 and other dates.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-27","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of this timetable, not of the high-risk rules. Those rules are not yet applicable: they start on 2 December 2027 and 2 August 2028, as the record says. The timetable is in Article 113, third paragraph, point (c), of Regulation (EU) 2024/1689 (AI Act), in the wording of Regulation (EU) 2026/1744 (Official Journal of 24 July 2026). The archived consolidated version that contains it is dated 27 July 2026. The entry-into-force article of the amending regulation is not archived, so the exact day rests on that consolidation date. An earlier timetable stood in Article 113 before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a25f1709-2c90-48a5-b773-9ca730bb2c08

- inputSha256: `feb06142c36397134cc84734227bbf50caed47cfd0ad72b069d2465a1031b5e7`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3cd9bb09d59659049b69704d (context), eu-clp-regulation-1272-2008/p-3b756b376540ea2314d4a727 (cited), eu-clp-regulation-1272-2008/p-533c4bf280d2c64e3ed39a0a (context), eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a25f1709-2c90-48a5-b773-9ca730bb2c08","kind":"reference","title":"CLP Article 59(2): REACH SDS on request for certain nonclassified mixtures","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3b756b376540ea2314d4a727","quote":"De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3b756b376540ea2314d4a727","quote":"een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3b756b376540ea2314d4a727","quote":"Verordening (EG) nr. 1907/2006 zal met ingang van 1 juni 2015 als volgt gewijzigd worden:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn."}],"actor":{"text":"Legal researcher tracing REACH Article 31(3).","evidenceIds":["e1","e2"]},"action":{"text":"Identify the historical amendment establishing SDS on request for specified nonclassified mixtures, including those containing a substance with an EU workplace exposure limit.","evidenceIds":["e1","e2"]},"limitations":["Check current REACH Article 31(3) and Annex II, including all alternatives; this historical amendment is not independently operative.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3","e4","e5"],"note":"Day on which Art. 59(2)(b) of Regulation (EC) No 1272/2008 put this wording in Art. 31(3) of REACH (Regulation (EC) No 1907/2006). The quoted text is original (mark B). The rule works through REACH; the archived REACH consolidation of 22 June 2026 still has the same introduction and point (c). Earlier wordings of Art. 31(3) applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a25f170a-2c90-48a5-b773-9ca730bb2c09

- inputSha256: `fcd8c2b9d88423a8f891d8b4d903f434dddb45786a433090ca16a02f6cef655f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3b756b376540ea2314d4a727 (cited), eu-clp-regulation-1272-2008/p-533c4bf280d2c64e3ed39a0a (cited), eu-clp-regulation-1272-2008/p-01117a3835d78b13debedc44 (context), eu-clp-regulation-1272-2008/p-3cd9bb09d59659049b69704d (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (context), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a25f170a-2c90-48a5-b773-9ca730bb2c09","kind":"reference","title":"CLP Article 59(2)(c): public-sale SDS request exception in REACH","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-533c4bf280d2c64e3ed39a0a","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3b756b376540ea2314d4a727","quote":"Verordening (EG) nr. 1907/2006 zal met ingang van 1 juni 2015 als volgt gewijzigd worden:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."}],"actor":{"text":"Legal researcher tracing REACH Article 31(4).","evidenceIds":["e1"]},"action":{"text":"Record historical public-sale SDS provision preserving requests by downstream users and distributors.","evidenceIds":["e1"]},"limitations":["Verify current REACH Article 31(4); distinguish professional users from consumers.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2","e3"],"note":"Day on which Art. 59(2)(c) of Regulation (EC) No 1272/2008 put this wording in Art. 31(4) of REACH (Regulation (EC) No 1907/2006). The quoted text is original (mark B). The rule works through REACH; the archived REACH consolidation of 22 June 2026 still has the same text. Earlier wordings of Art. 31(4) applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e

- inputSha256: `2dbfe1cd5bd7bdb9645e4819f80af6f75c3a5fc01180e337cb1bb80111a813b4`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7fa81318c8693592641c1c14 (context), eu-clp-regulation-1272-2008/p-868dfc31b3a11cf9e21e67c9 (cited), eu-clp-regulation-1272-2008/p-6ae08652bf14fa74f23b7ef7 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e","kind":"obligation","title":"CLP Annex I 1.3.4: qualifying massive metal and alloy SDS information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-868dfc31b3a11cf9e21e67c9","quote":"Voor metalen in massieve vorm, legeringen, mengsels die polymeren bevatten en mengsels die elastomeren bevatten, is op grond van deze bijlage geen etiket vereist indien zij, ondanks hun indeling als gevaarlijk overeenkomstig de criteria van deze bijlage, in de vorm waarin ze op de markt worden gebracht geen gevaar opleveren voor de gezondheid van de mens bij inademing, opname door de mond of contact met de huid, en evenmin een gevaar voor het aquatisch milieu vormen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-868dfc31b3a11cf9e21e67c9","quote":"In plaats daarvan verstrekt de leverancier deze informatie via het veiligheidsinformatieblad aan downstreamgebruikers en distributeurs."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Supplier of qualifying metals, alloys, polymer or elastomer mixtures.","evidenceIds":["e1","e2"]},"action":{"text":"Provide information via SDS to downstream users and distributors when the specific label exception applies.","evidenceIds":["e1","e2"]},"conditions":[{"text":"All criteria in Annex I 1.3.4.1 met.","evidenceIds":["e1","e2"]}],"limitations":["No exemption from workplace risk assessment for welding, cutting, grinding or other use; verify product-specific facts.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. Annex I, point 1.3.4, holds the special labelling rule to which Art. 23(d), in Title III, refers. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a76e0e73-a69d-4506-b867-cdd7498e3539

- inputSha256: `6b30fc79b9cd012c667292d4358e913add59b36216adeeb7eddb511a00fa8e49`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f7d0ff5a24ec10770444ee74 (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (cited), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (context), eu-clp-regulation-1272-2008/p-0acc38704defda54fd3b3b91 (context), eu-clp-regulation-1272-2008/p-74e0b7419f9ac97e44b983ec (cited), eu-clp-regulation-1272-2008/p-7dfc92e69611676889ba8c07 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a76e0e73-a69d-4506-b867-cdd7498e3539","kind":"exception","title":"REACH art. 2(1) and (2): the regulation does not apply to radioactive substances under Directive 96/29/Euratom, substances under customs supervision that are not treated or processed and substances in temporary storage, a free zone or free warehouse for re-export or transit, non-isolated intermediates and the transport of dangerous substances; waste is not a substance, mixture or article","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"Deze verordening is niet van toepassing op:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, die onder douanetoezicht vallen, tenzij zij worden bewerkt of verwerkt"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"niet-geïsoleerde tussenproducten;\nd)\nhet vervoer van gevaarlijke stoffen en gevaarlijke stoffen in gevaarlijke ►M3 mengsels ◄ per spoor, over de weg, over de binnenwateren, over zee of door de lucht."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"zijn geen stof, ►M3 mengsel ◄ of voorwerp in de zin van artikel 3 van deze verordening."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"radioactieve stoffen die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"en stoffen die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-74e0b7419f9ac97e44b983ec","quote":"Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Whoever checks whether REACH applies to a substance, mixture or article.","evidenceIds":["e1"]},"action":{"text":"REACH does not apply to: (a) radioactive substances within the scope of Directive 96/29/Euratom; (b) substances under customs supervision that are not treated or processed, and substances in temporary storage, in a free zone or free warehouse for re-export, or in transit; (c) non-isolated intermediates; (d) the carriage of dangerous substances by rail, road, inland waterway, sea or air.","evidenceIds":["e1","e5","e2","e3","e6"]},"conditions":[{"text":"Waste as defined in Directive 2006/12/EC is not a substance, mixture or article within art. 3 (art. 2(2)).","evidenceIds":["e4"]}],"limitations":["Other partial exemptions of art. 2 (defence, food, medicines, recovered substances and others) are not listed here.","LR5 improvement 2026-12-26: the exclusions themselves stated instead of the opening words only.","Point (b) follows the word \"en\" of the Dutch text. That text does not make clear whether storage, a free zone or transit is a separate group or a further condition for substances under customs supervision; other language versions were not compared.","LR5 improvement 2026-12-26: the storage and transit part of the customs exclusion quoted and its ambiguity named.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e2","e7","e8","e9","e10","e11"],"note":"Latest start among the parts: the word \"mixture\" in REACH Art. 2(1) and (2), which Art. 57 of Regulation (EC) No 1272/2008 put in place of \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62 of that regulation). Title I, with Art. 2, applies since 1 June 2007 (Art. 141(1)) with the earlier word. The text still names Directives 96/29/Euratom and 2006/12/EC; how these references are read today is not in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a835d4a0-8022-449a-8ed9-a467a392c8ca

- inputSha256: `101876ac8e43b416f828a8035e8923a126c4dbe1dde0f1cce9e1a27244d7131e`
- dependencyDigests: `{"lk-4e5672d3-7448-40f4-b32e-bbf161a79925": "41d33bc4cd755d558bce9245e9133de935e2b6512de469df636cbb71b65e97b9"}`
- passages: eu-reach-regulation-1907-2006/p-7582e3a5f0b19f479ab1267d (context), eu-reach-regulation-1907-2006/p-dc516afe4f7de7e76e72c52f (cited), eu-reach-regulation-1907-2006/p-a550ce8357f434ea2b89d1fb (context), eu-reach-regulation-1907-2006/p-e2258beaf2a5a00bc8dfed6e (cited), eu-reach-regulation-1907-2006/p-206f542138676543217eb6a7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a835d4a0-8022-449a-8ed9-a467a392c8ca","kind":"obligation","title":"REACH article 7(2): notification of candidate-list substances in articles","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dc516afe4f7de7e76e72c52f","quote":"Een producent of importeur van voorwerpen dient overeenkomstig lid 4 van dit artikel aan het Agentschap informatie te doen toekomen indien een stof voldoet aan de criteria van artikel 57 en wordt geïdentificeerd overeenkomstig artikel 59, lid 1, en indien aan alle onderstaande voorwaarden is voldaan:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dc516afe4f7de7e76e72c52f","quote":"de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dc516afe4f7de7e76e72c52f","quote":"de stof is in een concentratie van meer dan 0,1 gewichtsprocent (g/g) in die voorwerpen aanwezig."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e2258beaf2a5a00bc8dfed6e","quote":"De leden 2, 3 en 4 zijn zes maanden na de identificatie van een stof overeenkomstig artikel 59, lid 1, van toepassing, vanaf 1 juni 2011."}],"actor":{"text":"Producer or importer of articles.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Notify ECHA under article 7(4) if the substance meets article 57 criteria, is identified under article 59(1), and both quantity and concentration conditions apply.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Both quantity and concentration conditions plus article 57 and article 59(1) identification; subject to paragraphs 3 and 6.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"More than 1 tonne per producer or importer per year and more than 0.1% w/w in the articles.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","The two exclusions are stated in lk-f9d028f2-4c91-4fa7-8fa4-b663de68b217 (paragraph 3, exposure can be excluded) and lk-2f648a0d-4c18-4af4-8b78-616cb65a7c44 (paragraph 6, already registered use).","LR5 improvement 2026-12-26: the records on paragraphs 3, 6 and 7 named.","Check the current consolidated REACH text and precise supply-chain role, six-month notification timing and prior-registration exemption. No executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-4e5672d3-7448-40f4-b32e-bbf161a79925","evidenceIds":["e1"],"note":"Paragraph 7: the notification duty applies from six months after identification."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-06-01","evidenceIds":["e1","e2","e3","e4"],"note":"Art. 7(7) of REACH: paragraphs 2, 3 and 4 apply from 1 June 2011, and for each substance only six months after it is identified under Art. 59(1). For a substance identified later the duty therefore starts later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a9bfbaef-f2c9-4ad3-985a-f051831eb005

- inputSha256: `5fc0c6cbdc5349e8a10a445ca17138e98cbc62dca8d18ad790c2b94074bc6990`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c92ec317992b1cb81a18a7f1 (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (cited), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9bfbaef-f2c9-4ad3-985a-f051831eb005","kind":"deadline","title":"REACH Article 66(1) — ECHA notification for upstream-authorised use","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-65f2623ec3dc20d2a28e8910","quote":"Downstreamgebruikers die een stof overeenkomstig artikel 56, lid 2, gebruiken, stellen het Agentschap daarvan binnen drie maanden na de eerste levering van de stof op de hoogte."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user using a substance pursuant to Article 56(2).","evidenceIds":["e1"]},"action":{"text":"Notify ECHA of the use.","evidenceIds":["e1"]},"conditions":[{"text":"Use relies on an authorisation granted to an actor earlier in the supply chain under Article 56(2).","evidenceIds":["e1"]}],"timing":[{"text":"Within three months after first delivery of the substance.","evidenceIds":["e1"]}],"limitations":["Verify the substance, upstream authorisation, authorised use, conditions and first-delivery date. Distinct from Article 38 reporting.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2"],"note":"Art. 66 is in Title VII of REACH, which applies since 1 June 2008 (Art. 141(2)). Art. 66(1) and Art. 56(2), to which it refers, carry no later amendment marker in the archived consolidation. The duty arises only once a substance is delivered for a use under an authorisation granted earlier in the supply chain."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b44bcebb-6061-454d-bfcc-83861c3240d7

- inputSha256: `98c4446c982f4aa1abcbbba99f3140d4ce8b99ed0954f31a048661904bc8918d`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b44bcebb-6061-454d-bfcc-83861c3240d7","kind":"definition","title":"REACH supplier of an article","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Actor assessing article supply-chain role","evidenceIds":["e1"]},"action":{"text":"Treat an article producer, importer, distributor or other supply-chain actor placing an article on the market as an article supplier.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-06-01","evidenceIds":["e1","e2"],"note":"Art. 3(33) is in Title I of REACH, which is not among the titles with a later start in Art. 141(2) and (4), so it applies from the entry into force on 1 June 2007 (Art. 141(1)). The archived consolidated version shows no later amendment of the quoted text. The duties that use this definition start with their own titles, some from 1 June 2008 or later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c34917c0-a8cb-4672-87db-137564bc8555

- inputSha256: `08f15a86e732b95c39fa48e0ab8f4ba86b2dc496ca55ccca2db4fad77ea4aae0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d551cd1f36c9232f749b1a78 (context), eu-reach-regulation-1907-2006/p-db1344ddf3a428cd05580779 (cited), eu-reach-regulation-1907-2006/p-a902922af71ad1e23f99c848 (context), eu-clp-regulation-1272-2008/p-0acc38704defda54fd3b3b91 (context), eu-clp-regulation-1272-2008/p-74e0b7419f9ac97e44b983ec (cited), eu-clp-regulation-1272-2008/p-7dfc92e69611676889ba8c07 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c34917c0-a8cb-4672-87db-137564bc8555","kind":"obligation","title":"REACH Article 34(a) — upstream communication of new hazard information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-db1344ddf3a428cd05580779","quote":"geven aan de vorige actor of distributeur in de toeleveringsketen de volgende informatie door:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-db1344ddf3a428cd05580779","quote":"nieuwe informatie over gevaarlijke eigenschappen, ongeacht het betrokken gebruik;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-db1344ddf3a428cd05580779","quote":"De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-db1344ddf3a428cd05580779","quote":"Alle actoren in de toeleveringsketen van een stof of ►M3 mengsel ◄"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-74e0b7419f9ac97e44b983ec","quote":"Verordening (EG) nr. 1907/2006 wordt vanaf de inwerkingtreding van deze verordening als volgt gewijzigd:"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Actor in a substance or mixture supply chain.","evidenceIds":["e1","e2"]},"action":{"text":"Communicate new hazardous-property information upstream to the previous actor or distributor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New information on hazardous properties, regardless of use.","evidenceIds":["e1","e2"]},{"text":"Distributors, who are not actors in the supply chain, must also pass this information on to the previous actor or distributor (last sentence of article 34).","evidenceIds":["e3"]}],"limitations":["Article 34(a) applies regardless of the use concerned; distinguish the narrower Article 34(b) duty.","LR5 improvement 2026-12-26: the duty of distributors added.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e4","e5","e6","e7","e8","e9"],"note":"Latest start among the parts: the word \"mixture\" in REACH Art. 34, which Art. 57 of Regulation (EC) No 1272/2008 put in place of \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62 of that regulation). Title IV is not among the titles with a later start in Art. 141(2) and (4) and applies since the entry into force on 1 June 2007 (Art. 141(1)) with the earlier word."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c632806f-6da2-4c0f-aa1d-02339c479a6d

- inputSha256: `f2e28f40beb89d243107edc3946e4d44b5c01ca052670d2f5efb7205905e83e2`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f70fd7dd5ed4571056025155 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (cited), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c632806f-6da2-4c0f-aa1d-02339c479a6d","kind":"definition","title":"REACH definition of use","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"Deze verordening treedt in werking op 1 juni 2007."}],"actor":{"text":"Actor assessing whether an activity constitutes use under REACH","evidenceIds":["e1"]},"action":{"text":"Treat processing, formulation, consumption, storage, keeping, treatment, filling, transfer between containers, mixing, article production and other utilisation as use.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-06-01","evidenceIds":["e1","e2"],"note":"Art. 3(24) is in Title I of REACH, which is not among the titles with a later start in Art. 141(2) and (4), so it applies from the entry into force on 1 June 2007 (Art. 141(1)). The archived consolidated version shows no later amendment of the quoted text. The duties that use this definition start with their own titles, some from 1 June 2008 or later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-cf989c88-464b-4485-9fbe-78a1c9da1f4b

- inputSha256: `97e3f08739ff1f979d8cb74fe7c03d31226b02d8ec1249bd270e27ff1dcb43a4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e2258beaf2a5a00bc8dfed6e (context), eu-reach-regulation-1907-2006/p-206f542138676543217eb6a7 (cited), eu-reach-regulation-1907-2006/p-4daae52a5012f1fc028952c6 (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf989c88-464b-4485-9fbe-78a1c9da1f4b","kind":"definition","title":"REACH article 8: importer treated as downstream user","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-206f542138676543217eb6a7","quote":"Deze importeurs worden voor de toepassing van deze verordening als downstreamgebruikers beschouwd."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Importer in the same supply chain where an only representative is appointed under article 8 paragraphs 1 and 2.","evidenceIds":["e1"]},"action":{"text":"Treat such importers as downstream users for REACH purposes.","evidenceIds":["e1"]},"conditions":[{"text":"Only representative appointed under article 8 paragraphs 1 and 2; verify appointment and supply-chain scope.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2"],"note":"Art. 8 is in Title II of REACH, which applies since 1 June 2008 (Art. 141(2)). Art. 8(3) carries no later amendment marker in the archived consolidation. In Art. 8(1), on who may appoint the representative, only the word \"preparation\" was later replaced by \"mixture\"."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 22 June 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-7aa36d398496eabfc51cc42e (context by lk-0d08cc17-fde0-411d-aa8b-7554d7f0c83e, lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d)

```text
HOOFDSTUK 2
Definities en algemene bepaling
```

### eu-reach-regulation-1907-2006 p-4f617aa86353f6ff4884692a (cited by lk-0d08cc17-fde0-411d-aa8b-7554d7f0c83e)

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

### eu-reach-regulation-1907-2006 p-4a30529ddeccbbec885d2272 (context by lk-0d08cc17-fde0-411d-aa8b-7554d7f0c83e)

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

### eu-reach-regulation-1907-2006 p-7009ca38141cea48bad5356b (context by lk-0d08cc17-fde0-411d-aa8b-7554d7f0c83e, lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-a9bfbaef-f2c9-4ad3-985a-f051831eb005, lk-b44bcebb-6061-454d-bfcc-83861c3240d7, lk-c34917c0-a8cb-4672-87db-137564bc8555, lk-c632806f-6da2-4c0f-aa1d-02339c479a6d, lk-cf989c88-464b-4485-9fbe-78a1c9da1f4b)

```text
Artikel 14 van Richtlijn 1999/45/EG wordt geschrapt.
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (cited by lk-0d08cc17-fde0-411d-aa8b-7554d7f0c83e, lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-a9bfbaef-f2c9-4ad3-985a-f051831eb005, lk-b44bcebb-6061-454d-bfcc-83861c3240d7, lk-c34917c0-a8cb-4672-87db-137564bc8555, lk-c632806f-6da2-4c0f-aa1d-02339c479a6d, lk-cf989c88-464b-4485-9fbe-78a1c9da1f4b)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (context by lk-0d08cc17-fde0-411d-aa8b-7554d7f0c83e, lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-a9bfbaef-f2c9-4ad3-985a-f051831eb005, lk-b44bcebb-6061-454d-bfcc-83861c3240d7, lk-c34917c0-a8cb-4672-87db-137564bc8555, lk-c632806f-6da2-4c0f-aa1d-02339c479a6d, lk-cf989c88-464b-4485-9fbe-78a1c9da1f4b)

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

### eu-reach-regulation-1907-2006 p-e5eba2ac8f73340b35fe4a69 (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9)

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

### eu-reach-regulation-1907-2006 p-3ab8c8c096a20fac97f8fd66 (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d)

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

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d)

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

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d)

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

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d)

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

### eu-reach-regulation-1907-2006 p-190658e8f7d7a0c97aad37f7 (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d)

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

### eu-reach-regulation-1907-2006 p-a7ea385996f766e3e8ff88ef (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-a76e0e73-a69d-4506-b867-cdd7498e3539)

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

### eu-reach-regulation-1907-2006 p-21c708815638de2519f21b00 (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454)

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

### eu-reach-regulation-1907-2006 p-b1dde55bfca38f7c8047a24c (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454)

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

### eu-reach-regulation-1907-2006 p-e218e4b87ff9747589439e4e (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454)

```text
Vetzuren, kokos, methylesters
61788-59-8
265-995-8
Cellulosepulp
65996-61-4
266-948-4
Glyceriden, C16-18 en C18-onverzadigd
Deze stof wordt aangeduid met SDA Substance Name: C16-C18 and C18 unsaturated trialkyl glyceride en SDA Reporting Number: 11-001-00
67701-30-8
268-616-4
Siropen, maïs, gedehydrateerd
68131-37-3
269-658-6
Glyceriden, talk-mono-, di- en tri-, gehydrogeneerd
68308-54-3
270-312-1
Glyceriden, C16-18 en C18-onverzadigde mono- en di-
Deze stof wordt aangeduid met SDA Substance Name: C16-C18 and C18 unsaturated alkyl and C16-C18 and C18 unsaturated dialkyl glyceride en SDA Reporting Number: 11-002-00
68424-61-3
288-123-8
```

### eu-reach-regulation-1907-2006 p-d71506be484c3e8124b2382f (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454)

```text
Glyceriden, C10-18
85665-33-4
BIJLAGE V
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER b)
1. Stoffen die ontstaan bij een chemische reactie die optreedt als gevolg van de blootstelling van een andere stof of een ander voorwerp aan omgevingsfactoren zoals lucht, vocht, micro-organismen of zonlicht.
2. Stoffen die ontstaan bij een chemische reactie die optreedt als gevolg van de opslag van een andere stof, een ander ►M3 mengsel ◄ of een ander voorwerp.
3. Stoffen die ontstaan bij een chemische reactie die optreedt bij het eindgebruik van andere stoffen, ►M3 mengsels ◄ of voorwerpen en die niet als zodanig worden vervaardigd, worden ingevoerd of in de handel worden gebracht.
4. Stoffen die niet als zodanig worden vervaardigd, worden ingevoerd of in de handel worden gebracht en ontstaan bij een chemische reactie die optreedt wanneer:
a)
een stabilisator, kleurstof, smaakstof, antioxidant, vulmiddel, oplosmiddel, draagstof, oppervlakteactieve stof, weekmaker, corrosieremmer, antischuimmiddel, dispergeermiddel, neerslagremmer, droogmiddel, bindmiddel, emulgator, de-emulgator, ontwateringsmiddel, klontermiddel, adhesiebevorderaar, stromingsmodificator, pH-neutralisator, complexvormer, stollingsmiddel, uitvlokkingsmiddel, brandvertrager, smeermiddel, chelaatvormer of reagens voor kwaliteitsbeheersing functioneert zoals de bedoeling is, of
b)
een stof die uitsluitend bedoeld is om een specifiek fysisch-chemisch kenmerk toe te voegen, functioneert zoals de bedoeling is.
5. Bijproducten, tenzij deze als zodanig worden ingevoerd of in de handel worden gebracht.
6. Hydraten van een stof of gehydrateerde ionen, gevormd door de combinatie van een stof met water, mits de stof is geregistreerd door de fabrikant of importeur die van deze vrijstelling gebruikmaakt.
7. De volgende in de natuur voorkomende stoffen, indien zij niet chemisch worden gewijzigd:
Mineralen, ertsen, ertsconcentraten, ruw en bewerkt aardgas, ruwe olie, steenkool.
8. Niet in punt 7 genoemde in de natuur voorkomende stoffen, indien zij niet chemisch worden gewijzigd, tenzij zij aan de criteria voor de indeling als gevaarlijk overeenkomstig ►M3 Verordening (EG) nr. 1272/2008 ◄ voldoen of tenzij zij persistent, bioaccumulerend en toxisch of zeer persistent en zeer bioaccumulerend zijn volgens de criteria van bijlage XIII of tenzij zij minstens twee jaar eerder geïdentificeerd zijn overeenkomstig artikel 59, lid 1, als stoffen die aanleiding geven tot een gelijk niveau van bezorgdheid als bedoeld in artikel 57, onder f).
9. De volgende uit natuurlijke bronnen gewonnen stoffen, indien zij niet chemisch worden gewijzigd, tenzij zij aan de criteria voor de indeling als gevaarlijk overeenkomstig Richtlijn 67/548/EEG voldoen, met uitzondering van degene die uitsluitend als ontvlambaar [R10], als irriterend voor de huid [R38] of irriterend voor de ogen [R36] worden ingedeeld voldoen of tenzij zij persistent, bioaccumulerend en toxisch of zeer persistent en zeer bioaccumulerend zijn volgens de criteria van bijlage XIII of tenzij zij minstens twee jaar eerder geïdentificeerd zijn overeenkomstig artikel 59, lid 1, als stoffen die aanleiding geven tot een gelijk niveau van bezorgdheid als bedoeld in artikel 57, onder f):
Plantaardige vetten, plantaardige oliën, plantaardige wassen; dierlijke vetten, dierlijke oliën, dierlijke wassen; vetzuren van C6 tot C24 en hun kalium-, natrium-, calcium- en magnesiumzouten; glycerol.
10. De volgende stoffen, indien zij niet chemisch worden gewijzigd:
```

### eu-reach-regulation-1907-2006 p-e520974aedb1bdbbfd02197a (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454)

```text
Vloeibaar petroleumgas, aardgascondensaat, procesgassen en componenten daarvan, cokes, cementklinker, magnesia.
11. De volgende stoffen, tenzij zij aan de criteria voor de indeling als gevaarlijk overeenkomstig Richtlijn 67/548/EEG voldoen en mits zij geen bestanddelen bevatten die aan de criteria voor de indeling als gevaarlijk overeenkomstig Richtlijn 67/548/EEG voldoen en die aanwezig zijn in hogere concentraties dan de laagste van de toepasselijke concentratiegrenswaarden zoals vermeld in Richtlijn 1999/45/EG of concentratiegrenswaarde zoals vermeld in bijlage I bij Richtlijn 67/548/EEG, tenzij met afdoende wetenschappelijke experimentele gegevens is aangetoond dat deze bestanddelen gedurende de hele levenscyclus van de stof niet beschikbaar zijn en van deze gegevens is vastgesteld dat ze adequaat en betrouwbaar zijn:
Glas, keramiekfritten.
▼M55
12. Compost, biogas en digestaat.
▼M2
13. Waterstof en zuurstof.
▼C1
BIJLAGE VI
IN ARTIKEL 10 BEDOELDE IN TE DIENEN INFORMATIE
▼M51
TOELICHTING INZAKE HET VOLDOEN AAN DE VOORSCHRIFTEN VAN DE BIJLAGEN VI TOT EN MET XI
In de bijlagen VI tot en met XI wordt gespecificeerd welke informatie moet worden ingediend met het oog op registratie en beoordeling overeenkomstig de artikelen 10, 12 en 13, 40, 41 en 46. De standaardinformatie voor de laagste hoeveelheidsklasse wordt in bijlage VII vermeld en telkens wanneer een nieuwe hoeveelheidsklasse wordt bereikt, moeten de voorschriften van de desbetreffende bijlage worden toegevoegd. Afhankelijk van de hoeveelheidsklasse, het gebruik en de blootstelling zal voor elke registratie verschillen welke informatie precies moet worden ingediend. De bijlagen moeten derhalve als één geheel en in samenhang met de algehele verplichtingen inzake registratie, evaluatie en zorgvuldigheidsplicht worden beschouwd.
Een stof wordt overeenkomstig artikel 3, lid 1, gedefinieerd en overeenkomstig punt 2 van deze bijlage geïdentificeerd. Een stof wordt altijd in ten minste één vorm vervaardigd of ingevoerd. Een stof kan ook in meer dan een vorm voorkomen.
Voor alle nanovormen die onder de registratie vallen, moeten bepaalde specifieke informatie-elementen worden verstrekt. Nanovormen moeten overeenkomstig deze bijlage worden gekarakteriseerd. De registrant moet motiveren waarom de in de gezamenlijke registratie verstrekte informatie, die voldoet aan de informatie-eisen voor de geregistreerde stoffen met nanovormen, geschikt is om de nanovormen te beoordelen. Informatie die relevant is voor het voldoen aan de informatie-eisen voor een dergelijke stof kan ook afzonderlijk worden ingediend door individuele registranten, indien zulks gerechtvaardigd is overeenkomstig artikel 11, lid 3.
Voor een of meer informatie-eisen kan meer dan één gegevensverzameling vereist zijn in het geval er significante verschillen zijn met betrekking tot eigenschappen die relevant zijn voor beoordeling en beheersing van gevaren, blootstellingen en risico's van nanovormen. De informatie moet zodanig worden gerapporteerd dat duidelijk is welke informatie in de gezamenlijke registratie betrekking heeft op welke nanovorm van de stof.
De in bijlage XI, punt 1.5, bedoelde methodieken moeten, voor zover technisch en wetenschappelijk onderbouwd, binnen een registratiedossier worden gebruikt wanneer twee of meer vormen van een stof „gegroepeerd” worden ten behoeve van een of meer, of zelfs alle, informatie-eisen.
De specifieke eisen voor nanovormen gelden onverminderd de eisen die van toepassing zijn op andere vormen van een stof.
Definitie van een nanovorm en een verzameling van vergelijkbare nanovormen:
Op basis van de aanbeveling van de Commissie van 18 oktober 2011 inzake de definitie van nanomateriaal ( 58 ) is een nanovorm een vorm van een natuurlijke of geproduceerde stof die uit deeltjes bestaat, hetzij in ongebonden toestand of als een aggregaat of agglomeraat en waarvan minstens 50 % van de deeltjes in de gekwantificeerde grootteverdeling een of meer externe dimensies bezitten binnen het bereik van 1 tot 100 nm, bij afwijking ook met inbegrip van fullerenen, grafeenvlokken en enkelwandige koolstofnanobuizen met een of meer externe dimensies beneden 1 nm.
```

### eu-reach-regulation-1907-2006 p-4d14e1ce149b75435d1f1fdd (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d)

```text
In dit verband wordt onder „deeltje” een miniem stukje materiaal met afgebakende fysieke grenzen verstaan; onder „agglomeraat” wordt een verzameling los met elkaar verbonden deeltjes of aggregaten verstaan waarvan de totale externe oppervlakte overeenkomt met de som van de oppervlakten van de individuele componenten, en onder „aggregraat” een deeltje dat uit sterk verbonden of gefuseerde deeltjes bestaat.
Een nanovorm wordt gekarakteriseerd overeenkomstig punt 2.4 hieronder. Een stof kan een of meer verschillende nanovormen hebben, op basis van verschillen met betrekking tot de in de punten 2.4.2 tot en met 2.4.5 bedoelde parameters.
Een „verzameling van vergelijkbare nanovormen” is een overeenkomstig punt 2.4 gekarakteriseerde groep nanovormen, waarbij de duidelijk gedefinieerde grenswaarden voor de in de punten 2.4.2 tot en met 2.4.5 genoemde parameters van de afzonderlijke nanovormen binnen de verzameling het nog steeds mogelijk maken te concluderen dat de beoordeling van de gevaren, de blootstelling en de risico's van deze nanovormen gezamenlijk kan worden uitgevoerd. Er moet een motivering worden verstrekt die aantoont dat een variatie binnen deze grenzen geen gevolgen heeft voor de beoordeling van de gevaren, de blootstelling en de risico's van de vergelijkbare nanovormen binnen de verzameling. Een nanovorm kan slechts tot één verzameling van vergelijkbare nanovormen behoren.
Wanneer in de andere bijlagen naar de term „nanovorm” wordt verwezen, wordt daarmee een nanovorm of, indien gedefinieerd, een verzameling van vergelijkbare nanovormen bedoeld, zoals in deze bijlage gedefinieerd.
STAP 1 — VERZAMEL DE BESTAANDE INFORMATIE EN GEBRUIK DEZE GEZAMENLIJK
De registrant moet alle bestaande en beschikbare testgegevens over de te registreren stof verzamelen, hetgeen inhoudt dat in de literatuur naar relevante informatie over de stof wordt gezocht.
Wanneer dit mogelijk is, moeten registraties overeenkomstig artikel 11 of artikel 19 gezamenlijk worden ingediend. Daardoor kunnen testgegevens gezamenlijk worden gebruikt, zodat onnodige testen worden vermeden en de kosten worden beperkt. De registrant moet ook alle andere beschikbare en relevante informatie over de stof, met inbegrip van alle nanovormen van de stof die onder de registratie vallen, verzamelen, ongeacht of voor een specifieke hoeveelheidsklasse bepaalde eindpunten moeten worden getest. Hieronder valt informatie uit alternatieve bronnen (bv. van (Q)SAR's, interpolatiegegevens van andere stoffen, in-vivo- en in-vitrotesten, epidemiologische gegevens) die kunnen bijdragen tot het vaststellen van de aan- of afwezigheid van gevaarlijke eigenschappen van de stof en die in bepaalde gevallen de resultaten van dierproeven kunnen vervangen.
Vervolgens moet informatie over blootstelling, gebruik en risicobeheersmaatregelen overeenkomstig artikel 10 en deze bijlage worden verzameld. Uitgaande van al deze informatie samen zal de registrant kunnen bepalen of er nog meer informatie gegenereerd moet worden.
▼C1
STAP 2 — BEPAAL DE BENODIGDE INFORMATIE
De registrant moet nagaan welke informatie voor de registratie nodig is. Allereerst moet aan de hand van de hoeveelheid worden vastgesteld welke bijlage of bijlagen relevant zijn. In deze bijlagen worden de eisen voor de standaardinformatie vermeld, maar ze moeten worden beschouwd in samenhang met deze bijlage, die mogelijkheden biedt om van de standaardbenadering af te wijken indien dit kan worden gemotiveerd. Met name informatie over blootstelling, gebruik en risicobeheersmaatregelen moet in deze fase in de beschouwingen worden betrokken om te bepalen welke informatie voor de stof nodig is.
▼M51
STAP 3 — SIGNALEER DE LACUNES IN DE INFORMATIE
De registrant moet vervolgens de voor de stof benodigde informatie vergelijken met de reeds beschikbare informatie en vaststellen in hoeverre de thans beschikbare informatie kan worden toegepast op alle nanovormen die onder de registratie vallen, en nagaan waar er lacunes zijn.
Het is belangrijk in deze fase ervoor te zorgen dat de beschikbare gegevens relevant zijn en kwalitatief volstaan om aan de voorschriften te voldoen.
STAP 4 — GENEREER NIEUWE GEGEVENS/STEL EEN TESTSTRATEGIE VOOR
In sommige gevallen zal het niet nodig zijn nieuwe gegevens te genereren. Wanneer echter een lacune in de informatie moet worden opgevuld, moeten afhankelijk van de hoeveelheid nieuwe gegevens worden gegenereerd (bijlagen VII en VIII) of een teststrategie worden voorgesteld (bijlagen IX en X). Nieuwe proeven op gewervelde dieren mogen alleen als laatste redmiddel worden uitgevoerd of voorgesteld, wanneer alle andere gegevensbronnen zijn uitgeput.
De hierboven uiteengezette werkwijze is ook van toepassing indien er een lacune is in de beschikbare informatie voor een of meer nanovormen van de stof die in het gezamenlijk ingediende registratiedossier zijn opgenomen.
In sommige gevallen kunnen de in de bijlagen VII tot en met XI vermelde voorschriften vereisen dat bepaalde testen vóór of als aanvulling op de standaardvoorschriften worden uitgevoerd.
OPMERKINGEN
```

### eu-reach-regulation-1907-2006 p-a07f77b8a62028b95d18ec41 (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-a76e0e73-a69d-4506-b867-cdd7498e3539)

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

### eu-clp-regulation-1272-2008 p-0acc38704defda54fd3b3b91 (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-clp-regulation-1272-2008 p-74e0b7419f9ac97e44b983ec (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-clp-regulation-1272-2008 p-7dfc92e69611676889ba8c07 (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-clp-regulation-1272-2008 p-d0654686ded04695f919c3bc (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-clp-regulation-1272-2008 p-f6a7cada3320226532858cb3 (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

```text
11) De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”.
```

### eu-clp-regulation-1272-2008 p-7d4bb60f106fa2493facdbb0 (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555; excerpt; retrieve the complete passage with source.passages)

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

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (cited by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-reach-regulation-1907-2006 p-c42a915efe82f521fe2db31b (context by lk-379fde12-3dcb-4558-9661-1dc4a13b8a7a, lk-4ce43ed5-c465-4e78-b9aa-6ca1493e3a9d, lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-8ea88a39-7eac-49e1-9d25-9b893cc36454, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-a76e0e73-a69d-4506-b867-cdd7498e3539, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-reach-regulation-1907-2006 p-a902922af71ad1e23f99c848 (cited by lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-c34917c0-a8cb-4672-87db-137564bc8555)

```text
Artikel 35
Toegang van werknemers tot informatie
Werknemers en hun vertegenwoordigers krijgen van hun werkgever toegang tot de overeenkomstig de artikelen 31 en 32 verstrekte informatie over de stoffen of ►M3 mengsels ◄ die zij bij hun werk gebruiken of waaraan zij bij hun werk kunnen worden blootgesteld.
```

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (cited by lk-64fa0fb0-257c-47ac-af6c-ccbcf67a60f9, lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f)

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

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-8c640d09-7b2c-4c8f-a5e3-bde730bb2c08)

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

### eu-clp-regulation-1272-2008 p-f9b3eb0890d6a4a2a93ecf00 (context by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b)

```text
Artikel 34
Verslag over de mededeling van informatie over veilig gebruik van chemische stoffen
1. Uiterlijk op 20 januari 2012 voert het Agentschap een onderzoek uit naar de mededeling van informatie aan het publiek over het veilige gebruik van stoffen en mengsels, en naar de mogelijke behoefte aan aanvullende informatie op het etiket. Dit onderzoek gebeurt in overleg met de bevoegde instanties en de belanghebbende partijen en bouwt, indien toepasselijk, voort op de beste praktijken ter zake.
2. Onverminderd de etiketteringsvoorschriften vastgelegd in deze titel, legt de Commissie, op basis van het in lid 1 bedoelde onderzoek, het Europees Parlement en de Raad een verslag voor, en dient zij, indien zulks gerechtvaardigd is, een wetgevingsvoorstel tot wijziging van deze verordening in.
▼M37
Hoofdstuk 3
Opmaak van de etikettering
```

### eu-clp-regulation-1272-2008 p-cddf77ba4b912b95d2d944b5 (cited by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b, lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e)

```text
Artikel 34 bis
Fysieke en digitale etikettering
1. De in artikel 17 bedoelde etiketteringselementen voor stoffen en mengsels worden verstrekt op een etiket in fysieke vorm (“fysiek etiket”). Naast het fysieke etiket kunnen de in artikel 17 bedoelde etiketteringselementen in digitale vorm worden verstrekt (“digitaal etiket”).
2. In afwijking van lid 1 is het leveranciers toegestaan de in punt 1.6 van bijlage I vermelde etiketteringselementen uitsluitend op een digitaal etiket te verstrekken.
Indien de in punt 1.6 van bijlage I vermelde etiketteringselementen uitsluitend op een digitaal etiket worden verstrekt, verstrekken leveranciers die etiketteringselementen op mondeling of schriftelijk verzoek of, wanneer het digitale etiket tijdelijk niet beschikbaar is op het moment van aankoop van de stof of het mengsel, op alternatieve wijze. De leveranciers verstrekken deze elementen onafhankelijk van een aankoop en kosteloos.
3. Wanneer de informatie via een digitaal etiket wordt verstrekt, zijn de voorschriften voor digitale etiketten van artikel 34 ter van toepassing.
```

### eu-clp-regulation-1272-2008 p-a0ce4b941fde327e1fb87392 (cited by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b, lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e)

```text
Artikel 34 ter
Voorschriften voor digitale etikettering
1. De leverancier die op grond van artikel 31, lid 1 bis, een gegevensdrager aanbrengt die leidt naar een digitaal etiket, zorgt ervoor dat het digitale etiket voldoet aan de volgende algemene regels en technische voorschriften:
a) alle in artikel 17, lid 1, bedoelde etiketteringselementen worden tezamen op één plaats en gescheiden van andere informatie verstrekt;
b) de informatie op het digitale etiket is doorzoekbaar;
c) de informatie op het digitale etiket is toegankelijk voor alle gebruikers in de Unie en blijft toegankelijk voor een periode van ten minste tien jaar of voor een langere periode indien vereist krachtens andere Uniewetgeving;
d) het digitale etiket is gratis toegankelijk, zonder verplichte registratie en zonder dat het nodig is om toepassingen te downloaden of installeren of een wachtwoord te verstrekken;
e) de informatie op het digitale etiket wordt zodanig gepresenteerd dat ook rekening wordt gehouden met de behoeften van kwetsbare groepen en de nodige aanpassingen worden zo nodig ondersteund om de toegang tot de informatie voor die groepen te vergemakkelijken;
f) de informatie op het digitale etiket is toegankelijk met niet meer dan twee klikken;
g) het digitale etiket is toegankelijk via algemeen gangbare digitale technologieën en is compatibel met alle belangrijke besturingssystemen en browsers;
h) als de informatie op het digitale etiket in meer dan één taal toegankelijk is, mag de taalkeuze niet afhankelijk zijn van de geografische locatie waar toegang wordt verkregen tot die informatie.
2. Het is verboden gebruiksinformatie te traceren, te analyseren of te gebruiken voor doeleinden die verder gaan dan wat absoluut noodzakelijk is voor het verstrekken van digitale etikettering.
▼B
TITEL IV
VERPAKKING
```

### eu-clp-application-dates-regulation-2025-2439 p-2e771df0230b297d19153f7a (context by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b, lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e, lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
Artikel 1
Wijziging van Verordening (EU) 2024/2865
```

### eu-clp-application-dates-regulation-2025-2439 p-aa2edba3454e27b076a45e53 (cited by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b, lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e, lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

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

### eu-clp-application-dates-regulation-2025-2439 p-ac9bd87bfff7f6e06f31ec77 (context by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b, lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e, lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
;
f)
het volgende lid wordt toegevoegd:
“6. In afwijking van artikel 30, artikel 31, lid 3, artikel 48 van Verordening (EG) nr. 1272/2008, en bijlage I, punt 1.2.1, en bijlage II, deel 5, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024 mogen stoffen en mengsels tot en met 31 december 2027 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punt 14, punt 15, c), en punt 26 van deze verordening en bijlage I, punten 2 en 3, en bijlage II, punt 2, bij deze verordening.”.
```

### eu-clp-amending-regulation-2024-2865 p-d684eb7d2340880b6f00503e (context by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b, lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e)

```text
artikel 30 wordt vervangen door:
“Artikel 30
Aanpassing van de informatie op het etiket
1. In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
2. Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
3. De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling. In dergelijke gevallen zorgt de leverancier ervoor dat het etiket wordt bijgewerkt op de datum die in de desbetreffende gedelegeerde handeling is vastgesteld.
4. De leverancier van een stof die of een mengsel dat onder het toepassingsgebied van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012 valt, werkt het etiket bij overeenkomstig die verordeningen.”
;
15)
```

### eu-clp-amending-regulation-2024-2865 p-b9791d4fe172feaaaaeb141d (cited by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b, lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e)

```text
artikel 31 wordt als volgt gewijzigd:
a)
lid 1 wordt vervangen door:
“1. Etiketten worden duurzaam op een of meer oppervlakken van de onmiddellijke verpakking van de stof of het mengsel bevestigd en zijn horizontaal leesbaar wanneer de verpakking op normale wijze neergezet wordt. Het etiket kan de vorm hebben van een uitvouwbaar etiket.”
;
b)
de volgende leden worden ingevoegd:
“1 bis. Wanneer het etiket wordt aangeboden in de vorm van een opvouwbaar etiket, worden de in artikel 17, lid 1, bedoelde etiketteringselementen gepresenteerd overeenkomstig punt 1.2.1.6 van bijlage I.
1 ter. Wanneer een digitaal etiket zoals bepaald in artikel 34 bis, lid 1, wordt gebruikt, wordt een gegevensdrager die naar dat digitale etiket leidt, stevig bevestigd of afgedrukt op het fysieke etiket of op de verpakking naast het etiket, op zodanige wijze dat deze automatisch kan worden verwerkt door digitale apparaten die algemeen worden gebruikt.
Wanneer etiketteringselementen alleen op een digitaal etiket worden vermeld op grond van artikel 34 bis, lid 2, gaat de gegevensdrager vergezeld van de mededeling “Meer gevareninformatie is online te vinden” of van een soortgelijke mededeling.”
;
c)
lid 3 wordt vervangen door:
“3. De in artikel 17, lid 1, bedoelde etiketteringselementen worden duidelijk en onuitwisbaar aangebracht. Zij steken duidelijk tegen de achtergrond af en de grootte en spatiëring zijn zo gekozen dat zij gemakkelijk leesbaar zijn. Zij worden opgemaakt overeenkomstig punt 1.2.1 van bijlage I.”
;
16)
in artikel 32 wordt lid 6 geschrapt;
17)
aan titel III wordt het volgende hoofdstuk toegevoegd:
“Hoofdstuk 3
```

### eu-clp-amending-regulation-2024-2865 p-798fbb772084a84090a9af02 (context by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b, lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e)

```text
Opmaak van de etikettering
```

### eu-clp-amending-regulation-2024-2865 p-aba26ade3d73dcc6e97f1073 (context by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b)

```text
de titel van punt 1.5.2 wordt vervangen door:
“1.5.2. Vrijstelling van artikel 17 overeenkomstig artikel 29, lid 2 ”;
10)
punt 1.5.2.4.1 wordt vervangen door:
“1.5.2.4.1.
De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:
a)
de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;
b)
de stof of het mengsel behoeft overeenkomstig de delen 1 of 2 van bijlage II niet te worden geëtiketteerd en is niet ingedeeld in een van de volgende gevarenklassen en -categorieën:
i)
acute toxiciteit, alle categorieën;
ii)
specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;
iii)
specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv)
huidcorrosie, categorie 1, alle subcategorieën;
v)
ernstig oogletsel, categorie 1;
```

### eu-clp-amending-regulation-2024-2865 p-f18e773a77747da7872d898c (cited by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b)

```text
vi)
sensibilisatie van de luchtwegen, alle categorieën;
vii)
aspiratiegevaar;
viii)
mutageniteit in geslachtscellen, alle categorieën;
ix)
kankerverwekkendheid, alle categorieën;
x)
voortplantingstoxiciteit, alle categorieën;
xi)
hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
c)
de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17.”;
11)
het volgende punt wordt toegevoegd:
“1.6. Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt
Aanvullende informatie zoals bedoeld in artikel 25, lid 3.”.
BIJLAGE II
Bijlage II bij Verordening (EG) nr. 1272/2008 wordt als volgt gewijzigd:
```

### eu-clp-amending-regulation-2024-2865 p-7fec5d892258da049f861fd1 (context by lk-8c640d0b-7b2c-4c8f-a5e3-bde730bb2c0a, lk-8c640d0c-7b2c-4c8f-a5e3-bde730bb2c0b)

```text
1)
aan deel 3 wordt het volgende punt toegevoegd:
“3.4. Levering via navulpunten
Bij de levering van gevaarlijke stoffen of mengsels overeenkomstig artikel 35, lid 2 bis, zorgt de leverancier ervoor dat aan de volgende voorwaarden wordt voldaan:
a)
het navulpunt is voorzien van etiketten die overeenstemmen met de etiketten voor elke gevaarlijke stof die of elk gevaarlijk mengsel dat aan het station wordt geleverd;
b)
de etiketten op het navulpunt zijn duurzaam en horizontaal bevestigd op een zichtbare plaats en voldoen mutatis mutandis aan de voorschriften van artikel 31, leden 2, 3 en 4;
c)
er worden risicobeperkende maatregelen toegepast om de blootstelling van mensen, met name kinderen, en van het milieu tot een minimum te beperken;
d)
er worden maatregelen genomen om ongecontroleerd gebruik van het navulpunt door kinderen te voorkomen;
e)
op het moment van navullen is de leverancier ter plaatse beschikbaar voor onderhoud en onmiddellijke bijstand, inclusief noodhulp;
f)
de navulpunten kunnen alleen buitenshuis en buiten de kantooruren worden uitgebaat als er onmiddellijke hulp kan worden geboden;
g)
de via een navulpunt verstrekte stoffen of mengsels reageren niet met elkaar op een wijze die de klanten of het personeel in gevaar kan brengen;
h)
het personeel van de leverancier krijgt een passende opleiding om de veiligheidsrisico’s voor consumenten, professionele gebruikers en zichzelf tot een minimum te beperken;
```

### eu-clp-regulation-1272-2008 p-db6da452ef5227c804e3cd62 (context by lk-8c640d0d-7b2c-4c8f-a5e3-bde730bb2c0c, lk-8c640d0e-7b2c-4c8f-a5e3-bde730bb2c0d, lk-8c640d0f-7b2c-4c8f-a5e3-bde730bb2c0e)

```text
Artikel 35
Verpakking
1. Verpakkingen die gevaarlijke stoffen of gevaarlijke mengsels bevatten, voldoen aan de volgende voorschriften:
a) de verpakking is zodanig ontworpen en uitgevoerd dat verlies van de inhoud wordt voorkomen, behalve als andere, specifiekere veiligheidsvoorzieningen zijn voorgeschreven;
b) het materiaal van verpakking en sluiting mag niet door de inhoud kunnen worden beschadigd of daarmee een gevaarlijke verbinding kunnen vormen;
c) de verpakking en sluiting moeten in alle onderdelen zo stevig en sterk zijn dat zij niet losraken en afdoende tegen elke normale behandeling bestand zijn;
d) verpakkingen die voorzien zijn van een herbruikbare sluiting, moeten zodanig zijn ontworpen dat de verpakking herhaalde malen opnieuw kan worden gesloten zonder verlies van inhoud.
2. Verpakkingen die een gevaarlijke stof of een gevaarlijk mengsel bevatten en aan het publiek aangeboden worden, mogen niet door vorm of ontwerp de actieve nieuwsgierigheid van kinderen wekken of prikkelen noch de consument in verwarring brengen, noch een gelijkaardige aanbiedingsvorm of ontwerp hebben als gebruikt voor levensmiddelen, diervoeders, geneesmiddelen of cosmetische producten, wat de consument zou misleiden.
Een verpakking die een aan de voorschriften van bijlage II, punt 3.1.1, beantwoordende stof of mengsel bevat, moet voorzien zijn van een kinderveilige sluiting overeenkomstig bijlage II, punten 3.1.2, 3.1.3 en 3.1.4.2.
Een verpakking die een aan de voorschriften van bijlage II, punt 3.2.1, beantwoordende stof of mengsel bevat, moet voorzien zijn van een tastbare gevarenaanduiding overeenkomstig bijlage II, punt 3.2.2.
▼M10
Een vloeibaar consumentenwasmiddel als omschreven in artikel 2, punt 1 bis, van Verordening (EG) nr. 648/2004 van het Europees Parlement en de Raad ( 4 ) dat is vervat in een oplosbare verpakking voor eenmalig gebruik, moet voldoen aan de voorschriften van bijlage II, punt 3.3.
▼M37
2 bis.
Gevaarlijke stoffen of mengsels mogen alleen via navulpunten aan consumenten en professionele gebruikers worden geleverd indien ook aan de voorwaarden van punt 3.4 van bijlage II is voldaan.
De eerste alinea is niet van toepassing op gevaarlijke stoffen of mengsels die aan het publiek worden aangeboden zonder verpakking overeenkomstig artikel 29, lid 3.
▼B
3. Verpakkingen van stoffen en mengsels worden geacht aan de in lid 1, onder a), b) en c), vermelde voorschriften te beantwoorden, als ze voldoen aan de eisen voor vervoer van gevaarlijke goederen door de lucht, over zee, over de weg, per spoor of over de binnenwateren.
TITEL V
HARMONISATIE VAN DE INDELING EN ETIKETTERING VAN STOFFEN EN DE INVENTARIS VAN INDELINGEN EN ETIKETTERINGEN
```

### eu-clp-regulation-1272-2008 p-4c4dc9f1932df812beb3db24 (context by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
Artikel 37
Procedure voor de harmonisatie van de indeling en etikettering van stoffen
▼M37
1. Een bevoegde instantie kan bij het Agentschap een voorstel voor een geharmoniseerde indeling en etikettering van een stof of een groep stoffen of voor een herziening daarvan indienen, in voorkomend geval met specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen.
De Commissie kan het Agentschap of de overeenkomstig artikel 1, lid 2, van Verordening (EG) nr. 178/2002 opgerichte Europese Autoriteit voor voedselveiligheid (“de Autoriteit”) verzoeken een voorstel voor een geharmoniseerde indeling en etikettering van een stof of een groep stoffen of een herziening daarvan en, in voorkomend geval, specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen op te stellen. De Commissie kan het voorstel vervolgens indienen bij het Agentschap.
De in de eerste en tweede alinea bedoelde voorstellen voor geharmoniseerde indeling en etikettering van een stof of een groep stoffen worden ingediend in het formaat dat in deel 2 van bijlage VI is aangegeven en bevatten de in deel 1 van bijlage VI genoemde relevante informatie.
▼M37
1 bis.
Wanneer dit wetenschappelijk gerechtvaardigd en mogelijk wordt geacht door een bevoegde instantie of de Commissie, wordt er in voorstellen voor geharmoniseerde indeling en etikettering naar gestreefd voorrang te geven aan groepen stoffen boven afzonderlijke stoffen.
1 ter.
Het Agentschap en de Autoriteit kunnen de bevoegde instanties en de Commissie op eigen initiatief wetenschappelijk advies verstrekken waarin wordt aangegeven dat een geharmoniseerde indeling en etikettering van een stof of groep stoffen passend is.
▼M37
2. Fabrikanten, importeurs en downstreamgebruikers kunnen bij het Agentschap een voorstel voor een geharmoniseerde indeling en etikettering van stoffen indienen, in voorkomend geval met specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen, mits voor die stoffen ten aanzien van de in het voorstel aangegeven gevarenklasse of onderverdeling geen vermelding is opgenomen in deel 3 van bijlage VI.
▼B
Het voorstel wordt opgesteld overeenkomstig de desbetreffende gedeelten van de punten 1, 2 en 3 van bijlage I bij Verordening (EG) nr. 1907/2006 en volgens het formaat in deel B van het chemische veiligheidsrapport van punt 7 van die bijlage. Het bevat de relevante informatie zoals aangegeven in bijlage VI, deel 1, bij deze verordening. Artikel 111 van Verordening (EG) nr. 1907/2006 is van toepassing.
▼M37
2 bis.
Alvorens een voorstel bij het Agentschap in te dienen, stelt een bevoegde instantie, fabrikant, importeur of downstreamgebruiker het Agentschap in kennis van zijn voornemen om een voorstel voor geharmoniseerde indeling en etikettering in te dienen.
Wanneer de Commissie op grond van lid 1, tweede alinea, om de opstelling van een voorstel heeft verzocht, stelt zij het Agentschap van dat verzoek in kennis.
Binnen een week na ontvangst van de in de eerste en tweede alinea bedoelde kennisgeving publiceert het Agentschap de naam en, indien van toepassing, het EG- en CAS-nummer van de stof(fen), de status van het voorstel en de naam van de indiener. Het Agentschap werkt de informatie over de status van het voorstel bij na de voltooiing van elke fase van het in de leden 4 en 5 bedoelde proces.
```

### eu-clp-regulation-1272-2008 p-6ead6c1fb244c1365c4f8521 (cited by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10; excerpt; retrieve the complete passage with source.passages)

```text
[... 426 characters before]
fen overeenkomstig artikel 36, lid 3, betreft, gaat het vergezeld van de vergoeding die door de Commissie door middel van een uitvoeringshandeling volgens de in artikel 54, lid 2, bedoelde onderzoeksprocedure is vastgesteld.
▼B
4. Het krachtens artikel 76, lid 1, onder c), van Verordening (EG) nr. 1907/2006 ingestelde Comité risicobeoordeling van het Agentschap brengt binnen achttien maanden na ontvangst van een voorstel overeenkomstig lid 1 of lid 2 daarover advies uit en stelt de betrokken partijen in de gelegenheid opmerkingen te maken. Het Agentschap zendt het advies en de eventuele opmerkingen aan de Commissie.
▼M37
5. Indien de Commissie van oordeel is dat de harmonisatie van de indeling en etikettering van de betrokken stof passend is, stelt zij overeenkomstig artikel 53 bis onverwijld, en bij voorkeur vóór het einde van het kalenderjaar volgend op de bekendmaking van het advies van het Comité risicobeoordeling, gedelegeerde handelingen vast tot wijziging van bijlage VI door te voorzien in de opneming van stoffen, samen met de bijbehorende indeling en etiketteringselementen alsook, in voorkomend geval, de specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen in tabel 3 in deel 3 van bijlage VI.
Indien dit in geval van de harmonisatie van de indeling en etikettering van stoffen om dwingende redenen van urgentie vereist is, is de in artikel 53 ter neergelegde procedure van toepassing op overeenkomstig dit lid vastgestelde gedelegeerde handelingen.
6. Fabrikanten, importeurs en downstreamgebruikers die over nieuwe informatie beschikken die tot een wijziging kan leiden van de geharmoniseerde indeling en etikettering van stoffen in deel 3 van bijlage VI dienen bij de bevoegde instantie in een van de lidstaten waar de stoffen in de handel zijn gebracht een voorstel in overeenkomstig lid 2, tweede alinea.
▼M37
7. Om een dubbele beoordeling van gevaarlijke eigenschappen van stoffen te voorkomen, is de Commissie bevoegd overeenkomstig artikel 53 bis gedelegeerde handelingen vast te stellen tot wijziging van tabel 3 in deel 3 van bijlage VI bij de onderhavige verordening om:
a) uiterlijk op 11 juni 2026 stoffen op te nemen als stoffen met hormoonontregelende werking met gevolgen voor de menselijke gezondheid, categorie 1, als stoffen met hormoonontregelende werking met gevolgen voor het milieu, categorie 1, als persistent, bioaccumulerend en toxisch, of als zeer persistent, zeer bioaccumulerend, samen met de relevante indelings- en etiketteringselementen op basis van de respectieve criteria, indien uiterlijk op 11 juni 2025 deze stoffen:
i) zijn opgenomen in de in artikel 59, lid 1, van Verordening (EG) nr. 1907/2006 bedoelde lijst van in aanmerking komende stoffen omdat zij hormoonontregelende eigenschappen voor de menselijke gezondheid of het milieu hebben, of persistent, bioaccumulerend en toxisch of zeer persistent en zeer bioaccumulerend zijn,
ii) worden beschouwd als stoffen met hormoonontregelende eigenschappen, overeenkomstig punt 3.6.5 of punt 3.8.2 van bijlage II bij Verordening (EG) nr. 1107/2009, of als persistente, bioaccumulerende en toxische, of als zeer persistente en zeer bioaccumulerende stoffen, overeenkomstig punt 3.7.2 of 3.7.3 van bijlage II bij die verordening, en er uit hoofde van die verordening een besluit is genomen over de aanvraag tot goedkeuring of 
[... 2253 characters after]
```

### eu-clp-regulation-1272-2008 p-148d3023ea0bafbfadc6bcdd (context by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
— de aanvraag werd ingediend in het kader van Richtlijn 98/8/EG en de beoordeling door de lidstaat overeenkomstig die richtlijn uiterlijk op 1 september 2013 werd voltooid, maar vóór die datum geen besluit over de aanvraag tot goedkeuring of verlenging van de goedkeuring werd genomen, of
— het Agentschap bij de Commissie een advies heeft ingediend op grond van artikel 75, lid 1, punt g), van Verordening (EU) nr. 528/2012 naar aanleiding van een verzoek om vast te stellen of aan de respectieve criteria is voldaan.
8. In het geval van een voorstel voor een geharmoniseerde indeling en etikettering van een groep stoffen worden die stoffen gegroepeerd op basis van een duidelijke wetenschappelijke redenering, waarbij rekening wordt gehouden met de manier waarop de beschikbare informatie de groepering van stoffen rechtvaardigt en ervoor zorgt dat de eigenschap of eigenschappen van de stoffen betrouwbaar kan of kunnen worden voorspeld aan de hand van informatie over andere stoffen in de groep.
▼B
```

### eu-clp-amending-regulation-2024-2865 p-e8793fbbb9c412c4f7a2b92f (context by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
bijlage I wordt gewijzigd overeenkomstig bijlage I bij deze verordening;
37)
bijlage II wordt gewijzigd overeenkomstig bijlage II bij deze verordening;
38)
bijlage VI wordt gewijzigd overeenkomstig bijlage III bij deze verordening;
39)
bijlage VIII wordt gewijzigd overeenkomstig bijlage IV bij deze verordening.
```

### eu-clp-amending-regulation-2024-2865 p-6d52d21cf001bf1fdaa63a06 (cited by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
Artikel 2
1. Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2. Artikel 1, punt 3, punt b), punten 4 tot en met 7, punt 12, punt a), punten 13 en 14, punt 15, punt a) en b), en punten 17, 18, 22, 23, 26 en 27, bijlage I, punten 4, 8, 10 en 11 en bijlage II zijn van toepassing met ingang van 1 juli 2026.
3. Artikel 1, punten 1 en 9, punt 15, punt c), en punt 24, punt b) en d), bijlage I, punten 2 en 3en bijlage IV zijn van toepassing met ingang van 1 januari 2027.
4. In afwijking van artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, artikel 30, artikel 31, lid 1, artikel 35, artikel 40, leden 1 en 2, artikel 42, lid 1, derde alinea, en artikel 48 van Verordening (EG) nr. 1272/2008, bijlage I, punten 1.2.1, 1.5.1.2 en 1.5.2.4.1, van Verordening (EG) nr. 1272/2008 en bijlage II, delen 3 en 5, van Verordening (EG) nr. 1272/2008, zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot 30 juni 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 4 tot en met 7, punt 12, punt a), punten 13 en 14, punt 15, punt a) en b), punten 18 en 22, punt 23, punt a), en punt 26, bijlage I, punten 4, 8 en 10 en bijlage II van deze verordening.
5. In afwijking van artikel 1, lid 1, artikel 18, lid 3, punt b), artikel 31, lid 3, artikel 45, leden 1 en 3, van Verordening (EG) nr. 1272/2008 en bijlage I, punt 1.2.1, bijlage VIII, deel A, punt 1, punt 2.1 en punt 2.4, eerste alinea, bijlage VIII, deel B, punt 1 en punt 3.1, derde alinea, punt 3.6, punt 3.7, eerste rij van tabel 3, punt 4.1, eerste alinea, bijlage VIII, deel C, de punten 1.2 en 1.4, en bijlage VIII, deel D, punten 1, 2 en 3, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot 31 december 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 1 en 9, punt 15, punt c), punt 24, punt b) en d), bijlage I, punten 2 en 3, en bijlage IV van deze verordening.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 23 oktober 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
ZSIGMOND B. P.
(1) PB C 228 van 29.6.2023, blz. 121.
(2) Standpunt van het Europees Parlement van 23 april 2024 (nog niet in het Publicatieblad bekendgemaakt) en besluit van de Raad van 14 oktober 2024.
(3) Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 (PB L 353 van 31.12.2008, blz. 1).
(4) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(5) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een eengemaakte markt voor digitale diensten en tot wijziging van Richtlijn 2000/31/EG (digitaledienstenverordening) (PB L 277 van 27.10.2022, blz. 1).
(6) Verordening (EU) 2023/988 van het Europees Parlement en de Raad van 10 mei 2023 inzake algemene productveiligheid, tot wijziging van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad en Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad, en tot intrekking van Richtlijn 2001/95/EG van het Europees Parlement en de Raad en Richtlijn 87/357/EEG van de Raad (PB L 135 van 23.5.2023, blz. 1).
```

### eu-clp-amending-regulation-2024-2865 p-a8589b7fbd805958edf1bbc0 (context by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
(7) Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie (PB L 396 van 30.12.2006, blz. 1).
(8) Uitvoeringsverordening (EU) 2020/1435 van de Commissie van 9 oktober 2020 betreffende de verplichtingen van registranten om hun registraties uit hoofde van Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (Reach) aan te passen (PB L 331 van 12.10.2020, blz. 24).
(9) Gedelegeerde Verordening (EU) 2023/707 van de Commissie van 19 december 2022 tot wijziging van Verordening (EG) nr. 1272/2008 wat betreft gevarenklassen en criteria voor de indeling, etikettering en verpakking van stoffen en mengsels (PB L 93 van 31.3.2023, blz. 7).
(10) Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad (PB L 309 van 24.11.2009, blz. 1).
(11) Gedelegeerde Verordening (EU) 2017/2100 van de Commissie van 4 september 2017 tot vaststelling van wetenschappelijke criteria voor het identificeren van hormoonontregelende eigenschappen overeenkomstig Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (PB L 301 van 17.11.2017, blz. 1).
(12) Verordening (EU) 2018/605 van de Commissie van 19 april 2018 tot wijziging van bijlage II bij Verordening (EG) nr. 1107/2009 met betrekking tot de vaststelling van wetenschappelijke criteria voor de vaststelling van hormoonontregelende eigenschappen (PB L 101 van 20.4.2018, blz. 33).
(13) Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad van 22 mei 2012 betreffende het op de markt aanbieden en het gebruik van biociden (PB L 167 van 27.6.2012, blz. 1).
(14) Richtlijn 98/8/EG van het Europees Parlement en de Raad van 16 februari 1998 betreffende het op de markt brengen van biociden (PB L 123 van 24.4.1998, blz. 1).
(15) Richtlijn 2010/63/EU van het Europees Parlement en de Raad van 22 september 2010 betreffende de bescherming van dieren die voor wetenschappelijke doeleinden worden gebruikt (PB L 276 van 20.10.2010, blz. 33).
BIJLAGE I
Deel 1 van bijlage I bij Verordening (EG) nr. 1272/2008 wordt als volgt gewijzigd:
1)
punt 1.1.1.3 wordt vervangen door:
“1.1.1.3.
Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groepering, “read-across”) en (Q)SAR-resultaten in aanmerking genomen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Er wordt rekening gehouden met relevante informatie over stoffen die verwant zijn aan de stof die wordt ingedeeld, waar passend. Informatie over stoffen of mengsels die verwant zijn met het mengsel dat wordt ingedeeld, wordt overeenkomstig artikel 9, lid 4, in aanmerking genomen. Ook wordt rekening gehouden met de in onderzoeksresultaten vervatte informatie inzake de werkingsplaats en het werkingsmechanisme of de werkingswijze. In de bepaling van de bewijskracht moeten tegelijkertijd de positieve en de negatieve resultaten worden betrokken.”;
2)
punt 1.2.1.4 wordt vervangen door:
“1.2.1.4.
De afmetingen van het etiket en van elk pictogram, alsook de lettergrootte, zijn als volgt:
Tabel 1.3
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (context by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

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

### eu-clp-regulation-1272-2008 p-a18ed797936fc5af00a04180 (cited by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
►M34 | GEDELEGEERDE VERORDENING (EU) 2023/1435 VAN DE COMMISSIE van 2 mei 2023 | L 176 | 6 | 11.7.2023
►M35 | GEDELEGEERDE VERORDENING (EU) 2024/197 VAN DE COMMISSIE van 19 oktober 2023 | L 197 | 1 | 5.1.2024
►M36 | GEDELEGEERDE VERORDENING (EU) 2024/2564 VAN DE COMMISSIE van 19 juni 2024 | L 2564 | 1 | 30.9.2024
►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024
Gerectificeerd bij:
►C1 | Rectificatie, PB L 016, 20.1.2011, blz. 1 (1272/2008)
C2 | Rectificatie, PB L 138, 26.5.2011, blz. 66 (286/2011)
►C3 | Rectificatie, PB L 246, 23.9.2011, blz. 34 (286/2011)
►C4 | Rectificatie, PB L 106, 9.4.2014, blz. 50 (487/2013)
►C5 | Rectificatie, PB L 349, 21.12.2016, blz. 1 (1272/2008)
►C6 | Rectificatie, PB L 089, 1.4.2017, blz. 18 (2016/1179)
►C7 | Rectificatie, PB L 342, 21.12.2017, blz. 85 (2017/776)
►C8 | Rectificatie, PB L 249, 4.10.2018, blz. 19 (nr. 1272/2008)
►C9 | Rectificatie, PB L 117, 3.5.2019, blz. 8 (1272/2008)
C10 | Rectificatie, PB L 125, 14.5.2019, blz. 26 (nr. 487/2013)
C11 | Rectificatie, PB L 051, 25.2.2020, blz. 13 (2020/217)
►C12 | Rectificatie, PB L 214, 17.6.2021, blz. 72 (2020/217)
C13 | Rectificatie, PB L 146, 25.5.2022, blz. 150 (2022/692)
►C14 | Rectificatie, PB L 90120, 23.11.2023, blz. 1 ((EU) 2020/217)
►C15 | Rectificatie, PB L 90724, 18.11.2024, blz. 1 ((EU) 2023/707)
```

### eu-clp-regulation-1272-2008 p-769d9662a5b2c3624a051268 (context by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
►C16 | Rectificatie, PB L 90529, 25.6.2025, blz. 1 (2024/2865)
►C17 | Rectificatie, PB L 90734, 22.9.2025, blz. 1 (2024/1972024/197)
▼B
▼C8
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 16 december 2008
betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006
▼B
(Voor de EER relevante tekst)
TITEL I
ALGEMENE ASPECTEN
```

### eu-clp-amending-regulation-2024-2865 p-ff3dc2758b2e89e59e3a1b4d (context by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
artikel 37 wordt als volgt gewijzigd:
a)
lid 1 wordt vervangen door:
“1. Een bevoegde instantie kan bij het Agentschap een voorstel voor een geharmoniseerde indeling en etikettering van een stof of een groep stoffen of voor een herziening daarvan indienen, in voorkomend geval met specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen.
De Commissie kan het Agentschap of de overeenkomstig artikel 1, lid 2, van Verordening (EG) nr. 178/2002 opgerichte Europese Autoriteit voor voedselveiligheid (“de Autoriteit”) verzoeken een voorstel voor een geharmoniseerde indeling en etikettering van een stof of een groep stoffen of een herziening daarvan en, in voorkomend geval, specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen op te stellen. De Commissie kan het voorstel vervolgens indienen bij het Agentschap.
De in de eerste en tweede alinea bedoelde voorstellen voor geharmoniseerde indeling en etikettering van een stof of een groep stoffen worden ingediend in het formaat dat in deel 2 van bijlage VI is aangegeven en bevatten de in deel 1 van bijlage VI genoemde relevante informatie.”
;
b)
de volgende leden worden ingevoegd:
“1 bis. Wanneer dit wetenschappelijk gerechtvaardigd en mogelijk wordt geacht door een bevoegde instantie of de Commissie, wordt er in voorstellen voor geharmoniseerde indeling en etikettering naar gestreefd voorrang te geven aan groepen stoffen boven afzonderlijke stoffen.
1 ter. Het Agentschap en de Autoriteit kunnen de bevoegde instanties en de Commissie op eigen initiatief wetenschappelijk advies verstrekken waarin wordt aangegeven dat een geharmoniseerde indeling en etikettering van een stof of groep stoffen passend is.”
;
c)
in lid 2 wordt de eerste alinea vervangen door:
“Fabrikanten, importeurs en downstreamgebruikers kunnen bij het Agentschap een voorstel voor een geharmoniseerde indeling en etikettering van stoffen indienen, in voorkomend geval met specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen, mits voor die stoffen ten aanzien van de in het voorstel aangegeven gevarenklasse of onderverdeling geen vermelding is opgenomen in deel 3 van bijlage VI.”
;
d)
het volgende lid wordt ingevoegd:
“2 bis. Alvorens een voorstel bij het Agentschap in te dienen, stelt een bevoegde instantie, fabrikant, importeur of downstreamgebruiker het Agentschap in kennis van zijn voornemen om een voorstel voor geharmoniseerde indeling en etikettering in te dienen.
Wanneer de Commissie op grond van lid 1, tweede alinea, om de opstelling van een voorstel heeft verzocht, stelt zij het Agentschap van dat verzoek in kennis.
```

### eu-clp-amending-regulation-2024-2865 p-aab2b6133e0c532300a4c269 (cited by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
Binnen een week na ontvangst van de in de eerste en tweede alinea bedoelde kennisgeving publiceert het Agentschap de naam en, indien van toepassing, het EG- en CAS-nummer van de stof(fen), de status van het voorstel en de naam van de indiener. Het Agentschap werkt de informatie over de status van het voorstel bij na de voltooiing van elke fase van het in de leden 4 en 5 bedoelde proces.
Indien een bevoegde instantie een voorstel overeenkomstig lid 6 ontvangt, stelt zij het Agentschap daarvan in kennis en verstrekt zij alle relevante informatie over de redenen waarom zij het voorstel aanvaardt of verwerpt. Het Agentschap deelt die informatie met de overige bevoegde instanties.”
;
e)
lid 3 wordt vervangen door:
“3. Indien het voorstel van de fabrikant, importeur of downstreamgebruiker de geharmoniseerde indeling en etikettering van stoffen overeenkomstig artikel 36, lid 3, betreft, gaat het vergezeld van de vergoeding die door de Commissie door middel van een uitvoeringshandeling volgens de in artikel 54, lid 2, bedoelde onderzoeksprocedure is vastgesteld.”
;
f)
de leden 5 en 6 worden vervangen door:
“5. Indien de Commissie van oordeel is dat de harmonisatie van de indeling en etikettering van de betrokken stof passend is, stelt zij overeenkomstig artikel 53 bis onverwijld, en bij voorkeur vóór het einde van het kalenderjaar volgend op de bekendmaking van het advies van het Comité risicobeoordeling, gedelegeerde handelingen vast tot wijziging van bijlage VI door te voorzien in de opneming van stoffen, samen met de bijbehorende indeling en etiketteringselementen alsook, in voorkomend geval, de specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen in tabel 3 in deel 3 van bijlage VI.
Indien dit in geval van de harmonisatie van de indeling en etikettering van stoffen om dwingende redenen van urgentie vereist is, is de in artikel 53 ter neergelegde procedure van toepassing op overeenkomstig dit lid vastgestelde gedelegeerde handelingen.
6. Fabrikanten, importeurs en downstreamgebruikers die over nieuwe informatie beschikken die tot een wijziging kan leiden van de geharmoniseerde indeling en etikettering van stoffen in deel 3 van bijlage VI dienen bij de bevoegde instantie in een van de lidstaten waar de stoffen in de handel zijn gebracht een voorstel in overeenkomstig lid 2, tweede alinea.”
;
g)
de volgende leden worden ingevoegd:
“7. Om een dubbele beoordeling van gevaarlijke eigenschappen van stoffen te voorkomen, is de Commissie bevoegd overeenkomstig artikel 53 bis gedelegeerde handelingen vast te stellen tot wijziging van tabel 3 in deel 3 van bijlage VI bij de onderhavige verordening om:
a)
uiterlijk op 11 juni 2026 stoffen op te nemen als stoffen met hormoonontregelende werking met gevolgen voor de menselijke gezondheid, categorie 1, als stoffen met hormoonontregelende werking met gevolgen voor het milieu, categorie 1, als persistent, bioaccumulerend en toxisch, of als zeer persistent, zeer bioaccumulerend, samen met de relevante indelings- en etiketteringselementen op basis van de respectieve criteria, indien uiterlijk op 11 juni 2025 deze stoffen:
i)
zijn opgenomen in de in artikel 59, lid 1, van Verordening (EG) nr. 1907/2006 bedoelde lijst van in aanmerking komende stoffen omdat zij hormoonontregelende eigenschappen voor de menselijke gezondheid of het milieu hebben, of persistent, bioaccumulerend en toxisch of zeer persistent en zeer bioaccumulerend zijn,
```

### eu-clp-amending-regulation-2024-2865 p-368806ab09130b7079048d3d (context by lk-8c640d11-7b2c-4c8f-a5e3-bde730bb2c10)

```text
ii)
worden beschouwd als stoffen met hormoonontregelende eigenschappen, overeenkomstig punt 3.6.5 of punt 3.8.2 van bijlage II bij Verordening (EG) nr. 1107/2009, of als persistente, bioaccumulerende en toxische, of als zeer persistente en zeer bioaccumulerende stoffen, overeenkomstig punt 3.7.2 of 3.7.3 van bijlage II bij die verordening, en er uit hoofde van die verordening een besluit is genomen over de aanvraag tot goedkeuring of verlenging van de goedkeuring van die stoffen;
iii)
worden beschouwd als stoffen met hormoonontregelende eigenschappen, overeenkomstig artikel 1 van Gedelegeerde Verordening (EU) 2017/2100, of als persistente, bioaccumulerende en toxische of zeer persistente en zeer bioaccumulerende stoffen, overeenkomstig artikel 5, lid 1, punt e), van Verordening (EU) nr. 528/2012 en er uit hoofde van Verordening (EU) nr. 528/2012 een besluit is genomen over de aanvraag tot goedkeuring of verlenging van de goedkeuring van die stoffen, en
b)
in tabel 3 in deel 3 van bijlage VI stoffen op te nemen als stoffen met hormoonontregelende werking met gevolgen voor de menselijke gezondheid, categorie 1, als stoffen met hormoonontregelende werking met gevolgen voor het milieu, categorie 1, als persistent, bioaccumulerend en toxisch, of als zeer persistent, zeer bioaccumulerend, samen met de relevante indelings- en etiketteringselementen op basis van de respectieve criteria, indien:
i)
deze stoffen vóór 11 juni 2026 zijn opgenomen in de in artikel 59 van Verordening (EG) nr. 1907/2006 bedoelde lijst van in aanmerking komende stoffen omdat zij een van de in de aanhef genoemde eigenschappen hebben en waarvoor uiterlijk op 11 juni 2025 een dossier zoals bepaald in bijlage XV bij die verordening werd beoordeeld;
ii)
vóór 11 juni 2032 krachtens Verordening (EG) nr. 1107/2009 een besluit is genomen over de aanvraag tot goedkeuring of verlenging van de goedkeuring van die stoffen waarvan is vastgesteld dat zij een van de in de aanhef genoemde eigenschappen hebben, en vóór 11 juni 2025 een aanvraag tot goedkeuring of verlenging van de goedkeuring van die stoffen overeenkomstig de desbetreffende bepalingen van die verordening is ingediend;
iii)
vóór 11 juni 2030 krachtens Verordening (EU) nr. 528/2012 een besluit is genomen over de aanvraag tot goedkeuring of de verlenging van de goedkeuring van stoffen waarvan is vastgesteld dat zij een van de in de aanhef genoemde eigenschappen hebben, en vóór 11 juni 2025:
—
de beoordelende bevoegde instantie haar ontwerpbeoordelingsverslag over de aanvraag tot goedkeuring of verlenging van de goedkeuring overeenkomstig de relevante bepalingen van Verordening (EU) nr. 528/2012 bij het Agentschap heeft ingediend;
—
de aanvraag werd ingediend in het kader van Richtlijn 98/8/EG en de beoordeling door de lidstaat overeenkomstig die richtlijn uiterlijk op 1 september 2013 werd voltooid, maar vóór die datum geen besluit over de aanvraag tot goedkeuring of verlenging van de goedkeuring werd genomen, of
—
het Agentschap bij de Commissie een advies heeft ingediend op grond van artikel 75, lid 1, punt g), van Verordening (EU) nr. 528/2012 naar aanleiding van een verzoek om vast te stellen of aan de respectieve criteria is voldaan.
8. In het geval van een voorstel voor een geharmoniseerde indeling en etikettering van een groep stoffen worden die stoffen gegroepeerd op basis van een duidelijke wetenschappelijke redenering, waarbij rekening wordt gehouden met de manier waarop de beschikbare informatie de groepering van stoffen rechtvaardigt en ervoor zorgt dat de eigenschap of eigenschappen van de stoffen betrouwbaar kan of kunnen worden voorspeld aan de hand van informatie over andere stoffen in de groep.”
;
```

### eu-reach-regulation-1907-2006 p-5c774e9eb0cca676d0ee45b2 (context by lk-8ea88a39-7eac-49e1-9d25-9b893cc36454)

```text
12.3. Bioaccumulatie
12.4. Mobiliteit in de bodem
12.5. Resultaten van PBT- en zPzB-beoordeling
12.6. Hormoonontregelende eigenschappen
12.7. Andere schadelijke effecten
RUBRIEK 13: Instructies voor verwijdering
13.1. Afvalverwerkingsmethoden
RUBRIEK 14: Informatie met betrekking tot het vervoer
14.1. VN-nummer of ID-nummer
14.2. Juiste ladingnaam overeenkomstig de modelreglementen van de VN
14.3. Transportgevarenklasse(n)
14.4. Verpakkingsgroep
14.5. Milieugevaren
14.6. Bijzondere voorzorgen voor de gebruiker
14.7. Zeevervoer in bulk overeenkomstig IMO-instrumenten
RUBRIEK 15: Regelgeving
15.1. Specifieke veiligheids-, gezondheids- en milieureglementen en -wetgeving voor de stof of het mengsel
15.2. Chemischeveiligheidsbeoordeling
RUBRIEK 16: Overige informatie
▼M51
```

### eu-reach-regulation-1907-2006 p-f6698efb2b55f2c6fd4b81b8 (cited by lk-8ea88a39-7eac-49e1-9d25-9b893cc36454)

```text
BIJLAGE III
CRITERIA VOOR STOFFEN DIE IN HOEVEELHEDEN TUSSEN 1 EN 10 TON ZIJN GEREGISTREERD
Criteria voor stoffen, en in voorkomend geval nanovormen daarvan, die in hoeveelheden tussen 1 en 10 ton zijn geregistreerd, onder verwijzing naar artikel 12, lid 1, onder a) en b):
a)
stoffen waarvan is voorspeld (bijvoorbeeld door de toepassing van (Q)SAR's of op grond van andere gegevens) dat zij waarschijnlijk voldoen aan de criteria voor indeling in categorie 1A of 1B van de gevarenklassen „kankerverwekkendheid”, „mutageniteit in geslachtscellen” of „voortplantingstoxiciteit”, dan wel aan de criteria in bijlage XIII;
b)
stoffen:
i)
met een dispersief of diffuus gebruik, in het bijzonder wanneer zij in mengsels voor de consument zijn gebruikt of in gebruiksvoorwerpen zijn verwerkt, en
ii)
stoffen waarvan is voorspeld (bijvoorbeeld door de toepassing van (Q)SAR's of op grond van andere gegevens) dat zij waarschijnlijk voldoen aan de criteria voor indeling in de gevarenklassen voor gezondheids- of milieugevaren of onderverdelingen daarvan overeenkomstig Verordening (EG) nr. 1272/2008, of voor stoffen met nanovormen, tenzij die nanovormen oplosbaar zijn in biologische media en in milieucompartimenten.
▼M2
BIJLAGE IV
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER a)
Einecs-nr.
Naam/Groep
CAS-nr.
200-061-5
D-glucitol C6H14O6
50-70-4
```

### eu-reach-regulation-1907-2006 p-cb0d2a5265baea2ab6c87e20 (context by lk-8ea88a39-7eac-49e1-9d25-9b893cc36454)

```text
200-066-2
Ascorbinezuur C6H8O6
50-81-7
200-075-1
Glucose C6H12O6
50-99-7
200-233-3
Fructose C6H12O6
57-48-7
200-294-2
L-lysine C6H14N2O2
56-87-1
200-334-9
Saccharose, zuiver C12H22O11
57-50-1
200-405-4
α-tocoferylacetaat C31H52O3
58-95-7
200-416-4
Galactose C6H12O6
```

### eu-reach-regulation-1907-2006 p-db1344ddf3a428cd05580779 (cited by lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f, lk-c34917c0-a8cb-4672-87db-137564bc8555)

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

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-a0e931a9-797c-4080-8aa1-289a836b9dc2)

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

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-a0e931a9-797c-4080-8aa1-289a836b9dc2)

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

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-a0e931a9-797c-4080-8aa1-289a836b9dc2)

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

### eu-ai-act-regulation-2024-1689 p-4cc2465851bc3481408dccbf (cited by lk-a0e931a9-797c-4080-8aa1-289a836b9dc2)

```text
02024R1689 — NL — 27.07.2026 — 001.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2024/1689 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 13 juni 2024
tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144, en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie)
(Voor de EER relevante tekst)
(PB L 1689 van 12.7.2024, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2026/1744 VAN HET EUROPEES PARLEMENT EN DE RAAD van 8 juli 2026
L 1744
1
24.7.2026
Gerectificeerd bij:
C1
```

### eu-ai-act-regulation-2024-1689 p-8b57b06bbb8864f1a33f2266 (context by lk-a0e931a9-797c-4080-8aa1-289a836b9dc2)

```text
Rectificatie, PB L 91038, 19.12.2025, blz. 1 (2024/1689)
►C2
Rectificatie, PB L 90343, 4.5.2026, blz. 1 (2024/1689)
▼B
VERORDENING (EU) 2024/1689 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 13 juni 2024
tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144, en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie)
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-clp-regulation-1272-2008 p-3cd9bb09d59659049b69704d (context by lk-a25f1709-2c90-48a5-b773-9ca730bb2c08, lk-a25f170a-2c90-48a5-b773-9ca730bb2c09)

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

### eu-clp-regulation-1272-2008 p-3b756b376540ea2314d4a727 (cited by lk-a25f1709-2c90-48a5-b773-9ca730bb2c08, lk-a25f170a-2c90-48a5-b773-9ca730bb2c09)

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

### eu-clp-regulation-1272-2008 p-533c4bf280d2c64e3ed39a0a (cited by lk-a25f1709-2c90-48a5-b773-9ca730bb2c08, lk-a25f170a-2c90-48a5-b773-9ca730bb2c09)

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

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context by lk-a25f1709-2c90-48a5-b773-9ca730bb2c08)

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

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-a25f1709-2c90-48a5-b773-9ca730bb2c08, lk-a25f170a-2c90-48a5-b773-9ca730bb2c09)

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

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-a25f1709-2c90-48a5-b773-9ca730bb2c08, lk-a25f170a-2c90-48a5-b773-9ca730bb2c09)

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

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-a25f1709-2c90-48a5-b773-9ca730bb2c08, lk-a25f170a-2c90-48a5-b773-9ca730bb2c09)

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

### eu-clp-regulation-1272-2008 p-01117a3835d78b13debedc44 (context by lk-a25f170a-2c90-48a5-b773-9ca730bb2c09)

```text
b) in de kolom „Beperkingsvoorwaarden” van de tabel wordt vermelding 28 als volgt gewijzigd:
i) punt 1, tweede streepje, wordt vervangen door:
— „—
hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.”;
ii) punt 2, onder d), wordt vervangen door:
„d)
kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen.”.
```

### eu-clp-regulation-1272-2008 p-7fa81318c8693592641c1c14 (context by lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e)

```text
10 < C ≤ 25 % | ± 10 %
25 < C ≤ 100 % | ± 5 %
▼M19
1.1.3.7. Aerosolen
Bij de indeling van mengsels die onder de afdelingen 3.1, 3.2, 3.3, 3.4, 3.8 en 3.9 vallen, wordt een aerosolvorm van een mengsel in dezelfde gevarencategorie ingedeeld als het onderzochte, niet in aerosolvorm gebrachte mengsel, mits het toegevoegde drijfgas bij het sproeien geen invloed heeft op de gevaarlijke eigenschappen van het mengsel.
▼M2
1.2. Etikettering
1.2.1. Algemene voorschriften voor het aanbrengen van etiketten krachtens artikel 31
1.2.1.1. | De gevarenpictogrammen hebben de vorm van een vierkant op zijn punt.
1.2.1.2. | Voor de in bijlage V vermelde gevarenpictogrammen wordt een zwart symbool op een witte achtergrond gebruikt in een rood kader dat groot genoeg is om duidelijk zichtbaar te zijn.
1.2.1.3. | Elk gevarenpictogram beslaat ten minste een vijftiende deel van de minimumoppervlakte van het etiket die bestemd is voor de krachtens artikel 17 vereiste informatie. De oppervlakte van elk gevarenpictogram is niet minder dan 1 cm2.
1.2.1.4. | De afmetingen van het etiket en van elk pictogram zijn als volgt: Tabel 1.3 Minimumafmetingen van de etiketten en pictogrammen Inhoud van de verpakking | Afmetingen van het etiket (in mm) voor de krachtens artikel 17 vereiste informatie | Afmetingen van elk pictogram (in mm) Niet meer dan 3 l: | zo mogelijk ten minste 52 × 74 | niet kleiner dan 10 × 10 zo mogelijk ten minste 16 × 16 Meer dan 3 l, maar niet meer dan 50 l: | ten minste 74 × 105 | ten minste 23 × 23 Meer dan 50 l, maar niet meer dan 500 l: | ten minste 105 × 148 | ten minste 32 × 32 Meer dan 500 l: | ten minste 148 × 210 | ten minste 46 × 46
▼M37
1.2.1.6. | Uitvouwbare etiketten 1.2.1.6.1. De voorpagina van het uitvouwbare etiket bevat ten minste de volgende elementen: i) de naam, adres en telefoonnummer van de leveranciers; ii) nominale hoeveelheid van de stof of het mengsel in de aan het publiek aangeboden verpakking, tenzij die hoeveelheid elders op de verpakking wordt vermeld; ▼C16 iii) productidentificaties overeenkomstig artikel 18, lid 2, voor stoffen en artikel 18, lid 3, punt a), voor mengsels in alle talen van het etiket die in de binnenpagina’s worden gebruikt; ▼M37 iv) indien van toepassing, de gevarenpictogrammen; v) indien van toepassing, de signaalwoorden in alle talen van het etiket die in de binnenpagina’s worden gebruikt; vi) in voorkomend geval, de unieke formule-identificatie, tenzij deze overeenkomstig deel A, punt 5.3, van bijlage VIII bij deze verordening op de binnenverpakking is gedrukt of aangebracht; vii) een verwijzing naar de volledige veiligheidsinformatie in het uitvouwbare etiket in alle talen van het etiket, of een symbool om de gebruiker ervan in kennis te stellen dat het etiket kan worden geopend en om erop te wijzen dat er binnenpagina’s zijn met aanvullende informatie; viii) een afkorting van de taal (landcode of taalcode) voor alle talen die in de binnenpagina’s worden gebruikt. 1.2.1.6.2. De binnenbladzijden van het uitvouwbare etiket bevatten alle in artikel 17, lid 1, bepaalde etiketteringselementen, met uitzondering van het gevarenpictogram en de leveranciersidentificatie, in elk van de op de voorpagina vermelde talen en gegroepeerd per taal, met gebruikmaking van de afkorting van de taal (landcode of taalcode). 1.2.1.6.3. De achterpagina van het uitvouwbare etiket bevat alle etiketteringselementen die op de voorpagina worden vermeld, met uitzondering van de afkortingen voor de talen die in de binnenpagina’s worden gebruikt.
▼B
1.3. Afwijkingen van de etiketteringsvoorschriften in bijzondere gevallen
Overeenkomstig artikel 23 zijn de volgende afwijkingen van toepassing:
1.3.1. Transportabele gasflessen
Bij transportabele gasflessen met een watercapaciteit van 150 liter of minder mag:
a) gebruik worden gemaakt van de opmaak en de afmetingen die zijn voorgeschreven in de meest recente uitgave van de norm ISO 7225 „Gasflessen — Veiligheidsetiketten”. In dit geval mag het etiket de gangbare benaming of de industriële of handelsbenaming van de stof of het mengsel dragen, mits de namen van de gevaarlijke stoffen in een mengsel duidelijk en onuitwisbaar op de buitenkant van de gasfles worden vermeld; of
```

### eu-clp-regulation-1272-2008 p-868dfc31b3a11cf9e21e67c9 (cited by lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e)

```text
b) de in artikel 17 gespecificeerde informatie worden verstrekt op een duurzaam op de fles aangebracht informatieschijfje of -plaatje.
1.3.2. Gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas (LPG)
▼M19
1.3.2.1. Indien propaan, butaan en vloeibaar petroleumgas of een mengsel dat deze stoffen bevat en overeenkomstig de criteria van deze bijlage is ingedeeld, in gesloten navulbare flessen of in niet-navulbare gashouders in de zin van EN 417 op de markt wordt gebracht, waarbij zij alleen vrijkomen voor verbranding (meest recente uitgave van EN 417, inzake „metalen gashouders voor vloeibaar gas (LPG) voor eenmalig gebruik, met of zonder ventiel, voor gebruik met draagbare toestellen — Bouw, inspectie, beproeving en merken”), hoeven deze flessen of houders alleen te worden voorzien van een etiket met het passende pictogram en de gevarenaanduiding en veiligheidsaanbevelingen voor ontvlambaarheid.
▼B
1.3.2.2. Op het etiket behoeft geen informatie over de effecten op de gezondheid van de mens en op het milieu te worden vermeld. In plaats daarvan verstrekt de leverancier de informatie over de effecten op de gezondheid van de mens en op het milieu via het veiligheidsinformatieblad aan downstreamgebruikers of distributeurs.
1.3.2.3. Aan consumenten moet voldoende informatie worden verstrekt om hen in staat te stellen alle nodige maatregelen ter bescherming van de veiligheid en gezondheid te nemen.
1.3.3. Aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld
Met het oog op de toepassing van punt 3.10.4 is voor stoffen of mengsels die overeenkomstig de criteria van de punten 3.10.2 en 3.10.3 zijn ingedeeld, geen etikettering voor dat gevaar vereist wanneer zij in spuitbussen of houders met een vaste verstuiver op de markt worden gebracht.
1.3.4. Metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten
1.3.4.1. Voor metalen in massieve vorm, legeringen, mengsels die polymeren bevatten en mengsels die elastomeren bevatten, is op grond van deze bijlage geen etiket vereist indien zij, ondanks hun indeling als gevaarlijk overeenkomstig de criteria van deze bijlage, in de vorm waarin ze op de markt worden gebracht geen gevaar opleveren voor de gezondheid van de mens bij inademing, opname door de mond of contact met de huid, en evenmin een gevaar voor het aquatisch milieu vormen.
1.3.4.2. In plaats daarvan verstrekt de leverancier deze informatie via het veiligheidsinformatieblad aan downstreamgebruikers en distributeurs.
1.3.5. Ontplofbare stoffen die met het oog op hun explosieve of pyrotechnische eigenschappen op de markt worden gebracht
Ontplofbare stoffen zoals bedoeld in punt 2.1, die met het oog op hun explosieve of pyrotechnische eigenschappen op de markt worden gebracht, worden uitsluitend overeenkomstig de voorschriften voor ontplofbare stoffen geëtiketteerd en verpakt.
▼M12
1.3.6. Stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of voor ernstig oogletsel (categorie 1)
Het gevarenpictogram GHS05 is niet vereist op het etiket van stoffen of mengsels in afgewerkte vorm die zijn verpakt voor gebruik door de consument en zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of voor ernstig oogletsel (categorie 1).
▼M37
1.3.7. Munitie
In het geval van munitie die een stof of mengsel is en die door een vuurwapen wordt afgeschoten, mogen de etiketteringselementen op de tussenverpakking worden aangebracht in plaats van op de binnenverpakking, of, indien er geen tussenverpakking is, op de buitenverpakking.
```

### eu-clp-regulation-1272-2008 p-6ae08652bf14fa74f23b7ef7 (context by lk-a25f170f-2c90-48a5-b773-9ca730bb2c0e)

```text
▼B
1.4. Verzoek tot gebruik van een andere chemische naam
1.4.1. Verzoeken tot gebruik van een andere chemische naam uit hoofde van artikel 24 kunnen alleen worden ingewilligd wanneer
I) voor deze stof in de Gemeenschap geen blootstellingsgrens voor de werkplek is vastgesteld en
II) de fabrikant, importeur of downstreamgebruiker kan aantonen dat met het gebruik van een andere chemische naam wordt voldaan aan de eis om voldoende informatie te verstrekken opdat de nodige voorzorgsmaatregelen op het gebied van gezondheid en veiligheid op de werkplek kunnen worden genomen, en aan de eis dat de risico's die uit de verwerking van het mengsel voortvloeien, kunnen worden beheerst; en tevens
III) de stof uitsluitend in een of meerdere van de volgende gevarencategorieën is ingedeeld:
a) een van de gevarencategorieën vermeld in deel 2 van deze bijlage;
b) acute toxiciteit, categorie 4;
c) huidcorrosie/-irritatie, categorie 2;
d) ernstig oogletsel/oogirritatie, categorie 2;
e) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 2 of 3;
f) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2;
g) gevaar voor het aquatisch milieu, chronisch, categorie 3 of 4.
1.4.2. De keuze van de chemische naam (namen) voor mengsels die voor de geur- of reukstoffensector zijn bestemd
Voor stoffen die in de natuur voorkomen, kan een chemische naam of kunnen chemische namen van het type „etherische olie van …” of „extract van …” worden gebruikt in plaats van de chemische namen van de bestanddelen van die etherische olie of dat extract bedoeld in artikel 18, lid 3, onder b).
1.5. Vrijstelling van de etiketterings- en verpakkingsvoorschriften
▼M37
1.5.1. Vrijstelling van artikel 31 overeenkomstig artikel 29, lid 1
1.5.1.1. Indien artikel 29, lid 1, van toepassing is, kunnen de etiketteringselementen zoals bedoeld in artikel 17 aangebracht worden op een hangkaartje of op een buitenverpakking.
1.5.1.2. Indien punt 1.5.1.1 van toepassing is, staan op het etiket van een binnenverpakking ten minste de gevarenpictogrammen, de signaalwoorden, de in artikel 18, lid 2, bedoelde productidentificatie voor stoffen of de in artikel 18, lid 3, punt a), bedoelde handelsnaam of benaming voor mengsels, alsmede de naam en het telefoonnummer van de leveranciers van de stof of het mengsel vermeld.
```

### eu-reach-regulation-1907-2006 p-f7d0ff5a24ec10770444ee74 (context by lk-a76e0e73-a69d-4506-b867-cdd7498e3539)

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

### eu-reach-regulation-1907-2006 p-7582e3a5f0b19f479ab1267d (context by lk-a835d4a0-8022-449a-8ed9-a467a392c8ca)

```text
Artikel 6
Algemene registratieplicht voor stoffen als zodanig of in ►M3 mengsels ◄
1.
Behalve wanneer in deze verordening anders is bepaald, dient elke fabrikant of importeur die een stof, als zodanig of in een of meer ►M3 mengsels ◄ , in hoeveelheden van 1 ton of meer per jaar vervaardigt of invoert, een registratie bij het Agentschap in.
2.
Op monomeren die als locatiegebonden geïsoleerd tussenproduct of als vervoerd geïsoleerd tussenproduct worden gebruikt, zijn de artikelen 17 en 18 niet van toepassing.
3.
De fabrikant of importeur van een polymeer dient voor de monomeren of andere stoffen die nog niet zijn geregistreerd door een actor hogerop in de toeleveringsketen, een registratie bij het Agentschap in indien aan beide onderstaande voorwaarden is voldaan:
a)
het polymeer bestaat uit minimaal 2 gewichtsprocent (g/g) van die monomeren of andere stoffen in de vorm van monomeereenheden en chemisch gebonden stoffen;
b)
de totale hoeveelheid van die monomeren of andere stoffen bedraagt 1 ton of meer per jaar.
4.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
```

### eu-reach-regulation-1907-2006 p-dc516afe4f7de7e76e72c52f (cited by lk-a835d4a0-8022-449a-8ed9-a467a392c8ca)

```text
Artikel 7
Registratie en mededeling van stoffen in voorwerpen
1.
De producent of importeur van voorwerpen dient voor elke in die voorwerpen opgenomen stof een registratie bij het Agentschap in indien aan alle onderstaande voorwaarden is voldaan:
a)
de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;
b)
de stof is bedoeld om bij normale of redelijkerwijs te voorziene gebruiksomstandigheden vrij te komen.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
2.
Een producent of importeur van voorwerpen dient overeenkomstig lid 4 van dit artikel aan het Agentschap informatie te doen toekomen indien een stof voldoet aan de criteria van artikel 57 en wordt geïdentificeerd overeenkomstig artikel 59, lid 1, en indien aan alle onderstaande voorwaarden is voldaan:
a)
de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;
b)
de stof is in een concentratie van meer dan 0,1 gewichtsprocent (g/g) in die voorwerpen aanwezig.
3.
Lid 2 is niet van toepassing wanneer de producent of importeur blootstelling van de mens of het milieu bij normale of redelijkerwijs te voorziene gebruiksomstandigheden, inclusief verwijdering, kan uitsluiten. In dat geval verstrekt de producent of importeur de afnemer van het voorwerp passende instructies.
4.
De volgende informatie wordt meegedeeld:
a)
```

### eu-reach-regulation-1907-2006 p-a550ce8357f434ea2b89d1fb (context by lk-a835d4a0-8022-449a-8ed9-a467a392c8ca)

```text
de identiteit en de contactgegevens van de producent of importeur overeenkomstig punt 1 van bijlage VI, met uitzondering van hun eigen gebruikslocaties;
b)
de in artikel 20, lid 1, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4. van bijlage VI;
d)
de indeling en etikettering van de stoffen overeenkomstig de punten 4.1 en 4.2 van bijlage VI;
e)
een beknopte beschrijving van de vorm(en) van gebruik van de stof in het voorwerp overeenkomstig punt 3.5 van bijlage VI, alsook van de vormen van gebruik van het voorwerp of de voorwerpen;
f)
de hoeveelheidsklasse van de stof, bijvoorbeeld 1-10 ton, 10-100 ton enz.
5.
Het Agentschap kan besluiten dat de producent of importeur van voorwerpen wordt verplicht voor elke in die voorwerpen opgenomen stof een registratie overeenkomstig deze titel in te dienen indien aan alle onderstaande voorwaarden is voldaan:
a)
de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;
b)
het Agentschap heeft redenen om te vermoeden dat:
i)
de stof vrijkomt uit de voorwerpen; en
ii)
```

### eu-reach-regulation-1907-2006 p-e2258beaf2a5a00bc8dfed6e (cited by lk-a835d4a0-8022-449a-8ed9-a467a392c8ca, lk-cf989c88-464b-4485-9fbe-78a1c9da1f4b)

```text
het vrijkomen van de stof uit de voorwerpen een gevaar vormt voor de gezondheid van de mens of voor het milieu;
c)
de stof valt niet onder lid 1.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
6.
De leden 1 tot en met 5 zijn niet van toepassing op stoffen die reeds voor dat gebruik zijn geregistreerd.
7.
De leden 2, 3 en 4 zijn zes maanden na de identificatie van een stof overeenkomstig artikel 59, lid 1, van toepassing, vanaf 1 juni 2011.
8.
Maatregelen ter uitvoering van de leden 1 tot en met 7, worden vastgesteld volgens de in artikel 133, lid 3, bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-206f542138676543217eb6a7 (cited by lk-a835d4a0-8022-449a-8ed9-a467a392c8ca, lk-cf989c88-464b-4485-9fbe-78a1c9da1f4b)

```text
Artikel 8
Enige vertegenwoordiger van een buiten de Gemeenschap gevestigde fabrikant
1.
Een buiten de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die een stof als zodanig dan wel in ►M3 mengsels ◄ of in voorwerpen vervaardigt, een ►M3 mengsel ◄ formuleert of een voorwerp vervaardigt dat in de Gemeenschap wordt ingevoerd, kan met wederzijdse instemming een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon aanwijzen om als zijn enige vertegenwoordiger de verplichtingen voor importeurs overeenkomstig deze titel te vervullen.
2.
De vertegenwoordiger voldoet tevens aan alle andere verplichtingen voor importeurs overeenkomstig deze verordening. Hij moet daarom voldoende kennis hebben van de praktische hantering van stoffen en van de informatie over die stoffen en hij moet, onverminderd artikel 36, actuele informatie beschikbaar houden over de ingevoerde hoeveelheden en de afnemers aan wie stoffen zijn verkocht, alsmede over de verstrekking van de recentste versie van het veiligheidsinformatieblad bedoeld in artikel 31.
3.
Indien overeenkomstig de leden 1 en 2, een vertegenwoordiger wordt aangewezen, stelt de buiten de Gemeenschap gevestigde fabrikant de importeurs in dezelfde toeleveringsketen daarvan op de hoogte. Deze importeurs worden voor de toepassing van deze verordening als downstreamgebruikers beschouwd.
```

### eu-reach-regulation-1907-2006 p-c92ec317992b1cb81a18a7f1 (context by lk-a9bfbaef-f2c9-4ad3-985a-f051831eb005)

```text
Artikel 65
Verplichtingen van houders van een autorisatie
Onverminderd de ►M3 Richtlijn 67/548/EEG, Verordening (EG) nr. 1272/2008 ◄ ►M3 ————— ◄ vermelden houders van een autorisatie en downstreamgebruikers als bedoeld in artikel 56, lid 2, die de stoffen in een ►M3 mengsel ◄ opnemen, het nummer van de autorisatie op het etiket voordat een stof of een ►M3 mengsel ◄ dat de stof bevat, voor een bepaald toegelaten gebruik in de handel wordt gebracht. Dit dient onverwijld te geschieden zodra het nummer van de autorisatie overeenkomstig artikel 64, lid 9, voor het publiek beschikbaar is gesteld.
```

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (cited by lk-a9bfbaef-f2c9-4ad3-985a-f051831eb005)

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

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (context by lk-a9bfbaef-f2c9-4ad3-985a-f051831eb005)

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

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (cited by lk-b44bcebb-6061-454d-bfcc-83861c3240d7, lk-c632806f-6da2-4c0f-aa1d-02339c479a6d)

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

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (cited by lk-b44bcebb-6061-454d-bfcc-83861c3240d7, lk-c632806f-6da2-4c0f-aa1d-02339c479a6d)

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

### eu-reach-regulation-1907-2006 p-676667944185de7107e5e85a (context by lk-b44bcebb-6061-454d-bfcc-83861c3240d7)

```text
40.
„niet chemisch gewijzigde stof”: stof waarvan de chemische structuur ongewijzigd blijft ook al heeft hij een chemisch proces, een chemische behandeling of een fysische mineralogische transformatie ondergaan, bijvoorbeeld ter verwijdering van onzuiverheden;
41.
„metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden.
```

### eu-reach-regulation-1907-2006 p-d551cd1f36c9232f749b1a78 (context by lk-c34917c0-a8cb-4672-87db-137564bc8555)

```text
Artikel 33
Verplichting om informatie door te geven over stoffen in voorwerpen
1.
Elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, verstrekt de afnemer van het voorwerp voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
2.
Op verzoek van een consument verstrekt elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, de consument voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
De desbetreffende informatie wordt gratis verstrekt binnen 45 dagen na ontvangst van het verzoek.
```

### eu-reach-regulation-1907-2006 p-f70fd7dd5ed4571056025155 (context by lk-c632806f-6da2-4c0f-aa1d-02339c479a6d)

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

### eu-reach-regulation-1907-2006 p-4daae52a5012f1fc028952c6 (context by lk-cf989c88-464b-4485-9fbe-78a1c9da1f4b)

```text
Artikel 9
Vrijstelling van de algemene registratieplicht voor onderzoek en ontwikkeling gericht op producten en procedés
1.
De artikelen 5, 6, 7, 17, 18 en 21 zijn gedurende vijf jaar niet van toepassing op stoffen die in de Gemeenschap worden vervaardigd of ingevoerd in een hoeveelheid die beperkt is tot de doeleinden van op producten en procedés gericht(e) onderzoek en ontwikkeling die door een fabrikant of importeur of producent van voorwerpen zelf of in samenwerking met vermelde afnemers worden verricht.
2.
Voor de toepassing van lid 1 stelt de fabrikant of importeur of producent van voorwerpen het Agentschap op de hoogte van de volgende informatie:
a)
de identiteit van de fabrikant of importeur of producent van voorwerpen overeenkomstig punt 1 van bijlage VI;
b)
de identiteit van de stof overeenkomstig punt 2 van bijlage VI;
c)
de eventuele indeling van de stof overeenkomstig punt 4 van bijlage VI;
d)
de geschatte hoeveelheid overeenkomstig punt 3.1 van bijlage VI;
e)
de in lid 1 bedoelde lijst van vermelde afnemers, met inbegrip van hun namen en adressen.
Bij het op de hoogte stellen wordt de overeenkomstig titel IX vereiste vergoeding betaald.
De in lid 1 vermelde termijn gaat in op het moment waarop het Agentschap op de hoogte wordt gesteld.
3.
Het Agentschap controleert de informatie waarvan het op de hoogte is gesteld op volledigheid, en artikel 20, lid 2, is van overeenkomstige toepassing. Het Agentschap kent een nummer toe aan de informatie waarvan het op de hoogte is gesteld, stelt de datum vast waarop het op de hoogte is gesteld, die overeenkomt met de datum waarop de informatie bij het Agentschap is ontvangen, en deelt dat nummer en die datum terstond aan de betrokken fabrikant of importeur of producent van voorwerpen mee. Het Agentschap deelt deze informatie tevens mee aan de bevoegde instantie van de betrokken lidstaat (lidstaten).
```


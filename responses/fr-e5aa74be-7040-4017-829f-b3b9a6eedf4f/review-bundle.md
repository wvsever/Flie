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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 0c8e041bcc09db9bc4387747bf3a9be47dd17015"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 0c8e041bcc09db9bc4387747bf3a9be47dd17015"
 }
]
```

## lk-60b54cf4-1f77-4b86-be15-b758bed71af7

- inputSha256: `14373d5afeb5cc9a9d6fd84795895a43a1f6c1ed85b0e7bc8d341e1418467e5b`
- dependencyDigests: `{"lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6": "5cc94c3f66d14cad000742bf4dd459a3d49fb387da46bb6aaa48be4995a1a489", "lk-f793ddba-9b96-4760-b439-e4d89770c3f3": "a52c698f91bbd4bba96856bdc11691241fd7f66049f9b0e3ae5f957a59f444a9"}`
- passages: dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (context), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (cited), dangerous-goods-royal-decree-2009/p-62249fd95038a2de4e0714e8 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60b54cf4-1f77-4b86-be15-b758bed71af7","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.6: if the new visit again shows deficiencies, the minister's delegate withdraws the permission of the IBC owner or holder to do its own periodic tests and inspections","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste één maal per jaar gecontroleerd door een erkende instelling."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."}],"actor":{"text":"Delegate of the Minister (gemachtigde van de Minister).","evidenceIds":["e1","e2"]},"action":{"text":"Withdraws the permission to carry out the periodic tests and inspections on IBCs.","evidenceIds":["e2"]},"conditions":[{"text":"The owner or holder has the permission under point 2.4 to carry out the periodic tests and inspections itself; it is checked by a recognised institution at least once a year.","evidenceIds":["e3"]},{"text":"Deficiencies were found again during the new visit and the recognised institution informs the delegate of them.","evidenceIds":["e1"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]}],"limitations":["\"Deze\" in the last sentence is read as the delegate, the person named last and the one who gives the permission under point 2.4. The text sets no time limit for the withdrawal and says nothing on a hearing, an appeal or a new application.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-510c1a3a-0552-412b-bb82-464147b6a031, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-510c1a3a-0552-412b-bb82-464147b6a031","evidenceIds":["e2"],"note":"Successor for point 2.6, third paragraph, second sentence: withdrawal by the delegate."},{"type":"DEPENDS_ON","target":"lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6","evidenceIds":["e1"],"note":"The withdrawal follows the notice of repeated deficiencies."},{"type":"DEPENDS_ON","target":"lk-f793ddba-9b96-4760-b439-e4d89770c3f3","evidenceIds":["e2"],"note":"The permission withdrawn is the one given under point 2.4."}]}
```

## lk-938b197c-c68d-42b8-822b-144ee1d31549

- inputSha256: `1ea6df9cf294a6e0872346ccea2f4440aba0109d6496b1b75e92f24c3f90128e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (cited), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-2badf32b04757d45c65b3390 (context), eu-clp-regulation-1272-2008/p-7a0d20632333fecef5936a43 (cited), eu-clp-regulation-1272-2008/p-eaaa084eba524abb879fbe98 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-938b197c-c68d-42b8-822b-144ee1d31549","kind":"reference","title":"CLP Annex IV: P305 + P351 + P338 is the eye-contact response statement for skin corrosion category 1, 1A, 1B or 1C, serious eye damage category 1 and eye irritation category 2","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1\nOogirritatie (afdeling 3.3) | 2"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7a0d20632333fecef5936a43","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P305 + P351 + P338 P310 | P305 + P351 + P338 P337 + P313"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Annex IV part 1 lists the combined statement P305 + P351 + P338 (in case of eye contact: rinse cautiously with water for several minutes; remove contact lenses, if possible; continue rinsing) for the three class and category sets in the conditions. The supplier uses it on the label where the statement is selected for the product.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The product is classified for skin corrosion (section 3.2) category 1, 1A, 1B or 1C, or for serious eye damage/eye irritation (section 3.3) category 1, or for eye irritation (section 3.3) category 2. Annex I table 3.3.5 also lists the statement for both categories of section 3.3.","evidenceIds":["e1","e4","e5"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the two section 3.3 rows of the entry were added and the kind was changed from definition to reference, because the entry is a precautionary statement with selection criteria. Not yet independently reviewed."]}
```

## lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5

- inputSha256: `ed4c08d6a8cef881d980c8f0a97c6adbb6b7abb0673c98f708467930a5fbc70d`
- dependencyDigests: `{"lk-f7af966f-df28-4c88-818f-26be9a448e9b": "5b62e415c15a3cc18340ecc6e4470f6daff3d7367cf2e14871cbc377ec7c2290"}`
- passages: dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (cited), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (context), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.4: an IBC owner or holder that wants permission to do its own periodic inspections must file a dossier with the minister's delegate, containing the institution's report, the identity of the person responsible and an image of the mark used","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :\n- het rapport van de erkende instelling, bedoeld in 2.3;\n- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;\n- een afbeelding van het gebruikte waarmerk."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."}],"actor":{"text":"Owner or holder of IBCs that seeks the permission.","evidenceIds":["e1","e2"]},"action":{"text":"Must file a dossier with the minister's delegate containing: the report of the recognised institution under point 2.3; the name and identification details of the person responsible for the periodic tests and inspections of the IBCs; and an image of the mark used.","evidenceIds":["e1"]},"conditions":[{"text":"The owner or holder of intermediate bulk containers (IBCs) wants to carry out the periodic leakproofness tests and inspections itself, instead of having a recognised institution do them; it then needs to meet the conditions of point 2.2 and have the permission of the minister's delegate.","evidenceIds":["e3","e2"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]}],"limitations":["Not a dossier required of every carrier or IBC owner. The text sets no filing deadline or form.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-864272d3-0e10-4d82-86d8-40d917369d70, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-864272d3-0e10-4d82-86d8-40d917369d70","evidenceIds":["e1"],"note":"Successor for point 2.4, first paragraph: the dossier of the owner or holder."},{"type":"DEPENDS_ON","target":"lk-f7af966f-df28-4c88-818f-26be9a448e9b","evidenceIds":["e1"],"note":"The dossier must contain the report drawn up under point 2.3."}]}
```

## lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6

- inputSha256: `5cc94c3f66d14cad000742bf4dd459a3d49fb387da46bb6aaa48be4995a1a489`
- dependencyDigests: `{"lk-b87b7a13-68e8-4060-97e5-a86d497f4c87": "f07b1e6ab324457a78c1a17b492f601cd904b73ec9ebcb767497c81b5aa45eef"}`
- passages: dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (context), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (cited), dangerous-goods-royal-decree-2009/p-62249fd95038a2de4e0714e8 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.6: if the new visit again shows deficiencies, the recognised institution informs the minister's delegate immediately","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste één maal per jaar gecontroleerd door een erkende instelling."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."}],"actor":{"text":"The recognised institution that made the new visit.","evidenceIds":["e1"]},"action":{"text":"Informs the minister's delegate of the repeated deficiencies.","evidenceIds":["e1"]},"conditions":[{"text":"The owner or holder has the permission under point 2.4 to carry out the periodic tests and inspections itself; it is checked by a recognised institution at least once a year.","evidenceIds":["e2"]},{"text":"Deficiencies are found again during the new visit that followed an earlier check with deficiencies.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]}],"timing":[{"text":"Immediately (onmiddellijk).","evidenceIds":["e1"]}],"limitations":["The text does not define \"immediately\" in days and prescribes no form.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-510c1a3a-0552-412b-bb82-464147b6a031, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-510c1a3a-0552-412b-bb82-464147b6a031","evidenceIds":["e1"],"note":"Successor for point 2.6, third paragraph, first sentence: immediate notice of repeated deficiencies."},{"type":"DEPENDS_ON","target":"lk-b87b7a13-68e8-4060-97e5-a86d497f4c87","evidenceIds":["e1"],"note":"The duty arises from the findings of the new visit."}]}
```

## lk-b87b7a13-68e8-4060-97e5-a86d497f4c87

- inputSha256: `f07b1e6ab324457a78c1a17b492f601cd904b73ec9ebcb767497c81b5aa45eef`
- dependencyDigests: `{"lk-f793ddba-9b96-4760-b439-e4d89770c3f3": "a52c698f91bbd4bba96856bdc11691241fd7f66049f9b0e3ae5f957a59f444a9"}`
- passages: dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (context), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (cited), dangerous-goods-royal-decree-2009/p-62249fd95038a2de4e0714e8 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b87b7a13-68e8-4060-97e5-a86d497f4c87","kind":"deadline","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.6: when a check of an authorised IBC owner or holder shows deficiencies, the same recognised institution makes a new visit within three months and informs the minister's delegate","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste één maal per jaar gecontroleerd door een erkende instelling."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."}],"actor":{"text":"The recognised institution that made the check.","evidenceIds":["e1"]},"action":{"text":"Makes a new visit to the authorised owner or holder and informs the minister's delegate.","evidenceIds":["e1"]},"conditions":[{"text":"The owner or holder has the permission under point 2.4 to carry out the periodic tests and inspections itself; it is checked by a recognised institution at least once a year.","evidenceIds":["e2"]},{"text":"The check shows deficiencies concerning these provisions.","evidenceIds":["e1"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e3","e4"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e5"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e6"]}],"timing":[{"text":"The new visit takes place within a period of three months.","evidenceIds":["e1"]}],"limitations":["The text does not state from which day the three months run, or when and about what exactly the delegate must be informed at this stage; these points stay UNKNOWN.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-510c1a3a-0552-412b-bb82-464147b6a031, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-510c1a3a-0552-412b-bb82-464147b6a031","evidenceIds":["e1"],"note":"Successor for point 2.6, second paragraph: follow-up visit and informing the delegate."},{"type":"DEPENDS_ON","target":"lk-f793ddba-9b96-4760-b439-e4d89770c3f3","evidenceIds":["e2"],"note":"The check concerns an owner or holder with the permission under point 2.4."}]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000001

- inputSha256: `a9c5ee17e5772bc69ded51c769692c7114e903fa1bce738dcf89832f96fb0b2a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7f20964fac466c180cf8beac (context), eu-clp-regulation-1272-2008/p-4858eb448e92a5557dd8b977 (cited), eu-clp-regulation-1272-2008/p-f0820b479ce8cfc03bd5bf42 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (cited), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context), eu-clp-regulation-1272-2008/p-2a56ff8fe43e2b4a656e3d66 (context), eu-clp-regulation-1272-2008/p-7335a09750685a3b206c495c (cited), eu-clp-regulation-1272-2008/p-c8aedc3091adc5e3fb52947f (context), eu-clp-regulation-1272-2008/p-aa26902f8ad12e68300d6829 (cited), eu-clp-regulation-1272-2008/p-98d75ac565ee3794e32b435b (context), eu-clp-regulation-1272-2008/p-01ada545e75ab6959d61d9e9 (context), eu-clp-regulation-1272-2008/p-8fe3897055308980fe61eea9 (cited), eu-clp-regulation-1272-2008/p-2372e2f90b6ff4e88ff1d0c6 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000001","kind":"reference","title":"CLP Annex IV: P371 (\"In case of major fire and large quantities:\") is listed for oxidising liquids and oxidising solids category 1 and desensitised explosives category 4, and is used in the combination P371 + P380 + P375","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4858eb448e92a5557dd8b977","quote":"P371 | In geval van grote brand en grote hoeveelheden: | Oxiderende vloeistoffen (afdeling 2.13) | 1"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4858eb448e92a5557dd8b977","quote":"Oxiderende vaste stoffen (afdeling 2.14) | 1\nOngevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"P371 + P380 + P375 | In geval van grote brand en grote hoeveelheden: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Oxiderende vloeistoffen (afdeling 2.13) | 1\nOxiderende vaste stoffen (afdeling 2.14) | 1\nOngevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7335a09750685a3b206c495c","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-aa26902f8ad12e68300d6829","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8fe3897055308980fe61eea9","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P370+ P380+ P375 | P370+ P380+ P375 | P370+ P380+ P375 | P371+ P380 + P375"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"P371 is only an opening phrase. Annex IV lists it for the classes in the conditions and lists, for the same classes, the combined statement P371 + P380 + P375 (in case of major fire and large quantities: evacuate; fight the fire remotely because of the risk of explosion). The Annex I label tables for these classes give only that combination for P371. The supplier uses it on the label where it is selected for the product.","evidenceIds":["e1","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The product is classified as an oxidising liquid (section 2.13) category 1, an oxidising solid (section 2.14) category 1 or a desensitised explosive (section 2.17) category 4.","evidenceIds":["e1","e4"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e9","e10"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the complete P371 entry was quoted and the combination P371 + P380 + P375 was added. Not yet independently reviewed."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000002

- inputSha256: `7b91a90a8e646bf4482ccbb7ae8ddd695bdb9e322872a9873e73f3a7c1959429`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f7e8df47803097d7a4dbd92c (context), eu-clp-regulation-1272-2008/p-408b56968f0120fe50c6f5b2 (cited), eu-clp-regulation-1272-2008/p-991f0a8887b48f54dadb0b59 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-dba3a405b9ff10781e7da85b (context), eu-clp-regulation-1272-2008/p-cea07afca17f0c50500d3a31 (cited), eu-clp-regulation-1272-2008/p-c1c902b8579efc06c042f9b6 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000002","kind":"obligation","title":"CLP Annex IV: a supplier that uses P308 + P311 on the label (specific target organ toxicity, single exposure, category 1 or 2) must specify an appropriate source of emergency medical advice","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-408b56968f0120fe50c6f5b2","quote":"P308 + P311 | NA (mogelijke) blootstelling: Een ANTIGIFCENTRUM/arts/… raadplegen. | Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cea07afca17f0c50500d3a31","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P308 + P311 P321 | P308 + P311 | P304 + P340 P312"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Must specify an appropriate source of emergency medical advice at the three dots of P308 + P311 (if exposed or possibly exposed: call a poison centre, doctor or …).","evidenceIds":["e1","e4"]},"conditions":[{"text":"The product is classified for specific target organ toxicity after single exposure (section 3.8) category 1 or 2. Annex I table 3.8.4 gives P308 + P311 for these two categories and other response statements for category 3.","evidenceIds":["e1","e5"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)). The duty concerns labels on which P308 + P311 is used.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the hazard class, categories and label selection were added as conditions. Not yet independently reviewed."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000003

- inputSha256: `d468b5671ad472f102c5d628cefef904ec971fe7641eba9fb87eef9c3f4769dc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-991f0a8887b48f54dadb0b59 (context), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (cited), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000003","kind":"obligation","title":"CLP Annex IV: a supplier that uses P370 + P378 (\"In case of fire: use … to extinguish\") on the label must specify suitable extinguishing media","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-258151f0bea1dd32bd5e8320","quote":"P370 + P378 | In geval van brand: blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot. … De fabrikant/leverancier moet geschikte middelen specificeren."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-258151f0bea1dd32bd5e8320","quote":"Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2\nZelfontledende stoffen en mengsels (afdeling 2.8) | Typen C, D, E, F\nPyrofore vloeistoffen (afdeling 2.9) | 1\nPyrofore vaste stoffen (afdeling 2.10) | 1\nStoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3\nOxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3\nOxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3\nOrganische peroxiden (afdeling 2.15) | Typen C, D, E, F"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Must specify suitable extinguishing media at the three dots of P370 + P378.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Annex IV lists P370 + P378 for flammable liquids (section 2.6) category 1, 2 or 3; flammable solids (2.7) category 1 or 2; self-reactive substances and mixtures (2.8) types C, D, E and F; pyrophoric liquids (2.9) category 1; pyrophoric solids (2.10) category 1; substances and mixtures which in contact with water emit flammable gases (2.12) category 1, 2 or 3; oxidising liquids (2.13) category 1, 2 or 3; oxidising solids (2.14) category 1, 2 or 3; and organic peroxides (2.15) types C, D, E and F.","evidenceIds":["e1","e5"]},{"text":"The entry also carries the condition for use \"if water increases the risk\". UNKNOWN: whether this condition concerns only flammable liquids or every class listed for the statement. The archived plain-text copy prints it once, on the flammable-liquids row, in the same cell as the duty to specify suitable media, and does not show how many table rows that cell covers.","evidenceIds":["e1","e5"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)). The duty concerns labels on which P370 + P378 is used.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","Missing source: the original layout (row spans) of Annex IV table 6.3, entry P370 + P378, in Regulation (EU) 2016/918 or in the consolidated HTML or PDF. Until it is read, do not apply the water condition to flammable liquids alone, and do not apply it to the other classes as if this were settled.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the complete entry was quoted, the classes were listed as conditions, and the reach of the water condition was recorded as unknown instead of being limited to flammable liquids. Not yet independently reviewed."]}
```

## lk-f793ddba-9b96-4760-b439-e4d89770c3f3

- inputSha256: `a52c698f91bbd4bba96856bdc11691241fd7f66049f9b0e3ae5f957a59f444a9`
- dependencyDigests: `{"lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5": "ed4c08d6a8cef881d980c8f0a97c6adbb6b7abb0673c98f708467930a5fbc70d"}`
- passages: dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (cited), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (context), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f793ddba-9b96-4760-b439-e4d89770c3f3","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.4: the minister's delegate gives an IBC owner or holder permission to do its own periodic inspections if the dossier shows that all conditions of point 2.2 are met","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."}],"actor":{"text":"Delegate of the Minister (gemachtigde van de Minister).","evidenceIds":["e1"]},"action":{"text":"Gives the owner or holder of IBCs the permission to carry out periodic tests and inspections on IBCs.","evidenceIds":["e1"]},"conditions":[{"text":"The dossier filed under point 2.4 shows that all conditions of point 2.2 are met.","evidenceIds":["e1"]},{"text":"The owner or holder of intermediate bulk containers (IBCs) wants to carry out the periodic leakproofness tests and inspections itself, instead of having a recognised institution do them; it then needs to meet the conditions of point 2.2 and have the permission of the minister's delegate.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]}],"limitations":["The text sets no decision deadline and no period of validity, and does not describe a refusal. The other provisions of the decree on the delegate were not analysed here.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-864272d3-0e10-4d82-86d8-40d917369d70, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-864272d3-0e10-4d82-86d8-40d917369d70","evidenceIds":["e1"],"note":"Successor for point 2.4, last paragraph: the permission given by the delegate."},{"type":"DEPENDS_ON","target":"lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5","evidenceIds":["e1"],"note":"The permission is decided on the dossier of the owner or holder."}]}
```

## lk-f7af966f-df28-4c88-818f-26be9a448e9b

- inputSha256: `5b62e415c15a3cc18340ecc6e4470f6daff3d7367cf2e14871cbc377ec7c2290`
- dependencyDigests: `{"lk-1bd5a3d8-2465-4473-808c-daf7e71adea4": "f11a43b57c3188ead27b818b1eca5d270abacb764db9d12b4434da6cee6641a0"}`
- passages: dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (cited), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (context), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7af966f-df28-4c88-818f-26be9a448e9b","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.3: a recognised institution must check whether an IBC owner or holder that wants to do its own periodic inspections meets the conditions of point 2.2, and draws up a report","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."}],"actor":{"text":"Recognised institution.","evidenceIds":["e1"]},"action":{"text":"Must check whether the conditions of point 2.2 are met and draws up a report of that check.","evidenceIds":["e1"]},"conditions":[{"text":"The owner or holder of intermediate bulk containers (IBCs) wants to carry out the periodic leakproofness tests and inspections itself, instead of having a recognised institution do them; it then needs to meet the conditions of point 2.2 and have the permission of the minister's delegate.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]}],"limitations":["The text sets no time limit for the check or the report and does not say who orders it.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-864272d3-0e10-4d82-86d8-40d917369d70, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-864272d3-0e10-4d82-86d8-40d917369d70","evidenceIds":["e1"],"note":"Successor for point 2.3: check and report by the recognised institution."},{"type":"DEPENDS_ON","target":"lk-1bd5a3d8-2465-4473-808c-daf7e71adea4","evidenceIds":["e1"],"note":"The check covers the conditions of point 2.2. The target states points 2.2.1 to 2.2.3 only; points 2.2.4 (equipment) and 2.2.5 (manual and signed declaration) have no record."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dangerous-goods-royal-decree-2009 p-24531d00a08d286705c74e3e (cited by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt.
2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt.
2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerciële- en/of productieafdeling.
2.2.4. De eigenaar of de houder van IBC's moet over de geschikte uitrusting beschikken om de periodieke keuringen en inspecties op IBC's uit te voeren; in het bijzonder moeten de meetapparaten gekalibreerd zijn en hun precisie aangeven.
2.2.5. De persoon belast met de periodieke keuring en inspecties beschikt over een handleiding met de verschillende handelingen die tijdens deze keuringen moeten worden gerespecteerd. De persoon belast met de controle en de chef van de onderneming of zijn vertegenwoordiger ondertekenen en dateren een verklaring dat de richtlijnen werden gerespecteerd.
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1° volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2° datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
```

### dangerous-goods-royal-decree-2009 p-e12be6a0c759bbf409f16f5f (cited by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
3° de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4° de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5° de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste één maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in België wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in België, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vóór 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
```

### dangerous-goods-royal-decree-2009 p-62249fd95038a2de4e0714e8 (context by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87)

```text
- met vacuüm tussen beide wanden, moet de som van de dikten van de metalen buitenwand en van de houder tenminste gelijk zijn aan de minimale wanddikte, vastgesteld in randnummer 211127 (3) van het ADR van 1999; de wanddikte van de houder zelf mag niet lager zijn dan de minimale wanddikte, vastgesteld in randnummer 211127 (4) van het ADR van 1999;
- met een tussenlaag uit vaste stof van ten minste 50 mm dikte, moet de buitenste wand ten minste 0,5 mm dik zijn indien hij uit zacht staal vervaardigd is of ten minste 2 mm indien hij bestaat uit met glasvezels versterkte kunststof; als tussenlaag mag vast schuim worden gebruikt (dat een even groot absorbtievermogen van schokken heeft als bijvoorbeeld polyurethaanschuim); de buitenwand moet ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.3.2. Voor vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vanaf 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.2.1 of 3.1.3.2.2 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.2.1. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal moet de som van de wanddikte van de tank en van de dikte van de bescherming ten minste 5 mm bedragen; voor andere materialen moet :
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR geëiste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacuümtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door één der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
```

### dangerous-goods-royal-decree-2009 p-8bfbead62ae3427342db6738 (context by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2009062801
Naar boven
Naar boven
```

### dangerous-goods-royal-decree-2009 p-8bd8bf993a47b99be8c73b6c (cited by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Titel
2009014168
28 JUNI 2009. - [Koninklijk besluit betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen] (NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017) <KB 2013-12-21/53, art. 14, 003; Inwerkingtreding : 01-02-2014> (NOTA : Raadpleging van vroegere versies vanaf 30-06-2009 en tekstbijwerking tot 27-11-2025)
Bron: Mobiliteit en Vervoer
Publicatie: 30 juni 2009
Nummer: 2009014168
bladzijde: 45048
Dossiernummer: 2009-06-28/01
Inwerkingtreding : 10 juli 2009
Erratum :Publicatie van 27 mei 2011, nummer 2011014135, bladzijde 31700 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1998014336 2003014060
21 gearchiveerde versies
31 uitvoeringbesluiten
```

### dangerous-goods-royal-decree-2009 p-3252b7eadadc47d00f15566c (context by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied
```

### dangerous-goods-royal-decree-2009 p-56c93f79c554b915537ef928 (context by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
3.4.2. Bij de beproevingen van atmosferische tanks uit gewapende kunststof mag gebruik gemaakt worden van hydraulische druk of van druk uitgeoefend met behulp van een luchtkussen, maar niet van luchtdruk.
3.5 Voor de bouw volgens een goedkeuringscertificaat afgeleverd door een der erkende instellingen bedoeld in artikel 17 van dit besluit, dient de fabrikant een vergunning te bekomen van die erkende instelling alvorens de bouw van de tank aan te vatten.
3.5.1. Om deze vergunning te verkrijgen moet hij de hiernavolgende documenten indienen bij die instelling.
3.5.1.1. Een fabricageschema dat op zijn minst de volgende inlichtingen bevat :
- het goedkeuringsnummer van het prototype;
- de afmetingen van de tank;
en voor vaste tanks :
- de afmetingen van het chassis;
- het bevestigingssysteem van de tank(s) op het chassis;
- de ligging van het zwaartepunt van de tankwagon, de tankoplegger of de tankaanhangwagen.
3.5.1.2. Een inlichtingsfiche die o.m. de volgende gegevens bevat :
- de lijst, de plaatsing en de bescherming van de gebruikte uitrustingen;
- de mechanische eigenschappen en de dikte van de basisfabricagematerialen.
- de tank-code en, in voorkomend geval, de aard van de te vervoeren producten.
3.5.1.3. De goedkeuringsattesten betreffende de lasmethoden.
3.5.1.4. Geldige bekwaamheidsverklaringen van de lassers.
3.5.2. De erkende instelling gaat na of het constructieplan in overeenstemming is met het goedkeuringscertificaat en beantwoordt aan de reglementering. Indien dit het geval is verleent ze de toelating voor constructie.
3.5.3. De voorafgaande bepalingen van 3.5 zijn niet van toepassing op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur.
4. VEILIGHEIDSUITRUSTING
De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :
```

### dangerous-goods-royal-decree-2009 p-e7b68433930361105849a232 (cited by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
4.1 Brandblusapparaten
1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR.
2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar.
3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden.
4.2 Hoofdschakelaar
De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram.
5. CONSTRUCTIE EN GOEDKEURING VAN VOERTUIGEN
Voor de voertuigen ingeschreven in België mogen de schokbrekers bij tankvoertuigen niet rechtstreeks aan de tank bevestigd zijn.
6. PRECISERINGEN
6.1. De gemachtigde van de Minister kan zo nodig via richtlijnen de uitvoeringsdetails preciseren van de bepalingen die betrekking hebben op deze bijlage.
Gezien om te worden gevoegd bij Ons besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke stoffen, met uitzondering van ontplofbare en radioactieve stoffen.
----------
(1)<KB 2012-02-17/02, art. 9, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 19, 003; Inwerkingtreding : 01-02-2014>
(3)<BVR 2023-06-02/03, art. 3, 019; Inwerkingtreding : 07-07-2023>
Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-3e564a067acfabc3a7d7e47a (context by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Handtekening
Gegeven te Brussel, 28 juni 2009.
ALBERT
Van Koningswege :
De Eerste Minister,
H. VAN ROMPUY
De Vice-Eerste Minister en Minister van Financiën en Institutionele Hervormingen,
D. REYNDERS
De Minister van Binnenlandse Zaken,
G. DE PADT
De Staatssecretaris voor Mobiliteit,
E. SCHOUPPE
```

### dangerous-goods-royal-decree-2009 p-a1dbf4944843b308df60975e (context by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
(5)<BVR 2017-12-01/07, art. 2, 010; Inwerkingtreding : 18-12-2017>
(6)<BVR 2018-06-22/03, art. 2, 011; Inwerkingtreding : 03-07-2018>
(7)<BVR 2019-06-07/17, art. 6, 015; Inwerkingtreding : 29-09-2019>
(8)<BVR 2021-06-04/17, art. 3, 016; Inwerkingtreding : 04-07-2021>
(9)<BVR 2023-06-02/03, art. 2, 019; Inwerkingtreding : 07-07-2023>
(10)<BVR 2025-06-20/01, art. 4, 021; Inwerkingtreding : 05-07-2025>
Art. 1_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-496b504088b9721cfc25943c (cited by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Art. 2. Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer.
De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :
- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;
- dat volledig binnen een afgesloten gebied plaatsvindt.
De bijlage bij dit besluit voorziet bepalingen inzake :
- de bouw en periodieke keuring van houders;
- de bouw van tanks en voertuigen;
- de uitrusting van de voertuigen.
Art. 2_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8cb819e0ac95dc04f85b4f63 (context by lk-60b54cf4-1f77-4b86-be15-b758bed71af7, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Art. 3. De Minister of de gemachtigde van de Minister kan voor het nationale en internationale vervoer van gevaarlijke goederen specifieke veiligheidsvoorschriften instellen met betrekking tot :
- het vervoer van gevaarlijke goederen met voertuigen of wagons, voor zover dit niet onder het toepassingsgebied van dit besluit valt;
- voor zover van toepassing, het gebruik van voorgeschreven routes, of het gebruik van voorgeschreven vormen van vervoer;
- specifieke voorschriften voor het vervoer van gevaarlijke goederen met personentreinen.
Deze beslissing wordt gemotiveerd en zowel aan de betrokken gewestregeringen, als aan de Europese Commissie meegedeeld.
Art. 3_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK II. - Algemene bepalingen
HOOFDSTUK II. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### eu-clp-regulation-1272-2008 p-258151f0bea1dd32bd5e8320 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼B
P370 + P376 | In geval van brand: het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M12
P370 + P378 | In geval van brand: blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot. … De fabrikant/leverancier moet geschikte middelen specificeren.
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen C, D, E, F
▼M12
P301 + P330 + P331 | NA INSLIKKEN: de mond spoelen. GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
P302 + P335 + P334 | BIJ CONTACT MET DE HUID: losse deeltjes van de huid afvegen. In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vaste stoffen (afdeling 2.10) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vaste stoffen
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | — alleen „In koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
P303 + P361 + P353 | BIJ CONTACT MET DE HUID (of het haar): verontreinigde kleding onmiddellijk uittrekken. Huid met water afspoelen [of afdouchen]. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — de tekst tussen vierkante haakjes moet worden opgenomen wanneer de fabrikant/leverancier dit van toepassing acht voor de specifieke chemische stof.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-b2b3ae4700b06d86d9453d8a (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M12 —————
▼M19
P370 + P380 + P375 | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 + P380 + P375 | In geval van grote brand en grote hoeveelheden: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P370 + P372 + P380 + P373 | In geval van brand: ontploffingsgevaar. Evacueren. NIET blussen wanneer het vuur de ontplofbare stoffen bereikt | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P370 + P380 + P375 + [P378] | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. [Blussen met …]. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B | — de tekst tussen vierkante haakjes moet gebruikt worden indien water het risico vergroot. …De fabrikant/leverancier moet geschikte middelen specificeren.
Organische peroxiden (afdeling 2.15) | Type B
▼B
Tabel 6.4
Voorzorgsmaatregelen i.v.m. opslag
```

### eu-clp-regulation-1272-2008 p-dc5fee5e8938c8fafc83f917 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Code | Voorzorgsmaatregelen i.v.m. opslag | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P401 | Overeenkomstig … bewaren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de toepasselijke plaatselijke/regionale/nationale/internationale voorschriften specificeren.
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P402 | Op een droge plaats bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M19
P403 | Op een goed geventileerde plaats bewaren. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
Oxiderende gassen (afdeling 2.4) | 1
Gassen onder druk (afdeling 2.5) | Samengeperst gas
Vloeibaar gemaakt gas
Sterk gekoeld vloeibaar gas
Opgelost gas
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — met uitzondering van temperatuurgereguleerde zelfontledende stoffen en mengsels of organische peroxiden aangezien condensatie en daaropvolgend bevriezing kan optreden.
Organische peroxiden (afdeling 2.15)
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien de stof of het mengsel vluchtig is en er daardoor een gevaarlijke omgeving kan ontstaan.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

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

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-2badf32b04757d45c65b3390 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
3.3.3.3.2. | Wanneer gegevens over de bestanddelen van een mengsel beschikbaar zijn, maar niet over het mengsel als geheel, wordt de indeling van het mengsel als ernstig oogletsel veroorzakend of als irriterend voor de ogen in het algemeen gebaseerd op de somtheorie, dat wil zeggen dat elk bestanddeel dat bijtend is voor de huid, ernstig oogletsel veroorzaakt of irriterend is voor de ogen naar rato van zijn potentie en concentratie bijdraagt tot de algehele eigenschappen van het mengsel wat ernstig oogletsel/oogirritatie betreft. Een wegingsfactor van 10 wordt toegepast voor bestanddelen die bijtend zijn voor de huid of ernstig oogletsel veroorzaken en die in een concentratie onder de algemene concentratiegrens voor indeling in categorie 1 aanwezig zijn, maar wel in een concentratie die bijdraagt tot de indeling van het mengsel als irriterend voor de ogen. Het mengsel wordt als ernstig oogletsel veroorzakend of als irriterend voor de ogen ingedeeld als de som van de concentraties van dergelijke bestanddelen een concentratiegrens overschrijdt.
3.3.3.3.3. | In tabel 3.3.3 zijn de algemene concentratiegrenzen vermeld voor de indeling van mengsels als ernstig oogletsel veroorzakend of als irriterend voor de ogen.
3.3.3.3.4.1. | Aan de indeling van bepaalde soorten mengsels, die stoffen als zuren en basen, anorganische zouten, aldehyden, fenolen en oppervlakteactieve stoffen bevatten, moet bijzondere zorg worden besteed. De aanpak die beschreven is in de punten 3.3.3.3.1 en 3.3.3.3.2, is mogelijk niet bruikbaar omdat dergelijke stoffen veelal ernstig oogletsel veroorzaken of irriterend zijn voor de ogen bij concentraties van minder dan 1 %.
3.3.3.3.4.2. | Voor mengsels die sterke zuren of basen bevatten, wordt de pH-waarde als indelingscriterium gebruikt (zie punt 3.3.3.1.2) omdat deze een betere indicator voor ernstig oogletsel is (op basis van de zuur-/alkalireserve) dan de algemene concentratiegrenzen in tabel 3.3.3.
3.3.3.3.4.3. | Een mengsel dat bestanddelen bevat die bijtend zijn voor de huid of ernstig oogletsel veroorzaken/irriterend voor de ogen zijn en dat niet volgens de somaanpak (tabel 3.3.3) kan worden ingedeeld omdat deze aanpak wegens chemische eigenschappen onwerkbaar is, wordt ingedeeld als ernstig oogletsel veroorzakend (categorie 1) als het voor ten minste 1 % bestaat uit een bestanddeel dat is ingedeeld als bijtend voor de huid of oogletsel veroorzakend en als irriterend voor de ogen (categorie 2) als het voor ten minste 3 % bestaat uit een bestanddeel dat irriterend is voor de ogen. De indeling van mengsels met bestanddelen waarvoor de aanpak van tabel 3.3.3 ongeschikt is, is samengevat in tabel 3.3.4.
3.3.3.3.5. | Het kan voorkomen dat betrouwbare gegevens uitwijzen dat de effecten van ernstig oogletsel/oogirritatie van een bestanddeel zich niet voordoen wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.3.3 en 3.3.4 in punt 3.3.3.3.6. In deze gevallen wordt het mengsel overeenkomstig die gegevens ingedeeld (zie ook de artikelen 10 en 11). In andere gevallen, wanneer verwacht wordt dat het gevaar voor huidcorrosie/-irritatie of de effecten van ernstig oogletsel/oogirritatie van een bestanddeel zich niet voordoen wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.3.3 en 3.3.4, moet worden overwogen het mengsel te testen. In deze gevallen wordt een gefaseerde aanpak op basis van bewijskracht gevolgd.
3.3.3.3.6. | Als er gegevens zijn waaruit blijkt dat een of meer bestanddelen bijtend voor de huid zijn of ernstig oogletsel veroorzaken/irriterend zijn voor de ogen bij een concentratie van minder dan 1 % (bijtend voor de huid of ernstig oogletsel veroorzakend) of minder dan 3 % (irriterend voor de ogen), wordt het mengsel dienovereenkomstig ingedeeld.
Tabel 3.3.3
Algemene concentratiegrenzen voor voor huidcorrosie (categorie 1, 1A, 1B of 1C) en/of ernstig oogletsel (categorie 1) of oogirritatie (categorie 2) ingedeelde bestanddelen die bepalen of het mengsel wordt ingedeeld voor ernstig oogletsel/oogirritatie, wanneer de somaanpak van toepassing is
Som van bestanddelen ingedeeld in: | Concentratie waarbij het mengsel wordt ingedeeld voor:
Ernstig oogletsel | Oogirritatie
Categorie 1 | Categorie 2
Subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) + ernstig oogletsel (categorie 1) () | ≥ 3 % | ≥ 1 % maar < 3 %
Oogirritatie (categorie 2) | | ≥ 10 %
10 × (Subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) + ernstig oogletsel (categorie 1)) + oogirritatie (categorie 2) | | ≥ 10 %
(1) Als een bestanddeel wordt ingedeeld in zowel subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) als ernstig oogletsel (categorie 1), wordt de concentratie ervan slechts eenmaal opgenomen in de berekening.
Tabel 3.3.4
Algemene concentratiegrenzen voor bestanddelen die bepalen of het mengsel wordt ingedeeld voor ernstig oogletsel (categorie 1) of oogirritatie (categorie 2), wanneer de somaanpak niet van toepassing is
Bestanddeel | Concentratie | Mengsel wordt ingedeeld voor:
Zuur met pH ≤ 2 | ≥ 1 % | Ernstig oogletsel (categorie 1)
```

### eu-clp-regulation-1272-2008 p-7a0d20632333fecef5936a43 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Base met pH ≥ 11,5 | ≥ 1 % | Ernstig oogletsel (categorie 1)
Andere bestanddelen die zijn ingedeeld voor huidcorrosie (subcategorie 1A, 1B of 1C of categorie 1) of ernstig oogletsel (categorie 1) | ≥ 1 % | Ernstig oogletsel (categorie 1)
Andere bestanddelen die zijn ingedeeld voor oogirritatie (categorie 2) | ≥ 3 % | Oogirritatie (categorie 2)
3.3.4. Voorlichting over de gevaren
3.3.4.1. | Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.3.5 vermelde etiketteringselementen gebruikt. Tabel 3.3.5 Etiketteringselementen voor ernstig oogletsel/oogirritatie () Indeling | Categorie 1 | Categorie 2 GHS-pictogrammen | [image: image] | [image: image] Signaalwoord | Gevaar | Waarschuwing Gevarenaanduiding | H318: Veroorzaakt ernstig oogletsel | H319: Veroorzaakt ernstige oogirritatie Veiligheidsaanbevelingen i.v.m. preventie | P280 | P264 P280 Veiligheidsaanbevelingen i.v.m. reactie | P305 + P351 + P338 P310 | P305 + P351 + P338 P337 + P313 Veiligheidsaanbevelingen i.v.m. opslag Veiligheidsaanbevelingen i.v.m. verwijdering (1) Wanneer een chemische stof is ingedeeld in subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie), kan de etikettering voor ernstig oogletsel/oogirritatie worden weggelaten, aangezien deze informatie al is opgenomen in gevarenaanduiding voor categorie 1 (huidcorrosie) (H314).
▼B
3.4. Sensibilisatie van de luchtwegen of van de huid
3.4.1. Definities en algemene overwegingen
▼M19
3.4.1.1. Onder „sensibilisatie van de luchtwegen” wordt verstaan overgevoeligheid van de luchtwegen na inademing van een stof of mengsel.
3.4.1.2. Onder „sensibilisatie van de huid” wordt verstaan een allergische reactie die optreedt nadat de huid in contact komt met een stof of mengsel.
▼B
3.4.1.3. Voor de toepassing van punt 3.4 omvat de sensibilisatie twee fasen: de eerste fase betreft de inductie van een gespecialiseerd immunologisch geheugen bij een individu door blootstelling aan een allergeen. De tweede fase betreft de elicitatie, dat wil zeggen het opwekken van een celgemedieerde of antilichaamgemedieerde allergische reactie door blootstelling van een gesensibiliseerd individu aan een allergeen.
3.4.1.4. Het inductiepatroon waarop de elicitatiefase volgt, is voor sensibilisatie van de luchtwegen hetzelfde als voor huidsensibilisatie. Voor huidsensibilisatie is een inductiefase vereist waarin het immuunsysteem leert te reageren; vervolgens kunnen zich klinische symptomen voordoen wanneer de blootstelling voldoende is om een zichtbare huidreactie te bewerkstelligen (elicitatiefase). Voorspellende tests volgen dan ook gewoonlijk dit patroon, waarbij er eerst een inductiefase is, en vervolgens de respons op de inductie wordt gemeten in een genormaliseerde elicitatiefase, gewoonlijk met gebruikmaking van een patchtest. Een uitzondering hierop vormt de lokale lymfkliertest, waarbij de inductierespons rechtstreeks wordt gemeten. Bij mensen wordt de huidsensibilisatie gewoonlijk met een diagnostische patchtest gemeten.
3.4.1.5. Voor zowel huid- als luchtwegsensibilisatie zijn doorgaans lagere niveaus vereist voor de elicitatie dan voor de inductie. ►M2 Bijlage II, punt 2.8 ◄ bevat bepalingen betreffende het waarschuwen van gesensibiliseerde individuen voor de aanwezigheid van een bepaald allergeen in een mengsel.
3.4.1.6. De gevarenklasse sensibilisatie van de luchtwegen of van de huid is onderverdeeld in:
— sensibilisatie van de luchtwegen; ►M2 en ◄
— sensibilisatie van de huid.
▼M2
3.4.2. Indelingscriteria voor stoffen
```

### eu-clp-regulation-1272-2008 p-eaaa084eba524abb879fbe98 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
3.4.2.1. Inhalatieallergenen
3.4.2.1.1. Gevarencategorieën
3.4.2.1.1.1. | Inhalatieallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn.
3.4.2.1.1.2. | Als er wel voldoende gegevens zijn, worden inhalatieallergenen aan de hand van een verfijnde beoordeling overeenkomstig 3.4.2.1.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige inhalatieallergenen).
3.4.2.1.1.3. | De indeling van inhalatieallergenen wordt normaal gesproken gebaseerd op effecten bij mens of dier, met inachtneming van de bewijskracht. Stoffen kunnen subcategorie 1A of 1B worden ingedeeld aan de hand van de bewijskracht overeenkomstig de criteria in tabel 3.4.1 en op grond van betrouwbare, kwalitatief goede gegevens over gevallen bij mensen of epidemiologische studies en/of waarnemingen uit geschikte dierproeven.
3.4.2.1.1.4. | Stoffen worden op grond van de in tabel 3.4.1 aangegeven criteria als inhalatieallergenen ingedeeld: Tabel 3.4.1 Gevarencategorie en subcategorieën voor inhalatieallergenen Categorie | Criteria Categorie 1 | Stoffen worden op grond van de volgende criteria als inhalatieallergenen (categorie 1) ingedeeld indien er onvoldoende gegevens voor een indeling in een van de subcategorieën zijn: a) gegevens bij de mens dat de stof specifieke overgevoeligheid van de luchtwegen kan veroorzaken en/of b) positieve resultaten van een geschikte dierproef. Subcategorie 1A | Stoffen waarvoor sensibilisatie bij mensen in hoge frequentie optreedt of waarvoor de kans op sensibilisatie op grond van dierproeven of andere tests groot wordt geacht (*1). De ernst van de reactie kan ook in aanmerking worden genomen. Subcategorie 1B | Stoffen waarvoor sensibilisatie bij mensen met lage tot matige frequentie optreedt of waarvoor de kans op sensibilisatie op grond van dierproeven of andere tests laag tot matig wordt geacht (*1). De ernst van de reactie kan ook in aanmerking worden genomen. (*1) Momenteel zijn geen erkende en gevalideerde diermodellen beschikbaar voor het testen van overgevoeligheid van de luchtwegen. Onder bepaalde omstandigheden kunnen gegevens uit dierproeven nuttige informatie opleveren bij een beoordeling op basis van de bewijskracht.
3.4.2.1.2. Gegevens bij de mens
3.4.2.1.2.1. | Gegevens dat een stof tot specifieke overgevoeligheid van de luchtwegen kan leiden, zullen gewoonlijk gebaseerd zijn op waarnemingen bij de mens. In deze context wordt bij overgevoeligheid doorgaans aan astma gedacht, maar ook andere overgevoeligheidsreacties, zoals rinitis/conjunctivitis en alveolitis, moeten in beschouwing worden genomen. De aandoening moet het klinisch karakter van een allergische reactie hebben. Immunologische mechanismen behoeven echter niet te worden aangetoond.
3.4.2.1.2.2. | Bij de evaluatie van de gegevens over de mens moet, alvorens een beslissing wordt genomen over de indeling van de stof, ook rekening worden gehouden met: a) de omvang van de blootgestelde populatie; b) de mate van blootstelling. Het gebruik van gegevens over de mens wordt behandeld in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.4.2.1.2.3. | Met bovengenoemde gegevens wordt bedoeld: a) klinische voorgeschiedenis en resultaten van geschikte longfunctieproeven met betrekking tot de blootstelling aan de stof, bevestigd door aanvullende bewijzen zoals: i) immunologische in-vivotests (bv. huidprikken); ii) immunologische in-vitrotests (bv. serologische analyse); iii) wanneer immunologische werkingsmechanismen niet zijn aangetoond, studies die wijzen op andere specifieke overgevoeligheidsreacties, bv. irritatie bij herhaalde toediening in lage concentratie, farmacologisch genedieerde effecten; iv) een chemische structuur die verwant is aan de structuur van stoffen waarvan bekend is dat zij overgevoeligheid van de luchtwegen veroorzaken; b) resultaten van een of meer positieve bronchiale provocatietests met de stof, verricht overeenkomstig aanvaarde richtsnoeren voor de bepaling van specifieke overgevoeligheidsreacties.
3.4.2.1.2.4. | De klinische voorgeschiedenis omvat zowel het medische als het beroepsverleden, zodat het verband kan worden vastgesteld tussen de blootstelling aan een specifieke stof en het ontstaan van overgevoeligheid van de luchtwegen. Tot de relevante informatie behoren eveneens verergerende factoren thuis en op het werk, het begin en het verloop van de ziekte, familiale voorgeschiedenis en medische voorgeschiedenis van de patiënt. In de medische voorgeschiedenis wordt ook vermeld of er vanaf de kinderjaren andere allergische reacties of aandoeningen van de luchtwegen zijn voorgekomen en of men roker is (geweest).
3.4.2.1.2.5. | De resultaten van positieve bronchiale provocatietests worden op zich als voldoende bewijs voor de indeling beschouwd. In de praktijk zullen echter al een groot aantal van bovengenoemde tests zijn verricht.
3.4.2.1.3. Dierproeven
▼M19
3.4.2.1.3.1. | Tot de gegevens van passende dierproeven ( 15 ) die indicatief kunnen zijn voor mogelijke overgevoeligheidsreacties van de mens ( 16 ) bij inademing, behoren de resultaten van: a) metingen van immunoglobuline E (IgE) en andere specifieke immunologische parameters, bijvoorbeeld bij muizen; b) specifieke pulmonaire reacties bij cavia's.
▼M2
3.4.2.2. Huidallergenen
3.4.2.2.1. Gevarencategorieën
3.4.2.2.1.1. | Huidallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn.
3.4.2.2.1.2. | Als er wel voldoende gegevens zijn, worden huidallergenen aan de hand van een verfijnde beoordeling overeenkomstig punt 3.4.2.2.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige huidallergenen).
```

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
Artikel 23
Afwijkingen van de van de etiketteringsvoorschriften in bijzondere gevallen
De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:
a) verplaatsbare gasflessen;
b) gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;
c) aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld;
d) metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten;
e) ontplofbare stoffen als bedoeld in bijlage I, punt 2.1, die in de handel worden gebracht met het oog op hun explosieve of pyrotechnische eigenschappen;
▼M12
f) stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of ernstig oogletsel (categorie 1);
▼M37
g) munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad ( 3 ), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
▼B
```

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000001, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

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

### dangerous-goods-royal-decree-2009 p-d1decad2f0726a349dc29f0c (cited by lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard.
1.2.5. De interne inspectie moet door competent personeel uitgeoefend worden.
1.2.6. De fabrikant moet over de vereiste installaties beschikken om de interne inspectie uit te voeren.
1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens één keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier.
1.4. Maatregelen in geval van tekortkoming
1.4.1. In het raam van de interne inspectie
Indien tekortkomingen t.o.v. het prototype worden vastgesteld moeten alle verpakkingen, IBC's of grote verpakkingen, die vervaardigd, gereconstrueerd of gereconditioneerd werden sinds de laatste controle waarbij de overeenstemming met het prototype werd vastgesteld, individueel gecontroleerd worden en het UN-, RID/ADR- of reconditioneringskenmerk wordt uitgewist op deze die de tekortkomingen vertonen. Op de verpakkingen, IBC's of grote verpakkingen die na het vaststellen van de tekortkomingen worden vervaardigd, gereconstrueerd of gereconditioneerd, mag het UN-, RID/ADR- of reconditioneringskenmerk pas weer aangebracht worden nadat de overeenstemming met het prototype opnieuw is aangetoond.
1.4.2. In het raam van het extern toezicht
Indien tekortkomingen ten opzichte van het prototype worden vastgesteld, gaat men te werk zoals aangegeven in punt 1.4.1 van onderhavige bijlage.
Indien blijkt dat de interne inspectie tekort schiet, eist de erkende instelling dat de fabrikant, reconstrueerder of reconditioneerder de in punt 1.2 van onderhavige bijlage vermelde instructies naleeft.
De erkende instelling brengt de Minister en zijn gemachtigde van de tekortkomingen op de hoogte.
De erkende instelling voert binnen de drie maanden steekproefsgewijs bijkomende testen uit.
Indien opnieuw dezelfde tekortkomingen vastgesteld worden,
- brengt de erkende instelling in voorkomend geval de Minister en zijn gemachtigde daarvan op de hoogte;
- trekt de Minister het UN-, RID/ADR- of reconditioneringskenmerk van de desbetreffende verpakking, IBC of grote verpakking in.
1.5. De kosten die het extern toezicht met zich meebrengt zijn ten laste van de aanvrager van het UN- of RID/ADR kenmerk of van de reconditioneerder.
Wanneer het extern toezicht zowel bij de gebruiker als bij de producent dient plaats te vinden, zijn de kosten die dit extern toezicht met zich brengt ten laste van de twee betrokkenen.
2. PERIODIEKE BEPROEVINGEN OP DE IBC'S
2.1. [1 Op de IBC's die van een UN-kenmerk voorzien zijn, worden de beproevingen en de inspecties overeenkomstig 6.5.4.4.1 b), 6.5.4.4.2 b) en 6.5.4.5.2 van het RID en van het ADR ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd.]1
2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen.
```

### dangerous-goods-royal-decree-2009 p-93c9305fa485157711dcf44f (context by lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Art. 33.De Minister van Binnenlandse Zaken, de Minister van Financiën en de Minister bevoegd voor het Vervoer te Land, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Art. 33_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
BIJLAGE.
Art. N. Bijlage.
Preciseringen met betrekking tot de bepalingen van het RID en van het ADR.
1. TOEZICHT OP DE VERVAARDIGING, RECONSTRUCTIE OF RECONDITIONERING VAN VERPAKKINGEN, IBC'S EN GROTE VERPAKKINGEN
1.1. Het toezicht op de vervaardiging, reconstructie of reconditionering :
- van de door de hoofding van hoofdstukken 6.1 en 6.3 van het RID en van het ADR beoogde verpakkingen;
- van de door de hoofding van hoofdstuk 6.5 van het RID en van het ADR beoogde IBC's;
- van de door de hoofding van hoofdstuk 6.6 van het RID en van het ADR beoogde grote verpakkingen,
die van een in België afgeleverd UN-, RID/ADR- of reconditioneringskenmerk voorzien worden, bestaat uit de interne inspectie, uitgeoefend door de fabrikant, en het extern toezicht, uitgeoefend door een door de Minister erkende instelling.
1.2. De interne inspectie wordt in overeenstemming met de instructies van de gemachtigde van de Minister uitgevoerd en bestaat uit de initiële controle, de fabricagecontrole, de eindcontrole en het optekenen van de resultaten.
1.2.1. Bij de initiële controle, vóór de vervaardiging, reconstructie of reconditionering, moet men er zich van vergewissen dat de grondstof, de voorwerpen en de andere materialen die gaan gebruikt worden overeenstemmen met die welke bij de prototypekeuring gebruikt werden.
1.2.2. De fabricagecontrole bestaat uit :
- het testen van de vervaardigings-, reconstructie-, reconditionerings- en controle-installaties met verloren stalen bij het opstarten van de vervaardiging, reconstructie of reconditionering en telkens wanneer de uitrusting aangepast wordt;
- controles op het proces en op het eindproduct tijdens de vervaardiging, reconstructie of reconditionering.
1.2.3. Als eindcontrole worden de verpakkingen, IBC's of grote verpakkingen na de vervaardiging, reconstructie of reconditionering geïnspecteerd. Iedere IBC en iedere grote verpakking moet afzonderlijk geschouwd worden voor hij in gebruik wordt genomen.
De dichtheidsbeproeving voorafgaand aan de ingebruikname van de IBC's wordt door de fabrikant verricht.
```

### eu-clp-regulation-1272-2008 p-7f20964fac466c180cf8beac (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
P360 | Verontreinigde kleding en huid onmiddellijk met veel water afspoelen en pas daarna kleding uittrekken. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4
P361 | Verontreinigde kleding onmiddellijk uittrekken. | Ontvlambare vloeistoffen (sectie 2.6) | 1, 2, 3
Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
P362 | Verontreinigde kleding uittrekken. | Acute dermale toxiciteit (sectie 3.1) | 4
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
P363 | Verontreinigde kleding wassen alvorens deze opnieuw te gebruiken. | Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
▼M4
P364 | En wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M19
P370 | In geval van brand: | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Oxiderende gassen (afdeling 2.4) | 1
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
```

### eu-clp-regulation-1272-2008 p-4858eb448e92a5557dd8b977 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 | In geval van grote brand en grote hoeveelheden: | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P372 | Ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P373 | NIET blussen wanneer het vuur de ontplofbare stoffen bereikt. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
▼M12 —————
```

### eu-clp-regulation-1272-2008 p-f0820b479ce8cfc03bd5bf42 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
▼M19
P375 | Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Type B
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P376 | Het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M19
P377 | Brand door lekkend gas: niet blussen, tenzij het lek veilig gedicht kan worden. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
▼M12
P378 | Blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot …De fabrikant/leverancier moet geschikte middelen specificeren
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen B, C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
```

### eu-clp-regulation-1272-2008 p-2a56ff8fe43e2b4a656e3d66 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
c) bekend is dat de stof of het mengsel in water oplosbaar is en dan een stabiel mengsel vormt.
2.13. Oxiderende vloeistoffen
2.13.1. Definitie
Onder „oxiderende vloeistoffen” worden verstaan vloeibare stoffen en mengsels die, zonder dat zij zelf brandbaar hoeven te zijn, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal kunnen veroorzaken of bevorderen.
2.13.2. Indelingscriteria
2.13.2.1. Een oxiderende vloeistof wordt overeenkomstig tabel 2.13.1 in een van de drie categorieën van deze klasse ingedeeld aan de hand van test O.2 in deel III, onderafdeling 34.4.2, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
Tabel 2.13.1.
Criteria voor oxiderende vloeistoffen
Categorie | Criteria
1 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose spontaan ontbranden; of die in een massaverhouding van 1:1 gemengd met cellulose een lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 50 % perchloorzuur en cellulose in een massaverhouding van 1:1.
2 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose een gelijke of lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 40 % natriumchloraatoplossing in water en cellulose in een massaverhouding van 1:1; en niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose een gelijke of lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 65 % salpeterzuuroplossing in water en cellulose in een massaverhouding van 1:1; en niet aan de criteria voor de categorieën 1 en 2 voldoen.
2.13.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.13.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.13.2.
Etiketteringselementen voor oxiderende vloeistoffen
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
```

### eu-clp-regulation-1272-2008 p-7335a09750685a3b206c495c (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Gevarenaanduiding | H271: Kan brand veroorzaken of bevorderen; sterk oxiderend | H272: Kan brand bevorderen; oxyderend | H272: Kan brand bevorderen; oxyderend
Veiligheidsaanbevelingen i.v.m. preventie | P210 P220 P280 P283 | P210 P220 P280 | P210 P220 P280
Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.13.4. Aanvullende overwegingen bij de indeling
2.13.4.1. Voor organische stoffen en mengsels is de indelingsprocedure voor deze klasse niet van toepassing als:
a) de stof of het mengsel geen zuurstof, fluor of chloor bevat; of
b) de stof of het mengsel zuurstof, fluor of chloor bevat en deze elementen uitsluitend chemisch gebonden zijn aan koolstof of waterstof.
2.13.4.2. Voor anorganische stoffen of mengsels is de indelingsprocedure voor deze klasse niet van toepassing als zij geen zuurstof- of halogeenatomen bevatten.
2.13.4.3. Als de testresultaten afwijken van de bestaande ervaring met de verwerking en het gebruik van stoffen of mengsels, die uitwijst dat zij oxiderend zijn, weegt de evaluatie op grond van bestaande ervaring zwaarder dan de testresultaten.
2.13.4.4. Als stoffen of mengsels een drukverhoging veroorzaken (te hoog of te laag) als gevolg van chemische reacties die niet typerend zijn voor de oxiderende eigenschappen van de stof of het mengsel, wordt de test in deel III, onderafdeling 34.4.2, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria herhaald met een inerte stof, zoals diatomiet (kieselgoer), in plaats van de cellulose teneinde meer duidelijkheid te krijgen over de aard van de reactie en na te gaan of er sprake is van vals-positieve resultaten.
2.14. Oxiderende vaste stoffen
2.14.1. Definitie
Onder „oxiderende vaste stoffen” worden verstaan vaste stoffen en mengsels die, zonder dat zij zelf brandbaar hoeven te zijn, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal kunnen veroorzaken of bevorderen.
2.14.2. Indelingscriteria
2.14.2.1. ►M12 Een oxiderende vaste stof wordt overeenkomstig tabel 2.14.1 in een van de drie categorieën van deze klasse ingedeeld aan de hand van test O.1 in deel III, onderafdeling 34.4.1, of test O.3 in deel III, onderafdeling 34.4.3 van de UN RTDG, Manual of Tests and Criteria: ◄
▼M12
Tabel 2.14.1.
```

### eu-clp-regulation-1272-2008 p-c8aedc3091adc5e3fb52947f (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Criteria voor oxiderende vaste stoffen
Categorie | Criteria bij gebruik van test O.1 | Criteria bij gebruik van test O.3
1 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 3:2. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 3:1.
2 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 2:3, en niet aan de criteria voor categorie 1 voldoen. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 1:1, en niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 3:7, en niet aan de criteria voor de categorieën 1 en 2 voldoen. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 1:2, en niet aan de criteria voor de categorieën 1 en 2 voldoen.
▼B
Noot 1:
Sommige oxiderende vaste stoffen leveren ook onder bepaalde omstandigheden ontploffingsgevaar op (wanneer zij in grote hoeveelheden worden bewaard). Sommige soorten ammoniumnitraat leveren bij extreme omstandigheden ontploffingsgevaar op; dit gevaar kan worden beoordeeld met de „Resistance to detonation test” ►M12 (IMSBC-code (International Maritime Solid Bulk Cargoes Code, IMO), aanhangsel 2, punt 5) ◄ . Op het veiligheidsinformatieblad moet relevante informatie worden gegeven.
Noot 2:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of opslag wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, wordt de stof ook in de nieuwe vorm getest.
2.14.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.14.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.14.2.
Etiketteringselementen voor oxiderende vaste stoffen
| Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H271: Kan brand of ontploffingen veroorzaken; sterk oxiderend | H272: Kan brand bevorderen; oxyderend | H272: Kan brand bevorderen; oxyderend
Veiligheidsaanbevelingen i.v.m. preventie | P210 P220 P280 P283 | P210 P220 P280 | P210 P220 P280
```

### eu-clp-regulation-1272-2008 p-aa26902f8ad12e68300d6829 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.14.4. Aanvullende overwegingen bij de indeling
2.14.4.1. Voor organische stoffen en mengsels is de indelingsprocedure voor deze klasse niet van toepassing als:
a) de stof of het mengsel geen zuurstof, fluor of chloor bevat; of
b) de stof of het mengsel zuurstof, fluor of chloor bevat en deze elementen uitsluitend chemisch gebonden zijn aan koolstof of waterstof.
2.14.4.2. Voor anorganische stoffen of mengsels is de indelingsprocedure voor deze klasse niet van toepassing als zij geen zuurstof- of halogeenatomen bevatten.
2.14.4.3. Als de testresultaten afwijken van de bestaande ervaring met de verwerking en het gebruik van stoffen of mengsels, die uitwijst dat zij oxiderend zijn, weegt de evaluatie op grond van bestaande ervaring zwaarder dan de testresultaten.
2.15. Organische peroxiden
2.15.1. Definitie
2.15.1.1. Onder „organische peroxiden” worden verstaan vloeibare of vaste organische stoffen die het bivalente structuurelement -O-O- bevatten en als derivaten van waterstofperoxide kunnen worden beschouwd, waarin één of beide waterstofatomen vervangen zijn door organische radicalen. Hieronder worden ook begrepen organische peroxidemengsels (samenstellingen) die ten minste één organisch peroxide bevatten. Organische peroxiden zijn stoffen en mengsels die thermisch instabiel zijn en vatbaar zijn voor exotherme zelfversnellende ontleding. Daarnaast kunnen zij een of meer van de volgende eigenschappen bezitten:
i) vatbaar zijn voor explosieve ontleding;
ii) snel verbranden;
iii) schok- of wrijvingsgevoelig zijn;
iv) gevaarlijk reageren met andere stoffen.
2.15.1.2. Organische peroxiden worden geacht explosieve eigenschappen te hebben wanneer laboratoriumproeven uitwijzen dat het mengsel (de formulering) kan detoneren, snel explosief kan verbranden of bij verwarming onder opsluiting een heftige reactie kan vertonen.
2.15.2. Indelingscriteria
2.15.2.1. Indeling in deze klasse wordt overwogen voor alle organische peroxiden, tenzij zij:
```

### eu-clp-regulation-1272-2008 p-98d75ac565ee3794e32b435b (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
a) niet meer dan 1,0 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij niet meer dan 1,0 % waterstofperoxide bevatten; of
b) niet meer dan 0,5 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij meer dan 1,0 %, maar niet meer dan 7,0 % waterstofperoxide bevatten.
Opmerking
Het beschikbare zuurstofgehalte ( %) van een organisch peroxidemengsel wordt gegeven door de formule:
[image: image]
waarbij:
ni | = | het aantal peroxygroepen per molecuul organisch peroxide i;
ci | = | de concentratie (gewichtspercent) van organisch peroxide i;
mi | = | de molecuulmassa van organisch peroxide i.
2.15.2.2. Organische peroxiden worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:
a) organische peroxiden die in de verpakking kunnen detoneren of snel explosief kunnen verbranden, worden ingedeeld als organisch peroxide van TYPE A;
b) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren of snel explosief kunnen verbranden, maar wel onder invloed van warmte in de verpakking kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE B;
c) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren, snel explosief kunnen verbranden of onder invloed van warmte kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE C;
d) organische peroxiden die bij laboratoriumproeven:
i) gedeeltelijk detoneren, niet snel explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
ii) in het geheel niet detoneren, langzaam explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
iii) in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een matige reactie vertonen,
worden ingedeeld als organisch peroxide van TYPE D;
e) organische peroxiden die bij laboratoriumproeven in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een geringe of geen reactie vertonen, worden ingedeeld als organisch peroxide van TYPE E;
f) organische peroxiden die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, een geringe of geen reactie vertonen bij verwarming onder opsluiting en een gering of geen explosief vermogen bezitten, worden ingedeeld als organisch peroxide van TYPE F;
```

### eu-clp-regulation-1272-2008 p-01ada545e75ab6959d61d9e9 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
▼M4
Noot:
Op stoffen of mengsels die zijn ingedeeld als bijtend voor metalen doch niet als bijtend voor de huid en/of de ogen zijn de in punt 1.3.6 beschreven etiketteringsvoorschriften van toepassing.
▼B
2.16.4. Aanvullende overwegingen bij de indeling
2.16.4.1. De corrosiesnelheid kan worden gemeten volgens de testmethode van deel III, onderafdeling 37.4, van de ►M4 UN RTDG ◄ , Manual of tests and Criteria. De monsters die voor de test worden gebruikt, bestaan uit de volgende materialen:
a) voor de test op staal, de typen:
— S235JR + CR (1.0037 resp.St 37-2),
— S275J2G3 + CR (1.0144 resp. St 44-3), ISO 3574 zoals gewijzigd, Unified Numbering System (UNS) G 10200, of SAE 1020;
b) voor de test op aluminium: de niet-geanodiseerde typen 7075-T6 of AZ5GU-T6.
▼M19
2.17. Ongevoelig gemaakte ontplofbare stoffen
2.17.1. Definities en algemene overwegingen
2.17.1.1. | Ongevoelig gemaakte ontplofbare stoffen zijn vaste of vloeibare ontplofbare stoffen of mengsels die zijn geflegmatiseerd om hun explosieve eigenschappen zodanig te onderdrukken dat er geen gevaar van massaexplosie is en dat zij niet te snel branden, waardoor zij niet in de gevarenklasse „Ontplofbare stoffen” hoeven worden ingedeeld (zie ook punt 2.1.4.1, derde alinea) ( 13 )
2.17.1.2. | Onder de gevarenklasse ontplofbare stoffen vallen: a) vaste ongevoelig gemaakte ontplofbare stoffen: ontplofbare stoffen en mengsels die met water of alcohol worden bevochtigd of met andere stoffen worden verdund tot een vast homogeen mengsel om hun explosieve eigenschappen te onderdrukken; OPMERKING: Ongevoeligmaking door vorming van hydraten van de stoffen is hierbij inbegrepen. b) vloeibare ongevoelig gemaakte ontplofbare stoffen: ontplofbare stoffen en mengsels die worden opgelost of in suspensie gebracht in water of een andere vloeistof om een homogeen vloeistofmengsel te vormen om hun explosieve eigenschappen te onderdrukken.
2.17.2. Indelingscriteria
2.17.2.1. | Ontplofbare stoffen die ongevoelig zijn gemaakt kunnen in deze klasse worden ingedeeld tenzij in die toestand: a) het de bedoeling is een praktisch explosief of pyrotechnisch effect te produceren; b) er een gevaar voor massa-explosie bestaat volgens testseries 6a) of 6b) of de gecorrigeerde brandsnelheid volgens de in deel V, deel 51.4 van de UN Recommendations on the Transport of Dangerous Goods beschreven brandsnelheidstest groter is dan 1 200 kg/min, of c) de exotherme ontledingsenergie lager is dan 300 J/g. NOOT 1: Stoffen of mengsels die in ongevoelig gemaakte staat voldoen aan criterium a) of b), worden ingedeeld als ontplofbare stoffen (zie afdeling 2.1). Stoffen of mengsels die voldoen aan criterium c), kunnen vallen binnen het toepassingsgebied van andere fysische gevarenklassen. NOOT 2: De exotherme ontledingsenergie kan worden geschat met een geschikte calorimetrische techniek (zie deel 20, onderafdeling 20.3.3.3, van deel II van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria).
2.17.2.2. | Ongevoelig gemaakte ontplofbare stoffen worden in een van de vier categorieën van deze klasse ingedeeld en verpakt voor levering en gebruik op grond van de gecorrigeerde brandsnelheid (Ac), waarbij de brandsnelheid wordt bepaald aan de hand van de in deel V, onderafdeling 51.4, van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria beschreven brandsnelheidstest „burning rate test (external fire)” volgens tabel 2.17.1: Tabel 2.17.1 Criteria voor ongevoelig gemaakte ontplofbare stoffen Categorie | Criteria 1 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 300 kg/min maar niet meer dan 1 200 kg/min 2 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 140 kg/min maar minder dan 300 kg/min 3 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 60 kg/min maar minder dan 140 kg/min 4 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) van minder dan 60 kg/min Noot 1: Ongevoelig gemaakte ontplofbare stoffen moeten zo worden voorbereid dat zij homogeen blijven en niet gaan scheiden tijdens normale opslag en verwerking, met name als zij door middel van bevochtiging ongevoelig zijn gemaakt. De fabrikant/leverancier moet daarom in het veiligheidsinformatieblad informatie verstrekken over de houdbaarheid en over manieren om de ongevoeligheid te verifiëren. Onder bepaalde omstandigheden kan het gehalte aan ongevoeligheidsagentia (bv. flegmatisator, bevochtigingsmiddel of behandeling) tijdens levering en gebruik afnemen, en kan het gevaar van de ongevoelig gemaakte ontplofbare stof toenemen. Bovendien moet het veiligheidsinformatieblad aanbevelingen bevatten voor het vermijden van het gevaar op brand, luchtdrukwerking of scherfwerking wanneer de stof of het mengsel niet voldoende ongevoelig gemaakt is. Noot 2: De explosieve eigenschappen van ongevoelig gemaakte ontplofbare stoffen worden bepaald aan de hand van testserie 2 van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria, en worden vermeld op het veiligheidsinformatieblad. Noot 3: Wat opslag, levering en gebruik betreft, vallen ongevoelig gemaakte ontplofbare stoffen niet tevens onder afdelingen 2.1 (ontvlambare stoffen), 2.6 (ontvlambare vloeistoffen) en 2.7 (ontvlambare vaste stoffen).
2.17.3. Voorlichting over de gevaren
Voor vaste of vloeibare stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.17.2 vermelde etiketteringselementen gebruikt.
```

### eu-clp-regulation-1272-2008 p-8fe3897055308980fe61eea9 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Tabel 2.17.2
Etiketteringselementen voor ongevoelig gemaakte ontplofbare stoffen
| Categorie 1 | Categorie 2 | Categorie 3 | Categorie 4
GHS-pictogram | [image: image] | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing | Waarschuwing
Gevarenaanduiding | H206: Gevaar voor brand, luchtdrukwerking of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H207: Gevaar voor brand of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H207: Gevaar voor brand of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H208: Gevaar voor brand; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd
Veiligheidsaanbeveling Preventie | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280
Veiligheidsaanbevelingen i.v.m. reactie | P370+ P380+ P375 | P370+ P380+ P375 | P370+ P380+ P375 | P371+ P380 + P375
Veiligheidsaanbeveling i.v.m. opslag | P401 | P401 | P401 | P401
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501 | P501 | P501
2.17.4. Aanvullende overwegingen bij de indeling
[image: image]
Tekst van het beeld
Nee
Is de exotherme ontledingsenergie minder dan 300 J/g ?
Ontplofbaar
subklasse 1.1
Ontplofbaar
subklasse 1.1
Gevarenklasse "Ontplofbare stoffen" (zie de criteria in punt 2.1)
```

### eu-clp-regulation-1272-2008 p-2372e2f90b6ff4e88ff1d0c6 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Ja
Nee
Niet ingedeeld als ongevoelig gemaakte ontplofbare stof
Valt mogelijk binnen het toepassingsgebied van andere fysische gevarenklassen
Ja
Ja
Gevaar
Gevaar
Ja
Is het resultaat een massaexplosie?
Test 6(a), 6(b)
Bevat de stof/het mengsel een ontplofbare stof of mengsel die/dat is geflegmatiseerd om de ontplofbare eigenschappen te onderdrukken?
Is de stof/het mengsel vast of vloeibaar?
Nee
Ja
Nee
AC &gt; 1 200 kg/min?
Is het resultaat een massaexplosie?
Brandsnelheidstest
(deel V, onderafdeling 51.4)
```

### eu-clp-regulation-1272-2008 p-f7e8df47803097d7a4dbd92c (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Organische peroxiden (afdeling 2.15) | Typen B, C, D, E, F
▼M19
P380 | Evacueren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Typen A, B
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
P381 | In geval van lekkage alle ontstekingsbronnen wegnemen. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
▼B
P390 | Gelekte/gemorste stof opnemen om materiële schade te vermijden. | Voor metalen bijtend (afdeling 2.16) | 1
P391 | Gelekte/gemorste stof opruimen. | Gevaar voor het aquatisch milieu — acuut aquatisch gevaar (afdeling 4.1) | 1
Gevaar voor het aquatisch milieu — ►M2 aquatisch gevaar op lange termijn (afdeling 4.1) ◄ | 1, 2
▼M4
P301 + P310 | NA INSLIKKEN: Onmiddellijk een ANTIGIFCENTRUM/arts/… raadplegen. | Acute orale toxiciteit (sectie 3.1) | 1, 2, 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Aspiratiegevaar (sectie 3.10) | 1
▼M19
P301 + P312 | NA INSLIKKEN: bij onwel voelen een ANTIGIFCENTRUM/arts/…raadplegen. | Acute orale toxiciteit (afdeling 3.1) | 4 | De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren
▼M12 —————
▼M12
```

### eu-clp-regulation-1272-2008 p-408b56968f0120fe50c6f5b2 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
P302 + P334 | BIJ CONTACT MET DE HUID: In koud water onderdompelen of nat verband aanbrengen. | Pyrofore vloeistoffen (afdeling 2.9) | 1
▼M4 —————
▼M4
P302 + P352 | BIJ CONTACT MET DE HUID: Met veel water/… wassen | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4 | … De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren, of kan in uitzonderlijke gevallen een alternatief voorstellen wanneer water duidelijk ongeschikt is.
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M12 —————
▼M4
P304 + P340 | NA INADEMING: de persoon in de frisse lucht brengen en ervoor zorgen dat deze gemakkelijk kan ademen. | Acute toxiciteit bij inademing (sectie 3.1) | 1, 2, 3, 4
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (sectie 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (sectie 3.8) | 3
▼M4 —————
▼M12 —————
▼B
P306 + P360 | NA MORSEN OP KLEDING: verontreinigde kleding en huid onmiddellijk met veel water afspoelen en pas daarna kleding uittrekken. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4
P308 + P311 | NA (mogelijke) blootstelling: Een ANTIGIFCENTRUM/arts/… raadplegen. | Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
```

### eu-clp-regulation-1272-2008 p-991f0a8887b48f54dadb0b59 (context by lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
▼B
P308 + P313 | NA (mogelijke) blootstelling: een arts raadplegen. | Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼M4 —————
▼M12
P332 + P313 | Bij huidirritatie: een arts raadplegen. | Huidirritatie (afdeling 3.2) | 2 | — mag weggelaten worden als P333 + P313 op het etiket staat.
▼M2
P333 + P313 | Bij huidirritatie of uitslag: een arts raadplegen. | Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼M12
P336 + P315 | Bevroren lichaamsdelen met lauw water ontdooien. Niet wrijven. Onmiddellijk een arts raadplegen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
▼M12 —————
▼B
P337 + P313 | Bij aanhoudende oogirritatie: een arts raadplegen. | Oogirritatie (afdeling 3.3) | 2
▼M4
P342 + P311 | Bij ademhalingssymptomen: Een ANTIGIFCENTRUM/arts/… raadplegen. | Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
▼M4
P361 + P364 | Verontreinigde kleding onmiddellijk uittrekken en wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3
P362 + P364 | Verontreinigde kleding uittrekken en wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 4
```

### eu-clp-regulation-1272-2008 p-417778be035ac2f740483f60 (context by lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
| EN | To avoid risks to human health and the environment, comply with the instructions for use.
| FR | Respectez les instructions d’utilisation pour éviter les risques pour la santé humaine et l’environnement.
| GA | Chun contúirtí do shláinte an duine agus don timpeallacht a sheachaint, clóigh leis na treoracha maidir le húsáid.
▼M5
| HR | Da bi se izbjegli rizici za zdravlje ljudi i okoliš, treba se pridržavati uputa za uporabu.
▼B
| IT | Per evitare rischi per la salute umana e per l'ambiente, seguire le istruzioni per l'uso.
| LT | Siekiant išvengti neigiamo poveikio žmonių sveikatai ir aplinkai, laikytis naudojimo instrukcijų.
| LV | Lai izvairītos no riska cilvēku veselībai un videi, ievērojiet lietošanas pamācību.
| HU | Az emberi egészség és a környezet veszélyeztetésének elkerülése érdekében be kell tartani a használati utasítás előírásait.
| MT | Biex jiġu evitati r-riskji għal saħħet il-bniedem u għall-ambjent, ħares l-istruzzjonijiet dwar l-użu.
| NL | Volg de gebruiksaanwijzing om gevaar voor de menselijke gezondheid en het milieu te voorkomen.
| PL | W celu uniknięcia zagrożeń dla zdrowia ludzi i środowiska, należy stosować się do instrukcji użycia.
| PT | Para evitar riscos para a saúde humana e para o ambiente, respeitar as instruções de utilização.
| RO | Pentru a evita riscurile pentru sănătatea umană și mediul înconjurător, respectați instrucțiunile de utilizare.
| SK | Dodržiavajte návod na používanie, aby ste zabránili vzniku rizík pre ľudské zdravie a životné prostredie.
| SL | Da bi se izognili tveganjem za ljudi in okolje, ravnajte v skladu z navodili za uporabo.
| FI | Noudata käyttöohjeita ihmisen terveydelle ja ympäristölle aiheutuvien vaarojen välttämiseksi.
| SV | För att undvika risker för människors hälsa och för miljön, följ bruksanvisningen.
BIJLAGE IV
```

### eu-clp-regulation-1272-2008 p-d888a7efaf28becda4cd1329 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
LIJST VAN VOORZORGSMAATREGELEN
▼M19
In deze bijlage wordt een matrix uiteengezet met daarin de aanbevolen veiligheidsaanbevelingen voor elke gevarenklasse en gevarencategorie per type veiligheidsaanbeveling. De matrix dient als leidraad om passende veiligheidsaanbevelingen te kiezen en bevat elementen voor alle categorieën veiligheidsaanbeveling. Alle specifieke elementen die verband houden met een bepaalde gevarenklasse, moeten worden gebruikt. Daarnaast worden zo nodig ook algemene, niet aan een specifieke gevarenklasse of -categorie verbonden veiligheidsaanbevelingen gebruikt.
Om bij de toepassing van veiligheidsaanbevelingen voor flexibiliteit te zorgen, wordt het combineren of consolideren van veiligheidsaanbevelingen aanbevolen om op het etiket ruimte te sparen en de leesbaarheid te verhogen. De matrix en de tabellen in deel 1 van deze bijlage bevatten een aantal gecombineerde veiligheidsaanbevelingen. Dit zijn echter slechts voorbeelden; leveranciers mogen de teksten van veiligheidsaanbevelingen verder combineren en consolideren daar waar dit de helderheid en begrijpelijkheid van informatie op etiketten verhoogt, overeenkomstig artikel 22 en artikel 28, lid 3.
Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt. Hierbij zijn inbegrepen spellingsvarianten, synoniemen en andere equivalente termen die passend zijn in de regio waar het product wordt geleverd en gebruikt.
▼M4
In de veiligheidsaanbevelingen worden vierkante haakjes […] gebruikt om aan te geven dat de tekst daartussen niet altijd van toepassing is, en alleen in bepaalde omstandigheden moet worden gebruikt. In zulke gevallen worden de voorwaarden voor gebruik van de tekst in kolom 5 uiteengezet.
▼M12
Een schuine streep [/] in de tekst van een veiligheidsaanbeveling in de kolom (2) geeft aan dat tussen de door die schuine streep gescheiden woorden of woordgroepen moet worden gekozen overeenkomstig de aanwijzingen van kolom (5).
▼M4
Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5.
▼M12
Wanneer in de tekst in kolom 5 is aangegeven dat een veiligheidsaanbeveling kan worden weggelaten indien er een andere veiligheidsaanbeveling is vermeld op het etiket, kan deze informatie worden gebruikt voor de selectie van veiligheidsaanbeveling overeenkomstig de artikelen 22 en 28.
▼B
1. Deel 1: criteria voor de keuze van voorzorgsmaatregelen
Tabel 6.1
Algemene voorzorgsmaatregelen
Code | Algemene voorzorgsmaatregelen | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
P101 | Bij het inwinnen van medisch advies de verpakking of het etiket meenemen. | naar gelang van het geval | | Consumentenproducten
```

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (context by lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

```text
P102 | Buiten bereik van kinderen houden. | naar gelang van het geval | | Consumentenproducten
▼M19
P103 | Lees aandachtig en volg alle instructies op | naargelang van het geval | | Consumentenproducten — weglaten waar P202 wordt gebruikt
▼B
Tabel 6.2
Voorzorgsmaatregelen i.v.m. preventie
Code | Voorzorgsmaatregelen i.v.m. preventie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P201 | Vóór gebruik speciale aanwijzingen raadplegen. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2 | Consumentenproducten — weglaten waar P202 wordt gebruikt
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P202 | Pas gebruiken nadat u alle veiligheidsvoorschriften gelezen en begrepen heeft. | Ontvlambare gassen (afdeling 2.2) | A, B (chemisch instabiele gassen)
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P210 | Verwijderd houden van warmte, hete oppervlakken, vonken, open vuur en andere ontstekingsbronnen. Niet roken. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5
```

### eu-clp-regulation-1272-2008 p-dba3a405b9ff10781e7da85b (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
3.8.3.4.1. Wanneer er geen betrouwbare bewijzen of testgegevens voor het specifieke mengsel zijn en de extrapolatieprincipes niet voor de indeling kunnen worden toegepast, wordt de indeling van het mengsel gebaseerd op de indeling van de samenstellende stoffen. In dat geval wordt het mengsel zelf als toxisch voor specifieke (met name genoemde) doelorganen bij eenmalige blootstelling ingedeeld als ten minste één bestanddeel als toxisch voor specifieke doelorganen, categorie 1 of 2 (eenmalige blootstelling), is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.8.3 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of 2 in het mengsel aanwezig is.
▼B
3.8.3.4.2. Deze algemene concentratiegrenzen en de daaruit voortvloeiende indeling worden op passende wijze toegepast op stoffen toegepast die bij eenmalige blootstelling toxisch zijn voor specifieke doelorganen.
3.8.3.4.3. Mengsels worden onafhankelijk ingedeeld voor eenmalige of herhaalde blootstelling, of voor beide.
Tabel 3.8.3
Algemene concentratiegrenzen voor als toxisch voor specifieke doelorganen ingedeelde bestanddelen van een mengsel die bepalen of het mengsel bij categorie 1 of 2 wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen die bepalen of het mengsel wordt ingedeeld bij:
Categorie 1 | Categorie 2
Categorie 1 toxisch voor specifieke doelorganen | Concentratie ≥ 10 % | 1,0 % ≤ Concentratie < 10 %
Categorie 2 toxisch voor specifieke doelorganen | | Concentratie ≥ 10 % [(Noot 1)]
Noot 1:
Als een stof die toxisch is voor specifieke doelorganen van categorie 2 in een concentratie ≥ 1,0 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.8.3.4.4. Wanneer toxische stoffen worden gecombineerd die meer dan een orgaansysteem aantasten, wordt zorgvuldig rekening gehouden met versterkende en synergistische interacties, omdat bepaalde stoffen bij een concentratie van minder dan 1 % toxiciteit voor doelorganen kunnen veroorzaken wanneer andere bestanddelen van het mengsel de toxische effecten ervan versterken.
3.8.3.4.5. Zorgvuldigheid wordt betracht bij de extrapolatie van de toxiciteit van een mengsel dat een of meer bestanddelen van categorie 3 bevat. Een algemene concentratiegrens van 20 % is passend; erkend moet echter worden dat deze concentratiegrens afhankelijk van de bestanddelen van categorie 3 hoger of lager kan zijn en dat sommige effecten, zoals irritatie van de luchtwegen, zich mogelijk niet onder een bepaalde concentratie voordoen, terwijl andere effecten, zoals een narcotische werking, zich wel onder deze grens van 20 % kunnen voordoen. Hierbij wordt gebruikgemaakt van de mening van deskundigen. ►M2 Irritatie van de luchtwegen en narcotische werking moeten afzonderlijk geëvalueerd worden aan de hand van de criteria in punt 3.8.2.2. Bij de indeling voor deze gevaren worden de bijdragen van de verschillende bestanddelen opgeteld, tenzij er aanwijzingen zijn dat de effecten niet additief zijn. ◄
▼M19
3.8.3.4.6. Indien voor ingrediënten van categorie 3 de somaanpak wordt gebruikt, zijn de „relevante bestanddelen” van een mengsel de bestanddelen die in concentraties ≥ 1 % (gewichtspercent voor vaste stoffen, vloeistoffen, stofdeeltjes, nevels en dampen; volumepercent voor gassen) aanwezig zijn, tenzij er redenen zijn om te vermoeden dat een bestanddeel dat in een concentratie < 1 % aanwezig is, toch relevant is bij indeling van het mengsel naar irritatie van de luchtwegen of narcotische werking.
▼B
3.8.4. Voorlichting over de gevaren
3.8.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.8.4., vermelde etiketteringselementen gebruikt.
▼M4
```

### eu-clp-regulation-1272-2008 p-cea07afca17f0c50500d3a31 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
Tabel 3.8.4.
Etiketteringselementen voor specifieke doelorgaantoxiciteit na eenmalige blootstelling
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing | Waarschuwing
Gevarenaanduiding | H370: Veroorzaakt schade aan organen (of alle betrokken organen vermelden indien bekend) (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H371: Kan schade aan organen (of alle betrokken organen vermelden indien bekend) veroorzaken (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H335: Kan irritatie van de luchtwegen veroorzaken, of H336: Kan slaperigheid of duizeligheid veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P260 P264 P270 | P260 P264 P270 | P261 P271
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P311 P321 | P308 + P311 | P304 + P340 P312
Veiligheidsaanbevelingen i.v.m. opslag | P405 | P405 | P403 + P233 P405
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
3.9. Specifieke doelorgaantoxiciteit bij herhaalde blootstelling
3.9.1. Definities en algemene bepalingen
▼M19
3.9.1.1. Onder „specifieke doelorgaantoxiciteit bij herhaalde blootstelling” wordt verstaan specifieke toxische effecten op doelorganen die zich voordoen na herhaalde blootstelling aan een stof of mengsel. Hieronder vallen alle significante gezondheidseffecten die lichaamsfuncties kunnen aantasten, ongeacht of zij al dan niet omkeerbaar zijn en onmiddellijk en/of vertraagd optreden. Andere specifieke toxische effecten die specifiek behandeld zijn in de afdelingen 3.1 tot en met 3.8 en afdeling 3.10, vallen hier echter niet onder.
▼B
3.9.1.2. Indeling voor doelorgaantoxiciteit bij herhaalde blootstelling betekent dat een stof ►M2 of mengsel ◄ toxisch is voor specifieke doelorganen en derhalve bij blootgestelde mensen schadelijke gezondheidseffecten kan veroorzaken.
3.9.1.3. Onder deze schadelijke gezondheidseffecten vallen consistente, identificeerbare toxische effecten bij mensen, of toxicologisch significante, voor de gezondheid van de mens relevante verandering bij proefdieren die de functie of de morfologie van een weefsel of orgaan hebben aangetast of ernstige biochemische of hematologische veranderingen bij het organisme hebben veroorzaakt.
3.9.1.4. Bij de beoordeling wordt niet alleen rekening gehouden met significante veranderingen in één orgaan of biologisch systeem, maar ook met minder specifieke veranderingen van minder ernstige aard in verscheidene organen.
3.9.1.5. Specifieke doelorgaantoxiciteit kan optreden bij elke voor mensen relevante route, dat wil zeggen met name orale of dermale blootstelling of inademing.
```

### eu-clp-regulation-1272-2008 p-c1c902b8579efc06c042f9b6 (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

```text
3.9.1.6. Niet-letale toxische effecten die na eenmalige blootstelling zijn waargenomen, worden ingedeeld overeenkomstig punt 3.8 (Specifieke doelorgaantoxiciteit bij eenmalige blootstelling) en vallen niet onder punt 3.9.
3.9.2. Indelingscriteria voor stoffen
3.9.2.1. Stoffen worden voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van de bewijskracht van alle beschikbare gegevens (zie punt 1.1.1), waarbij gebruik wordt gemaakt van de mening van deskundigen en van de aanbevolen richtwaarden, die rekening houden met de blootstellingsduur en de dosis/concentratie waarbij de effecten optreden (zie punt 3.9.2.9), en worden afhankelijk van de aard en de ernst van de waargenomen effecten in een van beide categorieën ondergebracht (zie tabel 3.9.1).
Tabel 3.9.1
Categorieën voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling
Categorieën | Criteria
Categorie 1 | Stoffen die significante toxiciteit bij mensen hebben veroorzaakt of waarvan op grond van dierproefgegevens kan worden verondersteld dat zij significante toxiciteit bij mensen kunnen veroorzaken bij herhaalde blootstelling. Stoffen worden in categorie 1 voor doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van: — betrouwbare gegevens van goede kwaliteit over gevallen bij mensen of afkomstig van epidemiologische studies; of — waarnemingen in passende dierproeven waaruit blijkt dat zich, over het algemeen bij lage blootstellingsconcentraties, significante en/of ernstige toxische effecten voordeden die voor de gezondheid van de mens van belang zijn. Hieronder worden richtwaarden voor doses/concentraties gegeven die bij het bepalen van de bewijskracht kunnen worden gebruikt (zie punt 3.9.2.9).
categorie 2 | Stoffen waarvan op grond van dierproefgegevens kan worden verondersteld dat zij schadelijk kunnen zijn voor de gezondheid van de mens bij herhaalde blootstelling. Stoffen worden in categorie 2 voor doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van waarnemingen in passende dierproeven waaruit blijkt dat zich, over het algemeen bij matige blootstellingsconcentraties, significante toxische effecten voordeden die voor de gezondheid van de mens van belang zijn. Hieronder worden richtwaarden voor doses/concentraties gegeven om de indeling te vergemakkelijken (zie punt 3.9.2.9). In uitzonderlijke gevallen kunnen ook gegevens bij de mens worden gebruikt om een stof in categorie 2 in te delen (zie punt 3.9.2.6).
Noot:
Geprobeerd wordt te bepalen welk doelorgaan primair wordt aangetast en de stof dienovereenkomstig in te delen, bijvoorbeeld als levertoxische of neurotoxische stof. De gegevens worden nauwgezet geëvalueerd en zo mogelijk worden neveneffecten buitengesloten (zo kan een levertoxische stof neveneffecten in het zenuwstelsel of het maagdarmstelsel veroorzaken).
3.9.2.2. Vastgesteld wordt langs welke blootstellingsroute(s) de ingedeelde stof schade veroorzaakt.
3.9.2.3. De indeling vindt plaats op basis van de bewijskracht van alle beschikbare gegevens, waarbij gebruik wordt gemaakt van de mening van deskundigen (zie punt 1.1.1) en de onderstaande richtsnoeren.
3.9.2.4. Van alle gegevens, waaronder gegevens over incidenten bij mensen, epidemiologische studies en dierproeven, wordt de bewijskracht bepaald (zie punt 1.1.1) om toxische effecten op specifieke doelorganen te onderbouwen die indeling noodzakelijk maken. Deze gegevens worden ontleend aan het aanzienlijke toxicologische gegevensbestand dat de industrie in de loop der jaren heeft opgebouwd. De evaluatie wordt gebaseerd op alle bestaande gegevens, met inbegrip van collegiaal getoetste gepubliceerde studies en aanvullende aanvaardbare gegevens.
3.9.2.5. De informatie die voor de evaluatie van de specifieke doelorgaantoxiciteit nodig is, betreft herhaalde blootstelling van mensen (bv. thuis, op het werk of via het milieu) of is afkomstig van dierproeven. De standaarddierproeven bij ratten of muizen die deze informatie opleveren, zijn studies met een duur van 28 dagen, 90 dagen of de volledige levensduur (maximaal 2 jaar), die hematologisch, klinisch-chemisch en gedetailleerd macro- en microscopisch onderzoek omvatten, waarmee de toxische effecten op de doelweefsels/-organen kunnen worden vastgesteld. Indien gegevens van op andere diersoorten uitgevoerde studies met herhaalde toediening beschikbaar zijn, worden die eveneens gebruikt. Andere studies met langdurige blootstelling, bijvoorbeeld in verband met kankerverwekkendheid, neurotoxiciteit of voortplantingstoxiciteit, kunnen ook bewijzen van specifieke doelorgaantoxiciteit opleveren die bij de beoordeling van de indeling kunnen worden gebruikt.
3.9.2.6. In uitzonderlijke gevallen is het passend bepaalde stoffen waarvoor specifieke doelorgaantoxiciteit blijkt uit gegevens bij de mens, op basis van de mening van deskundigen in categorie 2 in te delen:
a) wanneer de bewijskracht van de gegevens bij de mens onvoldoende is voor indeling in categorie 1; en/of
b) op grond van de aard en ernst van de effecten.
Bij de indeling wordt geen rekening gehouden met de doses/concentraties bij mensen en de eventueel beschikbare dierproefgegevens moeten consistent zijn met de indeling in categorie 2. Met andere woorden, als tevens dierproefgegevens over de stof beschikbaar zijn die indeling in categorie 1 rechtvaardigen, wordt de stof in categorie 1 ingedeeld.
3.9.2.7. Effecten die de indeling voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling kunnen ondersteunen
3.9.2.7.1. De indeling wordt ondersteund door betrouwbare bewijzen die aantonen dat herhaalde blootstelling aan de stof een consistent en identificeerbaar toxisch effect veroorzaakt.
```


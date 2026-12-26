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
  "seconds": 16.6,
  "detail": "run by the remote factory executor at 9f90ff613325d0b65580415741911d04bd4e3860"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 9f90ff613325d0b65580415741911d04bd4e3860"
 }
]
```

## lk-72f1bc73-57ad-4dca-a50b-771368c78c4a

- inputSha256: `d6fc94b3ddd2b7c543725c7627f6e726fe2f604aebef8a9de717f1f0c2cbb6f0`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (cited), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72f1bc73-57ad-4dca-a50b-771368c78c4a","kind":"threshold","title":"Regulation (EU) 2023/1230, Annex III 4.1.2.5(c): working coefficient of textile-fibre ropes, slings or webbing of lifting accessories, normally 7","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"de gebruikscoëfficiënt van kabels, stroppen of banden van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor het beoogde gebruik. Indien zulks niet het geval is, heeft de coëfficiënt in het algemeen een hogere waarde om een gelijkwaardig veiligheidsniveau te bieden."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bca7cd1444230586cce761ad","quote":"“gebruikscoëfficiënt”: rekenkundige verhouding tussen de door de fabrikant gegarandeerde last die door een component kan worden gehouden, en de maximale werklast die op de component is aangegeven;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of lifting accessories or their components made of textile-fibre ropes, slings or webbing (Annex III 4.1.2.5).","evidenceIds":["e1","e2"]},"action":{"text":"Choose the working coefficient of textile-fibre ropes, slings or webbing so that an adequate level of safety is ensured; it depends on the material, method of manufacture, dimensions and use.","evidenceIds":["e1"]},"conditions":[{"text":"The normal value of 7 assumes materials of very good, controlled quality and a method of manufacture suited to the intended use.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where those quality and manufacture conditions are not met, the coefficient generally has a higher value to give an equivalent level of safety.","evidenceIds":["e1"]},{"text":"For machinery or related products intended for lifting persons, the working coefficients of points 4.1.2.4 and 4.1.2.5 are not sufficient and must as a rule be doubled (Annex III 6.1.1).","evidenceIds":["e3"]}],"quantities":[{"text":"Working coefficient as a rule 7, not an unconditional minimum; the working coefficient is the ratio between the load guaranteed by the manufacturer that the component can hold and the maximum working load marked on it (Annex III 4.1.1(c)).","evidenceIds":["e1","e4"]}],"limitations":["Split on 2026-12-26 from lk-23b12f89-dc46-4603-8cee-d873e3af4329; this record states only the working coefficient of Annex III 4.1.2.5(c); the knots, splices and joins rule of the same point is lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d.","Point 4.1.2.5 governs lifting accessories and their components; ropes of lifting machinery that directly carry or support the load fall under point 4.1.2.4. Point 4.1.2.5(f) separately requires the manufacturer to carry out or have carried out appropriate tests for each type of component in points a) to d); that duty is not stated here. The person-lifting doubling of Annex III 6.1.1 is also stated in lk-db6083d0-4362-4c6c-8afe-5574611e55eb.","Regulation (EU) 2023/1230 applies generally from 20 January 2027 (art. 54, second paragraph; earlier dates listed in art. 54 concern other provisions). Under art. 52(1) Member States do not impede the making available of products placed on the market before that date in accordance with Directive 2006/42/EC. Manufacturer duties are not automatically site employer duties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-23b12f89-dc46-4603-8cee-d873e3af4329","evidenceIds":["e1"],"note":"Atomic successor: working coefficient of textile-fibre ropes, slings or webbing (Annex III 4.1.2.5(c), first to third sentences)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 4.1.2.5(c), with point 6.1.1) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-7f8a8135-131a-4739-b846-f0480c9e29b8

- inputSha256: `65f112889d8a886e7d2df91b0285092ce014eb42c21b8b036f5b7fee3f9593c6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f8a8135-131a-4739-b846-f0480c9e29b8","kind":"exception","title":"CLP Article 4(6): unchanged composition and upstream classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Downstream users fulfilling Article 4(1) and (4).","evidenceIds":["e1"]},"action":{"text":"May rely on classification determined under Title II by a supply-chain actor.","evidenceIds":["e1"]},"conditions":[{"text":"Composition not changed.","evidenceIds":["e1"]}],"limitations":["Not an exemption from all CLP duties.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Art. 4(6) of Regulation (EC) No 1272/2008 is in Title I, in force since 20 January 2009, but it lets a downstream user rely on a classification made under Title II. Title II applied to substances from 1 December 2010 and to mixtures from 1 June 2015 (Art. 62); the later day is used. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9

- inputSha256: `b5026dcba53bb88947c4457fb587cb401b266fe7a509667f516a03452a028f95`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-08-13/p-5a910d2167b313c5fa98e82c (context), arei-amendment-royal-decree-2026-08-13/p-3501155fd83e314914ec267d (cited), arei-amendment-royal-decree-2026-08-13/p-956619f0d723404d1dfd1ed6 (cited), arei-amendment-royal-decree-2026-08-13/p-8dee6a3e4ce57861467d5333 (context), arei-amendment-royal-decree-2026-08-13/p-6ab3e8689f5f84e8589f956d (context), arei-amendment-royal-decree-2026-08-13/p-ec8cfdaad3e8b248e36aab7f (cited), arei-amendment-royal-decree-2026-08-13/p-7447f0caf412680f47e28602 (context), electrical-installations-book-1-v07-2026/p-d3b099b675dac0b0abb0c1ba (cited), electrical-installations-book-1-v07-2026/p-48e6942bf0559854d641bdca (cited), electrical-installations-book-1-v07-2026/p-01b67a090109017078e29b25 (context), electrical-installations-book-1-v07-2026/p-cc04fab6cd945fc168064f77 (context), electrical-installations-book-1-v07-2026/p-3285f0194ebdba92e11c2fb6 (context), electrical-installations-book-1-v07-2026/p-37e1fc6b7ea2f85b64338d0f (cited), electrical-installations-book-1-v07-2026/p-c26c91e05af985ff3b9ac81e (context), electrical-installations-book-1-v07-2026/p-7d0d620c482a48e4f0abc93d (context), electrical-installations-book-1-v07-2026/p-efd2d1defdc2953e0afb74af (cited), electrical-installations-book-1-v07-2026/p-efa3c9d92769a11b2301c800 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9","kind":"obligation","title":"AREI Book 1 subsection 6.5.7.2, point b.6 (from 1 November 2026): for a domestic low or very low voltage installation found conforming, the control visit report also states that the single-line diagram(s) and location plan(s) were endorsed again by the recognised body","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-3501155fd83e314914ec267d","quote":"Indien de installatie conform is, vermeldt het verslag van het controlebezoek bovendien dat het (de) eendraadsschema('s) en het (de) situatieplan(en) opnieuw geviseerd werden door het erkend organisme."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-956619f0d723404d1dfd1ed6","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-ec8cfdaad3e8b248e36aab7f","quote":"Publicatie: 15 september 2026"},{"id":"e4","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-48e6942bf0559854d641bdca","quote":"Onderafdeling 6.5.7.2. Inhoud van het verslag van het controlebezoek voor huishoudelijke installaties"},{"id":"e5","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-d3b099b675dac0b0abb0c1ba","quote":"Na het controlebezoek moet een verslag opgesteld worden overeenkomstig hetzij onderafdeling 6.5.7.2. voor\nhuishoudelijke installaties hetzij onderafdeling 6.5.7.3. voor niet-huishoudelijke installaties."},{"id":"e6","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-37e1fc6b7ea2f85b64338d0f","quote":"Onderafdeling 6.5.7.3. Inhoud van het verslag van het controlebezoek voor niet-huishoudelijke installaties\nDe Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder\nhun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de\nvorm en de inhoud van het verslag."},{"id":"e7","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-efd2d1defdc2953e0afb74af","quote":"07 Koninklijk besluit van 13/08/2026\nRef. : C- 2026/006432\n15/09/2026 (Van toepassing vanaf 01/11/2026)"}],"actor":{"text":"Recognised body (erkend organisme) drawing up the control visit report for a domestic low or very low voltage electrical installation.","evidenceIds":["e1","e4"]},"action":{"text":"State in the control visit report that the single-line diagram(s) and location plan(s) were endorsed again by the recognised body.","evidenceIds":["e1"]},"conditions":[{"text":"The installation is a domestic low or very low voltage installation: subsection 6.5.7.2 governs the content of the control visit report for domestic installations; for non-domestic installations subsection 6.5.7.3 applies, under which the ministers for Energy and for well-being at work may set further rules on the form and content of the report.","evidenceIds":["e4","e5","e6"]},{"text":"The installation is found conforming (amended second paragraph of point b.6).","evidenceIds":["e1"]}],"timing":[{"text":"Applies to the control visit report; amendment effective first day of second month after publication, implying 1 November 2026.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research package rq-1238360db2061f1fd71666f843056d6e; archived Royal Decree of 13 August 2026, NUMAC 2026006432. Article 4 and archived publication metadata indicate 1 November 2026; the authentic Belgian Official Gazette copy is not archived. The archived FOD Economie coordinated Book 1 (version 07) carries the amended wording in point b.6 of 6.5.7.2 and its version table lists the decree as applying from 1 November 2026 (publisher note, not law); later changes and transition were not verified.","The Report to the King is interpretive context, not independently binding wording. No executable rule. Empty collections do not imply absence.","Scope and subsection headings are read in the FOD Economie coordinated Book 1 (version 07), not in an official consolidation. The other reporting requirements of subsection 6.5.7.2 are not stated here. Ministerial rules under 6.5.7.3 for non-domestic installations are not archived and are UNKNOWN. Does not itself prescribe the inspection interval.","LR5 improvement 2026-12-26: limited to domestic installations (subsection 6.5.7.2 heading and the 6.5.7.1 split between 6.5.7.2 and 6.5.7.3), quoted from the archived coordinated Book 1. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e2","e3","e7"],"note":"Art. 4 of the royal decree of 13 August 2026: in force on the first day of the second month after the month of publication. Published on 15 September 2026, so 1 November 2026. The version list of Book 1 (version 07) gives the same day. The replaced second paragraph of point b.6 of subsection 6.5.7.2 is art. 3 of the decree; an earlier wording applied before. The decree has no transitional rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3

- inputSha256: `035cefa6163253cb01885447552ce84b15de938f6c7e052473477876d1b4d95e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-9f2afd28412b0dcad3c3f6d7 (cited), eu-machinery-regulation-2023-1230/p-77bddf82d72443804e719841 (cited), eu-machinery-regulation-2023-1230/p-addd611650199f295220ac63 (context), eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3","kind":"obligation","title":"Partly completed machinery: safe transport and component masses","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-77bddf82d72443804e719841","quote":"instructies met het oog op het veilig vervoeren, verplaatsen en opslaan van de niet voltooide machine, met vermelding van de massa en de verschillende onderdelen ervan, indien deze regelmatig afzonderlijk moeten worden vervoerd;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9f2afd28412b0dcad3c3f6d7","quote":"Iedere montagehandleiding moet, indien van toepassing, ten minste de volgende informatie bevatten:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer preparing assembly instructions for partly completed machinery","evidenceIds":["e1","e3"]},"action":{"text":"Supply instructions for safe transport, handling and storage, indicating mass of the partly completed machinery and its various parts when those parts regularly need separate transport.","evidenceIds":["e1"]},"conditions":[{"text":"Parts transported separately on a regular basis trigger the component mass information.","evidenceIds":["e1"]},{"text":"The assembly instructions for partly completed machinery (Annex XI) contain this information where applicable.","evidenceIds":["e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: Article 11(7) first sentence added as evidence: manufacturers ensure that partly completed machinery is accompanied by the Annex XI assembly instructions; Annex XI point 2(i) sets this content item of those instructions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex XI point 2(i), with Article 11(7)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8c6312ab-355e-40c3-839f-f29e2bed2636

- inputSha256: `be4d1a7d304e04f0228ebf8a680efbb6d238c50e99d575d38a8af136e892e234`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-09320fff757e20c748f67c46 (context), eu-machinery-regulation-2023-1230/p-2e08b0506fe2aa93d2aeaca6 (cited), eu-machinery-regulation-2023-1230/p-14bf2a541758b9d75ddae6c6 (context), eu-machinery-regulation-2023-1230/p-75458fb16b5d66401f615e46 (context), eu-machinery-regulation-2023-1230/p-5cfd5955a831fa874906bf0e (cited), eu-machinery-regulation-2023-1230/p-6ce89b4a15961aac8fc30b2b (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c6312ab-355e-40c3-839f-f29e2bed2636","kind":"obligation","title":"Regulation: declaration of conformity responsibility","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2e08b0506fe2aa93d2aeaca6","quote":"Deze conformiteitsverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2e08b0506fe2aa93d2aeaca6","quote":"De EU-conformiteitsverklaring moet de onderstaande informatie bevatten:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5cfd5955a831fa874906bf0e","quote":"Door de EU-conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de machine of het verwante product met de eisen van deze verordening."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5cfd5955a831fa874906bf0e","quote":"De EU-conformiteitsverklaring komt qua structuur overeen met het model in bijlage V, deel A"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer issuing the EU declaration of conformity.","evidenceIds":["e1","e3"]},"action":{"text":"Include in the EU declaration of conformity the statement that it is issued under the sole responsibility of the manufacturer (Annex V, Part A, point 4).","evidenceIds":["e1","e2","e4"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: Action reworded as a required content item of the EU declaration of conformity (Annex V, Part A, lead-in and point 4). Under Article 21(2) the declaration follows the structure of the Annex V, Part A model (evidence e4); under Article 21(4) the manufacturer, by drawing up the declaration, assumes responsibility for conformity with the Regulation (evidence e3)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Article 21 and Annex V Part A point 4) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01

- inputSha256: `89ca235916c158ed9f92e769db0f384a960e2ae00be673839e7b7d96da9ef505`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d1a2936f6e929413b25e034a (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (cited), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01","kind":"definition","title":"CLP Article 2(1)–(2): hazard class and category","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d0f41771cba642cd320a7318","quote":"„gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d0f41771cba642cd320a7318","quote":"„gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"(PB L 353 van 31.12.2008, blz. 1)"}],"actor":{"text":"Person recording CLP classifications.","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish the nature of the hazard (class) from severity subdivisions within that class (category).","evidenceIds":["e1","e2"]},"limitations":["Preserve actual supplier classification; do not infer category from generic hazard descriptions.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e3","e4"],"note":"Art. 2(1) and (2) of Regulation (EC) No 1272/2008 is in Title I and is original text (mark B) in the archived consolidated version. The day is calculated: the twentieth day after publication on 31 December 2008 (Art. 62). Titles II, III and IV, which use this rule, apply only from 1 December 2010 for substances and from 1 June 2015 for mixtures."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07

- inputSha256: `3a4af7c38a9254b7baa2ee19b9bb9363929f9d904ba0f0833b750bf83111bb6d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b8e05df32417f01ad28538b3 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (cited), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07","kind":"obligation","title":"CLP Article 27: hazard statement precedence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-245c0898b0b47fbb345ce186","quote":"Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Supplier responsible for labelling.","evidenceIds":["e1"]},"action":{"text":"Include all hazard statements resulting from classification across multiple classes or subdivisions.","evidenceIds":["e1"]},"exceptions":[{"text":"Clearly duplicate or redundant statements.","evidenceIds":["e1"]}],"limitations":["Use authoritative supplier label and applicable precedence rules.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. Art. 27 is in Title III. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-9f70318f-8524-420c-a700-af037c945d54

- inputSha256: `77553779a908bc0c5700892226c43d28e231b3117af5ca603c2b2af6c7295ee0`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-fcdb5c755f3298d55eb53cbc (context), brussels-public-road-code-2024/p-498e0d7e8a7350900093648d (cited), brussels-public-road-code-2024/p-4a94efe2bb17a0b30d529401 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context), brussels-public-road-code-2024/p-0aee095ebe4a522e8c562983 (context), brussels-public-road-code-2024/p-13e7549d444d60ec1ff7f202 (cited), brussels-public-road-code-2024/p-3c9f3730c4123846a82daf57 (context), brussels-public-road-code-2024/p-881605a4836e3740491f9d56 (cited), brussels-public-road-code-2024/p-1122bb64cf72ac3b180d5b3f (cited), brussels-public-road-code-2024/p-90037da0695f6ff19e5df130 (context), brussels-public-road-code-2024/p-947a13b5d7286a0687ef4925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f70318f-8524-420c-a700-af037c945d54","kind":"obligation","title":"Brussels Code of the public road art. 6 (from 1 June 2027): every road user must take all measures by which damage to the road can be avoided; to that end drivers must moderate their speed or reduce the load of their vehicle, or follow another road","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-498e0d7e8a7350900093648d","quote":"De weggebruiker moet alle maatregelen treffen waardoor beschadiging van de weg vermeden kan worden. Hiertoe moeten de bestuurders, hetzij hun snelheid matigen of de lading van hun voertuig verminderen, hetzij een andere weg volgen."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-13e7549d444d60ec1ff7f202","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die een prioritaire opdracht uitvoeren."},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-1122bb64cf72ac3b180d5b3f","quote":"Dit reglement geldt voor het verkeer op de openbare weg en het gebruik ervan.\nSpoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit."},{"id":"e5","sourceId":"brussels-public-road-code-2024","passageId":"p-881605a4836e3740491f9d56","quote":"§ 2. De definities uit artikel 2 van de federale Code van de openbare weg zijn van toepassing op dit besluit."}],"actor":{"text":"Every road user on the Brussels public road; the means named in the second sentence (speed, load, route) are addressed to drivers, including drivers of heavy construction vehicles and machinery.","evidenceIds":["e1","e5"]},"action":{"text":"Must take all measures by which damage to the road can be avoided. To that end drivers must either moderate their speed or reduce the load of their vehicle, or follow another road.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to traffic on and use of the public road (art. 2).","evidenceIds":["e4"]}],"exceptions":[{"text":"Rail vehicles using the public road are outside the decree (art. 2).","evidenceIds":["e4"]},{"text":"Priority vehicles carrying out a priority mission are outside the decree except arts. 4 and 5, so also outside art. 6 (art. 20 § 3).","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). The Justel copy replaces accented characters with a placeholder character, which the quotations keep. Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose art. 2 definitions it adopts (art. 1 § 2); those definitions (for example of road user, driver and priority vehicle) are not stated here.","Art. 2 limits the decree to traffic on and use of the public road and excludes rail vehicles using the public road. Art. 20 § 3 (inserted by the decree of 18 June 2026, Justel note: in force 9 July 2026, but the Code itself applies only from 1 June 2027) excludes priority vehicles carrying out a priority mission from the whole decree except arts. 4 and 5. Art. 20 § 2 (administration vehicles) does not name art. 6.","The text does not say which measure is required in a given case or set a load or speed figure; mass limits and exceptional transport are governed by other articles (for example arts. 16 to 19) and are not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist. Sanctions for breach are not stated here.","LR5 improvement 2026-12-26: split from lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d; states art. 6 only (the metal-track ban of art. 21 is in lk-e508f637-eb5c-4a37-adcb-7b783bea4b38). The art. 2 scope and the art. 20 § 3 priority-vehicle exclusion were added from the archived text. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d","evidenceIds":["e1"],"note":"Atomic successor: art. 6 (duty to avoid damaging the road)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e2"],"note":"Future rule, not yet in force: art. 26 of the Brussels Government decree of 29 August 2024 (Brussels Code of the public road) lets art. 6 start on 1 June 2027. The marker at art. 26 shows that art. 11 of the decree of 18 June 2026 changed the date. Art. 20 § 3, on priority vehicles, was added by the same decree; its earlier start (9 July 2026) does not bring the Code forward. A further postponement after 29 June 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85

- inputSha256: `55d408038217768a68cc6264c03db0227bb2fcdebadaf965bf4b1b9ed450fe0e`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-08-13/p-d2b30ff0e4fbbcd29a229386 (context), arei-amendment-royal-decree-2026-08-13/p-5a910d2167b313c5fa98e82c (cited), arei-amendment-royal-decree-2026-08-13/p-3501155fd83e314914ec267d (context), arei-amendment-royal-decree-2026-08-13/p-956619f0d723404d1dfd1ed6 (cited), arei-amendment-royal-decree-2026-08-13/p-8dee6a3e4ce57861467d5333 (context), arei-amendment-royal-decree-2026-08-13/p-6ab3e8689f5f84e8589f956d (context), arei-amendment-royal-decree-2026-08-13/p-ec8cfdaad3e8b248e36aab7f (cited), arei-amendment-royal-decree-2026-08-13/p-7447f0caf412680f47e28602 (context), electrical-installations-book-1-v07-2026/p-4e6da689153a47b444bce521 (cited), electrical-installations-book-1-v07-2026/p-348be597606062dd821819dc (cited), electrical-installations-book-1-v07-2026/p-9420e11e9923489a2fe94737 (context), electrical-installations-book-1-v07-2026/p-e1d44f5b2d6926c1327c8f2a (context), electrical-installations-book-1-v07-2026/p-e98cfd09449485f6224d4dd7 (context), electrical-installations-book-1-v07-2026/p-c401ca455a5aeb77f903ac13 (cited), electrical-installations-book-1-v07-2026/p-9c0c09916c03c358777c4e58 (cited), electrical-installations-book-1-v07-2026/p-e0546d94848dba600c772397 (context), electrical-installations-book-1-v07-2026/p-7d0d620c482a48e4f0abc93d (context), electrical-installations-book-1-v07-2026/p-efd2d1defdc2953e0afb74af (cited), electrical-installations-book-1-v07-2026/p-efa3c9d92769a11b2301c800 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85","kind":"obligation","title":"AREI Book 1 subsection 6.4.6.4, point b.6 (from 1 November 2026): for a domestic low or very low voltage installation found conforming, the conformity inspection report before commissioning confirms that the agent-visitor signed the single-line diagram(s) and location plan(s) as seen and states the latest date for the control visit of Book 1 chapter 6.5","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-5a910d2167b313c5fa98e82c","quote":"Indien de installatie conform is, bevestigt het verslag van de gelijkvormigheidscontrole dat de agent-bezoeker het (de) eendraadsschema('s) en het (de) situatieplan(en) voor gezien heeft getekend."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-5a910d2167b313c5fa98e82c","quote":"Bovendien vermeldt hij de datum waarop het in hoofdstuk 6.5. van het Boek 1 voorziene controlebezoek uiterlijk moet plaatshebben."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-956619f0d723404d1dfd1ed6","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-ec8cfdaad3e8b248e36aab7f","quote":"Publicatie: 15 september 2026"},{"id":"e5","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-348be597606062dd821819dc","quote":"Onderafdeling 6.4.6.4. Inhoud van het verslag van de gelijkvormigheidscontrole voor huishoudelijke instal-\nlaties"},{"id":"e6","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-4e6da689153a47b444bce521","quote":"Na de gelijkvormigheidscontrole moet een verslag opgesteld worden overeenkomstig hetzij onderafdeling\n6.4.6.4. voor huishoudelijke installaties hetzij onderafdeling 6.4.6.5. voor niet-huishoudelijke installaties."},{"id":"e7","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-c401ca455a5aeb77f903ac13","quote":"Onderafdeling 6.4.6.5. Inhoud van het verslag voor de gelijkvormigheidscontrole voor niet huishoudelijke\ninstallaties"},{"id":"e8","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-9c0c09916c03c358777c4e58","quote":"vorm en de inhoud van het verslag."},{"id":"e9","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-efd2d1defdc2953e0afb74af","quote":"07 Koninklijk besluit van 13/08/2026\nRef. : C- 2026/006432\n15/09/2026 (Van toepassing vanaf 01/11/2026)"}],"actor":{"text":"Inspection agent (agent-bezoeker) of the recognised body preparing the conformity inspection report before commissioning of a domestic low or very low voltage electrical installation.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Record that the single-line diagram(s) and location plan(s) have been signed as seen; state the latest date of the control visit under Book 1 chapter 6.5.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is a domestic low or very low voltage installation: subsection 6.4.6.4 governs the content of the conformity inspection report for domestic installations; for non-domestic installations subsection 6.4.6.5 applies, under which the ministers for Energy and for well-being at work may set further rules on the form and content of the report.","evidenceIds":["e5","e6","e7","e8"]},{"text":"The installation is declared conforming (replaced point b.6).","evidenceIds":["e1"]}],"timing":[{"text":"Report includes the latest control-visit date; amendment effective first day of second month after publication, implying 1 November 2026.","evidenceIds":["e2","e3","e4"]}],"limitations":["Research package rq-1238360db2061f1fd71666f843056d6e; archived Royal Decree of 13 August 2026, NUMAC 2026006432. Article 4 and archived publication metadata indicate 1 November 2026; the authentic Belgian Official Gazette copy is not archived. The archived FOD Economie coordinated Book 1 (version 07) carries the replaced point b.6 of 6.4.6.4 and its version table lists the decree as applying from 1 November 2026 (publisher note, not law); later changes and transition were not verified.","The Report to the King is interpretive context, not independently binding wording. No executable rule. Empty collections do not imply absence.","Scope and subsection headings are read in the FOD Economie coordinated Book 1 (version 07), not in an official consolidation. Ministerial rules under 6.4.6.5 for non-domestic installations are not archived and are UNKNOWN. Do not infer the inspection interval from this wording; chapter 6.5 determines it.","LR5 improvement 2026-12-26: limited to domestic installations (subsection 6.4.6.4 heading and the 6.4.6.1 split between 6.4.6.4 and 6.4.6.5), quoted from the archived coordinated Book 1. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e3","e4","e9"],"note":"Art. 4 of the royal decree of 13 August 2026: in force on the first day of the second month after the month of publication. Published on 15 September 2026, so 1 November 2026. The version list of Book 1 (version 07) gives the same day. The replaced point b.6 of subsection 6.4.6.4 is art. 2 of the decree; an earlier wording applied before. The decree has no transitional rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-aebc5490-a48b-4a34-ab57-b665cdd6592d

- inputSha256: `e9834853a12afbae4db2ed67bc43a043a5b762a4b5b0cc88c03ca07ede47fb82`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (cited), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aebc5490-a48b-4a34-ab57-b665cdd6592d","kind":"obligation","title":"CLP Article 17(2): language of product label","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"Het etiket wordt gesteld in de officiële taal of talen van de lidstaat (lidstaten) waar de stof of het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"Leveranciers mogen op het etiket meer talen gebruiken dan door de lidstaten wordt vereist, mits in alle gebruikte talen dezelfde gegevens worden vermeld."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Suppliers of products subject to Article 17.","evidenceIds":["e1","e2"]},"action":{"text":"Provide label information in official language(s) of market Member State.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Member State may determine otherwise; additional languages permitted if same information appears in each.","evidenceIds":["e1","e2"]}],"limitations":["Belgian regional language requirements and national exceptions need independent verification.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3"],"note":"Day from which Title III (labelling) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. Art. 17(2) is in Title III. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f

- inputSha256: `5684b0555b90905ae456ce92ffd130c7f949da3659986b3e03a11df7a0f3110e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-5e823a935fd3f5fe7d933645 (context), eu-clp-regulation-1272-2008/p-e572a08f56d58ff7b4922165 (cited), eu-clp-regulation-1272-2008/p-6979a9eddc18bf274a27c971 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f","kind":"obligation","title":"CLP Annex I 2.11.3: self-heating hazard communication","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-e572a08f56d58ff7b4922165","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.11.2 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 2.11.2 label elements for classified self-heating substances or mixtures.","evidenceIds":["e1"]},"limitations":["Preserve supplier classification and label; no independent classification or testing.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted sentence is original text (mark B), but the duty rests on the label elements in table 2.11.2, and that table in its present form comes from Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00

- inputSha256: `eb726b5f0d99b91d23960f6f2387ffa0527a9c091b1cd611b259df164380521e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ef12c4e7bbed36a5c72d6f8a (context), eu-clp-regulation-1272-2008/p-123eb55f38a8f8051976a6b6 (cited), eu-clp-regulation-1272-2008/p-762b88507dd5e0fa3df7ab2a (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00","kind":"definition","title":"CLP Annex I 2.12.1: water-reactive hazard concept","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-123eb55f38a8f8051976a6b6","quote":"Onder „stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen” worden verstaan vaste of vloeibare stoffen en mengsels die door interactie met water spontaan kunnen ontvlammen of ontvlambare gassen kunnen ontwikkelen in gevaarlijke hoeveelheden."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Safety professional recording supplier hazards.","evidenceIds":["e1"]},"action":{"text":"Recognise the water-reactive hazard class and preserve supplier warnings.","evidenceIds":["e1"]},"limitations":["No test procedures or classification calculations; consult SDS and competent risk assessment.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title II (classification, with the criteria of Annex I) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. The definition stands in Annex I, point 2.12.1. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01

- inputSha256: `983b905391c9b482dce271a21e0b364293669a33e135d1df9f38f5a9d4bacc50`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-2a56ff8fe43e2b4a656e3d66 (context), eu-clp-regulation-1272-2008/p-7335a09750685a3b206c495c (cited), eu-clp-regulation-1272-2008/p-c8aedc3091adc5e3fb52947f (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01","kind":"definition","title":"CLP Annex I 2.14.1: oxidising solid concept","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7335a09750685a3b206c495c","quote":"Onder „oxiderende vaste stoffen” worden verstaan vaste stoffen en mengsels die, zonder dat zij zelf brandbaar hoeven te zijn, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal kunnen veroorzaken of bevorderen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Safety professional recording supplier hazards.","evidenceIds":["e1"]},"action":{"text":"Recognise oxidising solids as capable of promoting combustion even when not themselves combustible.","evidenceIds":["e1"]},"limitations":["Use supplier classification; do not infer category from chemical composition.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title II (classification, with the criteria of Annex I) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. The definition stands in Annex I, point 2.14.1. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02

- inputSha256: `76302e60e0f8416d6af51f09c46b2723b84b0da79d34a1cd1ae481bc8f4761d2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7335a09750685a3b206c495c (context), eu-clp-regulation-1272-2008/p-c8aedc3091adc5e3fb52947f (cited), eu-clp-regulation-1272-2008/p-aa26902f8ad12e68300d6829 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02","kind":"obligation","title":"CLP Annex I 2.14.3: oxidising solid label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c8aedc3091adc5e3fb52947f","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.14.2 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 2.14.2 label elements for classified oxidising solids.","evidenceIds":["e1"]},"limitations":["No experimental procedures or independent hazard classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted sentence is original text (mark B), but the duty rests on the label elements in table 2.14.2, and that table in its present form comes from Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04

- inputSha256: `637a9d11ba3ed98041e2e6a16efa5852bf9aa8eff9601c12b617f9f61bfc427f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-aa26902f8ad12e68300d6829 (context), eu-clp-regulation-1272-2008/p-98d75ac565ee3794e32b435b (cited), eu-clp-regulation-1272-2008/p-58e21344c233abde8bba2a84 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04","kind":"reference","title":"CLP Annex I 2.15.2.2: organic peroxide hazard types","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-98d75ac565ee3794e32b435b","quote":"Organische peroxiden worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"Qualified classifier or safety professional.","evidenceIds":["e1"]},"action":{"text":"Recognise the existence of the seven specialist organic peroxide hazard types in authoritative supplier documentation.","evidenceIds":["e1"]},"limitations":["No testing procedures, composition thresholds or category calculation.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2"],"note":"Day from which Title II (classification, with the criteria of Annex I) of Regulation (EC) No 1272/2008 applied to mixtures as well as substances (Art. 62); for substances it already applied from 1 December 2010. The seven types stand in Annex I, point 2.15.2.2. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06

- inputSha256: `43a2cd71e6cce413e0ff3a564b468ee53bc66cfdb6f42f1f09f710879cbdef1d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-e66a61eb316ee406657dae84 (context), eu-clp-regulation-1272-2008/p-01ada545e75ab6959d61d9e9 (cited), eu-clp-regulation-1272-2008/p-8fe3897055308980fe61eea9 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06","kind":"reference","title":"CLP Annex I 2.16.3: metal corrosion label cross-reference","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01ada545e75ab6959d61d9e9","quote":"Op stoffen of mengsels die zijn ingedeeld als bijtend voor metalen doch niet als bijtend voor de huid en/of de ogen zijn de in punt 1.3.6 beschreven etiketteringsvoorschriften van toepassing."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Supplier assessing applicable labels.","evidenceIds":["e1"]},"action":{"text":"Consult the specific label provisions in Annex I 1.3.6 for qualifying metal-corrosive products.","evidenceIds":["e1"]},"limitations":["Read all conditions including consumer packaging; absence of a pictogram is not evidence of safety.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3","e4"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted note in Annex I, point 2.16.3 (M4), and the present text of point 1.3.6 to which it refers (M12) rest on Regulation (EU) No 487/2013 (M4, published 1 June 2013); Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07

- inputSha256: `f4be309b830aa495755d4e212ea9fe8e741d6234c1de434c8eedde3377229ec4`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-01ada545e75ab6959d61d9e9 (context), eu-clp-regulation-1272-2008/p-8fe3897055308980fe61eea9 (cited), eu-clp-regulation-1272-2008/p-2372e2f90b6ff4e88ff1d0c6 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07","kind":"reference","title":"CLP Annex I table 2.17.2: desensitised explosives hazard labels","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8fe3897055308980fe61eea9","quote":"Etiketteringselementen voor ongevoelig gemaakte ontplofbare stoffen"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Safety professional consulting authoritative supplier documents.","evidenceIds":["e1"]},"action":{"text":"Locate the applicable hazard-communication table for the class.","evidenceIds":["e1"]},"limitations":["Table navigation only; no experimental criteria, processing methods or instructions to modify hazardous materials.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. Section 2.17 of Annex I, with table 2.17.2, was inserted by Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08

- inputSha256: `f34ceba2d70931f34dc2412393479b82675cf4887641977a20fa7070df0d0ee8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-c1e30e797e163324d3d4bc06 (context), eu-clp-regulation-1272-2008/p-53729d3a4c72322de6127b47 (cited), eu-clp-regulation-1272-2008/p-924d622110d8cc3fc69d64a1 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08","kind":"definition","title":"CLP Annex I 3.1.1: acute toxicity exposure routes","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-53729d3a4c72322de6127b47","quote":"Acute toxiciteit houdt in dat de stof of het mengsel bij eenmalige of kortstondige blootstelling via de mond, huid, of luchtwegen zeer schadelijk is voor de gezondheid (d.w.z. dodelijk)."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Safety professional recording supplier classifications.","evidenceIds":["e1"]},"action":{"text":"Recognise acute toxicity and distinguish oral, dermal and inhalation exposure routes.","evidenceIds":["e1"]},"limitations":["Do not infer safe exposure levels or calculate toxicity; consult SDS and competent workplace risk assessment.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted wording of Annex I, point 3.1.1.1, comes from Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-d0161a57-267f-44af-8c45-9866ed38eb66

- inputSha256: `0a85eda186807e63896cb7bba02611b665e540e9eed884796403b545f5cdd35d`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-9f2afd28412b0dcad3c3f6d7 (cited), eu-machinery-regulation-2023-1230/p-77bddf82d72443804e719841 (cited), eu-machinery-regulation-2023-1230/p-addd611650199f295220ac63 (context), eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0161a57-267f-44af-8c45-9866ed38eb66","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex XI point 2(j): assembly instructions of partly completed machinery state the procedure to follow in the event of accident or breakdown","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-77bddf82d72443804e719841","quote":"de te volgen werkwijze bij ongevallen of storingen;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9f2afd28412b0dcad3c3f6d7","quote":"Iedere montagehandleiding moet, indien van toepassing, ten minste de volgende informatie bevatten:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e3"]},"action":{"text":"Include in the assembly instructions that must accompany the partly completed machinery (Art. 11(7)) the procedure to be followed in the event of an accident or breakdown.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Annex XI point 2 requires its listed items where applicable ('indien van toepassing').","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-51813370-81f7-431c-b6bf-6bef264ac542 by trigger: this record holds the accident or breakdown procedure of Annex XI point 2(j); the unblocking procedure where a blockage is likely is lk-635fb86d-10fc-4aa9-904c-1fdeeb3e0503. The duty to supply the assembly instructions (Art. 11(7)) and the 'where applicable' qualifier of point 2 are stated."],"relationships":[{"type":"SPLIT_FROM","target":"lk-51813370-81f7-431c-b6bf-6bef264ac542","evidenceIds":["e1"],"note":"Atomic successor: Annex XI point 2(j), accident or breakdown procedure."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex XI point 2(j), with Article 11(7)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e508f637-eb5c-4a37-adcb-7b783bea4b38

- inputSha256: `67def84c74d8e9dca7ea4a54b39db002e0a97739f8c4de5c728a5a9adcbcc037`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-13e7549d444d60ec1ff7f202 (cited), brussels-public-road-code-2024/p-3c9f3730c4123846a82daf57 (cited), brussels-public-road-code-2024/p-13809dd6c3e77781282c85be (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context), brussels-public-road-code-2024/p-0aee095ebe4a522e8c562983 (context), brussels-public-road-code-2024/p-881605a4836e3740491f9d56 (context), brussels-public-road-code-2024/p-1122bb64cf72ac3b180d5b3f (cited), brussels-public-road-code-2024/p-90037da0695f6ff19e5df130 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e508f637-eb5c-4a37-adcb-7b783bea4b38","kind":"prohibition","title":"Brussels Code of the public road art. 21 (from 1 June 2027): vehicles with metal tracks may not drive on the public road; the ban does not apply to vehicles of the armed forces","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-3c9f3730c4123846a82daf57","quote":"Voertuigen met metalen rupsbanden mogen niet op de openbare weg rijden. Deze bepalingen gelden niet voor de voertuigen van de krijgsmacht."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-13e7549d444d60ec1ff7f202","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die een prioritaire opdracht uitvoeren."},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-1122bb64cf72ac3b180d5b3f","quote":"Dit reglement geldt voor het verkeer op de openbare weg en het gebruik ervan.\nSpoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit."}],"actor":{"text":"Drivers of vehicles with metal tracks on the Brussels public road, including tracked construction machinery.","evidenceIds":["e1"]},"action":{"text":"Vehicles with metal tracks may not drive on the public road.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to traffic on and use of the public road (art. 2).","evidenceIds":["e4"]}],"exceptions":[{"text":"Vehicles of the armed forces are excepted (art. 21, second sentence).","evidenceIds":["e1"]},{"text":"Priority vehicles carrying out a priority mission are outside the decree except arts. 4 and 5, so also outside art. 21 (art. 20 § 3).","evidenceIds":["e3"]},{"text":"Rail vehicles using the public road are outside the decree (art. 2).","evidenceIds":["e4"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). The Justel copy replaces accented characters with a placeholder character, which the quotations keep. Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose art. 2 definitions it adopts (art. 1 § 2); those definitions (for example of road user, driver and priority vehicle) are not stated here.","Art. 2 limits the decree to traffic on and use of the public road and excludes rail vehicles using the public road. Art. 20 § 3 (inserted by the decree of 18 June 2026, Justel note: in force 9 July 2026, but the Code itself applies only from 1 June 2027) excludes priority vehicles carrying out a priority mission from the whole decree except arts. 4 and 5. Art. 20 § 2 (administration vehicles) does not name art. 21.","Whether a tracked machine working within a fenced works zone on the public road under a works permit is 'driving on the public road' is not settled by this text; check the works permit and the road manager's conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist. Sanctions for breach are not stated here.","LR5 improvement 2026-12-26: split from lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d; states art. 21 only (the art. 6 duty to avoid damaging the road is in lk-9f70318f-8524-420c-a700-af037c945d54). The art. 2 scope and the art. 20 § 3 priority-vehicle exclusion were added from the archived text. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d","evidenceIds":["e1"],"note":"Atomic successor: art. 21 (ban on vehicles with metal tracks, armed-forces exception)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e2"],"note":"Future rule, not yet in force: art. 26 of the Brussels Government decree of 29 August 2024 (Brussels Code of the public road) lets art. 21 start on 1 June 2027. The marker at art. 26 shows that art. 11 of the decree of 18 June 2026 changed the date. Art. 20 § 3, on priority vehicles, was added by the same decree; its earlier start (9 July 2026) does not bring the Code forward. A further postponement after 29 June 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d

- inputSha256: `b366f56de17bd6ab85710824dcecac95dc8586db3d18d75e689848177a3964fc`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d","kind":"prohibition","title":"Regulation (EU) 2023/1230, Annex III 4.1.2.5(c): no knots, splices or joins in textile-fibre ropes, slings or webbing of lifting accessories, except at the end of the sling or at the joining of an endless sling or loop","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"Kabels, stroppen of banden van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of lifting accessories or their components made of textile-fibre ropes, slings or webbing (Annex III 4.1.2.5).","evidenceIds":["e1","e2"]},"action":{"text":"Do not provide knots, splices or joins in textile-fibre ropes, slings or webbing.","evidenceIds":["e1"]},"exceptions":[{"text":"Allowed at the end of the sling or at the joining of a closed (endless) sling or loop.","evidenceIds":["e1"]}],"limitations":["Split on 2026-12-26 from lk-23b12f89-dc46-4603-8cee-d873e3af4329; this record states only the knots, splices and joins rule of Annex III 4.1.2.5(c); the working coefficient of the same point is lk-72f1bc73-57ad-4dca-a50b-771368c78c4a.","Point 4.1.2.5 governs lifting accessories and their components; ropes of lifting machinery that directly carry or support the load fall under point 4.1.2.4.","Regulation (EU) 2023/1230 applies generally from 20 January 2027 (art. 54, second paragraph; earlier dates listed in art. 54 concern other provisions). Under art. 52(1) Member States do not impede the making available of products placed on the market before that date in accordance with Directive 2006/42/EC. Manufacturer duties are not automatically site employer duties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-23b12f89-dc46-4603-8cee-d873e3af4329","evidenceIds":["e1"],"note":"Atomic successor: knots, splices and joins in textile-fibre ropes, slings or webbing (Annex III 4.1.2.5(c), last sentence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 4.1.2.5(c)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748

- inputSha256: `d16fb481e33715c8ae455065e5881f8fb10f548bd7712d9b946edfeb32cbf136`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-880abcc80da75f93798b6a94 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-687b9e156e44b1b8bedb8d59 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-003eca83c7e198d963db56df (context), flemish-traffic-regulation-government-decree-2024-07-19/p-dea17de37332e2a51b18339c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (cited), public-road-code-royal-decree-2024/p-73f066c1e4f190a0d71b46f1 (context), public-road-code-royal-decree-2024/p-4dc1c75a2f5f2ae36dd0d734 (cited), public-road-code-royal-decree-2024/p-61227a9f347460675afb0e99 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-a164929194ad5925de1c17d5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-cc9d0a9dc66e79cdca0c12f4 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-f7cce2f204ad4694d0ea1408 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748","kind":"threshold","title":"Flemish traffic regulation art. 12 (from 1 June 2027): by vehicle type the speed is limited to 90 km/h for vehicles and combinations with a maximum authorised mass above 3.5 tonnes, and, for vehicles with cushion, elastic or rigid tyres or without suspension by construction, to the limit in the royal decree of 15 March 1968 or otherwise 40 km/h, even where a sign allows more; 25 km/h applies to vehicles using an emergency or only the auxiliary coupling and to the vehicles listed in art. 40 § 2 of the royal decree of 3 June 2024 (including combinations used by works contractors between their base and the site or between sites) when they tow more than one vehicle; art. 47 exempts road-network supervision, inspection and maintenance vehicles where incompatible with their use, and art. 50 competent persons where their task justifies it","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"90 km/u, voor voertuigen en slepen met een maximale toegelaten massa van meer dan 3,5 ton en voor autobussen;"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"de grens, vermeld in het koninklijk besluit van 15 maart 1968, of, als die grens ontbreekt, tot 40 km/u voor de voertuigen met cushionbanden, met elastische of onbuigzame banden, en voor de voertuigen die naar bouw en oorsprong niet met een ophanging zijn uitgerust."},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"Als een verkeersbord een hogere snelheid toelaat, blijven de snelheidsbeperkingen, vermeld in het eerste lid, van toepassing."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"De snelheid is beperkt tot 25 km/u:"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"voor voertuigen die een noodkoppeling of alleen de hulpkoppeling gebruiken;"},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-0b92dc41e6055b2e204862a2","quote":"Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-687b9e156e44b1b8bedb8d59","quote":"voor de voertuigen, vermeld in artikel 40, § 2, van het koninklijk besluit van 3 juni 2024, als ze meer dan één voertuig trekken."},{"id":"e8","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"Een rijwiel, een motorvoertuig en een gespan mogen slechts één enkel voertuig trekken."},{"id":"e9","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"Paragraaf 1 geldt niet voor de hierna genoemde voertuigen:"},{"id":"e10","sourceId":"public-road-code-royal-decree-2024","passageId":"p-4dc1c75a2f5f2ae36dd0d734","quote":"slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;"},{"id":"e11","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-cc9d0a9dc66e79cdca0c12f4","quote":"De bepalingen, vermeld in artikel 8 tot en met 13, zijn niet van toepassing op de bevoegde personen als hun opdracht het rechtvaardigt."},{"id":"e12","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-65e16fc07833258e45481ac0","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken."},{"id":"e13","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e14","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."},{"id":"e15","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Drivers of heavy vehicles (above 3.5 tonnes maximum authorised mass), of vehicles without suspension or with cushion, elastic or rigid tyres, of vehicles using an emergency or auxiliary coupling, and of the combinations listed in art. 40 § 2 of the royal decree of 3 June 2024 towing more than one vehicle, such as works contractors' combinations.","evidenceIds":["e1","e2","e5","e7","e10"]},"action":{"text":"Keep to the vehicle-type speed limit, even where a sign allows a higher speed.","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"The 25 km/h limit of art. 12 § 2, 2° concerns the vehicles in art. 40 § 2 of the royal decree of 3 June 2024, which that provision exempts from the § 1 rule that a cycle, motor vehicle or combination may tow only one vehicle; it applies when they tow more than one vehicle.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Vehicles for supervision, inspection and maintenance of the road network are exempt where the limit is incompatible with the nature or use of the vehicle.","evidenceIds":["e6"]},{"text":"Art. 50: arts. 8-13 do not apply to competent persons where their task justifies it.","evidenceIds":["e11"]},{"text":"Art. 48: except for arts. 4 and 5, the decree does not apply to priority vehicles using the blue flashing lights and the special sound device.","evidenceIds":["e12"]}],"quantities":[{"text":"90 km/h above 3.5 t maximum authorised mass; the 1968 technical-decree limit or 40 km/h for vehicles without suspension or with cushion, elastic or rigid tyres; 25 km/h with an emergency or only the auxiliary coupling, and 25 km/h for the art. 40 § 2 combinations (royal decree of 3 June 2024) when towing more than one vehicle.","evidenceIds":["e1","e2","e4","e5","e7"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The archived HTML is Latin-1 encoded; quotations follow the decoded extraction. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Arts. 8-10 (general limits outside and inside built-up areas) and points 1°, 3° and 4° of art. 12 § 1 (coaches, mopeds) were read as context and are not claimed. Whether a given building machine is a 'vehicle without suspension' depends on the 1968 technical decree, not read.","Art. 40 of the federal royal decree of 3 June 2024 (archived as public-road-code-royal-decree-2024, recorded effective from 1 June 2027) lets a cycle, motor vehicle or combination tow only one vehicle (§ 1) and disapplies that limit for the vehicles in § 2, which include combinations of vehicles used by works contractors travelling between their base and the site or from one site to another (§ 2, 2°, e8-e10); the other § 2 cases (fairground, agricultural, tourist, publicity, folklore, police and armed-forces combinations) and the 25 m total-length limit of § 2 were read as context and are not claimed here.","Under art. 2, second paragraph, terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road; that decree is archived (public-road-code-royal-decree-2024, recorded effective from 1 June 2027) but its definitions were not checked for this record.","LR5 improvement 2026-12-26: added the art. 12 § 2, 2° limit of 25 km/h for the art. 40 § 2 combinations of the royal decree of 3 June 2024 when towing more than one vehicle (including works contractors' combinations between base and site), with that decree as context, and the art. 50 and art. 48 exemptions; source and definition notes updated.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e13","e14","e15"],"note":"Future rule, not yet in force: art. 62 of the Flemish Government decree of 19 July 2024 (Flemish traffic regulation) lets art. 12 start on 1 June 2027. Art. 1 of the decree of 26 June 2026 postponed it from 1 September 2026; the Justel header still shows that older date. Art. 40 § 2 of the royal decree of 3 June 2024, to which art. 12 § 2 refers, starts on the same day (art. 86 of that decree). A further postponement after 10 July 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f18b2aac-101e-4421-a04d-9225c4a36db4

- inputSha256: `f160d76d6c51079fde498df7d5c36527497dda6c8d250bda6029d07b15fa0414`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-408546f03c1f8cc302c87c54 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-bf9c4c7d1ef43d4e9de7ff64 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ec423a4ba8dc35193e783f2f (context), flemish-traffic-regulation-government-decree-2024-07-19/p-dea17de37332e2a51b18339c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-a164929194ad5925de1c17d5 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-cc9d0a9dc66e79cdca0c12f4 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f18b2aac-101e-4421-a04d-9225c4a36db4","kind":"obligation","title":"Flemish traffic regulation art. 30 (from 1 June 2027): a vehicle's load is arranged so that under normal conditions it cannot hinder the driver's view, endanger the driver, passengers or other road users, damage the public road, its appurtenances, structures in it or public or private property, drag or fall on the road, upset the vehicle's stability or hide the lights, reflectors and registration number; long pieces are fastened to each other and to the vehicle so that they do not swing beyond its greatest lateral outline; securing and covering means are in good condition, used correctly and enclose the load tightly; the driver prevents noise from the load; side or rear doors that exceptionally stay open are fixed within the outline; an extendable load support may be extended only when the vehicle is loaded","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"De lading van een voertuig is zodanig geschikt dat ze bij normale omstandigheden aan al de volgende voorwaarden voldoet:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan de zichtbaarheid van de bestuurder niet hinderen;"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan geen gevaar vormen voor de bestuurder, de vervoerde personen en de andere weggebruikers;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan niet op de openbare weg slepen of vallen;"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Als de lading uit lange stukken bestaat, worden die stukken onderling en ook aan het voertuig zo stevig vastgemaakt dat ze bij het schommelen niet buiten de grootste zijomtrek van het voertuig komen."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Al wat wordt gebruikt om de lading vast te maken of te beschutten, is in goede staat en wordt correct gebruikt.\nElk onderdeel dat de lading omsluit, zoals een ketting, een dekzeil of een net, omsluit de lading nauw."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan geen schade veroorzaken aan de openbare weg, zijn aanhorigheden, aan de erin liggende kunstwerken of aan de openbare of privé-eigendommen;"},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan de stabiliteit van het voertuig niet in het gedrang brengen;"},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"ze kan de lichten, de reflectoren en het inschrijvingsnummer niet onzichtbaar maken."},{"id":"e10","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"De bestuurder van het voertuig neemt de nodige maatregelen om te voorkomen dat de lading, en al wat gebruikt wordt om de lading vast te maken of te beschutten, door lawaai de bestuurder zou hinderen, het publiek ongemak zou aandoen of de dieren zou doen schrikken."},{"id":"e11","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Als zij- of achterdeuren bij uitzondering moeten openblijven, worden ze zodanig vastgezet dat ze niet uitsteken buiten de grootste zijomtrek van het voertuig."},{"id":"e12","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-bf9c4c7d1ef43d4e9de7ff64","quote":"Als het voertuig is uitgerust met een uitschuifbare inrichting om de lading te ondersteunen, mag die inrichting alleen uitgeschoven worden als het voertuig geladen is."},{"id":"e13","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-0b92dc41e6055b2e204862a2","quote":"Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."},{"id":"e14","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-65e16fc07833258e45481ac0","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken."},{"id":"e15","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-a164929194ad5925de1c17d5","quote":"De bepalingen, vermeld in artikel 30 tot en met 34 en artikel 43, zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."},{"id":"e16","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e17","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."}],"actor":{"text":"The load provision (§§ 1-3, 5-6) states the required state of the load and vehicle without naming an actor; § 4 names the driver. In practice it concerns whoever loads or drives vans, trucks and trailers carrying materials, tools or waste.","evidenceIds":["e1","e10"]},"action":{"text":"Arrange and secure the load so that it meets all six § 1 conditions; fasten long pieces to each other and to the vehicle; keep securing and covering means in good condition, use them correctly and enclose the load tightly; prevent noise from the load and its securing means; fix doors that must stay open within the outline; extend a load support only when loaded.","evidenceIds":["e1","e2","e3","e7","e4","e8","e9","e5","e6","e10","e11","e12"]},"exceptions":[{"text":"Art. 47: road-network supervision, inspection and maintenance vehicles are exempt from arts. 30-34 where incompatible with the nature or temporary or permanent use of the vehicle.","evidenceIds":["e13"]},{"text":"Art. 49: federal and local police and armed-forces vehicles are exempt from arts. 30-34 where incompatible with the nature or temporary or permanent use of the vehicle.","evidenceIds":["e15"]},{"text":"Art. 48: except for arts. 4 and 5, the decree does not apply to priority vehicles using the blue flashing lights and the special sound device.","evidenceIds":["e14"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The archived HTML is Latin-1 encoded; quotations follow the decoded extraction. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","The consequence of a breach (art. 40: unload, unhitch or put away at the nearest place, otherwise detention) is a separate rule in lk-06606e95-c01c-449c-804b-c7978491d6fa.","A vehicle checklist in Flie could remind drivers of load securing; it cannot verify the load.","Under art. 2, second paragraph, terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road; that decree is archived (public-road-code-royal-decree-2024, recorded effective from 1 June 2027) but its definitions were not checked for this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3e599a14-74a4-4a18-8af9-e2880215f5a4","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Successor holding the art. 30 load-arrangement duty of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e16","e17"],"note":"Future rule, not yet in force: art. 62 of the Flemish Government decree of 19 July 2024 (Flemish traffic regulation) lets art. 30 start on 1 June 2027. Art. 1 of the decree of 26 June 2026 postponed it from 1 September 2026; the Justel header still shows that older date. A further postponement after 10 July 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a

- inputSha256: `e8e1b5f9b3f6bcc90a4e41af578c8665f84ba4d3f261e66b8988335c1e0a58a4`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20/p-bfaeccb55f4277291b4fa4c8 (context), arei-amendment-royal-decree-2026-07-20/p-b0944917b2c6e77705a46f36 (cited), arei-amendment-royal-decree-2026-07-20/p-b7b96ab846f77480066c904d (context), arei-amendment-royal-decree-2026-07-20-gazette/p-d98e891945eb14fc361af3fe (cited), arei-amendment-royal-decree-2026-07-20-gazette/p-226a1e217a2fe787e9ba62ff (context), arei-amendment-royal-decree-2026-07-20-gazette/p-81c620739cdf0c2d839fe3e1 (context), arei-amendment-royal-decree-2026-07-20-gazette/p-167b966a860b20681e9a22bf (cited), arei-amendment-royal-decree-2026-07-20-gazette/p-28a2d0a14cf2585a762150c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a","kind":"deadline","title":"Royal decree of 20 July 2026 amending AREI Book 3 chapter 7.1 (NUMAC 2026005788): enters into force on 1 October 2026, the first day of the second month after its publication in the Belgian Official Gazette of 10 August 2026 (art. 36)","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Publicatie: 10 augustus 2026"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Inwerkingtreding : 10 augustus 2026"},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20-gazette","passageId":"p-d98e891945eb14fc361af3fe","quote":"BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE 42221"},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20-gazette","passageId":"p-167b966a860b20681e9a22bf","quote":"Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede"}],"actor":{"text":"Royal decree of 20 July 2026 amending parts of chapter 7.1 of AREI Book 3 (installations for the transmission and distribution of electrical energy), NUMAC 2026005788.","evidenceIds":["e1","e2"]},"action":{"text":"Enters into force on the first day of the second month after the month in which it is published in the Belgian Official Gazette (art. 36).","evidenceIds":["e1","e5"]},"timing":[{"text":"Published in the Belgian Official Gazette of 10 August 2026, so in force from 1 October 2026.","evidenceIds":["e1","e2","e4","e5"]},{"text":"The Justel header field 'Inwerkingtreding : 10 augustus 2026' repeats the publication date; it is database metadata and does not displace art. 36.","evidenceIds":["e3","e1"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring.","The publication date rests on the archived Justel record and on an archived excerpt of the Gazette issue (PDF pages 13 to 26 of a copy hosted by a third party, registry status SECONDARY_SOURCE), whose page header reads 10.08.2026 and whose art. 36 matches the Justel text in Dutch and French. No other commencement or transitional provision was found in the archived Justel text of arts. 1 to 37. Corrigenda and later amendments are not archived and were not verified.","No executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-26: restated as the commencement rule of art. 36 with the Gazette publication of 10 August 2026 (1 October 2026); the Justel 'Inwerkingtreding' field is recorded as metadata only. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e1","e2","e4"],"note":"Art. 36 of the royal decree of 20 July 2026: in force on the first day of the second month after the month of publication. Published on 10 August 2026, so 1 October 2026; the day is calculated from these passages. The Justel header gives 10 August 2026 as the start, which does not match art. 36."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-eb6494963134e48457d868aa (cited by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
Indien er ondanks de aanwezigheid van dergelijke voorzieningen een risico op ontsporing of op een defect aan een geleiding of loopspoor blijft bestaan, moeten er voorzieningen zijn die verhinderen dat uitrustingen, componenten of lasten vallen of dat de machine kantelt.
4.1.2.3. Mechanische sterkte
Machines en verwante producten, waaronder hijs- of hefgereedschappen en de componenten ervan, moeten bestand zijn tegen de belastingen waaraan zij tijdens hun levensduur in en eventueel buiten bedrijf en in alle mogelijke desbetreffende configuraties worden onderworpen onder de aangegeven installatie- en bedrijfsomstandigheden, waarbij in voorkomend geval rekening wordt gehouden met de effecten van klimatologische omstandigheden en door personen uitgeoefende krachten. Aan deze eis moet ook gedurende het vervoer, het monteren en het demonteren worden voldaan.
Machines en verwante producten, waaronder hijs- of hefgereedschappen, moeten zodanig zijn ontworpen en gebouwd dat er, rekening houdend met het beoogde gebruik en redelijkerwijs voorzienbaar verkeerd gebruik, geen defecten ten gevolge van moeheid of slijtage optreden.
De keuze van de gebruikte materialen moet zijn afgestemd op de verwachte gebruiksomstandigheden, met name waar het gaat om corrosie, slijtage, schokken, extreme temperaturen, moeheid, broosheid, straling en veroudering.
Machines en verwante producten, waaronder hijs- of hefgereedschappen, moeten zodanig zijn ontworpen en gebouwd dat zij de overbelasting waaraan zij bij statische test worden blootgesteld, zonder blijvende vervorming of kennelijk defect kunnen doorstaan. Bij de berekeningen van de sterkte moet worden gebruikgemaakt van de waarden van de statische-testcoëfficiënt, die zodanig wordt gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Die coëfficiënt heeft in de regel de volgende waarden:
a)
met fysieke kracht bediende machines of verwante producten, waaronder hijs- of hefgereedschappen: 1,5;
b)
andere machines of verwante producten: 1,25.
De machines of de verwante producten moet zodanig zijn ontworpen en gebouwd dat zij zonder defect de dynamische test, die wordt verricht met de maximale werklast vermenigvuldigd met de dynamische-testcoëfficiënt, kunnen doorstaan. Deze dynamische-testcoëfficiënt wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 1,1. Deze tests worden in de regel uitgevoerd met de aangegeven nominale snelheden. Wanneer de bedieningskring van de machine of het verwante product meerdere gelijktijdige bewegingen toelaat, moeten de tests worden uitgevoerd onder de ongunstigste omstandigheden, hetgeen over het algemeen het geval is wanneer de bewegingen worden gecombineerd.
4.1.2.4. Schijven, trommels, rollen, kabels en kettingen
De diameter van de schijven, trommels en rollen moet zijn afgestemd op de afmetingen van de kabels of kettingen waarmee zij kunnen worden uitgerust.
De trommels en schijven moeten zodanig zijn ontworpen, gebouwd en aangebracht dat de kabels of kettingen waarmee zij zijn uitgerust, kunnen oprollen zonder dat zij er zijdelings aflopen.
De kabels die rechtstreeks lasten dragen of ondersteunen mogen alleen aan de uiteinden een splits hebben. Splitsen zijn echter wel toegelaten in installaties die door hun ontwerp bestemd zijn om regelmatig aan andere gebruiksdoeleinden te worden aangepast.
De gebruikscoëfficiënt van het geheel van kabel en uiteinden wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 5.
De gebruikscoëfficiënt van hijskettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 4.
Om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant voor elk rechtstreeks voor het hijsen van de last gebruikt type ketting en kabel en voor elk type kabeluiteinde de passende tests verrichten of laten verrichten.
4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan
Bij de bepaling van de afmetingen van de hijs- of hefgereedschappen en de componenten ervan moet rekening zijn gehouden met moeheids- en verouderingsverschijnselen over een met de beoogde levensduur overeenkomend aantal bedrijfscycli onder de voor de aangegeven toepassing gespecificeerde bedrijfsomstandigheden.
```

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (cited by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
Bovendien geldt het volgende:
a)
de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5. De kabels mogen alleen aan de uiteinden een splits of lus hebben;
b)
wanneer kettingen van gelaste schalmen worden gebruikt, moeten deze van het type met korte schalmen zijn. De gebruikscoëfficiënt van de kettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
c)
de gebruikscoëfficiënt van kabels, stroppen of banden van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor het beoogde gebruik. Indien zulks niet het geval is, heeft de coëfficiënt in het algemeen een hogere waarde om een gelijkwaardig veiligheidsniveau te bieden. Kabels, stroppen of banden van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;
d)
de gebruikscoëfficiënt van alle metalen componenten van een strop, of de in combinatie met een strop gebruikte metalen delen, wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
e)
de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van het zwakste deel, het aantal delen en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;
f)
om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant voor elk van de in de punten a) tot en met d) genoemde typen onderdelen de passende tests verrichten of laten verrichten.
4.1.2.6. Beheersing van de bewegingen
De inrichtingen voor het beheersen van de bewegingen moeten zodanig werken dat de machine of het verwante product waarop zij zijn aangebracht, veilig blijft.
a)
Machines of verwante producten moeten zodanig zijn ontworpen, gebouwd of uitgerust met inrichtingen dat de amplitude van de bewegingen van de componenten ervan binnen de daarvoor vastgestelde grenzen blijft. Een waarschuwingssignaal moet in voorkomend geval van tevoren aankondigen dat die inrichtingen in werking treden.
b)
Wanneer verscheidene vaste of op rails voortbewogen machines of verwante producten tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines of verwante producten zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden.
c)
```

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (context by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
Machines en verwante producten moeten zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken, zelfs niet wanneer de krachtbron geheel of gedeeltelijk uitvalt of wanneer de bediener ophoudt de machine te bedienen.
d)
Het mag onder normale bedrijfsomstandigheden niet mogelijk zijn de last uitsluitend met gebruikmaking van de frictierem te laten zakken, behalve bij machines of verwante producten waarvan de functie een dergelijke toepassing vereist.
e)
De grijporganen moeten zo zijn ontworpen en geconstrueerd dat een ongewild vallen van de last wordt vermeden.
4.1.2.7. Bewegingen van lasten tijdens behandeling daarvan
De bedieningspost van de machines moet zich op een plaats bevinden waar het zicht op de baan van de bewegende delen optimaal is om mogelijke botsingen met personen, materieel of andere machines die tegelijkertijd kunnen bewegen en die een mogelijke bron van gevaar zijn, te voorkomen.
Machines met geleide last moeten zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat personen verwond kunnen worden door bewegingen van de last, de drager of eventuele tegengewichten.
4.1.2.8. Machines die vaste stopplaatsen bedienen
4.1.2.8.1. Bewegingen van de drager
De bewegingen van de drager van machines die vaste stopplaatsen bedienen, moeten gebeuren langs starre geleiders voor de bewegingen naar en op de stopplaatsen. Schaarsystemen worden eveneens als starre geleiding beschouwd.
4.1.2.8.2. Toegang tot de drager
Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen.
De machine moet zodanig ontworpen en gebouwd zijn dat het niveauverschil tussen de drager en de stopplaats geen risico voor struikelen oplevert.
4.1.2.8.3. Risico’s in verband met contact met de bewegende drager
De doorlopen ruimte moet tijdens de normale werking ontoegankelijk worden gemaakt indien dat nodig is om te voldoen aan het vereiste van punt 4.1.2.7, tweede alinea.
Indien het risico bestaat dat personen die zich tijdens inspectie of onderhoud onder of boven de drager bevinden, bekneld kunnen raken tussen de drager en vaste gedeelten, moet voor voldoende vrije ruimte worden gezorgd door middel van veiligheidsruimten of door mechanische inrichtingen die de beweging van de drager blokkeren.
4.1.2.8.4. Risico in verband met een last die van de drager valt
Indien er een risico kan ontstaan doordat de last van de drager valt, moet de machine zodanig zijn ontworpen en gebouwd dat dit risico wordt voorkomen.
4.1.2.8.5. Stopplaatsen
```

### eu-machinery-regulation-2023-1230 p-bca7cd1444230586cce761ad (cited by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
a)
“hijs- of hefverrichting”: verplaatsing van ladingseenheden bestaande uit goederen en/of personen waarbij op een bepaald moment een verandering van niveau vereist is;
b)
“geleide last”: last waarvan de volledige verplaatsing gebeurt langs starre of soepele geleiders waarvan de plaats in de ruimte door vaste punten wordt bepaald;
c)
“gebruikscoëfficiënt”: rekenkundige verhouding tussen de door de fabrikant gegarandeerde last die door een component kan worden gehouden, en de maximale werklast die op de component is aangegeven;
d)
“testcoëfficiënt”: rekenkundige verhouding tussen de last die voor de statische of dynamische test van de machine of het verwante product of het hijs- of hefgereedschap wordt gebruikt, en de maximale werklast die respectievelijk op de machine of het verwante product of het hijs- of hefgereedschap is aangegeven;
e)
“statische test”: test waarbij de machine of het verwante product of het hijs- of hefgereedschap eerst wordt geïnspecteerd, waarbij daarop vervolgens een kracht wordt uitgeoefend overeenkomende met de maximale werklast vermenigvuldigd met de passende statische testcoëfficiënt, en waarbij de machine of het gereedschap nadat de uitoefening van de kracht is stopgezet, opnieuw wordt geïnspecteerd om te verifiëren of er geen schade is opgetreden;
f)
“dynamische test”: test waarbij de machine of het verwante product in alle mogelijke configuraties in werking wordt gesteld met de maximale werklast vermenigvuldigd met de juiste dynamische-testcoëfficiënt, waarbij rekening wordt gehouden met het dynamische gedrag van de hijs- of hefmachine teneinde de goede werking ervan te verifiëren;
g)
“drager”: gedeelte van de machine of het verwante product dat de personen en/of goederen draagt.
4.1.2.
Beveiliging tegen mechanische risico’s
4.1.2.1. Risico’s door onvoldoende stabiliteit
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de overeenkomstig punt 1.3.1 vereiste stabiliteit in en buiten bedrijf gehandhaafd blijft, met inbegrip van alle stadia van het vervoer, het monteren en het ontmantelen, bij voorzienbare defecten van componenten en ook tijdens de tests die overeenkomstig de gebruiksaanwijzing worden verricht. De fabrikant gebruikt hiertoe de passende verificatiemethoden.
4.1.2.2. Machines en verwante producten die zich over geleide rails en loopsporen bewegen
De machine of het verwante product moet uitgerust zijn met voorzieningen die inwerken op de geleiding of loopsporen om ontsporing te voorkomen.
```

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a)

```text
indien nodig, een testverslag met details betreffende de statische en dynamische tests die door of voor de fabrikant zijn verricht;
e)
voor hijs- of hefmachines of verwante producten die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan.
5. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN DIE BESTEMD ZIJN VOOR GEBRUIK BIJ ONDERGRONDSE WERKZAAMHEDEN
Machines en verwante producten bestemd om bij ondergrondse werkzaamheden te worden gebruikt, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
5.1. Risico door onvoldoende stabiliteit
Wandelondersteuningen moeten zodanig zijn ontworpen en gebouwd dat bij verplaatsing ervan een goede oriëntatie mogelijk is en dat zij niet kantelen voor en tijdens het onder druk brengen en na het wegnemen van de druk. Zij moeten zijn voorzien van verankeringen voor de kopplaten van de afzonderlijke hydraulische steunbalken.
5.2. Doortocht
Wandelondersteuningen moeten personen een ongehinderde doortocht bieden.
5.3. Bedieningsorganen
De bedieningsorganen voor het versnellen en afremmen van op rails rijdende machines moeten met de hand worden bediend. Vrijgavevoorzieningen mogen echter met voetbediening zijn uitgevoerd.
De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling.
5.4. Stoppen
Machines op rails met eigen aandrijving die bestemd zijn voor ondergrondse werkzaamheden, moeten zijn uitgerust met een vrijgavevoorziening die ingrijpt op het circuit dat de beweging van de machine bepaalt, zodat de verplaatsing wordt stopgezet wanneer de bediener de verplaatsing niet langer beheerst.
5.5. Brand
Het vereiste van punt 3.5.2, punt b), is verplicht voor machines en verwante producten die sterk ontvlambare delen bevatten.
Het remsysteem van machines en verwante producten die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, moet zodanig zijn ontworpen en geconstrueerd dat het geen vonken of brand kan veroorzaken.
Machines en verwante producten met een verbrandingsmotor die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, mogen uitsluitend zijn uitgerust met een motor waarbij een brandstof met lage dampspanning wordt gebruikt en waarbij elektrische vonken uitgesloten zijn.
5.6. Uitstoot van gassen
De uitstoot van uitlaatgassen van verbrandingsmotoren mag niet naar boven worden afgevoerd.
```

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (cited by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a)

```text
6. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN WAARAAN SPECIFIEKE RISICO’S IN VERBAND MET HET HEFFEN VAN PERSONEN ZIJN VERBONDEN
Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
6.1. Algemeen
6.1.1. Mechanische sterkte
De drager en eventuele luiken moeten zodanig ontworpen en gebouwd zijn dat zij qua ruimte en sterkte berekend zijn op het maximale aantal personen dat is toegelaten op de drager en de maximale werklast.
De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld. Machines en verwante producten die bestemd zijn voor het heffen van personen of personen en goederen, moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt.
Wanneer de drager aan kabels of kettingen is opgehangen, zijn in de regel ten minste twee onafhankelijke kabels of kettingen vereist, elk met een eigen verankering.
6.1.2. Controle van de belasting voor machines of verwante producten die worden aangedreven door een andere krachtbron dan menskracht
De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat.
6.2. Bedieningsorganen
Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen te laten uitvoeren.
Tijdens bedrijf moeten deze bedieningsorganen voorrang hebben op alle andere bedieningsorganen voor dezelfde bewegingen, behalve op de noodstopinrichtingen.
De bedieningsorganen voor de in de eerste alinea bedoelde bewegingen moeten van het “hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager volledig omsloten is. Indien er geen risico bestaat dat personen of voorwerpen op de drager botsen of vallen en er geen andere risico’s verbonden zijn het laten stijgen en dalen van de drager, mogen bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, worden gebruikt in plaats van bedieningsorganen van het “hold-to-run”-type.
6.3. Risico’s voor personen in of op de drager
6.3.1. Risico’s in verband met bewegingen van de drager
Machines en verwante producten voor het heffen of hijsen van personen moeten zodanig zijn ontworpen, gebouwd of uitgerust dat versnelling of vertraging van de drager geen risico voor personen oplevert.
6.3.2. Risico van het uit of van de drager vallen
De drager mag niet zodanig hellen dat er risico voor vallen van de vervoerde personen ontstaat, ook niet tijdens de bewegingen van de machine of het verwante product en drager.
Indien de drager is ontworpen om als werkplek te worden gebruikt, moet de stabiliteit ervan worden gewaarborgd en moeten gevaarlijke bewegingen worden voorkomen.
Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager mag bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen.
```

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a)

```text
Luiken in het grondvlak of het plafond of zijdeuren moeten zodanig zijn ontworpen en gebouwd dat zij niet onopzettelijk kunnen worden geopend, en dat de openingsrichting ervan het risico van vallen bij onverwacht opengaan ondervangt.
6.3.3. Risico in verband met voorwerpen die op de drager vallen
Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak.
6.4. Machines en verwante producten die vaste stopplaatsen bedienen
6.4.1. Risico’s voor personen die zich in of op de drager bevinden
De drager moet zodanig zijn ontworpen en gebouwd dat risico’s in verband met contacten tussen personen en/of voorwerpen in of op de drager, en vaste of bewegende elementen worden voorkomen. Indien nodig moet de drager zelf daartoe volledig worden omsloten en worden uitgerust met deuren die voorzien zijn van een vergrendelingsmechanisme dat gevaarlijke bewegingen van de drager verhindert zolang de deuren niet gesloten zijn. De deuren moeten gesloten blijven wanneer de drager stopt tussen stopplaatsen en als er gevaar bestaat voor uit of van de drager vallen.
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd, en indien nodig uitgerust zijn met inrichtingen, dat onbeheerste bewegingen van de drager naar boven of naar beneden worden voorkomen. De inrichtingen moeten in staat zijn om een drager met de maximale werklast bij de voorzienbare maximumsnelheid te stoppen.
De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager.
6.4.2. Besturingssysteem bij de stopplaatsen
De bedieningsorganen bij stopplaatsen, met uitzondering van de noodinrichtingen, mogen geen bewegingen van de drager teweegbrengen wanneer:
a)
de bedieningsorganen in of op de drager worden bediend;
b)
de drager niet bij een stopplaats is.
6.4.3. Toegang tot de drager
De afschermingen bij de stopplaatsen en op de drager moeten zodanig zijn ontworpen en gebouwd dat een veilige overgang naar en van de drager wordt gewaarborgd, rekening houdend met het voorzienbare scala van goederen en personen die moeten worden gehesen of geheven.
6.5. Merktekens
Op de drager moet de noodzakelijke informatie met het oog de veiligheid zijn aangebracht, met inbegrip van:
a)
het maximumaantal personen dat in of op de drager is toegestaan;
```

### eu-machinery-regulation-2023-1230 p-f37b26ad2cd5044b3162bb03 (context by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a)

```text
a)
de totale waarde van de trillingen waaraan het hand-armstelsel wordt blootgesteld als gevolg van continue trillingen;
b)
de gemiddelde waarde van de piekamplitude van de versnelling ten gevolge van herhaalde schoktrillingen waaraan het hand-armstelsel wordt blootgesteld;
c)
de maximale kwadratische gemiddelde waarde van de frequentie van de gewogen versnelling waaraan het gehele lichaam wordt blootgesteld, wanneer deze meer dan 0,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 0,5 m/s2 bedraagt, moet dit worden vermeld;
d)
de onzekerheid van de metingen.
Deze waarden moeten voor de betrokken machine of het betrokken verwante product daadwerkelijk worden gemeten, dan wel vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat representatief is voor de te vervaardigen machine of het te vervaardigen verwante product.
Wanneer de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet kunnen worden toegepast, moeten de trillingen worden gemeten met de voor de betreffende machine of het betreffende verwante product meest geschikte meetnorm.
De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte meetnorm moeten worden beschreven.
3.6.3.2. Multifunctioneel gebruik
De gebruiksaanwijzing van een machine die of verwant product dat afhankelijk van de gebruikte uitrusting voor verschillende gebruiksdoeleinden geschikt is, en de gebruiksaanwijzing van verwisselbare uitrustingsstukken moeten de noodzakelijke gegevens bevatten om de eigenlijke machine of het eigenlijke verwante product en de verwisselbare uitrustingsstukken die erop kunnen worden gemonteerd, zonder gevaar te kunnen monteren en gebruiken.
3.6.3.3. Autonome mobiele machines of verwante producten
In de gebruiksaanwijzing van autonome mobiele machines of verwante producten moeten de kenmerken van de voorziene bewegings- en werkgebieden en gevarenzones worden vermeld.
4. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE AAN HIJS- OF HEFVERRICHTINGEN VERBONDEN RISICO’S TE VERHELPEN
Machines of verwante producten waaraan risico’s in verband met hijs- of hefverrichtingen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
4.1. Algemeen
4.1.1.
Voor de toepassing van punt 4.1. wordt verstaan onder:
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-8c6312ab-355e-40c3-839f-f29e2bed2636, lk-d0161a57-267f-44af-8c45-9866ed38eb66, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
Artikel 53
Evaluatie en herziening
1.
Uiterlijk op ►C1 20 juli 2028 ◄ en daarna om de vier jaar, dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en herziening van deze verordening. De verslagen worden openbaar gemaakt.
2.
Met inachtneming van de technische vooruitgang en de in de lidstaten opgedane ervaring als bedoeld in artikel 6, neemt de Commissie in haar verslag een evaluatie op van de volgende aspecten van deze verordening:
a)
de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
de conformiteitsbeoordelingsprocedure voor in bijlage I opgenomen machines en verwante producten.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
3.
Uiterlijk op ►C1 20 juli 2026 ◄ en daarna om de vijf jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in dat specifiek de beoordeling van artikel 6, leden 4 en 5, van deze verordening betreft. De verslagen worden openbaar gemaakt.
De Commissie neemt in haar verslagen de volgende elementen op:
a)
een samenvatting van de gegevens en informatie die de lidstaten overeenkomstig artikel 6, lid 5, tijdens de verslagperiode hebben verstrekt;
b)
een beoordeling van de lijst van categorieën van machines en verwante producten in bijlage I, in het licht van de criteria van artikel 6, lid 4.
In de verslagen gaat de Commissie na of de door de lidstaten verstrekte gegevens en informatie beschikbaar en adequaat zijn, onder andere wat betreft de toereikendheid en geschiktheid ervan voor het maken van vergelijkingen, en stelt zij de eventuele tekortkomingen vast die een doeltreffende werking en handhaving van artikel 6 in de weg staan.
```

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-8c6312ab-355e-40c3-839f-f29e2bed2636, lk-d0161a57-267f-44af-8c45-9866ed38eb66, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
Artikel 54
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .
De volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:
a)
de artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;
b)
```

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (cited by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-8c6312ab-355e-40c3-839f-f29e2bed2636, lk-d0161a57-267f-44af-8c45-9866ed38eb66, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-8dbdb43dfa2c698735a02715 (cited by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-8c6312ab-355e-40c3-839f-f29e2bed2636, lk-d0161a57-267f-44af-8c45-9866ed38eb66, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;
d)
```

### eu-machinery-regulation-2023-1230 p-fb3129196997b68653a6d98c (cited by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-8c6312ab-355e-40c3-839f-f29e2bed2636, lk-d0161a57-267f-44af-8c45-9866ed38eb66, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ .
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CATEGORIEËN VAN MACHINES EN VERWANTE PRODUCTEN WAARVOOR EEN VAN DE IN ARTIKEL 25, LEDEN 2 EN 3, BEDOELDE PROCEDURES MOET WORDEN GEVOLGD
DEEL A
Categorieën machines en verwante producten waarvoor een procedure als bedoeld in artikel 25, lid 2, moet worden gevolgd
1.
Verwijderbare mechanische overbrengingssystemen, inclusief hun afschermingen.
2.
Afschermingen voor verwijderbare mechanische overbrengingssystemen.
3.
Hefbruggen voor voertuigen.
4.
Draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen.
5.
Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
6.
Machines met geïntegreerde, niet onafhankelijk in de handel gebrachte systemen met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen, enkel met betrekking tot die systemen.
DEEL B
Categorieën van machines of verwante producten waarvoor een van de in artikel 25, lid 3, bedoelde procedures moet worden gevolgd
```

### eu-machinery-regulation-2023-1230 p-676ea451ad11fabc340aa6e3 (context by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-8c6312ab-355e-40c3-839f-f29e2bed2636, lk-d0161a57-267f-44af-8c45-9866ed38eb66, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
1.
De volgende types cirkelzagen (eenbladig of meerbladig) voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
1.4.
zaagmachines waarvan het zaagblad (de zaagbladen) tijdens het zagen beweegbaar is (zijn), uitgerust met een mechanisch beweegbaar blad, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd.
2.
Vlakschaafmachines met handmatige toevoer voor houtbewerking.
3.
Eenzijdige schaafmachines met geïntegreerde voeding, met handmatige toevoer en/of afvoer voor houtbewerking.
4.
De volgende types lintzagen, met handmatige toevoer en/of afvoer voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materialen met gelijkaardige fysieke eigenschappen:
4.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast(e) of heen en weer gaand(e) tafelblad of werkstukdrager;
4.2.
zaagmachines waarvan het zaagblad op een heen en weer gaande slede is gemonteerd.
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-8c6312ab-355e-40c3-839f-f29e2bed2636, lk-d0161a57-267f-44af-8c45-9866ed38eb66, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
02023R1230 — NL — 27.07.2026 — 002.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
(PB L 165 van 29.6.2023, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2024/2748 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
L 2748
1
8.11.2024
►M2
VERORDENING (EU) 2026/1744 VAN HET EUROPEES PARLEMENT EN DE RAAD van 8 juli 2026
```

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-8c6312ab-355e-40c3-839f-f29e2bed2636, lk-d0161a57-267f-44af-8c45-9866ed38eb66, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
L 1744
1
24.7.2026
Gerectificeerd bij:
►C1
Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)
►C2
Rectificatie, PB L 90277, 25.3.2025, blz. 1 (2023/1230)
▼B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-8c6312ab-355e-40c3-839f-f29e2bed2636, lk-d0161a57-267f-44af-8c45-9866ed38eb66, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-7f8a8135-131a-4739-b846-f0480c9e29b8)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-7f8a8135-131a-4739-b846-f0480c9e29b8)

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

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-7f8a8135-131a-4739-b846-f0480c9e29b8)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-7f8a8135-131a-4739-b846-f0480c9e29b8, lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01, lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07, lk-aebc5490-a48b-4a34-ab57-b665cdd6592d, lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00, lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01, lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-7f8a8135-131a-4739-b846-f0480c9e29b8, lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01, lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07, lk-aebc5490-a48b-4a34-ab57-b665cdd6592d, lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00, lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01, lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04)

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

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-7f8a8135-131a-4739-b846-f0480c9e29b8, lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01, lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07, lk-aebc5490-a48b-4a34-ab57-b665cdd6592d, lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00, lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01, lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04; excerpt; retrieve the complete passage with source.passages)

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

### arei-amendment-royal-decree-2026-08-13 p-5a910d2167b313c5fa98e82c (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Art. 2. In bijlage 1, boek 1, deel 6, hoofdstuk 6.4., afdeling 6.4.6., onderafdeling 6.4.6.4., van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 10 juli 2022, wordt punt b.6. vervangen als volgt:
"b.6. Besluiten
Indien de installatie conform is, bevestigt het verslag van de gelijkvormigheidscontrole dat de agent-bezoeker het (de) eendraadsschema('s) en het (de) situatieplan(en) voor gezien heeft getekend. Bovendien vermeldt hij de datum waarop het in hoofdstuk 6.5. van het Boek 1 voorziene controlebezoek uiterlijk moet plaatshebben.".
```

### arei-amendment-royal-decree-2026-08-13 p-3501155fd83e314914ec267d (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Art. 3. In bijlage 1, boek 1, deel 6, hoofdstuk 6.5., afdeling 6.5.7., onderafdeling 6.5.7.2., b.6., van hetzelfde besluit, gewijzigd bij de koninklijke besluiten van 10 juli 2022 en 6 oktober 2025, wordt de tweede alinea vervangen als volgt:
"Indien de installatie conform is, vermeldt het verslag van het controlebezoek bovendien dat het (de) eendraadsschema('s) en het (de) situatieplan(en) opnieuw geviseerd werden door het erkend organisme.".
```

### arei-amendment-royal-decree-2026-08-13 p-956619f0d723404d1dfd1ed6 (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Art. 4. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-08-13 p-8dee6a3e4ce57861467d5333 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Art. 5. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-08-13 p-6ab3e8689f5f84e8589f956d (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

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
Dossiernummer : 2026081302
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-08-13 p-ec8cfdaad3e8b248e36aab7f (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Titel
2026006432
13 AUGUSTUS 2026. - Koninklijk besluit tot wijziging van sommige bepalingen van de delen 4 en 6 van Boek 1 ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 15 september 2026
Nummer: 2026006432
bladzijde: 50021
Dossiernummer: 2026-08-13/02
Inwerkingtreding : 1 november 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-08-13 p-7447f0caf412680f47e28602 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Inhoudstafel
```

### electrical-installations-book-1-v07-2026 p-d3b099b675dac0b0abb0c1ba (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
uitvoering van de visuele controles.
Afdeling 6.5.5. Controles door beproeving
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
uitvoering van de controles door beproeving.
Afdeling 6.5.6. Controles door meting
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
uitvoering van de controles door meting.
De controlebezoeken omvatten ten minste de metingen gedefinieerd in afdeling 6.4.5 Voor de installaties in
ontploffingsgevaarlijke zones is het toegelaten de meting van de isolatieweerstand om de 5 jaar uit te voeren.
Afdeling 6.5.7. Verslagen
Onderafdeling 6.5.7.1. Algemeenheden
Na het controlebezoek moet een verslag opgesteld worden overeenkomstig hetzij onderafdeling 6.5.7.2. voor
huishoudelijke installaties hetzij onderafdeling 6.5.7.3. voor niet-huishoudelijke installaties. Dit verslag van
het controlebezoek wordt bewaard in het dossier van de elektrische installatie.
Een kopie van dit verslag wordt gedurende ten minste vijf jaar bewaard hetzij door het erkend organisme,
hetzij door de bevoegde overheid die het genoemde controlebezoek heeft uitgevoerd.
Het verslag van het controlebezoek moet aan de eigenaar, beheerder of uitbater hetzij schriftelijk hetzij onder
```

### electrical-installations-book-1-v07-2026 p-48e6942bf0559854d641bdca (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
elektronische vorm worden overgemaakt.
Het verslag van het controlebezoek wordt door de eigenaar, beheerder, uitbater of het erkend organisme ge-
toond bij ieder verzoek van de met het toezicht belaste ambtenaar. Op verzoek van de met het toezicht belas-
te ambtenaar zijn de eigenaar, beheerder, uitbater of het erkend organisme ertoe gehouden om een kopie van
dit document aan het bestuur te verstrekken.
Onderafdeling 6.5.7.2. Inhoud van het verslag van het controlebezoek voor huishoudelijke installaties
a. Inlichtingen in het verslag van het controlebezoek
Het verslag van het controlebezoek dat volgt op het controlebezoek van elke huishoudelijke elektrische instal-
latie op laagspanning en op zeer lage spanning en bedoeld in onderafdeling 6.5.7.1., bevat ten minste de
identificatie-inlichtingen, een algemene beschrijving van de aansluiting(en), het aantal borden en eindstroom-
banen, het resultaat van het controlebezoek van de overeenstemming met dit Boek en de eventuele inbreuken
op bedoeld Boek. Het herinnert bovendien aan enkele voorschriften van dit Boek.
b. Beschrijving van de inhoud
b.1. Identificatie-inlichtingen
De identificatie-inlichtingen zijn de volgende op het verslag en de eventuele bijlagen:
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 209
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
a) de nodige elementen ter identificatie van het erkend organisme bedoeld in hoofdstuk 6.3.;
b) de identiteit van de agent-bezoeker van het erkend organisme;
c) naam, voornaam, adres van de eigenaar, beheerder of uitbater en EAN-code (indien beschikbaar) van
```

### electrical-installations-book-1-v07-2026 p-01b67a090109017078e29b25 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
de installatie waar voor het controlebezoek werd aangevraagd;
d) het adres van de installatie die wordt bezocht, alsook het type van de lokalen die door haar worden
bediend.
b.2. Algemene beschrijving van de aansluiting(en)
De algemene beschrijving van de aansluiting(en) vermeldt per aansluiting:
a) de nominale spanning van de installatie en de aard van de stroom;
b) de nominale waarde van de bescherming van de aansluiting.
b.3. Aantal borden en eindstroombanen
a) het aantal verdeel- en schakelborden;
b) het aantal eindstroombanen.
b.4. Controle
Het verslag van het controlebezoek vermeldt:
a) de waarde van de spreidingsweerstand van de aardverbinding;
b) de waarde van het algemeen isolatieniveau.
Het vermeldt dat de hiernavolgende controles werden verricht:
a) de controle van de uitvoering van de elektrische installatie overeenkomstig de eendraadsschema’s en
de situatieplannen;
b) de controle van de staat (vasthechtingen, beschadiging,...) van het vast geïnstalleerd elektrische
materieel in het bijzonder wat betreft de schakelaars, de contactdozen, de aansluitingen in de
verdeel- en schakelborden,...;
```

### electrical-installations-book-1-v07-2026 p-cc04fab6cd945fc168064f77 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
 de administratieve controles;
 de visuele controles;
 de controles door beproeving;
 de controles door meting.
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 208
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
Afdeling 6.5.2. Periodiciteit van de controlebezoeken
Na de gelijkvormigheidscontrole dient elke elektrische installatie het voorwerp uit te maken van controlebe-
zoeken die ten minste de volgende periodiciteit respecteren:
 om de 25 jaar voor de huishoudelijke elektrische installaties;
 jaarlijks voor de verplaatsbare, mobiele of tijdelijke elektrische installatie zoals bepaald in onderafdeling
2.2.1.1.;
 jaarlijks voor de elektrische installaties in ontploffingsgevaarlijke zones zoals bepaald in hoofdstuk 7.102.;
 om de 5 jaar voor de andere elektrische installaties.
Afdeling 6.5.3. Administratieve controles
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
uitvoering van de administratieve controles.
Afdeling 6.5.4. Visuele controles
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
```

### electrical-installations-book-1-v07-2026 p-3285f0194ebdba92e11c2fb6 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
toepassing voor de elektrische installatie zijn worden in het verslag van het controlebezoek vermeld.
b.6. Besluiten
Ieder verslag van het controlebezoek bevat als besluit één van de volgende formuleringen:
a) De elektrische installatie voldoet aan de voorschriften van het Boek 1 inzake de installaties op
laagspanning en op zeer lage spanning. Het volgend controlebezoek moet worden uitgevoerd binnen
de door dit Boek voorgeschreven termijn.
b) De elektrische installatie voldoet niet aan de voorschriften van het Boek 1 inzake de installaties op
laagspanning en op zeer lage spanning. Een aanvullend bezoek moet door hetzelfde organisme worden
uitgevoerd vóór (datum te specificeren). De werken, nodig om de inbreuken te doen verdwijnen die
opgemerkt werden tijdens het controlebezoek, moeten zonder vertraging uitgevoerd worden en alle
maatregelen moeten getroffen worden opdat de in inbreuk zijnde installatie, indien zij in dienst blijft,
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 210
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
geen gevaar vormt voor de personen of goederen.
Indien de installatie conform is, vermeldt het verslag van het controlebezoek bovendien dat het (de)
eendraadsschema(‘s) en het (de) situatieplan(en) opnieuw geviseerd werden door het erkend
organisme.
b.7. Raadgevingen
Het verslag van het controlebezoek herinnert aan de volgende voorschriften van het Boek 1:
a) de verplichting het verslag van het controlebezoek te bewaren in het dossier van de elektrische
```

### electrical-installations-book-1-v07-2026 p-37e1fc6b7ea2f85b64338d0f (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
installatie;
b) de verplichting in het dossier elke wijziging aangebracht aan de elektrische installatie te vermelden;
c) de verplichting de met het toezicht belaste ambtenaar van de Federale Overheidsdienst die Energie
onder zijn bevoegdheid heeft onmiddellijk in te lichten over elk ongeluk aan personen overkomen en
rechtstreeks of onrechtstreeks te wijten aan de aanwezigheid van elektriciteit;
d) de verplichting, wanneer er inbreuken zijn vastgesteld tijdens het controlebezoek, een nieuw
controlebezoek te doen verrichten door hetzelfde erkend organisme om na te gaan of na afloop van de
termijn van één jaar de inbreuken verdwenen zijn. Indien tijdens dat tweede bezoek wordt
vastgesteld dat er nog inbreuken overblijven, moet het erkend organisme een kopie van het verslag
van het controlebezoek sturen naar de Algemene Directie Energie die belast is met het hoog toezicht
op de huishoudelijke elektrische installaties.
Onderafdeling 6.5.7.3. Inhoud van het verslag van het controlebezoek voor niet-huishoudelijke installaties
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
vorm en de inhoud van het verslag.
Afdeling 6.5.8. Afwijkende beschikkingen voor elektrische installaties uitgevoerd
vanaf 1 juni 2020
Onderafdeling 6.5.8.1. Bestaande gedeelten van huishoudelijke installaties uitgevoerd vanaf 1 juni 2020
De volgende afwijkende beschikkingen zijn van toepassing op de bestaande gedeelten van huishoudelijke in-
stallaties waarvan de uitvoering ter plaatse was aangevat vanaf 1 juni 2020 en die het voorwerp hebben uitge-
```

### electrical-installations-book-1-v07-2026 p-c26c91e05af985ff3b9ac81e (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
maakt van een gelijkvormigheidscontrole vóór de ingebruikname overeenkomstig hoofdstuk 6.4. Sommige af-
wijkende beschikkingen zijn alleen van toepassing tot een uiterste datum van uitvoering ter plaatse zoals be-
paald in de betrokken afwijkende beschikkingen:
1. Bescherming tegen elektrische schokken door onrechtstreekse aanraking
Het is toegelaten, in afwijking van de voorschriften van de 5de alinea van punt b. van onderafdeling 4.2.4.3.,
de in de punten 1 en 2 bedoelde stroombanen niet door een differentieelstroombeschermingsinrichting met een
grote of zeer grote gevoeligheid te beschermen voor elektrische installaties waarvan de uitvoering ter plaatse
is aangevangen vóór 01/06/2023. Deze afwijking is ook van toepassing op elke niet belangrijke wijziging of
uitbreiding die op deze stroombanen wordt aangebracht.
Het is toegelaten, in afwijking van de voorschriften van de 6de alinea van punt b. van onderafdeling 4.2.4.3.,
meer dan acht eindstroombanen per differentieelstroombeschermingsinrichting met een grote of zeer grote
gevoeligheid in dienst te laten voor elektrische installaties waarvan de uitvoering ter plaatse is aangevangen
vóór 01/06/2023.
Het is toegelaten, in afwijking van de voorschriften van de 10de alinea van punt b. van onderafdeling 4.2.4.3.,
een differentieelstroombeschermingsinrichting met een grote of zeer grote gevoeligheid voor het geheel van de
verlichtingsstroombanen en een differentieelstroombeschermingsinrichting met een grote of zeer grote gevoe-
ligheid voor elke andere stroombaan of groep van stroombanen die ten hoogste zestien enkelvoudige of meer-
voudige contactdozen bevat in dienst te laten voor elektrische installaties waarvan de uitvoering ter plaatse is
aangevangen vóór 01/06/2023.
2. Contactdozen
```

### electrical-installations-book-1-v07-2026 p-7d0d620c482a48e4f0abc93d (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Voorzitter van het Directiecomité
Vooruitgangstraat 50
1210 Brussel
Internetversie
3
Versie Referentie Belgisch Staatsblad
01 Koninklijk besluit van 08/09/2019
Ref. : C- 2019/14633
28/10/2019 (Van toepassing vanaf 01/06/2020)
02 Erratum en errata van 28/04/2020
Ref. : C-2020/30795 + C-2020/30794
28/04/2020
03 Koninklijk besluit van 10/07/2022
Réf. : C- 2022/15445
16/08/2022 (Van toepassing vanaf 01/11/2022)
04 Koninklijk besluit van 05/03/2023
Ref. : C- 2023/41114
28/03/2023 + Erratum van 05/04/2023
Ref. : 2023/30811
(Van toepassing vanaf 01/06/2023)
```

### electrical-installations-book-1-v07-2026 p-efd2d1defdc2953e0afb74af (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
05 Koninklijk besluit van 03/10/2024
Ref. : C- 2024/009613
28/10/2024 (Van toepassing vanaf 01/03/2025)
06 Koninklijk besluit van 06/10/2025
Ref. : C- 2025/007676
29/10/2025 (Van toepassing vanaf 01/04/2026)
01/2026: verbetering p. 183 (onderafdeling 5.4.3.1. – laatste alinea)
04/2026: verbetering p. 111 (onderafdeling 4.2.5.3. e) klasse -> klasse I)
07 Koninklijk besluit van 13/08/2026
Ref. : C- 2026/006432
15/09/2026 (Van toepassing vanaf 01/11/2026)
BIJLAGE 1. BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP
ZEER LAGE SPANNING
Wisselspanning ≤ 1000 V
Gelijkspanning (met en zonder rimpel) ≤ 1500 V
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
INHOUDSOPGAVE
BIJLAGE 1. BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING ........................ I
Overzicht van de figuren ...................................................................................... iii
Overzicht van de tabellen ..................................................................................... vi
```

### electrical-installations-book-1-v07-2026 p-efa3c9d92769a11b2301c800 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Deel 1. Algemene voorschriften voor het elektrisch materieel en de elektrische installaties.... 9
Hoofdstuk 1.1. Inleiding .................................................................................10
Hoofdstuk 1.2. Toepassingsgebied .....................................................................10
Hoofdstuk 1.3. Doel ......................................................................................11
Hoofdstuk 1.4. Fundamentele principes ..............................................................11
Hoofdstuk 1.5. Grenzen van de installaties ..........................................................12
Deel 2. Begrippen en definities ............................................................................. 13
Hoofdstuk 2.1. Inleiding .................................................................................15
Hoofdstuk 2.2. Kenmerken van de installaties .......................................................15
Hoofdstuk 2.3. Spanningen .............................................................................27
Hoofdstuk 2.4. Bescherming tegen elektrische schokken ..........................................28
Hoofdstuk 2.5. Aardingen ...............................................................................35
Hoofdstuk 2.6. Elektrische stroombanen .............................................................39
Hoofdstuk 2.7. Leidingen ................................................................................41
Hoofdstuk 2.8. Materieel ................................................................................44
Hoofdstuk 2.9. Scheiding en besturing ................................................................45
Hoofdstuk 2.10. Uitwendige invloeden ................................................................45
Hoofdstuk 2.11. Werkzaamheden en controle .......................................................51
Hoofdstuk 2.12. Schema’s, plannen en documenten van elektrische installaties...............54
Hoofdstuk 2.13. Grafische symbolen ..................................................................55
```

### eu-machinery-regulation-2023-1230 p-9f2afd28412b0dcad3c3f6d7 (cited by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-d0161a57-267f-44af-8c45-9866ed38eb66)

```text
4.
Keuring
Een door de fabrikant gekozen aangemelde instantie moet de nodige onderzoeken en tests verrichten of laten verrichten als omschreven in de desbetreffende geharmoniseerde normen en/of gemeenschappelijke specificaties, of gelijkwaardige tests, om te controleren of de machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze richtlijn. Indien er geen geharmoniseerde normen en/of gemeenschappelijke specificaties zijn, moet de aangemelde instantie in kwestie over de te verrichten passende tests beslissen.
De aangemelde instantie moet een certificaat afgeven voor de verrichte onderzoeken en tests en haar identificatienummer aanbrengen op de goedgekeurde machine of het verwante product, of dit onder haar verantwoordelijkheid laten aanbrengen.
De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de certificaten ter beschikking houden van de desbetreffende nationale autoriteiten.
5.
CE-markering en EU-conformiteitsverklaring
5.1. De fabrikant moet de in artikel 10, lid 2, omschreven vereiste CE-markering, alsmede, onder verantwoordelijkheid van in punt 4 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op de machine die of het verwante product dat voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III.
5.2. De fabrikant moet een schriftelijke EU-conformiteitsverklaring opstellen en deze verklaring tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welke machine of welk verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de relevante autoriteiten worden verstrekt indien zij daarom verzoeken.
6.
Gemachtigde
De in de punten 2.1 en 5 vervatte verplichtingen van de fabrikant kunnen worden vervuld door een gemachtigde die namens en onder verantwoordelijkheid van de fabrikant handelt, op voorwaarde dat die verplichtingen in het mandaat zijn gespecificeerd.
BIJLAGE XI
MONTAGEHANDLEIDING VOOR NIET VOLTOOIDE MACHINES
1. De montagehandleiding voor niet voltooide machines moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om ervoor te zorgen dat de niet voltooide machine correct in de machine of andere niet voltooide machine of uitrusting wordt ingebouwd en dat de machine of andere niet voltooide machine of uitrusting waarin de niet voltooide machine is ingebouwd de gezondheid en veiligheid van personen en, in voorkomend geval, huisdieren en eigendommen en, indien van toepassing, het milieu niet in gevaar brengt.
2. De handleiding moet relevante informatie bevatten die moet worden gebruikt in de gebruiksaanwijzing van de machine of de andere niet voltooide machine of uitrusting waarin de niet voltooide machine moet worden gemonteerd. Iedere montagehandleiding moet, indien van toepassing, ten minste de volgende informatie bevatten:
a)
een algemene beschrijving van de niet voltooide machine;
b)
```

### eu-machinery-regulation-2023-1230 p-77bddf82d72443804e719841 (cited by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-d0161a57-267f-44af-8c45-9866ed38eb66)

```text
de tekeningen, schema’s, beschrijvingen en toelichtingen die nodig zijn om de niet voltooide machine in te bouwen in de afgewerkte machine, die te onderhouden en te repareren en om de correcte werking ervan te controleren;
c)
waarschuwingen betreffende te ontraden gebruik van de niet voltooide machine dat, naar uit ervaring is gebleken, van de machine kan worden gemaakt;
d)
instructies voor de montage, installatie en aansluiting van de machine, met inbegrip van tekeningen, schema’s en de bevestigingsmiddelen, en aanduiding van het chassis of de installatie waarop de niet voltooide machine moet worden gemonteerd;
e)
informatie over lawaai of trillingen die door het inbouwen waarschijnlijk zullen afnemen;
f)
informatie over de essentiële gezondheids- en veiligheidseisen in bijlage III die op de niet voltooide machine van toepassing zijn;
g)
de essentiële kenmerken van de gereedschappen die op de niet voltooide machine kunnen worden gemonteerd;
h)
de voorwaarden waaronder de niet voltooide machine voldoet aan de stabiliteitseis tijdens gebruik, vervoer, montage en ontmanteling, alsmede wanneer deze buiten bedrijf is, tijdens tests en bij voorzienbare storingen;
i)
instructies met het oog op het veilig vervoeren, verplaatsen en opslaan van de niet voltooide machine, met vermelding van de massa en de verschillende onderdelen ervan, indien deze regelmatig afzonderlijk moeten worden vervoerd;
j)
de te volgen werkwijze bij ongevallen of storingen; indien het optreden van een blokkering waarschijnlijk is, de werkwijze om de blokkering van de uitrusting zonder risico te verhelpen;
k)
de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook het in acht te nemen preventieve onderhoud waarbij rekening moet worden gehouden met het ontwerp;
l)
```

### eu-machinery-regulation-2023-1230 p-addd611650199f295220ac63 (context by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-d0161a57-267f-44af-8c45-9866ed38eb66)

```text
instructies met het oog op het veilig afstellen en onderhouden van de niet voltooide machine, met inbegrip van de daarbij te nemen beschermingsmaatregelen;
m)
specificaties betreffende de te gebruiken vervangingsonderdelen, indien deze van invloed zijn op de gezondheid en de veiligheid van de bedieners;
n)
een duidelijke beschrijving van de versie van de montagehandleiding die overeenkomt met het niet voltooide machinemodel.
Indien de niet voltooide machine bestemd is om te worden gebruikt in machines waarop bijlage III, hoofdstukken 2 tot en met 6, van toepassing is, moet de montagehandleiding ook relevante informatie bevatten die in de gebruiksaanwijzing voor deze machine moet worden gebruikt.
3. De montagehandleiding voor niet voltooide machines moet de EU-inbouwverklaring, of het internetadres of de machineleesbare code om de EU-inbouwverklaring te raadplegen, bevatten.
BIJLAGE XII
CONCORDANTIETABEL
Richtlijn 2006/42/EG
Deze verordening
```

### eu-machinery-regulation-2023-1230 p-399e6c6ef5accefd2a2a9def (context by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-d0161a57-267f-44af-8c45-9866ed38eb66)

```text
Met “conformiteit op basis van eenheidskeuring” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 5 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product waarop punt 4 van toepassing is, voldoet aan de in bijlage III vermelde essentiële gezondheids- en veiligheidseisen.
2.
Technische documentatie
De fabrikant moet de technische documentatie samenstellen en deze ter beschikking stellen van de in punt 4 bedoelde aangemelde instantie. Aan de hand van deze documentatie moet kunnen worden beoordeeld of de machine of het verwante product voldoet aan de relevante essentiële gezondheids- en veiligheidseisen in bijlage III, en de documentatie moet een adequate risicoanalyse en -beoordeling omvatten. De technische documentatie moet de toepasselijke essentiële gezondheids- en veiligheidseisen vermelden en – voor zover relevant voor de beoordeling – het ontwerp, het vervaardigen en de werking van de machine of het verwante product bestrijken.
De technische documentatie moet, indien van toepassing, ten minste de volgende elementen bevatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
b)
de technische documentatie voor de te vervaardigen machine-eenheid of verwante producteenheid.
Bovendien moet de technische documentatie, indien van toepassing, ten minste het volgende bevatten:
i)
de in bijlage IV, deel A, punten a) tot en met g), genoemde elementen;
ii)
de documentatie over het kwaliteitssysteem; en
iii)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.1 De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de technische documentatie ter beschikking houden van de desbetreffende nationale autoriteiten.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricageproces en de monitoring daarvan waarborgt dat de vervaardigde machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze verordening.
```

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-d0161a57-267f-44af-8c45-9866ed38eb66)

```text
op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;
c)
de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht.
Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier.
In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken.
De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III.
De digitale EU-conformiteitsverklaring wordt online toegankelijk gemaakt gedurende de verwachte levensduur van de machine of het verwante product en in elk geval gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte of in bedrijf gestelde machine of een door hen in de handel gebracht of in bedrijf gesteld verwant product niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die machine of dat verwante product in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de machine of het verwante product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de machine of het verwante product op de markt hebben aangeboden of in bedrijf hebben gesteld hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle getroffen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s van de machine die of het verwante product dat zij in de handel hebben gebracht of in bedrijf hebben gesteld, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (cited by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-d0161a57-267f-44af-8c45-9866ed38eb66)

```text
Artikel 11
Verplichtingen van fabrikanten van niet voltooide machines
1.
Wanneer fabrikanten een niet voltooide machine in de handel brengen, waarborgen zij dat deze overeenkomstig de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op.
Wanneer in de in bijlage IV, deel B, beschreven technische documentatie is aangetoond dat een niet voltooide machine voldoet aan de relevante essentiële veiligheids- en gezondheidseisen van bijlage III, stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22.
3.
De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante essentiële gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
Fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van een in serie geproduceerde niet voltooide machine met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de niet voltooide machine en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om de conformiteit van een niet voltooide machine te verklaren of te verifiëren.
5.
De fabrikanten zorgen ervoor dat op de niet voltooide machines die zij in de handel brengen, minstens een aanduiding van de niet voltooide machine, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, het model en de serie of het type en elk bestaand partij- of serienummer, dan wel een ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de niet voltooide machine niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de niet voltooide machine gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de niet voltooide machine, of wanneer dit niet mogelijk is, op de verpakking of in een bij de niet voltooide machine gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de persoon die de niet voltooide machine in een machine inbouwt, en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI.
De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat.
Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-e0d0a91bb6a3937aacdbac87 (context by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-d0161a57-267f-44af-8c45-9866ed38eb66)

```text
op de niet voltooide machine of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale montagehandleiding kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de persoon die de niet voltooide machine in een machine inbouwt, in staat stelt de montagehandleiding af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de niet voltooide machine; dit vereiste geldt ook wanneer de montagehandleiding is geïntegreerd in de software van de niet voltooide machine;
c)
de montagehandleiding online toegankelijk maken gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
Indien de persoon die de niet voltooide machine in een machine inbouwt hierom verzoekt op het ogenblik van aankoop, verstrekt de fabrikant de montagehandleiding echter binnen een maand kosteloos op papier.
De montagehandleiding wordt opgesteld in een voor de persoon die de niet voltooide machine in een machine inbouwt, gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en is duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de in bijlage V, deel B, beschreven EU-inbouwverklaring of, als alternatief, vermelden zij het internetadres waarop of de machineleesbare code waarmee die EU-inbouwverklaring kan worden geraadpleegd in de montagehandleiding als bepaald in bijlage XI.
Digitale EU-inbouwverklaringen worden online toegankelijk gemaakt gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte niet voltooide machine niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die niet voltooide machine in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de niet voltooide machine een risico oplevert in verband met de relevante essentiële gezondheids- en veiligheidseisen, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de niet voltooide machine op de markt hebben aangeboden hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de niet voltooide machine met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s in verband met de relevante essentiële gezondheids- en veiligheidseisen van de niet voltooide machines die zij in de handel hebben gebracht, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-09320fff757e20c748f67c46 (context by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
f)
wanneer geharmoniseerde normen of gemeenschappelijke specificaties niet of slechts gedeeltelijk zijn toegepast, een beschrijving van de andere technische specificaties die zijn toegepast om te voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen;
g)
rapporten en/of resultaten van de ontwerpberekeningen, tests, inspecties en onderzoeken die zijn uitgevoerd om de overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen te controleren;
h)
een beschrijving van de middelen die de fabrikant bij de productie van de niet voltooide machine heeft gebruikt om de overeenstemming van de niet voltooide machine met de ontwerpspecificaties te garanderen;
i)
een kopie van de in bijlage XI vermelde montagehandleiding voor de niet voltooide machine;
j)
in geval van in serie vervaardigde niet voltooide machines, de interne bepalingen die worden toegepast om de overeenstemming van de niet voltooide machines met de toepasselijke essentiële gezondheids- en veiligheidseisen te handhaven;
k)
de broncode of de programmeringslogica van de veiligheidssoftware, indien een bevoegde nationale autoriteit die nodig heeft om de overeenstemming met de essentiële gezondheids- en veiligheidseisen van bijlage III te controleren en zij daar een met redenen omkleed verzoek toe doet;
l)
voor met sensoren gevoede, op afstand aangedreven of autonome niet voltooide machines, indien de veiligheidsgerelateerde handelingen worden gestuurd door sensorgegevens, een beschrijving, in voorkomend geval, van de algemene kenmerken, mogelijkheden en beperkingen van het systeem, de gegevens en de ontwikkelings-, test- en valideringsprocessen die zijn gebruikt;
m)
de resultaten van onderzoek en tests met betrekking tot de componenten, het toebehoren of de niet voltooide machine die de fabrikant heeft uitgevoerd om vast te stellen of deze qua ontwerp en bouw veilig gemonteerd en ingebouwd kan worden.
BIJLAGE V
EU-CONFORMITEITSVERKLARING EN EU-INBOUWVERKLARING
DEEL A
EU-conformiteitsverklaring van machines en verwante producten nr. … ( 6 )
```

### eu-machinery-regulation-2023-1230 p-2e08b0506fe2aa93d2aeaca6 (cited by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
De EU-conformiteitsverklaring moet de onderstaande informatie bevatten:
1.
De machine of het verwante product (product, type, model, partij of serienummer) of de substantieel gewijzigde machine of het verwante product.
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Voor hijs- of hefmachines die bestemd zijn om permanent in een gebouw of een constructie te worden geïnstalleerd en die niet in de bedrijfsruimten van de fabrikant maar alleen op de plaats van gebruik kunnen worden gemonteerd, het adres van die plaats.
4.
Deze conformiteitsverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
5.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de machine of het verwante product kan worden getraceerd; deze kan, indien nodig voor de identificatie van de machine of het verwante product, een voldoende duidelijke afbeelding in kleur omvatten).
6.
Het in punt 5 bedoelde voorwerp van de verklaring is in overeenstemming met de volgende harmonisatiewetgeving van de Unie.
7.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de bekendmaking van de referentie van geharmoniseerde normen in het Publicatieblad van de Europese Unie of van de gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-conformiteitsverklaring worden gespecificeerd welke delen werden toegepast.
8.
Indien van toepassing: “De aangemelde instantie … (naam, nummer) … heeft het EU-typeonderzoek (module B) verricht en het certificaat van EU-typeonderzoek … (verwijzing naar dat certificaat) afgegeven, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) of conformiteit op basis van eenheidskeuring (module G) of volledige kwaliteitsborging (module H)”.
9.
Indien van toepassing: “De machine of het verwante product is onderworpen aan de conformiteitsbeoordelingsprocedure op basis van interne productiecontrole (module A)”.
10.
```

### eu-machinery-regulation-2023-1230 p-14bf2a541758b9d75ddae6c6 (context by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
DEEL B
EU-inbouwverklaring betreffende niet voltooide machines nr. … ( 7 )
De inbouwverklaring bevat de volgende gegevens:
1.
Niet voltooide machine (product, type, model, partij of serienummer).
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Deze inbouwverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
4.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de niet voltooide machine kan worden getraceerd: deze kan, indien nodig voor de identificatie van de niet voltooide machine, een voldoende duidelijke afbeelding in kleur omvatten).
5.
Een zin om te verklaren welke essentiële gezondheids- en veiligheidseisen van bijlage III bij Verordening (EU) 2023/1230 van het Europees Parlement en de Raad ( 8 ) toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage IV, deel B, zijn opgesteld, alsmede in voorkomend geval een conformiteitsverklaring van de niet voltooide machine met andere toepasselijke harmonisatiewetgeving van de Unie.
6.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de norm of gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-inbouwverklaring worden gespecificeerd welke delen werden toegepast.
7.
```

### eu-machinery-regulation-2023-1230 p-75458fb16b5d66401f615e46 (context by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
4.
Alvorens de in lid 3 bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 3 is voldaan.
5.
Bij het opstellen van de in lid 3 bedoelde ontwerpuitvoeringshandeling houdt de Commissie rekening met de standpunten van de relevante instanties of de deskundigengroep en raadpleegt zij naar behoren alle relevante belanghebbenden.
6.
Een binnen het toepassingsgebied van deze verordening vallend product dat overeenstemt met de gemeenschappelijke specificaties die zijn vastgesteld bij de in lid 3 bedoelde uitvoeringshandelingen, of delen daarvan, wordt geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidseisen van bijlage III die onder die gemeenschappelijke specificaties of delen daarvan vallen.
7.
Wanneer een geharmoniseerde norm door een Europese normalisatieorganisatie wordt vastgesteld en aan de Commissie wordt voorgesteld met het oog op de bekendmaking van de referentie ervan in het Publicatieblad van de Europese Unie, beoordeelt de Commissie de geharmoniseerde norm overeenkomstig Verordening (EU) nr. 1025/2012. Wanneer de referentie van een geharmoniseerde norm in het Publicatieblad van de Europese Unie wordt bekendgemaakt, trekt de Commissie de in lid 3 bedoelde uitvoeringshandelingen of delen daarvan die dezelfde essentiële gezondheids- en veiligheidseisen bestrijken als die geharmoniseerde norm, in.
8.
Wanneer een lidstaat van oordeel is dat een gemeenschappelijke specificatie niet volledig aan de essentiële veiligheids- en gezondheidseisen van bijlage III voldoet, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan de uitvoeringshandeling tot vaststelling van de gemeenschappelijke specificatie in kwestie indien nodig wijzigen.
9.
Machines en verwante producten die zijn gecertificeerd of waarvoor een conformiteitsverklaring is afgegeven in het kader van een overeenkomstig Verordening (EU) 2019/881 vastgestelde cyberbeveiligingscertificeringsregeling waarvan de referenties in het Publicatieblad van de Europese Unie zijn bekendgemaakt, worden geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidseisen van bijlage III, punten 1.1.9 en 1.2.1, wat betreft de bescherming tegen corruptie en de veiligheid en betrouwbaarheid van controlesystemen, voor zover die eisen onder het cyberbeveiligingscertificaat, de conformiteitsverklaring of delen daarvan vallen.
▼M2
10.
Totdat er, op grond van dit artikel, naar geharmoniseerde normen of gemeenschappelijke specificaties wordt verwezen of deze worden vastgesteld met betrekking tot AI-systemen met een hoog risico, worden AI-systemen met een hoog risico die binnen het toepassingsgebied van deze verordening vallen en voldoen aan de desbetreffende geharmoniseerde normen waarnaar wordt verwezen, of gemeenschappelijke specificaties die zijn vastgesteld op grond van respectievelijk artikel 40 en artikel 41 van Verordening (EU) 2024/1689, geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidsvereisten van bijlage III bij deze verordening met betrekking tot AI-systemen met een hoog risico.
▼B
```

### eu-machinery-regulation-2023-1230 p-5cfd5955a831fa874906bf0e (cited by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
Artikel 21
EU-conformiteitsverklaring van machines en verwante producten
1.
In de EU-conformiteitsverklaring wordt vermeld dat is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan.
2.
De EU-conformiteitsverklaring komt qua structuur overeen met het model in bijlage V, deel A, en bevat de in de desbetreffende modules van de bijlagen VI, VIII, IX en X vermelde elementen. Zij wordt voortdurend bijgewerkt en wordt vertaald in de taal of talen zoals gevraagd door de lidstaat waar de machine of het verwante product in de handel wordt gebracht, op de markt wordt aangeboden of in bedrijf wordt gesteld.
3.
Als voor een machine of verwant product uit hoofde van meer dan één rechtshandeling van de Unie een EU-conformiteitsverklaring vereist is, wordt met betrekking tot al die handelingen één enkele EU-conformiteitsverklaring opgesteld. In die verklaring wordt aangegeven om welke rechtshandelingen van de Unie het gaat, met vermelding van de publicatiegegevens ervan.
4.
Door de EU-conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de machine of het verwante product met de eisen van deze verordening.
```

### eu-machinery-regulation-2023-1230 p-6ce89b4a15961aac8fc30b2b (context by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
Artikel 22
EU-inbouwverklaring van niet voltooide machines
1.
In de EU-inbouwverklaring wordt vermeld dat is aangetoond dat aan de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan.
2.
De EU-inbouwverklaring komt qua structuur overeen met het in bijlage V, deel B, opgenomen model. Zij wordt voortdurend bijgewerkt en wordt vertaald in de taal of talen zoals gevraagd door de lidstaat waar de niet voltooide machine in de handel wordt gebracht of op de markt wordt aangeboden.
3.
Als voor een niet voltooide machine uit hoofde van meer dan één rechtshandeling van de Unie een EU-conformiteitsverklaring vereist is, bevat de EU-inbouwverklaring een verklaring van overeenstemming met die handelingen. In die verklaring wordt aangegeven om welke rechtshandelingen van de Unie het gaat, met vermelding van de publicatiegegevens ervan.
4.
Door de EU-inbouwverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de niet voltooide machine met de eisen van deze verordening.
```

### eu-clp-regulation-1272-2008 p-d1a2936f6e929413b25e034a (context by lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01)

```text
b) geneesmiddelen voor diergeneeskundig gebruik zoals gedefinieerd in Richtlijn 2001/82/EG;
c) cosmetische producten zoals gedefinieerd in Richtlijn 76/768/EEG;
d) medische hulpmiddelen zoals gedefinieerd in de Richtlijnen 90/385/EEG en 93/42/EEG, die invasief zijn of in direct contact komen met het lichaam, en in Richtlijn 98/79/EG;
e) levensmiddelen of diervoeders zoals gedefinieerd in Verordening (EG) nr. 178/2002, mede bij gebruik:
i) als levensmiddelenadditief in waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG vallen;
ii) als aroma in levensmiddelen dat binnen het toepassingsgebied van Richtlijn 88/388/EG en Beschikking 1999/217/EG valt;
iii) als toevoegingsmiddel voor diervoeding dat binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 valt;
iv) in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG valt.
6. Behalve waar artikel 33 van toepassing is, geldt deze verordening niet voor het vervoer van gevaarlijke goederen door de lucht, over zee, over de weg, per spoor of over de binnenwateren.
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (cited by lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01)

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

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (context by lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01)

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

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01, lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f, lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02, lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06, lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07, lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08)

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

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (cited by lk-8c640d02-7b2c-4c8f-a5e3-bde730bb2c01, lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f, lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02, lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06, lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07, lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08)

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

### eu-clp-regulation-1272-2008 p-b8e05df32417f01ad28538b3 (context by lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07)

```text
Artikel 26
Voorrangsbeginselen voor gevarenpictogrammen
1. Indien de indeling van een stof of mengsel aanleiding zou geven tot meer dan één gevarenpictogram op het etiket, gelden de volgende voorrangsregels teneinde het aantal vereiste gevarenpictogrammen te beperken:
a) indien het gevarenpictogram „GHS01” van toepassing is, is het gebruik van de gevarenpictogrammen „GHS02” en „GHS03” facultatief, uitgezonderd in gevallen waarin meer dan een van deze gevarenpictogrammen verplicht is;
b) indien het gevarenpictogram „GHS06” van toepassing is, wordt het gevarenpictogram „GHS07” niet gebruikt;
c) indien het gevarenpictogram „GHS05” van toepassing is, wordt het gevarenpictogram „GHS07” niet gebruikt voor huid- of oogirritatie;
d) indien het gevarenpictogram „GHS08” van toepassing is voor inhallatieallergeen, wordt het gevarenpictogram „GHS07” niet gebruikt voor huidallergeen of huid- en oogirritatie;
▼M2
e) Indien het gevarenpictogram „GHS02” of „GHS06” van toepassing is, is het gebruik van het gevarenpictogram „GHS04” facultatief.
▼B
2. Indien de indeling van een stof of mengsel aanleiding zou geven tot meer dan één gevarenpictogram voor dezelfde gevarenklasse, wordt op het etiket voor elke betrokken gevarenklasse het gevarenpictogram voor de ernstigste gevarencategorie aangebracht.
Voor stoffen van bijlage VI, deel 3, die tevens ingedeeld zijn overeenkomstig titel II, wordt op het etiket voor elke betrokken gevarenklasse het pictogram voor de ernstigste gevarencategorie aangebracht.
```

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (cited by lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (context by lk-8c640d08-7b2c-4c8f-a5e3-bde730bb2c07)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### brussels-public-road-code-2024 p-fcdb5c755f3298d55eb53cbc (context by lk-9f70318f-8524-420c-a700-af037c945d54)

```text
Art. 5. § 1. De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers.
§ 2. De signaalgevers mogen aanwijzingen geven aan de weggebruikers om de veiligheid te verzekeren:
1° van het personeel van de werken op de openbare weg door de werfopzichters;
2° van uitzonderlijke voertuigen, door de begeleiders en de verkeerscoördinators.
§ 3. Met het oog op het verzekeren van een vlotte doorstroming en veilig verkeer mogen de signaalgevers de volgende aanwijzingen geven:
1° het verkeer stilleggen;
2° het verkeer omleiden via een andere reisweg.
§ 4. De signaalgevers moeten:
1° een retro-reflecterende veiligheidsvest dragen met de vermelding "signaalgever" of "signaleur" op de voorkant en de achterkant en uitgerust zijn met een schijf waarop het verkeersbord C3 afgebeeld is of met het in artikel 4, § 2, 3° van de Federale Code van de openbare weg bedoelde rood licht;
2° voor de werfopzichter, minstens 18 jaar oud zijn.
§ 5. Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven.
HOOFDSTUK 2. - Algemene regels voor het gebruik van de openbare weg
Afdeling 1. - Algemene gedragsregels voor de weggebruikers
```

### brussels-public-road-code-2024 p-498e0d7e8a7350900093648d (cited by lk-9f70318f-8524-420c-a700-af037c945d54)

```text
Art. 6. De weggebruiker moet alle maatregelen treffen waardoor beschadiging van de weg vermeden kan worden. Hiertoe moeten de bestuurders, hetzij hun snelheid matigen of de lading van hun voertuig verminderen, hetzij een andere weg volgen.
Afdeling 2. - Snelheidsbeperkingen
```

### brussels-public-road-code-2024 p-4a94efe2bb17a0b30d529401 (context by lk-9f70318f-8524-420c-a700-af037c945d54)

```text
Art. 7.De snelheid is beperkt volgens het type openbare weg:
1° buiten de bebouwde kommen:
a) tot 120 km per uur op de openbare wegen verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden zijn; de snelheid van voertuigen en slepen met een maximale toegelaten massa van meer dan 3,5 ton, van autobussen en autocars, is hier evenwel beperkt tot 90 km per uur; de lagere snelheidsbeperkingen opgelegd door het verkeersbord C43 of voortvloeiend uit artikel 8 blijven van toepassing;
b) tot 70 km per uur op de andere openbare wegen; de lagere of hogere snelheidsbeperkingen opgelegd of toegelaten door verkeersborden, of de beperkingen voortvloeiend uit artikel 8 wanneer deze lager zijn dan de andere snelheidsbeperkingen, blijven van toepassing;
2° binnen de bebouwde kommen tot 30 km per uur; op sommige openbare wegen kan evenwel een lagere of hogere snelheidsbeperking opgelegd of toegelaten worden door verkeersborden; de lagere snelheidsbeperkingen voortvloeiend uit artikel 8 blijven van toepassing;
3° op wegen voorbehouden voor voetgangers, fietsers, ruiters en bestuurders van speedpedelecs afgebakend door de borden R9 en R11 tot 30 km per uur;
4° In [1 fietszones]1 aangeduid door de borden R17 en R19 tot 30 kilometer per uur;
5°[1 binnen de erven afgebakend door de borden R5 en R7 tot 20 km per uur]1;
6° [1 in de voetgangerszones afgebakend door de borden R14 en R15, de speelstraten afgebakend door het verkeersbord C1 met onderbord M63 en de schoolstraten afgebakend door het verkeersbord C1 met onderbord M65]1tot het stapvoets rijden.
[1 7° voor motorfietsen die tussen twee rijstroken of files rijden overeenkomstig artikel 17, § 2, 6°, van de federale Code van de openbare weg, tot 50 km per uur, waarbij het snelheidsverschil tussen de motorrijder en de voertuigen op deze rijstroken of files niet meer dan 20 km per uur mag bedragen.]1
----------
(1)<BESL 2026-06-18/06, art. 4, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (context by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### brussels-public-road-code-2024 p-0aee095ebe4a522e8c562983 (context by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 19. § 1. De vergunning vermeldt de maatregelen die moeten genomen worden en om alle beschadiging van de openbare weg, van de aanhorigheden en kunstwerken ervan en van de aanpalende eigendommen te voorkomen.
§ 2. De minister van Openbare Werken of zijn gemachtigde kan, vooraleer een vergunning af te leveren, het storten van een borgsom vereisen. Door van een vergunning gebruik te maken verbindt de gebruiker zich ertoe de schade en de kosten te betalen die uit het vervoer kunnen voortvloeien.
Afdeling 3. - Allerhande bepalingen
```

### brussels-public-road-code-2024 p-13e7549d444d60ec1ff7f202 (cited by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 20.§ 1 Bij overtreding van de bepalingen van de artikelen 16,17 en 18 van dit besluit, moet de bestuurder zijn voertuig afladen, uitspannen of bergen in de dichtstbijgelegen plaats, zo niet zal het voertuig opgehouden worden.
Dit is ook het geval bij overtreding van de bepalingen van het technisch reglement van de auto's betreffende [1 de maximale toegelaten massa of de massa"]1 in beladen toestand van de voertuigen.
§ 2 De artikelen 7, 11, [1 12 en 17]1van dit besluit gelden niet voor de voertuigen van de administratie die dienen voor het toezicht, de controle en het onderhoud van het wegennet, als zij onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
[1 § 3. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die een prioritaire opdracht uitvoeren.
Artikelen 16 tot en met 18 zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Artikelen 7 en 8 zijn niet van toepassing op de de bevoegde personen bedoeld in artikel 3, § 1, 2°, bij de uitoefening van hun opdracht, wanneer de aard van die opdracht dit rechtvaardigt en zij zich verplaatsen met een prioritair voertuig dat gebruikmaakt van blauwe lichten.]1
----------
(1)<BESL 2026-06-18/06, art. 8, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-3c9f3730c4123846a82daf57 (cited by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 21. Voertuigen met metalen rupsbanden mogen niet op de openbare weg rijden. Deze bepalingen gelden niet voor de voertuigen van de krijgsmacht.
HOOFDSTUK 5. - Technische voorschriften betreffende motorvoertuigen en de aanhangwagens ervan
Afdeling 1. - Drijfwerk, lawaai, rook
```

### brussels-public-road-code-2024 p-881605a4836e3740491f9d56 (cited by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Artikel 1.§ 1 In de zin van onderhavig besluit dient men te verstaan onder "federale Code van de openbare weg": het koninklijk besluit van [1 3 juni]1 2024 betreffende de Code van de openbare weg.
§ 2. De definities uit artikel 2 van de federale Code van de openbare weg zijn van toepassing op dit besluit.
----------
(1)<BESL 2026-06-18/06, art. 1, 002; Inwerkingtreding : 09-07-2026>
Afdeling 2. - Toepassingsgebied
```

### brussels-public-road-code-2024 p-1122bb64cf72ac3b180d5b3f (cited by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 2. Dit reglement geldt voor het verkeer op de openbare weg en het gebruik ervan.
Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit.
Afdeling 3. - Bevoegde personen
```

### brussels-public-road-code-2024 p-90037da0695f6ff19e5df130 (context by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 3.§ 1. Met behoud van de bevoegdheden die toevertrouwd worden aan de andere officieren of agenten van gerechtelijke politie en aan de leden van het operationele kader van de lokale en federale politie, houden de volgende personen toezicht op de naleving van dit besluit en de andere uitvoeringsbesluiten van de wet van 16 maart 1968 betreffende de politie over het wegverkeer:
1° personeel van de maatschappijen voor openbaar vervoer bij de uitoefening van zijn dienst, belast met een mandaat van gerechtelijke politie en uitsluitend voor de controle op de inbreuken die het normale verkeer van het openbaar vervoer hinderen en voor zover noch het personeel van het operationele kader van de federale politie noch het personeel van de lokale politie aanwezig is op de plaats van interventie;
2° de ambtenaren en personeelsleden aangesteld door de Brusselse Hoofdstedelijke Regering in het exclusieve kader van de in dit besluit bedoelde bevoegdheden van het Gewest;
3° de havenkapiteins en adjunct-havenkapiteins en de haveninspecteurs, als bedoeld in de wet van 5 mei 1936 tot vaststelling van het statuut der havenkapiteins, evenals de leidend ambtenaar, de adjunct-leidend ambtenaar of de ambtenaar van niveau A die daartoe is aangesteld door de raad van bestuur van de publiekrechtelijke Gewestelijke Vennootschap van de Haven van Brussel, bedoeld in de ordonnantie van de Brusselse Hoofdstedelijke Regering van 3 december 1992 betreffende de exploitatie en de ontwikkeling van het kanaal, de haven, de voorhaven, en de aanhorigheden ervan in het Brusselse Hoofdstedelijk Gewest, en dit in het exclusieve kader van de controles die worden verricht op de openbare weg van het havendomein, als afgebakend door de bijlagen 2 en 3 bedoeld in artikel 1, tweede lid, van het besluit van de Brusselse Hoofdstedelijke Executieve van 27 mei 1993 houdende bepaling van het bestek waaraan de Haven van Brussel is onderworpen.
§ 2. De in [1 paragraaf 1, 2° et 3°]1 bedoelde personen kunnen in het kader van de uitoefening van hun opdracht :
1° bevelen geven aan de weggebruikers;
2° inlichtingen inwinnen en controle uitoefenen door personen te ondervragen en inzage te nemen van documenten en andere informatiedragers;
3° het vastgestelde overtollige gewicht en/of de te hoge, te brede of te lange lading doen afladen of herverdelen;
4° de bijstand van de politie vorderen;
5° de vergunning in verband met langere en zwaardere slepen inhouden totdat de overtreding ophoudt te bestaan;
6° een wielklem plaatsen
7° het voertuig in overtreding takelen naar een stallingsplaats.
----------
(1)<BESL 2026-06-18/06, art. 3, 002; Inwerkingtreding : 09-07-2026>
Afdeling 4. - Bevelen van de bevoegde personen
```

### brussels-public-road-code-2024 p-947a13b5d7286a0687ef4925 (context by lk-9f70318f-8524-420c-a700-af037c945d54)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen
Afdeling 1. - Bepalingen
```

### arei-amendment-royal-decree-2026-08-13 p-d2b30ff0e4fbbcd29a229386 (context by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Artikel 1. In bijlage 1, boek 1, deel 4, hoofdstuk 4.2., afdeling 4.2.4., onderafdeling 4.2.4.3., b., van het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie, vervangen bij het koninklijk besluit van 5 maart 2023 en gewijzigd bij de koninklijke besluiten van 3 oktober 2024 en 6 oktober 2025, wordt de derde alinea opgeheven.
```

### electrical-installations-book-1-v07-2026 p-4e6da689153a47b444bce521 (cited by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
hierboven vermelde gevallen
500 V < Spanning  1000 V 1000 1000
Onderafdeling 6.4.5.2. Meting van de verspreidingsweerstand van de aardverbindingen
Bij de controle vóór ingebruikname wordt de verspreidingsweerstand van de aardverbindingen van de betrok-
ken elektrische installatie gemeten.
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 205
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
Afdeling 6.4.6. Verslagen
Onderafdeling 6.4.6.1. Algemeenheden
Na de gelijkvormigheidscontrole moet een verslag opgesteld worden overeenkomstig hetzij onderafdeling
6.4.6.4. voor huishoudelijke installaties hetzij onderafdeling 6.4.6.5. voor niet-huishoudelijke installaties.
Dit verslag van de gelijkvormigheidscontrole wordt bewaard in het dossier van de elektrische installatie.
Een kopie van dit verslag wordt gedurende ten minste vijf jaar bewaard hetzij door het erkend organisme,
hetzij door de bevoegde overheid die de genoemde gelijkvormigheidscontrole heeft uitgevoerd. Daarenboven
moeten in het geval van huishoudelijke installaties bij deze kopie de ééndraadsschema’s en situatieplannen
van de elektrische installatie gevoegd worden.
Het verslag van de gelijkvormigheidscontrole moet aan de eigenaar, beheerder of uitbater hetzij schriftelijk
hetzij onder elektronische vorm worden overgemaakt.
Het verslag van de gelijkvormigheidscontrole wordt door de eigenaar, beheerder, uitbater of het erkend orga-
nisme getoond bij ieder verzoek van de met het toezicht belaste ambtenaar. Op verzoek van de met het toe-
```

### electrical-installations-book-1-v07-2026 p-348be597606062dd821819dc (cited by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
zicht belaste ambtenaar zijn de eigenaar, beheerder, uitbater of het erkend organisme ertoe gehouden om een
kopie van dit document aan het bestuur te verstrekken.
Onderafdeling 6.4.6.2. Bijzondere voorschriften met betrekking tot verslagen van een nieuwe elektrische
installatie
Vooraleer over te gaan tot het ter beschikking stellen van het vermogen van een nieuwe elektrische installatie
op lage of zeer lage wissel- of gelijkspanning verzekert de persoon, die de voeding ter beschikking stelt, zich
van de aanwezigheid van het verslag waarin de overeenstemming met de voorschriften van dit Boek wordt
bevestigd.
Onderafdeling 6.4.6.3. Bijzondere voorschriften met betrekking tot verslagen van installaties in zones met
explosiegevaar
Specifieke voorschriften voor verslagen van installaties in zones met explosiegevaar worden in hoofdstuk 7.102.
opgelegd.
Onderafdeling 6.4.6.4. Inhoud van het verslag van de gelijkvormigheidscontrole voor huishoudelijke instal-
laties
a. Inlichtingen in het verslag
Het verslag dat volgt op het gelijkvormigheidscontrole van elke huishoudelijke elektrische installatie op laag-
spanning en op zeer lage spanning bedoeld in onderafdeling 6.4.6.1., bevat ten minste de identificatie-
inlichtingen, een algemene beschrijving van de aansluiting(en), van de aardelektrode, het resultaat van de
gelijkvormigheidscontrole van de overeenstemming met dit Boek en de eventuele inbreuken op bedoeld Boek.
Het herinnert bovendien aan enkele voorschriften van dit Boek.
```

### electrical-installations-book-1-v07-2026 p-9420e11e9923489a2fe94737 (context by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
b. Inhoud van het verslag van de gelijkvormigheidscontrole
b.1. Identificatie-inlichtingen
De identificatie-inlichtingen zijn de volgende in het verslag en de eventuele bijlagen:
a) de nodige middelen ter identificatie van het erkend organisme bedoeld in hoofdstuk 6.3.;
b) de identiteit van de agent-bezoeker van het erkend organisme;
c) naam, voornaam en adres van de eigenaar, beheerder of uitbater en EAN-code (indien beschikbaar) van
de installatie waarvoor de controle met het oog op de gelijkvormigheidscontrole, werd aangevraagd;
d) naam, voornaam, B.T.W.-nummer (indien van toepassing) van de persoon of personen verantwoordelijk
voor de uitvoering van het werk;
e) de benaming van de onderneming die de elektriciteit verdeelt;
f) het adres van de installatie die wordt gecontroleerd, alsook het type van de lokalen die door haar
worden bediend.
b.2. Algemene beschrijving van de aansluiting(en)
De algemene beschrijving van de aansluiting(en) vermeldt per aansluiting:
a) de nominale spanning van de installatie en de aard van de stroom;
b) de doorsnede van de voedingskabel van het hoofdbord;
c) de nominale waarde van de bescherming van de aansluiting;
d) het type van de algemene schakelaar.
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 206
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
```

### electrical-installations-book-1-v07-2026 p-e1d44f5b2d6926c1327c8f2a (context by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Afdeling 6.4.5. Controles door meting
Onderafdeling 6.4.5.1. Isolatiemeting
De waarde van de isolatieweerstand in  tussen de actieve delen onderling, evenals tussen de actieve delen en
de aarde, gemeten onder de testspanning, aangeduid in tabel 6.1., is voor iedere stroombaan met afgeschakel-
de gebruikstoestellen minimum gelijk aan 1000 maal de waarde in V van de voormelde testspanning.
De metingen worden uitgevoerd onder gelijkstroom en de daartoe gebruikte meettoestellen moeten de in de
hierna vermelde tabel opgegeven testspanning kunnen leveren onder een stroom van 1 mA tot 5 mA.
De metingen worden uitgevoerd door het organisme, erkend volgens hoofdstuk 6.3., en hebben betrekking op
de isolatieweerstand tussen elk van de actieve delen en de aarde. Het is toegelaten de metingen niet uit te
voeren:
 op meet- en regeltechnische installaties;
 op installaties op zeer lage spanning.
Tabel 6.1. Minimale isolatieweerstanden
Nominale spanning van de stroombaan Testspanning in Isolatieweerstand
(V) gelijkstroom (V) k
Zeer lage spanning, voor zover de stroom-
baan gevoed is d.m.v. een veiligheids- 250 250
transformator
Spanning  500 V met uitzondering van de
500 500
```

### electrical-installations-book-1-v07-2026 p-e98cfd09449485f6224d4dd7 (context by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
b.3. Beschrijving van de aardelektrode, de stroombanen en de bescherming ervan
Deze beschrijving vermeldt:
a) het type van de geïnstalleerde aardelektrode;
b) het aantal borden;
c) het aantal eindstroombanen.
b.4. Controle
Het verslag van de gelijkvormigheidscontrole moet de waarde van de spreidingsweerstand van de aard
elektrode vermelden alsook de waarde van het algemeen isolatieniveau. Het bevestigt de
overeenstemming tussen:
a) de geïnstalleerde differentieelstroombeschermingsinrichtingen en de waarde van de spreidingsweerstand
van de aardelektrode;
b) de geïnstalleerde beschermingsinrichtingen tegen overstroom en de doorsneden van de respectieve
stroombanen die ze beschermen;
c) de uitvoering van de elektrische installatie overeenkomstig de eendraadsschema’s en de
situatieplannen.
Het verslag van de gelijkvormigheidscontrole vermeldt ook de controle van vast of vast opgesteld materieel
(correcte keuze, installatie en samenbouw ter plaatse) en de controle van de continuïteit van de
equipotentiale verbindingen (hoofd- en bijkomende) en van de beschermingsgeleiders van de
contactdozen en van de vaste, vast opgestelde of verplaatsbare toestellen met vaste standplaats van
de klasse I.
```

### electrical-installations-book-1-v07-2026 p-c401ca455a5aeb77f903ac13 (cited by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
b.5. Inbreuken
Het verslag van de gelijkvormigheidscontrole vermeldt de eventuele inbreuken op het Boek 1 en de
eventuele stroombanen waarvoor het isolatieniveau onvoldoend is.
b.6. Besluiten
Indien de installatie conform is, bevestigt het verslag van de gelijkvormigheidscontrole dat de agent-
bezoeker het (de) eendraadsschema(‘s)- en situatieplan(en) voor gezien heeft getekend. Bovendien
vermeldt hij de datum waarop het in hoofdstuk 6.5. van het Boek 1 voorziene controlebezoek
uiterlijk moet plaatshebben.
b.7. Raadgevingen
Het verslag van de gelijkvormigheidscontrole herinnert aan de volgende voorschriften van het Boek 1:
a) de verplichting het verslag van de gelijkvormigheidscontrole te bewaren in het dossier van de
elektrische installatie;
b) de verplichting in het dossier elke wijziging aan de elektrische installatie te vermelden;
c) de verplichting de met het toezicht belaste ambtenaar van de Federale Overheidsdienst die Energie
onder zijn bevoegdheid heeft onmiddellijk in te lichten over elk ongeluk aan personen overkomen en
rechtstreeks of onrechtstreeks te wijten aan de aanwezigheid van elektriciteit.
Onderafdeling 6.4.6.5. Inhoud van het verslag voor de gelijkvormigheidscontrole voor niet huishoudelijke
installaties
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
```

### electrical-installations-book-1-v07-2026 p-9c0c09916c03c358777c4e58 (cited by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
vorm en de inhoud van het verslag.
Afdeling 6.4.7. Bijzondere gelijkvormigheidscontroles voor de ingebruikname
Onderafdeling 6.4.7.1. Elektrische machines en toestellen
In niet-huishoudelijke installaties worden de vaste machines en toestellen voor de ingebruikname onderworpen
aan een gelijkvormigheidscontrole die enkel betrekking heeft op de correcte keuze, installatie en samenbouw
ter plaatse.
Onderafdeling 6.4.7.2. Verplaatsbare, mobiele of tijdelijke installatie
Er bestaan twee categorieën van verplaatsbare, mobiele of tijdelijke installatie:
1° De verplaatsbare, mobiele of tijdelijke installatie met veranderlijke samenstelling, d.w.z. samengesteld uit
individuele elementen (stroomgeneratoren, schakel- en verdeelborden, elektrische leidingen, …). Ze moet
voor elke ingebruikname het voorwerp uitmaken van een gelijkvormigheidscontrole met de voorschriften van
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 207
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
dit Boek. Deze controle omhelst tevens de eventuele aansluitingselementen op het net. Voor de elektrische
machines en toestellen (stroomgeneratoren, …) die deel uitmaken van de verplaatsbare, mobiele of tijdelij-
ke installatie beperkt de gelijkvormigheidscontrole voor elke ingebruikname zich tot de correcte keuze,
installatie en samenbouw ter plaatse. Om redenen van dwingende bedrijfsvereisten, is het toegelaten voor
de niet-huishoudelijke installaties dat de gelijkvormigheidscontrole voor de ingebruikname niet wordt uitge-
voerd voor zover:
- de eigenaar, beheerder of uitbater van de elektrische installatie, alle maatregelen heeft getroffen om
```

### electrical-installations-book-1-v07-2026 p-e0546d94848dba600c772397 (context by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
ieder gevaar voor de personen en goederen te vermijden; en
- de ingebruikname en het gebruik gebeuren onder de volledige verantwoordelijkheid van de eigenaar,
beheerder of uitbater; en
- de uitbating van de elektrische installatie niet langer dan 48 uur duurt (maximum 2 dagen).
2°De verplaatsbare, mobiele of tijdelijke installatie met een vaste samenstelling, d.w.z. een enkel autonoom
geheel (kleine hanteerbare generator met contactdozen, een vaste generator op een voertuig,
werfketen, …) moet voor de ingebruikname bij het eerste gebruik het voorwerp uitmaken van een
gelijkvormigheidscontrole met de voorschriften van dit Boek.
Voor de stroomgeneratoren of wanneer het aansluitingspunt op het net van de verplaatsbare, mobiele of
tijdelijke installatie niet voorzien is van een aardingsaansluiting, moet de eventueel ter plaatse aan te brengen
aardverbinding in het kader van de bescherming tegen elektrische schokken door onrechtstreekse aanraking,
het voorwerp uitmaken van een gelijkvormigheidscontrole.
Onderafdeling 6.4.7.3. Wijziging of uitbreiding
Iedere belangrijke wijziging of belangrijke uitbreiding van een installatie op lage of zeer lage wissel-of gelijk-
spanning moet voor de ingebruikname van de genoemde wijziging of uitbreiding het voorwerp uitmaken van
een gelijkvormigheidscontrole met de voorschriften van dit Boek. Deze gelijkvormigheidscontrole beperkt zich
tot het bijgevoegde of gewijzigde gedeelte van de installatie.
In het geval van een niet-belangrijke wijziging of niet-belangrijke uitbreiding voor de niet-huishoudelijke
installaties, waarvoor geen gelijkvormigheidscontrole voor de ingebruikname dient plaats te vinden, vult de
installatieverantwoordelijke de schema’s, de plannen en de documenten zoals bepaald in afdeling 9.1.1. (pun-
```

### eu-clp-regulation-1272-2008 p-1a21edf7b5fa8e75da6b83c2 (context by lk-aebc5490-a48b-4a34-ab57-b665cdd6592d)

```text
Artikel 16
Indeling van stoffen die in de inventaris van indelingen en etiketteringen zijn opgenomen
1. Fabrikanten en importeurs mogen een stof anders indelen dan in de inventaris van indelingen en etiketteringen is gebeurd, mits zij bij de kennisgeving overeenkomstig artikel 40 de redenen voor de indeling aan het Agentschap meedelen.
2. Lid 1 is niet van toepassing als de in de inventaris van indelingen en etiketteringen opgenomen indeling een geharmoniseerde indeling is die in bijlage VI, deel 3, is opgenomen.
TITEL III
VOORLICHTING OVER DE GEVAREN VIA HET ETIKET
HOOFDSTUK 1
Inhoud van het etiket
```

### eu-clp-regulation-1272-2008 p-01b63d64d35d06bd826c7a10 (cited by lk-aebc5490-a48b-4a34-ab57-b665cdd6592d)

```text
Artikel 17
Algemene voorschriften
1. Als gevaarlijk ingedeelde stoffen en mengsels die zijn verpakt, worden van een etiket voorzien dat de volgende elementen bevat:
a) de naam, het adres en het telefoonnummer van de leverancier(s);
b) de nominale hoeveelheid van de stof of het mengsel in de aan het publiek aangeboden verpakking, tenzij die hoeveelheid elders op de verpakking wordt vermeld;
c) productidentificaties zoals vermeld in artikel 18;
d) indien toepasselijk, gevarenpictogrammen overeenkomstig artikel 19;
e) indien toepasselijk, signaalwoorden overeenkomstig artikel 20;
f) indien toepasselijk, gevarenaanduidingen overeenkomstig artikel 21;
g) indien toepasselijk, de toepasselijke veiligheidsaanbevelingen overeenkomstig artikel 22;
h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25.
2. Het etiket wordt gesteld in de officiële taal of talen van de lidstaat (lidstaten) waar de stof of het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
Leveranciers mogen op het etiket meer talen gebruiken dan door de lidstaten wordt vereist, mits in alle gebruikte talen dezelfde gegevens worden vermeld.
```

### eu-clp-regulation-1272-2008 p-70db84ea2d270ae6b5a8764b (context by lk-aebc5490-a48b-4a34-ab57-b665cdd6592d)

```text
Artikel 18
Productidentificaties
1. Het etiket bevat gegevens aan de hand waarvan de stof of het mengsel kan worden geïdentificeerd (hierna „productidentificaties” genoemd).
Voor de identificatie van de stof of het mengsel wordt dezelfde term gebruikt als in het veiligheidsinformatieblad dat wordt opgesteld overeenkomstig artikel 31 van Verordening (EG) nr. 1907/2006 (hierna „veiligheidsinformatieblad” genoemd), onverminderd artikel 17, lid 2, van deze verordening.
2. De productidentificatie van een stof bestaat ten minste uit het volgende:
a) indien de stof in bijlage VI, deel 3, is opgenomen, een naam en een identificatienummer zoals aldaar vermeld;
b) indien de stof niet in bijlage VI, deel 3, is opgenomen, maar wel in de inventaris van indelingen en etiketteringen, een naam en een identificatienummer zoals aldaar vermeld;
c) indien de stof noch in bijlage VI, deel 3, noch in de inventaris van indelingen en etiketteringen is opgenomen, het door de CAS toegekende nummer, hierna „CAS-nummer” genoemd, en de naam volgens de nomenclatuur van de IUPAC, hierna „IUPAC-nomenclatuur” genoemd, of het CAS-nummer en een andere internationale chemische naam of namen; of
d) indien er geen CAS-nummer beschikbaar is, de naam volgens de IUPAC-nomenclatuur of een andere internationale chemische naam of namen.
Indien de naam volgens de IUPAC-nomenclatuur meer dan 100 tekens lang is, mag een van de andere namen worden gebruikt (gangbare naam, handelsnaam, afkorting) als bedoeld in sectie 2.1.2 van bijlage VI van Verordening (EG) nr. 1907/2006, mits in de kennisgeving overeenkomstig artikel 40 de naam volgens de IUPAC-nomenclatuur en de gebruikte andere naam worden vermeld.
3. De productidentificatie van een mengsel bestaat uit:
a) de handelsnaam of de benaming van het mengsel, en
b) de identiteit van alle stoffen in het mengsel die bijdragen tot de indeling van het mengsel wat betreft acute toxiciteit, huidcorrosie of ernstig oogletsel, mutageniteit in geslachtscellen, kankerverwekkendheid, voortplantingstoxiciteit, sensibilisatie van de luchtwegen of de huid, specifieke doelorgaantoxiciteit (STOT) of aspiratiegevaar.
Indien op grond van het bepaalde onder b) een groot aantal chemische namen zou moeten worden vermeld, kan met vier chemische namen worden volstaan, tenzij meer dan vier namen nodig zijn om de aard en de ernst van de gevaren aan te geven.
Vermeld worden de chemische namen van de stoffen die in eerste instantie aanleiding geven tot de belangrijkste gezondheidsgevaren waarop de indeling en de gekozen bijbehorende gevarenaanduidingen gebaseerd zijn.
```

### eu-clp-regulation-1272-2008 p-5e823a935fd3f5fe7d933645 (context by lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f)

```text
Veiligheidsaanbevelingen i.v.m. reactie | P302 + P335 + P334 P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag
Veiligheidsaanbevelingen i.v.m. verwijdering
▼B
2.10.4. Aanvullende overwegingen bij de indeling
2.10.4.1. De indelingsprocedure voor pyrofore vaste stoffen hoeft niet te worden toegepast wanneer de ervaring met de vervaardiging of verwerking uitwijst dat een stof of mengsel bij blootstelling aan lucht bij normale temperaturen niet spontaan ontbrandt (dat wil zeggen dat bekend is dat de stof bij kamertemperatuur langdurig (verscheidene dagen) stabiel is).
2.11. Voor zelfverhitting vatbare stoffen en mengsels
2.11.1. Definitie
2.11.1.1. Onder „voor zelfverhitting vatbare stoffen en mengsels” worden verstaan vloeibare of vaste stoffen of mengsels, met uitzondering van pyrofore vloeistoffen en pyrofore vaste stoffen, die bij blootstelling aan lucht zonder toevoer van energie voor zelfverhitting vatbaar zijn; deze stoffen en mengsels verschillen van pyrofore vloeistoffen en pyrofore vaste stoffen doordat zij slechts in grote hoeveelheden (verscheidene kilogrammen) en na lange tijdsduur (uren of dagen) ontbranden.
▼M2
2.11.1.2. Zelfverhitting van een stof of mengsel is een proces waarbij door de geleidelijke reactie van die stof of dat mengsel met zuurstof (uit de lucht) warmteontwikkeling plaatsvindt. Indien de warmte sneller geproduceerd wordt dan zij wordt afgevoerd, stijgt de temperatuur van de stof of het mengsel, waardoor na zekere tijd zelfontsteking en verbranding kunnen optreden.
▼B
2.11.2. Indelingscriteria
2.11.2.1. Stoffen en mengsels worden ingedeeld als voor zelfverhitting vatbare stoffen of mengsels van deze klasse als bij de tests in de ►M4 UN RTDG ◄ , Manual of Tests and Criteria, deel III, onderafdeling 33.3.1.6:
a) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 25 mm bij 140 oC;
b) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een negatief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 120 oC en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 3 m3;
c) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een test met een kubusvormig monster met een ribbe van 100 mm bij 100 oC levert een negatief resultaat op en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 450 liter;
d) een test met een kubusvormig monster met een ribbe van 100 mm bij 140 oC levert een positief resultaat op en een test met een kubusvormig monster met een ribbe van 100 mm bij 100 oC levert een positief resultaat op.
2.11.2.2. Voor zelfverhitting vatbare stoffen en mengsels worden in een van de twee categorieën van deze klasse ingedeeld als het resultaat van de tests die overeenkomstig testmethode N.4 in deel III, onderafdeling 33.3.1.6, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria worden verricht, aan de criteria in tabel 2.11.1 beantwoordt.
Tabel 2.11.1.
```

### eu-clp-regulation-1272-2008 p-e572a08f56d58ff7b4922165 (cited by lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f)

```text
Stoffen en mengsels die voor zelfverhitting vatbaar zijn
Categorie | Criteria
1 | Een test met een kubusvormig monster met een ribbe van 25 mm bij 140 oC levert een positief resultaat op.
2 | a) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een test met een kubusvormig monster met een ribbe van 25 mm bij 140 oC levert een negatief resultaat op en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 3 m3; of b) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een test met een kubusvormig monster met een ribbe van 25 mm bij 140 oC levert een negatief resultaat op, een positief resultaat wordt verkregen met een kubusvormig monster met en ribbe van 100 mm bij 120 oC en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 450 liter; of c) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een negatief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 25 mm bij 140 oC en een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 100 oC;
Noot:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of opslag wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, wordt de stof ook in de nieuwe vorm getest.
2.11.2.3. Stoffen en mengsels waarvan de zelfontbrandingstemperatuur voor een volume van 27 m3 hoger is dan 50 oC, worden niet ingedeeld als voor zelfverhitting vatbare stoffen of mengsels.
2.11.2.4. Stoffen en mengsels waarvan de zelfontbrandingstemperatuur voor een volume van 450 liter hoger is dan 50 oC, worden niet ingedeeld in categorie 1 van deze klasse.
2.11.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.11.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.11.2.
Etiketteringselementen voor stoffen en mengsels die voor zelfverhitting vatbaar zijn
Indeling | Categorie 1 | Categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | H251: Vatbaar voor zelfverhitting; kan vlam vatten | H252: In grote hoeveelheden vatbaar voor zelfverhitting; kan vlam vatten
Veiligheidsaanbevelingen i.v.m. preventie | P235 P280 | P235 P280
Veiligheidsaanbevelingen i.v.m. reactie
Veiligheidsaanbevelingen i.v.m. opslag | P407 P413 P420 | P407 P413 P420
```

### eu-clp-regulation-1272-2008 p-6979a9eddc18bf274a27c971 (context by lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f)

```text
Veiligheidsaanbevelingen i.v.m. verwijdering
▼B
2.11.4. Aanvullende overwegingen bij de indeling
2.11.4.1. Zie figuur 2.11.1 voor een gedetailleerd stroomschema van de indeling, waarin is aangegeven welke tests voor de verschillende categorieën moeten worden verricht.
2.11.4.2. De indelingsprocedure voor stoffen en mengsels die voor zelfverhitting vatbaar zijn, hoeft niet te worden toegepast als de resultaten van een screeningtest afdoende getoetst kunnen worden aan de indelingstest en een passende veiligheidsmarge wordt toegepast. Voorbeelden van screeningtests zijn:
a) de test met de Grewer-oven (VDI guideline 2263, deel 1, 1990, Test methods for the Determination of the Safety Characteristics of Dusts) met een begintemperatuur van 80 K boven de referentietemperatuur voor een volume van 1 l;
b) de screeningtest voor bulkpoeder (N. Gibson, D.J Harper en R. Rogers, Evaluation of the fire and explosion risks in drying powders, Plant Operations Progress, 4 (3), 181-189, 1985) met een begintemperatuur van 60 K boven de referentietemperatuur voor een volume van 1 l.
Figuur 2.11.1
Figuur voor zelfverhitting vatbare stoffen en mengsels
[image: image]
Tekst van het beeld
STOF/MENGSEL
Ontstaat gevaarlijke zelfverhitting bij een test met een
kubusvormig monster met een ribbe van 100 mm bij 140 °C?
NEE
NIET INGEDEELD
JA
Ontstaat gevaarlijke zelfverhitting bij een test met een
kubusvormig monster met een ribbe van 25 mm bij 140 °C?
JA
```

### eu-clp-regulation-1272-2008 p-ef12c4e7bbed36a5c72d6f8a (context by lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00)

```text
Categorie 1
Gevaar
NEE
Is de stof/het mengsel verpakt in meer dan 3 m3?
JA
Categorie 2
Waarschuwing
NEE
Ontstaat gevaarlijke zelfverhitting bij een test met een
kubusvormig monster met een ribbe van 100 mm bij 120 °C?
NEE
NIET INGEDEELD
JA
Is de stof/het mengsel verpakt in een volume van meer dan
450 liter?
JA
Catégorie 2
Waarschuwing
NEE
Ontstaat gevaarlijke zelfverhitting bij een test met een
```

### eu-clp-regulation-1272-2008 p-123eb55f38a8f8051976a6b6 (cited by lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00)

```text
kubusvormig monster met een ribbe van 100 mm bij 100°?
JA
Catégorie 2
Waarschuwing
NEE
NIET INGEDEELD
2.12. Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen
2.12.1. Definitie
Onder „stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen” worden verstaan vaste of vloeibare stoffen en mengsels die door interactie met water spontaan kunnen ontvlammen of ontvlambare gassen kunnen ontwikkelen in gevaarlijke hoeveelheden.
2.12.2. Indelingscriteria
2.12.2.1. Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen, worden overeenkomstig tabel 2.12.1 in een van de drie categorieën van deze klasse ingedeeld aan de hand van test N.5 in deel III, onderafdeling 33.4.1.4, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
▼M19
Tabel 2.12.1
Criteria voor stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen
Categorie | Criteria
1 | Stoffen en mengsels die bij kamertemperatuur heftig met water reageren waarbij het geproduceerde gas gewoonlijk spontaan ontbrandt, of die bij kamertemperatuur gemakkelijk met water reageren waarbij de gasontwikkeling per minuut ten minste 10 liter ontvlambaar gas per kilo stof bedraagt.
2 | Stoffen en mengsels die bij kamertemperatuur gemakkelijk met water reageren waarbij de maximale gasontwikkeling per uur ten minste 20 liter ontvlambaar gas per kilo stof bedraagt, en die niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die bij kamertemperatuur langzaam met water reageren waarbij de maximale gasontwikkeling per uur ten minste 1 liter ontvlambaar gas per kilo stof bedraagt, en die niet aan de criteria voor categorie 1 of 2 voldoen.
Noot:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of vervoer wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, moet de stof ook in de nieuwe vorm worden getest.
```

### eu-clp-regulation-1272-2008 p-762b88507dd5e0fa3df7ab2a (context by lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00)

```text
▼B
2.12.2.2. Stoffen en mengsels worden ingedeeld als stoffen of mengsels die in contact met water ontvlambare gassen ontwikkelen, als bij een stap van de testprocedure zelfontbranding optreedt.
2.12.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.12.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.12.2.
Etiketteringselementen voor stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H260: In contact met water komen ontvlambare gassen vrij die spontaan kunnen ontbranden | H261: In contact met water komen ontvlambare gassen vrij | H261: In contact met water komen ontvlambare gassen vrij
Veiligheidsaanbevelingen i.v.m. preventie | P223 P231 + P232 P280 | P223 P231 + P232 P280 | P231 + P232 P280
Veiligheidsaanbevelingen i.v.m. reactie | P302 + P335 + P334 P370 + P378 | P302 + P335 + P334 P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P402 + P404 | P402 + P404 | P402 + P404
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.12.4. Aanvullende overwegingen bij de indeling
2.12.4.1. De indelingsprocedure voor deze klasse hoeft niet te worden toegepast als:
a) de chemische structuur van de stof of het mengsel geen metalen of metalloïden bevat; of
b) de ervaring met de vervaardiging of verwerking uitwijst dat de stof of het mengsel niet met water reageert (de stof is bijvoorbeeld met water vervaardigd of gereinigd); of
```

### eu-clp-regulation-1272-2008 p-2a56ff8fe43e2b4a656e3d66 (context by lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01)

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

### eu-clp-regulation-1272-2008 p-7335a09750685a3b206c495c (cited by lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01, lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02)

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

### eu-clp-regulation-1272-2008 p-c8aedc3091adc5e3fb52947f (cited by lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01, lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02)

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

### eu-clp-regulation-1272-2008 p-aa26902f8ad12e68300d6829 (context by lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02, lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04)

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

### eu-clp-regulation-1272-2008 p-98d75ac565ee3794e32b435b (cited by lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04)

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

### eu-clp-regulation-1272-2008 p-58e21344c233abde8bba2a84 (context by lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04)

```text
g) organische peroxiden die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, geen reactie vertonen bij verwarming onder opsluiting en geen explosief vermogen bezitten, worden, mits zij thermisch stabiel zijn (SADT van 60 oC of hoger voor een verpakking van 50 kg) ( 11 ) en, voor vloeibare mengsels, een verdunningsmiddel met een kookpunt van ten minste 150 oC voor desensibilisatie wordt gebruikt, ingedeeld als organisch peroxide van TYPE G. Indien het organische peroxide niet thermisch stabiel is of een verdunningsmiddel met een kookpunt van minder dan 150 oC voor desensibilisatie wordt gebruikt, wordt het organische peroxide ingedeeld als organisch peroxide van TYPE F.
Wanneer de test in verpakte vorm wordt uitgevoerd en de verpakking wordt gewijzigd, wordt een nieuwe test uitgevoerd wanneer geoordeeld wordt dat de wijziging van de verpakking gevolgen heeft voor de uitkomst van de test.
2.15.2.3. Criteria voor temperatuurregeling
De volgende organische peroxiden worden aan temperatuurregeling onderworpen:
a) organische peroxiden van de typen B en C met een Sadt ≤ 50o C;
b) organische peroxiden van type D met een Sadt ≤ 50o C die bij verwarming onder opsluiting een matige reactie vertonen ( 12 ) of met een Sadt ≤ 45o C die bij verwarming onder opsluiting een geringe of geen reactie vertonen; en tevens
c) organische peroxiden van de typen E en F met een Sadt ≤ 45o C.
Deel II, afdeling 28, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria bevat testmethoden voor het bepalen van de Sadt en het afleiden van de controletemperatuur en de kritieke temperatuur. De gekozen test wordt verricht op een wijze die representatief is voor de omvang en de materialen van de verpakking.
2.15.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.15.1 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.15.1.
Etiketteringselementen voor organische peroxiden
Indeling | Type A | Type B | Type C & D | Type E & F | Type G
GHS-pictogrammen | [image: image] | [image: image] | [image: image] | [image: image] | Aan deze gevarencategorie zijn geen etiketteringselementen toegewezen
Signaalwoord | Gevaar | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H240: Ontploffingsgevaar bij verwarming | H241: Brand- of ontploffingsgevaar bij verwarming | H242: Brandgevaar bij verwarming | H242: Brandgevaar bij verwarming
Veiligheidsaanbevelingen i.v.m. preventie | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280
Veiligheidsaanbevelingen i.v.m. reactie | P370 + P372 + P380 + P373 | P370 + P380 + P375 [+ P378] (1) | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P403 P410 P411 P420 | P403 P410 P411 P420 | P403 P410 P411 P420 | P403 P410 P411 P420
```

### eu-clp-regulation-1272-2008 p-e66a61eb316ee406657dae84 (context by lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06)

```text
2.16.2. Indelingscriteria
2.16.2.1. Voor metalen bijtende stoffen en mengsels worden overeenkomstig Tabel 2.16.1 in de enige categorie van deze klasse ingedeeld aan de hand van de test in deel III, onderafdeling 37.4, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
Tabel 2.16.1.
Criteria voor stoffen en mengsels die bijtend zijn voor metalen
Categorie | Criteria
1 | Corrosiesnelheid op oppervlakken van staal of aluminium overschrijdt 6,25 mm per jaar bij een testtemperatuur van 55 oC wanneer beide materialen worden getest.
Noot:
Wanneer uit de eerste test op staal of aluminium blijkt dat de stof of het mengsel bijtend is, hoeft de test op het andere materiaal niet te worden uitgevoerd.
2.16.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.16.2 vermelde etiketteringselementen gebruikt.
Tabel 2.16.2.
Etiketteringselementen voor stoffen en mengsels die bijtend zijn voor metalen
Indeling | categorie 1
GHS-pictogram | [image: image]
Signaalwoord: | Waarschuwing
Gevarenaanduiding | H290: Kan bijtend zijn voor metalen
Voorzorgsmaatregelen i.v.m. reactie | P234
Voorzorgsmaatregelen i.v.m. reactie | P390
Voorzorgsmaatregelen i.v.m. opslag | P406
Voorzorgsmaatregelen i.v.m. reactie
```

### eu-clp-regulation-1272-2008 p-01ada545e75ab6959d61d9e9 (cited by lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06, lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07)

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

### eu-clp-regulation-1272-2008 p-8fe3897055308980fe61eea9 (cited by lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06, lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07)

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

### eu-clp-regulation-1272-2008 p-2372e2f90b6ff4e88ff1d0c6 (context by lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07)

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

### eu-clp-regulation-1272-2008 p-a18ed797936fc5af00a04180 (context by lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07, lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08)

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

### eu-clp-regulation-1272-2008 p-c1e30e797e163324d3d4bc06 (context by lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08)

```text
[image: image]
Tekst van het beeld
AC ≥ 60 kg/min maar &lt; 140 kg/min
Categorie 4
Categorie 3
Categorie 2
AC &lt; 60 kg/min
Waarschuwing
Ja
Nee
AC ≥ 140 kg/min maar&lt; 300 kg/min
Nee
Waarschuwing
Gevaar
Gevaar
Categorie 1
Ja
Ja
Ja
AC ≥ 300 kg/min maar &lt; 1 200 kg/min
```

### eu-clp-regulation-1272-2008 p-53729d3a4c72322de6127b47 (cited by lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08)

```text
Nee
Nee
2.17.4.1. | De indelingsprocedure voor ongevoelig gemaakte ontplofbare stoffen is niet van toepassing als: a) de stoffen of mengsels geen ontplofbare stoffen volgens de criteria van afdeling 2.1 bevatten, of b) de exotherme ontledingsenergie lager is dan 300 J/g.
2.17.4.2. | De exotherme ontledingsenergie wordt bepaald met gebruikmaking van de reeds ongevoelig gemaakte ontplofbare stof (d.w.z. het homogene vaste of vloeibare mengsel dat wordt gevormd door de ontplofbare stof en de stof die wordt of stoffen die worden gebruikt om de explosieve eigenschappen van de stof te onderdrukken). De exotherme ontledingsenergie kan worden geschat met een geschikte calorimetrische techniek (zie deel 20, onderafdeling 20.3.3.3, van deel II van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria).
▼B
3. DEEL 3: GEZONDHEIDSGEVAREN
3.1. Acute toxiciteit
3.1.1. Definities
▼M19
3.1.1.1. Acute toxiciteit houdt in dat de stof of het mengsel bij eenmalige of kortstondige blootstelling via de mond, huid, of luchtwegen zeer schadelijk is voor de gezondheid (d.w.z. dodelijk).
▼B
3.1.1.2. De gevarenklasse acute toxiciteit is onderverdeeld in:
— acute orale toxiciteit;
— acute dermale toxiciteit;
— acute toxiciteit bij inademing.
3.1.2. Criteria voor de indeling van stoffen als acuut toxisch
▼M19
3.1.2.1. Stoffen kunnen overeenkomstig de numerieke criteria in de onderstaande tabel op basis van hun acute toxiciteit bij orale of dermale blootstelling of bij inademing in een van de vier gevarencategorieën worden ingedeeld. De acute toxiciteit wordt uitgedrukt in een (approximatieve) LD50-waarde (oraal, dermaal) of LC50-waarde (inademing), dan wel in een ATE-waarde (acute toxiciteitsschattingen). Hoewel sommige in-vivomethoden LD50/LC50-waarden direct bepalen, wordt bij nieuwere in-vivomethoden (e.g. met gebruikmaking van minder dieren) rekening gehouden met andere indicatoren van acute toxiciteit, zoals significante klinische tekenen van toxiciteit, die als referentie worden gebruikt om de gevarencategorie vast te stellen. De noten waarnaar in tabel 3.1.1 wordt verwezen, volgen na de tabel.
Tabel 3.1.1
Waarden van acute toxiciteitsschattingen en criteria voor gevarencategorieën van acute toxiciteit
```

### eu-clp-regulation-1272-2008 p-924d622110d8cc3fc69d64a1 (context by lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08)

```text
▼M2
Blootstellingsroute | Categorie 1 | Categorie 2 | Categorie 3 | Categorie 4
Oraal (mg/kg lichaamsgewicht) | ATE ≤ 5 | 5 < ATE ≤ 50 | 50 < ATE ≤ 300 | 300 < ATE ≤ 2 000
Zie: | noot a) noot b)
Dermaal (mg/kg lichaamsgewicht) | ATE ≤ 50 | 50 < ATE ≤ 200 | 200 < ATE ≤ 1 000 | 1 000 < ATE ≤ 2 000
Zie: | noot a) noot b)
Gassen (ppmV (1)) | ATE ≤ 100 | 100 < ATE ≤ 500 | 500 < ATE ≤ 2 500 | 2 500 < ATE ≤ 20 000
Zie: | noot a) noot b) noot c)
Dampen (mg/l) | ATE ≤ 0,5 | 0,5 < ATE ≤ 2,0 | 2,0 < ATE ≤ 10,0 | 10,0 < ATE ≤ 20,0
Zie: | noot a) noot b) noot c) noot d)
Stofdeeltjes en nevels (mg/l) | ATE ≤ 0,05 | 0,05 < ATE ≤ 0,5 | 0,5 < ATE ≤ 1,0 | 1,0 < ATE ≤ 5,0
zie | noot a) noot b) noot c)
(1) Gasconcentraties worden uitgedrukt in volumedelen per miljoen (ppmV).
Noten bij tabel 3.1.1:
a) De acute toxiciteitsschatting (ATE) voor de indeling van een stof wordt gebaseerd op de LD50/LC50-waarde, indien beschikbaar.
b) De acute toxiciteitsschatting (ATE) voor de indeling van een stof in een mengsel wordt gebaseerd op:
— de LD50/LC50-waarde, indien beschikbaar,
— de conversiewaarde in tabel 3.1.2 voor de resultaten van een test naar het toxische bereik, of
— de conversiewaarde in tabel 3.1.2 voor een indelingscategorie.
▼M4
```

### brussels-public-road-code-2024 p-13809dd6c3e77781282c85be (context by lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 22. De motorvoertuigen moeten zodanig afgewerkt en onderhouden zijn en bestuurd worden dat zij de veiligheid van het verkeer niet hinderen of de andere weggebruikers geen ongemak aandoen. Daartoe is het verboden:
1° op abnormale wijze olie of brandstoffen op de openbare weg te laten vallen;
2° door lawaai het publiek ongemak aan te doen of dieren te doen schrikken; in geen geval mag het geluidsniveau de grenswaarden overschrijden die vastgesteld zijn door de technische reglementen van de auto's of van de bromfietsen en motorfietsen;
3° behoudens de voorbijgaande uitlatingen van rook veroorzaakt door het aanzetten van de motor of het gebruik van de gangwissel van de voertuigen, rook te ontwikkelen die de grenswaarden overschrijdt die vastgesteld zijn door het technisch reglement van de auto's;
4° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het technische reglement van de auto's.
Afdeling 2. - Banden
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-880abcc80da75f93798b6a94 (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 11. Er wordt stapvoets gereden:
1° in schoolstraten;
2° in voetgangerszones;
3° in speelstraten;
4° in erven;
5° bij het voorbijrijden van een voetganger waarbij de minimumafstand, vermeld in artikel 34, § 2, eerste en tweede lid, van het koninklijk besluit van 3 juni 2024, niet kan worden nageleefd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-687b9e156e44b1b8bedb8d59 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 12. § 1. De snelheid is volgens de aard van het voertuig beperkt tot:
1° 100 km/u, voor autocars die uitgerust zijn met een snelheidsbegrenzer tot 100 km/u en waarvan alle zitplaatsen zijn uitgerust met een veiligheidsgordel;
2° 90 km/u, voor voertuigen en slepen met een maximale toegelaten massa van meer dan 3,5 ton en voor autobussen;
3° 45 km/u voor de bromfietsen klasse B;
4° 25 km/u voor de bromfietsen klasse A en de gemotoriseerde voortbewegingstoestellen;
5° de grens, vermeld in het koninklijk besluit van 15 maart 1968, of, als die grens ontbreekt, tot 40 km/u voor de voertuigen met cushionbanden, met elastische of onbuigzame banden, en voor de voertuigen die naar bouw en oorsprong niet met een ophanging zijn uitgerust.
Als een verkeersbord een hogere snelheid toelaat, blijven de snelheidsbeperkingen, vermeld in het eerste lid, van toepassing.
§ 2. De snelheid is beperkt tot 25 km/u:
1° voor voertuigen die een noodkoppeling of alleen de hulpkoppeling gebruiken;
2° voor de voertuigen, vermeld in artikel 40, § 2, van het koninklijk besluit van 3 juni 2024, als ze meer dan één voertuig trekken.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-003eca83c7e198d963db56df (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 13. Als een motorfietser sneller rijdt tussen twee rijstroken of files dan de voertuigen die stoppen of traag rijden in die rijstroken of files, rijdt de motorfietser niet sneller dan 50 km/u en is het snelheidsverschil tussen de motorfietser en de voertuigen die zich in die rijstroken of files bevinden, niet meer dan 20 km/u.
Afdeling 3. - Parkeren met beperkte parkeertijd, betalend parkeren en parkeren op voorbehouden plaatsen
Onderafdeling 1. - Parkeren met beperkte parkeertijd
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-dea17de37332e2a51b18339c (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 46. De aanhangwagens die worden getrokken door een fiets en worden gebruikt in het kader van pilootprojecten voor het goederenvervoer, mogen een breedte hebben van maximaal 1,20 meter.
Afdeling 2. - Voertuigen voor toezicht, controle en onderhoud van het wegennet
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-0b92dc41e6055b2e204862a2 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Afdeling 3. - Prioritaire voertuigen en voertuigen van bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-65e16fc07833258e45481ac0 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 48. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken.
```

### public-road-code-royal-decree-2024 p-73f066c1e4f190a0d71b46f1 (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 39.Gedrag tegenover georganiseerde groepen weggebruikers.
§ 1. Het is de bestuurder verboden te breken door een georganiseerde groep van weggebruikers, zoals een rij scholieren, een op mars zijnde militaire kolonne, een stoet of samenkomst naar aanleiding van een [1 cultureel, sportief of toeristisch]1 evenement.
§ 2. [1 Elke weggebruiker moet onmiddellijk uitwijken, de rijbaan zo ver als mogelijk vrijmaken en stoppen:
1° bij het naderen van het openingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden, dat een wedstrijdkaravaan of een publiciteitskaravaan met een rode vlag aankondigt;
2° bij het naderen van de renner of de groep renners die aan een wielerwedstrijd deelnemen;
3° bij het naderen van het voertuig of de voertuigen van een wedstrijdkaravaan of een publiciteitskaravaan, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden.
De bestuurders moeten blijven staan tot dat het sluitingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alleterreinwedstrijden, dat het einde van de wedstrijdkaravaan of de publiciteitskaravaan met een groene vlag aankondigt, gepasseerd is. Het normale verkeer is dan terug toegelaten.]1
----------
(1)<KB 2026-06-30/09, art. 24, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-4dc1c75a2f5f2ae36dd0d734 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 40.Slepen.
§ 1. Een rijwiel, een motorvoertuig en een gespan mogen slechts één enkel voertuig trekken.
Evenwel:
1° een motorfiets met zijspanwagen mag alleen een aanhangwagen trekken indien het zijspanwiel uitgerust is met een rem;
2° een takelwagen mag een trekkend voertuig met oplegger trekken, uitsluitend [1 met het oog op een herstelling]1.
§ 2. Paragraaf 1 geldt niet voor de hierna genoemde voertuigen:
1° slepen van [1 foorvoertuigen]1, woonwagens inbegrepen;
2° slepen van voertuigen die door aannemers van werken worden gebruikt en rijden hetzij tussen hun standplaats en de werf, hetzij van de ene werf naar de andere;
3° slepen van landbouwvoertuigen die rijden binnen een straal van 25 km van de hoeve;
4° toeristische [1 miniatuurtreinen]1 mits de exploitatie ervan, door de gemeenteoverheid als "openbare ontspanning" wordt toegelaten en zij voldoen aan de voorschriften van de gemeentelijke machtiging;
5° slepen van publiciteitsmaterieel;
6° slepen van folkloristische voertuigen;
7° slepen van voertuigen van de politie of de krijgsmacht, als de bepaling onder paragraaf 1 onverenigbaar is met de aard of met de tijdelijke of vaste aanwending van het voertuig.
De totale lengte van de slepen mag niet meer dan 25 m bedragen, behalve voor de voertuigen van de krijgsmacht.
§ 3. Het is verboden een motorvoertuig te slepen behalve indien dit voertuig zich niet meer op eigen kracht kan verplaatsen of niet meer alle veiligheidswaarborgen biedt.
§ 4. Mogen slechts door de bestuurders van auto's worden gebruikt in geval van overmacht en uitsluitend om het voertuig tot op de plaats van herstelling te brengen:
1° de hulpkoppeling alleen voor een aanhangwagen waarvan de hoofdkoppeling of de bevestiging ervan niet meer de vereiste veiligheid biedt;
2° de noodkoppeling voor een auto of een vierwieler met motor die zich niet meer op eigen kracht kan verplaatsen of die niet alle veiligheidswaarborgen biedt.
§ 5. Zodra de afstand tussen de voorkant van een getrokken voertuig en de achterkant van het trekkend voertuig groter is dan 3 m, moet de koppeling gesignaleerd worden:
1° als het voertuig niet moet verlicht zijn: door een rode lap;
```

### public-road-code-royal-decree-2024 p-61227a9f347460675afb0e99 (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
2° als het voertuig moet verlicht zijn: door een van de zijkant zichtbaar oranje-geel licht, tenzij de koppeling verlicht is.
----------
(1)<KB 2026-06-30/09, art. 25, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 4. - Zitplaatsen en veiligheidsuitrusting.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a164929194ad5925de1c17d5 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 49. De bepalingen, vermeld in artikel 30 tot en met 34 en artikel 43, zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-cc9d0a9dc66e79cdca0c12f4 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 50. De bepalingen, vermeld in artikel 8 tot en met 13, zijn niet van toepassing op de bevoegde personen als hun opdracht het rechtvaardigt.
Afdeling 4. - Experimenten
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-f7cce2f204ad4694d0ea1408 (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 51. De Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, kunnen ieder wat hem of haar betreft, in het kader van experimenten of pilootprojecten, bij wijze van uitzondering, onder de voorwaarden die ze vaststellen en beperkt in de tijd, afwijkingen toestaan op de bepalingen van dit besluit.
HOOFDSTUK 7. - Verkeerstekens
Afdeling 1. - Algemene bepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-c3f1947af061f67c2e1e7d7f (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
- Om de coherentie te waarborgen tussen het federale regelgevende kader en het Vlaams verkeersreglement, en om rechtsonzekerheid te vermijden die zou ontstaan door een uiteenlopende inwerkingtreding, is het aangewezen de datum van inwerkingtreding van het Vlaams verkeersreglement overeenkomstig aan te passen aan het uitstel van de inwerkingtreding van het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg tot 1 juni 2027.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit, Openbare Werken, Havens en Sport.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-e76976572aeebbd8240d5fb6 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
ART 1. (vanaf 2026-07-20)
In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-11487f03f7ac0f1d22812b56 (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748, lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
ART 2. (vanaf 2026-07-20)
De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor de weggebonden mobiliteit en het weggebonden transport, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### public-road-code-royal-decree-2024 p-bfbcceeb26912ed24f025c9f (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 85.Overgangsbepalingen.
§ 1. De verkeerstekens bedoeld in het koninklijk besluit van 1 december 1975 betreffende de politie over het wegverkeer en het gebruik van de openbare weg worden tot 1 januari 2045 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
§ 2. [1 In afwijking van § 1, de verkeersborden F17, F18 en de wegmarkeringen die overeenstemmen met de artikelen 72.5 en 72.6 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, behouden hun betekenis tot 1 juni 2030. De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busbanen tot 1 juni 2030, ook wanneer dit niet is vermeld op het bord dat de busbaan aanduidt.]1
§ 3. In afwijking van § 1, de verkeersborden F111 en F113 met een zonale geldigheid of met de vermelding "Fietsstraat" die overeenstemmen met het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, worden tot 1 januari 2035 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
----------
(1)<KB 2026-06-30/09, art. 57, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-72333dac1a20a6467933c6d7 (cited by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 86.Inwerkingtreding.
Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<KB 2026-06-30/09, art. 58, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-ddaf971596f2871fb3751c4a (context by lk-ec4f6e84-7a33-4b69-98a8-d7440ad4c748)

```text
Art. 87. Uitvoeringsbepaling.
De minister bevoegd voor het Wegverkeer is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1.
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108931)
Gewijzigd bij :
<KB 2026-06-30/09, art. 60, 002; Inwerkingtreding : 16-07-2026> Art. N2.
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108943)
Gewijzigd bij :
<KB 2026-06-30/09, art. 60, 002; Inwerkingtreding : 16-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-408546f03c1f8cc302c87c54 (context by lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 29. Voertuigen die gevaarlijke goederen, met uitsluiting van nucleaire stoffen, explosieven of dierlijke stoffen die een gevaar vormen voor de bevolking, vervoeren als vermeld in het Europees Verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg (A.D.R.) en de bijlagen ervan, ondertekend te Genève op 30 september 1957, en die krachtens dat Verdrag of krachtens verordeningsbepalingen van intern recht voorzien moeten zijn van een oranje bord, volgen, behalve in geval van noodzaak, de autosnelweg.
HOOFDSTUK 4. - Lading en massa's van de voertuigen
Afdeling 1. - Algemene voorschriften
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-bf9c4c7d1ef43d4e9de7ff64 (cited by lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 30. § 1. De lading van een voertuig is zodanig geschikt dat ze bij normale omstandigheden aan al de volgende voorwaarden voldoet:
1° ze kan de zichtbaarheid van de bestuurder niet hinderen;
2° ze kan geen gevaar vormen voor de bestuurder, de vervoerde personen en de andere weggebruikers;
3° ze kan geen schade veroorzaken aan de openbare weg, zijn aanhorigheden, aan de erin liggende kunstwerken of aan de openbare of privé-eigendommen;
4° ze kan niet op de openbare weg slepen of vallen;
5° ze kan de stabiliteit van het voertuig niet in het gedrang brengen;
6° ze kan de lichten, de reflectoren en het inschrijvingsnummer niet onzichtbaar maken.
§ 2. Als de lading uit lange stukken bestaat, worden die stukken onderling en ook aan het voertuig zo stevig vastgemaakt dat ze bij het schommelen niet buiten de grootste zijomtrek van het voertuig komen.
§ 3. Al wat wordt gebruikt om de lading vast te maken of te beschutten, is in goede staat en wordt correct gebruikt.
Elk onderdeel dat de lading omsluit, zoals een ketting, een dekzeil of een net, omsluit de lading nauw.
§ 4. De bestuurder van het voertuig neemt de nodige maatregelen om te voorkomen dat de lading, en al wat gebruikt wordt om de lading vast te maken of te beschutten, door lawaai de bestuurder zou hinderen, het publiek ongemak zou aandoen of de dieren zou doen schrikken.
§ 5. Als zij- of achterdeuren bij uitzondering moeten openblijven, worden ze zodanig vastgezet dat ze niet uitsteken buiten de grootste zijomtrek van het voertuig.
§ 6. Als het voertuig is uitgerust met een uitschuifbare inrichting om de lading te ondersteunen, mag die inrichting alleen uitgeschoven worden als het voertuig geladen is.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ec423a4ba8dc35193e783f2f (context by lk-f18b2aac-101e-4421-a04d-9225c4a36db4)

```text
Art. 31. De ladingen van graangewassen, vlas, stro, paarden- of veevoeder in bulk of in balen, worden overdekt met een dekzeil of met een net.
Zijn vrijgesteld van het gebod, vermeld in het eerste lid:
1° het vervoer binnen een straal van 25 km van de plaats van de lading, als dat vervoer niet langs een autosnelweg geschiedt;
2° het vervoer van ladingen die niet stuiven of waaien.
Afdeling 2. - Afmetingen van de lading
```

### arei-amendment-royal-decree-2026-07-20 p-3bcf1609e0e3e078d498675c (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de tweede alinea worden de woorden "tabel 7.14." vervangen door de woorden "tabel 7.13.";
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13.
```

### arei-amendment-royal-decree-2026-07-20 p-22a5f98a03a3ce1da345486c (cited by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-07-20 p-41f5adf44e85955ebb5413f0 (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-07-20 p-bfaeccb55f4277291b4fa4c8 (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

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
Dossiernummer : 2026072009
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-07-20 p-b0944917b2c6e77705a46f36 (cited by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Titel
2026005788
20 JULI 2026. - Koninklijk besluit tot wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 10 augustus 2026
Nummer: 2026005788
bladzijde: 42221
Dossiernummer: 2026-07-20/09
Inwerkingtreding : 10 augustus 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-07-20 p-b7b96ab846f77480066c904d (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Inhoudstafel
```

### arei-amendment-royal-decree-2026-07-20-gazette p-d98e891945eb14fc361af3fe (cited by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE 42221
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/005788] [C − 2026/005788]
20 JULI 2026. — Koninklijk besluit tot wijziging van sommige delen 20 JUILLET 2026. — Arrêté royal modifiant certaines parties du
van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk chapitre 7.1. du Livre 3, introduit par l’arrêté royal du
besluit van 8 september 2019 tot vaststelling van Boek 1 betref- 8 septembre 2019 établissant le Livre 1 sur les installations
fende de elektrische installaties op laagspanning en op zeer lage électriques à basse tension et à très basse tension, le Livre 2 sur les
spanning, Boek 2 betreffende de elektrische installaties op hoog- installations électriques à haute tension et le Livre 3 sur les
spanning en Boek 3 betreffende de installaties voor transmissie en installations pour le transport et la distribution de l’énergie
distributie van elektrische energie électrique
RAAD VAN STATE CONSEIL D’ÉTAT
afdeling Wetgeving section de législation
Eerste kamer Première chambre
De door de Minister van Energie op 25 juni 2026 ingediende La demande d’avis introduite le 25 juin 2026 par le Ministre de
aanvraag om advies over een ontwerp van koninklijk besluit ‘tot l’Energie, sur un projet d’arrêté royal ‘modifiant certaines parties du
wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, chapitre 7.1 du Livre 3, introduit par l’arrêté royal du 8 septembre 2019
ingevoerd door het koninklijk besluit van 8 september 2019 tot établissant le Livre 1 sur les installations électriques à basse tension et
vaststelling van Boek 1 betreffende de elektrische installaties op à très basse tension, le Livre 2 sur les installations électriques à haute
laagspanning en op zeer lage spanning, Boek 2 betreffende de tension et le Livre 3 sur les installations pour le transport et la
```

### arei-amendment-royal-decree-2026-07-20-gazette p-226a1e217a2fe787e9ba62ff (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
elektrische installaties op hoogspanning en Boek 3 betreffende de distribution de l’énergie électrique’, portant le numéro 79.643/1 du rôle
installaties voor transmissie en distributie van elektrische energie’, de la section de législation du Conseil d’État, a été rayée du rôle le
ingeschreven op de rol van de afdeling Wetgeving van de Raad van 1er juillet 2026, conformément à l’article 84, § 5, des lois ‘sur le Conseil
State onder het nummer 79.643/1, werd op 1 juli 2026 van de rol d’État’, coordonnées le 12 janvier 1973.
afgevoerd, overeenkomstig artikel 84, § 5, van de wetten op de Raad
van State, gecoördineerd op 12 januari 1973.
20 JULI 2026. — Koninklijk besluit tot wijziging van sommige delen 20 JUILLET 2026. — Arrêté royal modifiant certaines parties du
van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk chapitre 7.1. du Livre 3, introduit par l’arrêté royal du
besluit van 8 september 2019 tot vaststelling van Boek 1 betref- 8 septembre 2019 établissant le Livre 1 sur les installations
fende de elektrische installaties op laagspanning en op zeer lage électriques à basse tension et à très basse tension, le Livre 2 sur les
spanning, Boek 2 betreffende de elektrische installaties op hoog- installations électriques à haute tension et le Livre 3 sur les
spanning en Boek 3 betreffende de installaties voor transmissie en installations pour le transport et la distribution de l’énergie
distributie van elektrische energie électrique
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 10 maart 1925 op de elektriciteitsvoorziening, Vu la loi du 10 mars 1925 sur les distributions d’énergie électrique,
```

### arei-amendment-royal-decree-2026-07-20-gazette p-81c620739cdf0c2d839fe3e1 (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., Art. 35. A l’annexe 3, livre 3, partie 7, chapitre 7.1., section 7.1.6.,
onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de sous-section 7.1.6.6., point a.1., du même arrêté, les modifications
volgende wijzigingen aangebracht: suivantes sont apportées :
1° in de tweede alinea worden de woorden “tabel 7.14.” vervangen 1° à l’alinéa 2, les mots « tableau 7.14. » sont remplacé par les mots «
door de woorden “tabel 7.13.”; tableau 7.13. » ;
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13. 2° le tableau 7.14. est renuméroté et devient le tableau 7.13.
```

### arei-amendment-royal-decree-2026-07-20-gazette p-167b966a860b20681e9a22bf (cited by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede Art. 36. Le présent arrêté entre en vigueur le premier jour du
maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad. deuxième mois qui suit celui de sa publication au Moniteur belge.
```

### arei-amendment-royal-decree-2026-07-20-gazette p-28a2d0a14cf2585a762150c4 (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoe- Art. 37. Le ministre qui a l’Energie dans ses attributions est chargé
ring van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 20 juli 2026 Donné à Bruxelles, le 20 juillet 2026
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Energie, Le Ministre de l’Energie,
M. BIHET M. BIHET
*
FEDERALE OVERHEIDSDIENST BINNENLANDSE ZAKEN SERVICE PUBLIC FEDERAL INTERIEUR
[C − 2026/005796] [C − 2026/005796]
22 JULI 2026. — Ministerieel besluit houdende wijziging van het 22 JUILLET 2026. — Arrêté ministériel modifiant l’arrêté ministériel
ministerieel besluit van 14 juli 2026 betreffende de toekenning du 14 juillet 2026 relatif à l’octroi de l’aide financière de l’Etat en
van de financiële hulp van de Staat inzake verkeersveilig- matière de sécurité routière 2026. — Montant 2010 indexé octroyé
heid 2026. — Geïndexeerd bedrag 2010 toegekend aan de politie- aux zones de police
zones
De Minister van Veiligheid en Binnenlandse Zaken, Le Ministre de la Sécurité et de l’Intérieur,
Gelet op de wet van 6 december 2005 betreffende de verdeling van Vu la loi du 6 décembre 2005 relative à la répartition d’une partie des
een deel van de federale ontvangsten inzake verkeersveiligheid, recettes fédérales en matière de sécurité routière, modifiée par la loi du
gewijzigd bij de wet van 25 december 2016; 25 décembre 2016;
Gelet op het ministerieel besluit van 8 september 2009 betreffende de Vu l’arrêté ministériel du 8 septembre 2009 relatif à l’octroi de l’aide
```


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
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 }
]
```

## lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5

- inputSha256: `0c2efae33ef1ade54f531f7c7a3bf7c7494142c3c9e1b64c4f98127b34dd0bf5`
- dependencyDigests: `{}`
- passages: eu-gpsr-regulation-2023-988/p-3da133a76294cf5c57e173ae (cited), eu-gpsr-regulation-2023-988/p-c816bb0317cddeb29dab9c1a (cited), eu-gpsr-regulation-2023-988/p-fe3f9ceedadfcfb69e47f634 (context), eu-gpsr-regulation-2023-988/p-6728193639864f8e822ccb46 (context), eu-gpsr-regulation-2023-988/p-3b40ae8bf84203d41c205cc1 (cited), eu-gpsr-regulation-2023-988/p-1d86d60bd455678522ffdd6f (context), eu-gpsr-regulation-2023-988/p-114ea9b9d6d168a38a75dd1c (context), eu-gpsr-regulation-2023-988/p-211ef79f446aac98e1f4a1ab (cited), eu-gpsr-regulation-2023-988/p-31954dad0e2718df723c3acf (context), eu-gpsr-regulation-2023-988/p-2d077e3cb43427a1da88fd13 (context), eu-gpsr-regulation-2023-988/p-3ab136dc61cec513ddf037f9 (context), eu-gpsr-regulation-2023-988/p-99d22f97f8c4baa3b5863ec3 (cited), eu-gpsr-regulation-2023-988/p-5ac9dba58ac043b1d2defbc8 (context), eu-gpsr-regulation-2023-988/p-8484324b82178b515dbd3d5f (context), eu-gpsr-regulation-2023-988/p-a441e697c0c565a64799de71 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5","kind":"obligation","title":"Importers and distributors that know of an accident caused by a consumer product they placed on the market or made available must inform the manufacturer without undue delay (Regulation (EU) 2023/988 art. 20(3), first sentence)","jurisdiction":"EU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-c816bb0317cddeb29dab9c1a","quote":"een in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product uit een derde land in de Unie in de handel brengt"},{"id":"e2","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-c816bb0317cddeb29dab9c1a","quote":"een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product op de markt aanbiedt"},{"id":"e3","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"De importeurs en distributeurs die kennis hebben van een ongeval dat is veroorzaakt door een product dat zij in de handel hebben gebracht of op de markt hebben aangeboden, stellen onverwijld de fabrikant daarvan in kennis."},{"id":"e4","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"Voor de toepassing van lid 1 stelt de fabrikant de bevoegde autoriteiten in kennis van de voorvallen"},{"id":"e5","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"stellen onverwijld de fabrikant daarvan in kennis."},{"id":"e6","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-211ef79f446aac98e1f4a1ab","quote":"Zij is van toepassing met ingang van 13 december 2024."},{"id":"e7","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt"},{"id":"e8","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-99d22f97f8c4baa3b5863ec3","quote":"Diensten mogen niet onder deze verordening vallen."},{"id":"e9","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e10","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:"},{"id":"e11","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing."},{"id":"e12","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e13","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden voor zover er in het Unierecht geen specifieke bepalingen met hetzelfde doel zijn waarin de veiligheid van de betrokken producten wordt geregeld."}],"actor":{"text":"Importers (persons established in the Union placing a product from a third country on the Union market) and distributors (persons in the supply chain other than the manufacturer or importer making a product available) (art. 3).","evidenceIds":["e1","e2"]},"action":{"text":"Inform the manufacturer of the accident without undue delay.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to an accident caused by a product they placed on the market or made available, of which they have knowledge. Art. 20(2) defines the incidents the manufacturer must report (death or serious adverse effects on health and safety); whether that limit also bounds this duty to inform the manufacturer is not stated in the text.","evidenceIds":["e4"]},{"text":"Regulation (EU) 2023/988 applies from 13 December 2024 to products, meaning items supplied or made available, also in the course of providing a service, that are intended for consumers or likely to be used by them even if not intended for them (art. 3, point 1). Services as such are outside it (recital). It applies only in so far as there are no specific provisions of Union law with the same objective regulating the safety of the products concerned (art. 2(1), first subparagraph); where Union law sets specific safety requirements for a product, the Regulation applies only to the aspects and risks those requirements do not cover (art. 2(1), second subparagraph).","evidenceIds":["e6","e7","e8","e9","e13"]},{"text":"This duty is in Chapter III Section 2 (arts. 19 to 21), which art. 2(1), third subparagraph, b) does not exclude for products under Union harmonisation legislation; for such products it still applies only to the aspects and risks the specific Union rules do not cover (art. 2(1), second subparagraph).","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Without undue delay (onverwijld).","evidenceIds":["e5"]}],"limitations":["If the manufacturer instructs the importer or a distributor to make the notification, the duty of art. 20(1) is performed by them (separate record).","Art. 20(4) covers the responsible person where the manufacturer is not established in the Union (separate record).","Evidence is the archived Dutch text of Regulation (EU) 2023/988 as published in the Official Journal; later amendments were not checked. Directly applicable in Belgium; which Belgian authority acts as market surveillance authority was not researched.","For Flie: a construction company that supplies consumer products to clients, including in the course of installation work, may be a distributor or, for products it makes or has made under its own name, a manufacturer; Flie offers no product-safety feature and must not present any record as fulfilling this duty or claim a notification was made.","LR5 improvement 2026-12-11 (Opus, after initial reviews gpsr-split-a/-b): added art. 2(1), first subparagraph (the Regulation applies only where Union law has no specific provisions with the same objective).","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-09ca9762-712a-4efc-8b99-92effc3af163, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09ca9762-712a-4efc-8b99-92effc3af163","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-13","evidenceIds":["e6"],"note":"Regulation (EU) 2023/988, art. 52: applies from 13 December 2024. Art. 51 has a transitional rule for products placed on the market before that date in conformity with Directive 2001/95/EC."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-252305ad-67f0-4146-bef7-cad08f743421

- inputSha256: `e718080953bece052ac77aa1ea7d4728b1ed3277f54694fa2a5cbee88cc92c6d`
- dependencyDigests: `{}`
- passages: eu-gpsr-regulation-2023-988/p-6728193639864f8e822ccb46 (context), eu-gpsr-regulation-2023-988/p-3b40ae8bf84203d41c205cc1 (cited), eu-gpsr-regulation-2023-988/p-1d86d60bd455678522ffdd6f (context), eu-gpsr-regulation-2023-988/p-114ea9b9d6d168a38a75dd1c (context), eu-gpsr-regulation-2023-988/p-211ef79f446aac98e1f4a1ab (cited), eu-gpsr-regulation-2023-988/p-31954dad0e2718df723c3acf (context), eu-gpsr-regulation-2023-988/p-2d077e3cb43427a1da88fd13 (context), eu-gpsr-regulation-2023-988/p-3da133a76294cf5c57e173ae (cited), eu-gpsr-regulation-2023-988/p-c816bb0317cddeb29dab9c1a (context), eu-gpsr-regulation-2023-988/p-3ab136dc61cec513ddf037f9 (context), eu-gpsr-regulation-2023-988/p-99d22f97f8c4baa3b5863ec3 (cited), eu-gpsr-regulation-2023-988/p-5ac9dba58ac043b1d2defbc8 (context), eu-gpsr-regulation-2023-988/p-8484324b82178b515dbd3d5f (context), eu-gpsr-regulation-2023-988/p-a441e697c0c565a64799de71 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-252305ad-67f0-4146-bef7-cad08f743421","kind":"obligation","title":"Where the manufacturer is not established in the Union, the responsible person under art. 16(1) of Regulation (EU) 2023/988 or art. 4(1) of Regulation (EU) 2019/1020 who knows of an accident caused by a consumer product must ensure it is notified (Regulation (EU) 2023/988 art. 20(4))","jurisdiction":"EU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"zorgt de verantwoordelijke in de zin van artikel 16, lid 1, van deze verordening of artikel 4, lid 1, van Verordening (EU) 2019/1020 die kennis heeft van een ongeval, ervoor dat de melding wordt gedaan."},{"id":"e2","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"ervoor dat de melding wordt gedaan."},{"id":"e3","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"Indien de fabrikant van het product niet in de Unie is gevestigd"},{"id":"e4","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-211ef79f446aac98e1f4a1ab","quote":"Zij is van toepassing met ingang van 13 december 2024."},{"id":"e5","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt"},{"id":"e6","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-99d22f97f8c4baa3b5863ec3","quote":"Diensten mogen niet onder deze verordening vallen."},{"id":"e7","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e8","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:"},{"id":"e9","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing."},{"id":"e10","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e11","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden voor zover er in het Unierecht geen specifieke bepalingen met hetzelfde doel zijn waarin de veiligheid van de betrokken producten wordt geregeld."}],"actor":{"text":"The responsible person within the meaning of art. 16(1) of Regulation (EU) 2023/988 or art. 4(1) of Regulation (EU) 2019/1020, where the manufacturer is not established in the Union.","evidenceIds":["e1"]},"action":{"text":"Ensure that the notification of the accident under art. 20(1) is made.","evidenceIds":["e2"]},"conditions":[{"text":"Applies only where the manufacturer of the product is not established in the Union and the responsible person knows of the accident.","evidenceIds":["e3"]},{"text":"Regulation (EU) 2023/988 applies from 13 December 2024 to products, meaning items supplied or made available, also in the course of providing a service, that are intended for consumers or likely to be used by them even if not intended for them (art. 3, point 1). Services as such are outside it (recital). It applies only in so far as there are no specific provisions of Union law with the same objective regulating the safety of the products concerned (art. 2(1), first subparagraph); where Union law sets specific safety requirements for a product, the Regulation applies only to the aspects and risks those requirements do not cover (art. 2(1), second subparagraph).","evidenceIds":["e4","e5","e6","e7","e11"]},{"text":"This duty is in Chapter III Section 2 (arts. 19 to 21), which art. 2(1), third subparagraph, b) does not exclude for products under Union harmonisation legislation; for such products it still applies only to the aspects and risks the specific Union rules do not cover (art. 2(1), second subparagraph).","evidenceIds":["e8","e9","e10"]}],"limitations":["Art. 16(1) of Regulation (EU) 2023/988 was not analysed and Regulation (EU) 2019/1020 is not archived, so who the responsible person is was not researched. The content, channel and timing of the notification follow art. 20(1)-(2) (separate record).","Evidence is the archived Dutch text of Regulation (EU) 2023/988 as published in the Official Journal; later amendments were not checked. Directly applicable in Belgium; which Belgian authority acts as market surveillance authority was not researched.","For Flie: a construction company that supplies consumer products to clients, including in the course of installation work, may be a distributor or, for products it makes or has made under its own name, a manufacturer; Flie offers no product-safety feature and must not present any record as fulfilling this duty or claim a notification was made.","LR5 improvement 2026-12-11 (Opus, after initial reviews gpsr-split-a/-b): added art. 2(1), first subparagraph (the Regulation applies only where Union law has no specific provisions with the same objective).","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-09ca9762-712a-4efc-8b99-92effc3af163, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09ca9762-712a-4efc-8b99-92effc3af163","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-13","evidenceIds":["e4"],"note":"Regulation (EU) 2023/988, art. 52: applies from 13 December 2024. Art. 51 has a transitional rule for products placed on the market before that date in conformity with Directive 2001/95/EC."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-25db440f-3c61-41a0-b37a-581de726cf10

- inputSha256: `506b30af112bb782a0dd286c37fd98d24542c29da748b267a7ebc87b78a1e182`
- dependencyDigests: `{}`
- passages: eu-gpsr-regulation-2023-988/p-3da133a76294cf5c57e173ae (cited), eu-gpsr-regulation-2023-988/p-c816bb0317cddeb29dab9c1a (cited), eu-gpsr-regulation-2023-988/p-fe3f9ceedadfcfb69e47f634 (cited), eu-gpsr-regulation-2023-988/p-fdf99b401a6a0978c28583c3 (context), eu-gpsr-regulation-2023-988/p-efa125f589d9348593c551e1 (cited), eu-gpsr-regulation-2023-988/p-87f4ea9806ec6e63ceffc810 (context), eu-gpsr-regulation-2023-988/p-114ea9b9d6d168a38a75dd1c (context), eu-gpsr-regulation-2023-988/p-211ef79f446aac98e1f4a1ab (cited), eu-gpsr-regulation-2023-988/p-31954dad0e2718df723c3acf (context), eu-gpsr-regulation-2023-988/p-2d077e3cb43427a1da88fd13 (context), eu-gpsr-regulation-2023-988/p-3ab136dc61cec513ddf037f9 (context), eu-gpsr-regulation-2023-988/p-99d22f97f8c4baa3b5863ec3 (cited), eu-gpsr-regulation-2023-988/p-5ac9dba58ac043b1d2defbc8 (context), eu-gpsr-regulation-2023-988/p-8484324b82178b515dbd3d5f (context), eu-gpsr-regulation-2023-988/p-a441e697c0c565a64799de71 (cited), eu-gpsr-regulation-2023-988/p-9b5dff9efecf781b8be3cc64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25db440f-3c61-41a0-b37a-581de726cf10","kind":"obligation","title":"A distributor that considers or has reason to believe, from the information available to it, that a consumer product does not comply with art. 5, art. 9(5)-(7) or art. 11(3)-(4), as applicable, must not make it available on the market until it is brought into conformity (Regulation (EU) 2023/988 art. 12(3))","jurisdiction":"EU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-c816bb0317cddeb29dab9c1a","quote":"een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product op de markt aanbiedt"},{"id":"e2","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-efa125f589d9348593c551e1","quote":"mag de distributeur het product niet op de markt aanbieden tenzij het product conform is gemaakt."},{"id":"e3","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-efa125f589d9348593c551e1","quote":"Wanneer een distributeur op basis van hem ter beschikking staande informatie van mening is of redenen heeft om aan te nemen dat een product niet voldoet aan artikel 5, artikel 9, leden 5, 6 en 7, en artikel 11, leden 3 en 4, naargelang het geval"},{"id":"e4","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-211ef79f446aac98e1f4a1ab","quote":"Zij is van toepassing met ingang van 13 december 2024."},{"id":"e5","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt"},{"id":"e6","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-99d22f97f8c4baa3b5863ec3","quote":"Diensten mogen niet onder deze verordening vallen."},{"id":"e7","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e8","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:"},{"id":"e9","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing."},{"id":"e10","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-fe3f9ceedadfcfb69e47f634","quote":"harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is"},{"id":"e11","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is niet van toepassing op:"},{"id":"e12","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden voor zover er in het Unierecht geen specifieke bepalingen met hetzelfde doel zijn waarin de veiligheid van de betrokken producten wordt geregeld."}],"actor":{"text":"Distributors: any natural or legal person in the supply chain, other than the manufacturer or the importer, that makes a product available on the market (art. 3).","evidenceIds":["e1"]},"action":{"text":"Do not make the product available on the market unless it has been brought into conformity.","evidenceIds":["e2"]},"conditions":[{"text":"Triggered when the distributor, on the basis of the information available to it, considers or has reason to believe that the product does not comply with art. 5 (general safety requirement), art. 9(5), (6) and (7) (identification, manufacturer contact details, instructions and safety information) or art. 11(3) and (4) (importer details and instructions), as applicable.","evidenceIds":["e3"]},{"text":"Regulation (EU) 2023/988 applies from 13 December 2024 to products, meaning items supplied or made available, also in the course of providing a service, that are intended for consumers or likely to be used by them even if not intended for them (art. 3, point 1). Services as such are outside it (recital). It applies only in so far as there are no specific provisions of Union law with the same objective regulating the safety of the products concerned (art. 2(1), first subparagraph); where Union law sets specific safety requirements for a product, the Regulation applies only to the aspects and risks those requirements do not cover (art. 2(1), second subparagraph).","evidenceIds":["e4","e5","e6","e7","e12"]},{"text":"This duty is in Chapter III Section 1 (arts. 9 to 18), which does not apply to products to which specific requirements of Union harmonisation legislation apply (art. 2(1), third subparagraph, b)); that legislation is the legislation listed in Annex I to Regulation (EU) 2019/1020 and all other Union legislation harmonising the conditions for marketing products to which that Regulation applies (art. 3, point 27)). Article 2(2) excludes further listed categories.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Only art. 12(3) is stated; art. 12(1)-(2) and (4) are separate duties (art. 12(4) in a separate record split from lk-09ca9762). Art. 51 (Member States do not impede making available products covered by Directive 2001/95/EC that conform to it and were placed on the market before 13 December 2024) was not analysed for this duty. The content of art. 11(3)-(4) is summarised from the cross-reference only.","Evidence is the archived Dutch text of Regulation (EU) 2023/988 as published in the Official Journal; later amendments were not checked. Directly applicable in Belgium; which Belgian authority acts as market surveillance authority was not researched.","For Flie: a construction company that supplies consumer products to clients, including in the course of installation work, may be a distributor or, for products it makes or has made under its own name, a manufacturer; Flie offers no product-safety feature and must not present any record as fulfilling this duty or claim a notification was made.","LR5 improvement 2026-12-11 (Opus, after initial reviews gpsr-split-a/-b): added art. 2(1), first subparagraph (the Regulation applies only where Union law has no specific provisions with the same objective).","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0002198c-1858-4b39-aae4-e1b225b203d6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-13","evidenceIds":["e4"],"note":"Regulation (EU) 2023/988, art. 52: applies from 13 December 2024. Art. 51 has a transitional rule for products placed on the market before that date in conformity with Directive 2001/95/EC."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6196290e-9e5f-4f53-894e-85132ce066a8

- inputSha256: `873c08565a95881263fd73da077a4d4d08121866c0d59c79ff5787d9db6e6b39`
- dependencyDigests: `{}`
- passages: eu-gpsr-regulation-2023-988/p-2d077e3cb43427a1da88fd13 (context), eu-gpsr-regulation-2023-988/p-3da133a76294cf5c57e173ae (cited), eu-gpsr-regulation-2023-988/p-c816bb0317cddeb29dab9c1a (context), eu-gpsr-regulation-2023-988/p-6728193639864f8e822ccb46 (context), eu-gpsr-regulation-2023-988/p-3b40ae8bf84203d41c205cc1 (cited), eu-gpsr-regulation-2023-988/p-1d86d60bd455678522ffdd6f (context), eu-gpsr-regulation-2023-988/p-114ea9b9d6d168a38a75dd1c (context), eu-gpsr-regulation-2023-988/p-211ef79f446aac98e1f4a1ab (cited), eu-gpsr-regulation-2023-988/p-31954dad0e2718df723c3acf (context), eu-gpsr-regulation-2023-988/p-3ab136dc61cec513ddf037f9 (context), eu-gpsr-regulation-2023-988/p-99d22f97f8c4baa3b5863ec3 (cited), eu-gpsr-regulation-2023-988/p-5ac9dba58ac043b1d2defbc8 (context), eu-gpsr-regulation-2023-988/p-8484324b82178b515dbd3d5f (context), eu-gpsr-regulation-2023-988/p-a441e697c0c565a64799de71 (cited), eu-gpsr-regulation-2023-988/p-efa125f589d9348593c551e1 (context), eu-gpsr-regulation-2023-988/p-87f4ea9806ec6e63ceffc810 (cited), eu-gpsr-regulation-2023-988/p-70e42b3197b8e3da18c73b14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6196290e-9e5f-4f53-894e-85132ce066a8","kind":"obligation","title":"The manufacturer must ensure that an accident caused by a consumer product placed on the market or made available, involving death or serious adverse permanent or temporary effects on a person's health and safety, is notified without undue delay through the Safety Business Gateway to the competent authorities of the Member State where it occurred, itself or by instructing the importer or a distributor (Regulation (EU) 2023/988 art. 20(1)-(2) and (3), second sentence)","jurisdiction":"EU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"een natuurlijke persoon of rechtspersoon die een product vervaardigt of laat ontwerpen of vervaardigen en het onder de naam of het handelsmerk van die persoon verhandelt"},{"id":"e2","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"De fabrikant waarborgt dat een ongeval dat is veroorzaakt door een product dat in de handel is gebracht of op de markt is aangeboden"},{"id":"e3","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"via de Safety Business Gateway, wordt gemeld aan de bevoegde autoriteiten van de lidstaat waarin het ongeval heeft plaatsgevonden"},{"id":"e4","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"De melding bevat het type en het identificatienummer van het product, evenals de omstandigheden van het ongeval als deze bekend zijn."},{"id":"e5","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"De fabrikant verstrekt de bevoegde autoriteiten op verzoek alle andere relevante informatie."},{"id":"e6","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"De fabrikant gaat overeenkomstig lid 1 over tot de melding of geeft de importeur of een van de distributeurs opdracht om de melding te doen."},{"id":"e7","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"stelt de fabrikant de bevoegde autoriteiten in kennis van de voorvallen die verband houden met het gebruik van een product die hebben geleid tot het overlijden van een persoon of tot ernstige schadelijke permanente dan wel tijdelijke gevolgen voor de gezondheid en veiligheid van die persoon"},{"id":"e8","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3b40ae8bf84203d41c205cc1","quote":"onverwijld vanaf het moment dat hij kennis heeft van het ongeval"},{"id":"e9","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-211ef79f446aac98e1f4a1ab","quote":"Zij is van toepassing met ingang van 13 december 2024."},{"id":"e10","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt"},{"id":"e11","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-99d22f97f8c4baa3b5863ec3","quote":"Diensten mogen niet onder deze verordening vallen."},{"id":"e12","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e13","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:"},{"id":"e14","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing."},{"id":"e15","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e16","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden voor zover er in het Unierecht geen specifieke bepalingen met hetzelfde doel zijn waarin de veiligheid van de betrokken producten wordt geregeld."},{"id":"e17","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"wanneer die natuurlijke persoon of rechtspersoon een product in de handel brengt onder de naam of het handelsmerk van die natuurlijke persoon of rechtspersoon."},{"id":"e18","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"Een andere natuurlijke persoon of rechtspersoon dan de fabrikant die het product substantieel wijzigt, wordt voor de toepassing van deze verordening als fabrikant beschouwd en moet aan de in artikel 9 uiteengezette verplichtingen van de fabrikant voldoen voor het deel van het product waarop de wijziging betrekking heeft of voor het gehele product indien de substantiële wijziging van invloed is op de veiligheid ervan."},{"id":"e19","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"Een fysieke of digitale wijziging van een product wordt als substantieel beschouwd indien deze van invloed is op de veiligheid van het product en aan de volgende criteria is voldaan:"}],"actor":{"text":"Manufacturers: any natural or legal person who manufactures a product or has it designed or manufactured and markets it under its own name or trademark (art. 3). Under art. 13 a person is also considered a manufacturer, and subject to the manufacturer's art. 9 obligations (art. 13 names art. 9; it deems the person a manufacturer for the purposes of the whole Regulation), when it places a product on the market under its own name or trademark, or, if it is not the manufacturer, when it substantially modifies a product, for the modified part or for the whole product if the substantial modification affects its safety. A physical or digital modification is substantial if it affects safety, changes the product in a way not foreseen in the initial risk assessment, changes the hazard or raises the risk level, and was not made by or for consumers for their own use (art. 13(3)).","evidenceIds":["e1","e17","e18","e19"]},"action":{"text":"Ensure that the accident is notified through the Safety Business Gateway to the competent authorities of the Member State where it occurred, stating the type and identification number of the product and the circumstances of the accident if known; provide any other relevant information on request. The manufacturer makes the notification itself or instructs the importer or one of the distributors to make it.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Reportable accidents are incidents linked to the use of a product that led to the death of a person or to serious adverse permanent or temporary effects on that person's health and safety, including injuries, other bodily harm, illnesses and chronic conditions (art. 20(2)).","evidenceIds":["e7"]},{"text":"Regulation (EU) 2023/988 applies from 13 December 2024 to products, meaning items supplied or made available, also in the course of providing a service, that are intended for consumers or likely to be used by them even if not intended for them (art. 3, point 1). Services as such are outside it (recital). It applies only in so far as there are no specific provisions of Union law with the same objective regulating the safety of the products concerned (art. 2(1), first subparagraph); where Union law sets specific safety requirements for a product, the Regulation applies only to the aspects and risks those requirements do not cover (art. 2(1), second subparagraph).","evidenceIds":["e9","e10","e11","e12","e16"]},{"text":"This duty is in Chapter III Section 2 (arts. 19 to 21), which art. 2(1), third subparagraph, b) does not exclude for products under Union harmonisation legislation; for such products it still applies only to the aspects and risks the specific Union rules do not cover (art. 2(1), second subparagraph).","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"Without undue delay (onverwijld) from the moment the manufacturer knows of the accident.","evidenceIds":["e8"]}],"limitations":["Art. 20(3), first sentence (importers and distributors inform the manufacturer) and art. 20(4) (responsible person where the manufacturer is not established in the Union) are separate records split from the same original.","Evidence is the archived Dutch text of Regulation (EU) 2023/988 as published in the Official Journal; later amendments were not checked. Directly applicable in Belgium; which Belgian authority acts as market surveillance authority was not researched.","For Flie: a construction company that supplies consumer products to clients, including in the course of installation work, may be a distributor or, for products it makes or has made under its own name, a manufacturer; Flie offers no product-safety feature and must not present any record as fulfilling this duty or claim a notification was made.","LR5 improvement 2026-12-11 (Opus, after initial reviews gpsr-split-a/-b): added art. 2(1), first subparagraph (the Regulation applies only where Union law has no specific provisions with the same objective) and art. 13 (who else is considered a manufacturer).","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-09ca9762-712a-4efc-8b99-92effc3af163, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09ca9762-712a-4efc-8b99-92effc3af163","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-13","evidenceIds":["e9"],"note":"Regulation (EU) 2023/988, art. 52: applies from 13 December 2024. Art. 51 has a transitional rule for products placed on the market before that date in conformity with Directive 2001/95/EC."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-690a2d73-f3c5-4003-adca-f3fee1b5d693

- inputSha256: `62efde287f35181ae28fc9ef5bfb247f41b9a86d780060398623dafd8e79955f`
- dependencyDigests: `{}`
- passages: eu-gpsr-regulation-2023-988/p-2d077e3cb43427a1da88fd13 (context), eu-gpsr-regulation-2023-988/p-3da133a76294cf5c57e173ae (cited), eu-gpsr-regulation-2023-988/p-c816bb0317cddeb29dab9c1a (context), eu-gpsr-regulation-2023-988/p-6e4ee6ae619c3255f475cb79 (context), eu-gpsr-regulation-2023-988/p-7669e636baf40268e7dd5617 (cited), eu-gpsr-regulation-2023-988/p-3ba817b723e3f2a7150affcb (context), eu-gpsr-regulation-2023-988/p-9b5dff9efecf781b8be3cc64 (context), eu-gpsr-regulation-2023-988/p-9b194d4c8d475a124beed3ff (cited), eu-gpsr-regulation-2023-988/p-e4a1490d529996f6e1e3af4d (context), eu-gpsr-regulation-2023-988/p-114ea9b9d6d168a38a75dd1c (context), eu-gpsr-regulation-2023-988/p-211ef79f446aac98e1f4a1ab (cited), eu-gpsr-regulation-2023-988/p-31954dad0e2718df723c3acf (context), eu-gpsr-regulation-2023-988/p-3ab136dc61cec513ddf037f9 (context), eu-gpsr-regulation-2023-988/p-99d22f97f8c4baa3b5863ec3 (cited), eu-gpsr-regulation-2023-988/p-5ac9dba58ac043b1d2defbc8 (context), eu-gpsr-regulation-2023-988/p-8484324b82178b515dbd3d5f (context), eu-gpsr-regulation-2023-988/p-a441e697c0c565a64799de71 (cited), eu-gpsr-regulation-2023-988/p-fe3f9ceedadfcfb69e47f634 (cited), eu-gpsr-regulation-2023-988/p-efa125f589d9348593c551e1 (context), eu-gpsr-regulation-2023-988/p-87f4ea9806ec6e63ceffc810 (cited), eu-gpsr-regulation-2023-988/p-70e42b3197b8e3da18c73b14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-690a2d73-f3c5-4003-adca-f3fee1b5d693","kind":"obligation","title":"Manufacturers placing consumer products on the market must ensure they are designed and manufactured in accordance with the general safety requirement of art. 5 (Regulation (EU) 2023/988 art. 9(1))","jurisdiction":"EU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"een natuurlijke persoon of rechtspersoon die een product vervaardigt of laat ontwerpen of vervaardigen en het onder de naam of het handelsmerk van die persoon verhandelt"},{"id":"e2","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"Wanneer fabrikanten hun producten in de handel brengen, waarborgen zij dat deze zijn ontworpen en vervaardigd overeenkomstig het in artikel 5 vastgestelde algemene veiligheidsvereiste."},{"id":"e3","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-9b194d4c8d475a124beed3ff","quote":"Marktdeelnemers zijn gehouden uitsluitend veilige producten in de handel te brengen of op de markt aan te bieden."},{"id":"e4","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-211ef79f446aac98e1f4a1ab","quote":"Zij is van toepassing met ingang van 13 december 2024."},{"id":"e5","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt"},{"id":"e6","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-99d22f97f8c4baa3b5863ec3","quote":"Diensten mogen niet onder deze verordening vallen."},{"id":"e7","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e8","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:"},{"id":"e9","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing."},{"id":"e10","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-fe3f9ceedadfcfb69e47f634","quote":"harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is"},{"id":"e11","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is niet van toepassing op:"},{"id":"e12","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden voor zover er in het Unierecht geen specifieke bepalingen met hetzelfde doel zijn waarin de veiligheid van de betrokken producten wordt geregeld."},{"id":"e13","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"wanneer die natuurlijke persoon of rechtspersoon een product in de handel brengt onder de naam of het handelsmerk van die natuurlijke persoon of rechtspersoon."},{"id":"e14","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"Een andere natuurlijke persoon of rechtspersoon dan de fabrikant die het product substantieel wijzigt, wordt voor de toepassing van deze verordening als fabrikant beschouwd en moet aan de in artikel 9 uiteengezette verplichtingen van de fabrikant voldoen voor het deel van het product waarop de wijziging betrekking heeft of voor het gehele product indien de substantiële wijziging van invloed is op de veiligheid ervan."},{"id":"e15","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"Een fysieke of digitale wijziging van een product wordt als substantieel beschouwd indien deze van invloed is op de veiligheid van het product en aan de volgende criteria is voldaan:"}],"actor":{"text":"Manufacturers: any natural or legal person who manufactures a product or has it designed or manufactured and markets it under its own name or trademark (art. 3). Under art. 13 a person is also considered a manufacturer, and subject to the manufacturer's art. 9 obligations, when it places a product on the market under its own name or trademark, or, if it is not the manufacturer, when it substantially modifies a product, for the modified part or for the whole product if the substantial modification affects its safety. A physical or digital modification is substantial if it affects safety, changes the product in a way not foreseen in the initial risk assessment, changes the hazard or raises the risk level, and was not made by or for consumers for their own use (art. 13(3)).","evidenceIds":["e1","e13","e14","e15"]},"action":{"text":"When placing their products on the market, ensure that they have been designed and manufactured in accordance with the general safety requirement of art. 5, under which economic operators may place or make available on the market only safe products.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Regulation (EU) 2023/988 applies from 13 December 2024 to products, meaning items supplied or made available, also in the course of providing a service, that are intended for consumers or likely to be used by them even if not intended for them (art. 3, point 1). Services as such are outside it (recital). It applies only in so far as there are no specific provisions of Union law with the same objective regulating the safety of the products concerned (art. 2(1), first subparagraph); where Union law sets specific safety requirements for a product, the Regulation applies only to the aspects and risks those requirements do not cover (art. 2(1), second subparagraph).","evidenceIds":["e4","e5","e6","e7","e12"]},{"text":"This duty is in Chapter III Section 1 (arts. 9 to 18), which does not apply to products to which specific requirements of Union harmonisation legislation apply (art. 2(1), third subparagraph, b)); that legislation is the legislation listed in Annex I to Regulation (EU) 2019/1020 and all other Union legislation harmonising the conditions for marketing products to which that Regulation applies (art. 3, point 27)). Article 2(2) excludes further listed categories.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Only art. 9(1) and art. 5 are stated; arts. 6 to 8 (assessment of safety) and the other paragraphs of art. 9 were not analysed here.","Evidence is the archived Dutch text of Regulation (EU) 2023/988 as published in the Official Journal; later amendments were not checked. Directly applicable in Belgium; which Belgian authority acts as market surveillance authority was not researched.","For Flie: a construction company that supplies consumer products to clients, including in the course of installation work, may be a distributor or, for products it makes or has made under its own name, a manufacturer; Flie offers no product-safety feature and must not present any record as fulfilling this duty or claim a notification was made.","LR5 improvement 2026-12-11 (Opus, after initial reviews gpsr-split-a/-b): added art. 2(1), first subparagraph (the Regulation applies only where Union law has no specific provisions with the same objective) and art. 13 (who else is considered a manufacturer).","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0002198c-1858-4b39-aae4-e1b225b203d6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-13","evidenceIds":["e4"],"note":"Regulation (EU) 2023/988, art. 52: applies from 13 December 2024. Art. 51 has a transitional rule for products placed on the market before that date in conformity with Directive 2001/95/EC."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621

- inputSha256: `035641e514e341b3dcc644de7417f08c4ce0c997cc0820c07e0d42b2872b9e8a`
- dependencyDigests: `{}`
- passages: eu-gpsr-regulation-2023-988/p-3da133a76294cf5c57e173ae (cited), eu-gpsr-regulation-2023-988/p-c816bb0317cddeb29dab9c1a (cited), eu-gpsr-regulation-2023-988/p-fe3f9ceedadfcfb69e47f634 (cited), eu-gpsr-regulation-2023-988/p-fdf99b401a6a0978c28583c3 (context), eu-gpsr-regulation-2023-988/p-efa125f589d9348593c551e1 (cited), eu-gpsr-regulation-2023-988/p-87f4ea9806ec6e63ceffc810 (context), eu-gpsr-regulation-2023-988/p-2d077e3cb43427a1da88fd13 (context), eu-gpsr-regulation-2023-988/p-114ea9b9d6d168a38a75dd1c (context), eu-gpsr-regulation-2023-988/p-211ef79f446aac98e1f4a1ab (cited), eu-gpsr-regulation-2023-988/p-31954dad0e2718df723c3acf (context), eu-gpsr-regulation-2023-988/p-3ab136dc61cec513ddf037f9 (context), eu-gpsr-regulation-2023-988/p-99d22f97f8c4baa3b5863ec3 (cited), eu-gpsr-regulation-2023-988/p-5ac9dba58ac043b1d2defbc8 (context), eu-gpsr-regulation-2023-988/p-8484324b82178b515dbd3d5f (context), eu-gpsr-regulation-2023-988/p-a441e697c0c565a64799de71 (cited), eu-gpsr-regulation-2023-988/p-9b5dff9efecf781b8be3cc64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621","kind":"obligation","title":"A distributor that considers or has reason to believe that a consumer product it made available is dangerous, or does not comply with art. 9(5)-(7) or 11(3)-(4), must immediately inform the manufacturer or importer, ensure corrective measures are taken and ensure the market surveillance authorities of the Member States where it was made available are immediately notified via the Safety Business Gateway (Regulation (EU) 2023/988 art. 12(4))","jurisdiction":"EU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-c816bb0317cddeb29dab9c1a","quote":"een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product op de markt aanbiedt"},{"id":"e2","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-efa125f589d9348593c551e1","quote":"de fabrikant of de importeur, naargelang het geval, daarvan onmiddellijk in kennis stellen;"},{"id":"e3","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-efa125f589d9348593c551e1","quote":"waarborgen dat de nodige corrigerende maatregelen worden genomen om het product daadwerkelijk conform te maken, onder meer door dit zo nodig uit de handel te nemen of terug te roepen, en"},{"id":"e4","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-efa125f589d9348593c551e1","quote":"ervoor zorgen dat de markttoezichtautoriteiten van de lidstaten waarin het product op de markt is aangeboden, daarvan onmiddellijk via de Safety Business Gateway in kennis worden gesteld."},{"id":"e5","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-efa125f589d9348593c551e1","quote":"Wanneer een distributeur op basis van hem ter beschikking staande informatie van mening is of redenen heeft om aan te nemen dat een door hem op de markt aangeboden product een gevaarlijk product is of niet in overeenstemming is met artikel 9, leden 5, 6 en 7, en artikel 11, leden 3 en 4, naargelang het geval"},{"id":"e6","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"een product dat geen “veilig product” is"},{"id":"e7","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-efa125f589d9348593c551e1","quote":"daarvan onmiddellijk in kennis stellen;"},{"id":"e8","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-efa125f589d9348593c551e1","quote":"verstrekt de distributeur de nodige hem ter beschikking staande details over het risico voor de gezondheid en de veiligheid van consumenten, over het aantal betrokken producten en over alle reeds genomen corrigerende maatregelen."},{"id":"e9","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-211ef79f446aac98e1f4a1ab","quote":"Zij is van toepassing met ingang van 13 december 2024."},{"id":"e10","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt"},{"id":"e11","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-99d22f97f8c4baa3b5863ec3","quote":"Diensten mogen niet onder deze verordening vallen."},{"id":"e12","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e13","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:"},{"id":"e14","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing."},{"id":"e15","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-fe3f9ceedadfcfb69e47f634","quote":"harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is"},{"id":"e16","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is niet van toepassing op:"},{"id":"e17","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden voor zover er in het Unierecht geen specifieke bepalingen met hetzelfde doel zijn waarin de veiligheid van de betrokken producten wordt geregeld."}],"actor":{"text":"Distributors: any natural or legal person in the supply chain, other than the manufacturer or the importer, that makes a product available on the market (art. 3).","evidenceIds":["e1"]},"action":{"text":"Immediately inform the manufacturer or the importer, as applicable; ensure that the corrective measures necessary to bring the product into conformity are taken, including withdrawal or recall where necessary; and ensure that the market surveillance authorities of the Member States in which the product has been made available are immediately informed through the Safety Business Gateway.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Triggered when the distributor, on the basis of the information available to it, considers or has reason to believe that a product it made available is a dangerous product (not a safe product, art. 3) or does not comply with art. 9(5), (6) and (7) or art. 11(3) and (4), as applicable.","evidenceIds":["e5","e6"]},{"text":"Regulation (EU) 2023/988 applies from 13 December 2024 to products, meaning items supplied or made available, also in the course of providing a service, that are intended for consumers or likely to be used by them even if not intended for them (art. 3, point 1). Services as such are outside it (recital). It applies only in so far as there are no specific provisions of Union law with the same objective regulating the safety of the products concerned (art. 2(1), first subparagraph); where Union law sets specific safety requirements for a product, the Regulation applies only to the aspects and risks those requirements do not cover (art. 2(1), second subparagraph).","evidenceIds":["e9","e10","e11","e12","e17"]},{"text":"This duty is in Chapter III Section 1 (arts. 9 to 18), which does not apply to products to which specific requirements of Union harmonisation legislation apply (art. 2(1), third subparagraph, b)); that legislation is the legislation listed in Annex I to Regulation (EU) 2019/1020 and all other Union legislation harmonising the conditions for marketing products to which that Regulation applies (art. 3, point 27)). Article 2(2) excludes further listed categories.","evidenceIds":["e13","e14","e15","e16"]}],"timing":[{"text":"Immediately (onmiddellijk) for informing the manufacturer or importer and the authorities.","evidenceIds":["e7"]}],"quantities":[{"text":"For corrective measures and the notification the distributor gives the details available to it on the risk to consumers' health and safety, the number of products concerned and any corrective measure already taken.","evidenceIds":["e8"]}],"limitations":["Only art. 12(4) is stated; art. 12(3) is a separate record split from lk-0002198c.","Evidence is the archived Dutch text of Regulation (EU) 2023/988 as published in the Official Journal; later amendments were not checked. Directly applicable in Belgium; which Belgian authority acts as market surveillance authority was not researched.","For Flie: a construction company that supplies consumer products to clients, including in the course of installation work, may be a distributor or, for products it makes or has made under its own name, a manufacturer; Flie offers no product-safety feature and must not present any record as fulfilling this duty or claim a notification was made.","LR5 improvement 2026-12-11 (Opus, after initial reviews gpsr-split-a/-b): added art. 2(1), first subparagraph (the Regulation applies only where Union law has no specific provisions with the same objective).","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-09ca9762-712a-4efc-8b99-92effc3af163, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09ca9762-712a-4efc-8b99-92effc3af163","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-13","evidenceIds":["e9"],"note":"Regulation (EU) 2023/988, art. 52: applies from 13 December 2024. Art. 51 has a transitional rule for products placed on the market before that date in conformity with Directive 2001/95/EC."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-81ce6e49-cac2-4460-b2d4-50148de168c9

- inputSha256: `57c966cfb30f329c4259401cb2a52bbdec961a6fd312b59d364c090292b6e99d`
- dependencyDigests: `{}`
- passages: eu-gpsr-regulation-2023-988/p-2d077e3cb43427a1da88fd13 (context), eu-gpsr-regulation-2023-988/p-3da133a76294cf5c57e173ae (cited), eu-gpsr-regulation-2023-988/p-c816bb0317cddeb29dab9c1a (context), eu-gpsr-regulation-2023-988/p-6e4ee6ae619c3255f475cb79 (context), eu-gpsr-regulation-2023-988/p-7669e636baf40268e7dd5617 (cited), eu-gpsr-regulation-2023-988/p-3ba817b723e3f2a7150affcb (cited), eu-gpsr-regulation-2023-988/p-da682d833262ce8f778e5cc3 (context), eu-gpsr-regulation-2023-988/p-114ea9b9d6d168a38a75dd1c (context), eu-gpsr-regulation-2023-988/p-211ef79f446aac98e1f4a1ab (cited), eu-gpsr-regulation-2023-988/p-31954dad0e2718df723c3acf (context), eu-gpsr-regulation-2023-988/p-3ab136dc61cec513ddf037f9 (context), eu-gpsr-regulation-2023-988/p-99d22f97f8c4baa3b5863ec3 (cited), eu-gpsr-regulation-2023-988/p-5ac9dba58ac043b1d2defbc8 (context), eu-gpsr-regulation-2023-988/p-8484324b82178b515dbd3d5f (context), eu-gpsr-regulation-2023-988/p-a441e697c0c565a64799de71 (cited), eu-gpsr-regulation-2023-988/p-fe3f9ceedadfcfb69e47f634 (cited), eu-gpsr-regulation-2023-988/p-9b5dff9efecf781b8be3cc64 (context), eu-gpsr-regulation-2023-988/p-efa125f589d9348593c551e1 (context), eu-gpsr-regulation-2023-988/p-87f4ea9806ec6e63ceffc810 (cited), eu-gpsr-regulation-2023-988/p-70e42b3197b8e3da18c73b14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81ce6e49-cac2-4460-b2d4-50148de168c9","kind":"obligation","title":"A manufacturer that considers or has reason to believe that a consumer product it placed on the market is dangerous must immediately take corrective measures, inform consumers under arts. 35 or 36 and notify the market surveillance authorities of the Member States where the product is made available via the Safety Business Gateway (Regulation (EU) 2023/988 art. 9(8))","jurisdiction":"EU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"een natuurlijke persoon of rechtspersoon die een product vervaardigt of laat ontwerpen of vervaardigen en het onder de naam of het handelsmerk van die persoon verhandelt"},{"id":"e2","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"de nodige corrigerende maatregelen nemen om het product daadwerkelijk conform te maken, onder meer door dit zo nodig uit de handel te nemen of terug te roepen;"},{"id":"e3","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"consumenten daarvan in kennis stellen overeenkomstig artikel 35 of 36, of beide, en"},{"id":"e4","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3ba817b723e3f2a7150affcb","quote":"de markttoezichtautoriteiten van de lidstaten waarin het product op de markt wordt aangeboden, onmiddellijk op de hoogte brengen via de Safety Business Gateway."},{"id":"e5","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"Indien een fabrikant op basis van hem ter beschikking staande informatie van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product een gevaarlijk product is, zal hij onmiddellijk:"},{"id":"e6","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"een product dat geen “veilig product” is"},{"id":"e7","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"zal hij onmiddellijk:"},{"id":"e8","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3ba817b723e3f2a7150affcb","quote":"verstrekt de fabrikant met name details over het risico voor de gezondheid en de veiligheid van consumenten en over alle reeds genomen corrigerende maatregelen"},{"id":"e9","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-211ef79f446aac98e1f4a1ab","quote":"Zij is van toepassing met ingang van 13 december 2024."},{"id":"e10","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt"},{"id":"e11","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-99d22f97f8c4baa3b5863ec3","quote":"Diensten mogen niet onder deze verordening vallen."},{"id":"e12","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e13","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:"},{"id":"e14","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing."},{"id":"e15","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-fe3f9ceedadfcfb69e47f634","quote":"harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is"},{"id":"e16","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is niet van toepassing op:"},{"id":"e17","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden voor zover er in het Unierecht geen specifieke bepalingen met hetzelfde doel zijn waarin de veiligheid van de betrokken producten wordt geregeld."},{"id":"e18","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"wanneer die natuurlijke persoon of rechtspersoon een product in de handel brengt onder de naam of het handelsmerk van die natuurlijke persoon of rechtspersoon."},{"id":"e19","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"Een andere natuurlijke persoon of rechtspersoon dan de fabrikant die het product substantieel wijzigt, wordt voor de toepassing van deze verordening als fabrikant beschouwd en moet aan de in artikel 9 uiteengezette verplichtingen van de fabrikant voldoen voor het deel van het product waarop de wijziging betrekking heeft of voor het gehele product indien de substantiële wijziging van invloed is op de veiligheid ervan."},{"id":"e20","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"Een fysieke of digitale wijziging van een product wordt als substantieel beschouwd indien deze van invloed is op de veiligheid van het product en aan de volgende criteria is voldaan:"},{"id":"e21","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3ba817b723e3f2a7150affcb","quote":"en, indien deze beschikbaar zijn, over de hoeveelheid producten die nog in de handel zijn, per lidstaat."}],"actor":{"text":"Manufacturers: any natural or legal person who manufactures a product or has it designed or manufactured and markets it under its own name or trademark (art. 3). Under art. 13 a person is also considered a manufacturer, and subject to the manufacturer's art. 9 obligations, when it places a product on the market under its own name or trademark, or, if it is not the manufacturer, when it substantially modifies a product, for the modified part or for the whole product if the substantial modification affects its safety. A physical or digital modification is substantial if it affects safety, changes the product in a way not foreseen in the initial risk assessment, changes the hazard or raises the risk level, and was not made by or for consumers for their own use (art. 13(3)).","evidenceIds":["e1","e18","e19","e20"]},"action":{"text":"Immediately take the corrective measures necessary to bring the product into conformity, including withdrawal or recall where necessary; inform consumers in accordance with art. 35 or 36, or both; and immediately inform the market surveillance authorities of the Member States in which the product has been made available, through the Safety Business Gateway.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Triggered when the manufacturer, on the basis of the information available to it, considers or has reason to believe that a product it placed on the market is a dangerous product, that is a product that is not a safe product (art. 3).","evidenceIds":["e5","e6"]},{"text":"Regulation (EU) 2023/988 applies from 13 December 2024 to products, meaning items supplied or made available, also in the course of providing a service, that are intended for consumers or likely to be used by them even if not intended for them (art. 3, point 1). Services as such are outside it (recital). It applies only in so far as there are no specific provisions of Union law with the same objective regulating the safety of the products concerned (art. 2(1), first subparagraph); where Union law sets specific safety requirements for a product, the Regulation applies only to the aspects and risks those requirements do not cover (art. 2(1), second subparagraph).","evidenceIds":["e9","e10","e11","e12","e17"]},{"text":"This duty is in Chapter III Section 1 (arts. 9 to 18), which does not apply to products to which specific requirements of Union harmonisation legislation apply (art. 2(1), third subparagraph, b)); that legislation is the legislation listed in Annex I to Regulation (EU) 2019/1020 and all other Union legislation harmonising the conditions for marketing products to which that Regulation applies (art. 3, point 27)). Article 2(2) excludes further listed categories.","evidenceIds":["e13","e14","e15","e16"]}],"timing":[{"text":"Immediately (onmiddellijk).","evidenceIds":["e7"]}],"quantities":[{"text":"For informing consumers and the authorities the manufacturer gives in particular details of the risk to consumers' health and safety, of any corrective measure already taken and, where available, of the quantity of products still on the market per Member State.","evidenceIds":["e8","e21"]}],"limitations":["Only art. 9(8) is stated; arts. 35 and 36 were not analysed.","Evidence is the archived Dutch text of Regulation (EU) 2023/988 as published in the Official Journal; later amendments were not checked. Directly applicable in Belgium; which Belgian authority acts as market surveillance authority was not researched.","For Flie: a construction company that supplies consumer products to clients, including in the course of installation work, may be a distributor or, for products it makes or has made under its own name, a manufacturer; Flie offers no product-safety feature and must not present any record as fulfilling this duty or claim a notification was made.","LR5 improvement 2026-12-11 (Opus, after initial reviews gpsr-split-a/-b): added art. 2(1), first subparagraph (the Regulation applies only where Union law has no specific provisions with the same objective) and art. 13 (who else is considered a manufacturer); quoted the per-Member-State quantity item.","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-09ca9762-712a-4efc-8b99-92effc3af163, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09ca9762-712a-4efc-8b99-92effc3af163","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-13","evidenceIds":["e9"],"note":"Regulation (EU) 2023/988, art. 52: applies from 13 December 2024. Art. 51 has a transitional rule for products placed on the market before that date in conformity with Directive 2001/95/EC."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-867545f5-29d4-4337-b73d-b950e6b4620d

- inputSha256: `c90d01a102d32eb116e66a0c54761a0e8119c8f4604017df5891628fa4e38c31`
- dependencyDigests: `{}`
- passages: eu-gpsr-regulation-2023-988/p-2d077e3cb43427a1da88fd13 (context), eu-gpsr-regulation-2023-988/p-3da133a76294cf5c57e173ae (cited), eu-gpsr-regulation-2023-988/p-c816bb0317cddeb29dab9c1a (context), eu-gpsr-regulation-2023-988/p-6e4ee6ae619c3255f475cb79 (context), eu-gpsr-regulation-2023-988/p-7669e636baf40268e7dd5617 (cited), eu-gpsr-regulation-2023-988/p-3ba817b723e3f2a7150affcb (context), eu-gpsr-regulation-2023-988/p-114ea9b9d6d168a38a75dd1c (context), eu-gpsr-regulation-2023-988/p-211ef79f446aac98e1f4a1ab (cited), eu-gpsr-regulation-2023-988/p-31954dad0e2718df723c3acf (context), eu-gpsr-regulation-2023-988/p-3ab136dc61cec513ddf037f9 (context), eu-gpsr-regulation-2023-988/p-99d22f97f8c4baa3b5863ec3 (cited), eu-gpsr-regulation-2023-988/p-5ac9dba58ac043b1d2defbc8 (context), eu-gpsr-regulation-2023-988/p-8484324b82178b515dbd3d5f (context), eu-gpsr-regulation-2023-988/p-a441e697c0c565a64799de71 (cited), eu-gpsr-regulation-2023-988/p-fe3f9ceedadfcfb69e47f634 (cited), eu-gpsr-regulation-2023-988/p-9b5dff9efecf781b8be3cc64 (context), eu-gpsr-regulation-2023-988/p-efa125f589d9348593c551e1 (context), eu-gpsr-regulation-2023-988/p-87f4ea9806ec6e63ceffc810 (cited), eu-gpsr-regulation-2023-988/p-70e42b3197b8e3da18c73b14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-867545f5-29d4-4337-b73d-b950e6b4620d","kind":"obligation","title":"Before placing a consumer product on the market, manufacturers must carry out an internal risk analysis and draw up technical documentation, keep it up to date, keep it available to market surveillance authorities for ten years after the product is placed on the market and provide it on request (Regulation (EU) 2023/988 art. 9(2)-(3))","jurisdiction":"EU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"een natuurlijke persoon of rechtspersoon die een product vervaardigt of laat ontwerpen of vervaardigen en het onder de naam of het handelsmerk van die persoon verhandelt"},{"id":"e2","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"Alvorens fabrikanten hun producten in de handel brengen, voeren zij een interne risicoanalyse uit en stellen zij een technische documentatie op met ten minste een algemene beschrijving van het product en de essentiële kenmerken ervan die relevant zijn voor de beoordeling van de veiligheid ervan."},{"id":"e3","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"De fabrikanten zorgen ervoor dat de technische documentatie als bedoeld in lid 2, actueel is."},{"id":"e4","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"en zij stellen de documentatie op verzoek ter beschikking van die autoriteiten."},{"id":"e5","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"Indien dit aangewezen is met betrekking tot mogelijke risico’s in verband met het product, bevat de in de eerste alinea bedoelde technische documentatie waar van toepassing tevens:"},{"id":"e6","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"Zij houden deze documentatie ter beschikking van de markttoezichtautoriteiten gedurende een periode van tien jaar nadat het product in de handel is gebracht"},{"id":"e7","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-211ef79f446aac98e1f4a1ab","quote":"Zij is van toepassing met ingang van 13 december 2024."},{"id":"e8","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-3da133a76294cf5c57e173ae","quote":"ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt"},{"id":"e9","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-99d22f97f8c4baa3b5863ec3","quote":"Diensten mogen niet onder deze verordening vallen."},{"id":"e10","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen."},{"id":"e11","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:"},{"id":"e12","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing."},{"id":"e13","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-fe3f9ceedadfcfb69e47f634","quote":"harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is"},{"id":"e14","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is niet van toepassing op:"},{"id":"e15","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-a441e697c0c565a64799de71","quote":"Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden voor zover er in het Unierecht geen specifieke bepalingen met hetzelfde doel zijn waarin de veiligheid van de betrokken producten wordt geregeld."},{"id":"e16","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"wanneer die natuurlijke persoon of rechtspersoon een product in de handel brengt onder de naam of het handelsmerk van die natuurlijke persoon of rechtspersoon."},{"id":"e17","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"Een andere natuurlijke persoon of rechtspersoon dan de fabrikant die het product substantieel wijzigt, wordt voor de toepassing van deze verordening als fabrikant beschouwd en moet aan de in artikel 9 uiteengezette verplichtingen van de fabrikant voldoen voor het deel van het product waarop de wijziging betrekking heeft of voor het gehele product indien de substantiële wijziging van invloed is op de veiligheid ervan."},{"id":"e18","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-87f4ea9806ec6e63ceffc810","quote":"Een fysieke of digitale wijziging van een product wordt als substantieel beschouwd indien deze van invloed is op de veiligheid van het product en aan de volgende criteria is voldaan:"},{"id":"e19","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"een analyse van de mogelijke met het product verband houdende risico’s en de maatregelen die zijn genomen om dergelijke risico’s weg te nemen of te verminderen, met inbegrip van de resultaten van verslagen over tests die de fabrikant of een ander in zijn naam heeft uitgevoerd"},{"id":"e20","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"een lijst van alle relevante Europese normen als bedoeld in artikel 7, lid 1, punt a), of de andere elementen als genoemd in artikel 7, lid 1, punt b), of artikel 8"},{"id":"e21","sourceId":"eu-gpsr-regulation-2023-988","passageId":"p-7669e636baf40268e7dd5617","quote":"geven de fabrikanten aan welke onderdelen ervan werden toegepast."}],"actor":{"text":"Manufacturers: any natural or legal person who manufactures a product or has it designed or manufactured and markets it under its own name or trademark (art. 3). Under art. 13 a person is also considered a manufacturer, and subject to the manufacturer's art. 9 obligations, when it places a product on the market under its own name or trademark, or, if it is not the manufacturer, when it substantially modifies a product, for the modified part or for the whole product if the substantial modification affects its safety. A physical or digital modification is substantial if it affects safety, changes the product in a way not foreseen in the initial risk assessment, changes the hazard or raises the risk level, and was not made by or for consumers for their own use (art. 13(3)).","evidenceIds":["e1","e16","e17","e18"]},"action":{"text":"Before placing products on the market, carry out an internal risk analysis and draw up technical documentation containing at least a general description of the product and its essential characteristics relevant for assessing its safety; keep the documentation up to date, keep it at the disposal of the market surveillance authorities and make it available to them on request.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Where appropriate in view of possible risks, the documentation also contains, where applicable, an analysis of the possible risks and the measures taken to eliminate or reduce them, including test reports, and a list of the relevant European standards or other elements of arts. 7(1) and 8 applied; partial application is stated (art. 9(2), second and third subparagraphs).","evidenceIds":["e5","e19","e20","e21"]},{"text":"Regulation (EU) 2023/988 applies from 13 December 2024 to products, meaning items supplied or made available, also in the course of providing a service, that are intended for consumers or likely to be used by them even if not intended for them (art. 3, point 1). Services as such are outside it (recital). It applies only in so far as there are no specific provisions of Union law with the same objective regulating the safety of the products concerned (art. 2(1), first subparagraph); where Union law sets specific safety requirements for a product, the Regulation applies only to the aspects and risks those requirements do not cover (art. 2(1), second subparagraph).","evidenceIds":["e7","e8","e9","e10","e15"]},{"text":"This duty is in Chapter III Section 1 (arts. 9 to 18), which does not apply to products to which specific requirements of Union harmonisation legislation apply (art. 2(1), third subparagraph, b)); that legislation is the legislation listed in Annex I to Regulation (EU) 2019/1020 and all other Union legislation harmonising the conditions for marketing products to which that Regulation applies (art. 3, point 27)). Article 2(2) excludes further listed categories.","evidenceIds":["e11","e12","e13","e14"]}],"timing":[{"text":"Keep the documentation available for ten years after the product is placed on the market.","evidenceIds":["e6"]}],"limitations":["Only art. 9(2) and (3) are stated; the other paragraphs of art. 9 were not analysed here.","Evidence is the archived Dutch text of Regulation (EU) 2023/988 as published in the Official Journal; later amendments were not checked. Directly applicable in Belgium; which Belgian authority acts as market surveillance authority was not researched.","For Flie: a construction company that supplies consumer products to clients, including in the course of installation work, may be a distributor or, for products it makes or has made under its own name, a manufacturer; Flie offers no product-safety feature and must not present any record as fulfilling this duty or claim a notification was made.","LR5 improvement 2026-12-11 (Opus, after initial reviews gpsr-split-a/-b): added art. 2(1), first subparagraph (the Regulation applies only where Union law has no specific provisions with the same objective) and art. 13 (who else is considered a manufacturer); quoted the art. 9(2) content items.","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0002198c-1858-4b39-aae4-e1b225b203d6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-13","evidenceIds":["e7"],"note":"Regulation (EU) 2023/988, art. 52: applies from 13 December 2024. Art. 51 has a transitional rule for products placed on the market before that date in conformity with Directive 2001/95/EC."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1379d6f1-b7a5-4889-89c4-7e758404d2af

- inputSha256: `59040973e614349a5396a97c37d02e958a68ae758d5fab1939f0783b3580cf29`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-773fac9bd20bf4bbeb911b74 (context), eu-reach-regulation-1907-2006/p-e5eba2ac8f73340b35fe4a69 (cited), eu-reach-regulation-1907-2006/p-3ab8c8c096a20fac97f8fd66 (cited), eu-reach-regulation-1907-2006/p-e571e655b5e613a0a76d0342 (context), eu-reach-regulation-1907-2006/p-687c240e00982f442c81be8f (context), eu-reach-regulation-1907-2006/p-f4a2eef3daa1605daeeef493 (cited), eu-reach-regulation-1907-2006/p-190658e8f7d7a0c97aad37f7 (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (cited), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (cited), eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-7009ca38141cea48bad5356b (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (cited), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1379d6f1-b7a5-4889-89c4-7e758404d2af","kind":"obligation","title":"REACH Article 37(6) — risk assessment despite low-volume chemical safety report exemption","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e5eba2ac8f73340b35fe4a69","quote":"de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ab8c8c096a20fac97f8fd66","quote":"Wanneer een downstreamgebruiker geen chemischeveiligheidsrapport overeenkomstig lid 4, onder c), opstelt beoordeelt hij het gebruik van de stof, en treft hij passende risicobeheersmaatregelen om ervoor te zorgen dat de risico's voor de gezondheid van de mens en voor het milieu afdoende worden beheerst."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ab8c8c096a20fac97f8fd66","quote":"Deze informatie wordt opgenomen in de door hem opgestelde veiligheidsinformatiebladen."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4a2eef3daa1605daeeef493","quote":"Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"De bepalingen van de titels II, V, VI en VII zijn niet van toepassing voor zover een stof wordt gebruikt:"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"Vrijgesteld van de titels II, V en VI zijn:"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b1dde55bfca38f7c8047a24c","quote":"die zijn geregistreerd overeenkomstig titel II en die in de Gemeenschap worden teruggewonnen indien:"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e4de4660094ecec83326dbd","quote":"De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008."}],"actor":{"text":"Downstream user relying on the Article 37(4)(c) exemption from preparing a chemical safety report.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Assess the substance use and identify and apply appropriate risk-management measures to adequately control human-health and environmental risks. The precise SDS-content qualifier is disputed across language versions and is bounded in limitations.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The downstream user does not prepare a chemical safety report pursuant to Article 37(4)(c), which applies where the downstream user uses in total less than one tonne of the substance per year, on its own or in one or more mixtures.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Article 2(5): Title V (downstream users, which contains Article 37) does not apply to the extent that a substance is used in medicinal products for human or veterinary use or in food or feedingstuffs within the instruments that paragraph lists; such uses are not typical of a construction company.","evidenceIds":["e5"]},{"text":"Article 2(7): substances listed in Annex IV or covered by Annex V, and registered substances that are re-imported or recovered under the conditions of Article 2(7)(c) and (d), are exempt from Title V, which contains Article 37. The annexes themselves are not restated here.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Article 39(1): downstream users must comply with Article 37 within twelve months of receiving a registration number communicated by their suppliers in a safety data sheet.","evidenceIds":["e4"]}],"limitations":["Article 37(4)(c) is a chemical safety report exemption, not an exemption from workplace risk management. It is relevant when a report would otherwise be required under Article 37(4), such as use outside a communicated exposure scenario or use advised against by the supplier. Use within the communicated scenario does not by itself trigger reliance on this exemption. Read Article 38(1)(b) and 38(5): the per-use reporting exemption does not apply when relying on Article 37(4)(c). Article 39 sets separate deadlines. Do not infer a duty to issue an SDS solely from Article 37(6). The annual period of Article 37(4)(c) is quoted in full in e1.","Multilingual finding: the archived Dutch Article 37(6) quotation e3 does not express a necessity qualifier, while the English consolidation of 22 June 2026 expressly qualifies SDS inclusion with necessity and the French consolidation of 1 January 2020 uses an equivalent qualifier. The core assessment/risk-control duty is shared; whether SDS inclusion is unconditional remains unresolved. Do not automate this disputed secondary claim. Verify authentic Official Journal wording and corrigenda before acceptance. Sources: https://eur-lex.europa.eu/eli/reg/2006/1907/2026-06-22/eng and https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A02006R1907-20200101 (Article 37(6)).","LR5 improvement 2026-12-16: quotation e1 now runs to 'per jaar' (Article 37(4)(c) in full) and the stale note that the annual period needed further context was removed (initial review run-lr5-opus-w15-9e77-a f1; GPT-6.2 chatgpt-p1007-20261214-2110 f1). Added from the archived consolidation: the Article 39(1) twelve-month compliance period (e4) the Article 2(5) exclusion of Title V for substances used in medicinal products and food or feed (e5) and the Article 2(7) exemption from Title V (e6). The disputed SDS qualifier of Article 37(6) stays a separate, unresolved point in the next limitation; the authentic Official Journal texts and corrigenda remain unread.","Draft from archived Dutch REACH consolidation of 22 June 2026. Current applicability and authentic publication not independently checked. No executable rule."],"priority":{"level":"P1","rationale":"Small construction companies may handle low quantities of chemicals; the exemption does not remove this express risk-management obligation."},"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","actors":["downstream user"],"evidenceIds":["e1","e2","e3","e5","e6"],"limits":"Article 37(4)(c) is a chemical safety report exemption, not an exemption from workplace risk management. It is relevant when a report would otherwise be required under Article 37(4), such as use outside a communicated exposure scenario or use advised against by the supplier. Use within the communicated scenario does not by itself trigger reliance on this exemption. Read Article 38(1)(b) and 38(5): the per-use reporting exemption does not apply when relying on Article 37(4)(c). Article 39 sets separate deadlines. Do not infer a duty to issue an SDS solely from Article 37(6). The annual period of Article 37(4)(c) is quoted in full in e1."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e8","e9","e10","e11"],"note":"Start of the word \"mixture\" in REACH art. 37(6): art. 57 of Regulation (EC) No 1272/2008 replaced \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (art. 62). Title V of REACH applies since 1 June 2008 with the earlier word."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930

- inputSha256: `7e2e47bc8b20c03f5b391cdc6c4029f988a69294133cb8b657150b0d39cc525e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (context), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (context), eu-clp-regulation-1272-2008/p-d0654686ded04695f919c3bc (context), eu-clp-regulation-1272-2008/p-f6a7cada3320226532858cb3 (cited), eu-clp-regulation-1272-2008/p-7d4bb60f106fa2493facdbb0 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (context), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (context), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930","kind":"obligation","title":"REACH Article 31(5) — language of the safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"Het bepaalde in titel IV is niet van toepassing op de volgende voor de eindgebruiker bestemde ►M3 mengsels ◄ in afgewerkte vorm:"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6a7cada3320226532858cb3","quote":"De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008\nL 353\n1\n31.12.2008"}],"actor":{"text":"Supplier required to provide a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Provide the safety data sheet in an official language of the Member State or States in which the substance or mixture is placed on the market.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Safety data sheet is required and the substance or mixture is placed on the market in the relevant Member State.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"The Member State concerned may provide otherwise.","evidenceIds":["e1","e2"]},{"text":"Article 2(6): Title IV, which contains Article 31, does not apply to the mixtures in finished form intended for the final user that the paragraph lists (medicinal products, cosmetic products, invasive or body-contact medical devices under the stated conditions, and food or feedingstuffs). The list is not restated in full here.","evidenceIds":["e3"]}],"limitations":["Article 31(5) alone does not determine Belgian linguistic-region requirements or the employer's duties to inform workers. Belgian Royal Decree of 7 September 2012 (NUMAC 2012024402), Article 3, is the identified national legal basis for market-region language(s); Article 2 concerns labels, not SDS. FPS Public Health guidance corroborates Article 3. Official consolidated Belgian text was inaccessible during this review; treat the national rule as a linked research lead pending archive/primary-source verification, not a separately evidenced claim in this proposition. Archived national history: the royal decree of 11 February 2010 (reach-clp-implementation-royal-decree-2010-02-11), art. 14 (p-ae75831b48acf13917864ead), replaced art. 12 of the royal decree of 11 January 1993 so that the SDS was drawn up 'in de taal of de talen van het taalgebied waar de gevaarlijke stoffen of mengsels te koop worden aangeboden'; but art. 27 of the same 2010 decree (p-510a78d6f7f6e0a6d35790d3) repealed the 1993 decree from 1 June 2015, as the archived Justel consolidation of the 1993 decree also notes (dangerous-mixtures-royal-decree-1993-01-11, p-6c6f8dcdbdf738d15bd34070). That archived rule is therefore no longer in force, and the Belgian rule that applies now (identified as the royal decree of 7 September 2012) is not archived; its content stays unknown in this record. Market location, not the recipient's personal language preference, is the relevant trigger; an English-only SDS is not automatically sufficient. Amendment markers interrupt the quoted sentence.","LR5 improvement 2026-12-16: added the Article 2(6) exclusion of Title IV for listed finished mixtures (e3), as GPT-6.2 chatgpt-p1007-20261214-2110 f1 asked, and recorded the archived national history found by initial review run-lr5-opus-w15-9e77-b f1: the 2010 replacement of art. 12 of the royal decree of 11 January 1993 lapsed with that decree's repeal on 1 June 2015. The current Belgian language rule (royal decree of 7 September 2012) is not archived and remains a research lead, not a claim of this record; a separate Belgian record is needed once it is archived.","Draft from archived Dutch REACH consolidation of 22 June 2026. Current applicability and authentic publication not independently checked. No executable rule."],"priority":{"level":"P1","rationale":"Site chemical documentation must be intelligible and appropriate to the market; procurement checks can distinguish the supplier duty from the employer's own worker-information duties."},"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","actors":["supplier"],"evidenceIds":["e1","e2","e3"],"limits":"Article 31(5) alone does not determine Belgian linguistic-region requirements or the employer's duties to inform workers. Belgian Royal Decree of 7 September 2012 (NUMAC 2012024402), Article 3, is the identified national legal basis for market-region language(s); Article 2 concerns labels, not SDS. FPS Public Health guidance corroborates Article 3. Official consolidated Belgian text was inaccessible during this review; treat the national rule as a linked research lead pending archive/primary-source verification, not a separately evidenced claim in this proposition. Archived national history: the royal decree of 11 February 2010 (reach-clp-implementation-royal-decree-2010-02-11), art. 14 (p-ae75831b48acf13917864ead), replaced art. 12 of the royal decree of 11 January 1993 so that the SDS was drawn up 'in de taal of de talen van het taalgebied waar de gevaarlijke stoffen of mengsels te koop worden aangeboden'; but art. 27 of the same 2010 decree (p-510a78d6f7f6e0a6d35790d3) repealed the 1993 decree from 1 June 2015, as the archived Justel consolidation of the 1993 decree also notes (dangerous-mixtures-royal-decree-1993-01-11, p-6c6f8dcdbdf738d15bd34070). That archived rule is therefore no longer in force, and the Belgian rule that applies now (identified as the royal decree of 7 September 2012) is not archived; its content stays unknown in this record. Market location, not the recipient's personal language preference, is the relevant trigger; an English-only SDS is not automatically sufficient. Amendment markers interrupt the quoted sentence."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-20","evidenceIds":["e4","e5","e6"],"note":"Start of the word \"mixture\" in REACH art. 31(5): art. 57 of Regulation (EC) No 1272/2008 replaced \"preparation\" when that regulation entered into force. The day is calculated: the twentieth day after publication on 31 December 2008 (art. 62). Art. 31 of REACH, in title IV, applied before that with the earlier word."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-315c22c2-4a64-4d23-b9e8-e05b77206714

- inputSha256: `d1a40235b7b2db71cfc6bbf05a9a53378de2dd0fc1a1477edfea04dd7cfd69fc`
- dependencyDigests: `{}`
- passages: eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-7623fe7a56533f8a7cb2b6a9 (context), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-27fb0f0f22a4e75856690430 (cited), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-fb2e926bbcac27732074b060 (context), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-5599f935d9adc06f4ff10984 (context), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-ca008d3c5e62274ae4e761a1 (cited), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-c8fd3b7d719b2f141c1d61da (cited), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-43fbe0aaa68548594c74ea15 (context), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-b3f58d2cc1968cfd1d2dd0f5 (context), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-e85e6f867f61762194894d80 (cited), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-e21951a6f5758cda87856718 (cited), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-f4fab7a97a892bc1cad974e9 (context), eu-switzerland-joint-committee-decision-1-2012/p-4b98c370625e787d25c71aa3 (context), eu-switzerland-joint-committee-decision-1-2012/p-fbb6536a4f4b186a20d8041b (cited), eu-switzerland-joint-committee-decision-1-2012/p-e42b832b0df15a94e9201f0a (context), eu-switzerland-joint-committee-decision-1-2012/p-64104cc97bc878cb52759591 (cited), eu-switzerland-joint-committee-decision-1-2012/p-8110e6d90dcb63aad1e1b954 (context), eu-switzerland-joint-committee-decision-1-2012/p-c8d2553f3409290814dacca3 (cited), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-2516e52b4b77fcb73a49eb67 (cited), eu-switzerland-free-movement-agreement-consolidated-2021-01-01/p-8c97c886066d2265fd630abc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-315c22c2-4a64-4d23-b9e8-e05b77206714","kind":"reference","title":"EU-Switzerland Agreement on the free movement of persons, Annex II art. 1 (as replaced by Joint Committee Decision No 1/2012): the parties apply Regulations 883/2004 and 987/2009 as listed and amended in part A, with Switzerland counted as a 'Member State'; part A of the 2021 consolidation lists amendments up to Regulation (EU) No 517/2013","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"eu-switzerland-free-movement-agreement-consolidated-2021-01-01","passageId":"p-27fb0f0f22a4e75856690430","quote":"De overeenkomstsluitende partijen komen overeen ten aanzien van de coördinatie van de socialezekerheidsstelsels onderling de rechtshandelingen van de Europese Unie toe te passen zoals vermeld in en gewijzigd bij deel A van deze bijlage, of daarmee gelijkwaardige regels."},{"id":"e2","sourceId":"eu-switzerland-free-movement-agreement-consolidated-2021-01-01","passageId":"p-27fb0f0f22a4e75856690430","quote":"omvat de uitdrukking „lidstaat/lidstaten” niet alleen de staten die vallen onder de desbetreffende rechtshandelingen van de Europese Unie, maar tevens Zwitserland."},{"id":"e3","sourceId":"eu-switzerland-free-movement-agreement-consolidated-2021-01-01","passageId":"p-ca008d3c5e62274ae4e761a1","quote":"DEEL A: RECHTSHANDELINGEN N WAARNAAR WORDT VERWEZEN"},{"id":"e4","sourceId":"eu-switzerland-free-movement-agreement-consolidated-2021-01-01","passageId":"p-ca008d3c5e62274ae4e761a1","quote":"Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels ("},{"id":"e5","sourceId":"eu-switzerland-free-movement-agreement-consolidated-2021-01-01","passageId":"p-c8fd3b7d719b2f141c1d61da","quote":"Verordening (EU) nr. 517/2013 van de Raad van 13 mei 2013"},{"id":"e6","sourceId":"eu-switzerland-free-movement-agreement-consolidated-2021-01-01","passageId":"p-e85e6f867f61762194894d80","quote":"Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad van 16 september 2009 tot vaststelling van de wijze van toepassing"},{"id":"e7","sourceId":"eu-switzerland-free-movement-agreement-consolidated-2021-01-01","passageId":"p-e21951a6f5758cda87856718","quote":"Verordening (EU) nr. 1224/2012 van de Commissie van 18 december 2012"},{"id":"e8","sourceId":"eu-switzerland-joint-committee-decision-1-2012","passageId":"p-fbb6536a4f4b186a20d8041b","quote":"Bijlage II bij de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen („de Overeenkomst”) wordt vervangen door de bijlage bij dit besluit."},{"id":"e9","sourceId":"eu-switzerland-joint-committee-decision-1-2012","passageId":"p-64104cc97bc878cb52759591","quote":"Dit besluit treedt in werking op de dag volgende op die waarop het wordt vastgesteld."},{"id":"e10","sourceId":"eu-switzerland-joint-committee-decision-1-2012","passageId":"p-c8d2553f3409290814dacca3","quote":"van 31 maart 2012"},{"id":"e11","sourceId":"eu-switzerland-joint-committee-decision-1-2012","passageId":"p-c8d2553f3409290814dacca3","quote":"De Overeenkomst werd ondertekend op 21 juni 1999 en is op 1 juni 2002 in werking getreden."},{"id":"e12","sourceId":"eu-switzerland-free-movement-agreement-consolidated-2021-01-01","passageId":"p-2516e52b4b77fcb73a49eb67","quote":"02002A0430(01) — NL — 01.01.2021 — 004.001"}],"actor":{"text":"The parties to the EU-Switzerland Agreement on the free movement of persons and the institutions applying it, including in postings between Switzerland and Belgium.","evidenceIds":["e1"]},"action":{"text":"Apply between themselves, for the coordination of social security, the EU acts listed and amended in part A of Annex II, or equivalent rules; in those acts 'Member State' includes Switzerland.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Part A of Annex II in the consolidation of 1 January 2021 lists Regulation 883/2004 as amended by Regulations (EC) No 988/2009 and (EU) No 1244/2010, 465/2012, 1224/2012 and 517/2013, and Regulation 987/2009 as amended by Regulations (EU) No 1244/2010, 465/2012 and 1224/2012, each with adaptations for Switzerland.","evidenceIds":["e3","e4","e5","e6","e7"]}],"timing":[{"text":"Annex II in this form was introduced by Joint Committee Decision No 1/2012 of 31 March 2012, which replaced the previous Annex II and entered into force on the day after its adoption; the Agreement itself entered into force on 1 June 2002.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Sources: EU-Switzerland Joint Committee Decision No 1/2012 (2012/195/EU, OJ L 103 of 13 April 2012; eu-switzerland-joint-committee-decision-1-2012) and the EUR-Lex consolidated Dutch text of the Agreement to 1 January 2021 (eu-switzerland-free-movement-agreement-consolidated-2021-01-01), which states it is for information only and not legally binding. Annex II art. 1 is passage p-27fb0f0f22a4e75856690430.","Later amendments of Regulations 883/2004 and 987/2009 (Regulations (EU) No 1372/2013, 1368/2014, 2017/492 and 2026/2359) are not listed in part A of the 2021 consolidation; later Joint Committee decisions were not searched, so whether those amendments apply with Switzerland is unknown. Part A still lists Regulations 1408/71 and 574/72 (items 3 and 4); their remaining role and the Swiss adaptations were not read.","For Flie: postings between Belgium and Switzerland follow the coordination rules as taken into Annex II, not automatically the latest EU wording; Flie records the certificate period as provided by the administrator and does not decide the applicable legislation.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e12","e5"],"note":"The list in part A of Annex II is quoted from the EUR-Lex consolidation of the EU-Switzerland Agreement as it stood on 1 January 2021, so the date is that of the consolidated version. Annex II art. 1 itself was introduced by Joint Committee Decision No 1/2012 of 31 March 2012, and the amendments listed were added later; the start of the protocol that added Regulation (EU) No 517/2013 is not archived. The list probably applied in this form before this date."},"applicationUntil":{"status":"UNKNOWN","note":"The consolidation shows the text on 1 January 2021 only; later decisions of the Joint Committee were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0ac401d0-cad6-48d7-9e97-6e86fc4b7769

- inputSha256: `c3504e5bdfbbe915a0504c039b65c1945a664157bbb363173a177277cccf72eb`
- dependencyDigests: `{}`
- passages: fedris-accident-form-standard/p-1aab744dd6cd721fc27fc925 (cited), fedris-accident-form-standard/p-27d107be8281dbb3f80130e6 (context), fedris-accident-form-a4/p-44cdd56b368d19b98ba00953 (cited), fedris-accident-form-a4/p-c5716650b89f3fdddafa7ca4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ac401d0-cad6-48d7-9e97-6e86fc4b7769","kind":"reference","title":"Fedris standard declaration form (model of 1 July 2022): the employer identifies itself by enterprise and NSSO numbers (and establishment unit), and records the accident day, date and time, the date and time the employer was informed, accident type, the victim's working hours that day and the place, which for a temporary or mobile site may be limited to postcode and site number (form, not law)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"AANGIFTE VAN ARBEIDSONGEVAL vanaf 1/7/2022"},{"id":"e2","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"Stuur dit formulier, binnen de 8 dagen na het ongeval naar de verzekeraar, samen met het medisch attest"},{"id":"e3","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"21 Dag van het ongeval:"},{"id":"e4","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"22 Datum van kennisgeving aan de werkgever:"},{"id":"e5","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"23 Aard van het ongeval:"},{"id":"e6","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"24 Werktijdregeling van de getroffene op de dag van het ongeval:"},{"id":"e7","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"25 Plaats van het ongeval:"},{"id":"e8","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"(in geval van een tijdelijke of mobiele werkplaats kan u het beperken tot de postcode en het werfnummer)"},{"id":"e9","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"1 Ondernemingsnummer:"},{"id":"e10","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"vestigingseenheidsnummer"},{"id":"e11","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"op de telewerkplaats"},{"id":"e12","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"Nummer verzekeringspolis:"},{"id":"e13","sourceId":"fedris-accident-form-a4","passageId":"p-44cdd56b368d19b98ba00953","quote":"Stuur dit formulier, binnen de 8 dagen na het ongeval naar de verzekeraar, samen met het medisch attest van eerste"},{"id":"e14","sourceId":"fedris-accident-form-a4","passageId":"p-44cdd56b368d19b98ba00953","quote":"ASR-nummer:"},{"id":"e15","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":" RSZ: "}],"actor":{"text":"Employer completing the paper accident declaration for its insurer.","evidenceIds":["e1","e2"]},"action":{"text":"Fills in its enterprise number, NSSO number and, with several establishments, establishment unit number, the insurance policy number, and the accident fields: day, date and time of the accident, date and time the employer was informed, whether it was an accident at work or a commuting accident, the victim's working hours on that day and the place of the accident (company address, telework place, public road or another place, with a site number field).","evidenceIds":["e3","e4","e5","e6","e7","e9","e10","e11","e12","e15"]},"conditions":[{"text":"For a temporary or mobile site, the address of the place of the accident may be limited to the postcode and the site number.","evidenceIds":["e8"]}],"timing":[{"text":"Both form versions instruct sending the form to the insurer within 8 days after the accident together with the medical certificate; the A4 version carries a field for the ASR number of a portal declaration.","evidenceIds":["e2","e13","e14"]}],"limitations":["Form, not law: Fedris accident-at-work declaration form for the private sector (fedris-accident-form-standard, with the readable 4xA4 version fedris-accident-form-a4). The form model is set by the management committee for accidents at work under art. 62 of the Accidents at Work Act and art. 3 of the royal decree of 12 March 2003; field numbering and content may change with a new model. The PDF text extraction interleaves the form's columns, so the archived text does not show field layout or code lists.","The site number (\"werfnummer\") is not defined on the form; whether it means the declaration-of-works number or the company's own site reference was not verified.","The companion source fedris-accident-declaration-fields-and-codes (field definitions and code lists) was not read in this batch.","The form's deadline wording is not the full rule. The binding rule is in the royal decree of 12 March 2003 (lk-58583efa-c85d-4eba-8db6-6f0e89729f03, lk-d3e8196d-2f40-428a-9197-6b9b682eced5): art. 2 counts the eight days from the day after the accident (p-944d2b380dbce80696c973cb), exempts a light accident recorded in the register of Codex art. I.5-6, § 3 from declaration, with eight days from being informed of an aggravation, and art. 5 has the medical certificate sent to the insurer as soon as the employer has it (p-75248c1f962d00ee900c1108).","Relevance for Flie: the accident time, the time the employer was told, the planned working hours and the site can be prefilled from Flie records as a draft only; Flie must not file or claim to have filed a declaration.","LR5 improvement 2026-12-11: the form's 'RSZ:' field quoted for the NSSO number (e15); a limitation now points to arts. 2 and 5 of the royal decree of 12 March 2003 as the binding deadline rule (counting from the day after the accident, light-accident exemption, medical certificate as soon as available).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e1"],"note":"The standard accident report form of Fedris states that it is for use from 1 July 2022. This is an official form, not a legal text; the A4 version cited is undated. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c

- inputSha256: `e847a44a7a887d25cf45bb4f417f7e7db934cd7ace885fcfef5969088ce8d955`
- dependencyDigests: `{}`
- passages: flemish-central-heating-annex-iii-forms-gazette-2019-09-26/p-580a01628236dcd6d98cab42 (context), flemish-central-heating-annex-iii-forms-gazette-2019-09-26/p-4e40ab377b094355e4707b9d (cited), flemish-central-heating-annex-iii-forms-gazette-2019-09-26/p-72740ff5281789f63cbe6e3f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-5b1ebba03d7c0f35c00e493f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-7f5340122ad94406b7018ebc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-4db5ba1e0c0dba5fe9fc1e62 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-24437e1e456317a01ab919d1 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0f5ca7d2af33a96900233515 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-fd2cbba26142f6e3d57ac11d (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-d425f682fe97968b7d4c097c (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-d113afdcd2effdedd77c017b (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-ce37a4693381fc86d91078ea (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-e00737f0ee41d8d0d82c3071 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-37207c3a7881024fc8f5b439 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c","kind":"reference","title":"Central heating appliances decree, art. 15, § 5 and annex III (Codex version of annex III from 1 October 2019): a cleaning certificate, combustion certificate or inspection report is valid only if it contains at least the data asked in the applicable annex III model (I cleaning certificate, II combustion certificate, III inspection report); art. 221 of the Flemish government decree of 3 May 2019 (Gazette 26 September 2019) replaced at least the table of point I","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-annex-iii-forms-gazette-2019-09-26","passageId":"p-4e40ab377b094355e4707b9d","quote":"Art. 221. In bijlage III bij hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van\n18 maart 2016, worden de volgende wijzigingen aangebracht:\n1° in punt I wordt de tabel vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"Modellen van attesten en rapporten"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-24437e1e456317a01ab919d1","versionStart":"2024-07-01","quote":"§5. Een behoorlijk ingevuld reinigingsattest, verbrandingsattest of keuringsrapport bevat minstens de gegevens, gevraagd in het toepasselijke model uit bijlage III in duidelijk leesbare alfanumerieke tekens. Een rapport of attest is enkel geldig indien het behoorlijk werd ingevuld."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"Art. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"I. Model van het reiningingsattest"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"II. Model van het verbrandingsattest"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"III. Model van het keuringsrapport"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0f5ca7d2af33a96900233515","versionStart":"2024-07-01","quote":"§6. De persoon die het keuringsrapport, reinigings- of verbrandingsattest opstelt en overhandigt aan de eigenaar of gebruiker van een centraal stooktoestel op gasvormige of vloeibare brandstof, moet op het moment van de uitreikingen daarvan over een erkenning als vermeld in hoofdstuk IV beschikken."},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0f5ca7d2af33a96900233515","versionStart":"2024-07-01","quote":"Een schoorsteenveger mag alleen een reinigingsattest opstellen voor het gedeelte reinigen en controleren van het rookgasafvoerkanaal."},{"id":"e10","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-d425f682fe97968b7d4c097c","quote":"in punt I wordt de tabel vervangen door wat volgt:\n(Beeld niet opgenomen om technische redenen, zie B.St. van 26-09-2019, p. 88847)"},{"id":"e11","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-e00737f0ee41d8d0d82c3071","quote":"Art. 221. Dit artikel wijzigt bijlage III bij het Stooktoestellenbesluit.\nDe formulieren werden aangepast aan de formulering die gebruikt wordt in de regelgeving.\nVoor het keuringsrapport wordt nu ook een modelformulier opgesteld."}],"actor":{"text":"The person who draws up and hands over a cleaning certificate, combustion certificate or inspection report; for an appliance on gaseous or liquid fuel that person must hold a recognition at that moment, and a chimney sweep may draw up a cleaning certificate only for the cleaning and checking of the flue.","evidenceIds":["e3","e8","e9"]},"action":{"text":"Fills in at least the data asked in the applicable annex III model: model I for the cleaning certificate, model II for the combustion certificate and model III for the inspection report. Art. 221, 1° of the decree of 3 May 2019 replaces the table of point I (the cleaning certificate model); both the Gazette excerpt and the Justel text of art. 221 can be read only up to that opening, after which Justel shows an image note referring to the Gazette page 88847. The explanatory note to the decree, which is not law, says that art. 221 amends annex III, that the forms were adapted to the wording used in the regulations and that a model form is now also drawn up for the inspection report.","evidenceIds":["e1","e2","e3","e5","e6","e7","e10","e11"]},"conditions":[{"text":"A certificate or report is valid only if properly completed with at least the data of the applicable annex III model, in clearly legible characters.","evidenceIds":["e3"]}],"timing":[{"text":"The Codex consolidation gives annex III, with its three models, in a version from 1 October 2019.","evidenceIds":["e2","e4"]}],"limitations":["The forms are printed as tables whose text layer does not extract (the extracted text is garbled), so only the opening of art. 221 can be quoted, and the Codex copy gives only the models' titles. The Justel text of the decree (flemish-environment-agriculture-amendment-decree-2019-05-03) does not help: after '1° in punt I wordt de tabel vervangen door wat volgt:' it shows only '(Beeld niet opgenomen om technische redenen, zie B.St. van 26-09-2019, p. 88847)' and then the next chapter, so even there only point I's table replacement is machine-readable and models II and III are not quotable. The explanatory note to the decree says of art. 221 that the forms were adapted to the wording used in the regulations and that a model form is now also drawn up for the inspection report; the note is not law, and it does not say what the models contain. That art. 221 also replaces the models of point II (combustion certificate) and point III (inspection report), and the field lists below, were read from the rendered pages of the Gazette excerpt (PDF pages 193 to 196, pp. 88847 to 88850); they are not claims of this proposition and are not machine-checked. A human should confirm them against the Gazette before they are used, for example before a Flie certificate template is presented as following the official model.","Cleaning certificate (reinigingsattest), as read: certificate number; company (name, address, phone, e-mail, enterprise number, also for self-employed); technician (name; recognised technician with GV / TV number, or chimney sweep); date and working time from-to; customer (name, address, phone, e-mail) and the appliance's address if different; appliance characteristics (central yes/no, type B open or type C closed per NBN CR 1749; gas: natural gas, LPG, non-premix GI, premix GI, fan burner GII; liquid fuel; solid fuel: wood pellets, logs, other); appliance and burner make, type, year, serial number, nominal output (kW) and burner rate; flue cleaning and check (sweeping, check of good working, backdraught check with a detector); appliance cleaning per fuel (all: ventilation of the boiler room, flue-side tightness; gas: dust removal, burner beds and heat exchanger (GI) or boiler (GII), fan and burner; liquid: filters, boiler, burner; solid: general state, internal parts); defects not removable by the cleaning, measures to remove them, other remarks; the date before which the next cleaning of the appliance and of the flue must take place; signatures of the technician or professional and of the customer (for acknowledgement).","Combustion certificate (verbrandingsattest), as read: maintenance or first-use inspection; the same company, technician, customer and appliance blocks; date and working time; measurements per fuel (1 liquid, 2 gas, 3 solid) with an initial test (Proef I) and final test (Proef II, low or high load): boiler temperature; nozzle make, type, rate and angle; pump pressure; gas pressure at meter, gas block and burner bed; smoke index (Bacharach); O2, CO2, CO (mg/kWh); flue-gas and combustion-air temperature and net temperature; combustion efficiency (Hi and Hs); OK / not OK for smoke index, CO and efficiency; no visible oil trace, no condensation in the flue (type B), rarely nuisance smoke (solid); safe-state checks: flue draught (Pa), ventilation of the boiler room, flue tightness (type C), tightness of the fuel supply (gas meter to appliance); the printout of the electronic analyser must be attached; final assessment (works well or not, safe or not); date before which the next combustion check is due; defects and remarks; signatures.","Inspection report (keuringsrapport), as read: report number; company, technician (recognition number GV / TV), date and working time, customer and appliance blocks, with energy labels (gas: none, white, HR, HR+, HR-top; liquid: none, Optimaz, Optimaz Elite); OK / not OK checks of user and maintenance instructions; burner (set output in kW, pre-filter, one- or two-pipe connection); boiler (casing, insulation, stability, accessibility); ventilation of the boiler room (direct or indirect, vent sections in cm²); hydraulics (leaks, safety valve, expansion vessel with pre-pressure; boiler safety valve and sanitary expansion vessel); flue-gas connection and flue (material, diameter, length, bends, measuring opening, height, outlet, draught regulator, insulation and condensation traces); electrical installation (fuse, switch, aquastat, signal lamps, earthing); final assessment (appliance, flue, boiler room compliant; combustion check with the combustion certificate attached); date of the next maintenance; defects, measures and remarks; signatures. The report says it must be kept with the appliance as long as the appliance is used unchanged.","The models' footers refer to www.veiligverwarmen.be and to the privacy statement of the Flemish department of Environment; they also say the certificates of at least the last two maintenance visits are kept available to supervisors (compare lk-4c47150d). Whether annex III was amended after 26 September 2019 was not checked beyond the Codex consolidation, which shows this version from 1 October 2019.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","10 December 2026: the form field lists in the limitations above were not checked in this review either; the saved Gazette text of the forms cannot be read by machine. Only the claims and their quotations were checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of art. 15 of the decree of 8 December 2006, the latest version start among the quoted articles. Annex III stands in its version from 1 October 2019. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb

- inputSha256: `696668c513ab9ac8645754e69fe6cf85068df443bb7ca9425606688a827b609f`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-e0a0c67c4c5a4da5de35f8ea (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e3dc7606d4a56c4e966936e9 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-40be6e32ad6337c525edbb48 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-6e7c86649098153e1c1f8e06 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ad58c1b1539a112debaa0b2f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-cd6a71735b1c71e642d60cd3 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-a939981ffdebae50174e0fa2 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-cdeea76992234cf025f4f318 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-24a3835b1ef6c304c843741c (context), flemish-central-heating-maintenance-decree-2006-12-08/p-67cafe0ca06abf01d37d0bd7 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-bd6d82b5b2abaa6ede61457e (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-463db650dad03c9d68dd0a6b (context), flemish-central-heating-maintenance-decree-2006-12-08/p-7a6ce9e8de9e024a216827c0 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-1586f2dd7645ba5ac21b7a18 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-149a7c95df6858720309442b (context), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-f7b849b57cb9a277fcaf553b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb","kind":"reference","title":"Central heating appliances decree (8 December 2006) as archived on 9 December 2026: the heating audit (verwarmingsaudit) and the recognition of technicians and training centres no longer have operative text in this decree; art. 9 (since 1 July 2024), art. 14 (since 1 July 2024) and arts. 16 to 30 appear only as '...', and the definitions refer technicians and training centres to VLAREL (decree of 19 November 2010)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e3dc7606d4a56c4e966936e9","versionStart":"2024-07-01","quote":"ART. 9. (vanaf 2024-07-01)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ad58c1b1539a112debaa0b2f","versionStart":"2024-07-01","quote":"ART. 14. (vanaf 2024-07-01)"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-cdeea76992234cf025f4f318","quote":"HOOFDSTUK V Erkenning van een technicus vloeibare brandstof, een technicus gasvormige brandstof of een technicus verwarmingsaudit"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-bd6d82b5b2abaa6ede61457e","versionStart":"2011-01-01","quote":"ART. 16. (vanaf 2011-01-01)"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-1586f2dd7645ba5ac21b7a18","versionStart":"2011-01-01","quote":"ART. 30. (vanaf 2011-01-01)"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b0690b4b4186fac732ddacc4","versionStart":"2026-12-11","quote":"28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"29° erkend opleidingscentrum gasvormige brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-a939981ffdebae50174e0fa2","quote":"9. (01/07/2024 - ...)"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"30° ...;"}],"actor":{"text":"Readers of the decree looking for heating-audit and recognition rules (heating companies, technicians).","evidenceIds":["e3"]},"action":{"text":"Records that the archived consolidated text contains no operative wording for art. 9 (in chapter III on the obligations of the user and the owner), art. 14 or the recognition articles 16 to 30; recognised technicians and training centres are defined by reference to VLAREL.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"timing":[{"text":"Art. 9 and art. 14 show a version from 1 July 2024 without text; arts. 16 to 30 a version from 1 January 2011 without text.","evidenceIds":["e1","e2","e4","e5","e8"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: arts. 9 and 14 from 1 July 2024; arts. 16 to 30 from 1 January 2011. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The archived text does not say what art. 9 contained or that it concerned the heating audit. '...' in Codex usually means the provision is repealed, but the archived text does not show the repealing acts; whether art. 9 was repealed or replaced elsewhere (for example by an Energy Decree or Energy Order obligation on boiler or heating-system inspection) was not verified. The chapter V heading still names a 'technicus verwarmingsaudit' and the archived VLAREL mentions the heating audit; both may be historical.","This proposition records an absence in one archived text; it does not establish that no heating-audit duty exists in Flemish law.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passages p-b0690b4b4186fac732ddacc4, p-69aadf019756ac9b460fd406). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definitions 28° to 30° keep the same wording in both, so the reading is the same before and after 11 December 2026.","LR5 improvement 2026-12-11: art. 2 evidence (e6, e7 and e9) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen versions of arts. 9 and 14 of the decree of 8 December 2006, which are empty from that date. The definitions of art. 2 quoted from the version of 11 December 2026 have the same words in the version of 1 July 2024 (passages p-e4b98a74258fdbd527757179 and p-e0a0c67c4c5a4da5de35f8ea)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8241c809-f724-46f0-8a9a-80570440fb41

- inputSha256: `e49cf3d49d04d2a9a4fda3570c05bfa96e5e82931b41b4a2d244b94af04c1ee5`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-0f5ca7d2af33a96900233515 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-7f5340122ad94406b7018ebc (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ad58c1b1539a112debaa0b2f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-cd6a71735b1c71e642d60cd3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-9e4b80101451184c3d1708af (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e0a0c67c4c5a4da5de35f8ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8241c809-f724-46f0-8a9a-80570440fb41","kind":"deadline","title":"Central heating appliances decree, art. 15, § 7 and art. 31: the person who carried out the first-use inspection or the full maintenance, or his appointee, reports the appliance's characteristics (type, location, output, fuel, burner technology, construction year) and the activity (type, date, final assessment) through the VEKA web application into the database of art. 12.5.1 of the Energy Decree, in the format VEKA sets, within thirty days; first reports from 1 September 2023","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-4349d07046d77e070535bf8a","versionStart":"2024-07-01","quote":"§7. De persoon die de keuring of de volledige onderhoudsbeurt heeft uitgevoerd of zijn aangestelde doet melding van de kenmerken van het centraal stooktoestel zoals het type toestel, de locatie, het vermogen, de brandstof, de brandertechnologie, het bouwjaar en de kenmerken van de keuring of de volledige onderhoudsbeurt, zoals het type activiteit, de datum van uitvoering van de activiteit en de eindbeoordeling, en dit via de webapplicatie van het VEKA in de databank, vermeld in artikel 12.5.1 van het Energiedecreet van 8 mei 2009."},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-4349d07046d77e070535bf8a","versionStart":"2024-07-01","quote":"De voormelde melding gebeurt volgens het formaat dat het VEKA vastlegt. De voormelde melding gebeurt binnen dertig dagen na de uitvoering van de keuring of de volledige onderhoudsbeurt."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ef8d1be09c7566dd253abf29","versionStart":"2023-08-28","quote":"In afwijking van artikel 15, §7, in fine, gebeurt de melding voor het eerst vanaf 1 september 2023."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ef8d1be09c7566dd253abf29","versionStart":"2023-08-28","quote":"ART. 31. (vanaf 2023-08-28)"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-cd6a71735b1c71e642d60cd3","versionStart":"2024-07-01","quote":"ART. 15. (vanaf 2024-07-01)"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e4b98a74258fdbd527757179","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"20° bouwjaar : Het bouwjaar van het toestel, bepaald uit de informatie vermeld op de kenplaat van de ketel of brander. Indien geen kenplaat aanwezig is of indien de kenplaat onleesbaar is, dan wordt het bouwjaar van het toestel afgeleid uit de factuur van plaatsing, uit het keuringsrapport of uit de technische documentatie van de ketel. Indien het bouwjaar van de ketel verschilt van het bouwjaar van de brander, wordt het bouwjaar van het stooktoestel gelijkgesteld aan het bouwjaar van de ketel;"}],"actor":{"text":"The person who carried out the first-use inspection or the full maintenance, or his appointee ('zijn aangestelde').","evidenceIds":["e1"]},"action":{"text":"Reports the characteristics of the central heating appliance (type, location, output, fuel, burner technology, construction year) and of the inspection or full maintenance (type of activity, date, final assessment) through the VEKA web application into the database of art. 12.5.1 of the Energy Decree, in the format VEKA sets.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies to the first-use inspection and the full maintenance; a partial maintenance is not named.","evidenceIds":["e1","e2"]},{"text":"The construction year is taken from the boiler or burner nameplate, otherwise from the installation invoice, inspection report or technical documentation; if boiler and burner differ, the boiler's year counts.","evidenceIds":["e6"]}],"timing":[{"text":"Within thirty days after the inspection or full maintenance; by derogation, reports are made for the first time from 1 September 2023 (art. 31, since 28 August 2023). Art. 15 in this wording since 1 July 2024.","evidenceIds":["e2","e3","e4","e5"]}],"quantities":[{"text":"Thirty days.","evidenceIds":["e2"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 15 from 1 July 2024; art. 31 from 28 August 2023; art. 2 from 1 July 2024 to 10 December 2026. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The VEKA web application, its format, authentication and whether an API exists were not researched; Flie must not claim a report was filed unless VEKA's own confirmation is recorded, and must not send reports to VEKA without explicit authorisation. Art. 12.5.1 of the Energy Decree was not read.","'Zijn aangestelde' suggests an employer or office worker may file for the technician; who exactly may file and under which credentials is not settled here.","Successor version: the saved Codex copy holds a new version of art. 2 from 11 December 2026 (passage p-b0690b4b4186fac732ddacc4). It changes only 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definition 20° keep the same wording there. This proposition quotes the version from 1 July 2024 to 10 December 2026; the reading it records is unchanged from 11 December 2026 as far as the saved text shows.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e6"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of the decree of 8 December 2006 with the definition quoted here (point 20°). The version from 11 December 2026 has the same words for it; the two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-92a78865-d6e4-4aaf-b176-4bbb519c9174

- inputSha256: `75077abbc600fd1eb6cf4e8e4e5fe6c677603b0599dca1703e3e5e969168749f`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-270d7e5e132af13c62853f59 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-f8765eaa4f2818f1a69373fd (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ca79c331d570326f9127dda2 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ecf4a673aba3fc616b1df167 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-380b463faa57f85373f850e0 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-90298e95a41ddebbb720ec71 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-8fd9c3689693bf58dd2cf46b (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e0a0c67c4c5a4da5de35f8ea (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e3dc7606d4a56c4e966936e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92a78865-d6e4-4aaf-b176-4bbb519c9174","kind":"threshold","title":"Central heating appliances decree, art. 5 (from 1 October 2019): a gas central heating appliance is in good working order when there is no unintended flue condensation and at operating temperature CO is at most 150 mg/kWh (undiluted, 0 % O2) with combustion efficiency (Hi) at least 88 % for B1 appliances and 90 % for others; safe working order for type B requires draught of at least -3 Pa for natural draught (between -3 and -5 Pa noted on the certificate), ventilation per good practice and tight gas supply lines; for type C sound and tight flue parts, tight gas supply and ventilation per good practice","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-f8765eaa4f2818f1a69373fd","versionStart":"2019-10-01","quote":"ART. 5. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ca79c331d570326f9127dda2","versionStart":"2019-10-01","quote":"§ 1. Een centraal stooktoestel gevoed met gasvormige brandstof, wordt geacht in goede staat van werking te zijn als het zo afgesteld is dat :"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ca79c331d570326f9127dda2","versionStart":"2019-10-01","quote":"1° er geen condensatie optreedt in het rookgasafvoerkanaal, tenzij het ervoor is voorzien;"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ca79c331d570326f9127dda2","versionStart":"2019-10-01","quote":"B1-toestellen | 150 | 88"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ca79c331d570326f9127dda2","versionStart":"2019-10-01","quote":"niet B1-toestellen | 150 | 90"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ca79c331d570326f9127dda2","versionStart":"2019-10-01","quote":"Het CO-gehalte is de onverdunde waarde of de waarde bij 0 % restzuurstof."},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ca79c331d570326f9127dda2","versionStart":"2019-10-01","quote":"Indien het bouwjaar van het centraal stooktoestel niet bepaald kan worden op de wijze beschreven in de definitie onder artikel 2, 20°, dan wordt het centrale stooktoestel ingedeeld in de eerste groep (gebouwd vóór 1/1/1988)."},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ecf4a673aba3fc616b1df167","versionStart":"2019-10-01","quote":"Voor centrale stooktoestellen waarbij de rookgassen worden afgevoerd op basis van natuurlijke trek betekent dit een druk van minstens -3 Pa bij werking bij normale weersomstandigheden. Bij een druk tussen -3 Pa en -5 Pa wordt dit als opmerking op het reinigings- en verbrandingsattest vermeld;"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ecf4a673aba3fc616b1df167","versionStart":"2019-10-01","quote":"2° het stooklokaal voldoende verlucht is en er voldoende aanvoer is van verbrandingslucht; dit betekent een verluchting in overeenstemming met de code van goede praktijk;"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ecf4a673aba3fc616b1df167","versionStart":"2019-10-01","quote":"3° de dichtheid van de toevoerleidingen van de gasvormige brandstof altijd verzekerd is."},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-90298e95a41ddebbb720ec71","versionStart":"2019-10-01","quote":"1° de rookgasafvoerende delen geplaatst zijn volgens de code van goede praktijk, en de goede werking en de dichtheid ervan steeds verzekerd zijn;"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-90298e95a41ddebbb720ec71","versionStart":"2019-10-01","quote":"2° de dichtheid van de toevoerleiding van de gasvormige brandstof steeds verzekerd is;"},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"45° toestel type B1: toestel type B uitgerust met een valwindafleider/trekonderbreker, dat zijn verbrandingslucht haalt uit het lokaal waar het geplaatst is en dat aangesloten dient te worden op een leiding voor de afvoer voor verbrandingsgassen met natuurlijke trek."},{"id":"e14","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ca79c331d570326f9127dda2","versionStart":"2019-10-01","quote":"De metingen worden uitgevoerd wanneer het toestel op bedrijfstemperatuur is."},{"id":"e15","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-90298e95a41ddebbb720ec71","versionStart":"2019-10-01","quote":"3° de ventilatie van het stooklokaal in overeenstemming is met de code van goede praktijk."}],"actor":{"text":"The technician assessing a gas-fired central heating appliance during inspection or maintenance (and the user, who must keep it in good and safe working order under art. 8).","evidenceIds":["e2"]},"action":{"text":"Treats a gas appliance as in good working order only if there is no unintended flue condensation and the CO and efficiency values are met, and as in safe working order if the flue, ventilation and gas-tightness conditions for its connection type are met.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Measured at operating temperature; CO is the undiluted value or the value at 0 % residual oxygen.","evidenceIds":["e6","e14"]},{"text":"If the construction year cannot be determined as described in art. 2, 20°, the appliance is classed in 'the first group (built before 1/1/1988)' (see limitations: the table has no such groups).","evidenceIds":["e7"]},{"text":"B1 appliance: a type B appliance with a draught diverter, drawing combustion air from the room and connected to a natural-draught flue.","evidenceIds":["e13"]},{"text":"Type B: natural-draught pressure at least -3 Pa in normal weather; a pressure between -3 and -5 Pa is noted as a remark on the cleaning and combustion certificate; ventilation per good practice; gas supply lines always tight.","evidenceIds":["e8","e9","e10"]},{"text":"Type C: flue parts placed per good practice, working and tight; gas supply line tight; boiler-room ventilation per good practice.","evidenceIds":["e11","e12","e15"]}],"timing":[{"text":"In this wording since 1 October 2019.","evidenceIds":["e1"]}],"quantities":[{"text":"CO max. 150 mg/kWh; efficiency (Hi) min. 88 % (B1) or 90 % (other); draught min. -3 Pa, remark between -3 and -5 Pa.","evidenceIds":["e4","e5","e8"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 5 from 1 October 2019. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The last sentence of art. 5, § 1 assigns appliances with an unknown construction year to 'de eerste groep (gebouwd vóór 1/1/1988)', but the current table has no construction-year groups (only B1 and non-B1). This looks like a remnant of an earlier version; a human should check the authentic text before relying on it.","Art. 5, § 3 appears as '...'. Gas-installation safety rules outside this decree (for example NBN D 51-003) were not read.","Successor version: the saved Codex copy holds a new version of art. 2 from 11 December 2026 (passage p-69aadf019756ac9b460fd406). It changes only 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definition 45° keep the same wording there. This proposition quotes the version from 1 July 2024 to 10 December 2026; the reading it records is unchanged from 11 December 2026 as far as the saved text shows.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e13"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of the decree of 8 December 2006 with the definition quoted here (point 45°). The version from 11 December 2026 has the same words for it; the two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7107d8b-423a-4a88-afda-413f114f4967

- inputSha256: `3b0fd4aacc1e987becbb124703ea9937cc2a39ab97dbc55a0387837a594ea93f`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-00526488d4926a907a319a47 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-dff0a7c7fb70f6ad900e563d (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-438ff8416e5252361bc1ca61 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-c0244687648bdc1e30819462 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-a2067287e0999c06e9f27028 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-f2d204e1f0b70367db2d72e9 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e2411e7969d69f2c274a99f4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-65e7c95e296ffef41dc4b3a8 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-59e20135c7215adfdd4f05ba (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-403eed89bc5d4059435b4392 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7107d8b-423a-4a88-afda-413f114f4967","kind":"obligation","title":"Central heating appliances decree, art. 7, §§ 1-2 and art. 12, § 4: the owner of a new central heating appliance has its good and safe working order inspected before the user puts it into use; for liquid and gas appliances the inspection is done by a technician recognised for that fuel, for solid fuel a trained professional may also do it; gas appliances first used before 1 June 2010 are exempt","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-dff0a7c7fb70f6ad900e563d","versionStart":"2014-10-04","quote":"ART. 7. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-dff0a7c7fb70f6ad900e563d","versionStart":"2014-10-04","quote":"Keuring voor de eerste ingebruikname van een nieuw centraal stooktoestel"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-438ff8416e5252361bc1ca61","versionStart":"2014-10-04","quote":"§ 1. De eigenaar van een nieuw centraal stooktoestel zorgt ervoor dat de goede en veilige staat van werking van het toestel, vóór de ingebruikname door de gebruiker, gekeurd wordt."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-438ff8416e5252361bc1ca61","versionStart":"2014-10-04","quote":"In afwijking van het bepaalde in het eerste lid is de eigenaar van een nieuw centraal stooktoestel gevoed met gasvormige brandstof dat in gebruik werd genomen vóór 1 juni 2010, niet verplicht tot keuring voor eerste ingebruikname."},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c0244687648bdc1e30819462","versionStart":"2014-10-04","quote":"§ 2. Bij een centraal stooktoestel, gevoed met vloeibare of gasvormige brandstof, wordt de keuring, bedoeld onder § 1, uitgevoerd door respectievelijk een erkende technicus vloeibare brandstof en een erkende technicus gasvormige brandstof. In geval van een centraal stooktoestel, gevoed met vaste brandstof, kan eveneens een geschoolde vakman de keuring, bedoeld onder § 1, uitvoeren."},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e2411e7969d69f2c274a99f4","versionStart":"2019-10-01","quote":"§ 4. De persoon die belast is met het uitvoeren van de keuring voor eerste ingebruikname van een nieuw centraal stooktoestel beschikt over een erkenning als :"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e2411e7969d69f2c274a99f4","versionStart":"2019-10-01","quote":"1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e2411e7969d69f2c274a99f4","versionStart":"2019-10-01","quote":"2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof."},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-59e20135c7215adfdd4f05ba","versionStart":"2019-10-01","quote":"ART. 12. (vanaf 2019-10-01)"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :\na) het stooktoestel werd voor het eerst in gebruik genomen;\nb) de ketel of brander van het stooktoestel werd vervangen;\nc) het stooktoestel werd verbouwd;\nd) het stooktoestel werd verplaatst."}],"actor":{"text":"The owner (eigenaar) of a new central heating appliance; the inspection is carried out by a recognised technician for the fuel or, for solid fuel, also by a trained professional.","evidenceIds":["e3","e5"]},"action":{"text":"Has the good and safe working order of the appliance inspected (keuring vóór eerste ingebruikname) before the user puts it into use.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The appliance is 'new' within art. 2, 10°: after the decree's entry into force it was put into use for the first time, its boiler or burner was replaced, or it was rebuilt or moved.","evidenceIds":["e3","e10"]},{"text":"Liquid fuel: the inspector holds a recognition as liquid-fuel technician; gaseous fuel: as gas technician.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Solid fuel: a trained professional may also carry out the inspection.","evidenceIds":["e5"]}],"exceptions":[{"text":"The owner of a new gas-fired central heating appliance put into use before 1 June 2010 is not obliged to have the first-use inspection carried out.","evidenceIds":["e4"]}],"timing":[{"text":"Before the user first puts the appliance into use. Art. 7 in this wording since 4 October 2014, art. 12 since 1 October 2019.","evidenceIds":["e1","e3","e9"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 7 from 4 October 2014; art. 12 from 1 October 2019; art. 2 from 1 July 2024 to 10 December 2026. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Art. 7, § 2 and art. 12, § 4 read slightly differently for solid fuel (§ 2 adds the trained professional 'eveneens'; § 4 lists only gas and liquid recognitions); who else may inspect a solid-fuel appliance is not settled here.","Recognition of technicians (categories, levels GI and GII, conditions, training, validity and withdrawal) is governed by VLAREL (decree of 19 November 2010), which this proposition does not read; arts. 16 to 30 of this decree (the former recognition chapters V and VI) appear only as '...' in the archived text.","Art. 2, 10° refers to the decree's entry into force without giving the date; that date was not taken from the saved text and is not claimed here.","Successor version: the saved Codex copy holds a new version of art. 2 from 11 December 2026 (passage p-d9bec3a37834d84cdc3003e3). It changes only 5° (the supervisor); definition 10° keeps the same wording there. This proposition quotes art. 2 in the version from 1 July 2024 to 10 December 2026; the reading it records is unchanged from 11 December 2026 as far as the saved text shows.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e10"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of the decree of 8 December 2006 with the definition quoted here (point 10°). The version from 11 December 2026 has the same words for it; the two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c0994462-425c-4fb4-9acf-a35178ebfde7

- inputSha256: `838bb0e93ce7c6fc28463bf1bfa11d46152b26fd67fbf7fc6d00076688af72c0`
- dependencyDigests: `{"lk-2183b719-5e3f-4007-911a-286df4e5f530": "44e47fdc6fd1f63822070fb64122a9ca3c2892b2ea6adecb5f1887a1b0d21c8f", "lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb": "1859f90614d82e4c5a2090f4c9460a813bdab2ccdf96dffec01b3516dcd94765"}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-910ae0620e37d8bb5f03dc27 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e7c3b8ad68492e012d6b0283 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-2cb106fc57e7c4aef3e32b5b (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-5a853b55b6d8538786159099 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-fabc6133cefcb4c3c487864e (context), flemish-central-heating-maintenance-decree-2006-12-08/p-c7b79eb9c3017a58b79a22d4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-369d5282cb3bdaa8f610fddf (context), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (context), flemish-central-heating-maintenance-decree-2006-12-08/p-613e820b61420953290a7c64 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0994462-425c-4fb4-9acf-a35178ebfde7","kind":"obligation","title":"Central heating appliances decree, art. 13, §§ 1-4: the recognised technician maintains a liquid- or gas-fired appliance of 20 kW or more by good workmanship and the manufacturer's instructions, with a check of general and safe state and boiler-room ventilation, a cleaning (flue for type B, flue placement and tightness for type C, the appliance itself) and a combustion check that includes the annex I control tests with conforming equipment; for a solid-fuel appliance the trained professional's maintenance comprises a general-state and ventilation check, sweeping and checking of the flue and cleaning of the inner parts, with no combustion check and no control tests; the control tests lapse for some gas appliances first used before 1 June 2007 (art. 32, § 2) and the flue part may be done by a chimney sweep (art. 8, 4°; art. 13, § 5)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e7c3b8ad68492e012d6b0283","versionStart":"2019-10-01","quote":"§ 1. De erkende technicus voert de onderhoudsbeurt van een centraal stooktoestel uit volgens de regels van goed vakmanschap. Hij houdt rekening met de onderhoudsinstructies van de fabrikant van het stooktoestel."},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e7c3b8ad68492e012d6b0283","versionStart":"2019-10-01","quote":"De controleproeven omtrent de goede staat van werking, opgenomen in hoofdstuk I van bijlage I bij dit besluit, voert hij uit volgens de instructies van de fabrikant, met apparatuur die minstens voldoet aan de technische specificaties, opgenomen in hoofdstuk II van bijlage I bij dit besluit."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-2cb106fc57e7c4aef3e32b5b","versionStart":"2019-10-01","quote":"§2. Bij een centraal stooktoestel, met een nominaal vermogen van 20 kW of meer en gevoed met vloeibare brandstof, bestaat de onderhoudsbeurt, bedoeld in artikel 8, 4°, uit:"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-2cb106fc57e7c4aef3e32b5b","versionStart":"2019-10-01","quote":"1° het nazien van de algemene staat en de veilige staat van werking van het centrale stooktoestel, het controleren van de verluchting van het stooklokaal en de aanvoer van verbrandingslucht;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-2cb106fc57e7c4aef3e32b5b","versionStart":"2019-10-01","quote":"b) voor een stooktoestel aangesloten als type C: het controleren van de correcte plaatsing volgens de code van goede praktijk en van de rookgaszijdige dichtheid van het rookgasafvoerkanaal."},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-2cb106fc57e7c4aef3e32b5b","versionStart":"2019-10-01","quote":"3° de verbrandingscontrole: het nazien en het afstellen van de brander, alsook van de inrichtingen en de onderdelen die voor de werking ervan noodzakelijk zijn, gevolgd door de controleproeven omtrent de goede staat van werking."},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-5a853b55b6d8538786159099","versionStart":"2019-10-01","quote":"§3. Bij een centraal stooktoestel, met een nominaal vermogen van 20 kW of meer en gevoed met gasvormige brandstof, bestaat de onderhoudsbeurt, vermeld in artikel 8, 4°, uit:"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-5a853b55b6d8538786159099","versionStart":"2019-10-01","quote":"c) het reinigen en het controleren van het centrale stooktoestel: het ontstoffen van het centrale stooktoestel, het reinigen van de branderbedden en de warmtewisselaar, en, voor gasketels met ventilatorbrander, het reinigen van de ventilator en de brander, en het nakijken van de dichtheid van het centrale stooktoestel;"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-5a853b55b6d8538786159099","versionStart":"2019-10-01","quote":"3° een verbrandingscontrole: dit omvat het uitvoeren van de controleproeven omtrent de goede staat van werking en, voor gasketels met ventilatorbrander, het afregelen van de ventilatorbrander."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-1768a981f56d7b4162ca6d6d","versionStart":"2019-10-01","quote":"§4. Bij een centraal stooktoestel, gevoed met vaste brandstof, bestaat de onderhoudsbeurt, vermeld in artikel 8, 4°, uit:"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-1768a981f56d7b4162ca6d6d","versionStart":"2019-10-01","quote":"2° het reinigen en het controleren van het rookgasafvoerkanaal: het mechanisch vegen van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel, het nakijken van de algemene staat van het rookgasafvoerkanaal, en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel en het controleren van de goede werking van het rookgasafvoerkanaal (onder meer de druk);"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-1768a981f56d7b4162ca6d6d","versionStart":"2019-10-01","quote":"3° het reinigen van de inwendige delen van het centrale stooktoestel: het reinigen van de warmtewisselaar en alle andere inwendige delen die in contact komen met de rookgassen of de brandstof."},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-2cb106fc57e7c4aef3e32b5b","versionStart":"2019-10-01","quote":"a) voor een stooktoestel aangesloten als type B: het reinigen en het controleren van het rookgasafvoerkanaal: het mechanisch vegen van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel voor stooktoestellen die werken door middel van natuurlijke trek,"},{"id":"e14","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-910ae0620e37d8bb5f03dc27","versionStart":"2019-10-01","quote":"ART. 13. (vanaf 2019-10-01)"},{"id":"e15","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"7° stooktoestel aangesloten als type B (open stooktoestel): een stooktoestel aangesloten op een rookgasafvoerkanaal, waarbij de verbrandingslucht ontnomen wordt uit het stooklokaal;"},{"id":"e16","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"8° stooktoestel aangesloten als type C (gesloten stooktoestel): een stooktoestel, waarvan de verbrandingskamer gesloten is ten opzichte van het stooklokaal."},{"id":"e17","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c7b79eb9c3017a58b79a22d4","versionStart":"2014-10-04","quote":"dat vóór 1 juni 2007 voor het eerst in gebruik genomen werd, gevoed met gasvormige brandstof, niet mogelijk is, wegens afwezigheid van de vereiste meetopening en de technische onmogelijkheid tot het aanbrengen van een meetopening, inzonderheid bij een stooktoestel aangesloten als type C, dan motiveert de technicus dit omstandig. In dit geval vervallen de controleproeven omtrent de goede staat van werking."},{"id":"e18","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"Daar waar dit besluit het toelaat, kan voor sommige bestaande, centrale stooktoestellen, gevoed met gasvormige brandstof, het uitvoeren van de controleproeven omtrent de goede staat van werking wegvallen."},{"id":"e19","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Het reinigen en het controleren van het rookgasafvoerkanaal mag steeds door een schoorsteenveger uitgevoerd worden;"},{"id":"e20","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"Een schoorsteenveger mag het rookgasafvoerkanaal alleen reinigen en controleren. Als de technicus het rookgasafvoerkanaal niet zelf reinigt en controleert, vat hij het onderhoud pas aan nadat hem het reinigingsattest is voorgelegd."},{"id":"e21","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Vaste brandstof | Alle | Jaarlijks | geschoolde vakman"},{"id":"e22","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"De controleproeven omtrent de goede staat van werking van centrale stooktoestellen, gevoed met vloeibare brandstof, en van centrale stooktoestellen, gevoed met gasvormige brandstof, worden uitgevoerd:"}],"actor":{"text":"The recognised technician for liquid or gaseous fuel (appliances of 20 kW or more), or for solid fuel the trained professional (geschoolde vakman) of art. 8, 4°, carrying out the periodic maintenance of art. 8, 4°. Art. 13, § 1 (good workmanship, manufacturer's instructions, control tests) is worded for the recognised technician only; applying its good-workmanship wording to the trained professional is an inference, not text.","evidenceIds":["e1","e10","e21"]},"action":{"text":"For liquid- or gas-fired appliances of 20 kW or more, the recognised technician carries out the maintenance according to good workmanship and the manufacturer's maintenance instructions, and performs the annex I control tests per the manufacturer's instructions with equipment meeting annex I, chapter II, as part of the combustion check. Annex I, chapter I provides the control tests only for liquid- and gas-fired appliances; for solid fuel the maintenance of art. 13, § 4 has no combustion check and no control tests.","evidenceIds":["e1","e2","e6","e9","e22","e10"]},"conditions":[{"text":"Liquid fuel, 20 kW or more: check of general and safe state, boiler-room ventilation and combustion-air supply; cleaning (type B: mechanical sweeping of flue and connector for natural-draught appliances and checks of their state, tightness and pressure; type C: check of placement and flue-gas-side tightness; cleaning and checking the appliance, inner parts and fan, and its tightness); combustion check (inspecting and adjusting the burner and its necessary parts, followed by the control tests).","evidenceIds":["e3","e4","e5","e6","e13","e15","e16"]},{"text":"Gas, 20 kW or more: the same check and flue cleaning by type, cleaning of the appliance (dusting, burner beds and heat exchanger, and for fan-burner boilers the fan and burner, plus tightness), and a combustion check comprising the control tests and, for fan-burner boilers, adjustment of the fan burner.","evidenceIds":["e7","e8","e9"]},{"text":"Solid fuel (trained professional): check of the general state, ventilation and combustion-air supply; mechanical sweeping and checks of the flue and connector including draught; cleaning of the heat exchanger and all inner parts in contact with flue gas or fuel. No combustion check or control tests are listed.","evidenceIds":["e10","e11","e12"]}],"exceptions":[{"text":"Art. 32, § 2 (transitional, from 4 October 2014): for a gas-fired appliance first used before 1 June 2007 where the control tests are impossible because the required measuring opening is absent and cannot technically be made (in particular type C), the technician gives detailed reasons and the control tests lapse; annex I, chapter I, repeats that the tests may lapse for some existing gas appliances where the decree allows it. Recorded in lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb.","evidenceIds":["e17","e18"]},{"text":"Flue cleaning and checking may always be done by a chimney sweep, who may do only that part (art. 8, 4°; art. 13, § 5); a technician who does not clean and check the flue himself starts the maintenance only after the cleaning certificate has been shown to him. Recorded in lk-2183b719-5e3f-4007-911a-286df4e5f530.","evidenceIds":["e19","e20"]}],"timing":[{"text":"In this wording since 1 October 2019.","evidenceIds":["e14"]}],"limitations":["LR5 improvement 2026-12-11: added the exceptions of art. 32, § 2 (lapse of control tests for some pre-1 June 2007 gas appliances) and art. 8, 4° with art. 13, § 5 (flue part by a chimney sweep, technician starts after the cleaning certificate), with DEPENDS_ON edges to the records that own them; named the solid-fuel trained professional in the title and actor.","LR5 improvement 2026-12-11 (second): two blind final reviews (SCOPE, MAJOR) found that the earlier wording made the solid-fuel trained professional perform the annex I control tests and a combustion check. Restricted the combustion check and control tests to liquid- and gas-fired appliances of 20 kW or more (art. 13, §§ 2-3; annex I, chapter I, quoted as e22), stated that solid-fuel maintenance under art. 13, § 4 has neither, and marked the application of art. 13, § 1 to the trained professional as an inference.","Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 13 from 1 October 2019; art. 2 from 1 July 2024 to 10 December 2026. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Only the main items are summarised; a checklist in Flie should quote the full paragraphs, which are longer than the quotations here.","Successor version: the saved Codex copy holds a new version of art. 2 from 11 December 2026 (passage p-d9bec3a37834d84cdc3003e3). It changes only 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definitions 7° and 8° keep the same wording there. This proposition quotes the version from 1 July 2024 to 10 December 2026; the reading it records is unchanged from 11 December 2026 as far as the saved text shows.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"DEPENDS_ON","target":"lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb","evidenceIds":["e17","e18"],"note":"Art. 32, § 2 makes the control tests of art. 13 lapse for qualifying pre-1 June 2007 gas appliances; the target records that transitional rule."},{"type":"DEPENDS_ON","target":"lk-2183b719-5e3f-4007-911a-286df4e5f530","evidenceIds":["e19","e20"],"note":"Art. 8, 4° and art. 13, § 5 let a chimney sweep do the flue part and make the technician wait for the cleaning certificate; the target records that rule."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e15"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of the decree of 8 December 2006 with the definition quoted here (points 7° and 8°). The version from 11 December 2026 has the same words for it; the two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32

- inputSha256: `62f094e0310dd84d0a241e390ad2f365a882e74f1f073b0a93075a834f268ee8`
- dependencyDigests: `{"lk-b7107d8b-423a-4a88-afda-413f114f4967": "3b0fd4aacc1e987becbb124703ea9937cc2a39ab97dbc55a0387837a594ea93f"}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-c0244687648bdc1e30819462 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-a2067287e0999c06e9f27028 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-3642298554dd4c81331c71e9 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-8f5663dcacfda175572be72c (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-9bc491fdfcd3750e8e8d9e04 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-00526488d4926a907a319a47 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-dff0a7c7fb70f6ad900e563d (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-438ff8416e5252361bc1ca61 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e0a0c67c4c5a4da5de35f8ea (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e3dc7606d4a56c4e966936e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32","kind":"prohibition","title":"Central heating appliances decree, art. 7, § 3 and art. 10, § 1: a new central heating appliance may only be put into use if the inspection report expressly allows it; without a report it is deemed not to comply and may not be used; if the report shows that the appliance, boiler room or flue must be altered, the owner alters it and proves this with a new inspection report before use","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-a2067287e0999c06e9f27028","versionStart":"2014-10-04","quote":"§ 3. Een nieuw centraal stooktoestel mag enkel in gebruik genomen worden als het keuringsrapport dat uitdrukkelijk toestaat. Als het keuringsrapport ontbreekt, dan wordt het centrale stooktoestel geacht niet te voldoen aan de bepalingen van dit besluit en dan mag het niet in gebruik worden genomen."},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-8f5663dcacfda175572be72c","versionStart":"2014-10-04","quote":"§1. Als na de keuring vóór de eerste ingebruikname uit het keuringsrapport blijkt dat een verbouwing of een aanpassing van het centrale stooktoestel, het stooklokaal of het rookgasafvoerkanaal noodzakelijk is, omdat de goede en veilige staat van werking onvoldoende gegarandeerd is, dan mag het toestel niet in gebruik worden genomen en heeft de eigenaar de plicht om het centrale stooktoestel, het stooklokaal of het rookgasafvoerkanaal te verbouwen of aan te passen en om hiervan het bewijs te leveren. Het bewijs bestaat uit een nieuw keuringsrapport."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3642298554dd4c81331c71e9","versionStart":"2014-10-04","quote":"ART. 10. (vanaf 2014-10-04)"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-dff0a7c7fb70f6ad900e563d","versionStart":"2014-10-04","quote":"ART. 7. (vanaf 2014-10-04)"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"34° keuringsrapport: het rapport dat opgemaakt wordt na de keuring voor de eerste ingebruikname van het centrale stooktoestel;"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-438ff8416e5252361bc1ca61","versionStart":"2014-10-04","quote":"In afwijking van het bepaalde in het eerste lid is de eigenaar van een nieuw centraal stooktoestel gevoed met gasvormige brandstof dat in gebruik werd genomen vóór 1 juni 2010, niet verplicht tot keuring voor eerste ingebruikname."}],"actor":{"text":"The owner and the user of a new central heating appliance.","evidenceIds":["e1","e2"]},"action":{"text":"May not put a new appliance into use unless the inspection report (the report drawn up after the first-use inspection) expressly allows it; where the report shows that alterations to the appliance, boiler room or flue are needed, the owner makes them and proves it with a new inspection report.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Missing inspection report: the appliance is deemed not to comply with the decree and may not be put into use.","evidenceIds":["e1"]},{"text":"Alteration needed because good and safe working order is insufficiently guaranteed: no use until altered; proof is a new inspection report.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 7, § 1, second paragraph: by derogation, the owner of a new gas-fired central heating appliance put into use before 1 June 2010 is not obliged to have the first-use inspection done, so the absence of an inspection report for such an appliance does not by itself show a breach. Recorded in lk-b7107d8b-423a-4a88-afda-413f114f4967.","evidenceIds":["e6"]}],"timing":[{"text":"Arts. 7 and 10 in this wording since 4 October 2014. No deadline is set for the alteration; the appliance simply may not be used until then.","evidenceIds":["e2","e3","e4"]}],"limitations":["LR5 improvement 2026-12-11: added the art. 7, § 1, second-paragraph exemption for gas appliances put into use before 1 June 2010 (e6) with a DEPENDS_ON edge to lk-b7107d8b, an open point on its interplay with § 3, and a note explaining the joint record.","Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: arts. 7 and 10 from 4 October 2014; art. 2 from 1 July 2024 to 10 December 2026. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","For an installer, this means the commissioning workflow should not record a new appliance as 'in use' without a report that allows it; Flie must not infer that a report allows use, only record what the technician entered.","Open point: the text does not say how § 3 ('without a report the appliance is deemed not to comply and may not be put into use') applies to a gas appliance exempted by § 1, second paragraph. Since that appliance was already put into use before 1 June 2010, Flie should not mark it as non-compliant for lacking a report; this is a reading, not settled by the text.","Joint record: art. 7, § 3 (use only with a report that expressly allows it) and art. 10, § 1 (owner alters and proves with a new report) are kept together because art. 10, § 1 is the follow-up when the first-use report does not allow use; their actors differ (whoever puts the appliance into use versus the owner) and they may be split later if amended separately.","Successor version: the saved Codex copy holds a new version of art. 2 from 11 December 2026 (passage p-69aadf019756ac9b460fd406). It changes only 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definition 34° keep the same wording there. This proposition quotes the version from 1 July 2024 to 10 December 2026; the reading it records is unchanged from 11 December 2026 as far as the saved text shows.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b7107d8b-423a-4a88-afda-413f114f4967","evidenceIds":["e1","e6"],"note":"The inspection report of art. 7, § 3 is the report of the first-use inspection that art. 7, § 1 requires and from which its second paragraph exempts gas appliances put into use before 1 June 2010; the target records that duty and exemption."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of the decree of 8 December 2006 with the definition quoted here (point 34°). The version from 11 December 2026 has the same words for it; the two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc

- inputSha256: `a3ac08a8aa73aa2679236339685ae393dfd4ac88e5051a53d271f8834e07feb6`
- dependencyDigests: `{}`
- passages: flemish-chain-liability-page/p-a238f423b0536478a5aa5230 (context), flemish-chain-liability-page/p-433c767615bfc25c251aabfd (cited), flemish-chain-liability-page/p-d585e418e35e2c84c2c4023e (context), flemish-chain-liability-page/p-ef676b2ea64de4f81607ef58 (context), flemish-chain-liability-page/p-d7d5f3c68138073aadf9aa48 (cited), flemish-chain-liability-page/p-f95bd1ddaefa0ebb428c49dc (cited), flemish-chain-liability-page/p-c3a4c5eb5badcd45fcf4789a (cited), flemish-chain-liability-page/p-13db2417f640c3b6fba77605 (cited), flemish-chain-liability-page/p-634a153e1d0b03d9ec88ec35 (cited), flemish-chain-liability-page/p-78fbcd76e7e7ca52d4a9e20e (cited), flemish-chain-liability-page/p-f96f22644bdd902bb6d1be4d (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (context), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (cited), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (cited), foreign-workers-act-1999/p-5a3b1dfa4c688a1d5462a504 (context), flemish-foreign-workers-government-decree-2018/p-7f882754dde995e535a26d74 (context), flemish-foreign-workers-government-decree-2018/p-77d8f49baec78312743d6538 (cited), flemish-foreign-workers-government-decree-2018/p-d2d85550f04da41c7c3c66ad (cited), flemish-foreign-workers-government-decree-2018/p-24c93b949bf46e1220630434 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (cited), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (context), flemish-foreign-workers-amendment-2026-09-04/p-9947f33c55b16efd6543dbf0 (context), flemish-foreign-workers-amendment-2026-09-04/p-3bf9b0d4b847b8a67d89ca2b (cited), flemish-foreign-workers-amendment-2026-09-04/p-eb433e28e1afc5f13f6b8593 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc","kind":"obligation","title":"Flemish chain liability due diligence (Act of 30 April 1999 art. 12/4 § 1, Flemish Region, with Flemish Government decree of 7 December 2018 arts. 79/1-79/3): as a condition for not being punished, a principal, contractor or intermediate contractor whose direct (sub)contractor belongs to a risk sector requests, at the appointment, the art. 79/1 data on that (sub)contractor's third-country nationals per employment situation, checks they are present and keeps them for the inspection","actor":{"text":"The principal (opdrachtgever), the contractor and the intermediate contractor whose direct contractor or subcontractor belongs to the risk sectors (requesting); the direct contractor or subcontractor (supplying). Not a principal who is a natural person engaging a contractor for exclusively private purposes.","evidenceIds":["e14","e16","e19"]},"action":{"text":"Have the direct contractor or subcontractor supply the data of decree art. 79/1 on its third-country nationals, check that they are present and keep them available to the social inspection services: (1) for service provision from another EEA state or Switzerland: proof of the right of residence or the residence permit of more than three months in that state, proof of Limosa registration where the activities are a posting within the scope of art. 138 of the Programme Act (I) of 27 December 2006, and proof of the foreign institution's document stating that its social security legislation remains applicable during the work in Belgium; (2) for employment by an employer or a user of a service established in Belgium of third-country nationals who need a work authorisation, or for a self-employed activity requiring a professional card: proof of lawful residence, proof of a valid Belgian work authorisation or professional card and, where applicable, proof of the Dimona declaration or of Limosa registration for a posting within art. 138.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e28"]},"conditions":[{"text":"Applies only where the direct contractor or subcontractor belongs to the risk sectors of decree art. 79/3; for construction, from 16 October 2026 these are the works of art. 30bis § 1, 1° of the Act of 27 June 1969 that are subject to the declaration of art. 30bis § 7, subject to the conditions of art. 30bis § 9 and its implementing decrees. Before 16 October 2026 point 1° (inserted by the decree of 24 October 2025) covered the works of art. 30bis § 1, 1° without that addition, so without the declaration requirement and the § 9 conditions.","evidenceIds":["e14","e30","e31"]},{"text":"Legal effect: the due diligence, together with the written declaration of the direct (sub)contractor, is a condition for the principal, contractor or intermediate contractor not being punished for its direct (sub)contractor's illegal employment of third-country nationals; it is not a free-standing penalty-backed duty in the Act.","evidenceIds":["e13","e14"]},{"text":"Guidance, not law: the Flemish government page restates the data list in its own words (for example 'at least three months' valid residence', 'A1' and 'Dimona for employees only', third-country nationals as persons with a nationality outside the EEA and Switzerland); where it differs from art. 79/1 the decree governs.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},{"text":"Guidance, not law: the page says the enterprise need not assess authenticity but checks that the documents are not obvious forgeries and checks their validity date; the archived binding text read here (Act art. 12/4 § 1, decree arts. 79/1-79/2) does not state this test.","evidenceIds":["e12"]}],"exceptions":[{"text":"If the foreign institution's social security document (point 1°, c) is not present at the start of the service provision, the receipt of its application supplied by the direct contractor or subcontractor suffices.","evidenceIds":["e27"]},{"text":"Act art. 12/4 § 1 does not apply to a principal who is a natural person and engages a contractor for exclusively private purposes.","evidenceIds":["e16"]},{"text":"A principal, contractor or intermediate contractor that meets the conditions is still punished if, before the offence, it knew that its direct subcontractor employs one or more illegally staying third-country nationals.","evidenceIds":["e15"]}],"timing":[{"text":"Binding trigger: at the appointment ('bij de aanstelling') of the direct contractor or subcontractor. The Flemish government page (guidance, not law) says the documents must be present before the works start; the decree mentions the start of the service only for the receipt rule of art. 79/1, last paragraph.","evidenceIds":["e14","e11","e27"]},{"text":"If the data are not present after the request, the principal, contractor or intermediate contractor reports this to the Flemish Social Inspection (decree art. 79/2, second paragraph; see the separate reporting proposition).","evidenceIds":["e29"]},{"text":"Act art. 12/4 § 1 in the version with the principal and the risk-sector limitation is marked in force from 1 January 2026 (decree of 27 June 2025, known only through the Justel consolidation); the risk-sector delegation 'or activities' was amended by the decree of 19 June 2026, in force 19 July 2026.","evidenceIds":["e17","e18"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Flemish government web page (Vlaanderen.be / Department of Work and Social Economy): administrative guidance, not law. The page lists the Act of 30 April 1999 on the employment of foreign workers, the Flemish Government decree of 7 December 2018 and the decree of 30 April 2004 on social-law supervision; the Flemish implementing provisions (and the articles the register mentions, e.g. art. 12/4 and art. 79/2) must be read before relying on any element.","Regional rule (Flemish Region): applies according to the page to any Belgian or foreign enterprise directly or indirectly involved in activities carried out in the Flemish Region; the Brussels and Walloon regimes were not examined.","Personal data of third-country workers: see the separate privacy proposition. Step 5 (validity check) is cited from the neighbouring passage.","Cross-check 2026-12-08: flemish-foreign-workers-government-decree-2018 art. 79/1 (passage p-77d8f49baec78312743d6538, consolidated including the decree of 4 September 2026, flemish-foreign-workers-amendment-2026-09-04 p-9947f33c55b16efd6543dbf0) lists the data per situation: for service provision from another EEA state or Switzerland, the residence right or permit there, Limosa registration where applicable and the foreign social security certificate (or receipt of its application); for employment in Belgium or professional-card activity, proof of lawful residence, valid Belgian work authorisation or professional card and, where applicable, Dimona or Limosa. The 4 September 2026 decree removed the passport or travel document (motivation p-2c799f37a2e86833777f1ccb). Art. 79/2 (p-72f712f823b504f7509df339) requires requesting and checking the data and keeping them available to the inspection services; the Act refers to 'bij de aanstelling' (foreign-workers-act-1999 p-8c702c801b37e52b62548619), and art. 79/1, last paragraph (p-77d8f49baec78312743d6538) refers to the start of the service for the posting case ('niet aanwezig is bij de aanvang van de dienstverrichting': the receipt of the application for the social security certificate then suffices), which supports the page's 'before works start' for posting. The page asks for 'proof of at least three months' valid residence', whereas the decree asks for 'het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat' (p-77d8f49baec78312743d6538): a residence right or permit of more than three months, not three months of past residence. Current force not certified. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-09: flemish-foreign-workers-amendment-2024-04-26-gazette art. 2 (passage p-dfcdc5f09b1e6b0f24f24440, decree of 26 April 2024 as first published in the Gazette of 4 June 2024) brought into force on 1 January 2025 arts. 6 and 8, 2° of the Flemish decree of 27 October 2023 (art. 6 rewrote art. 12/4 of the Foreign Workers Act: written declaration and due diligence; flemish-social-supervision-amendment-decree-2023-10-27 p-0724e43c5aaba6361f3440eb) and the decree of 26 April 2024 itself (which inserted arts. 79/1 and 79/2 in the 2018 decree); flemish-foreign-workers-amendment-2024-12-20 art. 1 (p-84d487f67eab8f1fb546a962, recorded in force 31 December 2024) replaced '2025' by '2026' in that art. 2, so the commencement date became 1 January 2026; its motivation (p-4772b98c8efc917e6930d370) gives as reasons an urgent change of scope and that the reporting application ('meldapplicatie') would not be operational by 1 January 2025. The list of data in art. 79/1 therefore has an archived commencement of 1 January 2026, but not in its original 2024 wording: flemish-foreign-workers-amendment-2025-10-24 art. 3 (p-4f291f190a193d62d74858cf) amended it (principal added, limited to direct (sub)contractors in the risk sectors, Limosa alternative in point 2°, d)) and its art. 6 (p-24e2c76e5a7c6a910761d0bf) brings that amendment into force on the same 1 January 2026. The list still included the passport or travel document until the decree of 4 September 2026, which has no commencement article (Codex dates its articles 16 October 2026, publisher metadata). Current force not certified. (Corrected after the Fable review of 9 December 2026.)","LR5 improvement 2026-12-16 (Opus, after blind reviews run-lr5-opus-w12-fc13-a and -b): the record is rebased on the binding text. Actor, action, conditions and timing now follow foreign-workers-act-1999 art. 12/4 § 1 (Flemish Region version marked TOEKOMSTIG RECHT with notes (4) in force 1 January 2026 and (5) in force 19 July 2026; passages p-8c702c801b37e52b62548619 and p-17de30dafa592b7fe1c5fd10) and flemish-foreign-workers-government-decree-2018 arts. 79/1 (version from 16 October 2026), 79/2 and 79/3 (version from 16 October 2026), with flemish-foreign-workers-amendment-2026-09-04 art. 2 for the earlier art. 79/3, 1°. The Vlaanderen.be page is kept only as guidance: its 'at least three months' valid residence', 'before the works start', authenticity check and five-year retention are not stated as law. Added the private natural-person principal exclusion, the prior-knowledge rule, the risk-sector condition and the receipt rule. The thresholds of art. 30bis § 9 of the Act of 27 June 1969 and its implementing decrees were not read here; the page's EUR 30,000 / EUR 5,000 figures are guidance (separate threshold proposition). The penalty of art. 12/4 and its reading under the new Criminal Code are outside this record. The Act's maximum retention of personal data is ten years after the end of the appointment (separate proposition). Brussels and Walloon regimes not examined."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-chain-liability-page","passageId":"p-433c767615bfc25c251aabfd","quote":"Dat houdt in dat u een aantal documenten moet laten aanbrengen door uw rechtstreekse (onder)aannemer."},{"id":"e2","sourceId":"flemish-chain-liability-page","passageId":"p-d7d5f3c68138073aadf9aa48","quote":"Derdelanders zijn personen met een nationaliteit van buiten de EER en Zwitserland."},{"id":"e3","sourceId":"flemish-chain-liability-page","passageId":"p-f95bd1ddaefa0ebb428c49dc","quote":"Deze documenten moeten aantonen dat uw rechtstreekse (onder)aannemer geen illegaal verblijvende derdelanders tewerkstelt."},{"id":"e4","sourceId":"flemish-chain-liability-page","passageId":"p-c3a4c5eb5badcd45fcf4789a","quote":"Het bewijs van een geldig verblijf van minimaal drie maanden, in de lidstaat waar de buitenlandse werknemer of zelfstandige verblijft;"},{"id":"e5","sourceId":"flemish-chain-liability-page","passageId":"p-c3a4c5eb5badcd45fcf4789a","quote":"Het bewijs van de inschrijving in de Limosa-databank. Dit document valt weg als er een vrijstelling van de Limosa-meldingsplicht geldt;"},{"id":"e6","sourceId":"flemish-chain-liability-page","passageId":"p-c3a4c5eb5badcd45fcf4789a","quote":"De A1-verklaring die bevestigt dat de buitenlandse werknemer of zelfstandige is aangesloten bij de sociale zekerheid in de lidstaat van waaruit deze persoon wordt gedetacheerd. Het ontvangstbewijs van de documentaanvraag volstaat ook."},{"id":"e7","sourceId":"flemish-chain-liability-page","passageId":"p-13db2417f640c3b6fba77605","quote":"Bij detachering van buiten de EER of Zwitserland waarbij een Belgische toelating tot arbeid of beroepskaart nodig is"},{"id":"e8","sourceId":"flemish-chain-liability-page","passageId":"p-13db2417f640c3b6fba77605","quote":"Het bewijs van een geldige toelating tot arbeid of een gecombineerde vergunning voor werknemers/bewijs van een geldige beroepskaart bij zelfstandigen;"},{"id":"e9","sourceId":"flemish-chain-liability-page","passageId":"p-634a153e1d0b03d9ec88ec35","quote":"Het bewijs van een geldig verblijf in België of een gecombineerde vergunning;"},{"id":"e10","sourceId":"flemish-chain-liability-page","passageId":"p-634a153e1d0b03d9ec88ec35","quote":"Het bewijs van inschrijving in de Dimona-databank (enkel voor werknemers)."},{"id":"e11","sourceId":"flemish-chain-liability-page","passageId":"p-634a153e1d0b03d9ec88ec35","quote":"De documenten moeten aanwezig zijn vóór de aanvang van de werken."},{"id":"e12","sourceId":"flemish-chain-liability-page","passageId":"p-78fbcd76e7e7ca52d4a9e20e","quote":"U hoeft de authenticiteit van de documenten niet te beoordelen. Wel maakt u de inschatting of het om echte documenten gaat (en geen duidelijke vervalsingen) en kijkt u de geldigheidsdatum na."},{"id":"e13","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:"},{"id":"e14","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e15","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e16","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend"},{"id":"e17","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e18","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>"},{"id":"e19","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"laten de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:"},{"id":"e20","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"a) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;"},{"id":"e21","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"b) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;"},{"id":"e22","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"c) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;"},{"id":"e23","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"2° in geval van de tewerkstelling bij een werkgever die in België gevestigd is of bij een gebruiker van een dienstverrichting die in België gevestigd is van onderdanen van derde landen voor wie een toelating tot arbeid vereist is, of, in geval van een zelfstandige beroepsactiviteit waarvoor een beroepskaart vereist is"},{"id":"e24","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"a) het bewijs van het wettig verblijf;"},{"id":"e25","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"b) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;"},{"id":"e26","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"c) in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen"},{"id":"e27","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"In het geval het document, vermeld in het eerste lid, 1°, c), niet aanwezig is bij de aanvang van de dienstverrichting, vermeld in het eerste lid, 1°, volstaat het dat het ontvangstbewijs van de aanvraag van het document, vermeld in het eerste lid, 1°, c), aangebracht wordt door de rechtstreekse aannemer of onderaannemer."},{"id":"e28","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-72f712f823b504f7509df339","versionId":"1504549","versionStart":"2026-01-01","quote":"De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten."},{"id":"e29","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-72f712f823b504f7509df339","versionId":"1504549","versionStart":"2026-01-01","quote":"Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie"},{"id":"e30","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d2d85550f04da41c7c3c66ad","versionId":"1550948","versionStart":"2026-10-16","quote":"1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten;"},{"id":"e31","sourceId":"flemish-foreign-workers-amendment-2026-09-04","passageId":"p-3bf9b0d4b847b8a67d89ca2b","versionId":"1550922","versionStart":"2026-10-16","quote":"1° aan punt 1° wordt de zinsnede “die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten” toegevoegd;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-16","evidenceIds":["e19","e30","e31"],"note":"Latest start among the parts: arts. 79/1 and 79/3 of the Flemish government decree of 7 December 2018 stand in their version from 16 October 2026. The date comes from the Codex Vlaanderen version data; the archived amending decree of 4 September 2026 has no start clause of its own. Art. 79/2 and the duty of due diligence for risk sectors date from 1 January 2026, and art. 12/4 of the Act of 30 April 1999 was last changed on 19 July 2026. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-gpsr-regulation-2023-988 p-3da133a76294cf5c57e173ae (cited by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“product”: een item dat, ongeacht of het met andere artikelen verbonden is, tegen betaling of gratis wordt geleverd of beschikbaar gesteld, ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt, ook al is het niet voor hen bestemd;
2)
“veilig product”: een product dat bij normale of redelijkerwijs voorzienbare gebruiksomstandigheden, waaronder de daadwerkelijke gebruiksduur, geen enkel risico oplevert dan wel slechts minimale risico’s die verenigbaar zijn met het gebruik van het product en die worden geacht aanvaardbaar en in overeenstemming te zijn met een hoog beschermingsniveau voor de gezondheid en de veiligheid van consumenten;
3)
“gevaarlijk product”: een product dat geen “veilig product” is;
4)
“risico”: de combinatie van de waarschijnlijkheid dat zich een gevaar voordoet dat schade veroorzaakt en de ernst van die schade;
5)
“ernstig risico”: een risico waarvoor, op basis van een risicobeoordeling en rekening houdend met het normale en voorzienbare gebruik van het product, een snel ingrijpen van de markttoezichtautoriteiten noodzakelijk wordt geacht, met inbegrip van gevallen waarin de gevolgen van het risico zich niet onmiddellijk voordoen;
6)
“op de markt aanbieden”: het in het kader van een handelsactiviteit al dan niet tegen betaling verstrekken van een product met het oog op distributie, consumptie of gebruik op de markt van de Unie;
7)
“in de handel brengen”: een product voor het eerst in de Unie op de markt aanbieden;
8)
“fabrikant”: een natuurlijke persoon of rechtspersoon die een product vervaardigt of laat ontwerpen of vervaardigen en het onder de naam of het handelsmerk van die persoon verhandelt;
9)
```

### eu-gpsr-regulation-2023-988 p-c816bb0317cddeb29dab9c1a (cited by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
“gemachtigde”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens die fabrikant nader omschreven taken te vervullen in verband met de verplichtingen van de fabrikant uit hoofde van deze verordening;
10)
“importeur”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product uit een derde land in de Unie in de handel brengt;
11)
“distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product op de markt aanbiedt;
12)
“fulfilmentdienstverlener”: een natuurlijke persoon of rechtspersoon die in het kader van een handelsactiviteit ten minste twee van de volgende diensten aanbiedt: opslag, verpakking, adressering en verzending zonder eigenaar te zijn van de betrokken producten, met uitzondering van postdiensten zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 97/67/EG van het Europees Parlement en de Raad (27), pakketbezorgdiensten zoals gedefinieerd in artikel 2, punt 2, van Verordening (EU) 2018/644 van het Europees Parlement en de Raad (28) en andere postdiensten of vrachtvervoersdiensten;
13)
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke persoon of rechtspersoon voor wie verplichtingen gelden ten aanzien van de vervaardiging van producten of het op de markt aanbieden ervan overeenkomstig deze verordening;
14)
“aanbieder van een onlinemarktplaats”: een aanbieder van een intermediaire dienst die gebruikmaakt van een online-interface die consumenten de mogelijkheid biedt om overeenkomsten op afstand te sluiten met handelaren voor de verkoop van producten;
15)
“online-interface”: software, waaronder een website, een deel van een website of een applicatie, met inbegrip van mobiele applicaties;
16)
“overeenkomst op afstand”: een overeenkomst zoals gedefinieerd in artikel 2, punt 7), van Richtlijn 2011/83/EU;
17)
“consument”: een natuurlijke persoon die handelt voor doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
18)
“handelaar”: iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt voor doeleinden die verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die natuurlijke persoon of rechtspersoon, ook via een persoon die namens die natuurlijke persoon of rechtspersoon of voor rekening van die natuurlijke persoon of rechtspersoon optreedt;
19)
```

### eu-gpsr-regulation-2023-988 p-fe3f9ceedadfcfb69e47f634 (cited by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
“Europese norm”: een Europese norm zoals gedefinieerd in artikel 2, punt 1), b), van Verordening (EU) nr. 1025/2012;
20)
“internationale norm”: een internationale norm zoals gedefinieerd in artikel 2, punt 1), a), van Verordening (EU) nr. 1025/2012;
21)
“nationale norm”: een nationale norm zoals gedefinieerd in artikel 2, punt 1), d), van Verordening (EU) nr. 1025/2012;
22)
“Europese normalisatieorganisatie”: een Europese normalisatieorganisatie zoals opgenomen in bijlage I bij Verordening (EU) nr. 1025/2012;
23)
“markttoezicht”: de activiteiten die worden verricht en maatregelen die worden genomen door markttoezichtautoriteiten om ervoor te zorgen dat producten voldoen aan de voorschriften die zijn opgenomen in deze verordening;
24)
“markttoezichtautoriteit”: een autoriteit die krachtens artikel 10 van Verordening (EU) 2019/1020 door een lidstaat is aangewezen als verantwoordelijk voor het organiseren en uitvoeren van markttoezicht op het grondgebied van die lidstaat;
25)
“terugroepen”: alle maatregelen om een product dat al aan de consument beschikbaar is gesteld, terug te nemen;
26)
“uit de handel nemen”: maatregel waarmee wordt beoogd te voorkomen dat een product dat zich in de toeleveringsketen bevindt, op de markt wordt aangeboden;
27)
“harmonisatiewetgeving van de Unie”: harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is;
28)
“antiquiteiten”: producten, zoals voorwerpen voor verzamelingen of kunstwerken, waarvan de consument redelijkerwijs niet kan verwachten dat zij aan de modernste veiligheidsnormen voldoen.
```

### eu-gpsr-regulation-2023-988 p-6728193639864f8e822ccb46 (context by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-6196290e-9e5f-4f53-894e-85132ce066a8)

```text
Artikel 19
Verplichtingen van marktdeelnemers in geval van verkoop op afstand
Wanneer marktdeelnemers producten online of via andere vormen van verkoop op afstand op de markt aanbieden, moet het aanbod van die producten ten minste de volgende informatie duidelijk en zichtbaar aangegeven:
a)
de naam, de geregistreerde handelsnaam of het geregistreerde handelsmerk van de fabrikant, evenals het post- en elektronische adres waarop hij bereikbaar is;
b)
indien de fabrikant niet in de Unie gevestigd is: de naam en het post- en elektronische adres van de verantwoordelijke in de zin van artikel 16, lid 1, van deze verordening of van artikel 4, lid 1, van Verordening (EU) 2019/1020;
c)
informatie die identificatie van het product mogelijk maakt, waaronder een afbeelding van het product, het type en eventuele andere productidentificatie, en
d)
alle waarschuwingen of veiligheidsinformatie die op het product of op de verpakking moeten worden aangebracht of die moeten worden vermeld in een begeleidend document, overeenkomstig deze verordening of de toepasselijke harmonisatiewetgeving van de Unie in een taal die door consumenten gemakkelijk kan worden begrepen, zoals vastgesteld door de lidstaat waarin het product op de markt wordt aangeboden.
```

### eu-gpsr-regulation-2023-988 p-3b40ae8bf84203d41c205cc1 (cited by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-6196290e-9e5f-4f53-894e-85132ce066a8)

```text
Artikel 20
Verplichtingen van marktdeelnemers in geval van ongevallen die verband houden met de productveiligheid
1. De fabrikant waarborgt dat een ongeval dat is veroorzaakt door een product dat in de handel is gebracht of op de markt is aangeboden, onverwijld vanaf het moment dat hij kennis heeft van het ongeval, via de Safety Business Gateway, wordt gemeld aan de bevoegde autoriteiten van de lidstaat waarin het ongeval heeft plaatsgevonden. De melding bevat het type en het identificatienummer van het product, evenals de omstandigheden van het ongeval als deze bekend zijn. De fabrikant verstrekt de bevoegde autoriteiten op verzoek alle andere relevante informatie.
2. Voor de toepassing van lid 1 stelt de fabrikant de bevoegde autoriteiten in kennis van de voorvallen die verband houden met het gebruik van een product die hebben geleid tot het overlijden van een persoon of tot ernstige schadelijke permanente dan wel tijdelijke gevolgen voor de gezondheid en veiligheid van die persoon, waaronder verwondingen, andere lichamelijk letsels, ziekten en chronische aandoeningen.
3. De importeurs en distributeurs die kennis hebben van een ongeval dat is veroorzaakt door een product dat zij in de handel hebben gebracht of op de markt hebben aangeboden, stellen onverwijld de fabrikant daarvan in kennis. De fabrikant gaat overeenkomstig lid 1 over tot de melding of geeft de importeur of een van de distributeurs opdracht om de melding te doen.
4. Indien de fabrikant van het product niet in de Unie is gevestigd, zorgt de verantwoordelijke in de zin van artikel 16, lid 1, van deze verordening of artikel 4, lid 1, van Verordening (EU) 2019/1020 die kennis heeft van een ongeval, ervoor dat de melding wordt gedaan.
```

### eu-gpsr-regulation-2023-988 p-1d86d60bd455678522ffdd6f (context by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-6196290e-9e5f-4f53-894e-85132ce066a8)

```text
Artikel 21
Informatie in elektronisch formaat
Onverminderd artikel 9, leden 5, 6 en 7, artikel 11, lid 3, en artikel 16, lid 3, en de relevante bepalingen van harmonisatiewetgeving van de Unie, kunnen marktdeelnemers de in die bepalingen bedoelde informatie ook in een digitaal formaat verstrekken door middel van elektronische technische oplossingen die duidelijk zichtbaar zijn op het product of, indien dit niet mogelijk is, op de verpakking of in een bij het product gevoegd document. Die informatie wordt gesteld in een taal die consumenten gemakkelijk kunnen begrijpen, zoals bepaald door de lidstaat waarin het product op de markt wordt aangeboden, en ook in een voor personen met een beperking toegankelijk formaat.
HOOFDSTUK IV
AANBIEDERS VAN ONLINEMARKTPLAATSEN
```

### eu-gpsr-regulation-2023-988 p-114ea9b9d6d168a38a75dd1c (context by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Artikel 51
Overgangsbepaling
De lidstaten belemmeren niet dat onder Richtlijn 2001/95/EG vallende producten die in overeenstemming zijn met die richtlijn, op de markt worden aangeboden, wanneer die vóór 13 december 2024 in de handel zijn gebracht.
```

### eu-gpsr-regulation-2023-988 p-211ef79f446aac98e1f4a1ab (cited by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Artikel 52
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 13 december 2024.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 10 mei 2023.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
J. ROSWALL
(1) PB C 105 van 4.3.2022, blz. 99.
(2) Standpunt van het Europees Parlement van 30 maart 2023 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 25 april 2023.
(3) Richtlĳn 2001/95/EG van het Europees Parlement en de Raad van 3 december 2001 inzake algemene productveiligheid (PB L 11 van 15.1.2002, blz. 4).
(4) Richtlijn 87/357/EEG van de Raad van 25 juni 1987 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten betreffende artikelen die door een misleidend uiterlijk een gevaar vormen voor de gezondheid of de veiligheid van de consument (PB L 192 van 11.7.1987, blz. 49).
(5) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(6) Verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden (PB L 31 van 1.2.2002, blz. 1).
(7) Verordening (EU) 2017/625 van het Europees Parlement en de Raad van 15 maart 2017 betreffende officiële controles en andere officiële activiteiten die worden uitgevoerd om de toepassing van de levensmiddelen- en diervoederwetgeving en van de voorschriften inzake diergezondheid, dierenwelzijn, plantgezondheid en gewasbeschermingsmiddelen te waarborgen, tot wijziging van de Verordeningen (EG) nr. 999/2001, (EG) nr. 396/2005, (EG) nr. 1069/2009, (EG) nr. 1107/2009, (EU) nr. 1151/2012, (EU) nr. 652/2014, (EU) 2016/429 en (EU) 2016/2031 van het Europees Parlement en de Raad, de Verordeningen (EG) nr. 1/2005 en (EG) nr. 1099/2009 van de Raad en de Richtlijnen 98/58/EG, 1999/74/EG, 2007/43/EG, 2008/119/EG en 2008/120/EG van de Raad, en tot intrekking van de Verordeningen (EG) nr. 854/2004 en (EG) nr. 882/2004 van het Europees Parlement en de Raad, de Richtlijnen 89/608/EEG, 89/662/EEG, 90/425/EEG, 91/496/EEG, 96/23/EG, 96/93/EG en 97/78/EG van de Raad en Besluit 92/438/EEG van de Raad (verordening officiële controles) (PB L 95 van 7.4.2017, blz. 1).
(8) Verordening (EG) nr. 1935/2004 van het Europees Parlement en de Raad van 27 oktober 2004 inzake materialen en voorwerpen bestemd om met levensmiddelen in contact te komen en houdende intrekking van de Richtlijnen 80/590/EEG en 89/109/EEG (PB L 338 van 13.11.2004, blz. 4).
```

### eu-gpsr-regulation-2023-988 p-31954dad0e2718df723c3acf (context by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d; excerpt; retrieve the complete passage with source.passages)

```text
(9) Verordening (EU) 2016/2031 van het Europees Parlement en de Raad van 26 oktober 2016 betreffende beschermende maatregelen tegen plaagorganismen bij planten, tot wijziging van de Verordeningen (EU) nr. 228/2013, (EU) nr. 652/2014 en (EU) nr. 1143/2014 van het Europees Parlement en de Raad en tot intrekking van de Richtlijnen 69/464/EEG, 74/647/EEG, 93/85/EEG, 98/57/EG, 2000/29/EG, 2006/91/EG en 2007/33/EG van de Raad (PB L 317 van 23.11.2016, blz. 4).
(10) Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002 (verordening dierlijke bijproducten) (PB L 300 van 14.11.2009, blz. 1).
(11) Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad (PB L 309 van 24.11.2009, blz. 1).
(12) Verordening (EU) 2018/1139 van het Europees Parlement en de Raad van 4 juli 2018 inzake gemeenschappelijke regels op het gebied van burgerluchtvaart en tot oprichting van een Agentschap van de Europese Unie voor de veiligheid van de luchtvaart, en tot wijziging van de Verordeningen (EG) nr. 2111/2005, (EG) nr. 1008/2008, (EU) nr. 996/2010, (EU) nr. 376/2014 en de Richtlijnen 2014/30/EU en 2014/53/EU van het Europees Parlement en de Raad, en tot intrekking van de Verordeningen (EG) nr. 552/2004 en (EG) nr. 216/2008 van het Europees Parlement en de Raad en Verordening (EEG) nr. 3922/91 van de Raad (PB L 212 van 22.8.2018, blz. 1).
(13) Richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijk stelsel van belasting over de toegevoegde waarde (PB L 347 van 11.12.2006, blz. 1).
(14) Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende Europese normalisatie, tot wijziging van de Richtlijnen 89/686/EEG en 93/15/EEG van de Raad alsmede de Richtlijnen 94/9/EG, 94/25/EG, 95/16/EG, 97/23/EG, 98/34/EG, 2004/22/EG, 2007/23/EG, 2009/23/EG en 2009/105/EG van het Europees Parlement en de Raad en tot intrekking van Beschikking 87/95/EEG van de Raad en Besluit nr. 1673/2006/EG van het Europees Parlement en de Raad (PB L 316 van 14.11.2012, blz. 12).
(15) Richtlijn 2011/83/EU van het Europees Parlement en de Raad van 25 oktober 2011 betreffende consumentenrechten, tot wijziging van Richtlijn 93/13/EEG van de Raad en van Richtlijn 1999/44/EG van het Europees Parlement en de Raad en tot intrekking van Richtlijn 85/577/EEG van de Raad en van Richtlijn 97/7/EG van het Europees Parlement en de Raad (PB L 304 van 22.11.2011, blz. 64).
(16) Richtlijn 2000/31/EG van het Europees Parlement en de Raad van 8 juni 2000 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij, met name de elektronische handel, in de interne markt (“Richtlijn inzake elektronische handel”) (PB L 178 van 17.7.2000, blz. 1).
(17) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een eengemaakte markt voor digitale diensten en tot wijziging van Richtlijn 2000/31/EG (digitaledienstenverordening) (PB L 277 van 27.10.2022, blz. 1).
(18) Verordening (EU) nr. 952/2013 van het Europees Parlement en van de Raad van 9 oktober 2013 tot vaststelling van het douanewetboek van de Unie (PB L 269 van 10.10.2013, blz. 1).
(19) Richtlijn (EU) 2019/771 van het Europees Parlement en de Raad van 20 mei 2019 betreffende bepaalde aspecten van overeenkomsten voor de verkoop van goederen, tot wijziging van Verordening (EU) 2017/2394 en Richtlijn 2009/22/EG, en tot intrekking van Richtlijn 1999/44/EG (PB L 136 van 22.5.2019, blz. 28).
(20) Richtlijn (EU) 2019/770 van het Europees Parlement en de Raad van 20 mei 2019 betreffende bepaalde aspecten van overeenkomsten voor de levering van digitale inhoud en digitale diensten (PB L 136 van 22.5.2019, blz. 1).
(21) Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad van 25 november 2020 betreffende representatieve vorderingen ter bescherming van de collectieve belangen van consumenten en tot intrekking van Richtlijn 2009/22/EG (PB L 409 van 4.12.2020, blz. 1).
(22) PB L 123 van 12.5.2016, blz. 1.
(23) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
(24) Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) (PB L 119 van 4.5.2016, blz. 1).
(25) Verordening (EU) 2018/1725 van het Europees Parlement en de Raad van 23 oktober 2018 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens door de instellingen, organen en instanties van de Unie en betreffende het vrije verkeer van die gegevens, en tot intrekking van Verordening (EG) nr. 45/2001 en Besluit nr. 1247/2002/EG (PB L 295 van 21.11.2018, blz. 39).
(26) Richtlijn 2002/58/EG van het Europees Parlement en de Raad van 12 juli 2002 betreffende de verwerking van persoonsgegevens en de bescherming van de persoonlijke levenssfeer in de sector elektronische communicatie (richtlijn betreffende privacy en elektronische communicatie) (PB L 201 van 31.7.2002, blz. 37).
(27) Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbeteri
[... 242 more characters]
```

### eu-gpsr-regulation-2023-988 p-2d077e3cb43427a1da88fd13 (context by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
f)
gewasbeschermingsmiddelen;
g)
uitrusting waarmee consumenten zich voortbewegen of reizen indien die uitrusting rechtstreeks door een dienstverlener wordt bediend in de context van de verlening van een vervoersdienst aan consumenten en die niet door de consumenten zelf wordt bediend;
h)
de in artikel 2, lid 3, punt d), van Verordening (EU) 2018/1139 bedoelde luchtvaartuigen;
i)
antiquiteiten.
3. Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden, ongeacht of zij nieuw, tweedehands, gerepareerd of gereviseerd zijn. De verordening is niet van toepassing op producten die vóór gebruik gerepareerd moeten worden of gereviseerd moeten worden, indien deze producten duidelijk als zodanig gemarkeerd in de handel worden gebracht of op de markt worden aangeboden.
4. Deze verordening doet geen afbreuk aan de Unierechtelijke voorschriften inzake consumentenbescherming.
5. Deze verordening wordt uitgevoerd met inachtneming van het voorzorgsbeginsel.
```

### eu-gpsr-regulation-2023-988 p-3ab136dc61cec513ddf037f9 (context by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d; excerpt; retrieve the complete passage with source.passages)

```text
Een verordening is het geschikte rechtsinstrument, aangezien hierbij duidelijke en gedetailleerde regels worden opgelegd die de lidstaten geen speelruimte laten voor een afwijkende omzetting. Door te kiezen voor een verordening in plaats van voor een richtlijn is de doelstelling van het waarborgen van coherentie met het wetgevingskader voor markttoezicht voor producten die vallen binnen het toepassingsgebied van de harmonisatiewetgeving van de Unie — waar het toepasselijke rechtsinstrument ook een verordening is, namelijk Verordening (EU) 2019/1020 van het Europees Parlement en de Raad (5) — ook eenvoudiger te verwezenlijken. Tot slot wordt de regeldruk met een dergelijke keuze ook verder verlaagd doordat de productveiligheidsvoorschriften in de hele Unie consistent worden toegepast.
(4)
Het doel van deze verordening is bij te dragen tot de verwezenlijking van de in artikel 169 van het Verdrag betreffende de werking van de Europese Unie (VWEU) genoemde doelstellingen. Deze verordening moet met name gericht zijn op het waarborgen van de gezondheid en veiligheid van consumenten en de werking van de interne markt wat voor consumenten bestemde producten betreft.
(5)
Deze verordening moet gericht zijn op het beschermen van consumenten en hun veiligheid als een van de fundamentele beginselen van het rechtskader van de Unie en zoals verankerd in het Handvest van de grondrechten van de Europese Unie (het “Handvest”). Gevaarlijke producten kunnen zeer negatieve gevolgen hebben voor consumenten en burgers. Alle consumenten, met inbegrip van de meest kwetsbare zoals kinderen, ouderen of personen met een beperking, hebben recht op veilige producten. Consumenten moeten over toereikende middelen beschikken om dat recht af te dwingen en de lidstaten moeten over geschikte instrumenten en maatregelen beschikken om deze verordening te handhaven.
(6)
Ondanks de ontwikkeling van sectorspecifieke harmonisatiewetgeving van de Unie waarmee ook veiligheidsaspecten van specifieke producten of productcategorieën worden bestreken, is het praktisch onmogelijk Unierecht vast te stellen voor alle bestaande of mogelijk te ontwikkelen consumentenproducten. Er is behoefte aan een breed wetgevingskader van horizontale aard om lacunes op te vullen en bepalingen in bestaande of toekomstige sectorspecifieke harmonisatiewetgeving van de Unie aan te vullen en de bescherming van de consument te waarborgen daar waar deze elders niet is verzekerd door die wetgeving, meer bepaald met het oog op het bereiken van een hoog niveau van bescherming van de gezondheid en veiligheid van consumenten, zoals vereist door de artikelen 114 en 169 VWEU.
(7)
Tegelijkertijd moet het toepassingsgebied van de verschillende onderdelen van deze verordening voor producten die zijn onderworpen aan sectorspecifieke harmonisatiewetgeving van de Unie, duidelijk worden uiteengezet om overlappende bepalingen te voorkomen en te zorgen voor een duidelijk rechtskader.
(8)
Hoewel sommige bepalingen van deze verordening, zoals de meeste verplichtingen van marktdeelnemers, niet van toepassing mogen zijn op onder de harmonisatiewetgeving van de Unie vallende producten, vormen sommige andere bepalingen van deze verordening een aanvulling op de harmonisatiewetgeving van de Unie en moeten zij bijgevolg wel van toepassing zijn op dergelijke producten. Met name het algemene productveiligheidsvereiste en de daarmee samenhangende bepalingen moeten van toepassing zijn op onder de harmonisatiewetgeving van de Unie vallende consumentenproducten indien bepaalde soorten risico’s niet door die harmonisatiewetgeving van de Unie worden bestreken. De bepalingen van deze verordening met betrekking tot de verplichtingen van aanbieders van onlinemarktplaatsen, de verplichtingen van marktdeelnemers in geval van ongevallen, het recht van consumenten op informatie en remedies, alsook terugroepingen in verband met de productveiligheid moeten van toepassing zijn op onder de harmonisatiewetgeving van de Unie vallende producten voor zover die harmonisatiewetgeving van de Unie geen specifieke bepalingen met hetzelfde doel bevat. Op dezelfde wijze wordt Rapex al gebruikt voor de harmonisatiewetgeving van de Unie, zoals is vermeld in artikel 20 van Verordening (EU) 2019/1020: daarom moeten de bepalingen van deze verordening inzake de Safety Gate en de werking daarvan van toepassing zijn op onder de harmonisatiewetgeving van de Unie vallende producten.
(9)
Producten die uitsluitend voor beroepsmatig gebruik zijn ontworpen, maar later naar de consumentenmarkt zijn overgegaan, moeten aan deze verordening voldoen, omdat zij risico’s voor de gezondheid en veiligheid van consumenten kunnen opleveren wanneer zij onder redelijkerwijs voorzienbare omstandigheden worden gebruikt.
(10)
Geneesmiddelen zijn onderworpen aan een beoordeling vóór het in de handel brengen die een specifieke risico-batenanalyse omvat. Die producten moeten bijgevolg van het toepassingsgebied van deze verordening worden uitgesloten.
(11)
Het Unierecht inzake levensmiddelen, diervoeders en verwante domeinen voorziet in een specifiek systeem ter waarborging van de veiligheid van de daaronder vallende producten. Voor levensmiddelen en diervoeders bestaat er namelijk een specifiek rechtskader dat met name is vastgesteld bij Verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad (6). Voorts vallen levensmiddelen en diervoeders eveneens onder Verordening (EU) 2017/625 van het Europees Parlement en de Raad (7), waarmee wordt gezorgd voor een geharmoniseerde aanpak met betrekking tot officiële controles op de naleving van het recht inzake diervoeders en levensmiddelen en de voorschriften inzake diergezondheid en dierenwelzijn. Deze verordening zou dan ook niet van toepassing mogen zijn op levensmiddelen en diervoeders, met uitzondering van materialen en voorwerpen die bedoeld zijn om in contact te komen met levensmiddelen, voor zover het risico’s betreft die niet worden bestreken door Verordening (EG) nr. 1935/2004 van het 
[... 469 more characters]
```

### eu-gpsr-regulation-2023-988 p-99d22f97f8c4baa3b5863ec3 (cited by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Dierlijke bijproducten zijn materialen van dierlijke oorsprong die niet door mensen worden geconsumeerd. Die producten, waaronder diervoeders, vallen onder een specifiek rechtskader, waarin met name is voorzien bij Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad (10).
(14)
Gewasbeschermingsmiddelen, ook pesticiden genoemd, zijn onderworpen aan specifieke bepalingen voor de toelating ervan op nationaal niveau, op basis van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad (11), en moeten daarom ook van het toepassingsgebied van deze verordening worden uitgesloten.
(15)
Luchtvaartuigen als bedoeld in artikel 2, lid 3, punt d), van Verordening (EU) 2018/1139 van het Europees Parlement en de Raad (12) zijn vanwege hun beperkte risico voor de veiligheid van de burgerluchtvaart onderworpen aan de toezichtsregeling van de lidstaten. Die luchtvaartuigen moeten bijgevolg van het toepassingsgebied van deze verordening worden uitgesloten.
(16)
De in deze verordening vastgestelde voorschriften moeten van toepassing zijn op tweedehands producten of producten die worden gerepareerd, gereviseerd of gerecycled en die in het kader van een handelsactiviteit opnieuw in de toeleveringsketen komen, met uitzondering van die producten waarvoor de consument niet redelijkerwijs kan verwachten dat zij aan de nieuwste veiligheidsnormen voldoen, zoals producten die uitdrukkelijk worden voorgesteld als nog te repareren of te reviseren, of die op de markt worden aangeboden als verzamelobjecten van historische betekenis.
(17)
Diensten mogen niet onder deze verordening vallen. Om de gezondheid en veiligheid van consumenten te beschermen, moet de verordening echter wel van toepassing zijn op producten die worden geleverd of ter beschikking gesteld aan consumenten in de context van de verstrekking van diensten, met inbegrip van producten waarmee consumenten direct in contact komen bij de verstrekking van een dienst. Uitrusting waarmee consumenten zich voortbewegen of reizen, wanneer een dergelijke uitrusting door een dienstverlener in de context van een vervoersdienst rechtstreeks wordt bediend, moet echter van het toepassingsgebied van deze verordening worden uitgesloten, aangezien zij onder het veiligheidsvereiste van de verstrekte dienst valt.
(18)
Antiquiteiten, zoals kunstvoorwerpen of voorwerpen voor verzamelingen zijn specifieke productcategorieën waarvan niet kan worden verwacht dat zij aan de veiligheidsvereisten van deze verordening voldoen, en moeten daarom van het toepassingsgebied ervan worden uitgesloten. Om echter te voorkomen dat andere producten ten onrechte tot die categorieën worden gerekend, moet in aanmerking worden genomen dat kunstvoorwerpen producten zijn die uitsluitend voor artistieke doeleinden zijn vervaardigd, dat voorwerpen voor verzamelingen voldoende zeldzaam en van historisch of wetenschappelijk belang moeten zijn om het verzamelen en bewaren ervan te rechtvaardigen, en dat antiquiteiten, indien zij niet reeds een kunstwerk of een voorwerp voor verzamelingen of beide zijn, een buitengewoon hoge leeftijd moeten hebben. Om te beoordelen of een product een antiquiteit, zoals een kunstwerk of een voorwerp voor verzamelingen is, kan worden gebruikgemaakt van bijlage IX bij Richtlijn 2006/112/EG van de Raad (13).
(19)
Volgens de definitie van de Wereldgezondheidsorganisatie is gezondheid een toestand van volledig lichamelijk, geestelijk en sociaal welbevinden en niet de loutere afwezigheid van ziekte of gebreken.
(20)
Verkopen op afstand, met inbegrip van onlineverkopen, moeten ook binnen het toepassingsgebied van deze verordening vallen. De onlineverkoop is voortdurend en gestaag gegroeid, waardoor nieuwe bedrijfsmodellen en nieuwe uitdagingen op het gebied van productveiligheid ontstaan en er nieuwe actoren op de markt komen, zoals aanbieders van onlinemarktplaatsen.
(21)
In het geval van een product dat online of via andere vormen van verkoop op afstand te koop wordt aangeboden, moet het product als op de markt aangeboden worden beschouwd indien het verkoopaanbod op consumenten in de Unie is gericht. In overeenstemming met de toepasselijke Unieregels inzake internationaal privaatrecht moet een analyse per geval worden verricht om vast te stellen of een aanbod op consumenten in de Unie is gericht. Een verkoopaanbod moet als aan consumenten in de Unie gericht worden beschouwd indien de betrokken marktdeelnemer zijn activiteiten op enigerlei wijze op een lidstaat richt. Voor de analyses per geval moet rekening worden gehouden met relevante factoren, zoals de geografische gebieden waarnaar verzending mogelijk is, de beschikbare talen die voor het aanbod of de bestelling worden gebruikt, betaalmiddelen, het gebruik van de munt van de lidstaat of een domeinnaam die in een van de lidstaten is geregistreerd. In geval van onlineverkopen is het loutere feit dat de interface van de marktdeelnemers of de aanbieders van onlinemarktplaatsen toegankelijk is in de lidstaat waarin de consument gevestigd is of zijn woonplaats heeft onvoldoende.
(22)
Op grond van het algemene veiligheidsvereiste van deze verordening moeten marktdeelnemers worden verplicht alleen veilige producten in de handel te brengen. Een dergelijk hoog veiligheidsniveau moet in de eerste plaats worden bereikt door het ontwerp en de kenmerken van het product, rekening houdend met de beoogde en voorzienbare gebruikswijzen en gebruiksomstandigheden van het product. De eventuele resterende risico’s moeten worden beperkt door middel van bepaalde voorzorgsmaatregelen, zoals waarschuwingen en instructies.
(23)
```

### eu-gpsr-regulation-2023-988 p-5ac9dba58ac043b1d2defbc8 (context by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d; excerpt; retrieve the complete passage with source.passages)

```text
Bij de beoordeling van de veiligheid van een product moet rekening worden gehouden met alle relevante aspecten van het product, meer bepaald de kenmerken ervan, zoals de fysieke, mechanische en chemische kenmerken, en de aanbiedingsvorm ervan, evenals de specifieke behoeften en risico’s waarmee het product gepaard gaat voor bepaalde categorieën van consumenten die de producten waarschijnlijk zullen gebruiken, met name kinderen, ouderen en personen met een beperking. Die risico’s kunnen ook betrekking hebben op milieurisico’s voor zover die een gevaar vormen voor de gezondheid en veiligheid van consumenten. Bij die beoordeling moet rekening worden gehouden met de gezondheidsrisico’s van digitaal verbonden producten, waaronder de risico’s voor de geestelijke gezondheid, in het bijzonder voor kwetsbare consumenten, met name kinderen. Daarom moeten fabrikanten bij de beoordeling van de veiligheid van digitaal verbonden producten die waarschijnlijk van invloed zullen zijn op kinderen, waarborgen dat de producten die zij op de markt aanbieden, voldoen aan de hoogste normen inzake veiligheid, beveiliging en privacy door ontwerp, in het belang van kinderen. Als er specifieke informatie nodig is om producten veilig te maken voor een bepaalde categorie van personen, moet bij de beoordeling van de veiligheid ervan bovendien rekening worden gehouden met de aanwezigheid van die informatie en de toegankelijkheid ervan. Bij de beoordeling van de veiligheid van alle producten moet ook rekening worden gehouden met de noodzaak dat het product gedurende zijn hele levensduur veilig moet zijn.
(24)
Items die zijn verbonden met andere items of niet-geïntegreerde items die van invloed zijn op de manier waarop een ander item werkt, kunnen een risico vormen voor de veiligheid van het product. Dat aspect moet als potentieel risico de nodige aandacht krijgen. De verbindingen en verwevenheid die een item met externe items hebben, mogen de veiligheid ervan niet in gevaar brengen.
(25)
Nieuwe technologieën kunnen ook gepaard gaan met nieuwe risico’s voor de gezondheid en veiligheid van consumenten of de manier veranderen waarop bestaande risico’s kunnen ontstaan, zoals een externe interventie voor het hacken van het product of het veranderen van de eigenschappen ervan. Nieuwe technologieën kunnen het oorspronkelijke product substantieel wijzigen, bijvoorbeeld als gevolg van software-updates, waarbij dat product aan een nieuwe risicobeoordeling moet worden onderworpen indien die substantiële wijziging gevolgen zou hebben voor de veiligheid van het product.
(26)
Specifieke cyberbeveiligingsrisico’s die van invloed zijn op de veiligheid van consumenten evenals protocollen en certificeringen kunnen met sectorale wetgeving worden aangepakt. In gevallen waarin dergelijke sectorale wetgeving niet van toepassing is, moet echter worden gewaarborgd dat de betrokken marktdeelnemers en nationale autoriteiten acht slaan op met nieuwe technologieën verband houdende risico’s, respectievelijk bij het ontwerpen en beoordelen van de producten, teneinde ervoor te zorgen dat wijzigingen in het product de veiligheid ervan niet in gevaar brengen.
(27)
Om een doeltreffende en samenhangende toepassing van het in deze verordening vastgestelde algemene veiligheidsvereiste te vergemakkelijken, is het belangrijk gebruik te maken van Europese normen die bepaalde producten en risico’s afdekken. De Europese normen, waarvan de referenties overeenkomstig Richtlijn 2001/95/EG zijn bekendgemaakt, moeten verder aanleiding geven tot een vermoeden van conformiteit met het in deze verordening vastgestelde algemene veiligheidsvereiste. Normalisatieverzoeken die de Commissie overeenkomstig Richtlijn 2001/95/EG heeft afgegeven, moeten worden beschouwd als normalisatieverzoeken die overeenkomstig deze verordening zijn afgegeven. Indien verschillende risico’s of risicocategorieën worden afgedekt door dezelfde norm, zou de conformiteit van een product met het deel van de norm dat het betrokken risico of de betrokken risicocategorie bestrijkt, ook aan het product zelf een vermoeden van veiligheid verlenen wat het betrokken risico of de betrokken risicocategorie betreft.
(28)
Wanneer de Commissie vaststelt dat er behoefte is aan een Europese norm om de conformiteit van bepaalde producten met het in deze verordening vastgestelde algemene veiligheidsvereiste te waarborgen, moeten de relevante bepalingen van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad (14) worden gevolgd, en moet één of meer Europese normalisatieorganisaties worden verzocht een norm op te stellen dan wel aan te wijzen die geschikt is om te waarborgen dat de producten die conform deze norm zijn, geacht worden veilig te zijn.
(29)
Producten kunnen voor verschillende genders verschillende risico’s inhouden en normalisatieactiviteiten moeten daarmee rekening houden om verschillen inzake veiligheid en daarmee een gendergerelateerde veiligheidskloof te voorkomen. In de verklaring inzake genderresponsieve normen van de Economische Commissie voor Europa van de Verenigde Naties worden verscheidene acties beschreven die nationale normalisatie-instellingen en organisaties die normen ontwikkelen, moeten opnemen in hun genderactieplan voor genderresponsieve normen en ontwikkeling van normen, teneinde te komen tot genderevenwichtige, representatieve en inclusieve normen.
(30)
Samen met de wijziging van Verordening (EU) nr. 1025/2012 moet met de hulp van het gespecialiseerd comité uit deze verordening een specifieke procedure voor het vaststellen van de specifieke veiligheidsvoorschriften worden ingevoerd.
(31)
Bij afwezigheid van Europese normen moet het nationale recht van de lidstaat waarin het product op de markt is aangeboden tot vaststelling van gezondheids- en veiligheidsvoorschriften in overeenstemming zijn met het Unierecht, en met name de artikelen 34 en 36 VWEU.
(32)
Marktdeelnemers moeten volgens hun respectieve rollen in de toeleveringsketen evenredige verplichtingen hebben me
[... 1189 more characters]
```

### eu-gpsr-regulation-2023-988 p-8484324b82178b515dbd3d5f (context by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Artikel 1
Doelstelling en onderwerp
1. Deze verordening heeft tot doel de werking van de interne markt te verbeteren en tegelijkertijd een hoog niveau van consumentenbescherming te bieden.
2. Deze verordening voorziet in essentiële regels over de veiligheid van consumentenproducten die in de handel worden gebracht of op de markt worden aangeboden.
```

### eu-gpsr-regulation-2023-988 p-a441e697c0c565a64799de71 (cited by lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5, lk-252305ad-67f0-4146-bef7-cad08f743421, lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden voor zover er in het Unierecht geen specifieke bepalingen met hetzelfde doel zijn waarin de veiligheid van de betrokken producten wordt geregeld.
Ten aanzien van producten waarvoor krachtens het Unierecht specifieke veiligheidsvoorschriften gelden, is deze verordening alleen van toepassing wat de aspecten en risico’s of risicocategorieën betreft die niet onder die voorschriften vallen.
Met betrekking tot producten waarvoor krachtens de harmonisatiewetgeving van de Unie zoals gedefinieerd in artikel 3, punt 27), specifieke voorschriften gelden, geldt het volgende:
a)
hoofdstuk II is niet van toepassing wat risico’s of risicocategorieën betreft die vallen onder de harmonisatiewetgeving van de Unie;
b)
hoofdstuk III, afdeling 1, de hoofdstukken V en VII, en de hoofdstukken IX tot en met XI zijn niet van toepassing.
2. Deze verordening is niet van toepassing op:
a)
geneesmiddelen voor menselijk of diergeneeskundig gebruik;
b)
levensmiddelen;
c)
diervoeder;
d)
levende planten en dieren, genetisch gemodificeerde organismen en genetisch gemodificeerde micro-organismen voor ingeperkt gebruik, alsook producten van plantaardige en dierlijke oorsprong rechtstreeks verband houdend met de toekomstige vermeerdering ervan;
e)
dierlijke bijproducten en afgeleide producten;
```

### eu-gpsr-regulation-2023-988 p-fdf99b401a6a0978c28583c3 (context by lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621)

```text
10. Importeurs onderzoeken ingediende klachten en ontvangen informatie over ongevallen die betrekking hebben op de veiligheid van producten die zij op de markt hebben aangeboden en die volgens de klager gevaarlijk zouden zijn, en bewaren die klachten, evenals terugroepingen van een product en alle corrigerende maatregelen om het product conform te maken in het in artikel 9, lid 12, bedoelde register, of in hun eigen interne register. Importeurs houden de fabrikant, distributeurs en, indien van toepassing, fulfilmentdienstverleners en aanbieders van onlinemarktplaatsen tijdig op de hoogte van het uitgevoerde onderzoek en van de resultaten hiervan.
11. In het klachtenregister worden uitsluitend de persoonsgegevens opgeslagen die de importeur nodig heeft om de klacht over een vermeend gevaarlijk product te onderzoeken. Dergelijke gegevens worden niet langer bewaard dan nodig is voor het onderzoek en in geen geval langer dan vijf jaar nadat de gegevens zijn ingevoerd.
```

### eu-gpsr-regulation-2023-988 p-efa125f589d9348593c551e1 (cited by lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Artikel 12
Verplichtingen van distributeurs
1. Voor zij een product op de markt aanbieden, gaan distributeurs na of de fabrikant en, indien van toepassing, de importeur heeft voldaan aan de vereisten die zijn uiteengezet in artikel 9, leden 5 tot en met 7, en artikel 11, leden 3 en 4, naargelang het geval.
2. Distributeurs zorgen gedurende de periode dat zij voor het product verantwoordelijk zijn, voor zodanige opslag- en vervoersomstandigheden dat de conformiteit van het product met het algemene veiligheidsvereiste uit artikel 5 en de conformiteit met artikel 9, leden 5, 6 en 7, en artikel 11, leden 3 en 4, waar van toepassing, niet in het gedrang komt.
3. Wanneer een distributeur op basis van hem ter beschikking staande informatie van mening is of redenen heeft om aan te nemen dat een product niet voldoet aan artikel 5, artikel 9, leden 5, 6 en 7, en artikel 11, leden 3 en 4, naargelang het geval, mag de distributeur het product niet op de markt aanbieden tenzij het product conform is gemaakt.
4. Wanneer een distributeur op basis van hem ter beschikking staande informatie van mening is of redenen heeft om aan te nemen dat een door hem op de markt aangeboden product een gevaarlijk product is of niet in overeenstemming is met artikel 9, leden 5, 6 en 7, en artikel 11, leden 3 en 4, naargelang het geval, zal de distributeur:
a)
de fabrikant of de importeur, naargelang het geval, daarvan onmiddellijk in kennis stellen;
b)
waarborgen dat de nodige corrigerende maatregelen worden genomen om het product daadwerkelijk conform te maken, onder meer door dit zo nodig uit de handel te nemen of terug te roepen, en
c)
ervoor zorgen dat de markttoezichtautoriteiten van de lidstaten waarin het product op de markt is aangeboden, daarvan onmiddellijk via de Safety Business Gateway in kennis worden gesteld.
Voor de toepassing van de punten b) en c) van de eerste alinea verstrekt de distributeur de nodige hem ter beschikking staande details over het risico voor de gezondheid en de veiligheid van consumenten, over het aantal betrokken producten en over alle reeds genomen corrigerende maatregelen.
```

### eu-gpsr-regulation-2023-988 p-87f4ea9806ec6e63ceffc810 (cited by lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Artikel 13
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op andere personen
1. Een natuurlijke persoon of rechtspersoon wordt voor de toepassing van deze verordening als fabrikant beschouwd en is onderworpen aan de in artikel 9 uiteengezette verplichtingen van de fabrikant wanneer die natuurlijke persoon of rechtspersoon een product in de handel brengt onder de naam of het handelsmerk van die natuurlijke persoon of rechtspersoon.
2. Een andere natuurlijke persoon of rechtspersoon dan de fabrikant die het product substantieel wijzigt, wordt voor de toepassing van deze verordening als fabrikant beschouwd en moet aan de in artikel 9 uiteengezette verplichtingen van de fabrikant voldoen voor het deel van het product waarop de wijziging betrekking heeft of voor het gehele product indien de substantiële wijziging van invloed is op de veiligheid ervan.
3. Een fysieke of digitale wijziging van een product wordt als substantieel beschouwd indien deze van invloed is op de veiligheid van het product en aan de volgende criteria is voldaan:
a)
de wijziging verandert het product op een wijze die niet was voorzien in de aanvankelijke risicobeoordeling van het product;
b)
door de wijziging is de aard van het gevaar veranderd, is een nieuw gevaar gecreëerd of is het risiconiveau gestegen, en
c)
de wijzigingen zijn niet door of namens de consumenten zelf voor hun eigen gebruik aangebracht.
```

### eu-gpsr-regulation-2023-988 p-9b5dff9efecf781b8be3cc64 (context by lk-25db440f-3c61-41a0-b37a-581de726cf10, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Artikel 4
Verkoop op afstand
Online of via andere vormen van verkoop op afstand aangeboden producten worden als op de markt aangeboden beschouwd indien het aanbod is gericht op consumenten in de Unie. Een verkoopaanbod wordt geacht te zijn gericht op consumenten in de Unie indien de betrokken marktdeelnemer zijn activiteiten op enigerlei wijze op één of meer lidstaten richt.
HOOFDSTUK II
VEILIGHEIDSVOORSCHRIFTEN
```

### eu-gpsr-regulation-2023-988 p-70e42b3197b8e3da18c73b14 (context by lk-6196290e-9e5f-4f53-894e-85132ce066a8, lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Artikel 14
Interne procedures voor productveiligheid
Marktdeelnemers zorgen ervoor dat zij beschikken over interne procedures voor productveiligheid, die hen in staat stellen te voldoen aan de relevante vereisten van deze verordening.
```

### eu-gpsr-regulation-2023-988 p-6e4ee6ae619c3255f475cb79 (context by lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
de veiligheid die de consument redelijkerwijs mag verwachten;
j)
overeenkomstig artikel 7, lid 2, vastgestelde veiligheidsvoorschriften.
HOOFDSTUK III
VERPLICHTINGEN VAN MARKTDEELNEMERS
AFDELING 1
```

### eu-gpsr-regulation-2023-988 p-7669e636baf40268e7dd5617 (cited by lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
Artikel 9
Verplichtingen van fabrikanten
1. Wanneer fabrikanten hun producten in de handel brengen, waarborgen zij dat deze zijn ontworpen en vervaardigd overeenkomstig het in artikel 5 vastgestelde algemene veiligheidsvereiste.
2. Alvorens fabrikanten hun producten in de handel brengen, voeren zij een interne risicoanalyse uit en stellen zij een technische documentatie op met ten minste een algemene beschrijving van het product en de essentiële kenmerken ervan die relevant zijn voor de beoordeling van de veiligheid ervan.
Indien dit aangewezen is met betrekking tot mogelijke risico’s in verband met het product, bevat de in de eerste alinea bedoelde technische documentatie waar van toepassing tevens:
a)
een analyse van de mogelijke met het product verband houdende risico’s en de maatregelen die zijn genomen om dergelijke risico’s weg te nemen of te verminderen, met inbegrip van de resultaten van verslagen over tests die de fabrikant of een ander in zijn naam heeft uitgevoerd, en
b)
een lijst van alle relevante Europese normen als bedoeld in artikel 7, lid 1, punt a), of de andere elementen als genoemd in artikel 7, lid 1, punt b), of artikel 8, bedoeld om het in artikel 5 vastgestelde algemene veiligheidsvereiste na te leven.
Indien de in artikel 7, lid 1, of artikel 8 genoemde Europese normen, gezondheids- en veiligheidsvereisten of andere elementen slechts gedeeltelijk zijn toegepast, geven de fabrikanten aan welke onderdelen ervan werden toegepast.
3. De fabrikanten zorgen ervoor dat de technische documentatie als bedoeld in lid 2, actueel is. Zij houden deze documentatie ter beschikking van de markttoezichtautoriteiten gedurende een periode van tien jaar nadat het product in de handel is gebracht, en zij stellen de documentatie op verzoek ter beschikking van die autoriteiten.
4. De fabrikanten zorgen ervoor dat er procedures zijn ingesteld om in serie gefabriceerde producten in overeenstemming te houden met het in artikel 5 vastgestelde algemene veiligheidsvereiste.
5. De fabrikanten zorgen ervoor dat op hun producten een type-, partij- of serienummer dan wel een ander identificatiemiddel is aangebracht dat gemakkelijk zichtbaar en leesbaar is voor consumenten of, wanneer dit door de omvang of aard van het product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij het product gevoegd document wordt vermeld.
6. De fabrikanten vermelden hun naam, hun geregistreerde handelsnaam of geregistreerde handelsmerk, hun post- en elektronische adres en, indienverschillend, het post- of elektronische adres van het centrale contactpunt waarop zij bereikbaar zijn. Die informatie wordt aangebracht op het product, of, wanneer dit niet mogelijk is, op de verpakking of in een bij het product gevoegd document.
7. De fabrikanten zien erop toe dat hun product vergezeld gaat van duidelijke instructies en veiligheidsinformatie die zijn opgesteld in een taal die de consumenten gemakkelijk kunnen begrijpen, zoals is vastgesteld door de lidstaat waarin het product op de markt wordt aangeboden. Dat voorschrift is niet van toepassing wanneer het product zonder dergelijke instructies en veiligheidsinformatie veilig kan worden gebruikt zoals door de fabrikant is bedoeld.
8. Indien een fabrikant op basis van hem ter beschikking staande informatie van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product een gevaarlijk product is, zal hij onmiddellijk:
a)
de nodige corrigerende maatregelen nemen om het product daadwerkelijk conform te maken, onder meer door dit zo nodig uit de handel te nemen of terug te roepen;
b)
consumenten daarvan in kennis stellen overeenkomstig artikel 35 of 36, of beide, en
```

### eu-gpsr-regulation-2023-988 p-3ba817b723e3f2a7150affcb (cited by lk-690a2d73-f3c5-4003-adca-f3fee1b5d693, lk-81ce6e49-cac2-4460-b2d4-50148de168c9, lk-867545f5-29d4-4337-b73d-b950e6b4620d)

```text
c)
de markttoezichtautoriteiten van de lidstaten waarin het product op de markt wordt aangeboden, onmiddellijk op de hoogte brengen via de Safety Business Gateway.
Voor de toepassing van de punten b) en c) van de eerste alinea verstrekt de fabrikant met name details over het risico voor de gezondheid en de veiligheid van consumenten en over alle reeds genomen corrigerende maatregelen en, indien deze beschikbaar zijn, over de hoeveelheid producten die nog in de handel zijn, per lidstaat.
9. De Commissie zorgt ervoor dat fabrikanten de informatie die bedoeld is om consumenten te waarschuwen, kunnen verstrekken via de Safety Business Gateway, en dat deze informatie onverwijld op de Safety Gate Portal ter beschikking van consumenten wordt gesteld.
10. Fabrikanten zorgen ervoor dat andere marktdeelnemers, verantwoordelijke personen en aanbieders van onlinemarktplaatsen in de betrokken toeleveringsketen tijdig op de hoogte worden gebracht van elk veiligheidsprobleem dat zij hebben vastgesteld.
11. Fabrikanten maken communicatiekanalen, zoals een telefoonnummer, elektronisch adres of het specifieke gedeelte van hun website openbaar, waarbij zij rekening houden met toegankelijkheidsbehoeften van personen met een beperking, zodat consumenten de mogelijkheid hebben klachten in te dienen en fabrikanten in kennis te stellen van ongevallen of veiligheidskwesties waarmee zij in verband met een product te maken hebben gekregen.
12. Fabrikanten onderzoeken ingediende klachten en ontvangen informatie over ongevallen die betrekking hebben op de veiligheid van producten die zij op de markt hebben aangeboden en die volgens de klager gevaarlijk zouden zijn, en houden een intern register van die klachten bij, alsook van teruggeroepen producten en van eventuele corrigerende maatregelen om het product conform te maken.
13. In het interne klachtenregister worden uitsluitend de persoonsgegevens opgeslagen die de fabrikant nodig heeft voor het onderzoek van de klacht over een product dat gevaarlijk zou zijn. Dergelijke gegevens mogen uitsluitend worden bewaard zolang als nodig is voor het onderzoek en in geen geval langer dan vijf jaar nadat de gegevens zijn ingevoerd.
```

### eu-gpsr-regulation-2023-988 p-9b194d4c8d475a124beed3ff (cited by lk-690a2d73-f3c5-4003-adca-f3fee1b5d693)

```text
Artikel 5
Algemeen veiligheidsvereiste
Marktdeelnemers zijn gehouden uitsluitend veilige producten in de handel te brengen of op de markt aan te bieden.
```

### eu-gpsr-regulation-2023-988 p-e4a1490d529996f6e1e3af4d (context by lk-690a2d73-f3c5-4003-adca-f3fee1b5d693)

```text
Artikel 6
Aspecten voor de beoordeling van de productveiligheid
1. Bij de beoordeling of een product een veilig product is, wordt met name rekening gehouden met de volgende aspecten:
a)
de kenmerken van het product, met name het ontwerp, de technische kenmerken, de samenstelling, de verpakking, de instructies voor assemblage, en, in voorkomend geval, voor installatie, gebruik en onderhoud;
b)
het effect ervan op andere producten, indien het redelijkerwijs voorzienbaar is dat het product in combinatie met andere producten zal worden gebruikt, met inbegrip van de onderlinge verbondenheid van die producten;
c)
het effect dat andere producten kunnen hebben op het te beoordelen product, indien het redelijkerwijs voorzienbaar is dat het product in combinatie met andere producten zal worden gebruikt, waaronder het effect van niet-geïntegreerde items die bedoeld zijn om de manier waarop het te beoordelen product werkt, vast te stellen, te veranderen of aan te vullen, en waarmee rekening moet worden gehouden bij de beoordeling van de veiligheid van het te beoordelen product;
d)
de aanbiedingsvorm van het product, de etikettering, met inbegrip van de etikettering betreffende de leeftijdsgeschiktheid voor kinderen, eventuele waarschuwingen en instructies voor het veilige gebruik en de verwijdering ervan, alsmede elke andere aanwijzing of informatie over het product;
e)
de categorieën consumenten die het product gebruiken, met name door het risico voor kwetsbare consumenten zoals kinderen, ouderen en personen met een beperking, alsook de gevolgen van genderverschillen voor de gezondheid en veiligheid te beoordelen;
f)
het uiterlijke voorkomen van het product wanneer het de consument waarschijnlijk ertoe brengt het product op een andere wijze te gebruiken dan waarvoor het was ontworpen, en met name:
i)
wanneer een product, hoewel geen levensmiddel, op een levensmiddel gelijkt, en daarmee waarschijnlijk zal worden verward vanwege zijn vorm, reuk, kleur, voorkomen, verpakking, etikettering, volume, omvang of andere kenmerken, en daardoor door consumenten, met name kinderen, in de mond gestoken, opgezogen of ingeslikt zou kunnen worden;
ii)
wanneer een product, hoewel het niet is ontworpen noch bedoeld om door kinderen te worden gebruikt, waarschijnlijk door kinderen zal worden gebruikt of gelijkt op een voorwerp dat algemeen wordt erkend als aantrekkelijk voor kinderen of bestemd voor gebruik door kinderen vanwege zijn ontwerp, verpakking of kenmerken;
g)
```

### eu-gpsr-regulation-2023-988 p-da682d833262ce8f778e5cc3 (context by lk-81ce6e49-cac2-4460-b2d4-50148de168c9)

```text
Artikel 10
Verplichtingen van gemachtigden
1. Een fabrikant kan via een schriftelijk mandaat een gemachtigde aanstellen.
2. Een gemachtigde voert de taken uit die gespecificeerd zijn in het mandaat dat hij van de fabrikant heeft ontvangen. De gemachtigde legt op verzoek een kopie van dat mandaat over aan de markttoezichtautoriteiten. Het mandaat laat de gemachtigde toe om ten minste de volgende taken te verrichten:
a)
het verstrekken aan een markttoezichtautoriteit, op grond van een met redenen omkleed verzoek van deze autoriteit, van alle benodigde informatie en documentatie om de veiligheid van het product aan te tonen, in een officiële taal die deze autoriteit kan begrijpen;
b)
wanneer de gemachtigde van mening is of redenen heeft om aan te nemen dat een betrokken product een gevaarlijk product is, stelt hij de fabrikant daarvan in kennis;
c)
het op de hoogte brengen van de bevoegde nationale autoriteiten door middel van een kennisgeving in de Safety Business Gateway van alle genomen maatregelen om de risico’s van onder hun mandaat vallende producten weg te nemen, indien deze informatie nog niet door de fabrikant of in opdracht van de fabrikant is verstrekt;
d)
het samenwerken met de bevoegde nationale autoriteiten, op hun verzoek, voor alle maatregelen waarmee de risico’s van onder hun mandaat vallende producten doeltreffend worden weggenomen.
```

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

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

### eu-reach-regulation-1907-2006 p-e5eba2ac8f73340b35fe4a69 (cited by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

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

### eu-reach-regulation-1907-2006 p-3ab8c8c096a20fac97f8fd66 (cited by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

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

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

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

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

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

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (cited by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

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

### eu-reach-regulation-1907-2006 p-190658e8f7d7a0c97aad37f7 (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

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

### eu-reach-regulation-1907-2006 p-a07f77b8a62028b95d18ec41 (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-reach-regulation-1907-2006 p-a7ea385996f766e3e8ff88ef (cited by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-reach-regulation-1907-2006 p-21c708815638de2519f21b00 (cited by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-reach-regulation-1907-2006 p-b1dde55bfca38f7c8047a24c (cited by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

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

### eu-reach-regulation-1907-2006 p-7aa36d398496eabfc51cc42e (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

```text
HOOFDSTUK 2
Definities en algemene bepaling
```

### eu-clp-regulation-1272-2008 p-d0654686ded04695f919c3bc (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-clp-regulation-1272-2008 p-f6a7cada3320226532858cb3 (cited by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

```text
11) De woorden „preparaat” en „preparaten” in de zin van artikel 3, lid 2, van Verordening (EG) nr. 1907/2006 worden overal in de tekst vervangen door „mengsel”, respectievelijk „mengsels”.
```

### eu-clp-regulation-1272-2008 p-7d4bb60f106fa2493facdbb0 (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930; excerpt; retrieve the complete passage with source.passages)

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

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (cited by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-reach-regulation-1907-2006 p-c42a915efe82f521fe2db31b (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af, lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-reach-regulation-1907-2006 p-7009ca38141cea48bad5356b (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

```text
Artikel 14 van Richtlijn 1999/45/EG wordt geschrapt.
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (cited by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (context by lk-1379d6f1-b7a5-4889-89c4-7e758404d2af)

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

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (context by lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930)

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

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-7623fe7a56533f8a7cb2b6a9 (context by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
BIJLAGE II
COÖRDINATIE VAN DE SOCIALEZEKERHEIDSSTELSELS
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-27fb0f0f22a4e75856690430 (cited by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
Artikel 1
1.
De overeenkomstsluitende partijen komen overeen ten aanzien van de coördinatie van de socialezekerheidsstelsels onderling de rechtshandelingen van de Europese Unie toe te passen zoals vermeld in en gewijzigd bij deel A van deze bijlage, of daarmee gelijkwaardige regels.
2.
In de in deel A van deze bijlage genoemde rechtshandelingen omvat de uitdrukking „lidstaat/lidstaten” niet alleen de staten die vallen onder de desbetreffende rechtshandelingen van de Europese Unie, maar tevens Zwitserland.
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-fb2e926bbcac27732074b060 (context by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
Artikel 2
1.
Voor de toepassing van deze bijlage nemen de overeenkomstsluitende partijen goede nota van de rechtshandelingen van de Europese Unie vermeld in deel B van deze bijlage.
2.
Voor de toepassing van deze bijlage nemen de overeenkomstsluitende partijen nota van de rechtshandelingen van de Europese Unie vermeld in deel C van deze bijlage.
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-5599f935d9adc06f4ff10984 (context by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
Artikel 3
1.
Bijzondere bepalingen betreffende de overgangsregelingen voor de werkloosheidsverzekering voor onderdanen van bepaalde lidstaten van de Europese Unie die beschikken over een Zwitserse verblijfsvergunning van minder dan één jaar, betreffende de Zwitserse uitkeringen voor steunbehoevenden, alsook betreffende de ouderdoms-, nabestaanden- en invaliditeitsuitkeringen van het wettelijke beroepsgebonden verzekeringsstelsel worden in ►M11 Protocol I ◄ bij deze bijlage opgesomd.
2.
►M11 Protocol I ◄ maakt integrerend deel uit van deze bijlage.
▼M11
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-ca008d3c5e62274ae4e761a1 (cited by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
Artikel 4
1.
De regelingen die als gevolg van de terugtrekking van het Verenigd Koninkrijk uit de Europese Unie van toepassing zijn voor de bescherming van rechten die particulieren uit hoofde van deze Overeenkomst hebben verworven, zijn opgenomen in Protocol II bij deze bijlage.
2.
Protocol II maakt integrerend deel uit van deze bijlage.
▼M7
DEEL A: RECHTSHANDELINGEN N WAARNAAR WORDT VERWEZEN
1.
Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels (
14
),
▼M8
gewijzigd bij:
—
Verordening (EG) nr. 988/2009 van het Europees Parlement en de Raad van 16 september 2009 tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels, en tot vaststelling van de inhoud van de bijbehorende bijlagen ( 15 );
—
Verordening (EU) nr. 1244/2010 van de Commissie van 9 december 2010 tot wijziging van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 ( 16 );
—
Verordening (EU) nr. 465/2012 van het Europees Parlement en de Raad van 22 mei 2012 tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 ( 17 );
—
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-c8fd3b7d719b2f141c1d61da (cited by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
Verordening (EU) nr. 1224/2012 van de Commissie van 18 december 2012 tot wijziging van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 ( 18 );
▼M10
—
Verordening (EU) nr. 517/2013 van de Raad van 13 mei 2013 ( 19 ) tot aanpassing van bepaalde verordeningen, besluiten en beschikkingen op het gebied van vrij verkeer van goederen, vrij verkeer van personen, vennootschapsrecht, mededingingsbeleid, landbouw, voedselveiligheid, veterinair en fytosanitair beleid, vervoersbeleid, energie, belastingen, statistieken, trans-Europese netwerken, rechtswezen en grondrechten, justitie, vrijheid en veiligheid, milieu, douane-unie, externe betrekkingen, buitenlands en veiligheids- en defensiebeleid en instellingen, in verband met de toetreding van de Republiek Kroatië.
▼M7
Voor de toepassing van deze Overeenkomst wordt Verordening (EG) nr. 883/2004 als volgt aangepast:
a)
aan bijlage I, deel I, wordt het volgende toegevoegd:
„Zwitserland
Kantonnale wetgeving betreffende de voorschotten op de onderhoudsverplichtingen gebaseerd op de artikelen 131, lid 2, en 293, lid 2, van de federale burgerlijke wetgeving.”;
b)
aan bijlage I, deel II, wordt het volgende toegevoegd:
„Zwitserland
Geboortetoelagen en adoptietoelagen krachtens de relevante kantonnale wetgeving gebaseerd op artikel 3, lid 2, van de federale wet inzake familiale uitkeringen.”;
c)
het volgende wordt toegevoegd aan bijlage II:
„Duitsland-Zwitserland
a) Verdrag betreffende de sociale zekerheid van 25 februari 1964, zoals gewijzigd bij de Aanvullende Overeenkomsten nr. 1 van 9 september 1975 en nr. 2 van 2 maart 1989:
i)
punt 9b, lid 1, nrs. 1-4, van het finale protocol (toepasselijke wetgeving en recht op verstrekkingen bij ziekte voor inwoners van de Duitse exclave Büsingen);
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-43fbe0aaa68548594c74ea15 (context by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
ii)
punt 9e, lid 1b), eerste, tweede en vierde zin, van het finale protocol (recht op vrijwillige ziekteverzekering in Duitsland bij vestiging in Duitsland).
b) Overeenkomst inzake de werkloosheidsverzekering van 20 oktober 1982, als gewijzigd bij het aanvullende protocol van 22 december 1992:
i)
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-b3f58d2cc1968cfd1d2dd0f5 (context by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
2. Pensioenen bij precaire sociale situaties in het kader van de invaliditeitsverzekering (artikel 28, alinea 1a, van de federale wet inzake de invaliditeitsverzekering van 19 juni 1959, als gewijzigd op 7 oktober 1994).
3. Niet op premie- of bijdragebetaling berustende uitkeringen bij werkloosheid, waarin de kantonnale wetgeving voorziet.
4. Niet op premie- of bijdragebetaling berustende buitengewone invaliditeitspensioenen voor gehandicapten (artikel 39 van de federale wet op de invaliditeitsverzekering van 19 juni 1959) die vóór zij arbeidsongeschikt werden, niet onderworpen waren aan de Zwitserse arbeidswetgeving als werknemer of zelfstandige.”;
i)
het volgende wordt toegevoegd aan bijlage XI:
„Zwitserland
1. Artikel 2 van de federale wet op de ouderdoms- en nabestaandenverzekering alsmede artikel 1 van de federale wet op de invaliditeitsverzekering, die de vrijwillige verzekering in deze takken regelen voor Zwitserse onderdanen die in een staat woonachtig zijn waarop deze Overeenkomst niet van toepassing is, zijn tevens van toepassing op personen die buiten Zwitserland woonachtig zijn en onderdaan zijn van de andere staten waarop deze Overeenkomst van toepassing is, alsmede op vluchtelingen en staatlozen die op het grondgebied van deze staten wonen, wanneer deze personen ten laatste één jaar gerekend vanaf de dag waarop de Zwitserse ouderdoms-, nabestaanden- en invaliditeitsverzekering is stopgezet na ten minste vijf jaar ononderbroken verzekerd te zijn geweest, toetreden tot de vrijwillige verzekering.
2. Wanneer iemand, na ten minste vijf jaar ononderbroken verzekerd te zijn geweest, ophoudt verzekerd te zijn bij de Zwitserse ouderdoms-, nabestaanden- en invaliditeitsverzekering, dan heeft die persoon het recht om met instemming van de werkgever die verzekering voort te zetten wanneer hij voor rekening van een werkgever in Zwitserland in een staat werkt waarop deze Overeenkomst niet van toepassing is, op voorwaarde dat het verzoek daartoe ingediend wordt binnen een termijn van zes maanden, gerekend vanaf de dag waarop de verzekering werd stopgezet.
3. Verplichte verzekering bij de Zwitserse ziekteverzekering en vrijstellingsmogelijkheden
a)
De Zwitserse wettelijke bepalingen betreffende de verplichte ziekteverzekering zijn van toepassing op de volgende personen die niet in Zwitserland woonachtig zijn:
i)
personen die uit hoofde van titel II van de verordening aan de Zwitserse wettelijke bepalingen onderworpen zijn;
ii)
personen voor wie Zwitserland overeenkomstig de artikelen 24, 25 en 26 van de verordening de kosten draagt;
iii)
personen die in het genot zijn van een werkloosheidsuitkering van de Zwitserse verzekering;
iv)
de gezinsleden van de in i) en iii) genoemde personen of van een werknemer of zelfstandige die in Zwitserland woonachtig en bij de Zwitserse ziekteverzekering aangesloten is, tenzij deze gezinsleden in een van de volgende staten woonachtig zijn: Denemarken, Spanje, Hongarije, Portugal, Zweden of het Verenigd Koninkrijk;
v)
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-e85e6f867f61762194894d80 (cited by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
de gezinsleden van de in ii) genoemde personen of van een gepensioneerde die in Zwitserland woonachtig en bij de Zwitserse ziekteverzekering aangesloten is, tenzij deze gezinsleden in een van de volgende staten woonachtig zijn: Denemarken, Portugal, Zweden of het Verenigd Koninkrijk.
„Gezinsleden” zijn personen die als gezinsleden worden beschouwd door de wetgeving van de staat waar de woonplaats is gevestigd.
b)
De onder a) genoemde personen kunnen op verzoek van de verplichte verzekering worden vrijgesteld indien en zolang zij in een van de volgende staten wonen en aantonen dat zij daar tegen ziekte verzekerd zijn: Duitsland, Frankrijk, Italië, Oostenrijk, en, in de onder a), nrs. iv) en v), bedoelde gevallen, Finland, en, in de onder a), nr. ii), bedoelde gevallen, Portugal.
Dit verzoek
aa)
moet worden ingediend binnen drie maanden na ingang van de verzekeringsplicht in Zwitserland; wordt het verzoek in een gerechtvaardigd geval na deze termijn ingediend, dan gaat de vrijstelling in vanaf het begin van de verzekeringsplicht;
bb)
is van toepassing op alle gezinsleden die in dezelfde staat woonachtig zijn.
4. Wanneer een persoon op wie uit hoofde van titel II van de verordening de Zwitserse wettelijke bepalingen van toepassing zijn, uit hoofde van punt 3, letter b), bij de ziekteverzekering aangesloten is van een andere staat waarvoor deze Overeenkomst geldt, dan worden de kosten van de verstrekkingen bij niet-arbeidsongevallen gelijkelijk verdeeld tussen het orgaan van de Zwitserse verzekering voor arbeidsongevallen, niet-arbeidsgebonden ongevallen en beroepsziekten, en het bevoegd orgaan van de ziekteverzekering van de andere staat, als er aanspraak is op prestaties van beide organen. Wanneer er bij een arbeidsongeval, een ongeval op weg van of naar het werk, of bij een beroepsziekte, ook recht zou bestaan op prestaties van het orgaan van de ziekteverzekering van het woonland, dan worden deze kosten niettemin betaald door de Zwitserse verzekeraar tegen (arbeids)ongevallen en beroepsziekten.
5. Op de personen die in Zwitserland werken, maar er niet woonachtig zijn en die op grond van punt 3, onder b), aangesloten zijn bij de wettelijke ziekteverzekering van hun woonland, alsmede op hun gezinsleden, zijn de bepalingen van artikel 19 van de verordening van toepassing tijdens een verblijf in Zwitserland.
6. Voor de toepassing van de artikelen 18, 19, 20 en 27 van de verordening in Zwitserland draagt de bevoegde verzekeraar alle gefactureerde kosten.
7. De verzekeringstijdvakken voor daguitkeringen die zijn vervuld bij een verzekering in een andere staat waarop deze Overeenkomst van toepassing is, worden meegeteld om een eventuele reserve in de daguitkeringsverzekering in geval van moederschap of ziekte te verkleinen of op te heffen wanneer de persoon zich binnen drie maanden na stopzetting van de buitenlandse verzekering bij een Zwitserse verzekeraar verzekert.
8. Een werknemer of zelfstandige die niet langer valt onder de Zwitserse wetgeving inzake invaliditeitsverzekering omdat hij zijn winstgevende bezigheid in Zwitserland, die hem de noodzakelijke bestaansmiddelen bezorgde, heeft moeten opgeven als gevolg van een ongeval of ziekte, wordt beschouwd als verzekerd krachtens deze verzekering voor wat de toekenning van revalidatiemaatregelen betreft, alsook tijdens de duur van deze revalidatiemaatregelen, tot aan de betaling van een invaliditeitspensioen, voor zover hij buiten Zwitserland geen nieuwe baan heeft.”.
2.
Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad van 16 september 2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels (
20
)
▼M8
als gewijzigd bij
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-e21951a6f5758cda87856718 (cited by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
—
Verordening (EU) nr. 1244/2010 van de Commissie van 9 december 2010 tot wijziging van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 ( 21 );
—
Verordening (EU) nr. 465/2012 van het Europees Parlement en de Raad van 22 mei 2012 tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 ( 22 );
—
Verordening (EU) nr. 1224/2012 van de Commissie van 18 december 2012 tot wijziging van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 ( 23 ).
▼M7
.
Voor de toepassing van deze Overeenkomst wordt Verordening (EG) nr. 987/2009 als volgt aangepast:
het volgende wordt toegevoegd aan bijlage 1:
„Regeling tussen Zwitserland en Frankrijk van 26 oktober 2004 tot vaststelling van de bijzondere procedures voor de terugbetaling van verstrekkingen van de ziekteverzekering
►M8 —————20 december 2005————— ◄ ”.
3. Verordening (EEG) nr. 1408/71 van de Raad van 14 juni 1971 betreffende de toepassing van de socialezekerheidsregelingen op loontrekkenden en hun gezinnen, die zich binnen de Gemeenschap verplaatsen ( 24 ), laatstelijk gewijzigd bij Verordening (EG) nr. 592/2008 van het Europees Parlement en de Raad ( 25 ), zoals van toepassing tussen Zwitserland en de lidstaten voor de inwerkingtreding van dit besluit, en wanneer ernaar wordt verwezen in de Verordeningen (EG) nr. 883/2004 of (EG) nr. 987/2009 of indien het gevallen uit het verleden betreft.
4. Verordening (EEG) nr. 574/72 van de Raad van 21 maart 1972 tot vaststelling van de wijze van toepassing van Verordening (EEG) nr. 1408/71, betreffende de toepassing van de sociale zekerheidsregelingen op loontrekkenden en hun gezinnen, die zich binnen de Gemeenschap verplaatsen ( 26 ), laatstelijk gewijzigd bij Verordening (EG) nr. 120/2009 van de Commissie ( 27 ), zoals van toepassing tussen Zwitserland en de lidstaten voor de inwerkingtreding van dit besluit, en wanneer ernaar wordt verwezen in de Verordeningen (EG) nr. 883/2004 of (EG) nr. 987/2009 of indien het gevallen uit het verleden betreft.
5. Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen ( 28 ).
DEEL B: RECHTSHANDELINGEN WAARVAN DE OVEREENKOMSTSLUITENDE PARTIJEN GOEDE NOTA NEMEN
(1) Besluit nr. A1 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende de instelling van een dialoog- en bemiddelingsprocedure met betrekking tot de geldigheid van documenten, het bepalen van de toepasselijke wetgeving en het verlenen van prestaties uit hoofde van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad ( 29 ).
(2) Besluit nr. A2 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende de interpretatie van artikel 12 van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad inzake de wetgeving die van toepassing is op gedetacheerde werknemers en zelfstandigen die tijdelijk buiten de bevoegde lidstaat werken ( 30 ).
(3) Besluit nr. A3 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 17 december 2009 betreffende de samentelling van ononderbroken vervulde detacheringstijdvakken op grond van Verordening (EEG) nr. 1408/71 van de Raad en Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad ( 31 ).
(4) Besluit nr. E1 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende de praktische regelingen voor de overgangsperiode voor de elektronische uitwisseling van gegevens als bedoeld in artikel 4 van Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad ( 32 ).
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-f4fab7a97a892bc1cad974e9 (context by lk-315c22c2-4a64-4d23-b9e8-e05b77206714; excerpt; retrieve the complete passage with source.passages)

```text
(5) Besluit nr. F1 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende de interpretatie van artikel 68 van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad met betrekking tot prioriteitsregels bij samenloop van gezinsuitkeringen ( 33 ).
(6) Besluit nr. H1 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende het kader voor de overgang van de Verordeningen (EEG) nr. 1408/71 en (EEG) nr. 574/72 van de Raad naar de Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 van het Europees Parlement en de Raad en de toepassing van besluiten en aanbevelingen van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels ( 34 ).
(7) Besluit nr. H2 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende de werkmethodes en de samenstelling van de Technische Commissie voor gegevensverwerking van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels ( 35 ).
(8) Besluit nr. H3 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 15 oktober 2009 betreffende de in aanmerking te nemen datum voor het bepalen van de omrekeningskoersen als bedoeld in artikel 90 van Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad ( 36 ).
(9) Besluit nr. H4 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 22 december 2009 betreffende de samenstelling en de werkmethoden van de Rekencommissie van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels ( 37 ).
(10) Besluit nr. H5 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 18 maart 2010 betreffende de samenwerking bij de bestrijding van fraude en fouten in het kader van de Verordening (EG) nr. 883/2004 van de Raad en Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad betreffende de coördinatie van de socialezekerheidsstelsels ( 38 ).
(11) Besluit nr. P1 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende de interpretatie van artikel 50, lid 4, artikel 58, en artikel 87, lid 5, van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad voor de toekenning van invaliditeitsuitkeringen en ouderdoms- en nabestaandenpensioenen ( 39 ).
(12) Besluit nr. S1 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende de Europese ziekteverzekeringskaart ( 40 ).
(13) Besluit nr. S2 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende de technische specificaties voor de Europese ziekteverzekeringskaart ( 41 ).
(14) Besluit nr. S3 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 tot vaststelling van de verstrekkingen die onder artikel 19, lid 1, en artikel 27, lid 1, van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad en artikel 25, onder A) 3, van Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad vallen ( 42 ).
(15) Besluit nr. S4 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 2 oktober 2009 betreffende vergoedingsprocedures voor de toepassing van de artikelen 35 en 41 van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad ( 43 ).
(16) Besluit nr. S5 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 2 oktober 2009 betreffende de interpretatie van het begrip verstrekkingen zoals gedefinieerd in artikel 1, onder va), van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad, bij ziekte en moederschap, zoals bedoeld in de artikelen 17, 19, 20 en 22, artikel 24, lid 1, de artikelen 25 en 26, artikel 27, leden 1, 3, 4 en 5, de artikelen 28 en 34, en artikel 36, leden 1 en 2, van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad en de vaststelling van de ingevolge de artikelen 62, 63 en 64 van Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad te vergoeden bedragen ( 44 ).
(17) Besluit nr. S6 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 22 december 2009 betreffende de inschrijving in de lidstaat van de woonplaats krachtens artikel 24 van Verordening (EG) nr. 987/2009 en de opstelling van de inventarissen, als bedoeld in artikel 64, lid 4, van Verordening (EG) nr. 987/2009 ( 45 ).
(18) Besluit nr. S7 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 22 december 2009 betreffende de overgang van de Verordeningen (EEG) nr. 1408/71 en (EEG) nr. 574/72 naar de Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 en de toepassing van de vergoedingsprocedures ( 46 ).
(19) Besluit nr. U1 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende artikel 54, lid 3, van Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad met betrekking tot verhoging van werkloosheidsuitkeringen wegens gezinsleden ten laste ( 47 ).
(20) Besluit nr. U2 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende de werkingssfeer van artikel 65, lid 2, van Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad inzake het recht op werkloosheidsuitkeringen van volledig werklozen die geen grensarbeiders zijn en die tijdens het verrichten van hun laatste werkzaamheden, al dan niet in loondienst, op het grondgebied van een andere dan de bevoegde lidstaat woonden ( 48 ).
(21) Besluit nr. U3 van de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels van 12 juni 2009 betreffende de draagwijdte van het begrip gedeeltelijke werkloosheid
[... 867 more characters]
```

### eu-switzerland-joint-committee-decision-1-2012 p-4b98c370625e787d25c71aa3 (context by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
Bijlage II bij de Overeenkomst dient te worden gehandhaafd overeenkomstig de wijzigingen van de relevante wetgeving in de Europese Unie,
BESLUIT:
```

### eu-switzerland-joint-committee-decision-1-2012 p-fbb6536a4f4b186a20d8041b (cited by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
Artikel 1
Bijlage II bij de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen („de Overeenkomst”) wordt vervangen door de bijlage bij dit besluit.
```

### eu-switzerland-joint-committee-decision-1-2012 p-e42b832b0df15a94e9201f0a (context by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
Artikel 2
Dit besluit is opgesteld in de volgende talen: Bulgaars, Deens, Duits, Engels, Ests, Fins, Frans, Grieks, Hongaars, Italiaans, Lets, Litouws, Maltees, Nederlands, Pools, Portugees, Roemeens, Slowaaks, Sloveens, Spaans, Tsjechisch en Zweeds, zijnde alle teksten gelijkelijk authentiek.
```

### eu-switzerland-joint-committee-decision-1-2012 p-64104cc97bc878cb52759591 (cited by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
Artikel 3
Dit besluit treedt in werking op de dag volgende op die waarop het wordt vastgesteld.
Gedaan te Brussel, 31 maart 2012.
Voor het Gemengd Comité
De voorzitter
Mario GATTIKER
(1) PB L 114 van 30.4.2002, blz. 6.
(2) PB L 270 van 29.9.2006, blz. 67.
(3) PB L 166 van 30.4.2004, blz. 1.
(4) PB L 149 van 5.7.1971, blz. 2.
BIJLAGE
„BIJLAGE II
COÖRDINATIE VAN DE SOCIALEZEKERHEIDSSTELSELS
```

### eu-switzerland-joint-committee-decision-1-2012 p-8110e6d90dcb63aad1e1b954 (context by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
Artikel 1
1. De overeenkomstsluitende partijen komen overeen ten aanzien van de coördinatie van de socialezekerheidsstelsels onderling de rechtshandelingen van de Europese Unie toe te passen zoals vermeld in en gewijzigd bij deel A van deze bijlage, of daarmee gelijkwaardige regels.
2. In de in deel A van deze bijlage genoemde rechtshandelingen omvat de uitdrukking „lidstaat/lidstaten” niet alleen de staten die vallen onder de desbetreffende rechtshandelingen van de Europese Unie, maar tevens Zwitserland.
```

### eu-switzerland-joint-committee-decision-1-2012 p-c8d2553f3409290814dacca3 (cited by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
13.4.2012
NL
Publicatieblad van de Europese Unie
L 103/51
BESLUIT Nr. 1/2012 VAN HET GEMENGD COMITÉ INGESTELD KRACHTENS DE OVEREENKOMST TUSSEN DE EUROPESE GEMEENSCHAP EN HAAR LIDSTATEN, ENERZIJDS, EN DE ZWITSERSE BONDSSTAAT, ANDERZIJDS, OVER HET VRIJE VERKEER VAN PERSONEN
van 31 maart 2012
tot vervanging van bijlage II bij die Overeenkomst betreffende de coördinatie van de socialezekerheidsstelsels
(2012/195/EU)
HET GEMENGD COMITÉ,
Gezien de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen (1) („de Overeenkomst”), en met name artikel 18,
Overwegende hetgeen volgt:
(1)
De Overeenkomst werd ondertekend op 21 juni 1999 en is op 1 juni 2002 in werking getreden.
(2)
Bijlage II bij de Overeenkomst betreffende de coördinatie van de socialezekerheidsstelsels werd laatstelijk gewijzigd bij Besluit nr. 1/2006 van het Gemengd Comité EU-Zwitserland (2) en dient thans te worden bijgewerkt om rekening te houden met de nieuwe wetgeving van de Europese Unie die sindsdien in werking is getreden, met name Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels (3) en de uitvoeringsbepalingen daarvan.
(3)
Verordening (EEG) nr. 1408/71 van de Raad van 14 juni 1971 betreffende de toepassing van de socialezekerheidsregelingen op werknemers en zelfstandigen, alsmede op hun gezinsleden, die zich binnen de Gemeenschap verplaatsen, werd vervangen door Verordening (EG) nr. 883/2004 (4).
(4)
Ter wille van de duidelijkheid en een rationele ordening van de tekst dient tot codificatie van bijlage II bij de Overeenkomst en van het daarbij aangehechte protocol in een juridisch bindende versie te worden overgegaan.
(5)
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-2516e52b4b77fcb73a49eb67 (cited by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
02002A0430(01) — NL — 01.01.2021 — 004.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
OVEREENKOMST
tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen
(PB L 114 van 30.4.2002, blz. 6)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
M1
BESLUIT Nr. 2/2003 VAN HET GEMENGD COMITÉ EU-ZWITSERLAND van 15 juli 2003
L 187
55
26.7.2003
M2
BESLUITNr. 1/2004 VAN HET GEMENGD COMITÉ EU-ZWITSERLAND van 30 april 2004
L 352
129
```

### eu-switzerland-free-movement-agreement-consolidated-2021-01-01 p-8c97c886066d2265fd630abc (context by lk-315c22c2-4a64-4d23-b9e8-e05b77206714)

```text
27.11.2004
►M3
PROTOCOL bij de overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen, met het oog op de deelname, als overeenkomstsluitende partijen, van de Tsjechische Republiek, de Republiek Estland, de Republiek Cyprus, de Republiek Letland, de Republiek Litouwen, de Republiek Hongarije, de Republiek Malta, de Republiek Polen, de Republiek Slovenië en de Slowaakse Republiek, op grond van hun toetreding tot de Europese Unie
L 89
30
28.3.2006
M4
BESLUITNr. 1/2006 VAN HET GEMENGD COMITÉ EU-ZWITSERLAND van 6 juli 2006
L 270
67
29.9.2006
►M5
PROTOCOL bij de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen, met het oog op de deelname, als overeenkomstsluitende partijen, van de Republiek Bulgarije en Roemenië, op grond van hun toetreding tot de Europese Unie
L 124
53
20.5.2009
►M6
BESLUIT Nr. 2/2011 VAN HET GEMENGD COMITÉ EU-ZWITSERLAND INGESTELD BIJ ARTIKEL 14 VAN DE OVEREENKOMST TUSSEN DE EUROPESE GEMEENSCHAP EN HAAR LIDSTATEN, ENERZIJDS, EN DE ZWITSERSE BONDSSTAAT, ANDERZIJDS, OVER HET VRIJE VERKEER VAN PERSONEN van 30 september 2011
L 277
20
```

### fedris-accident-form-standard p-1aab744dd6cd721fc27fc925 (cited by lk-0ac401d0-cad6-48d7-9e97-6e86fc4b7769)

```text
AANGIFTE VAN ARBEIDSONGEVAL vanaf 1/7/2022
Verzekeringsonderneming
Nummer verzekeringspolis:  Ongevallensteekkaart: jaar  nr. ………..
Bijkomende onderverdeling van het polisnummer:  Nummer ongeval bij de verzekeraar: …………
Tariefcode van de getroffene (zie verzekeringspolis):  ASR-nummer: xxxxxxxxxxxxxxxxxxxxx
Stuur dit formulier, binnen de 8 dagen na het ongeval naar de verzekeraar, samen met het medisch attest ONGEVAL
van eerste verzorging (art. 62 van de arbeidsongevallenwet van 10 april 1971 en het KB van 12 maart 2003 tot 21 Dag van het ongeval: ……………..……….…. datum: --20.... uur:  min.: 
vaststelling van de wijze en van de termijn van aangifte van een arbeidsongeval). 22 Datum van kennisgeving aan de werkgever: -- uur:  min.: 
Hoe en wanneer u Toezicht Welzijn op het Werk (FOD WASO) op de hoogte brengt van een ernstig 23 Aard van het ongeval:  arbeidsongeval  ongeval op de weg naar of van het werk
ongeval, vindt u in het artikel I.6-3 van de Codex over het welzijn op het werk. 24 Werktijdregeling van de getroffene op de dag van het ongeval:
van  u.  tot  u.  en van  u.  tot  u. .
WERKGEVER 25 Plaats van het ongeval:
1 Ondernemingsnummer:     RSZ:  -  -   in de onderneming op het adres vermeld in veld 3
en bij meerdere vestigingen, vestigingseenheidsnummer :      op de telewerkplaats
2 Naam en voornaam of handelsnaam: …………………………………………………………………….………  op de openbare weg. In bevestigend geval, betrof het een verkeersongeval ?:  ja  neen
3 Straat, nummer, bus: …………………………………………………..………………………….………………..  op een andere plaats:
Postcode:  Gemeente: ………………………………………………….…………………………. Indien u één van de drie laatste keuzes hebt aangekruist, vermeldt het adres (in geval van een tijdelijke of mobiele werkplaats kan u het beperken tot de postcode en het werfnummer)
4 Activiteit van de onderneming: ……………………………………………………………………………………. Straat, nummer: ……………….…………………………………………..…….………………..……..
5 Telefoonnummer van de contactpersoon:  Postcode:  Gemeente: …………………………………….………….… land: …..…….
6 Bankrekeningnummer : IBAN          Werfnummer:    
```

### fedris-accident-form-standard p-27d107be8281dbb3f80130e6 (context by lk-0ac401d0-cad6-48d7-9e97-6e86fc4b7769)

```text
Fin. instelling: BIC    26 Waar (omgeving of soort plaats) bevond de getroffene zich toen het ongeval zich voordeed (bijvoorbeeld:
onderhoudsruimte; bouwplaats van een tunnel; locatie voor veeteelt; kantoor; school; warenhuis; ziekenhuis; parkeerplaats; sporthal;
GETROFFENE op het dak van een hotel; particuliere woning; riool; tuin; autoweg; aan boord van een aangemeerd schip; onder water; enz.) ?
7 INSZ (identificatienummer sociale zekerheid) : -- …………………………………….………………………………………………………………………………….
8 Naam : ……………………....……………..……. Voornaam: …………….…………………….……………… …………………………………….………………………………………………………………………………….
9 Geboorteplaats: ………………………………… Geboortedatum: -- 27 Bepaal de algemene activiteit (soort werk) of de taak (in de ruime zin) die de getroffene aan het verrichten
10 Geslacht:  man  vrouw Nationaliteit: ……………………………. was toen het ongeval zich voordeed (bijvoorbeeld: verwerking van producten, opslag, grondverzet, nieuwbouw of sloop van
11 Hoofdverblijfplaats – een bouwwerk, werk in de landbouw of bosbouw, werk met levende dieren, verzorging, bijstand aan een persoon of aan personen,
Straat, nummer, bus: …………………….…………………………………….…………………….………….. opleiding, kantoorwerk, inkoop, verkoop, kunst, of de nevenactiviteiten van deze verschillende werkzaamheden, zoals installatie,
Postcode:  Gemeente: …………………………………….…………… Land: …………….. losmaken, onderhoud, reparatie, schoonmaken, enz.).
Correspondentieadres (te vermelden indien verschillend van hoofdverblijfplaats) – …………………………………….………………………………………………………………………………….
Straat, nummer, bus: …………………….…………………………………………………………..………….. …………………………………….………………………………………………………………………………….
Postcode:  Gemeente: ……………………….………………………… Land: …………….. …………………………………….………………………………………………………………………………….
Telefoonnummer: ……………………………………………… 28 Bepaal de specifieke activiteit die de getroffene aan het verrichten was toen het ongeval zich voordeed
(bijvoorbeeld: vullen van de machine, werken met handgereedschap, besturen van een transportmiddel, grijpen, optillen, een
12 Taal van de correspondentie met de getroffene:  Nederlands  Frans  Duits
voorwerp rollen, een last dragen, een doos sluiten, een ladder opgaan, lopen, gaan zitten, enz.) EN de daarbij betrokken
13 Verwantschap met de werkgever:  geen verwantschap  eerste graad (ouders en kinderen)
voorwerpen (bijvoorbeeld: gereedschap, machine, uitrusting, materialen, voorwerpen, instrumenten, stoffen, enz.).
 andere (vb. oom, grootouders)
```

### fedris-accident-form-a4 p-44cdd56b368d19b98ba00953 (cited by lk-0ac401d0-cad6-48d7-9e97-6e86fc4b7769)

```text
AANGIFTE VAN ARBEIDSONGEVAL
Verzekeringsonderneming
Nummer verzekeringspolis:            
Bijkomende onderverdeling van het polisnummer:    
Tariefcode van de getroffene (zie verzekeringspolis):     
Ongevallensteekkaart: jaar     nr. ………..
Nummer ongeval bij de verzekeraar: …………
ASR-nummer: xxxxxxxxxxxxxxxxxxxxx
Stuur dit formulier, binnen de 8 dagen na het ongeval naar de verzekeraar, samen met het medisch attest van eerste
verzorging (art. 62 van de arbeidsongevallenwet van 10 april 1971 en het KB van 12 maart 2003 tot vaststelling van de
wijze en van de termijn van aangifte van een arbeidsongeval).
Hoe en wanneer u Toezicht Welzijn op het Werk (FOD WASO) op de hoogte brengt van een ernstig ongeval, vindt u in
het artikel I.6-3 van de Codex over het welzijn op het werk.
WERKGEVER
1 Ondernemingsnummer:           RSZ:    -        -
 
en bij meerdere vestigingen, vestigingseenheidsnummer :          
2 Naam en voornaam of handelsnaam: …………………………………………………………………….………
3 Straat, nummer, bus: …………………………………………………..………………………….………………..
Postcode:     Gemeente: ………………………………………………….………………………….
```

### fedris-accident-form-a4 p-c5716650b89f3fdddafa7ca4 (context by lk-0ac401d0-cad6-48d7-9e97-6e86fc4b7769)

```text
4 Activiteit van de onderneming: …………………………………………………………………………………….
5 Telefoonnummer van de contactpersoon:          
6 Bankrekeningnummer : IBAN                            
      Fin. instelling: BIC           
GETROFFENE
7 INSZ (identificatienummer sociale zekerheid) :       -   - 
8 Naam : ……………………....……………..……. Voornaam: …………….…………………….………………
9 Geboorteplaats: ………………………………… Geboortedatum:   -  -   
10 Geslacht:  man  vrouw Nationaliteit: …………………………….
11 Hoofdverblijfplaats –
Straat, nummer, bus: …………………….…………………………………….…………………….…………..
Postcode:     Gemeente: …………………………………….…………… Land: ……………..
Correspondentieadres (te vermelden indien verschillend van hoofdverblijfplaats) –
Straat, nummer, bus: …………………….…………………………………………………………..…………..
Postcode:     Gemeente: ……………………….………………………… Land: ……………..
Telefoonnummer: ………………………………………………
12 Taal van de correspondentie met de getroffene:  Nederlands  Frans  Duits
13 Verwantschap met de werkgever:  geen verwantschap  eerste graad (ouders en kinderen)
 andere (vb. oom, grootouders)
14 Bankrekeningnummer : IBAN                            
```

### flemish-central-heating-annex-iii-forms-gazette-2019-09-26 p-580a01628236dcd6d98cab42 (context by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
propaan 0,63 0,008
stookolie 0,68 0,007
”.
```

### flemish-central-heating-annex-iii-forms-gazette-2019-09-26 p-4e40ab377b094355e4707b9d (cited by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
Art. 221. In bijlage III bij hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van
18 maart 2016, worden de volgende wijzigingen aangebracht:
1° in punt I wordt de tabel vervangen door wat volgt:
MONITEUR BELGE — 26.09.2019 — BELGISCH STAATSBLAD 88847
01
2345464567899379    
!"#$$!%$&
'(" #)*(

!
(
+(!
,!
-%$#
+(
!. 9!/0
(/ %1
1223411 156671223181129:;87122341
<;722;18111=3387411 1>?@AB@CD?E@FGCHFIJ1 41KL1MMMMMMMMMMMMM1N1OL1MMMMMMMMMMMMMMMMM1
P6<;1=33871811Q83881;8411 >?JFGRR7<;88158Q871
```

### flemish-central-heating-annex-iii-forms-gazette-2019-09-26 p-72740ff5281789f63cbe6e3f (context by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
;8S411 11
8T32US41 1V#$ "!(
(
(
&MMMMMTMMMMMTMMMMMMMM
61W87183U1Q<1=338741 18"X!(+%+ "&5211MMMMMMMMM1;6;1MMMMMMMMMM
Y
#
$ )#+"!%%$*$!%$!
(
+(!
!"%/0(
!
+#
#+"!%*
#
$.
1
1
56671223181129:;87122341
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-5b1ebba03d7c0f35c00e493f (context by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
3 Vloeibare brandstof : conversie van het CO-gehalte in de rookgassen De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 4) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent. Om het gemeten CO-gehalte in de rookgassen te kunnen vergelijken met de emissiegrenswaarde moet het eerst van het gemeten zuurstofpercentage in de rookgassen teruggebracht worden naar het referentiezuurstofpercentage van 0 %, en dan geconverteerd worden naar de eenheid mg/kWh.
3.1 Omrekening van het gemeten gehalte bij de gemeten zuurstofovermaat naar het gehalte bij de referentiezuurstofovermaat
W (g %O2) = [(21-g) / (21 - Y)] * M
met | W = gewenste emissiewaarde bij gewenste zuurstofovermaat g M = gemeten emissiewaarde bij de gemeten zuurstofovermaat y Y = gemeten zuurstofovermaat g = gewenste zuurstofovermaat
3.2 Conversie naar een andere eenheid bij de referentiezuurstofovermaat van 0 %
| O2 = 0 % | CO
| | 1 ppm = 1 mg/m3 | 1,101 mg/kWh 0,889 mg/kWh
4 Berekening van het verbrandingsrendement Het verbrandingsrendement (η Hi) wordt berekend met de volgende formule: η Hi = 100 - [(tg -ta) * (A2/(21 - %O2) + B)]
met | %O2 = zuurstofpercentage gemeten in de verbrandingsgassen (volumeprocent) tg = temperatuur van de verbrandingsgassen ta = temperatuur van de verbrandingslucht (omgevingstemperatuur) A2 en B = parameters afhankelijk van de brandstof:
brandstof | A2 | B
aardgas | 0,65 | 0,009
propaan | 0,63 | 0,008
stookolie | 0,68 | 0,007
5 Gasvormige brandstof : conversie van het gemeten CO-gehalte in de rookgassen De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 5) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent. Om het gemeten CO-gehalte in de rookgassen te kunnen vergelijken met de emissiegrenswaarde moet het eerst van het gemeten zuurstofpercentage in de rookgassen teruggebracht worden naar het referentiezuurstofpercentage van 0 %, en dan geconverteerd worden naar de eenheid mg/kWh.
5.1 Omrekening van het gemeten gehalte bij de gemeten zuurstofovermaat naar het gehalte bij de referentiezuurstofovermaat
W (g% O2) = [ (21 - g) / (21 - y) *M
met | W = gewenste emissiewaarde bij gewenste zuurstofovermaat g M = gemeten emissiewaarde bij de gemeten zuurstofovermaat y y = gemeten zuurstofovermaat g = gewenste zuurstofovermaat
5.2 Conversie naar een andere eenheid bij de referentiezuurstofovermaat van 0 %
O2 = 0% | CO | Aardgas (G20) | Aardgas (G25) | LPG (G30)
1 ppm = 1 mg/m3 | 1,074 mg/kWh 0,859 mg/kWh | 1,095 mg/kWh 0,875 mg/kWh | 1,091 mg/kWh 0,872 mg/kWh
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-7f5340122ad94406b7018ebc (cited by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c, lk-8241c809-f724-46f0-8a9a-80570440fb41)

```text
Art. (vanaf 2019-10-01)
Modellen van attesten en rapporten
I. Model van het reiningingsattest
Reinigingsattest
II. Model van het verbrandingsattest
Verbrandingsattest
III. Model van het keuringsrapport
Keuringsrapport
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ef8d1be09c7566dd253abf29 (cited by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c, lk-8241c809-f724-46f0-8a9a-80570440fb41, lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
ART. 31. (vanaf 2023-08-28)
In afwijking van artikel 15, §7, in fine, gebeurt de melding voor het eerst vanaf 1 september 2023.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-4db5ba1e0c0dba5fe9fc1e62 (context by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
§4. ....
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-24437e1e456317a01ab919d1 (cited by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
§5. Een behoorlijk ingevuld reinigingsattest, verbrandingsattest of keuringsrapport bevat minstens de gegevens, gevraagd in het toepasselijke model uit bijlage III in duidelijk leesbare alfanumerieke tekens. Een rapport of attest is enkel geldig indien het behoorlijk werd ingevuld.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-0f5ca7d2af33a96900233515 (cited by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c, lk-8241c809-f724-46f0-8a9a-80570440fb41)

```text
§6. De persoon die het keuringsrapport, reinigings- of verbrandingsattest opstelt en overhandigt aan de eigenaar of gebruiker van een centraal stooktoestel op gasvormige of vloeibare brandstof, moet op het moment van de uitreikingen daarvan over een erkenning als vermeld in hoofdstuk IV beschikken.
Een schoorsteenveger mag alleen een reinigingsattest opstellen voor het gedeelte reinigen en controleren van het rookgasafvoerkanaal.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-4349d07046d77e070535bf8a (cited by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c, lk-8241c809-f724-46f0-8a9a-80570440fb41)

```text
§7. De persoon die de keuring of de volledige onderhoudsbeurt heeft uitgevoerd of zijn aangestelde doet melding van de kenmerken van het centraal stooktoestel zoals het type toestel, de locatie, het vermogen, de brandstof, de brandertechnologie, het bouwjaar en de kenmerken van de keuring of de volledige onderhoudsbeurt, zoals het type activiteit, de datum van uitvoering van de activiteit en de eindbeoordeling, en dit via de webapplicatie van het VEKA in de databank, vermeld in artikel 12.5.1 van het Energiedecreet van 8 mei 2009. De voormelde melding gebeurt volgens het formaat dat het VEKA vastlegt. De voormelde melding gebeurt binnen dertig dagen na de uitvoering van de keuring of de volledige onderhoudsbeurt.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-fd2cbba26142f6e3d57ac11d (context by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-d425f682fe97968b7d4c097c (cited by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
Art. 221. In bijlage III bij hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, worden de volgende wijzigingen aangebracht:
1° in punt I wordt de tabel vervangen door wat volgt:
(Beeld niet opgenomen om technische redenen, zie B.St. van 26-09-2019, p. 88847)
"
HOOFDSTUK 4. - Wijzigingen van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-d113afdcd2effdedd77c017b (context by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
Art. 222. Aan artikel 35/7 van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, ingevoegd bij het besluit van de Vlaamse Regering van 7 juni 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 10 februari 2017, wordt een vijfde lid toegevoegd, dat luidt als volgt:
"Met behoud van toepassing van artikel 61 zien de betrokken gewestelijke toezichthouders erop toe dat de exploitant binnen een redelijke termijn alle noodzakelijke maatregelen neemt die in het controlerapport vermeld zijn.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-ce37a4693381fc86d91078ea (context by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
Art. 220. Dit artikel wijzigt bijlage II bij het Stooktoestellenbesluit.
Punt 1° : betreft een rechtzetting van een administratieve vergissing in de formule opgenomen onder punt 3.1
Punt 2° : Dit artikel vervangt punt 4 van bijlage II bij het Stooktoestellenbesluit.
Dit artikel geeft de berekeningsformule voor het verbrandingsrendement weer die door de huidige meettoestellen gebruikt wordt voor stooktoestellen gevoed met zowel vloeibare als gasvormige brandstof. Op de markt zijn er meer meettoestellen beschikbaar die O2 meten in vergelijking met deze die CO2 meten.
De formule voor de berekening van het verbrandingsrendement op basis van het CO2-gehalte, voor toestellen gevoed met vloeibare brandstof, werd niet behouden.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-e00737f0ee41d8d0d82c3071 (cited by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
Art. 221. Dit artikel wijzigt bijlage III bij het Stooktoestellenbesluit.
De formulieren werden aangepast aan de formulering die gebruikt wordt in de regelgeving.
Voor het keuringsrapport wordt nu ook een modelformulier opgesteld.
HOOFDSTUK 4. - Wijzigingen in het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid (Milieuhandhavingsbesluit)
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-37207c3a7881024fc8f5b439 (context by lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c)

```text
Art. 222. Dit artikel wijzigt artikel 35/7 van het Milieuhandhavingsbesluit. Met dit wijzigingsartikel wordt artikel 23 (6) van de Richtlijn Industriële Emissies volledig omgezet, wat nog niet was gebeurd via de VLAREM-trein 2012 (Besluit van de Vlaamse Regering van 7 juni 2013 tot wijziging van diverse besluiten inzake leefmilieu houdende omzetting van Europese richtlijnen en andere diverse wijzigingen).
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e0a0c67c4c5a4da5de35f8ea (cited by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb, lk-8241c809-f724-46f0-8a9a-80570440fb41, lk-92a78865-d6e4-4aaf-b176-4bbb519c9174, lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
29° erkend opleidingscentrum gasvormige brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof;
30° ...;
31° ...;
32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;
33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;
34° keuringsrapport: het rapport dat opgemaakt wordt na de keuring voor de eerste ingebruikname van het centrale stooktoestel;
35° ...;
36° ...;
37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;
38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;
39° energieaudit : audit uitgevoerd conform het besluit van de Vlaamse Regering van 11 januari 2008 houdende de invoering van het energieprestatiecertificaat residentiële gebouwen bij verkoop en verhuur en de uitvoering van de energieaudit;
40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald.
42° niet-premix-brander: een brander waarbij maar een deel van de verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator. De ketel beantwoordt aan de norm EN 676 voor gasvormige brandstoffen en aan de norm EN 267 voor vloeibare brandstoffen;
45° toestel type B1: toestel type B uitgerust met een valwindafleider/trekonderbreker, dat zijn verbrandingslucht haalt uit het lokaal waar het geplaatst is en dat aangesloten dient te worden op een leiding voor de afvoer voor verbrandingsgassen met natuurlijke trek.
.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e3dc7606d4a56c4e966936e9 (cited by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb, lk-92a78865-d6e4-4aaf-b176-4bbb519c9174, lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
ART. 9. (vanaf 2024-07-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-40be6e32ad6337c525edbb48 (context by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
ART. 11. (vanaf 2024-07-01)
Ter beschikking houden van attesten en rapporten
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-6e7c86649098153e1c1f8e06 (context by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
§ 5. De eigenaar van het toestel bezorgt een duplicaat van de attesten en rapporten, bedoeld in § 1 en § 2 aan een gebruiker.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ad58c1b1539a112debaa0b2f (cited by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb, lk-8241c809-f724-46f0-8a9a-80570440fb41)

```text
ART. 14. (vanaf 2024-07-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-cd6a71735b1c71e642d60cd3 (cited by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb, lk-8241c809-f724-46f0-8a9a-80570440fb41)

```text
ART. 15. (vanaf 2024-07-01)
Afgeven en ter beschikking houden van attesten en rapporten
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-a939981ffdebae50174e0fa2 (cited by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
6. (01/10/2019 - ...)
HOOFDSTUK III Verplichtingen van de gebruiker en de eigenaar van een centraal stooktoestel
7.
7. (04/10/2014 - ...)
8.
8. (05/09/2016 - ...)
9.
9. (01/07/2024 - ...)
10.
10. (04/10/2014 - ...)
11.
11. (01/07/2024 - ...)
HOOFDSTUK IV Verplichtingen van de persoon belast met de keuring vóór eerste ingebruikname, met de onderhoudsbeurt van een centraal stooktoestel
12.
12. (01/10/2019 - ...)
13.
13. (01/10/2019 - ...)
14.
14. (01/07/2024 - ...)
15.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-cdeea76992234cf025f4f318 (cited by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
15. (01/07/2024 - ...)
HOOFDSTUK V Erkenning van een technicus vloeibare brandstof, een technicus gasvormige brandstof of een technicus verwarmingsaudit
16.
16. (01/01/2011 - ...)
17.
17. (01/01/2011 - ...)
18.
18. (01/01/2011 - ...)
19.
19. (01/01/2011 - ...)
20.
20. (01/01/2011 - ...)
HOOFDSTUK VI Erkenning van een opleidingscentrum vloeibare brandstof, een opleidingscentrum gasvormige brandstof en een opleidingscentrum verwarmingsaudit
21.
21. (01/01/2011 - ...)
22.
22. (01/01/2011 - ...)
23.
23. (01/01/2011 - ...)
24.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-24a3835b1ef6c304c843741c (context by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
24. (01/01/2011 - ...)
25.
25. (01/01/2011 - ...)
26.
26. (01/01/2011 - ...)
27.
27. (01/01/2011 - ...)
28.
28. (01/01/2011 - ...)
29.
29. (01/01/2011 - ...)
30.
30. (01/01/2011 - ...)
HOOFDSTUK VII Overgangsbepalingen en slotbepalingen
31.
31. (28/08/2023 - ...)
32.
32. (04/10/2014 - ...)
33.
33. (04/10/2014 - ...)
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-67cafe0ca06abf01d37d0bd7 (context by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
ART. 46. (vanaf 2007-06-01)
Uitvoering
De Vlaamse minister, bevoegd voor het leefmilieu, en de Vlaamse minister, bevoegd voor het energiebeleid, zijn, elk voor wat hun bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-bd6d82b5b2abaa6ede61457e (cited by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
ART. 16. (vanaf 2011-01-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-463db650dad03c9d68dd0a6b (context by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
ART. 17. (vanaf 2011-01-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-7a6ce9e8de9e024a216827c0 (context by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
ART. 29. (vanaf 2011-01-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-1586f2dd7645ba5ac21b7a18 (cited by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
ART. 30. (vanaf 2011-01-01)
...
(vanaf 2011-01-01)
...
(vanaf 2011-01-01)
...
(vanaf 2011-01-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-149a7c95df6858720309442b (context by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
ART. 34. (vanaf 2013-05-03)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-d9bec3a37834d84cdc3003e3 (context by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb, lk-8241c809-f724-46f0-8a9a-80570440fb41)

```text
ART. 2. (vanaf 2026-12-11)
Voor de toepassing van dit besluit wordt verstaan onder :
1° de minister : de Vlaamse minister, bevoegd voor het leefmilieu;
2° ...;
3° titel I van het Vlarem : het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
4° titel II van het Vlarem : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° de toezichthouder : de toezichthouder, vermeld in artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving;
6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;
7° stooktoestel aangesloten als type B (open stooktoestel): een stooktoestel aangesloten op een rookgasafvoerkanaal, waarbij de verbrandingslucht ontnomen wordt uit het stooklokaal;
8° stooktoestel aangesloten als type C (gesloten stooktoestel): een stooktoestel, waarvan de verbrandingskamer gesloten is ten opzichte van het stooklokaal. De leidingen voor de aanvoer van de verbrandingslucht en de afvoer van de rookgassen en het eindstuk vormen een geheel met het toestel;
9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;
10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :
a) het stooktoestel werd voor het eerst in gebruik genomen;
b) de ketel of brander van het stooktoestel werd vervangen;
c) het stooktoestel werd verbouwd;
d) het stooktoestel werd verplaatst.
11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;
12° gasvormige brandstof : elke brandstof die bij een temperatuur van 15 °C onder een druk van 1 bar (0,1 MPa) in een gasvormige toestand verkeert;
13° gastoestel : een centraal stooktoestel, gevoed met gasvormige brandstof;
14° categorie : categorie waartoe een gastoestel behoort naargelang de gebruikte gasvormige brandstof en de technologische kenmerken, overeenkomstig de Europese norm EN 437 en addendum 1 - 1993;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-b0690b4b4186fac732ddacc4 (cited by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
15° ...
16° ...
17° ...
18° rookgasafvoerkanaal : constructie, bedoeld voor het afvoeren van de rookgassen;
19° stooklokaal : het lokaal waarin het stooktoestel zich bevindt;
20° bouwjaar : Het bouwjaar van het toestel, bepaald uit de informatie vermeld op de kenplaat van de ketel of brander. Indien geen kenplaat aanwezig is of indien de kenplaat onleesbaar is, dan wordt het bouwjaar van het toestel afgeleid uit de factuur van plaatsing, uit het keuringsrapport of uit de technische documentatie van de ketel. Indien het bouwjaar van de ketel verschilt van het bouwjaar van de brander, wordt het bouwjaar van het stooktoestel gelijkgesteld aan het bouwjaar van de ketel;
21° rookgassen (of verbrandingsproducten) : de gasvormige uitstoot van een stooktoestel als resultaat van de verbranding, met daarin vaste, vloeibare en gasvormige emissies;
22° controleproeven omtrent de goede werking : de controleproeven, beschreven in bijlage I bij dit besluit;
23° rookindex : maat voor de zwarting van de rookgassen van een stooktoestel, gevoed met vloeibare brandstof; het getal dat met de rookindexpomp wordt gemeten tijdens de controleproeven omtrent de goede staat van werking;
24° verbrandingsrendement : het verbrandingsrendement, berekend volgens de formule van Siegert;
25° code van goede praktijk : een geheel van geschreven en publiek toegankelijke regels over de bouw, de plaatsing, de aansluiting, het gebruik en het onderhoud van stooktoestellen, met inbegrip van de
toepasselijke productnormen en de algemeen aanvaarde regels van goed vakmanschap bij de beroepscategorieën in kwestie. Als code van goede praktijk gelden in elk geval :
a) de toepasselijke bepalingen in Belgische wetten en koninklijke besluiten, en in Vlaamse decreten en besluiten;
b) de bij het Belgisch Instituut voor Normalisatie geregistreerde toepasselijke normen;
c) de toepasselijke Europese normen;
d) de regels, uitgegeven door de beroepsfederaties van de fabrikanten en distributeurs van stooktoestellen.
Bij tegenstrijdigheden is de opgegeven volgorde bepalend;
26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;
27° erkend opleidingscentrum vloeibare brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof;
28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-69aadf019756ac9b460fd406 (cited by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
29° erkend opleidingscentrum gasvormige brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof;
30° ...;
31° ...;
32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;
33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;
34° keuringsrapport: het rapport dat opgemaakt wordt na de keuring voor de eerste ingebruikname van het centrale stooktoestel;
35° ...;
36° ...;
37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;
38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;
39° energieaudit : audit uitgevoerd conform het besluit van de Vlaamse Regering van 11 januari 2008 houdende de invoering van het energieprestatiecertificaat residentiële gebouwen bij verkoop en verhuur en de uitvoering van de energieaudit;
40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald.
42° niet-premix-brander: een brander waarbij maar een deel van de verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator. De ketel beantwoordt aan de norm EN 676 voor gasvormige brandstoffen en aan de norm EN 267 voor vloeibare brandstoffen;
45° toestel type B1: toestel type B uitgerust met een valwindafleider/trekonderbreker, dat zijn verbrandingslucht haalt uit het lokaal waar het geplaatst is en dat aangesloten dient te worden op een leiding voor de afvoer voor verbrandingsgassen met natuurlijke trek.
.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-f7b849b57cb9a277fcaf553b (context by lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb)

```text
Besluit van de Vlaamse Regering van 2006-12-08 betreffende het onderhoud en het nazicht van [centrale] stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater
Numac 2007035507, Belgisch Staatsblad 2007-04-27
INHOUDSTAFEL
Aanhef
(... - ...)
HOOFDSTUK I Draagwijdte en definities
Toepassingsgebied
1.
1. (04/10/2014 - ...)
Definities
2.
2. (01/07/2024 - 10/12/2026)
3.
3. (01/06/2007 - ...)
HOOFDSTUK II Goede en veilige staat van werking van een centraal stooktoestel
4.
4. (01/10/2019 - ...)
5.
5. (01/10/2019 - ...)
6.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-106972f6665d7c325021f19f (cited by lk-8241c809-f724-46f0-8a9a-80570440fb41, lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
ART. 2. (vanaf 2024-07-01 tot 2026-12-10)
Voor de toepassing van dit besluit wordt verstaan onder :
1° de minister : de Vlaamse minister, bevoegd voor het leefmilieu;
2° ...;
3° titel I van het Vlarem : het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
4° titel II van het Vlarem : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° de toezichthouder : de toezichthouder, vermeld in het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging;
6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;
7° stooktoestel aangesloten als type B (open stooktoestel): een stooktoestel aangesloten op een rookgasafvoerkanaal, waarbij de verbrandingslucht ontnomen wordt uit het stooklokaal;
8° stooktoestel aangesloten als type C (gesloten stooktoestel): een stooktoestel, waarvan de verbrandingskamer gesloten is ten opzichte van het stooklokaal. De leidingen voor de aanvoer van de verbrandingslucht en de afvoer van de rookgassen en het eindstuk vormen een geheel met het toestel;
9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;
10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :
a) het stooktoestel werd voor het eerst in gebruik genomen;
b) de ketel of brander van het stooktoestel werd vervangen;
c) het stooktoestel werd verbouwd;
d) het stooktoestel werd verplaatst.
11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;
12° gasvormige brandstof : elke brandstof die bij een temperatuur van 15 °C onder een druk van 1 bar (0,1 MPa) in een gasvormige toestand verkeert;
13° gastoestel : een centraal stooktoestel, gevoed met gasvormige brandstof;
14° categorie : categorie waartoe een gastoestel behoort naargelang de gebruikte gasvormige brandstof en de technologische kenmerken, overeenkomstig de Europese norm EN 437 en addendum 1 - 1993;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-9e4b80101451184c3d1708af (context by lk-8241c809-f724-46f0-8a9a-80570440fb41)

```text
§1. De persoon die de keuring van een nieuw centraal stooktoestel, bedoeld in artikel 7, uitvoert, overhandigt aan de eigenaar een behoorlijk ingevuld keuringsrapport en een verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e4b98a74258fdbd527757179 (cited by lk-8241c809-f724-46f0-8a9a-80570440fb41, lk-92a78865-d6e4-4aaf-b176-4bbb519c9174, lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-c0994462-425c-4fb4-9acf-a35178ebfde7, lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
15° ...
16° ...
17° ...
18° rookgasafvoerkanaal : constructie, bedoeld voor het afvoeren van de rookgassen;
19° stooklokaal : het lokaal waarin het stooktoestel zich bevindt;
20° bouwjaar : Het bouwjaar van het toestel, bepaald uit de informatie vermeld op de kenplaat van de ketel of brander. Indien geen kenplaat aanwezig is of indien de kenplaat onleesbaar is, dan wordt het bouwjaar van het toestel afgeleid uit de factuur van plaatsing, uit het keuringsrapport of uit de technische documentatie van de ketel. Indien het bouwjaar van de ketel verschilt van het bouwjaar van de brander, wordt het bouwjaar van het stooktoestel gelijkgesteld aan het bouwjaar van de ketel;
21° rookgassen (of verbrandingsproducten) : de gasvormige uitstoot van een stooktoestel als resultaat van de verbranding, met daarin vaste, vloeibare en gasvormige emissies;
22° controleproeven omtrent de goede werking : de controleproeven, beschreven in bijlage I bij dit besluit;
23° rookindex : maat voor de zwarting van de rookgassen van een stooktoestel, gevoed met vloeibare brandstof; het getal dat met de rookindexpomp wordt gemeten tijdens de controleproeven omtrent de goede staat van werking;
24° verbrandingsrendement : het verbrandingsrendement, berekend volgens de formule van Siegert;
25° code van goede praktijk : een geheel van geschreven en publiek toegankelijke regels over de bouw, de plaatsing, de aansluiting, het gebruik en het onderhoud van stooktoestellen, met inbegrip van de
toepasselijke productnormen en de algemeen aanvaarde regels van goed vakmanschap bij de beroepscategorieën in kwestie. Als code van goede praktijk gelden in elk geval :
a) de toepasselijke bepalingen in Belgische wetten en koninklijke besluiten, en in Vlaamse decreten en besluiten;
b) de bij het Belgisch Instituut voor Normalisatie geregistreerde toepasselijke normen;
c) de toepasselijke Europese normen;
d) de regels, uitgegeven door de beroepsfederaties van de fabrikanten en distributeurs van stooktoestellen.
Bij tegenstrijdigheden is de opgegeven volgorde bepalend;
26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;
27° erkend opleidingscentrum vloeibare brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof;
28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-270d7e5e132af13c62853f59 (context by lk-92a78865-d6e4-4aaf-b176-4bbb519c9174)

```text
§3. Een centraal stooktoestel aangesloten als type C, gevoed met vloeibare brandstof, wordt geacht in veilige staat van werking te zijn als:
1° de rookgasafvoerende delen geplaatst zijn volgens de code van goede praktijk, en de goede werking en de dichtheid ervan steeds verzekerd zijn;
2° de ventilatie van het stooklokaal in overeenstemming is met de code van goede praktijk.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-f8765eaa4f2818f1a69373fd (cited by lk-92a78865-d6e4-4aaf-b176-4bbb519c9174)

```text
ART. 5. (vanaf 2019-10-01)
Goede en veilige staat van werking centraal stooktoestel, gevoed met gasvormige brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ca79c331d570326f9127dda2 (cited by lk-92a78865-d6e4-4aaf-b176-4bbb519c9174)

```text
§ 1. Een centraal stooktoestel gevoed met gasvormige brandstof, wordt geacht in goede staat van werking te zijn als het zo afgesteld is dat :
1° er geen condensatie optreedt in het rookgasafvoerkanaal, tenzij het ervoor is voorzien;
2° voldaan is aan de in de volgende tabel weergegeven eisen voor het gehalte aan koolstofmonoxide (CO) in de rookgassen en het verbrandingsrendement op basis van de onderste verbrandingswaarde van de brandstof (Hi). De metingen worden uitgevoerd wanneer het toestel op bedrijfstemperatuur is.
centraal stooktoestel gevoed met gasvormige brandstof | maximaal CO-gehalte (mg/kWh) | minimaal verbrandingsrendement (Hi) (%)
B1-toestellen | 150 | 88
niet B1-toestellen | 150 | 90
De berekening van het gehalte aan koolstofmonoxide (CO) gebeurt zoals aangegeven in bijlage II bij dit besluit. Het CO-gehalte is de onverdunde waarde of de waarde bij 0 % restzuurstof.
Indien het bouwjaar van het centraal stooktoestel niet bepaald kan worden op de wijze beschreven in de definitie onder artikel 2, 20°, dan wordt het centrale stooktoestel ingedeeld in de eerste groep (gebouwd vóór 1/1/1988).
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ecf4a673aba3fc616b1df167 (cited by lk-92a78865-d6e4-4aaf-b176-4bbb519c9174)

```text
§ 2. Een centraal stooktoestel aangesloten als type B, gevoed met gasvormige brandstof, wordt geacht in veilige staat van werking te zijn als :
1° het rookgasafvoerkanaal volgens de code van goede praktijk geplaatst werd en de goede werking ervan altijd verzekerd is, en in het rookgasafvoerkanaal steeds voldoende lage druk heerst voor een vlotte afvoer van de rookgassen. Voor centrale stooktoestellen waarbij de rookgassen worden afgevoerd op basis van natuurlijke trek betekent dit een druk van minstens -3 Pa bij werking bij normale weersomstandigheden. Bij een druk tussen -3 Pa en -5 Pa wordt dit als opmerking op het reinigings- en verbrandingsattest vermeld;
2° het stooklokaal voldoende verlucht is en er voldoende aanvoer is van verbrandingslucht; dit betekent een verluchting in overeenstemming met de code van goede praktijk;
3° de dichtheid van de toevoerleidingen van de gasvormige brandstof altijd verzekerd is.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-380b463faa57f85373f850e0 (context by lk-92a78865-d6e4-4aaf-b176-4bbb519c9174)

```text
§ 3. ...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-90298e95a41ddebbb720ec71 (cited by lk-92a78865-d6e4-4aaf-b176-4bbb519c9174)

```text
§ 4. Een centraal stooktoestel aangesloten altype C, gevoed met gasvormige brandstof, wordt geacht in veilige staat van werking te zijn indien :
1° de rookgasafvoerende delen geplaatst zijn volgens de code van goede praktijk, en de goede werking en de dichtheid ervan steeds verzekerd zijn;
2° de dichtheid van de toevoerleiding van de gasvormige brandstof steeds verzekerd is;
3° de ventilatie van het stooklokaal in overeenstemming is met de code van goede praktijk.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-8fd9c3689693bf58dd2cf46b (context by lk-92a78865-d6e4-4aaf-b176-4bbb519c9174)

```text
ART. 6. (vanaf 2019-10-01)
Goede en veilige staat van werking centraal stooktoestel, gevoed met vaste brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-00526488d4926a907a319a47 (context by lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
ART. 1. (vanaf 2014-10-04)
De bepalingen van dit besluit zijn van toepassing op de centrale stooktoestellen die in hoofdzaak gebruikt worden voor het verwarmen van gebouwen en optioneel voor het aanmaken van warm verbruikswater.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-dff0a7c7fb70f6ad900e563d (cited by lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
ART. 7. (vanaf 2014-10-04)
Keuring voor de eerste ingebruikname van een nieuw centraal stooktoestel
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-438ff8416e5252361bc1ca61 (cited by lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
§ 1. De eigenaar van een nieuw centraal stooktoestel zorgt ervoor dat de goede en veilige staat van werking van het toestel, vóór de ingebruikname door de gebruiker, gekeurd wordt.
In afwijking van het bepaalde in het eerste lid is de eigenaar van een nieuw centraal stooktoestel gevoed met gasvormige brandstof dat in gebruik werd genomen vóór 1 juni 2010, niet verplicht tot keuring voor eerste ingebruikname.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-c0244687648bdc1e30819462 (cited by lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
§ 2. Bij een centraal stooktoestel, gevoed met vloeibare of gasvormige brandstof, wordt de keuring, bedoeld onder § 1, uitgevoerd door respectievelijk een erkende technicus vloeibare brandstof en een erkende technicus gasvormige brandstof. In geval van een centraal stooktoestel, gevoed met vaste brandstof, kan eveneens een geschoolde vakman de keuring, bedoeld onder § 1, uitvoeren.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-a2067287e0999c06e9f27028 (cited by lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
§ 3. Een nieuw centraal stooktoestel mag enkel in gebruik genomen worden als het keuringsrapport dat uitdrukkelijk toestaat. Als het keuringsrapport ontbreekt, dan wordt het centrale stooktoestel geacht niet te voldoen aan de bepalingen van dit besluit en dan mag het niet in gebruik worden genomen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-f2d204e1f0b70367db2d72e9 (context by lk-b7107d8b-423a-4a88-afda-413f114f4967)

```text
§ 3. De technicus voert na de uitvoering van de keuring een verbrandingscontrole uit als vermeld in artikel 13.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e2411e7969d69f2c274a99f4 (cited by lk-b7107d8b-423a-4a88-afda-413f114f4967)

```text
§ 4. De persoon die belast is met het uitvoeren van de keuring voor eerste ingebruikname van een nieuw centraal stooktoestel beschikt over een erkenning als :
1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;
2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-216254c2b17d185f574fd3a6 (context by lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
§ 5. Bij de plaatsing of de vervanging van een stooktoestel moet het ventilatiesysteem in het lokaal waar dit stooktoestel geplaatst wordt, voldoen aan de van toepassing zijnde normen NBN B 61-001, NBN B 61-002, NBN D 51-003, NBN D 51-004 en NBN D 51-006.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-65e7c95e296ffef41dc4b3a8 (context by lk-b7107d8b-423a-4a88-afda-413f114f4967)

```text
§ 2. Een centraal stooktoestel, gevoed met vaste brandstof, wordt geacht in veilige staat van werking te zijn, indien :
1° het rookgasafvoerkanaal volgens de code van goede praktijk geplaatst is en de goede werking ervan altijd verzekerd is, en in het rookgasafvoerkanaal steeds een voldoende lage druk heerst voor een vlotte afvoer van de rookgassen, overeenkomstig de code van goede praktijk;
2° het lokaal waarin het centrale stooktoestel staat voldoende verlucht is, en er voldoende aanvoer is van verbrandingslucht, dit betekent volgens de code van goede praktijk.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-59e20135c7215adfdd4f05ba (cited by lk-b7107d8b-423a-4a88-afda-413f114f4967)

```text
ART. 12. (vanaf 2019-10-01)
Keuring vóór eerste ingebruikname van een nieuw centraal stooktoestel
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-403eed89bc5d4059435b4392 (context by lk-b7107d8b-423a-4a88-afda-413f114f4967)

```text
§ 1. De keuring van een nieuw centraal stooktoestel, bedoeld in art. 7, bestaat uit :
1° het onderzoek van de goede en veilige staat van werking van het stooktoestel, met inbegrip van de controleproeven omtrent de goede staat van werking;
2° het onderzoek van de algemene staat van het centrale stooktoestel, inzonderheid de goede verbinding tussen de brander en de centrale stookketel indien van toepassing;
3° de controle van het rookgasafvoerkanaal, met inbegrip van de goede werking ervan, en het onderzoek naar de geschiktheid van het rookgasafvoerkanaal voor het stooktoestel waarmee het verbonden is;
4° de controle op de aanwezigheid van de gebruikers- en onderhoudsinstructies;
5° het controleren van de verluchting van het stooklokaal en de aanvoer van verbrandingslucht.
De technicus voert de controleproeven omtrent de goede staat van werking, opgenomen in hoofdstuk I van bijlage I bij dit besluit uit volgens de instructies van de fabrikant, met apparatuur die minstens voldoet aan de technische specificaties, opgenomen in hoofdstuk II van bijlage I bij dit besluit, en daarbij rekening houdend met de voorschriften van hoofdstuk I van bijlage I bij dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-910ae0620e37d8bb5f03dc27 (cited by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
ART. 13. (vanaf 2019-10-01)
Uitvoeren onderhoudsbeurt
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e7c3b8ad68492e012d6b0283 (cited by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
§ 1. De erkende technicus voert de onderhoudsbeurt van een centraal stooktoestel uit volgens de regels van goed vakmanschap. Hij houdt rekening met de onderhoudsinstructies van de fabrikant van het stooktoestel.
De controleproeven omtrent de goede staat van werking, opgenomen in hoofdstuk I van bijlage I bij dit besluit, voert hij uit volgens de instructies van de fabrikant, met apparatuur die minstens voldoet aan de technische specificaties, opgenomen in hoofdstuk II van bijlage I bij dit besluit. Hij houdt daarbij rekening met de voorschriften van hoofdstuk I van bijlage I bij dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-2cb106fc57e7c4aef3e32b5b (cited by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
§2. Bij een centraal stooktoestel, met een nominaal vermogen van 20 kW of meer en gevoed met vloeibare brandstof, bestaat de onderhoudsbeurt, bedoeld in artikel 8, 4°, uit:
1° het nazien van de algemene staat en de veilige staat van werking van het centrale stooktoestel, het controleren van de verluchting van het stooklokaal en de aanvoer van verbrandingslucht;
2° een reinigingsbeurt:
a) voor een stooktoestel aangesloten als type B: het reinigen en het controleren van het rookgasafvoerkanaal: het mechanisch vegen van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel voor stooktoestellen die werken door middel van natuurlijke trek, het nakijken van de algemene staat van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het stooktoestel (onder meer de dichtheid), en het controleren van de goede werking van het rookgasafvoerkanaal (onder meer de druk);
b) voor een stooktoestel aangesloten als type C: het controleren van de correcte plaatsing volgens de code van goede praktijk en van de rookgaszijdige dichtheid van het rookgasafvoerkanaal.
c) het reinigen en het controleren van het centrale stooktoestel en de inwendige delen van het centrale stooktoestel, het reinigen en het controleren van de ventilator, en het nakijken van de dichtheid van het centrale stooktoestel;
3° de verbrandingscontrole: het nazien en het afstellen van de brander, alsook van de inrichtingen en de onderdelen die voor de werking ervan noodzakelijk zijn, gevolgd door de controleproeven omtrent de goede staat van werking.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-5a853b55b6d8538786159099 (cited by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
§3. Bij een centraal stooktoestel, met een nominaal vermogen van 20 kW of meer en gevoed met gasvormige brandstof, bestaat de onderhoudsbeurt, vermeld in artikel 8, 4°, uit:
1° het nazien van de algemene staat en de veilige staat van werking van het centrale stooktoestel, het controleren van de verluchting van het stooklokaal en de aanvoer van de verbrandingslucht;
2° een reinigingsbeurt:
a) voor een stooktoestel aangesloten als type B: het reinigen en het controleren van het rookgasafvoerkanaal: het mechanisch vegen van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel voor stooktoestellen die werken door middel van natuurlijke trek, het nakijken van de algemene staat van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel (onder meer de dichtheid), en het controleren van de goede werking van het rookgasafvoerkanaal (onder meer de druk);
b) voor een stooktoestel aangesloten als type C: het controleren van de correcte plaatsing volgens de code van goede praktijk en van de rookgaszijdige dichtheid van het rookgasafvoerkanaal;
c) het reinigen en het controleren van het centrale stooktoestel: het ontstoffen van het centrale stooktoestel, het reinigen van de branderbedden en de warmtewisselaar, en, voor gasketels met ventilatorbrander, het reinigen van de ventilator en de brander, en het nakijken van de dichtheid van het centrale stooktoestel;
3° een verbrandingscontrole: dit omvat het uitvoeren van de controleproeven omtrent de goede staat van werking en, voor gasketels met ventilatorbrander, het afregelen van de ventilatorbrander.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-1768a981f56d7b4162ca6d6d (cited by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
§4. Bij een centraal stooktoestel, gevoed met vaste brandstof, bestaat de onderhoudsbeurt, vermeld in artikel 8, 4°, uit:
1° het controleren van de algemene staat van het centrale stooktoestel, met inbegrip van het controleren van de verluchting in het lokaal waarin het centrale stooktoestel staat, en van de aanvoer van de verbrandingslucht.
2° het reinigen en het controleren van het rookgasafvoerkanaal: het mechanisch vegen van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel, het nakijken van de algemene staat van het rookgasafvoerkanaal, en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel en het controleren van de goede werking van het rookgasafvoerkanaal (onder meer de druk);
3° het reinigen van de inwendige delen van het centrale stooktoestel: het reinigen van de warmtewisselaar en alle andere inwendige delen die in contact komen met de rookgassen of de brandstof.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ac4d97d15bd035a72b5d970f (cited by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
§ 5. De persoon die belast is met het uitvoeren van het onderhoud van een centraal stooktoestel beschikt over een erkenning als :
1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;
2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof.
Een schoorsteenveger mag het rookgasafvoerkanaal alleen reinigen en controleren. Als de technicus het rookgasafvoerkanaal niet zelf reinigt en controleert, vat hij het onderhoud pas aan nadat hem het reinigingsattest is voorgelegd.
BIJLAGE I (vanaf 2019-10-01)
Controleproeven omtrent de goede staat van werking : Meetvoorschriften - Meetapparatuur
HOOFDSTUK I. - Meetvoorschriften
1 Inleiding
De controleproeven omtrent de goede staat van werking van centrale stooktoestellen, gevoed met vloeibare brandstof, en van centrale stooktoestellen, gevoed met gasvormige brandstof, worden uitgevoerd:
1° tijdens elke periodieke onderhoudsbeurt;
2° na elke interventie aan het verbrandingsgedeelte van het centrale stooktoestel;
3° vóór de ingebruikname van een nieuw centraal stooktoestel, als onderdeel van de keuring.
Daar waar dit besluit het toelaat, kan voor sommige bestaande, centrale stooktoestellen, gevoed met gasvormige brandstof, het uitvoeren van de controleproeven omtrent de goede staat van werking wegvallen.
Deze controleproeven omvatten minstens het volgende :
1° Voor centrale stooktoestellen, gevoed met vloeibare brandstof :
a) de bepaling van de rookindex van de rookgassen;
b) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;
c) de bepaling van het gehalte aan koolstofdioxide (CO2) in de rookgassen (het gehalte aan CO2 mag ook berekend worden vanaf de brandstofkarakteristieken en het O2-gehalte);
d) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;
e) de bepaling van de temperatuur van de rookgassen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-fabc6133cefcb4c3c487864e (context by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
§ 1. ...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-c7b79eb9c3017a58b79a22d4 (cited by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
§ 2. Als het uitvoeren van de controleproeven omtrent de goede staat van werking op een centraal stooktoestel, dat vóór 1 juni 2007 voor het eerst in gebruik genomen werd, gevoed met gasvormige brandstof, niet mogelijk is, wegens afwezigheid van de vereiste meetopening en de technische onmogelijkheid tot het aanbrengen van een meetopening, inzonderheid bij een stooktoestel aangesloten als type C, dan motiveert de technicus dit omstandig. In dit geval vervallen de controleproeven omtrent de goede staat van werking.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-369d5282cb3bdaa8f610fddf (context by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
ART. 33. (vanaf 2014-10-04)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-0fecdf90e5ea11102de39a6b (context by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
2° Voor centrale stooktoestellen, gevoed met gasvormige brandstof :
a) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;
b) de bepaling van het gehalte aan koolstofdioxide (CO2) in de rookgassen (het gehalte aan CO2 mag ook berekend worden vanaf de brandstofkarakteristieken en het bepaalde O2-gehalte);
c) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;
d) de meting van de temperatuur van de rookgassen.
Verder worden alle variabelen bepaald die noodzakelijk zijn voor het volledig en correct invullen van het reinigingsattest en het verbrandingsattest (o.a. de druk in het rookgasafvoerkanaal, het rookgasrendement, de omgevingstemperatuur, de druk in de vuurhaard, de olie- of gasdruk of het oliedebiet,...) en het beoordelen van de goede en veilige staat van werking en de algemene staat.
2 Uitvoering van de metingen
2.1 Algemeenheden
De metingen worden uitgevoerd met apparatuur die voldoet aan de technische vereisten van hoofdstuk II van deze bijlage.
De sonde voor het meten en het trekken van het rookgasmonster wordt in de kernstroom gebracht via de door de fabrikant van het stooktoestel daarvoor bestemde meetpunten. Als deze meetpunten niet aanwezig zijn, wordt een meetopening aangebracht volgens de code van goede praktijk.
Bij stooktoestellen aangesloten als type C (gesloten stooktoestellen) moet een meetpunt aanwezig zijn op de aansluiting van de verbrandingsgassen en op de aansluiting van de verbrandingslucht. Indien de verbrandingsluchttoevoer en verbrandingsgasafvoer via een concentrische buis gebeurt, moet hierbij een meetelement met twee meetpunten aanwezig zijn. Een meetpunt zal dienen om de rookgassen (verbrandingsproducten) te meten, het andere om de temperatuur van de verbrandingslucht te meten. Dit houdt in dat de meetapparatuur twee temperatuurvoelers moet kunnen ontvangen om het juiste verbrandingsrendement te kunnen bepalen.
Bij het trekken van het rookgasmonster en tijdens de verbrandingscontroleproeven worden alle maatregelen genomen om het aanzuigen van parasitaire lucht, die de meetresultaten kan beïnvloeden, te voorkomen.
Er worden minstens twee meetreeksen uitgevoerd : een initiële meetreeks en een eindmeetreeks.
1° Initiële meetreeks : Bij aankomst stelt de erkende technicus het stooktoestel in werking, en meet de verschillende parameters nog voor enige onderhouds- of vervangingsactiviteit heeft plaatsgevonden. De meet- en rekenresultaten worden op het verbrandingsattest genoteerd in de kolom 'Proef I : Initiële meting'.
2° Eindmeetreeks : Afhankelijk van de brander worden op het einde van de onderhoudsbeurt, na de reinigingsbeurt en de verbrandingscontrole, een of meerdere meetreeksen uitgevoerd :
a) voor "ketels met een nominaal vermogen lager dan 1 MW en" "alles of niets"-branders : een meetreeks tijdens de periode van continue werking van de brander;
b) voor "alles of weinig"-branders (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen en een meetreeks bij minimaal gebruiksvermogen;
c) voor branders met een door de gebruiker regelbaar gebruiksvermogen (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen, een meetreeks bij minimaal gebruiksvermogen, en drie meetreeksen bij tussenliggend gebruiksvermogen, respectievelijk op 75%, 50% en 25% van het regelbereik.
Deze meetreeksen gebeuren in normale bedrijfsomstandigheden, dit wil zeggen bij normale bedrijfstemperatuur, in afgesloten stooklokaal, en, indien van toepassing, met de branderkap of beschermkap geplaatst.
Tussen de initiële meetreeks en de eindmeetreeks staat het de technicus vrij zo veel metingen uit te voeren als hij nodig en nuttig acht om het centrale stooktoestel in goede staat van werking te kunnen brengen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-613e820b61420953290a7c64 (context by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
ART. 37. (vanaf 2014-10-04)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-fa551b41682a182ef68991cc (cited by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
ART. 8. (vanaf 2016-09-05)
Gebruik en onderhoud van een centraal stooktoestel
De gebruiker van een centraal stooktoestel moet :
1° uitsluitend de brandstof gebruiken waarvoor dit toestel gebouwd en afgesteld is;
2° het nodige doen om dit toestel steeds in goede en veilige staat van werking te houden;
3° de gebruikersinstructies van de fabrikant van het centrale stooktoestel respecteren;
4° Het centraal stooktoestel periodiek een onderhoudsbeurt laten geven in overeenstemming met de bepalingen in onderstaande tabel :
Centraal stooktoestel gevoed met | Nominaal vermogen V | Onderhoudsfrequentie | Onderhoud moet worden uitgevoerd door
Vaste brandstof | Alle | Jaarlijks | geschoolde vakman
Vloeibare brandstof | >= 20 kW | Jaarlijks | erkende technicus vloeibare brandstof
Gasvormige brandstof | >= 20 kW | Tweejaarlijks | erkende technicus gasvormige brandstof gasketels met niet-premix- of premixbrander : niveau GI of GII, gasketels met ventilatorbrander : niveau GII
De tijd tussen twee opeenvolgende onderhoudsbeurten mag niet langer zijn dan de weergegeven onderhoudsfrequentie, vermeerderd met 3 maanden. Die vermeerdering verstoort de onderhoudsfrequentie, vermeld in het eerste lid, niet.
Het reinigen en het controleren van het rookgasafvoerkanaal mag steeds door een schoorsteenveger uitgevoerd worden;
Als bij de onderhoudsbeurt, vermeld in artikel 13, het rookgasafvoerkanaal gereinigd en gecontroleerd moet worden, zal dat voorafgaand aan de reinigingsbeurt van het centrale stooktoestel gebeuren. Als de technicus de reiniging en controle van het rookgasafvoerkanaal niet zelf uitvoert, zal het reinigingsattest daarvan aan de erkende technicus worden voorgelegd.
5° zodanig stoken dat de hinder en de uitstoot aan verontreinigende stoffen zo klein mogelijk is.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-a3d94733eea2e54e9ea2cb23 (context by lk-c0994462-425c-4fb4-9acf-a35178ebfde7)

```text
ART. 4. (vanaf 2019-10-01)
Goede en veilige staat van werking van een centraal stooktoestel, gevoed met vloeibare brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-3642298554dd4c81331c71e9 (cited by lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
ART. 10. (vanaf 2014-10-04)
Wegwerken van tekortkomingen
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-8f5663dcacfda175572be72c (cited by lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
§1. Als na de keuring vóór de eerste ingebruikname uit het keuringsrapport blijkt dat een verbouwing of een aanpassing van het centrale stooktoestel, het stooklokaal of het rookgasafvoerkanaal noodzakelijk is, omdat de goede en veilige staat van werking onvoldoende gegarandeerd is, dan mag het toestel niet in gebruik worden genomen en heeft de eigenaar de plicht om het centrale stooktoestel, het stooklokaal of het rookgasafvoerkanaal te verbouwen of aan te passen en om hiervan het bewijs te leveren. Het bewijs bestaat uit een nieuw keuringsrapport.
<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-9bc491fdfcd3750e8e8d9e04 (context by lk-c99d38d4-1d32-4373-9d09-4bf64e1fde32)

```text
§2. Als na de onderhoudsbeurt uit het reinigings- en/of verbrandingsattest blijkt dat het centrale stooktoestel niet in goede en veilige staat van werking verkeert, of dat herstellingen aan het rookgasafvoerkanaal, het stooklokaal of het centrale stooktoestel noodzakelijk zijn, dan hebben de gebruiker en de eigenaar de plicht om het rookgasafvoerkanaal, het stooklokaal of het centrale stooktoestel binnen de drie maanden na de datum van het reinigings- en/of verbrandingsattest in orde te brengen en om hiervan het bewijs te leveren. Dit bewijs bestaat uit een nieuw attest waaruit minstens blijkt dat deze tekortkoming verholpen werd en dat de meetresultaten van een nieuwe verbrandingscontrole bevat.
```

### flemish-chain-liability-page p-a238f423b0536478a5aa5230 (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Uw rechtstreekse (onder)aannemer behoort niet tot een van de risicosectoren
Voldoe aan één voorwaarde om aansprakelijkheid uit te sluiten:
In het bezit zijn van een schriftelijke verklaring waarin uw rechtstreekse (onder)aannemer bevestigt dat deze geen illegaal verblijvende derdelanders als werknemer of zelfstandige tewerkstelt of zal tewerkstellen.
De zorgvuldigheidsplicht is hier niet van toepassing.
De zorgvuldigheidsplicht is niet van toepassing wanneer:
de werken in de bouw- of schoonmaaksector minder dan 30.000 euro (excl. btw) bedragen én worden uitgevoerd door een aannemer zonder onderaannemer, of;
de werken in de bouw- of schoonmaaksector minder dan 5.000 euro (excl. btw) bedragen én er slechts één onderaannemer is;
de pakketbezorger een tachograafplichtig voertuig gebruikt (voor vervoer van pakketten tot maximaal 31,5 kg).
```

### flemish-chain-liability-page p-433c767615bfc25c251aabfd (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Voldoen aan zorgvuldigheidsplicht
Naast een schriftelijke verklaring moet u ook voldoen aan de zorgvuldigheidsplicht om uw aansprakelijkheid te vermijden. Dat houdt in dat u een aantal documenten moet laten aanbrengen door uw rechtstreekse (onder)aannemer. Deze documenten tonen aan dat uw rechtstreekse (onder)aannemer geen illegaal verblijvende derdelanders als werknemer of als zelfstandige tewerkstelt. Afhankelijk van de tewerkstellingssituatie vraagt u telkens andere documenten op.
Volg daarvoor deze stappen.
Stap 1
```

### flemish-chain-liability-page p-d585e418e35e2c84c2c4023e (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Ga na of u (on)rechtstreeks betrokken bent bij activiteiten in het Vlaamse Gewest
Deze regelgeving is van toepassing op alle ondernemingen, zowel Belgisch als buitenlands, die rechtstreeks of onrechtstreeks betrokken zijn bij activiteiten die uitgevoerd worden in het Vlaamse Gewest (open definitie) .
Stap 2
```

### flemish-chain-liability-page p-ef676b2ea64de4f81607ef58 (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Ga na of uw rechtstreekse (onder)aannemer actief is in een risicosector
De risicosectoren zijn:
Bouwsector (werken in onroerende staat, levering van stortklaar beton);
Schoonmaaksector;
Vleessector (slachten, uitsnijden, vleesbereiding);
Pakketbezorgers in opdracht van postdiensten (open definitie) .
Opgelet! De zorgvuldigheidsplicht is niet van toepassing wanneer:
de werken in de bouw- of schoonmaaksector minder dan 30.000 euro (excl. btw) bedragen én worden uitgevoerd door een aannemer zonder onderaannemer, of;
de werken in de bouw- of schoonmaaksector minder dan 5.000 euro (excl. btw) bedragen én er slechts één onderaannemer is.
de pakketbezorger een tachograafplichtig voertuig gebruikt (voor vervoer van pakketten tot maximaal 31,5 kg).
Lees meer over het toepassingsgebied van de bouw-, schoonmaak- en vleessectoropent in nieuw venster
Lees meer over het toepassingsgebied van de bouw-, schoonmaak- en vleessectorLees meer over het toepassingsgebied van de bouw-, schoonmaak- en vleessector
Lees meer over het toepassingsgebied voor pakketbezorgers in opdracht van postdienstenopent in nieuw venster
Lees meer over het toepassingsgebied voor pakketbezorgers in opdracht van postdienstenLees meer over het toepassingsgebied voor pakketbezorgers in opdracht van postdiensten
Stap 3
```

### flemish-chain-liability-page p-d7d5f3c68138073aadf9aa48 (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Ga na of uw rechtstreekse (onder)aannemer derdelanders tewerkstelt
Derdelanders zijn personen met een nationaliteit van buiten de EER en Zwitserland. Wanneer zij als werknemer of zelfstandige activiteiten verrichten in Vlaanderen, moet worden nagegaan of ze hier (il)legaal verblijven.
Stap 4
```

### flemish-chain-liability-page p-f95bd1ddaefa0ebb428c49dc (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Vraag documenten bij uw rechtstreekse (onder)aannemer op
Deze documenten moeten aantonen dat uw rechtstreekse (onder)aannemer geen illegaal verblijvende derdelanders tewerkstelt. Het gaat om de volgende documenten.
```

### flemish-chain-liability-page p-c3a4c5eb5badcd45fcf4789a (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Bij detachering vanuit EER of Zwitserland
Het bewijs van een geldig verblijf van minimaal drie maanden, in de lidstaat waar de buitenlandse werknemer of zelfstandige verblijft;
Het bewijs van de inschrijving in de Limosa-databank. Dit document valt weg als er een vrijstelling van de Limosa-meldingsplicht geldt;
De A1-verklaring die bevestigt dat de buitenlandse werknemer of zelfstandige is aangesloten bij de sociale zekerheid in de lidstaat van waaruit deze persoon wordt gedetacheerd. Het ontvangstbewijs van de documentaanvraag volstaat ook.
```

### flemish-chain-liability-page p-13db2417f640c3b6fba77605 (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Bij detachering van buiten de EER of Zwitserland waarbij een Belgische toelating tot arbeid of beroepskaart nodig is
Het bewijs van een geldig verblijf in België of een gecombineerde vergunning;
Het bewijs van een geldige toelating tot arbeid of een gecombineerde vergunning voor werknemers/bewijs van een geldige beroepskaart bij zelfstandigen;
Het bewijs van de inschrijving in de Limosa-databank. Dit document valt weg als er een vrijstelling van de Limosa-meldingsplicht geldt.
```

### flemish-chain-liability-page p-634a153e1d0b03d9ec88ec35 (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Bij Belgische tewerkstelling
Het bewijs van een geldig verblijf in België of een gecombineerde vergunning;
Het bewijs van een geldige toelating tot arbeid of een gecombineerde vergunning voor werknemers/bewijs van een geldige beroepskaart bij zelfstandigen;
Het bewijs van inschrijving in de Dimona-databank (enkel voor werknemers).
De documenten moeten aanwezig zijn vóór de aanvang van de werken.
Stap 5
```

### flemish-chain-liability-page p-78fbcd76e7e7ca52d4a9e20e (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Controleer of het niet om duidelijk vervalste documenten gaat en kijk de geldigheidsdatum na
U hoeft de authenticiteit van de documenten niet te beoordelen. Wel maakt u de inschatting of het om echte documenten gaat (en geen duidelijke vervalsingen) en kijkt u de geldigheidsdatum na. Overduidelijke vervalsingen of ongeldige documenten worden gelijkgesteld met het ontbreken van die documenten.
Stap 6
```

### flemish-chain-liability-page p-f96f22644bdd902bb6d1be4d (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Bewaar de documenten tot vijf jaar na samenwerking
U houdt de documenten bij voor inzage door de inspectiediensten, en dit tot vijf jaar na de samenwerking.
Stap 7
```

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten de aannemer en de intermediaire aannemer de volgende categorie�n van gegevens aanbrengen door de rechtstreekse onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc; excerpt; retrieve the complete passage with source.passages)

```text
[... 2300 characters before]
orafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1� [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. [5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorie�n van gegevens aanbrengen door de rechtstreekse [4 aannemer of]4 onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
```

### foreign-workers-act-1999 p-17de30dafa592b7fe1c5fd10 (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4.
[4 De opdrachtgever, de aannemer en de intermediaire aannemer]4 die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden.]4
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, � 1, en artikel 12/2 van deze wet, en in artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een vergoeding ten bedrage van het loon dat de seizoenarbeider had moeten ontvangen.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 73, 020; Inwerkingtreding : 16-04-2024>
```

### foreign-workers-act-1999 p-5a3b1dfa4c688a1d5462a504 (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Art. 12/5_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van ��n maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van ��n maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### flemish-foreign-workers-government-decree-2018 p-7f882754dde995e535a26d74 (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
18° stage: het opleidingsprogramma bij een werkgever om kennis, praktijk en ervaring in de beroepswereld op te doen, dat leidt tot een diploma van het hoger onderwijs of dat dient als voortzetting van de voorafgaande studie;
19° uitvoerend samenwerkingsakkoord van 6 december 2018: het samenwerkingsakkoord van 6 december 2018 tussen de Federale Staat, het Waals Gewest, het Vlaams Gewest, het Brussels-Hoofdstedelijk Gewest en de Duitstalige Gemeenschap houdende uitvoering van het samenwerkingsakkoord van 2 februari 2018 tussen de Federale Staat, het Waals Gewest, het Vlaams Gewest, het Brussels-Hoofdstedelijk Gewest en de Duitstalige Gemeenschap met betrekking tot de coördinatie tussen het beleid inzake de toelatingen tot arbeid en het beleid inzake de verblijfsvergunningen en inzake de normen betreffende de tewerkstelling en het verblijf van buitenlandse arbeidskrachten;
19°/1 VDAB: de Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding, opgericht bij het decreet van 7 mei 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap “Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding”;
20° wet van 30 april 1999: de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers;
21° wettig verblijf: de verblijfssituatie van de vreemdeling die toegelaten of gemachtigd is om op het grondgebied van het Rijk te verblijven voor een periode die negentig dagen niet overschrijdt conform titel I, hoofdstuk II, of titel II, van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen, of voor een periode van meer dan negentig dagen conform titel I, hoofdstuk III, van de voormelde wet.
```

### flemish-foreign-workers-government-decree-2018 p-77d8f49baec78312743d6538 (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Om aan te tonen dat de voorwaarde, vermeld in artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, is vervuld, laten de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:
1° in geval van de dienstverrichting, vermeld in artikel 16, § 2, eerste lid, 2°, van dit besluit, of artikel 2, § 2, 5°, van het besluit van de Vlaamse Regering van 17 december 2021 tot uitvoering van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen:
a) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;
b) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;
c) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;
2° in geval van de tewerkstelling bij een werkgever die in België gevestigd is of bij een gebruiker van een dienstverrichting die in België gevestigd is van onderdanen van derde landen voor wie een toelating tot arbeid vereist is, of, in geval van een zelfstandige beroepsactiviteit waarvoor een beroepskaart vereist is met toepassing van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan, worden de volgende gegevens aangebracht door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:
a) het bewijs van het wettig verblijf;
b) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;
c) in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen als vermeld in het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, of het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006.
In het geval het document, vermeld in het eerste lid, 1°, c), niet aanwezig is bij de aanvang van de dienstverrichting, vermeld in het eerste lid, 1°, volstaat het dat het ontvangstbewijs van de aanvraag van het document, vermeld in het eerste lid, 1°, c), aangebracht wordt door de rechtstreekse aannemer of onderaannemer.
```

### flemish-foreign-workers-government-decree-2018 p-d2d85550f04da41c7c3c66ad (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
Met toepassing van artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, worden de volgende sectoren en activiteiten beschouwd als risicosectoren:
1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten;
2° de activiteiten, vermeld in artikel 30ter van de voormelde wet, met uitzondering van de activiteiten, vermeld in artikel 1 van het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot vaststelling van het aantal leden ervan;
3° de activiteiten, vermeld in artikel 22, 2°, van de programmawet (I) van 26 december 2022;
4° de diensten van de pakketbezorgers, vermeld in artikel 2, 34°, van de wet van 26 januari 2018 betreffende de postdiensten, met uitzondering van de pakketdistributiediensten die verricht worden met een voertuig waarop het verplicht gebruik van een tachograaf en de naleving van de rij- en rusttijden van toepassing zijn conform verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad.
Het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie, vermeld in artikel 29/1, eerste lid, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie, evalueert de lijst van sectoren en activiteiten, vermeld in het eerste lid, uiterlijk om de twee jaar.
```

### flemish-foreign-workers-government-decree-2018 p-24c93b949bf46e1220630434 (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
De aanvraag door de werkgever wordt ingediend door een natuurlijke persoon die daarvoor beschikt over de vereiste rechtsbekwaamheid. Dat kan de werkgever zelf zijn, of een natuurlijke persoon die op regelmatige wijze in België verblijft en die in naam en voor rekening van de werkgever handelt. Als de werkgever in het buitenland gevestigd is, kan alleen de natuurlijke persoon voor hem optreden.
De natuurlijke persoon die optreedt in naam en voor rekening van de werkgever en tevens bemiddelt tussen werkgever en werknemer, voldoet aan de wettelijke verplichtingen inzake private arbeidsbemiddeling, vermeld in hoofdstuk 2 van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling.
```

### flemish-foreign-workers-government-decree-2018 p-72f712f823b504f7509df339 (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten.
Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt.
In het tweede lid wordt verstaan onder Vlaamse Sociale Inspectie: de sociaalrechtelijke inspecteurs, vermeld in artikel 2, §1, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004.
De opdrachtgever, de aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat als vermeld in artikel 31ter, §2, 1° en 2°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
```

### flemish-foreign-workers-government-decree-2018 p-ee3570c683f925fa933305e7 (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
§1. Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:
1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen, berekend conform artikel 6, tweede en derde lid, van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;
2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;
3° hij wordt toegelaten als au pair op grond van hoofdstuk VI, afdeling 2, van het koninklijk besluit van 9 juni 1999 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers.
In het eerste lid, 2°, wordt verstaan onder grensarbeider: de werknemer die op het grondgebied van het Vlaamse Gewest werkt, maar die zijn verblijfplaats heeft op het grondgebied van een aangrenzend land en daarheen in principe dagelijks of ten minste een keer per week terugkeert.
De bepalingen van hoofdstuk 10 zijn van toepassing op de aanvragen van toelating tot arbeid als vermeld in het eerste lid.
```

### flemish-foreign-workers-amendment-2026-09-04 p-9947f33c55b16efd6543dbf0 (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
In artikel 79/1 van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024 en gewijzigd bij het besluit van de Vlaamse Regering van 24 oktober 2025, worden de volgende wijzigingen aangebracht:
1° het eerste lid, punt 1° wordt vervangen door wat volgt:
“1° in geval van de dienstverrichting, vermeld in artikel 16, § 2, eerste lid, 2°, van dit besluit, of artikel 2, § 2, 5°, van het besluit van de Vlaamse Regering van 17 december 2021 tot uitvoering van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen:
a) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;
b) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;
c) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;”;
2° het eerste lid, punt 2° wordt vervangen door wat volgt:
“2° in geval van de tewerkstelling bij een werkgever die in België gevestigd is of bij een gebruiker van een dienstverrichting die in België gevestigd is van onderdanen van derde landen voor wie een toelating tot arbeid vereist is, of, in geval van een zelfstandige beroepsactiviteit waarvoor een beroepskaart vereist is met toepassing van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan, worden de volgende gegevens aangebracht door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:
a) het bewijs van het wettig verblijf;
b) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;
c) in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen als vermeld in het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, of het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006.”;
3° in het tweede lid, wordt het letterpunt “d)” telkens vervangen door het letterpunt “c)”.
```

### flemish-foreign-workers-amendment-2026-09-04 p-3bf9b0d4b847b8a67d89ca2b (cited by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
In artikel 79/3, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 24 oktober 2025, worden de volgende wijzigingen aangebracht:
1° aan punt 1° wordt de zinsnede “die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten” toegevoegd;
2° aan punt 4° wordt de zinsnede “, met uitzondering van de pakketdistributiediensten die verricht worden met een voertuig waarop het verplicht gebruik van een tachograaf en de naleving van de rij- en rusttijden van toepassing zijn conform verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad” toegevoegd.
```

### flemish-foreign-workers-amendment-2026-09-04 p-eb433e28e1afc5f13f6b8593 (context by lk-0c7e4bd4-193e-40b8-ab8c-e782117b38cc)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```


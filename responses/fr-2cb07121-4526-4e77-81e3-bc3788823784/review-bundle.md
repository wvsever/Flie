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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 }
]
```

## lk-3815d626-9f17-492c-8b30-f806dd52f618

- inputSha256: `f79c2c23e886af0ab51805fbffbbac62a1a459c6bd81d0d556daaca0dfe4c357`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-38fe775b0cd9732b29a3125f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a3bff387588df5961ecfb7b0 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-966b31c11fef46ab03b7c58d (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-01233bf118514cf0908e1b92 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3815d626-9f17-492c-8b30-f806dd52f618","kind":"definition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, arts. 3, 4 and 78 (in force 26 July 2026): the decree applies to new distribution installations and to extensions and complete relocations over more than 100 m designed after its entry into force; repairs, smaller adaptations and like-for-like replacements may follow either this decree or the rules in force when the installation was built (the operator applies this decree as far as possible); under art. 3, third paragraph, arts. 7-10, 17, 37-63 (including the chapter on works by third parties near installations) and 67-75 (except art. 75, 1° to 3°) also apply to existing installations, arts. 64-65 as far as the operator has the plans and technical documents and art. 66 as far as it has the data; under the transitional art. 78, arts. 14-16, 18 and 27-36 also apply to existing installations designed before 26 July 2026 whose construction starts or continues after that date; the persons bound are the operator, persons who want to start works near installations and persons supervising such works (art. 4)","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"Art. 3. Dit besluit is van toepassing op de volgende installaties:"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"nieuwe distributie-installaties;"},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"uitbreidingen en volledige verplaatsingen over een lengte van meer dan 100 meter van bestaande distributie-installaties vanaf deze zijn ontworpen na de inwerkingtreding van dit besluit."},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"De herstellingen, de aanpassingen die geen uitbreidingen of geen volledige verplaatsingen over een lengte van meer dan 100 meter zijn en de vervangingen die vergelijkbaar zijn met herstellingen van de bestaande distributie-installaties mogen worden uitgevoerd hetzij in overeenstemming met dit besluit, hetzij in overeenstemming met de reglementaire voorschriften die van kracht waren op het ogenblik van de aanleg van die installaties."},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"},{"id":"e7","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-a3bff387588df5961ecfb7b0","quote":"Met behoud van de toepassing van artikel 3, derde lid, zijn de artikelen 14 tot en met 16, 18 en 27 tot en met 36 van toepassing op bestaande distributie-installaties die zijn ontworpen voor de inwerkingtreding van dit besluit maar waarvan de aanlegwerkzaamheden aanvatten of doorlopen na de inwerkingtreding."},{"id":"e8","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 64 en 65 zijn van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de plannen en technische documenten. Artikel 66 is van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de vermelde gegevens."},{"id":"e9","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"Bij het maken van deze afweging zal de distributienetbeheerder in de mate van het mogelijke de bepalingen van dit besluit toepassen."},{"id":"e10","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27e7678ad765cd40414439f","quote":"Dit besluit is van toepassing op de volgende personen:"},{"id":"e11","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27e7678ad765cd40414439f","quote":"de distributienetbeheerder;"},{"id":"e12","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27e7678ad765cd40414439f","quote":"elke natuurlijke of rechtspersoon die werken in de nabijheid van distributie-installaties wil aanvatten;"},{"id":"e13","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27e7678ad765cd40414439f","quote":"elke natuurlijke of rechtspersoon die belast is met toezicht op werken in de nabijheid van distributie-installaties."}],"actor":{"text":"The persons named in art. 4: the natural-gas distribution network operator, every natural or legal person who wants to start works near distribution installations, and every natural or legal person charged with supervising such works.","evidenceIds":["e10","e11","e12","e13"]},"action":{"text":"Applies the decree to new installations and to extensions and complete relocations over more than 100 m, and applies the listed articles, including the third-party works chapter, to existing installations as well.","evidenceIds":["e1","e2","e3","e5","e8"]},"conditions":[{"text":"Arts. 64 and 65 apply to existing installations as far as the operator has the plans and technical documents; art. 66 applies as far as the operator has the data referred to (art. 3, third paragraph).","evidenceIds":["e8"]},{"text":"Transitional rule (art. 78): without prejudice to art. 3, third paragraph, arts. 14 to 16, 18 and 27 to 36 also apply to existing installations designed before the decree entered into force but whose construction work starts or continues after its entry into force.","evidenceIds":["e7","e6"]}],"exceptions":[{"text":"Repairs, adaptations that are not extensions or complete relocations over more than 100 m, and replacements comparable to repairs may follow either this decree or the rules in force when the installation was built; in making that choice the operator applies the provisions of this decree as far as possible.","evidenceIds":["e4","e9"]}],"timing":[{"text":"Entry into force 26 July 2026 according to the Justel header.","evidenceIds":["e6"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","Art. 77 (repeal of the royal decree of 28 June 1971) was read as context. Art. 78 is stated above; which articles it lists (burial depth, distances, materials, welding, testing and commissioning) was read from the archived text but those articles are not summarised here. The decree governs the public distribution network, not the indoor installation after the meter.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","LR5 improvement 2026-12-17: after two blind Opus initial reviews (run-lr5-opus-w24-6065-a and -b, package lp-6065cc39a7a6c60e1d6e2785), added the transitional rule of art. 78 for installations designed before 26 July 2026 but built afterwards, the conditional application of arts. 64-66 to existing installations, the operator's 'as far as possible' sentence of art. 3, second paragraph, and the personal scope of art. 4 for the actor. Quotations re-checked against the archived text.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e6"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Art. 3 is original text. Arts. 4 and 78 start on the same day; Art. 78 holds the transitional rule for installations designed earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4026f46c-f4e8-401d-91f0-3dea31141c48

- inputSha256: `7ec920db2d83bee93c4d65e5e38609d129822febf29a27901fb338b35f5c1400`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b839ee11f8d7ce8f6ec8982e (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27356bf8751a4a7bc4d59b7 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-e2684fd2b48b8e51161e92a3 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4026f46c-f4e8-401d-91f0-3dea31141c48","kind":"prohibition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 40: without the distribution network operator's prior written agreement, the height of the cover above a pipe may not be changed (point 1° adds 'so that the required burial depth is respected'), the pipe may not come to lie in a foundation layer or masonry, no hard material may be within 10 cm of a distribution installation, and no other underground installations may be placed lengthwise in the vertical plane above distribution installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27356bf8751a4a7bc4d59b7","quote":"Art. 40. Zonder voorafgaandelijk schriftelijk akkoord van de distributienetbeheerder:"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27356bf8751a4a7bc4d59b7","quote":"mag de hoogte van de dekking boven de leiding niet gewijzigd worden zodat de vereiste ingravingsdiepte wordt gerespecteerd;"},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27356bf8751a4a7bc4d59b7","quote":"mag de leiding niet in een funderingslaag of metselwerk komen te liggen;"},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27356bf8751a4a7bc4d59b7","quote":"mag zich geen enkel hard materiaal bevinden op minder dan 10 centimeter van een distributie-installatie;"},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b27356bf8751a4a7bc4d59b7","quote":"mogen geen andere ondergrondse installaties in de lengterichting in het verticale vlak boven distributie-installaties worden geplaatst."},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"},{"id":"e7","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"Anyone doing works above or near a distribution pipe (no actor is named), such as road, paving and utility contractors.","evidenceIds":["e1"]},"action":{"text":"Obtains the operator's prior written agreement before changing the cover above a pipe, embedding it in a foundation layer or masonry, placing hard material within 10 cm, or laying another underground installation lengthwise directly above it.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Applies also to existing distribution installations (art. 3, third paragraph).","evidenceIds":["e6"]}],"quantities":[{"text":"No hard material within 10 cm of a distribution installation.","evidenceIds":["e4"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","Point 1° reads: 'mag de hoogte van de dekking boven de leiding niet gewijzigd worden zodat de vereiste ingravingsdiepte wordt gerespecteerd'. Read as written, any change of the cover height needs the operator's prior written agreement, the 'zodat' clause stating the aim (keeping the required burial depth); art. 56 (p-c3826fe938dee136c102049e: the third party checks before completing the works that the cover matches the original laying depth) fits that reading. A narrower reading, that only a change breaking the required burial depth needs agreement, is not what the text says and stays an unresolved alternative to be checked against the Gazette text.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","LR5 improvement 2026-12-17: after blind Opus initial review run-lr5-opus-w24-6065-a (package lp-6065cc39a7a6c60e1d6e2785), the title now states point 1° as written (any change of the cover height needs prior written agreement) instead of the narrower reading 'so that the required burial depth is no longer respected', which moved to the limitations as an unresolved alternative; art. 56 added as context. Quotations re-checked against the archived text.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e7"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Art. 40 is original text. For existing installations it applies through Art. 3, third paragraph."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5

- inputSha256: `96ad8b07473ab7f247c21cb19fdbb47d048c52b0bb5810b74519576a9eaf9a0a`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-0c3464775b181ade44ac6133 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-33b46905e0e23fe9659e471c (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-638595a189d93ad5c2c7036a (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5","kind":"obligation","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 48 §§ 1-3 (in force 26 July 2026, also for existing installations): during works a third party (designer, client or contractor working near pipelines) takes all measures needed to prevent damage to distribution installations and their coating, taking account of the operator's information; respects distances to other installations and the operator's backfilling rules; after prior consultation with the operator takes the measures needed for the safety of people and goods, the stability of the installations and continuity of supply; and keeps the installations permanently accessible, with immediate access for the operator in emergencies","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"De derde neemt tijdens de uitvoering van de werken alle nodige maatregelen om schade aan de distributie-installaties te voorkomen, inclusief de bekleding, waarbij die rekening houdt met de informatie ontvangen van de distributienetbeheerder, conform artikel 38."},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"De derde respecteert de afstanden tot andere installaties en past alle maatregelen toe die voortvloeien uit de voorschriften vastgelegd door de distributienetbeheerder voor het aanvullen van sleuven."},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"De derde neemt, na voorafgaandelijk overleg met de distributienetbeheerder, alle maatregelen die nodig zijn om de veiligheid van personen en goederen te waarborgen en om het behoud en de stabiliteit van de distributie-installaties en de continu"},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"De derde zorgt ervoor dat de distributie-installaties van de distributienetbeheerder permanent toegankelijk zijn."},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"In noodsituaties heeft de distributienetbeheerder onmiddellijk toegang. Als de installaties niet toegankelijk kunnen blijven, overlegt de derde voorafgaand met de distributienetbeheerder."},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1,"},{"id":"e7","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;"},{"id":"e8","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"},{"id":"e9","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"A third party (derde): anyone who, as designer, client (bouwheer) or contractor within the meaning of the royal decree of 21 September 1988, draws up a site design, has works carried out or carries them out near pipelines.","evidenceIds":["e6","e7"]},"action":{"text":"Takes all measures needed to prevent damage to the distribution installations including their coating, respects distances and the operator's trench-backfilling rules, and keeps the installations permanently accessible.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Safety, stability and continuity measures are taken after prior consultation with the distribution network operator.","evidenceIds":["e3"]},{"text":"If the installations cannot remain accessible, the third party consults the operator beforehand; in emergencies the operator has immediate access.","evidenceIds":["e5"]},{"text":"Art. 48 applies to existing distribution installations too (art. 3, third paragraph).","evidenceIds":["e8"]}],"timing":[{"text":"During the execution of the works.","evidenceIds":["e1"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","Chapter 8 (arts. 35-58) also requires a KLIP plan request before works (art. 37), no start before the plans are received and trial trenches dug by hand only (art. 42), and immediate reporting of damage (art. 50); those articles were read as context but are outside this batch and not part of this claim.","The \"bijzondere technische bepalingen\" and the operator's backfilling rules referred to are not saved. Flie could hold the plans, the consultation and access arrangements per site as the company's own records; it cannot show compliance.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e9"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Art. 48 is original text. For existing installations it applies through Art. 3, third paragraph."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140

- inputSha256: `e7d847a38d47e756e7a1718bcca0628539613e14f7eec1ad1c54f37dbb01fad8`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-0c3464775b181ade44ac6133 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-33b46905e0e23fe9659e471c (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-638595a189d93ad5c2c7036a (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140","kind":"prohibition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 48 §§ 4-5: a third party must take into account that service pipes and fittings of distribution pipes (siphons, valves, pressure and cathodic-protection measuring points) are not always shown on the plans and may stick out above, beside or below the pipe; using mechanical excavators and other mechanical ground tools, and placing or driving heavy machines, in the immediate vicinity of distribution installations is prohibited where it creates a risk of damage, unless adapted protective devices excluding damage are placed, and the stability of the subsoil of the installations may never be compromised","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"De derde houdt er rekening mee dat dienstleidingen en bepaalde hulpstukken van distributieleidingen, in het bijzonder sifons, afsluiters en meetpunten voor druk of voor kathodische bescherming, niet altijd aangeduid zijn op de plannen en boven, naast of onder de distributieleiding kunnen uitsteken."},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-33b46905e0e23fe9659e471c","quote":"Het gebruik van mechanische graafwerktuigen en ander mechanisch grondgereedschap en de installatie of doorgang van zware machines in de onmiddellijke nabijheid van distributie-installaties is verboden als daardoor een risico op beschadiging ontstaat, tenzij aangepaste beveiligingsinrichtingen zijn geplaatst die beschadiging van de distributie-installaties uitsluiten. De stabiliteit van de ondergrond van de distributie-installaties mag in geen geval in het gedrang komen."},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1,"},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;"},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"A third party (derde): anyone who, as designer, client (bouwheer) or contractor within the meaning of the royal decree of 21 September 1988, draws up a site design, has works carried out or carries them out near pipelines.","evidenceIds":["e3","e4"]},"action":{"text":"Does not use mechanical digging tools or place or drive heavy machines in the immediate vicinity of distribution installations where that creates a risk of damage, and allows for unmapped service pipes and fittings.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies also to existing distribution installations (art. 3, third paragraph).","evidenceIds":["e5"]}],"exceptions":[{"text":"Mechanical tools and heavy machines are allowed if adapted protective devices are placed that exclude damage; subsoil stability may never be compromised.","evidenceIds":["e2"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","Chapter 8 (arts. 35-58) also requires a KLIP plan request before works (art. 37), no start before the plans are received and trial trenches dug by hand only (art. 42), and immediate reporting of damage (art. 50); those articles were read as context but are outside this batch and not part of this claim.","\"Onmiddellijke nabijheid\" is not given a distance in the quoted text. A crew-facing reminder in Flie should quote the operator's instructions and must not present a safe distance of its own.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e6"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Art. 48 is original text. For existing installations it applies through Art. 3, third paragraph."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cbed727d-16b8-4096-800b-7daaf46c9c05

- inputSha256: `334b838978f79b6da6d6c12a0cf09a25d1aba9c4a2feed1f66b6231f9236e4b1`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-e14f8ae50152a6d34e012e5b (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42da6fce47032ba31dc6baf6 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-602b7b54e89056b1af93232d (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbed727d-16b8-4096-800b-7daaf46c9c05","kind":"prohibition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 51: it is prohibited to approach plastic distribution installations with a flame closer than 60 cm without extra thermal protection of the gas installation, or to load the distribution installation from outside; when a pipe is uncovered the third party supports or suspends it with a rubber band between pipe and hanger, following the operator's instructions","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42da6fce47032ba31dc6baf6","quote":"distributie-installaties in kunststof met een vlam op minder dan 60 centimeter te benaderen zonder extra thermische bescherming van de gasinstallatie;"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42da6fce47032ba31dc6baf6","quote":"de distributie-installatie van buitenaf te belasten."},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42da6fce47032ba31dc6baf6","quote":"Als een leiding wordt vrijgegraven, ondersteunt of hangt de derde de leiding op en brengt die een rubberen band aan tussen de buis en de hangbeugel, volgens de instructies van de distributienetbeheerder, om de buis of de bekleding niet te beschadigen."},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42da6fce47032ba31dc6baf6","quote":"Art. 51. Het is verboden:"},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1,"},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;"},{"id":"e7","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"},{"id":"e8","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"Anyone working near distribution installations, and for exposed pipes the third party (designer, client or contractor working near pipelines).","evidenceIds":["e3","e5","e6"]},"action":{"text":"Does not bring a flame within 60 cm of plastic distribution installations without extra thermal protection, does not load the installation from outside, and supports or suspends an uncovered pipe with a rubber band between pipe and hanger.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies also to existing distribution installations (art. 3, third paragraph).","evidenceIds":["e7"]}],"quantities":[{"text":"60 cm minimum distance for a flame near plastic installations without extra thermal protection.","evidenceIds":["e1"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","The operator's instructions for hanging pipes are not saved.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e8"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Art. 51 is original text. For existing installations it applies through Art. 3, third paragraph."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4

- inputSha256: `3f710cf2f4e05bc7a7cb90d78716f95f5fd882d7a770839222afcdc237efd10a`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-renovation-obligation/p-206f4c5b61a9c6a9f64ab63a (cited), flemish-nonresidential-renovation-obligation/p-d0a5296982089445b01b5c63 (cited), flemish-nonresidential-renovation-obligation/p-a9214ca26b4ce482ab2913d6 (context), flemish-nonresidential-renovation-obligation/p-e8925d7d1da59dd9e835164c (context), flemish-nonresidential-renovation-obligation/p-9e9906b1789bf3262c1b895f (cited), flemish-nonresidential-renovation-obligation/p-ed14a6eac1d42ff9215f7963 (context), flemish-energy-decree-2010/p-ee957b3fdd557d6fbe00279c (context), flemish-energy-decree-2010/p-5eb3bef47bdb76d4e93dd815 (cited), flemish-energy-decree-2010/p-2163353dacfe20a89d31ad49 (context), flemish-energy-decree-2010/p-cd898b843bd279c5965ecddd (context), flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (cited), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (context), flemish-energy-decree-2010/p-981f9de02d8dd171f9b4b6a6 (context), flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (cited), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-ministerial-decision/p-8ae631de0c04b79e0bda4e77 (context), flemish-energy-ministerial-decision/p-1ef7dd0038f80793a0e3108f (cited), flemish-energy-ministerial-decision/p-eefd681904ae816f391b5ef3 (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (cited), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (context), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (cited), flemish-energy-decree-2010/p-cb4d0d876dfbd7e6d42cfe18 (context), eu-f-gas-regulation-2024-573/p-258a3ccc8b225649d7285d0b (context), eu-f-gas-regulation-2024-573/p-d913c48680c2349e77097cd7 (cited), eu-f-gas-regulation-2024-573/p-160cd5d4adb7e7af0d138814 (context), eu-f-gas-regulation-2024-573/p-c3e4d624a328da36eeaa672c (context), eu-f-gas-regulation-2024-573/p-ce5093eb65d53d99af67a5de (cited), eu-f-gas-regulation-2024-573/p-66dbe9147cf81e0873727942 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4","kind":"obligation","title":"Energiebesluit art. 9.3.1 §1 (version from 1 September 2026): six-year non-residential renovation measures, assessed at the authentic deed, with distinct individual-unit and whole-building scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-206f4c5b61a9c6a9f64ab63a","quote":"Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen, en een minimaal energielabel behalen. Deze termijn van 6 jaar is ook van toepassing op alle lopende overdrachten sinds 1 januari 2022."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-206f4c5b61a9c6a9f64ab63a","quote":"Als voor dakisolatie de minimale R-waarde van 0,75 m²K/W niet gehaald wordt, moet dakisolatie met een maximale U-waarde van 0,24 W/m²K geplaatst worden."},{"id":"e3","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-206f4c5b61a9c6a9f64ab63a","quote":"Als enkel glas aanwezig is, moet u dat vervangen door beglazing met een maximale U-waarde van 1 W/m²K."},{"id":"e4","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-206f4c5b61a9c6a9f64ab63a","quote":"Alle centrale opwekkers voor ruimteverwarming die ouder zijn dan 15 jaar moeten vervangen worden, tenzij u kunt aantonen dat de installatie aan de minimale installatie-eisen voor renovatie voldoet.\nAls er een aardgasnet aanwezig is in de straat, mag een stookolieketel niet vervangen worden door een nieuwe stookolieketel."},{"id":"e5","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-d0a5296982089445b01b5c63","quote":"Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen."},{"id":"e6","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-d0a5296982089445b01b5c63","quote":"Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden."},{"id":"e7","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-9e9906b1789bf3262c1b895f","quote":"het is vrijgesteld van de verplichtingen rond dakisolatie, beglazing, centrale opwekkers voor ruimteverwarming en koelinstallaties."},{"id":"e8","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-9e9906b1789bf3262c1b895f","quote":"Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.\nTijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :"},{"id":"e10","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-9e9906b1789bf3262c1b895f","quote":"Als het niet-residentieel gebouw een beschermd monument is, stads- of dorpsgezicht, of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed gelden niet alle onderdelen van de renovatieverplichting:"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-d16733db86b5d91cd6bb3562","versionId":"1431031","versionStart":"2022-01-01","quote":"De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."},{"sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid.","id":"e15"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.","id":"e16"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;"},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte"},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."},{"id":"e22","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1ef7dd0038f80793a0e3108f","quote":"Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;"},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-d16733db86b5d91cd6bb3562","versionId":"1431031","versionStart":"2022-01-01","quote":"Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014"},{"id":"e26","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X."},{"id":"e27","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 43 tot en met 47 treden in werking op 1 september 2026."},{"id":"e28","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:"},{"id":"e29","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"1° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen en collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;"},{"id":"e30","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"2° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;"},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau."},{"id":"e32","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"De gebouwen en gebouweenheden, vermeld in het eerste lid, 1° tot 10°, beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat dat betrekking heeft op de nieuwe bestemming van het gebouw of gebouweenheid, en dat slaat op het hele gebouw of gebouweenheid."},{"id":"e33","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d913c48680c2349e77097cd7","quote":"Gefluoreerde broeikasgassen zoals bedoeld in artikel 2, punt A) ( 9 ) — onverzadigde (Chloor) fluorkoolstoffen, gefluoreerde stoffen die worden gebruikt als inhalatie-anesthetica en andere gefluoreerde stoffen"},{"id":"e34","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ce5093eb65d53d99af67a5de","quote":"Bijlage I\nBijlage I\nBijlage II\nBijlage III\nBijlage III\nBijlage IV\nBijlage IV\nBijlage VI"}],"actor":{"text":"The owner, building leaseholder (opstalhouder) or long leaseholder (erfpachter) of a non-residential building or unit acquired by a qualifying transfer; where there are several, the duty rests on each of them (Energiebesluit art. 9.3.3).","evidenceIds":["e11","e24","e9"]},"action":{"text":"Where the qualifying transfer triggers the duty, carry out within six years the applicable roof, glazing, central heating and cooling measures of art. 9.3.1, § 1, first subparagraph, 1° to 4°; replace qualifying cooling installations with installations not using the specified refrigerants.","evidenceIds":["e9","e17","e23","e18","e19","e20","e2","e3","e4","e5"]},"conditions":[{"text":"When not all units of the larger building are transferred or subject to the creation or transfer of the specified real rights, the transferred unit must comply for its individual components only. When the units together form a non-residential building and all are transferred or subject to those rights, all components must comply.","evidenceIds":["e15","e16","e6"]},{"text":"The old heat-generator measure does not apply if it is shown that the space-heating installation meets the minimum installation requirements for renovation of Annex XII (not archived). Where a gas network is present in the street, no new oil boiler may be installed under this replacement measure.","evidenceIds":["e18","e4"]}],"exceptions":[{"text":"Art. 9.3.2: a non-residential building that is a protected monument, part of a protected townscape or listed in the established inventory of architectural heritage is exempt from the obligations of art. 9.3.1, § 1 and § 2, that is from the four measures and also from the new energy performance certificate of § 1 and the label of § 2. (The guidance page names only the four measures.)","evidenceIds":["e13","e10","e7"]},{"text":"Demolition within six years after the qualifying transfer exempts the building (art. 9.3.2). A temporary movable construction not permanently anchored to the ground is exempt under ministerial art. 93/1, made under art. 9.3.2; the guidance's separate two-year wording is not a condition stated in that archived article. Actual classification remains fact-dependent.","evidenceIds":["e12","e14","e22","e8"]},{"text":"Creating or transferring a building right or long lease on the roof of a non-residential building is exempt from art. 9.3.1, not from unrelated duties.","evidenceIds":["e21"]},{"text":"Change of destination (art. 9.3.7, version from 1 September 2026): where a building or unit subject to the renovation obligation changes destination within six years after the date of the authentic deed of the qualifying transfer, other minimum energy performance levels apply in derogation from art. 9.3.1: a non-residential building or unit converted into a single-family house or collective residential building takes the levels of arts. 9.3.4 and 9.3.5 that applied to those dwellings on the date of the deed (1°), one converted into an apartment the levels of arts. 9.3.4 and 9.3.5 for apartments (2°), and one converted into an industrial building or a non-residential agricultural building is subject to no minimum energy performance level (11°). In the cases of 1° to 10° the building or unit also needs, within six years from the deed, a new energy performance certificate for its new destination covering the whole building or unit. Points 3° to 10° (conversions into or between small and large non-residential buildings or units, which refer back to arts. 9.3.1 and 9.3.2 for the new category) and the residential levels of arts. 9.3.4 and 9.3.5 are not stated in this record.","evidenceIds":["e28","e29","e30","e31","e32"]}],"timing":[{"text":"Within six years after the date of execution of the authentic deed of the qualifying sale, exchange, gift, contribution to a legal person in full ownership, or creation or transfer of a building right or long lease, under art. 9.3.1, § 1, in its archived version from 1 September 2026 (the date from which art. 43 of the government decree of 29 May 2026 rewords that article). Which term applies to deeds executed before 1 September 2026 is unknown: the archived Energiebesluit holds no earlier version of art. 9.3.1 and no transitional rule, and the guidance statement that the six-year term also applies to all running transfers since 1 January 2022 is guidance only, not law.","evidenceIds":["e9","e27","e1"]}],"quantities":[{"text":"Roof R below 0.75 m²K/W at the date of the authentic deed triggers insulation with U at most 0.24 W/m²K; existing single glazing is replaced with glazing U at most 1 W/m²K.","evidenceIds":["e17","e23","e2","e3"]},{"text":"Central heat generators and cooling installations older than 15 years at the date of the authentic deed; cooling installations using ozone-depleting refrigerants (as defined in VLAREM II art. 1.1.2) or refrigerants with a GWP of at least 2500, calculated by the method of annexes I, II and IV of Regulation (EU) No 517/2014, must be replaced by installations not using such refrigerants. Regulation 517/2014 was repealed by Regulation (EU) 2024/573, whose art. 37(5) reads references to it according to the correlation table of annex X (annexes I, II and IV of 517/2014 correspond to annexes I, III and VI of 2024/573); the Energiebesluit wording was not updated. The redirected reference covers annexes I, III and VI of Regulation 2024/573 only; substances listed only in annex II of that regulation (unsaturated (chloro)fluorocarbons, fluorinated substances used as inhalation anaesthetics and other fluorinated substances) have no counterpart in the old reference, and whether and how their GWP counts for this measure is unknown.","evidenceIds":["e18","e19","e25","e20","e26","e4","e5","e34","e33"]}],"limitations":["flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.","Context from the Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION): art. 9.3.1 in its archived version from 1 September 2026 (§ 4 likewise) and art. 9.3.3 in its version from 1 January 2022; whether that version is in force unchanged on 9 December 2026 was not verified.","Amending acts: the archived government decree of 29 May 2026 (flemish-energy-climate-amending-decree-2026-05-29), art. 43, rewords the triggering transfers in art. 9.3.1 (sale, exchange, gift or contribution to a legal person instead of notarial transfer) with effect from 1 September 2026 (art. 69); it does not change the term, and its transitional art. 68 does not cover art. 43. The act that introduced the six-year term (art. 9.3.1 was last amended before that by a decree of 12 December 2025, according to art. 43) and any transitional rule for earlier deeds are not archived.","Conflict between guidance pages: the companion page flemish-nonresidential-energy-guidance still says \"binnen de 5 jaar\"; the archived Energiebesluit art. 9.3.1 § 1 says six years. Under AGENTS.md the legal instrument's six years is the default; the guidance is not a source of the value.","For a contractor this is market information on what a client must do; the contractor carries no duty under these passages, and Flie must not tell a client that works satisfy the obligation.","The earlier guidance-only scope and temporary-construction limitation are superseded by direct archived legislative evidence above. Annex XII and the effect of the redirected GWP method on particular refrigerants still require verification; no general contractor obligation or compliance certification.","LR5 improvement 2026-12-16: after the blind Opus initial reviews of package lp-51f56700dad27fb6d14ed164 (sessions run-lr5-opus-w16-51f5-a and -b): limited the timing to deeds under the art. 9.3.1 version from 1 September 2026 and marked earlier deed cohorts unknown, keeping the guidance statement only as guidance (MAJOR AUTHORITY finding of both reviews); added that the duty rests on each of several owners and dropped guidance from the actor evidence; stated the heritage exemption as covering art. 9.3.1, § 1 and § 2 as in art. 9.3.2; added the GWP calculation method and its redirection under Regulation 2024/573, art. 37(5) and annex X; put the binding evidence first throughout.","LR5 improvement 2026-12-16: after the blind Opus final reviews of package lp-67babae5559c7b8e22039ece (sessions run-lr5-opus-w16-g6-fa and -fb): added the change-of-destination derogation of Energiebesluit art. 9.3.7 (version from 1 September 2026, amended by art. 47 of the government decree of 29 May 2026, which enters into force on that date under its art. 69) as an exception (MAJOR EXCEPTIONS finding); noted that substances listed only in annex II of Regulation 2024/573 fall outside the redirected GWP reference and cited the annex X correlation rows (MINOR COVERAGE finding)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e9","e27"],"note":"Start of the present wording of Arts. 9.3.1, 9.3.2 and 9.3.7 of the Flemish Energy Decree of 19 November 2010 (Government Decree of 29 May 2026, Art. 69). An earlier wording applied to earlier deeds; that text and its time limit are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-08082626-9fce-41bd-8e91-6856b2c0cf2d

- inputSha256: `72a61dd48ebedfe17236a930f8f82241af72c048dbe57f37bfffa1bab1348338`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-c9de493660b476f1e0f28881 (context), flemish-notification-acts-decree-2010-07-16/p-87d252e98a0a0254de120405 (cited), flemish-notification-acts-decree-2010-07-16/p-48df904ca5306819c68352e9 (context), flemish-notification-acts-decree-2010-07-16/p-4e2a308ddba84d3b1e4f77d3 (context), flemish-notification-acts-decree-2010-07-16/p-faca9d0c88ea1099bd6b3730 (cited), flemish-notification-acts-decree-2010-07-16/p-3418c190f7df04916ac1757f (context), vcro-codex/p-c803303b139b81db17c3a525 (context), vcro-codex/p-746cd607c17cbc81827eb641 (cited), vcro-codex/p-11d49a63d4fdb15149236381 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08082626-9fce-41bd-8e91-6856b2c0cf2d","kind":"exception","title":"Flemish notification decree of 16 July 2010, art. 5/1 (inserted 2016, amended 2021 and 2025), read with VCRO art. 4.2.2 (version from 1 March 2026): (§ 1) splitting a dwelling or changing the number of housing units in a building is subject to notification instead of a permit if one subordinate unit is created in an existing dwelling, forms one physical whole with the main unit, takes at most one third of the gross floor area, serves to house persons who must leave Fedasil reception, citizens whose home became uninhabitable through unforeseen circumstances, or persons under temporary protection, is temporary (up to six months after temporary protection ends, otherwise at most three years per property) and main and subordinate unit have the same (bare) owner; (§ 2) ending such a split is also subject to notification; the chapter does not apply in the cases of art. 6, and VCRO art. 4.2.2, § 1, allows a notification duty only for temporary acts and never for acts in spatially vulnerable areas other than park areas, so whether art. 5/1 can be used there is unresolved","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"Voor het opsplitsen van een woning of voor het wijzigen in een gebouw van het aantal woongelegenheden die hoofdzakelijk bestemd zijn voor de huisvesting van een gezin of een alleenstaande, ongeacht of het gaat om een eengezinswoning, een etagewoning, een flatgebouw, een studio of een al dan niet gemeubileerde kamer, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:"},{"id":"e2","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"fysiek geheel met de hoofdwooneenheid;"},{"id":"e3","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"derde uit van [2 de brutovloeroppervlakte]2 van de volledige woning;"},{"id":"e4","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"de opvang van Fedasil moeten verlaten;\nb) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;\n[3 c) hetzij personen die tijdelijk beschermd worden met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980"},{"id":"e5","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"voor een periode tot maximaal zes maanden na de be"},{"id":"e6","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"voor een totale duur van maximaal drie jaar per goed]3;"},{"id":"e7","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"de eigendom, of ten minste de blote eigendom, op de hoofd- en de ondergeschikte wooneenheid berust bij dezelfde titularis of titularissen."},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"van het opsplitsen van een woning of het wijzigen in een gebouw van het aantal woongelegenheden, bedoeld in paragraaf 1, is eveneens meldingsplichtig.]1"},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"(3)<BVR 2025-07-18/05, art. 2, 013; Inwerkingtreding : 28-07-2025>"},{"id":"e10","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is."},{"id":"e11","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn,"},{"id":"e12","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook."},{"id":"e13","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-87d252e98a0a0254de120405","quote":"in een bestaande woning wordt"},{"id":"e14","sourceId":"vcro-codex","passageId":"p-746cd607c17cbc81827eb641","versionId":"1510517","versionStart":"2026-03-01","quote":"De meldingsplicht kan alleen ingevoerd worden voor vergunningsplichtige stedenbouwkundige handelingen met een tijdelijk karakter."},{"id":"e15","sourceId":"vcro-codex","passageId":"p-746cd607c17cbc81827eb641","versionId":"1510517","versionStart":"2026-03-01","quote":"De meldingsplicht, vermeld in het eerste lid, kan nooit worden ingevoerd voor handelingen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied."}],"actor":{"text":"Art. 5/1 names no actor: the person who splits the dwelling or changes the number of housing units, or has this done (in practice usually the owner, since main and subordinate unit must have the same owner or bare owner). A contractor carrying out the works is not named; for it the notification only determines whether the works need a permit.","evidenceIds":["e1","e7"]},"action":{"text":"§ 1: files a notification instead of applying for a permit for the split or change. § 2: also files a notification when the split or change is ended.","evidenceIds":["e1","e8"]},"conditions":[{"text":"One subordinate unit is created in an existing dwelling and forms one physical whole with the main unit.","evidenceIds":["e13","e2"]},{"text":"The subordinate unit, shared spaces excluded, takes at most one third of the gross floor area of the whole dwelling.","evidenceIds":["e3"]},{"text":"It houses persons who must leave Fedasil reception, citizens whose home became uninhabitable through unforeseen circumstances, or persons under temporary protection.","evidenceIds":["e4"]},{"text":"Housing is temporary: up to six months after temporary protection ends, or at most three years in total per property for the other groups.","evidenceIds":["e5","e6"]},{"text":"Main and subordinate unit have the same owner or bare owner.","evidenceIds":["e7"]}],"exceptions":[{"text":"Chapter 2 does not apply to acts contrary to planning regulations, spatial implementation plans, plans, subdivision permits or express permit conditions, on parcels with protected monuments (and in protected landscapes, townscapes and archaeological sites), in riparian zones and the 5 m strip along watercourses, or in front of the building line or in the setback zone.","evidenceIds":["e10","e11","e12"]},{"text":"Enabling provision VCRO art. 4.2.2, § 1 (version from 1 March 2026): a notification duty can only be introduced for permit-bound urban-development acts of a temporary character, and never for acts in spatially vulnerable areas (ruimtelijk kwetsbaar gebied), except park areas. Art. 5/1 requires temporary housing, but art. 6 does not name spatially vulnerable areas; no archived text settles whether art. 5/1 still applies to acts there. The VCRO is the higher norm, so the notification route for acts in a spatially vulnerable area other than a park area is at least doubtful and is not stated as available.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Temporary-protection group and duration rules as amended with effect from 28 July 2025.","evidenceIds":["e9"]}],"limitations":["Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates. The extraction replaced section and degree signs and some accented letters with U+FFFD.","Art. 6 (p-faca9d0c88ea1099bd6b3730, outside this batch) was read as context and is assumed to cover art. 5/1 because both stand in chapter 2; the riparian and watercourse exclusion is paraphrased because its quoted text contains replaced characters.","How and to whom the notification is filed now follows the environmental permit rules (art. 7 of this decree was repealed from 23 February 2017), which were not read.","Under VCRO art. 4.2.2, § 2 (version from 1 March 2026), a notification act counts as an environmental permit for urban-development acts for rules in other policy fields than spatial planning, and as prior authorisation to build for art. 4 of the Architect Act of 20 February 1939 unless it concerns only acts that are not built (see lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15). The definition of spatially vulnerable area (VCRO) was not summarised here.","LR5 improvement 2026-12-17: after two blind Opus initial reviews (run-lr5-opus-w24-6065-a and -b, package lp-6065cc39a7a6c60e1d6e2785), added the limits of the enabling VCRO art. 4.2.2, § 1 (version from 1 March 2026: temporary acts only, never in spatially vulnerable areas except park areas) with the open question whether art. 5/1 applies in such areas, stated § 2 (ending the split) as a separate trigger, and replaced the owner-and-contractor actor by the person who carries out or has the split carried out, since art. 5/1 names no actor. Quotations re-checked against the archived texts.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e14","e15"],"note":"Latest start among the parts this record states: Art. 4.2.2 of the Flemish Spatial Planning Code in the version of 1 March 2026. Art. 5/1 of the Decree of 16 July 2010 on notification has its present wording since 28 July 2025 and applied before in an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-25165a94-d2ef-4f27-bdb1-3edc581a73df

- inputSha256: `0aab45730a5d7211442078c86cb059ffe387b8dd619513e98c32178f46ce80b7`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-bfe240e6eb0e8dd0c042764d (context), flemish-notification-acts-decree-2010-07-16/p-375aaa265ac8cf3039dde335 (cited), flemish-notification-acts-decree-2010-07-16/p-4a8fa66210f696033504f717 (context), flemish-notification-acts-decree-2010-07-16/p-7cc1706f1d623f44e2ba8e86 (context), flemish-notification-acts-decree-2010-07-16/p-c9de493660b476f1e0f28881 (cited), flemish-notification-acts-decree-2010-07-16/p-87d252e98a0a0254de120405 (context), flemish-notification-acts-decree-2010-07-16/p-1bbedd8eb09e0228c8e33e59 (context), flemish-notification-acts-decree-2010-07-16/p-d4f28de97ae6a3419dd27906 (cited), flemish-notification-acts-decree-2010-07-16/p-824a84d2c3c8beff0b979212 (cited), flemish-notification-acts-decree-2010-07-16/p-929df028d0619d80fa5ac73a (cited), flemish-notification-acts-decree-2010-07-16/p-41ea66e65c81b14daca68b97 (context), flemish-notification-acts-decree-2010-07-16/p-ffff528a9d91c1b7b359f400 (context), flemish-notification-acts-decree-2010-07-16/p-6810c1a8880974de5042dda3 (cited), flemish-notification-acts-decree-2010-07-16/p-093ff02d7b4c36234c9a8ab6 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5043469aa1680d523713ee2a (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context), flemish-notification-acts-amendment-decree-2026-02-06/p-9577bc8fee6fbbd1487ca55a (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-2a0260a992b8ec440126864a (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-631bd534d3e15baaeb92ee88 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-2cace99cd11983f6afba920a (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-4855c3f73881fb555dd4389d (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-e692e8f95ca8cde8928c88f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25165a94-d2ef-4f27-bdb1-3edc581a73df","kind":"amendment","title":"Flemish Government decree of 6 February 2026 amending the notification decree of 16 July 2010, arts. 1 to 4 (in force 1 March 2026): arts. 2 to 5 and art. 1, 1°, 2° and 4° to 9° of the notification decree are repealed, and acts notified before 1 March 2026 are handled under the procedural rules valid on the date of notification; the report to the government (explanation, not operative text) says that notification is reserved for temporary acts, that the interior, facade and roof works with stability works of old arts. 2 and 3 move to the permit-free acts decree, that the attached annexes of old art. 4 should stay subject to a permit, and that the seaport acts of old art. 5 keep only an exemption; whether given works now need a permit depends on the exemptions of the permit-free acts decree (arts. 2.1 and 3.1 in lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3; arts. 4.1 to 4.3 in lk-c17b50d2-b4b1-440b-9288-16437ee1fc81, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6 and lk-31630df3-35b1-4391-8b50-b49eca2651cb)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-375aaa265ac8cf3039dde335","quote":"<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>"},{"id":"e2","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-c9de493660b476f1e0f28881","quote":"<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>"},{"id":"e3","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-d4f28de97ae6a3419dd27906","quote":"Algemeen principe binnenverbouwingen :\n- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;\n- met stabiliteitswerken : meldingsplichtig."},{"id":"e4","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-824a84d2c3c8beff0b979212","quote":"Algemeen principe verbouwingen van zijgevels en achtergevels en daken :\n- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;\n- met stabiliteitswerken : meldingsplichtig."},{"id":"e5","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-824a84d2c3c8beff0b979212","quote":"Voorwaarde voor de melding is dat het bouwvolume ongewijzigd blijft."},{"id":"e6","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-929df028d0619d80fa5ac73a","quote":"Voor de aan het hoofdgebouw aangebouwde constructies met een ondergeschikt karakter, wordt de vergunningsplicht vervangen door een meldingsplicht."},{"id":"e7","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-929df028d0619d80fa5ac73a","quote":"De totale oppervlakte van alle aangebouwde bijgebouwen blijft beperkt tot 40 m2, dit om te vermijden dat door een cumulatief gebruik van deze regeling, de werken een te grote stedenbouwkundige impact op de omgeving krijgen."},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-6810c1a8880974de5042dda3","quote":"(NOTA : Raadpleging van vroegere versies vanaf 10-09-2010 en tekstbijwerking tot 26-02-2026)"},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-d4f28de97ae6a3419dd27906","quote":"Voor binnenverbouwingen die gepaard gaan met stabiliteitswerken is namelijk de medewerking van een architect noodzakelijk en vereist, waardoor vrijstelling van de vergunningsplicht niet mogelijk is."},{"id":"e10","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-5f68d6e509e12ec7bbdb15f5","versionId":"1539360","versionStart":"2026-03-01","quote":"worden punt 1° en 2° en punt 4° tot en met 9° opgeheven."},{"id":"e11","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"1° artikel 2 tot en met 4;\n2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e12","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e13","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e14","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-9577bc8fee6fbbd1487ca55a","versionId":"1539805","quote":"wordt de melding voorbehouden voor tijdelijke handelingen."},{"id":"e15","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-9577bc8fee6fbbd1487ca55a","versionId":"1539805","quote":"Ze worden bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit."},{"id":"e16","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-2a0260a992b8ec440126864a","versionId":"1539805","quote":"Dit artikel wordt bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit. Er wordt toegevoegd dat de energieprestatiewaarde van het gebouw in kwestie niet mag verslechteren."},{"id":"e17","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-2a0260a992b8ec440126864a","versionId":"1539805","quote":"Om de burgers te beschermen en meer rechtszekerheid te scheppen is het dan ook aangewezen om deze constructies vergunningsplichtig te houden."},{"id":"e18","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-2a0260a992b8ec440126864a","versionId":"1539805","quote":"Omwille van de eenvoud worden dan ook niet langer 2 regelingen voorzien, nl. vrijstellingen & meldingen, maar slechts 1 regeling, een vrijstelling."},{"id":"e24","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-4855c3f73881fb555dd4389d","versionId":"1539356","quote":"De binnenverbouwingen met stabiliteitsaspecten worden dus van het Besluit Meldingen naar het Vrijstellingenbesluit overgeheveld."}],"actor":{"text":"Anyone who would have notified acts under old arts. 2 to 5 of the notification decree: clients (bouwheren) and the contractors working for them who must decide whether renovation, annex or seaport works need a permit, a notification or nothing in Flanders.","evidenceIds":["e11"]},"action":{"text":"Can no longer notify the acts of old arts. 2 to 5 from 1 March 2026; must instead check whether the works fall under an exemption of the permit-free acts decree or need a permit. A notification made before 1 March 2026 is handled under the procedural rules valid on its date.","evidenceIds":["e1","e2","e10","e11","e12","e13"]},"conditions":[{"text":"Repealed from 1 March 2026: arts. 2 to 4, art. 5 (as replaced in 2016) and points 1°, 2° and 4° to 9° of art. 1 of the notification decree of 16 July 2010 (arts. 1 and 2 of the amending decree).","evidenceIds":["e1","e2","e10","e11"]},{"text":"Explanation only (2010 report on the original decree): the repealed categories covered interior works with stability works as subject to notification (without them, exempt); side and rear facade and roof works with stability works as subject to notification if the building volume is unchanged; and attached annexes of subordinate character, all together at most 40 m², as subject to notification. Stability works were then kept out of the exemption because they need an architect.","evidenceIds":["e3","e4","e5","e6","e7","e9"]},{"text":"Explanation only (2026 reports to the government): the works of old arts. 2 and 3 are moved to the permit-free acts decree, with the added condition that the energy performance of the building must not get worse. The operative exemption, and the architect condition added to it from 5 September 2026, are stated in lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3 and not repeated here.","evidenceIds":["e15","e16","e24"]},{"text":"Old art. 4 (attached annexes up to 40 m²): operatively, the repeal ends the notification route. The report says these constructions should stay subject to a permit to protect citizens and give legal certainty; whether a given annex needs a permit depends on whether an exemption of the permit-free acts decree covers it.","evidenceIds":["e11","e17"]},{"text":"Old art. 5 (seaport areas): per the report, only one regime remains, an exemption. The operative exemptions are arts. 4.1 to 4.3 of the permit-free acts decree, read with art. 4.4 (see lk-c17b50d2-b4b1-440b-9288-16437ee1fc81, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6 and lk-31630df3-35b1-4391-8b50-b49eca2651cb).","evidenceIds":["e11","e18"]},{"text":"Explanation only (report): notification is reserved for temporary acts (besides the notification for care housing provided by decree).","evidenceIds":["e14"]}],"timing":[{"text":"In force 1 March 2026 (art. 4); acts notified before that date are handled under the procedural rules valid on the date of notification (art. 3). The archived Justel text of the notification decree is updated to 26 February 2026 and already marks the repeal.","evidenceIds":["e1","e2","e8","e12","e13"]}],"quantities":[{"text":"Old art. 4 (2010 report): attached annexes at most 40 m² in total.","evidenceIds":["e7"]}],"limitations":["LR5 improvement 2026-12-17: split from lk-72979cee-72b3-41bc-a522-72c4120461fc, which two blind Opus initial reviews (run-lr5-opus-w24-6065-a and -b, package lp-6065cc39a7a6c60e1d6e2785) found joined the repeal by the decree of 6 February 2026 with independently amendable rules of the permit-free acts decree (the architect condition of arts. 2.1 and 3.1, 2° and 4°, already held in lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3, and the seaport ceilings of arts. 4.1 to 4.3). This successor keeps the repeal, the transitional rule and the entry into force, with the reports' account of where the acts went marked as explanation; the title no longer states as law that attached annexes 'stay subject to a permit' (only the report says so). Quotations re-checked against the archived texts.","Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates. The extraction replaced section and degree signs and some accented letters with U+FFFD.","The amending decree of 6 February 2026 (flemish-notification-acts-amendment-decree-2026-02-06, Codex Vlaanderen, with its report to the government and Council of State advice 78.591/1) was read in full; its art. 4 also brings arts. 71 and 79 of the decree of 17 May 2024 into force. The report's statements on where the acts went are explanation, not operative text; the operative exemptions are in the permit-free acts decree (flemish-permit-free-acts-decree-2010-07-16-codex) and its amending decree of 6 February 2026. The enabling VCRO art. 4.2.2 in its version from 1 March 2026 (see lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15) limits a notification duty to temporary acts.","The 2010 report (Verslag aan de Vlaamse Regering) explains the original 2010 text and is not itself an operative rule; its VCRO article references (4.2.2 etc.) are to the 2010 Codex. Old art. 5 (seaport areas) is summarised only through the 2026 report and the successor exemptions.","Settles the former open point of this proposition: the forms of the Omgevingsvergunningsbesluit that still quote arts. 2 to 5 of the notification decree (lk-fda7d3ee-533a-48b4-973b-f492ba8f0040, lk-6df7f579-18ba-47c7-9bf9-fb9a8175938c, lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7) print outdated extracts; the repeal by a legal instrument in force is followed. The arts. 4.1 to 4.4 exemptions are not identical to the old seaport notification conditions (for example the forms' fire-load class A statement does not appear in art. 4.3).","For Flie: whether specific works need a permit, a notification or nothing is a question for the client and its architect; Flie may at most record the company's own assessment for a site as unvalidated office data.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e13"],"note":"Start of the amending Decree of 6 February 2026 (Art. 4), which made the repeals. Under Art. 3, acts notified before that date follow the procedural rules valid on the day of notification. The architect condition of 5 September 2026 is only mentioned here; another record states it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-72979cee-72b3-41bc-a522-72c4120461fc","evidenceIds":["e10","e11","e12","e13"],"note":"Atomic successor: the repeal of arts. 2 to 5 and art. 1, 1°, 2° and 4° to 9° of the notification decree, the transitional rule and the entry into force."}]}
```

## lk-2f992102-61ba-4266-8bfb-bc40efab7a5d

- inputSha256: `ae1b5edfe87a49755e9c2f6f02741a8378bff9bfbee78bceef919331aeaf55ed`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-87d252e98a0a0254de120405 (context), flemish-notification-acts-decree-2010-07-16/p-48df904ca5306819c68352e9 (cited), flemish-notification-acts-decree-2010-07-16/p-4e2a308ddba84d3b1e4f77d3 (cited), flemish-notification-acts-decree-2010-07-16/p-faca9d0c88ea1099bd6b3730 (cited), flemish-notification-acts-decree-2010-07-16/p-3418c190f7df04916ac1757f (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f992102-61ba-4266-8bfb-bc40efab7a5d","kind":"exception","title":"Flemish notification decree of 16 July 2010, art. 5/2 (inserted 2016, amended later): temporarily placing movable constructions usable for housing, and movable constructions for related functions, is subject to notification instead of a permit if placed by or for the government to house persons who must leave Fedasil reception, citizens whose home became uninhabitable, or persons under temporary protection; temporarily (up to six months after temporary protection ends, otherwise at most three years on military domain or community-facility areas and two years elsewhere); with a joint area of at most 1000 m² (military or community-facility areas) or 500 m² per property; not in erosion-sensitive or medium flood-risk areas; and at least ten metres from the parcel boundaries; under art. 6 the notification route does not apply to acts contrary to planning rules or express permit conditions, on parcels with protected monuments or in protected landscapes, townscapes or archaeological sites, in a delimited riverbank zone or the 5 m strip along classified watercourses, or in front of the building line or in a setback strip","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"Voor het tijdelijk plaatsen van verplaatsbare constructies die voor bewoning kunnen worden gebruikt en voor het tijdelijk plaatsen van verplaatsbare constructies die aan deze bewoning aanverwante functies herbergen, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"de plaatsing gebeurt door of in opdracht van de overheid met het oog op het huisvesten van:"},{"id":"e3","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"1) drie jaar per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;\n2) twee jaar per goed in alle andere gevallen"},{"id":"e4","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"c) 1000 vierkante meter per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;\nd) 500 vierkante meter per goed in alle andere gevallen;"},{"id":"e5","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"b) een gebied dat erosiegevoelig is;\nc) een gebied met middelgrote kans op overstromingen,"},{"id":"e6","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"de afstand tot de perceelsgrenzen bedraagt minimaal tien meter.]1"},{"id":"e7","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"voor een periode tot maximaal zes maanden na de beëindiging van de tijdelijke bescherming;"},{"id":"e8","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-48df904ca5306819c68352e9","quote":"b) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;"},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is."},{"id":"e10","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn, in voorlopig of definitief beschermde [2 cultuurhistorische]2 landschappen, [1 ...]1 in voorlopig of definitief beschermde stads- en dorpsgezichten, of in voorlopig of definitief beschermde [2 archeologische sites]2."},{"id":"e11","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden in [3 een afgebakende oeverzone als vermeld in [5 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]5]3, noch in de 5 meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen."},{"id":"e12","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook."},{"id":"e13","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-4e2a308ddba84d3b1e4f77d3","quote":"(3)<BVR 2025-07-18/05, art. 3, 013; Inwerkingtreding : 28-07-2025>"},{"id":"e14","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"1° artikel 2 tot en met 4;\n2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e15","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"The government, or whoever places movable housing constructions on its behalf (for example a modular-building contractor).","evidenceIds":["e2"]},"action":{"text":"Files a notification instead of applying for a permit for the temporary placement of movable housing constructions and related constructions.","evidenceIds":["e1"]},"conditions":[{"text":"Placement by or for the government to house the listed groups (persons who must leave Fedasil reception, citizens whose home became uninhabitable, persons under temporary protection).","evidenceIds":["e2","e8"]},{"text":"Temporary: up to six months after temporary protection ends; otherwise at most three years per property on military domain or community-facility areas and two years elsewhere.","evidenceIds":["e7","e3"]},{"text":"Joint area at most 1000 m² per property on military domain or community-facility areas, 500 m² elsewhere.","evidenceIds":["e4"]},{"text":"Not in an erosion-sensitive area or an area with medium flood risk; at least ten metres from the parcel boundaries.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Art. 6, first subparagraph: chapter 2 (which contains art. 5/2) does not apply to acts contrary to the rules of urban-development regulations, spatial implementation plans, plans of aanleg or subdivision permits, or to the express conditions of environmental permits; other applicable regulations continue to apply.","evidenceIds":["e9"]},{"text":"Art. 6, second subparagraph: chapter 2 does not apply to acts on parcels where provisionally or definitively protected monuments are present, or in provisionally or definitively protected cultural-historical landscapes, townscapes or village views, or archaeological sites.","evidenceIds":["e10"]},{"text":"Art. 6, third subparagraph: chapter 2 does not apply to acts carried out in a delimited riverbank zone (art. 1.1.3, § 2, 46°, of the codified integral water policy decree), or in the 5 m strip measured from the top of the bank of classified non-navigable and navigable watercourses.","evidenceIds":["e11"]},{"text":"Art. 6, fourth subparagraph: chapter 2 does not apply to acts carried out in front of the building line or in a setback strip.","evidenceIds":["e12"]}],"timing":[{"text":"Art. 5/2 was inserted from 29 September 2016 and is applied here in its wording after the amendment by the Government decree of 18 July 2025, in force 28 July 2025 (periods of point 2° and the repeal of point 4°, a)). The Government decree of 6 February 2026 (in force 1 March 2026) repealed arts. 2 to 5 of the notification decree but not art. 5/2 or art. 6.","evidenceIds":["e13","e14","e15"]}],"quantities":[{"text":"1000 m² or 500 m² per property; 10 m from the boundaries; two or three years.","evidenceIds":["e3","e4","e6"]}],"limitations":["Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates.","The amendment notes after the article were not all quoted. Point 4°, a) was repealed by the decree of 18 July 2025 (from 28 July 2025); its former wording is not archived and is not covered.","VCRO art. 4.2.2, § 1 (vcro-codex version 1510517, from 1 March 2026, passage p-746cd607c17cbc81827eb641), on which chapter 2 of the notification decree is based, lets the Government introduce a notification duty only for permit-bound acts of a temporary nature and provides that it can never be introduced for acts in a spatially vulnerable area (ruimtelijk kwetsbaar gebied), except park areas. Art. 5/2 itself contains no such area condition; how the decree limit affects a placement in a spatially vulnerable area was not determined and stays unknown.","LR5 improvement 2026-12-17: after the blind Opus initial reviews of package lp-f212e2986609529bfd705505 (sessions run-lr5-opus-w24-f212-a and -b), added the second to fourth subparagraphs of art. 6 (protected heritage, riverbank zone and 5 m watercourse strip, building line and setback strip) as exceptions quoted from the archived Justel text (MAJOR EXCEPTIONS finding of both reviews); stated the version (amendment of 18 July 2025) and that the decree of 6 February 2026 (in force 1 March 2026) repealed arts. 2 to 5 but not arts. 5/2 and 6; extended quote e7 to the full clause of point 2°, a); added the VCRO art. 4.2.2, § 1 limit on notification duties as an unresolved limitation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-notification-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-28","evidenceIds":["e13"],"note":"Start of the present wording of Art. 5/2 of the Flemish Government Decree of 16 July 2010 on notification (Decree of 18 July 2025). An earlier wording applied from 29 September 2016. Art. 6 is older. The repeals of 1 March 2026 that the record mentions do not change Arts. 5/2 and 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7f7d77c8-fafa-42d2-b597-47032ead75c3

- inputSha256: `484cb60539d5904b6fa728b91484efb3a3f30310e5c9f3d4c190dfbdc51127eb`
- dependencyDigests: `{}`
- passages: flemish-notification-acts-decree-2010-07-16/p-4e2a308ddba84d3b1e4f77d3 (context), flemish-notification-acts-decree-2010-07-16/p-faca9d0c88ea1099bd6b3730 (cited), flemish-notification-acts-decree-2010-07-16/p-3418c190f7df04916ac1757f (context), flemish-notification-acts-decree-2010-07-16/p-093ff02d7b4c36234c9a8ab6 (context), flemish-notification-acts-decree-2010-07-16/p-c9b89f04b6eee1ffd0056a26 (cited), flemish-notification-acts-decree-2010-07-16/p-b952af8c5d0b1d0a3afcee09 (cited), flemish-notification-acts-decree-2010-07-16/p-e363e26891ddfb18e9248ee1 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f7d77c8-fafa-42d2-b597-47032ead75c3","kind":"exception","title":"Flemish notification decree of 16 July 2010, art. 6: the notification route of chapter 2 (replacing the permit duty by a notification; since 1 March 2026 only arts. 5/1 and 5/2) does not apply to acts contrary to urban-development regulations, spatial implementation plans, plans of aanleg, subdivision permits or the express conditions of environmental permits (other applicable regulations continuing to apply), to acts on parcels with provisionally or definitively protected monuments or in protected cultural-historical landscapes, townscapes or village views or archaeological sites, to acts in a delimited riverbank zone or the 5 m strip from the top of the bank of classified watercourses, or to acts in front of the building line or in a setback strip","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is."},{"id":"e9","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"(4)<BVR 2015-11-27/29, art. 661, 009; Inwerkingtreding : 23-02-2017>"},{"id":"e10","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn, in voorlopig of definitief beschermde [2 cultuurhistorische]2 landschappen, [1 ...]1 in voorlopig of definitief beschermde stads- en dorpsgezichten, of in voorlopig of definitief beschermde [2 archeologische sites]2."},{"id":"e11","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden in [3 een afgebakende oeverzone als vermeld in [5 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]5]3, noch in de 5 meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen."},{"id":"e12","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook."},{"id":"e13","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-c9b89f04b6eee1ffd0056a26","quote":"HOOFDSTUK 2. - Aanwijzing van meldingsplichtige handelingen met toepassing van artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening"},{"id":"e14","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-b952af8c5d0b1d0a3afcee09","quote":"Art. 2-5, 5/1, 5/2, 6"},{"id":"e15","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"1° artikel 2 tot en met 4;\n2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e16","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e17","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e18","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"(1)<BVR 2013-07-12/34, art. 2, 003; Inwerkingtreding : 01-09-2013>"},{"id":"e19","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"(5)<BVR 2019-04-26/48, art. 94, 010; Inwerkingtreding : 01-01-2019>"},{"id":"e20","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"(2)<BVR 2014-05-16/42, art. 13.1.52, 005; Inwerkingtreding : 01-01-2015>"},{"id":"e21","sourceId":"flemish-notification-acts-decree-2010-07-16","passageId":"p-faca9d0c88ea1099bd6b3730","quote":"(3)<BVR 2015-02-27/14, art. 8, 006; Inwerkingtreding : 01-05-2015>"}],"actor":{"text":"Anyone who would rely on a notification under chapter 2 instead of a permit, such as the owner who splits a dwelling (art. 5/1) or the government, or a contractor placing for it, that places temporary movable housing (art. 5/2).","evidenceIds":["e13","e14"]},"action":{"text":"Cannot rely on the chapter 2 notification route for acts in any of the excluded situations. Art. 6 does not itself say which permit or exemption then applies; that follows from other rules not covered here.","evidenceIds":["e1","e10","e11","e12"]},"conditions":[{"text":"Scope: chapter 2 designates the notification-bound acts under VCRO art. 4.2.2 and comprises arts. 2 to 5, 5/1, 5/2 and 6; arts. 2 to 5 were repealed from 1 March 2026 by the Government decree of 6 February 2026, so art. 6 now governs arts. 5/1 and 5/2.","evidenceIds":["e13","e14","e15","e16"]}],"exceptions":[{"text":"First subparagraph: acts contrary to the rules of urban-development regulations, spatial implementation plans, plans of aanleg or subdivision permits, or to the express conditions of environmental permits; the application of other applicable regulations is preserved.","evidenceIds":["e1"]},{"text":"Second subparagraph: acts on parcels where provisionally or definitively protected monuments are present, or in provisionally or definitively protected cultural-historical landscapes, townscapes or village views, or archaeological sites.","evidenceIds":["e10"]},{"text":"Third subparagraph: acts in a delimited riverbank zone (art. 1.1.3, § 2, 46°, of the codified integral water policy decree), or in the 5 m strip measured from the top of the bank of classified non-navigable and navigable watercourses.","evidenceIds":["e11"]},{"text":"Fourth subparagraph: acts in front of the building line or in a setback strip.","evidenceIds":["e12"]}],"timing":[{"text":"First subparagraph in its wording from 23 February 2017; the other subparagraphs as amended with effect from 1 September 2013, 1 January 2015, 1 May 2015 and 1 January 2019 (amendment notes of the article).","evidenceIds":["e9","e18","e20","e21","e19"]},{"text":"The decree of 6 February 2026 applies from 1 March 2026; acts notified before that date are handled under the procedural rules valid on the date of their notification.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Strip of 5 m from the top of the bank of classified watercourses.","evidenceIds":["e11"]}],"limitations":["Archived Justel text of the Flemish government decree of 16 July 2010 on acts subject to notification (header: in force 1 December 2010, text updated to 26 February 2026; SHA-256 4d3fe1eb…). Passages carry no version dates.","The previous version of this record also quoted the 2010 report to the Flemish Government (passages p-c97c9a9449c0a1db93654e31, p-31d6dcff8396e224d3ce527a, p-41300dd33b0b66c37da2988f, p-812251d85485fa8123cca19a and p-23984652745fb2d09e8027ba) for a list of sectoral regimes that remain applicable and a duty of the client to check conformity with the planning rules. That report is explanatory, not binding, was written for the 2010 versions of the notification and permit-free acts decrees (its comment on art. 6 concerns the original article, replaced from 23 February 2017) and refers to repealed laws; it is no longer cited as law. The binding text says only that the application of other applicable regulations is preserved; which other permits or authorisations a given act needs is not covered. Exemptions from the permit duty are governed by the separate permit-free acts decree, not by art. 6.","The same exclusions are also recorded as exceptions in the records on arts. 5/1 (lk-08082626-9fce-41bd-8e91-6856b2c0cf2d) and 5/2 (lk-2f992102-61ba-4266-8bfb-bc40efab7a5d).","LR5 improvement 2026-12-17: after the blind Opus initial reviews of package lp-f212e2986609529bfd705505 (sessions run-lr5-opus-w24-f212-a and -b), the record is limited to the binding art. 6 (MAJOR AUTHORITY/GUIDANCE_AS_LAW findings of both reviews): the report passages (old evidence e2 to e8) and the client's checking duty and sectoral list drawn from them were removed, the reference to permit exemptions was dropped, the second to fourth subparagraphs were added as exceptions (MAJOR EXCEPTIONS and SCOPE findings), the kind was changed from reference to exception, and the chapter scope after the decree of 6 February 2026 (arts. 2 to 5 repealed from 1 March 2026, transitional rule for earlier notifications) was added.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-notification-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e15","e16"],"note":"Latest start among the parts this record states: the reduced scope of chapter 2, which since the Decree of 6 February 2026 holds only Arts. 5/1 and 5/2. The exclusions of Art. 6 of the Decree of 16 July 2010 on notification have their present wording since 1 January 2019 and applied before to more notifications."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86

- inputSha256: `c39bb4820ac1c1446b0ce25b52ee156e4a23e463b38f027cc031b6a475d0287d`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-d1588154ee4060d3068365af (context), flemish-permit-decree-2014/p-9856e452169670efc4733eea (cited), flemish-permit-decree-2014/p-72c994614513dcb9b281b3f4 (context), flemish-permit-decree-2014/p-f0046b67956f7b92789e26e3 (context), flemish-permit-decree-2014/p-1dd1060a16d434ee26a4d8d2 (cited), flemish-permit-decree-2014/p-0c200269f70319e1d1e85938 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86","kind":"deadline","title":"Environmental Permit Decree art. 32, § 4 (version from 23 February 2024): if the competent authority takes no decision within the set or extended period, the environmental permit is deemed refused; the periods are only indicative (termijnen van orde) where the application results from a change of the classification list requiring an EIA, environmental safety report or appropriate assessment, in which case operation may continue until a final decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-9856e452169670efc4733eea","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§4. Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-9856e452169670efc4733eea","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid, worden de termijnen, vermeld in paragraaf 1, als termijnen van orde beschouwd als de vergunningsaanvraag het gevolg is van een wijziging of aanvulling van de indelingslijst waardoor een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd. In voorkomend geval mag de exploitatie worden voortgezet tot een definitieve beslissing wordt genomen over de vergunningsaanvraag."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-1dd1060a16d434ee26a4d8d2","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:\n1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;\n2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is."}],"actor":{"text":"Applicant for an environmental permit and the competent authority (art. 15).","evidenceIds":["e1","e3"]},"action":{"text":"Silence of the authority beyond the decision period counts as a refusal of the permit, not as a grant.","evidenceIds":["e1"]},"exceptions":[{"text":"For applications caused by a change of the classification list that requires an EIA, safety report or appropriate assessment, the periods are indicative and the operation may continue until a final decision.","evidenceIds":["e2"]}],"timing":[{"text":"Decision period in § 1: 105 days without, 120 days with an advice of an environmental permit commission (as possibly extended under the article).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 32 is shown in its version from 23 February 2024 (Codex version 1495836); § 1 (p-1dd1060a16d434ee26a4d8d2) is outside this batch and cited as context; §§ 2, 3 and 6 to 8 (start of the period, extension) were not read in full. Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 32 (Codex version 1513472 and 1513473) with start date 3000-01-01, which the source notes describe as the publisher's placeholder for a date still to be set; its text was not compared in detail and is not covered here.","Art. 32 is read as governing the ordinary procedure in first instance; the corresponding rules for the simplified procedure and for appeal were not researched here. Special maximum durations for renewable-energy projects (arts. 114/3 to 114/8) apply 'met behoud van de toepassing van artikel 32 en 46'.","For Flie: no permit may be shown as granted because the authority did not answer; a project's permit status is information the company enters.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-23","evidenceIds":["e1","e2","e3"],"note":"Start of the archived version of Art. 32 of the Flemish Decree of 25 April 2014 on the environmental permit. It rests on the publisher's version start; the amending decree and its transitional rules were not checked. An earlier version applied before."},"applicationUntil":{"status":"UNKNOWN","note":"The archive also holds a later version of Art. 32 without a real start date (the publisher shows 1 January 3000), so the end of the present wording is unknown."},"verifiedOn":"2026-12-24"}}
```

## lk-d00297ce-8b00-49bd-b636-0989a40a2161

- inputSha256: `d706f222fa37554d8ae893283f5dae5008cb0ade48485babb2f0ed65da329dff`
- dependencyDigests: `{"lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7": "2cd67f06e8ef251b84ed62f978f7dd4fe374e8cceebef24a961900cf30ffa1b7", "lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c": "f923557d903284114dd1cf673d3ba645974d07a2b35037961803590021ccb2c3"}`
- passages: flemish-permit-decree-2014/p-91bef2037fdc781c4c7f8a9b (context), flemish-permit-decree-2014/p-aaf7a43a8c67347255d1795a (cited), flemish-permit-decree-2014/p-6013a581d810fb30d3308212 (cited), flemish-permit-decree-2014/p-46771a9dc3f2b05ce4723aa3 (context), flemish-permit-decree-2014/p-486431e605800772d58b67e5 (context), flemish-permit-decree-2014/p-61b929ef99b3b85b3066adb3 (cited), flemish-permit-decree-2014/p-2fee2248ac7d0e19526ef05a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d00297ce-8b00-49bd-b636-0989a40a2161","kind":"deadline","title":"Environmental Permit Decree arts. 111 (version from 3 November 2020) and 112: the competent authority checks whether notified acts or an operation are subject to notification and not prohibited, and decides within twenty days if the notification concerns only a third-class operation and within thirty days in other cases, counted from the day after the notification; if no decision is taken and notified in time, the notification is deemed acknowledged; the project may be carried out from the day after service of the acknowledgement (meldingsakte) or after the decision period expires, and the lapse rules of arts. 99 and 101 apply to the acknowledgement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"De bevoegde overheid, vermeld in artikel 107, gaat na of de gemelde handelingen of exploitatie meldingsplichtig zijn of niet verboden zijn bij of krachtens:\n1° artikel 5.4.3, § 3, van het DABM;\n2° artikel 4.2.2, § 1, en artikel 4.2.4 van de VCRO."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"De bevoegde overheid, vermeld in artikel 107, neemt een beslissing over de melding binnen een termijn van:\n1° twintig dagen als de melding louter betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse;\n2° dertig dagen in alle andere gevallen."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"De termijnen, vermeld in het tweede lid, gaan in op de dag na de datum van de melding."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"Als geen beslissing is genomen en ter kennis gebracht aan de persoon die de melding heeft verricht binnen de termijn, vermeld in het tweede lid, wordt de melding geacht te zijn geakteerd."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-6013a581d810fb30d3308212","versionId":"1376589","versionStart":"2020-11-03","quote":"Het project mag worden uitgevoerd of geëxploiteerd de dag na de datum van de betekening van de meldingsakte dan wel de dag na het verstrijken van de beslissingstermijn als de melding geacht wordt te zijn geakteerd."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-6013a581d810fb30d3308212","versionId":"1376589","versionStart":"2020-11-03","quote":"De vervalregeling, vermeld in artikel 99 en 101, is van overeenkomstige toepassing op de meldingsakte."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-61b929ef99b3b85b3066adb3","versionId":"1254650","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"De exploitant van een ingedeelde inrichting of activiteit die meldingsplichtig is geworden door aanvulling of wijziging van de indelingslijst, deelt binnen een termijn van zes maanden te rekenen vanaf de dag na de datum van de inwerkingtreding van die aanvulling of wijziging het bestaan van de exploitatie mee aan de bevoegde overheid, vermeld in artikel 107.\nIn afwijking van artikel 112 mag de exploitatie worden voortgezet."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"Deze overheid stelt de persoon die de melding heeft verricht binnen dezelfde termijn daarvan in kennis."}],"actor":{"text":"Person who made a notification (melding) of urban-development acts or of the operation of a classified installation or activity.","evidenceIds":["e4","e5"]},"action":{"text":"May carry out or operate the notified project only from the day after service of the acknowledgement, or from the day after the decision period expired if the notification is deemed acknowledged.","evidenceIds":["e5"]},"conditions":[{"text":"The competent authority mentioned in art. 107 checks whether the notified acts or operation 'meldingsplichtig zijn of niet verboden zijn' (are subject to notification or are not prohibited) under or by virtue of DABM art. 5.4.3, § 3, or VCRO arts. 4.2.2, § 1, and 4.2.4.","evidenceIds":["e1"]}],"exceptions":[{"text":"An operator whose classified installation or activity became notifiable through an addition to or change of the classification list informs the competent authority mentioned in art. 107 of the existing operation within six months counted from the day after the date of entry into force of that addition or change and, by way of derogation from art. 112, may continue it (art. 110).","evidenceIds":["e7"]}],"timing":[{"text":"Decision within twenty days for a notification concerning only a third-class classified installation or activity, thirty days in all other cases, counted from the day after the notification; the authority informs the notifier within the same period.","evidenceIds":["e2","e3","e8"]},{"text":"Without a decision taken and notified within that period, the notification is deemed acknowledged (geacht te zijn geakteerd).","evidenceIds":["e4"]},{"text":"The lapse rules of arts. 99 and 101 apply to the acknowledgement by analogy (art. 112, second paragraph); this covers the whole lapse regime of those articles, and how each lapse ground and suspension applies to a notification was not researched. The art. 99 lapse grounds are stated in lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c and the art. 101 suspension in lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 111 is shown in its version from 3 November 2020 (Codex version 1376588) and art. 112 in its version from 3 November 2020 (Codex version 1376589, no end date given); art. 112 (p-6013a581d810fb30d3308212) is outside this batch and cited as context. Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 110 (p-61b929ef99b3b85b3066adb3, version from 23 February 2017, with a placeholder future version not covered here) is cited for the one derogation from art. 112 found in the chapter on notifications.","The archive also holds future versions of art. 110 (Codex version 1513573) and art. 111 (Codex version 1513574) with start date 3000-01-01, the publisher's placeholder for a date still to be set. The future art. 111 sets a single thirty-day decision period (no twenty-day period for third-class operations); the future art. 110 lets the operation continue, where applicable, until the notification is acknowledged instead of the present derogation from art. 112. They are not covered here.","Which urban-development acts require a notification instead of a permit is set by the Flemish Government (VCRO art. 4.2.2 as replaced by art. 297 of this decree) and was not researched here (the consolidated VCRO art. 4.2.2, version from 1 March 2026, is stated in lk-d693286c-20be-4ac9-8075-12d1a990b289); the notification-acts decree of 16 July 2010 is in another research batch.","For Flie: a site record could keep the notification date, the acknowledgement date or the computed end of the decision period as company-entered data; Flie must not treat a notification as acknowledged by itself.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the art. 110 exception now states its trigger (six months from the day after entry into force of the change of the classification list) and authority, the check of art. 111 keeps the text's 'or', the duty to inform within the same period is added, the art. 112 analogy is no longer reduced to the two-year start period, and the main differences of the future placeholder versions are stated.","LR5 improvement 2026-12-23: after two Opus final reviews (claude-w25-rev-a and -b), the art. 112, second paragraph, lapse analogy now names the records on arts. 99 and 101 with DEPENDS_ON relationships.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-03","evidenceIds":["e2","e4","e5"],"note":"Start of the archived versions of Arts. 111 and 112 of the Flemish Decree of 25 April 2014 on the environmental permit. It rests on the publisher's version start; the amending decree and its transitional rules were not checked. Art. 110 has its version since 23 February 2017."},"applicationUntil":{"status":"UNKNOWN","note":"The archive also holds a later version of Art. 111 without a real start date (the publisher shows 1 January 3000), so the end of the present wording is unknown."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c","evidenceIds":["e6"],"note":"Art. 112, second paragraph, applies the lapse regime of art. 99, whose lapse grounds are stated in the target, to the acknowledgement by analogy."},{"type":"DEPENDS_ON","target":"lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7","evidenceIds":["e6"],"note":"Art. 112, second paragraph, applies the lapse regime of art. 101, stated in the target, to the acknowledgement by analogy."}]}
```

## lk-05958d50-a124-4502-a274-812a6716cd4c

- inputSha256: `14facb314b1176ee26f577a0a3c4ba807f4d53571d6278c72ccccee05819ab6c`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-b3a030b9950e11441a623c65 (context), flemish-permit-free-acts-decree-2010-07-16/p-605c949c5f9e5c928b77d09d (cited), flemish-permit-free-acts-decree-2010-07-16/p-8e12af729958e11f0e97f1e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05958d50-a124-4502-a274-812a6716cd4c","kind":"exception","title":"Permit-free acts decree art. 12.1, 6° (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed to place telecommunication transmitting and receiving installations on existing lighting poles on public domain, including replacing the poles, if the installation rises no more than five metres above the luminaire or above the existing infrastructure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen met betrekking tot zend- en ontvangstinstallaties voor telecommunicatie :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"6° de plaatsing van installaties op bestaande verlichtingspalen, met inbegrip van de vervanging ervan, op openbaar domein, op voorwaarde dat de installatie niet meer dan vijf meter boven de verlichtingsarmatuur of boven de bestaande infrastructuur uitsteekt;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"(2)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>"}],"actor":{"text":"Telecom operators and the installers placing transmitting and receiving installations.","evidenceIds":["e1"]},"action":{"text":"May place telecom installations on existing lighting poles on public domain, including replacing those poles, without an environmental permit for urban-development acts, within the condition.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The lighting poles are existing and on public domain; the exemption includes their replacement; the installation rises no more than five metres above the luminaire or above the existing infrastructure.","evidenceIds":["e2"]}],"quantities":[{"text":"At most 5 m above the luminaire or the existing infrastructure.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 12.1 from 22 November 2018 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Radiation standards for transmitting antennas (VLAREM II part 6) and any environmental permit for the installation's operation were not researched. Art. 11.9 (no exemption for acts on annex 1 of the EIA decree) is stated for arts. 11.1 to 11.8 only and is not applied to art. 12.1; the general art. 1.5 limit on acts needing an EIA does apply (companion proposition).","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-9eb4fc78-583d-4c17-87bb-2ff364c97ac6, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined nine exemptions of art. 12.1 (items 1° to 9°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 12.1, 6° (on existing lighting poles on public domain). Quotations re-checked against the archived Justel text. The original keeps its text and history.","LR5 improvement 2026-12-24: 'met inbegrip van de vervanging ervan' follows 'bestaande verlichtingspalen' and is read here as including the replacement of the lighting poles; grammatically 'ervan' could also refer to the installations, and the text does not settle which.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e3"],"note":"Start of the present opening words of Art. 12.1 of the Flemish Government Decree of 16 July 2010 on acts that need no permit (Decree of 27 November 2015). Item 6° itself carries no amendment marker, so the exemption already applied before under the older permit name; how the change of name affects older cases is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-9eb4fc78-583d-4c17-87bb-2ff364c97ac6","evidenceIds":["e2"],"note":"Atomic successor: art. 12.1, 6° (on existing lighting poles on public domain)."}]}
```

## lk-066c797f-b3a8-4191-98f5-20db1a5a77a1

- inputSha256: `6433c4aa9787b0943ce85eec458d50db76836b2f06fbe9a4801a779f30aeea36`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c3f15c4b9fc86725c1d9fe40 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-241d78e420519f38a6642a94 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c31a0b43a5a54e9b870430c0 (context), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-066c797f-b3a8-4191-98f5-20db1a5a77a1","kind":"exception","title":"Permit-free acts decree art. 2.1, 8°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed to place non-covered constructions (constructions without building volume at most 1.5 m above ground level) in the side and rear garden, placed at least 1 m from the plot boundary or against an existing party wall, if their total area, including all existing non-covered constructions in side and rear garden, does not exceed 80 m² and the rainwater falling on them is not drained off the property; the overflow of a swimming pool may be connected to the sewer; from 1 March 2026 the item does not cover above-ground parts of heat pumps and air conditioners (item 8°/1 governs those); the acts are carried out entirely within 30 m of the dwelling and not in a spatially vulnerable area other than a park area, with no permit-bound change of function and no change in the number of dwelling units","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"6° niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;"},{"id":"e5","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"5° aan punt 8° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;”;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>\n(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the landscaper or builder placing terraces or other non-covered constructions.","evidenceIds":["e1","e2"]},"action":{"text":"May place non-covered constructions in the side and rear garden without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Non-covered constructions are constructions without building volume whose height is at most 1.5 m above ground level (art. 1.1, 6°).","evidenceIds":["e3"]},{"text":"Placed in the side or rear garden at least 1 m from the plot boundary or against an existing party wall; total area at most 80 m² including all existing non-covered constructions in side and rear garden; rainwater falling on them is not drained off the property; the overflow of a swimming pool may be connected to the sewer.","evidenceIds":["e2","e4"]},{"text":"Carried out entirely within a radius of 30 m of the mainly permitted or deemed-permitted residential dwelling or business dwelling concerned (art. 2.2, 1°).","evidenceIds":["e7"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e9"]}],"exceptions":[{"text":"Not exempt in a spatially vulnerable area, except a park area (art. 2.2, 5°).","evidenceIds":["e8"]},{"text":"Item 8° does not cover the placement of above-ground parts of heat pumps and air conditioners; these are exempt only under art. 2.1, 8°/1 (in the garden, on a façade or on a flat roof, at least two metres from the plot boundary or against an existing party wall; see lk-e489ebb4-2828-40d3-a12a-55dbeb88015f).","evidenceIds":["e4","e5","e10"]}],"timing":[{"text":"The heat-pump and air-conditioner exclusion applies from 1 March 2026 (art. 2, 5°, of the decree of 6 February 2026); the swimming-pool overflow sentence dates from the amendment in force on 24 August 2024, according to the Justel footnotes.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"1.5 m maximum height; 1 m from the plot boundary; 80 m² total; 30 m radius.","evidenceIds":["e3","e2","e7"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 2.1 from 5 September 2026 and of art. 2.2 from 1 March 2026, each with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","'Spatially vulnerable area' (ruimtelijk kwetsbaar gebied) is not defined in art. 1.1 of this decree; the Flemish Spatial Planning Code defines 'ruimtelijk kwetsbare gebieden' in art. 1.1.2, 10°, for the application of that codex (archived vcro-codex, p-cbd7e860d2a5a3d63def2606), and its list includes park areas (parkgebieden). That the decree uses this definition is a reading, not stated in the decree.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 2.1 (items 5° to 11°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 2.1, 8° (non-covered constructions in side and rear garden). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e5","e6","e11"],"note":"Latest start among the parts this record states: the exclusion of heat pumps and air conditioners in Art. 2.1, 8° of the Flemish Government Decree of 16 July 2010 on acts that need no permit (Decree of 6 February 2026). An earlier wording applied before; the rule on the pool overflow applies from 24 August 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-44311a43-16ed-4519-bd6e-ccdd6460d09f","evidenceIds":["e2"],"note":"Atomic successor: art. 2.1, 8° (non-covered constructions in side and rear garden)."}]}
```

## lk-0bff45f5-37b0-44f5-9420-81454ef21e62

- inputSha256: `7ac8c984edfac7554aa9e073a732992cc9a0346198656e1b10a45ac6e293bc32`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-efc534bfca2b33939fbe954b (context), flemish-permit-free-acts-decree-2010-07-16/p-0887e8391b47c67ebce7d3c6 (cited), flemish-permit-free-acts-decree-2010-07-16/p-b71a12493a95ced571d2f1a6 (context), flemish-permit-free-acts-decree-2010-07-16/p-a1b569eaf483168d9cd65c91 (context), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (cited), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bff45f5-37b0-44f5-9420-81454ef21e62","kind":"exception","title":"Permit-free acts decree art. 13.2, second paragraph (inserted from 1 January 2023; Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed for the complete or partial demolition of pavements (verhardingen), provided the pavements are not included in the inventory of architectural heritage established under art. 4.1.1 of the Immovable Heritage Decree of 12 July 2013","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.]4"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"Contractor or owner demolishing the pavement.","evidenceIds":["e1"]},"action":{"text":"May completely or partially demolish pavements without an environmental permit for urban-development acts.","evidenceIds":["e1"]},"conditions":[{"text":"The pavements are not included in the inventory of architectural heritage established under art. 4.1.1 of the Immovable Heritage Decree of 12 July 2013. The four requirements of art. 13.2, first paragraph, do not apply to this exemption.","evidenceIds":["e1"]},{"text":"Art. 1.6, second paragraph: the decree applies to urban-development acts concerning demolition in chapter 13 also where the acts lie in the watercourse strips that art. 1.6, first paragraph, otherwise excludes.","evidenceIds":["e3"]}],"timing":[{"text":"In force since 1 January 2023.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Art. 4.1.1 of the Immovable Heritage Decree (established inventory of architectural heritage) was not read; whether a pavement is inventoried must be checked in the inventory itself.","A demolition can still require other steps not researched here: asbestos inventory and removal rules, a demolition-waste management plan or tracking (Materials Decree, VLAREMA), a notification of works to the social-security services, archaeology and road-occupation permits. This exemption from the urban-development permit is not a permission under heritage, waste or asbestos rules.","Art. 1.6, first paragraph, makes the decree inapplicable to acts wholly or partly in the five-metre strip along classified watercourses or their bed, the easement zone along ditches of general interest or a delimited bank zone; its second paragraph (inserted from 1 January 2023, amended from 1 January 2025) makes the decree applicable in derogation to urban-development acts concerning demolition in chapter 13, so this chapter 13 exemption is not excluded in those strips (p-413f6dff82de3eb96e2d2524).","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","Art. 13.1 is in lk-157f3d82-019d-4e3e-af49-f944c8683f3c; the complete demolition of free-standing structures (art. 13.2, first paragraph) is in lk-074fa834-efef-4f51-ada5-749c9b279c7e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5, which blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8b87a5b6375810d5dfcfca4e) and a GPT-6.2 review (gpt62-lr7c-20261220-1723) found joined three independent exemptions of chapter 13; this record states the pavement sentence of art. 13.2 (second paragraph). Added the art. 1.6 water-strip derogation for chapter 13 demolitions. Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e4","e2"],"note":"Latest start among the parts this record states: the present wording of Art. 1.6, second paragraph of the Flemish Government Decree of 16 July 2010 on acts that need no permit (Decree of 7 June 2024). The exemption for pavements in Art. 13.2, second paragraph, itself applies from 1 January 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5","evidenceIds":["e1"],"note":"Atomic successor of the compound chapter 13 demolition record: art. 13.2, second paragraph (pavements)."}]}
```

## lk-157f3d82-019d-4e3e-af49-f944c8683f3c

- inputSha256: `5b0c58945f2ab1761a47ee9a48c8fef5cdcff2ffb6bfa778f207b5d1d1ac2e59`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-a3775510372d460760d7d5e1 (context), flemish-permit-free-acts-decree-2010-07-16/p-efc534bfca2b33939fbe954b (cited), flemish-permit-free-acts-decree-2010-07-16/p-0887e8391b47c67ebce7d3c6 (context), flemish-permit-free-acts-decree-2010-07-16/p-a1b569eaf483168d9cd65c91 (context), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (cited), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-157f3d82-019d-4e3e-af49-f944c8683f3c","kind":"exception","title":"Permit-free acts decree art. 13.1 (Justel text updated to 26 November 2026; wording from 23 February 2017): no environmental permit for urban-development acts is needed for demolishing or removing installations or constructions that fall under the provisions of the decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-efc534bfca2b33939fbe954b","quote":"is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-efc534bfca2b33939fbe954b","quote":"(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"Anyone demolishing or removing such an installation or construction, such as a demolition contractor or the owner ordering the work.","evidenceIds":["e1"]},"action":{"text":"May demolish or remove installations or constructions that fall under the provisions of the decree without an environmental permit for urban-development acts.","evidenceIds":["e1"]},"conditions":[{"text":"The installation or construction is one that falls under the provisions of the decree ('die vallen onder de bepalingen van dit besluit'); art. 13.1 sets no further requirement of its own. The four requirements of art. 13.2, first paragraph, do not apply to this exemption.","evidenceIds":["e1"]},{"text":"Art. 1.6, second paragraph: the decree applies to urban-development acts concerning demolition in chapter 13 also where the acts lie in the watercourse strips that art. 1.6, first paragraph, otherwise excludes.","evidenceIds":["e3"]}],"timing":[{"text":"Current wording (environmental permit for urban-development acts) in force since 23 February 2017.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Which installations or constructions 'fall under the provisions of this decree' in a given case was not researched; the record does not say that every exempt placement can also be demolished without other steps.","A demolition can still require other steps not researched here: asbestos inventory and removal rules, a demolition-waste management plan or tracking (Materials Decree, VLAREMA), a notification of works to the social-security services, archaeology and road-occupation permits. This exemption from the urban-development permit is not a permission under heritage, waste or asbestos rules.","Art. 1.6, first paragraph, makes the decree inapplicable to acts wholly or partly in the five-metre strip along classified watercourses or their bed, the easement zone along ditches of general interest or a delimited bank zone; its second paragraph (inserted from 1 January 2023, amended from 1 January 2025) makes the decree applicable in derogation to urban-development acts concerning demolition in chapter 13, so this chapter 13 exemption is not excluded in those strips (p-413f6dff82de3eb96e2d2524).","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","The complete demolition of free-standing structures (art. 13.2, first paragraph) is in lk-074fa834-efef-4f51-ada5-749c9b279c7e; the demolition of pavements (art. 13.2, second paragraph) is in lk-0bff45f5-37b0-44f5-9420-81454ef21e62. Art. 13.3 (pylons and masts) is a separate exemption not stated here.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5, which blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8b87a5b6375810d5dfcfca4e) and a GPT-6.2 review (gpt62-lr7c-20261220-1723) found joined three independent exemptions of chapter 13; this record states art. 13.1. Added the art. 1.6 water-strip derogation for chapter 13 demolitions. Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e4","e2"],"note":"Latest start among the parts this record states: the present wording of Art. 1.6, second paragraph of the Flemish Government Decree of 16 July 2010 on acts that need no permit (Decree of 7 June 2024). The exemption of Art. 13.1 itself has its present wording since 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5","evidenceIds":["e1"],"note":"Atomic successor of the compound chapter 13 demolition record: art. 13.1."}]}
```

## lk-22df8b82-6cba-4e30-8224-e28cde55b19d

- inputSha256: `8531537afc19c4c985adb772f3c1c5e1c143ad310457d1633d88e9575992bda2`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-d9a609972057f6d38647bd17 (context), flemish-permit-free-acts-decree-2010-07-16/p-768bbeec3c015f9fc1e3feaf (cited), flemish-permit-free-acts-decree-2010-07-16/p-d8980cd901f08830c10c119d (cited), flemish-permit-free-acts-decree-2010-07-16/p-5b36c2d9b6f1ccd35642071a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22df8b82-6cba-4e30-8224-e28cde55b19d","kind":"exception","title":"Permit-free acts decree art. 10, 13° (Justel text updated to 26 November 2026): on public domain, or land that will belong to it after the works, no environmental permit for urban-development acts is needed to place electric charging infrastructure, except buildings; this item applies from 1 January 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"is niet nodig voor de uitvoering van de volgende handelingen op openbaar domein of op een terrein dat na de handelingen tot het openbaar domein zal behoren :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"[5 13° de plaatsing van elektrische laadinfrastructuur, met uitzondering van gebouwen;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d8980cd901f08830c10c119d","quote":"(5)<BVR 2024-06-07/26, art. 17, 021; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"Road, utility and civil-engineering contractors and the public managers on whose behalf they work on public domain.","evidenceIds":["e1"]},"action":{"text":"May carry out the works of this item on public domain or on land that will belong to the public domain after the works without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The works take place on public domain or on land that will belong to the public domain after the works.","evidenceIds":["e1"]}],"exceptions":[{"text":"Buildings are not covered.","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel footnotes, item 13° dates from the amendment marked (5), in force on 1 January 2025.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 10 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Works on public domain also need the road manager's permission and coordination (for example GIPOD and municipal road-works rules), which this exemption does not replace; not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined eleven exemptions of art. 10 (items 1° to 6°, 8° and 13° to 16°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 10, 13° (electric charging infrastructure). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e3"],"note":"Start of Art. 10, 13° of the Flemish Government Decree of 16 July 2010 on acts that need no permit, added by the Decree of 7 June 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93","evidenceIds":["e2"],"note":"Atomic successor: art. 10, 13° (electric charging infrastructure)."}]}
```

## lk-23bf2424-fccd-4e23-bda0-f369868a4e62

- inputSha256: `cd509b409c172b67da82b20e871ec1adf787ca0c61c88a2fb8a2e929293291d0`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23bf2424-fccd-4e23-bda0-f369868a4e62","kind":"exception","title":"Permit-free acts decree art. 2.1, 6°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed for gates and open fences (fences of wire or wire mesh) up to two metres high; art. 2.2, 1°, does not name item 6° in its 30 m radius list; no permit-bound change of function is made and the number of dwelling units stays unchanged","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"8° open afsluiting : afsluiting in draad of draadgaas;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the landscaper or builder placing the fence or gate.","evidenceIds":["e1","e2"]},"action":{"text":"May place gates and open fences up to two metres high without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Gates and open fences up to two metres high; item 6° names no garden part.","evidenceIds":["e2"]},{"text":"An open fence is a fence of wire or wire mesh (art. 1.1, 8°).","evidenceIds":["e5"]},{"text":"The 30 m radius of art. 2.2, 1°, lists items 1° to 5°, 8° to 9°, 11° to 14° and 16° of art. 2.1 and does not name item 6°.","evidenceIds":["e3"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e4"]}],"timing":[{"text":"According to the Justel footnotes, the wording of item 6° dates from the amendment marked (2), art. 6 of the Flemish Government decree of 15 July 2016 (BVR 2016-07-15/42), in force on 29 September 2016.","evidenceIds":["e2","e6"]}],"quantities":[{"text":"Two metres high.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 2.1 from 5 September 2026 and of art. 2.2 from 1 March 2026, each with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-24: split from lk-21e600f4-8555-4b25-b593-7dc30712ca3a, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a3e832f6bd45509df9e81ed2) both found joined separately listed items of the article with distinct triggers and conditions (ATOMICITY). This record states art. 2.1, 6° (gates and open fences) only. Quotations re-checked against the archived Justel text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e7"],"note":"Latest start among the parts this record states: the list of items in Art. 2.2, 1° of the Flemish Government Decree of 16 July 2010 on acts that need no permit, changed by the Decree of 6 February 2026. Item 6° of Art. 2.1 is older, and the words on mainly permitted dwellings apply from 24 August 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-21e600f4-8555-4b25-b593-7dc30712ca3a","evidenceIds":["e2"],"note":"Atomic successor: art. 2.1, 6° (gates and open fences)."}]}
```

## lk-37266f26-5470-481e-8120-7c63d2521295

- inputSha256: `ec7635cba466542ee2d1daca2cf5cb868d41c4a599ea0a5542ad3fcf72b94dc3`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-d9a609972057f6d38647bd17 (context), flemish-permit-free-acts-decree-2010-07-16/p-768bbeec3c015f9fc1e3feaf (cited), flemish-permit-free-acts-decree-2010-07-16/p-d8980cd901f08830c10c119d (cited), flemish-permit-free-acts-decree-2010-07-16/p-5b36c2d9b6f1ccd35642071a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37266f26-5470-481e-8120-7c63d2521295","kind":"exception","title":"Permit-free acts decree art. 10, 6° (Justel text updated to 26 November 2026): on public domain, or land that will belong to it after the works, no environmental permit for urban-development acts is needed to build covered cycle sheds with a total area of at most 100 m² and a height of at most 5 m, if the rainwater falling on them infiltrates into the soil on site; this item applies in this wording from 1 March 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"is niet nodig voor de uitvoering van de volgende handelingen op openbaar domein of op een terrein dat na de handelingen tot het openbaar domein zal behoren :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"6° [6 de aanleg van overdekte fietsenstallingen met een totale maximale oppervlakte van 100 vierkante meter en een maximale hoogte van 5 meter, op voorwaarde dat het hemelwater dat erop valt, ter plaatse in de bodem infiltreert]6;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d8980cd901f08830c10c119d","quote":"(6)<BVR 2026-02-06/03, art. 20, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Art. 10 names no actor: whoever carries out the act on public domain or on land that will belong to the public domain after the works, for example the public manager, a developer laying out land that will be transferred to the public domain, or their contractors.","evidenceIds":["e1"]},"action":{"text":"May carry out the works of this item on public domain or on land that will belong to the public domain after the works without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The works take place on public domain or on land that will belong to the public domain after the works.","evidenceIds":["e1"]},{"text":"Total area at most 100 m², height at most 5 m, and the rainwater falling on the sheds infiltrates into the soil on site.","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel footnotes, the wording of item 6° dates from art. 20 of the decree of 6 February 2026 (marked (6)), in force on 1 March 2026.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"At most 100 m² in total and 5 m high.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 10 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Works on public domain also need the road manager's permission and coordination (for example GIPOD and municipal road-works rules), which this exemption does not replace; not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","Rainwater Regulation 2023 (Flemish Government decree establishing a regional urban-development regulation on rainwater, citation title 'de Hemelwaterverordening van 2023'), art. 4, last paragraph (archived Codex text, passage p-ee8b8648599b4ed5b6bd6ebb): acts on public domain that are fully exempt from a permit under art. 10 of this decree fall outside that regulation and are carried out in accordance with the ministerial decree of 20 August 2012 establishing a code of good practice for the design and construction of sewer systems; see the companion proposition lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644. That paragraph names public domain only; the requirements of the 2012 code are not stated in this record.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined eleven exemptions of art. 10 (items 1° to 6°, 8° and 13° to 16°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 10, 6° (covered cycle sheds). Quotations re-checked against the archived Justel text. The original keeps its text and history.","LR5 improvement 2026-12-24: the actor text no longer narrows art. 10 to road, utility and civil-engineering contractors and public managers, because the article names no actor (blind Opus initial review claude-w25-rev-b, package lp-84e1325481b18ad24ed2b75a).","LR5 improvement 2026-12-24: added the cross-reference to art. 4, last paragraph, of the Rainwater Regulation 2023 (blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b, package lp-84e1325481b18ad24ed2b75a), checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e3"],"note":"Start of the present wording of Art. 10, 6° of the Flemish Government Decree of 16 July 2010 on acts that need no permit (Decree of 6 February 2026). An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93","evidenceIds":["e2"],"note":"Atomic successor: art. 10, 6° (covered cycle sheds)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b18340795e56ad625a163684 (context by lk-3815d626-9f17-492c-8b30-f806dd52f618, lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
e) een langdurige onderbreking van de aardgastoevoer naar een groot aantal distributienetgebruikers;
f) beschadiging van een middendrukleiding, categorie C, met lekkage tot gevolg;
g) verontrusting van de publieke opinie;
h) elke andere gebeurtenis waarover de distributienetbeheerder het nuttig acht om de toezichthouders te informeren;
16° incident: een ongewenste gebeurtenis met betrekking tot een distributie-installatie;
17° KLIP: het Kabel en Leiding Informatie Portaal, vermeld in artikel 2, § 1, 1°, van het KLIP-decreet van 14 maart 2008;
18° kunstwerk: een door de mens vervaardigd bouwwerk waarvan bewoning niet de hoofdfunctie is;
19° lagedrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk geen honderd mbar overschrijdt;
20° leiding: het deel van een distributie-installatie dat bestemd is voor de distributie van aardgas, met inbegrip van zowel de distributieleiding als de dienstleiding;
21° maximale bedrijfsdruk: de maximumdruk waarbij een systeem onder normale bedrijfsvoorwaarden continu uitgebaat kan worden;
22° middendrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk meer dan honderd mbar bedraagt zonder zestien bar te overschrijden;
23° middendrukleiding, categorie C: leiding waarvan de maximale bedrijfsdruk meer dan vijf bar bedraagt zonder zestien bar te overschrijden;
24° nieuwe distributie-installatie: het geheel of een deel van een distributie-installatie ontworpen vanaf de inwerkingtreding van dit besluit;
25° normale bedrijfsvoorwaarden: de afwezigheid van storing in enig apparaat of in enig regelsysteem;
26° noodplan: het noodplan, vermeld in artikel 70;
27° station: een installatie waarvan de belangrijkste functie het regelen van het debiet of de druk, het meten, het verwerken of het beheren van de stromen is;
28° toezichthouders: de personen, vermeld in artikel 16.1.3, § 3, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
29° werken: werken die onder, op of boven domeingoederen of private goederen worden uitgevoerd en distributie-installaties kunnen schaden.
Afdeling 2. - Toepassingsgebied
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-42ee725443127d536fc8cda7 (cited by lk-3815d626-9f17-492c-8b30-f806dd52f618, lk-4026f46c-f4e8-401d-91f0-3dea31141c48, lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 3. Dit besluit is van toepassing op de volgende installaties:
1° nieuwe distributie-installaties;
2° uitbreidingen en volledige verplaatsingen over een lengte van meer dan 100 meter van bestaande distributie-installaties vanaf deze zijn ontworpen na de inwerkingtreding van dit besluit.
De herstellingen, de aanpassingen die geen uitbreidingen of geen volledige verplaatsingen over een lengte van meer dan 100 meter zijn en de vervangingen die vergelijkbaar zijn met herstellingen van de bestaande distributie-installaties mogen worden uitgevoerd hetzij in overeenstemming met dit besluit, hetzij in overeenstemming met de reglementaire voorschriften die van kracht waren op het ogenblik van de aanleg van die installaties. Bij het maken van deze afweging zal de distributienetbeheerder in de mate van het mogelijke de bepalingen van dit besluit toepassen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-d5d4db045e2f51231c3d332d (cited by lk-3815d626-9f17-492c-8b30-f806dd52f618, lk-4026f46c-f4e8-401d-91f0-3dea31141c48, lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75, 1° tot en met 3°. Artikel 64 en 65 zijn van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de plannen en technische documenten. Artikel 66 is van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de vermelde gegevens.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b27e7678ad765cd40414439f (cited by lk-3815d626-9f17-492c-8b30-f806dd52f618, lk-4026f46c-f4e8-401d-91f0-3dea31141c48, lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 4. Dit besluit is van toepassing op de volgende personen:
1° de distributienetbeheerder;
2° elke natuurlijke of rechtspersoon die werken in de nabijheid van distributie-installaties wil aanvatten;
3° elke natuurlijke of rechtspersoon die belast is met toezicht op werken in de nabijheid van distributie-installaties.
HOOFDSTUK 2. - Technische kenmerken van het aardgasdistributienet
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-aac9b92b494f580bde582114 (context by lk-3815d626-9f17-492c-8b30-f806dd52f618, lk-4026f46c-f4e8-401d-91f0-3dea31141c48, lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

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
Dossiernummer : 2026052909
Naar boven
Naar boven
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-c518a591c8b56810a9595ca2 (cited by lk-3815d626-9f17-492c-8b30-f806dd52f618, lk-4026f46c-f4e8-401d-91f0-3dea31141c48, lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Titel
2026005281
29 MEI 2026. - Besluit van de Vlaamse Regering tot regeling van de veiligheidsmaatregelen bij de oprichting en exploitatie van aardgasdistributie-installaties en bij werken in de nabijheid van die installaties
Bron: Vlaamse Overheid
Publicatie: 16 juli 2026
Nummer: 2026005281
bladzijde: 38375
Dossiernummer: 2026-05-29/09
Inwerkingtreding : 26 juli 2026
Deze tekst wijzigt de volgende tekst:
1971062803
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a20f3de007063811cddb9c42 (context by lk-3815d626-9f17-492c-8b30-f806dd52f618, lk-4026f46c-f4e8-401d-91f0-3dea31141c48, lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities en toepassingsgebied
Afdeling 1. - Definities
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-38fe775b0cd9732b29a3125f (context by lk-3815d626-9f17-492c-8b30-f806dd52f618)

```text
Art. 77. Het koninklijk besluit van 28 juni 1971 betreffende de te nemen veiligheidsmaatregelen bij de oprichting en bij de exploitatie van installaties voor gasdistributie door middel van leidingen wordt opgeheven.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a3bff387588df5961ecfb7b0 (cited by lk-3815d626-9f17-492c-8b30-f806dd52f618)

```text
Art. 78. Met behoud van de toepassing van artikel 3, derde lid, zijn de artikelen 14 tot en met 16, 18 en 27 tot en met 36 van toepassing op bestaande distributie-installaties die zijn ontworpen voor de inwerkingtreding van dit besluit maar waarvan de aanlegwerkzaamheden aanvatten of doorlopen na de inwerkingtreding.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-966b31c11fef46ab03b7c58d (context by lk-3815d626-9f17-492c-8b30-f806dd52f618)

```text
Art. 79. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor de omgeving en de natuur, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-01233bf118514cf0908e1b92 (context by lk-3815d626-9f17-492c-8b30-f806dd52f618)

```text
Art. 5. De distributienetbeheerder ontwerpt het aardgasdistributienet overeenkomstig de voorwaarden in de bijzondere technische bepalingen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b839ee11f8d7ce8f6ec8982e (context by lk-4026f46c-f4e8-401d-91f0-3dea31141c48)

```text
Art. 39. Als de derde, ondanks de voorgeschreven maatregelen, oordeelt dat er een verhoogd risico blijft bestaan voor het aardgasdistributienet door de geplande werken, informeert die de distributienetbeheerder daarover zo snel mogelijk.
De distributienetbeheerder deelt de derde zo snel mogelijk schriftelijk of tijdens een overleg mee of er bijkomende maatregelen nodig zijn. Die maatregelen kunnen betrekking hebben op:
1° de organisatie van het toezicht op de werf in overleg met de veiligheidscoördinator tijdens de uitvoering van de werken;
2° het verplaatsen of vervangen van de distributie-installaties;
3° het plaatsen van bijkomende beschermingen;
4° het uitstellen van de werken.
De derde neemt de maatregelen die de distributienetbeheerder heeft opgelegd.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b27356bf8751a4a7bc4d59b7 (cited by lk-4026f46c-f4e8-401d-91f0-3dea31141c48)

```text
Art. 40. Zonder voorafgaandelijk schriftelijk akkoord van de distributienetbeheerder:
1° mag de hoogte van de dekking boven de leiding niet gewijzigd worden zodat de vereiste ingravingsdiepte wordt gerespecteerd;
2° mag de leiding niet in een funderingslaag of metselwerk komen te liggen;
3° mag zich geen enkel hard materiaal bevinden op minder dan 10 centimeter van een distributie-installatie;
4° mogen geen andere ondergrondse installaties in de lengterichting in het verticale vlak boven distributie-installaties worden geplaatst.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-e2684fd2b48b8e51161e92a3 (context by lk-4026f46c-f4e8-401d-91f0-3dea31141c48)

```text
Art. 41. Er worden geen bouwwerken boven een distributie-installatie geplaatst.
De werken in de nabijheid van een distributie-installatie mogen de distributienetbeheerder niet verhinderen onderhoud uit te voeren op het aardgasdistributienet of toegang te hebben tot distributie-installaties bij latere uitvoering van werken aan leidingen.
Afdeling 2. - Maatregelen bij het opstarten van en tijdens de werken
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-0c3464775b181ade44ac6133 (context by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140)

```text
Art. 47. Voordat de derde de proefsleuven graaft om distributie-installaties te lokaliseren of tijdens de uitvoering van grondwerken, brengt de derde het betrokken personeel op de hoogte van de maatregelen, vermeld in dit hoofdstuk, en van alle informatiedocumenten waarover de derde beschikt.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-33b46905e0e23fe9659e471c (cited by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140)

```text
Art. 48. § 1. De derde neemt tijdens de uitvoering van de werken alle nodige maatregelen om schade aan de distributie-installaties te voorkomen, inclusief de bekleding, waarbij die rekening houdt met de informatie ontvangen van de distributienetbeheerder, conform artikel 38.
§ 2. De derde respecteert de afstanden tot andere installaties en past alle maatregelen toe die voortvloeien uit de voorschriften vastgelegd door de distributienetbeheerder voor het aanvullen van sleuven.
De derde neemt, na voorafgaandelijk overleg met de distributienetbeheerder, alle maatregelen die nodig zijn om de veiligheid van personen en goederen te waarborgen en om het behoud en de stabiliteit van de distributie-installaties en de continuïteit van de gasbevoorrading, zowel op korte als op lange termijn, niet in het gedrang te brengen.
§ 3. De derde zorgt ervoor dat de distributie-installaties van de distributienetbeheerder permanent toegankelijk zijn.
De werken uitgevoerd door een derde mogen de distributienetbeheerder niet verhinderen toegang te hebben tot de distributie-installaties binnen een redelijke termijn en voor een redelijke duur. In noodsituaties heeft de distributienetbeheerder onmiddellijk toegang. Als de installaties niet toegankelijk kunnen blijven, overlegt de derde voorafgaand met de distributienetbeheerder.
§ 4. De derde houdt er rekening mee dat dienstleidingen en bepaalde hulpstukken van distributieleidingen, in het bijzonder sifons, afsluiters en meetpunten voor druk of voor kathodische bescherming, niet altijd aangeduid zijn op de plannen en boven, naast of onder de distributieleiding kunnen uitsteken.
§ 5. Het gebruik van mechanische graafwerktuigen en ander mechanisch grondgereedschap en de installatie of doorgang van zware machines in de onmiddellijke nabijheid van distributie-installaties is verboden als daardoor een risico op beschadiging ontstaat, tenzij aangepaste beveiligingsinrichtingen zijn geplaatst die beschadiging van de distributie-installaties uitsluiten. De stabiliteit van de ondergrond van de distributie-installaties mag in geen geval in het gedrang komen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-638595a189d93ad5c2c7036a (context by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140)

```text
Art. 49. Als de distributie-installatie beschadigd dreigt te worden door een terreinverzakking, neemt de derde gepaste maatregelen en brengt die onmiddellijk de distributienetbeheerder op de hoogte.
Als de distributie-installatie gevaar loopt beschadigd te worden door latere verzakkingen, stabiliseert de derde de onderliggende aarde.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b8749ff0e5f6ca8552a7fcab (context by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Artikel 1. Dit besluit wordt aangehaald als: de Veiligheidscode Aardgasdistributie van 2026.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-63b97ce200a8237d7528ffbd (cited by lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° aansluiting: de dienstleiding en de meter;
2° aansluitingspunt: de fysieke plaats van het punt waar de aansluiting is verbonden met de aardgasdistributieleiding of de verdeelleiding van het gesloten distributienet voor aardgas;
3° bedrijfsdruk: de druk van het aardgasdistributienet onder normale bedrijfsvoorwaarden, die altijd lager dan of gelijk aan de maximale bedrijfsdruk is;
4° bestaande distributie-installatie: het geheel of een deel van een distributie-installatie dat in gebruik genomen of ontworpen is vóór de inwerkingtreding van deze veiligheidscode;
5° bijzondere technische bepalingen: de bijzondere technische bepalingen, vermeld in artikel 75 van dit besluit;
6° binneninstallatie: de leiding met toebehoren na de meter;
7° componenten: constructie-elementen van een distributie-installatie;
8° derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1, 2° tot en met 4°, van het koninklijk besluit van 21 september 1988 betreffende de voorschriften en de verplichtingen van raadpleging en informatie bij het uitvoeren van werken in de nabijheid van installaties van vervoer van gasachtige en andere produkten door middel van leidingen, een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;
9° dienstleiding: de leiding die de verbinding vormt tussen de distributieleiding, vanaf het aansluitingspunt, en de meter;
10° distributie-installatie: de leidingen, de stations, de opslagmiddelen, de gebouwen, de machines, en in het algemeen, alle toestellen en elementen die nodig zijn voor de aardgasdistributie;
11° distributieleiding: de leiding gelegen tussen de stations en de dienstleiding;
12° distributienetbeheerder: de aardgasdistributienetbeheerder, vermeld in artikel 1.1.3, 7°, van het Energiedecreet van 8 mei 2009;
13° distributienetgebruiker: de netgebruiker, vermeld in artikel 1.1.3, 91° /1, van het Energiedecreet van 8 mei 2009, die aardgas injecteert op of afneemt van een distributienet;
14° druk: de druk die gemeten wordt boven de atmosferische druk, ook overdruk genoemd;
15° groot incident: een incident met een of meer van volgende gevolgen:
a) een brand of explosie;
b) een overlijden of ernstige verwondingen;
c) materiële schade die de integriteit van de distributie-installatie in gevaar kan brengen;
d) ernstige materiële schade bij derden;
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-e14f8ae50152a6d34e012e5b (context by lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 50. In geval van schade aan de leiding of aan de bekleding informeert de derde onmiddellijk de distributienetbeheerder zodat die een controle van de leiding of de bekleding uitvoert en, zo nodig, de distributie-installaties, met inbegrip van de bekleding, herstelt.
De derde vrijwaart de distributie-installatie voor externe schade.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-42da6fce47032ba31dc6baf6 (cited by lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 51. Het is verboden:
1° distributie-installaties in kunststof met een vlam op minder dan 60 centimeter te benaderen zonder extra thermische bescherming van de gasinstallatie;
2° de distributie-installatie van buitenaf te belasten.
Als een leiding wordt vrijgegraven, ondersteunt of hangt de derde de leiding op en brengt die een rubberen band aan tussen de buis en de hangbeugel, volgens de instructies van de distributienetbeheerder, om de buis of de bekleding niet te beschadigen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-602b7b54e89056b1af93232d (context by lk-cbed727d-16b8-4096-800b-7daaf46c9c05)

```text
Art. 52. De derde sluit elke ondergrondse muurdoorvoering van een andere leiding in een gebouw gasdicht af, in het bijzonder voor leidingen voor water, riolering, telefonie of elektriciteit, om te voorkomen dat aardgas binnendringt ten gevolge van een gaslek aan een installatie buiten het gebouw.
De derde sluit bij het einde van de werken alle kruisingen van ondergrondse constructies of doorvoeringen die hij in het kader van diens werken heeft uitgevoerd of die bestonden, en die de bouwheer-eigenaar niet of slechts gedeeltelijk gebruikt, gasdicht af.
```

### flemish-nonresidential-renovation-obligation p-206f4c5b61a9c6a9f64ab63a (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor niet-residentiële gebouwen
Renovatieverplichting voor niet-residentiële gebouwen
De renovatieverplichting die sinds 1 januari 2022 geldt, is een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen, en een minimaal energielabel behalen. Deze termijn van 6 jaar is ook van toepassing op alle lopende overdrachten sinds 1 januari 2022.
Eigenaars van kleine niet-residentiële gebouweenheden (vb. bakker, restaurant, B&B,...) kunnen kiezen voor een aangepast traject, met de renovatieverplichting voor kleine niet-residentiële gebouwen, het energieprestatiecertificaat voor kleine niet-residentiële gebouweenheden (kNR) en het langetermijnpad dat daarbij hoort. Dat traject is afgestemd op de typische eigenschappen en noden van deze eenheden.
De renovatieplicht bestaat uit twee onderdelen, en aan beide moet worden voldaan binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht:
een minimaal maatregelenpakket
een minimaal te behalen energielabel.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Minimaal maatregelenpakket
Dakisolatie
Als voor dakisolatie de minimale R-waarde van 0,75 m²K/W niet gehaald wordt, moet dakisolatie met een maximale U-waarde van 0,24 W/m²K geplaatst worden.
De keuze voor dakisolatie is geïnspireerd op de dakisolatienorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen.
Beglazing
Als enkel glas aanwezig is, moet u dat vervangen door beglazing met een maximale U-waarde van 1 W/m²K.
De keuze voor isolerende beglazing is geïnspireerd op de dubbelglasnorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen en de energievraag terug te dringen.
Verwarming
Alle centrale opwekkers voor ruimteverwarming die ouder zijn dan 15 jaar moeten vervangen worden, tenzij u kunt aantonen dat de installatie aan de minimale installatie-eisen voor renovatie voldoet.
Als er een aardgasnet aanwezig is in de straat, mag een stookolieketel niet vervangen worden door een nieuwe stookolieketel.
Met deze maatregelen verbeteren we de efficiëntie en verminderen we de CO2-uitstoot van de verwarmingsinstallatie.
Koeling
```

### flemish-nonresidential-renovation-obligation p-d0a5296982089445b01b5c63 (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen.
Daarmee bouwen we verder op Europese regelgeving, namelijk het verbod op het gebruik van koelmiddelen op basis van ozonlaagafbrekende stoffen in nieuwe koelinstallaties sinds 2004. En het verbod op het vullen van koelinstallaties op basis van diezelfde stoffen sinds 2015.
Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden.
Minimaal energielabel
Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen.
Als eigenaar kunt u zelf beslissen welke extra maatregelen u neemt om het energielabel te behalen. Op die manier bepaalt u zelf welke maatregelen het meest kostenefficiënt zijn of het best passen bij de energetische renovatie van uw pand. Niet-residentiële gebouwen hebben immers uiteenlopende kenmerken en verschillen sterk in gebruik: niet alle isolatiemaatregelen of installatietechnieken zijn even efficiënt voor elk gebouw.
De labelverplichting geldt enkel als de gebouweenheid deel uitmaakt van een niet-residentieel gebouw dat in totaliteit verkocht wordt.
Tijdlijn van verplichtingen
De verplichting om over een EPC NR te beschikken, zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/12023
EPC NR verplicht bij verkoop, bij erfpacht, bij opstalrecht en verhuur
Tussen 1 januari 2023 tot 30 april 2023 moest een niet-residentiële gebouweenheid bij verkoop, bij erfpacht, bij opstalrecht of bij het afsluiten van een nieuw huurcontract verplicht over een EPC NR beschikken.
Stap 1/52023
EPC NR verplicht bij alle verkoop, ruil, schenking of inbreng in een rechtspersoon en verhuur
Op het moment dat de gebouweenheid wordt aangeboden voor bijvoorbeeld verkoop of verhuur, moet het EPC NR beschikbaar zijn.
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
uitzonderingen gelden voor:
tijdelijke constructies (minder dan 2 jaar in gebruik)
kleine alleenstaande gebouweenheden met bruikbare vloeroppervlakte kleiner dan 50 m².
```

### flemish-nonresidential-renovation-obligation p-a9214ca26b4ce482ab2913d6 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle grote niet-residentiële gebouweenheden in publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het huidige EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Uitzondering voor kleine niet-residentiële publieke gebouwen: om aan de uithangplicht te voldoen, kan tot uiterlijk 1 januari 2025 een EPC Publiek gebruikt worden, op voorwaarde dat de metingen opgestart zijn voor 1 januari 2023 en dat het EPC uiterlijk op 1 februari 2024 werd ingediend. Nadien kan enkel nog een EPC kNR of een EPC NR gebruikt worden.
Stap 1/12025
EPC NR verplicht voor alle grote niet-residentiële gebouweenheid (met een vloeroppervlakte groter dan 1000 m²)
Vanaf 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouwen
Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal Label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-verplichting (bovenstaande puntjes 2024, 2025 en 2026, 2028 en 2030). Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023). Bij elke verkoop, ruil, schenking of inbreng in een rechtspersoon blijft een EPC NR nodig.
Voorbeelden:
u verkoopt in 2024 een niet-residentieel gebouw: u zal op het moment dat het gebouw te koop wordt aangeboden een EPC NR moeten hebben en op het moment van overdracht zal het EPC NR aan de koper overhandigd moeten worden.
```

### flemish-nonresidential-renovation-obligation p-e8925d7d1da59dd9e835164c (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten.
De gebouweenheid valt onder het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen, als de gebouweenheid een niet-residentiële hoofdbestemming heeft.
Wanneer is de hoofdbestemming ‘niet-residentieel’?
Wat de hoofdbestemming is van een gebouweenheid, hangt af van de oppervlakte die de verschillende functies innemen binnen de gebouweenheid.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming van de gebouweenheid gelijkgesteld wordt aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel in de bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming van de gebouweenheid niet-residentieel.
Voorbeelden
Voorbeeld van gebouweenheid met als verdeling van de bruikbare vloeroppervlakte: Moet deze gebouweenheid voldoen aan de renovatieverplichting?
25% heeft de bestemming ‘niet-residentieel’
75% heeft de bestemming ‘industrie’ Nee.
De hoofdbestemming van de gebouweenheid is ‘industrie’, want meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid heeft een industriële bestemming.
55% heeft de bestemming ‘niet-residentieel’
45% heeft de bestemming ‘wonen’ Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële bestemming beslaat de grootste oppervlakte.
35% heeft de bestemming ‘niet-residentieel’
65% heeft de bestemming ‘industrie’
Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte.
50% heeft de bestemming ‘niet-residentieel’
50% heeft de bestemming ‘wonen’ Ja.
```

### flemish-nonresidential-renovation-obligation p-9e9906b1789bf3262c1b895f (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
De hoofdbestemming is niet-residentieel, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële en residentiële delen zijn exact even groot.
25% heeft de bestemming niet-residentieel
20% heeft de bestemming wonen
55% heeft de bestemming industrie Ja.
De hoofdbestemming is niet-residentieel, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte (waardoor de hoofdbestemming per definitie niet industrie kan zijn) en het niet-residentiële deel binnen de gebouweenheid is groter dan het aandeel ‘wonen’.
Geldt de renovatieverplichting voor een niet-residentieel beschermd gebouw (erfgoed)?
Als het niet-residentieel gebouw een beschermd monument is, stads- of dorpsgezicht, of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed gelden niet alle onderdelen van de renovatieverplichting:
het is vrijgesteld van de verplichtingen rond dakisolatie, beglazing, centrale opwekkers voor ruimteverwarming en koelinstallaties.
en zijn de kleine gebouweenheden ook vrijgesteld van het voldoen aan het minimaal energielabel.
Wat bij slopen en bij tijdelijke constructies?
Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.
Tijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting.
Wat als het gebouw binnen de 6 jaar verandert van eigenaar?
De koper, erfpachter, opstalhouder of ontvanger van de schenking moet dan binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar of houder van de zakelijke rechten moest voldoen.
Een erfenis valt niet onder een notariële overdracht in volle eigendom en moet dus niet standaard aan de renovatieverplichting voldoen. Echter, bij een erfenis die plaatsvindt tijdens de looptijd van de renovatieverplichting moet de erfgenaam/legataris binnen de resterende termijn voldoen aan de eisen waaraan de erflater moest voldoen.
Wetgeving
Energiedecreet artikel 11.2/2.1.
Informatieverplichting voor verkoper en notaris
Iedereen die een niet-residentieel gebouw met een slecht label (F of slechter) in volle eigendom notarieel overdraagt of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
```

### flemish-nonresidential-renovation-obligation p-ed14a6eac1d42ff9215f7963 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Als er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Van zodra de niet-residentiële gebouweenheid die u huurt, verkocht wordt (of een andere overdracht (open definitie) plaatsvindt), zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor niet-residentiële gebouwen geen verplichtingen in voor huurders.
Bij een gebouw dat casco verhuurd wordt en waarbij de huurder bijvoorbeeld een koelinstallatie plaatst om het gebouw te koelen, zal de huurder moeten instaan voor de uitvoering van de maatregel die gericht is op de koelinstallatie.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ), opstalrecht of erfpacht geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen.
Wetgeving
Toepassingsgebied renovatieverplichting niet-residentiële gebouwen: Energiebesluit artikel 9.3.1
Uitzonderingen: Energiebesluit artikel 9.3.2
Sancties: Energiedecreet artikel 13.4.9/1
Definities
Definitie niet-residentieel: Energiebesluit artikel 1.1.1, 72°/0/1
Definitie kleine niet-residentiële eenheid: Energiebesluit artikel 1.1.1, 60°/1
Definitie hoofdbestemming: Energiebesluit artikel 1.1.1, 47°/2/1
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

### flemish-energy-decree-2010 p-cd898b843bd279c5965ecddd (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
...
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-981f9de02d8dd171f9b4b6a6 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
§5. In afwijking van paragraaf 1, paragraaf 2 en paragraaf 4, moet, voor een niet-residentieel gebouw of een niet-residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-ministerial-decision p-8ae631de0c04b79e0bda4e77 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Titel 7/1. Renovatieverplichting (18/11/2024 - ...)
```

### flemish-energy-ministerial-decision p-1ef7dd0038f80793a0e3108f (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Artikel 93/1. ( 18/11/2024 - ... )
Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019.
```

### flemish-energy-ministerial-decision p-eefd681904ae816f391b5ef3 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Titel 8. Opheffingsbepalingen (... - ...)
```

### eu-f-gas-regulation-2024-573 p-aede859d3e3f2c056252a737 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024.
3.
```

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-decree-2010 p-3d78a705446151c2c4ea14da (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-energy-decree-2010 p-a3e79ad7243c52a2bbc1ad26 (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:
1° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen en collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
2° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
3° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
4° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
5° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
6° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
9° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een klein niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
10° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een groot niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een kleine niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau.
De gebouwen en gebouweenheden, vermeld in het eerste lid, 1° tot 10°, beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat dat betrekking heeft op de nieuwe bestemming van het gebouw of gebouweenheid, en dat slaat op het hele gebouw of gebouweenheid.
```

### flemish-energy-decree-2010 p-cb4d0d876dfbd7e6d42cfe18 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
De eisen, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, zijn niet van toepassing op gebouwen die beschikken over maar één van de volgende drie installaties:
1° ruimteverwarming;
2° ruimtekoeling;
3° ventilatie.
Het nominaal vermogen van een verwarmings- of koelinstallatie, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, wordt bepaald als de som van nominale thermische vermogens van de opwekkers die hydraulisch of koeltechnisch verbonden zijn. De minister legt de berekeningswijze van het nominaal vermogen vast.
De verplichtingen zoals vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009 worden opgelegd aan respectievelijk de eigenaar of de houder van het zakelijk recht van de verwarmingssystemen, gecombineerde ruimteverwarmings- en ventilatiesystemen, airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen. Behoudens tegenbewijs wordt de eigenaar of de houder van het zakelijk recht van het gebouw, geacht de eigenaar van de systemen te zijn.
De minister kan vereisten bepalen waaraan een systeem voor gebouwautomatisering en –controle moet voldoen.
```

### eu-f-gas-regulation-2024-573 p-258a3ccc8b225649d7285d0b (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
perfluordecaline
C10F18
7 480
5 480
PFC-4-1-14 (R-41-14)
perfluor-2-methylpentaan
CF3CFCF3CF2CF2CF3
(i-C6F14)
7 370 (2)
(*1)
Deel 3: Andere ge(per)fluoreerde verbindingen en gefluoreerde ketonen
zwavelhexafluoride
SF6
24 300
18 200
heptafluorisobutyronitril (2,3,3,3-tetrafluor-2-(trifluormethyl)-propanenitril)
Iso-C3F7CN
2 750
4 580
(1)
```

### eu-f-gas-regulation-2024-573 p-d913c48680c2349e77097cd7 (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Gebaseerd op het zesde beoordelingsverslag dat is vastgesteld door de Intergouvernementele Werkgroep inzake klimaatverandering, tenzij anders is aangegeven.
(2)
Droste et al. (2019). Trends and Emissions of Six Perfluorocarbons in the Northern and Southern Hemisphere. Atmospheric Chemistry and Physics. https://acp.copernicus.org/preprints/acp-2019-873/acp-2019-873.pdf
(*1)
Aardopwarmingsvermogen nog niet beschikbaar.
BIJLAGE II
Gefluoreerde broeikasgassen zoals bedoeld in artikel 2, punt A) ( 9 ) — onverzadigde (Chloor) fluorkoolstoffen, gefluoreerde stoffen die worden gebruikt als inhalatie-anesthetica en andere gefluoreerde stoffen
Stof
GWP (1)
GWP over 20 jaar (1) enkel voor informatiedoeleinden
Triviale naam/industriële benaming
Molecuulformule
Deel 1: onverzadigde (chloor)fluorkoolwaterstoffen
HCFC-1224yd
CF3CF=CHCl
0,06 (2)
(*1)
trans-1,2 -difluorethyleen (HFK-1132) en isomeren
CHF=CHF
>1
```

### eu-f-gas-regulation-2024-573 p-160cd5d4adb7e7af0d138814 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
(*1)
1,1-difluorethyleen (HFK-1132a)
CH2=CF2
0,052
0,189
1,1,1,2,3,4,5,5,5(of 1,1,1,3,4,4,5,5,5)-nonafluor-4(of 2)-(trifluormethyl)pent-2-een
CF3CF=CFCFCF3CF3
of
CF3CF3C=CFCF2CF3
1 (3)
(*1)
HFC-1234yf
CF3CF = CH2
0,501
1,81
HFC-1234ze en isomeren
CHF = CHCF3
1,37
4,94
HFC-1336mzz(E)
```

### eu-f-gas-regulation-2024-573 p-c3e4d624a328da36eeaa672c (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Artikel 27
```

### eu-f-gas-regulation-2024-573 p-ce5093eb65d53d99af67a5de (cited by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
Artikel 38
Bijlage I
Bijlage I
Bijlage II
Bijlage III
Bijlage III
Bijlage IV
Bijlage IV
Bijlage VI
Bijlage V
Bijlage VII
Bijlage VI
Bijlage VIII
Bijlage VII
Bijlage IX
( 1 ) Richtlijn 2006/40/EG van het Europees Parlement en de Raad van 17 mei 2006 betreffende emissies van klimaatregelingsapparatuur in motorvoertuigen en houdende wijziging van Richtlijn 70/156/EEG van de Raad (PB L 161 van 14.6.2006, blz. 12).
( 2 ) Verordening (EU, Euratom) 2018/1046 van het Europees Parlement en de Raad van 18 juli 2018 tot vaststelling van de financiële regels van toepassing op de algemene begroting van de Unie, tot wijziging van de Verordeningen (EU) nr. 1296/2013, (EU) nr. 1301/2013, (EU) nr. 1303/2013, (EU) nr. 1304/2013, (EU) nr. 1309/2013, (EU) nr. 1316/2013, (EU) nr. 223/2014, (EU) nr. 283/2014 en Besluit nr. 541/2014/EU en tot intrekking van Verordening (EU, Euratom) nr. 966/2012 (PB L 193 van 30.7.2018, blz. 1).
( 3 ) Richtlĳn 2003/87/EG van het Europees Parlement en de Raad van 13 oktober 2003 tot vaststelling van een regeling voor de handel in broeikasgasemissierechten binnen de Gemeenschap en tot wĳziging van Richtlĳn 96/61/EG van de Raad (PB L 275 van 25.10.2003, blz. 32).
( 4 ) Verordening (EG) nr. 515/97 van de Raad van 13 maart 1997 betreffende de wederzijdse bijstand tussen de administratieve autoriteiten van de lidstaten en de samenwerking tussen deze autoriteiten en de Commissie met het oog op de juiste toepassing van de douane- en landbouwvoorschriften (PB L 82 van 22.3.1997, blz. 1).
( 5 ) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een interne markt voor digitale diensten en tot wijziging van Richtlijn 2000/31/EG (digitaledienstenverordening) (PB L 277 van 27.10.2022, blz. 1).
```

### eu-f-gas-regulation-2024-573 p-66dbe9147cf81e0873727942 (context by lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4)

```text
( 6 ) Richtlijn 2008/99/EG van het Europees Parlement en de Raad van 19 november 2008 inzake de bescherming van het milieu door middel van het strafrecht (PB L 328 van 6.12.2008, blz. 28).
( 7 ) Verordening (EG) nr. 401/2009 van het Europees Parlement en de Raad van 23 april 2009 inzake het Europees Milieuagentschap en het Europees milieuobservatie- en -informatienetwerk (PB L 126 van 21.5.2009, blz. 13).
( 8 ) Overeenkomstig artikel 2, punt a), worden mengsels die de in deze bijlage vermelde stoffen bevatten, beschouwd als gefluoreerde broeikasgassen die onder deze verordening vallen.
( 9 ) Overeenkomstig artikel 2, punt a), worden mengsels die de in deze bijlage vermelde stoffen bevatten, beschouwd als gefluoreerde broeikasgassen die onder deze verordening vallen.
( 10 ) Overeenkomstig artikel 2, punt a), worden mengsels die de in deze bijlage vermelde stoffen bevatten, beschouwd als gefluoreerde broeikasgassen die onder deze verordening vallen.
( 11 ) Dit is de maximale hoeveelheid die voor 2015 is vastgesteld bij het begin van de geleidelijke uitfasering, rekening houdend met de terugtrekking van het Verenigd Koninkrijk uit de Europese Unie.
```

### flemish-notification-acts-decree-2010-07-16 p-c9de493660b476f1e0f28881 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Art. 5.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-87d252e98a0a0254de120405 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-25165a94-d2ef-4f27-bdb1-3edc581a73df, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d)

```text
Art. 5/1.[1 § 1. Voor het opsplitsen van een woning of voor het wijzigen in een gebouw van het aantal woongelegenheden die hoofdzakelijk bestemd zijn voor de huisvesting van een gezin of een alleenstaande, ongeacht of het gaat om een eengezinswoning, een etagewoning, een flatgebouw, een studio of een al dan niet gemeubileerde kamer, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1° in een bestaande woning wordt één ondergeschikte wooneenheid gecreëerd;
2° de ondergeschikte wooneenheid vormt één fysiek geheel met de hoofdwooneenheid;
3° de ondergeschikte wooneenheid, daaronder niet begrepen de met de hoofdwooneenheid gedeelde ruimten, maakt maximaal één derde uit van [2 de brutovloeroppervlakte]2 van de volledige woning;
4° de creatie van de ondergeschikte wooneenheid gebeurt met het oog op het huisvesten van:
a) hetzij asielzoekers en vluchtelingen die op grond van artikel 6, § 1, vierde lid, en artikel 8, § 1, van de wet betreffende de opvang van asielzoekers en van bepaalde andere categorieën van vreemdelingen van 12 januari 2007 de opvang van Fedasil moeten verlaten;
b) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;
[3 c) hetzij personen die tijdelijk beschermd worden met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;]3
5° [3 de huisvesting is tijdelijk:
a) in geval van opvang van de personen, vermeld in punt 4°, c), voor een periode tot maximaal zes maanden na de beëindiging van de tijdelijke bescherming;
b) in geval van opvang van de personen, vermeld in punt 4°, a) en b), voor een totale duur van maximaal drie jaar per goed]3;
6° de eigendom, of ten minste de blote eigendom, op de hoofd- en de ondergeschikte wooneenheid berust bij dezelfde titularis of titularissen.
§ 2. Het beëindigen van het opsplitsen van een woning of het wijzigen in een gebouw van het aantal woongelegenheden, bedoeld in paragraaf 1, is eveneens meldingsplichtig.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 34, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2021-07-16/07, art. 1, 011; Inwerkingtreding : 16-08-2021>
(3)<BVR 2025-07-18/05, art. 2, 013; Inwerkingtreding : 28-07-2025>
```

### flemish-notification-acts-decree-2010-07-16 p-48df904ca5306819c68352e9 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d)

```text
Art. 5/2.[1 Voor het tijdelijk plaatsen van verplaatsbare constructies die voor bewoning kunnen worden gebruikt en voor het tijdelijk plaatsen van verplaatsbare constructies die aan deze bewoning aanverwante functies herbergen, wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden is voldaan:
1° de plaatsing gebeurt door of in opdracht van de overheid met het oog op het huisvesten van:
a) hetzij asielzoekers en vluchtelingen die op grond van artikel 6, § 1, vierde lid, en artikel 8, § 1, van de wet betreffende de opvang van asielzoekers en van bepaalde andere categorieën van vreemdelingen van 12 januari 2007 de opvang van Fedasil moeten verlaten;
b) hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden;
[3 c) hetzij personen die tijdelijk beschermd worden met toepassing van artikel 57/29 tot en met 57/36 van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;]3
2° [3 de plaatsing is tijdelijk:
a) in geval van opvang van de personen, vermeld in punt 1°, c), voor een periode tot maximaal zes maanden na de beëindiging van de tijdelijke bescherming;
b) in geval van opvang van de personen, vermeld in punt 1°, a) en b), voor een totale duur van maximaal:
1) drie jaar per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;
2) twee jaar per goed in alle andere gevallen dan de gevallen, vermeld in punt 1);]3
3° de verplaatsbare constructies hebben een gezamenlijke maximale oppervlakte van:
c) 1000 vierkante meter per goed als het goed bestemd is als militair domein of als gebied voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen;
d) 500 vierkante meter per goed in alle andere gevallen;
4° de plaatsing gebeurt niet in [2 een van de volgende gebieden:
a) [3 ...]3;
b) een gebied dat erosiegevoelig is;
c) een gebied met middelgrote kans op overstromingen, zoals vastgesteld in bijlage IV en V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]2;
5° de afstand tot de perceelsgrenzen bedraagt minimaal tien meter.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 35, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-notification-acts-decree-2010-07-16 p-4e2a308ddba84d3b1e4f77d3 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d, lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
(2)<BVR 2022-11-25/07, art. 23, 012; Inwerkingtreding : 01-01-2023>
(3)<BVR 2025-07-18/05, art. 3, 013; Inwerkingtreding : 28-07-2025>
```

### flemish-notification-acts-decree-2010-07-16 p-faca9d0c88ea1099bd6b3730 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d, lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Art. 6.[4 De bepalingen van dit hoofdstuk gelden niet voor handelingen die strijdig zijn met de voorschriften van stedenbouwkundige verordeningen, ruimtelijke uitvoeringsplannen, plannen van aanleg of vergunningen voor het verkavelen van gronden, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen, met behoud van de toepassing van de andere regelgeving die van toepassing is.]4
De bepalingen van dit hoofdstuk gelden niet voor handelingen, te verrichten op percelen waarop voorlopig of definitief beschermde monumenten aanwezig zijn, in voorlopig of definitief beschermde [2 cultuurhistorische]2 landschappen, [1 ...]1 in voorlopig of definitief beschermde stads- en dorpsgezichten, of in voorlopig of definitief beschermde [2 archeologische sites]2.
De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden in [3 een afgebakende oeverzone als vermeld in [5 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]5]3, noch in de 5 meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen.
De bepalingen van dit hoofdstuk gelden niet voor handelingen die uitgevoerd worden voor de rooilijn of in een achteruitbouwstrook.
----------
(1)<BVR 2013-07-12/34, art. 2, 003; Inwerkingtreding : 01-09-2013>
(2)<BVR 2014-05-16/42, art. 13.1.52, 005; Inwerkingtreding : 01-01-2015>
(3)<BVR 2015-02-27/14, art. 8, 006; Inwerkingtreding : 01-05-2015>
(4)<BVR 2015-11-27/29, art. 661, 009; Inwerkingtreding : 23-02-2017>
(5)<BVR 2019-04-26/48, art. 94, 010; Inwerkingtreding : 01-01-2019>
HOOFDSTUK 3. - Indienings- en betekeningswijze van de melding
```

### flemish-notification-acts-decree-2010-07-16 p-3418c190f7df04916ac1757f (context by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d, lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Art. 7.
<Opgeheven bij BVR 2015-11-27/29, art. 662, 009; Inwerkingtreding : 23-02-2017>
HOOFDSTUK 4. - Slotbepalingen
```

### vcro-codex p-c803303b139b81db17c3a525 (context by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d)

```text
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen;
12° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden. Het aanbrengen van isolatie aan de buitenzijde van een woning tot een maximum van 26 centimeter wordt beschouwd als aanpassingswerken binnen het bestaande bouwvolume;
13° ...;
14° verkavelen : een grond vrijwillig verdelen in twee of meer kavels om ten minste één van deze kavels te verkopen of te verhuren voor méér dan negen jaar, om er een recht van erfpacht of opstal op te vestigen, of om één van deze overdrachtsvormen aan te bieden, zelfs onder opschortende voorwaarde, zulks met het oog op woningbouw of de oprichting van constructies;
15° verkrot : niet voldoend aan de elementaire eisen van stabiliteit;
16° woning : een goed, vermeld in artikel 1.3, § 1, eerste lid, 66°, van de Vlaamse Codex Wonen van 2021;
17° zonevreemde constructie : hetzij een constructie die niet beantwoordt aan de voor het perceel geldende bestemmingsvoorschriften en die niet gelegen is binnen een minder dan vijftien jaar oude niet-vervallen verkaveling, hetzij een constructie die gelegen is in een reservatiestrook en die niet behoort tot de nutswerken waarvoor de reservatiestrook is afgebakend;
18° zorgwonen: een vorm van wonen waarbij voldaan is aan alle hiernavolgende voorwaarden:
a) in of bij een bestaande hoofdzakelijk vergunde woning wordt één ondergeschikte wooneenheid gecreëerd;
b) de ondergeschikte wooneenheid, vermeld in punt a), wordt gecreëerd met het oog op:
1) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon 65 jaar of ouder is;
2) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon die zorgbehoevend is. Een zorgbehoevende persoon is een persoon met een handicap, een persoon die in aanmerking komt voor een zorgbudget voor zwaar zorgbehoevenden, een zorgbudget voor ouderen met een zorgnood of een basisondersteuningsbudget als vermeld in artikel 4, eerste lid, 1°, 2° en 3°, van het decreet van 18 mei 2018 houdende de Vlaamse sociale bescherming, of een persoon die behoefte heeft aan ondersteuning om zich in zijn thuismilieu te kunnen handhaven. De kinderen ten laste van de zorgbehoevende persoon worden niet meegerekend bij het bepalen van het maximum van twee personen;
3) de huisvesting van de zorgverlener als de personen, vermeld in punt 1) of 2), gehuisvest blijven in de hoofdwooneenheid;
c) de eigendom, of ten minste de blote eigendom, op enerzijds de hoofdwooneenheid en anderzijds de ondergeschikte wooneenheid, vermeld in punt a), of de grond waarop die ondergeschikte wooneenheid tijdelijk wordt geplaatst, berust bij dezelfde titularis of titularissen.
```

### vcro-codex p-746cd607c17cbc81827eb641 (cited by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d)

```text
§ 1. De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen. De meldingsplicht kan alleen ingevoerd worden voor vergunningsplichtige stedenbouwkundige handelingen met een tijdelijk karakter.
De meldingsplicht, vermeld in het eerste lid, kan nooit worden ingevoerd voor handelingen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied.
```

### vcro-codex p-11d49a63d4fdb15149236381 (context by lk-08082626-9fce-41bd-8e91-6856b2c0cf2d)

```text
§ 2. Een meldingsakte wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een meldingsakte wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de meldingsakte alleen betrekking heeft op handelingen die niet gebouwd worden.
```

### flemish-notification-acts-decree-2010-07-16 p-bfe240e6eb0e8dd0c042764d (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Artikel 1.Voor de toepassing van dit besluit wordt verstaan onder :
1° [1 ...]1;
2° [1 ...]1;
3° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;
4° [1 ...]1;
5° [1 ...]1;
6° [1 ...]1;
7° [1 ...]1;
8° [1 ...]1;
9° [1 ...]1.
----------
(1)<BVR 2026-02-06/04, art. 1, 014; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 2. - Aanwijzing van meldingsplichtige handelingen met toepassing van artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening
```

### flemish-notification-acts-decree-2010-07-16 p-375aaa265ac8cf3039dde335 (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Art. 2.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-4a8fa66210f696033504f717 (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Art. 3.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-7cc1706f1d623f44e2ba8e86 (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Art. 4.
<Opgeheven bij BVR 2026-02-06/04, art. 2, 014; Inwerkingtreding : 01-03-2026>
```

### flemish-notification-acts-decree-2010-07-16 p-1bbedd8eb09e0228c8e33e59 (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Artikel 1
In dit artikel worden de noodzakelijke definities opgelijst. In het besluit tot bepaling van de handelingen waarvoor geen stedenbouwkundige vergunning nodig is, worden een aantal begrippen gedefinieerd. Deze worden - waar relevant - ook in dit besluit opgenomen. Nieuw hierin zijn de begrippen voortuin, zijtuin en achtertuin.
(Figuren niet opgenomen om technische redenen, zie B.St. van 10-09-2010, p. 57500)
```

### flemish-notification-acts-decree-2010-07-16 p-d4f28de97ae6a3419dd27906 (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Artikel 2.
Binnenverbouwingen van vergunde (of vergund geachte) gebouwen die niet gepaard gaan met functiewijzigingen en/of het wijzigen van het aantal woongelegenheden hebben geen ruimtelijke impact op de omgeving. Een beoordeling door de vergunningverlenende overheid voor dergelijke werken is dan ook overbodig. Deze werken worden vrijgesteld van stedenbouwkundige vergunning als ze niet gepaard gaan met stabiliteitswerken. Voor binnenverbouwingen die gepaard gaan met stabiliteitswerken is namelijk de medewerking van een architect noodzakelijk en vereist, waardoor vrijstelling van de vergunningsplicht niet mogelijk is. Omwille van de beperkte ruimtelijke impact van dergelijke werken kan de vergunningplicht vervangen worden door een verplichte melding.
Algemeen principe binnenverbouwingen :
- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;
- met stabiliteitswerken : meldingsplichtig.
Stabiliteitswerken worden gedefinieerd in artikel 4.1.1, 11° van de Vlaamse Codex Ruimtelijke Ordening werken die betrekking hebben op de constructieve elementen van een constructie, zoals :
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen;
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
In deze context is vooral het laatste item relevant.
```

### flemish-notification-acts-decree-2010-07-16 p-824a84d2c3c8beff0b979212 (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Artikel 3.
Het straatbeeld wordt in grote mate bepaald door de voorgevels en voortuinen. Het is dan ook aangewezen dat voor wijzigingen van voorgevels en werken ter hoogte van de voortuin de vergunningverlenende overheid nog een bepaalde opportuniteitsbeoordeling doet. De vergunningsplicht voor dergelijke werken blijft bestaan, met uitzondering van de relevante bepalingen in het besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is.
Handelingen in die delen van de tuin die niet of minder vanaf de openbare weg waarneembaar zijn (de achtertuin en in mindere mate ook de zijtuin), hebben een geringere impact en een meer gangbaar karakter. Hiermee worden onder meer gevat : de normale tuinaanhorigheden en werken aan de zij- en achtergevels. Voor deze handelingen is het niet of minder wenselijk dat de overheid hierover een opportuniteitsoordeel velt. De ruimtelijke kwaliteit wordt hier bewaard door de in het besluit opgenomen randvoorwaarden inzake o.m. minimale afstanden tot de perceelsgrenzen en maximale hoogtes en oppervlaktes.
Ook hier wordt om zelfde redenen als in artikel 1 een onderscheid gemaakt op basis van het al dan niet uitvoeren van stabiliteitswerken.
Algemeen principe verbouwingen van zijgevels en achtergevels en daken :
- zonder stabiliteitswerken : vrijgesteld van de stedenbouwkundige vergunningsplicht;
- met stabiliteitswerken : meldingsplichtig.
Ook hier wordt voor stabiliteitwerken verwezen naar de reeds vermelde definitie in de Vlaamse Codex Ruimtelijke Ordening.
Voorwaarde voor de melding is dat het bouwvolume ongewijzigd blijft. Hiermee wordt niet het mathematische bouwvolume bedoeld, maar het werkelijke, fysisch aanwezige bouwvolume. Men kan dus geen gebouwonderdelen afbreken om elders bij te bouwen via de melding. Men kan ook geen nieuwe trappen of balkons of terrassen melden. Wat bijvoorbeeld wel kan is via een melding raam- en deuropeningen wijzigen die tevens de stabiliteit van het gebouw beïnvloeden.
```

### flemish-notification-acts-decree-2010-07-16 p-929df028d0619d80fa5ac73a (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Artikel 4.
Voor de aan het hoofdgebouw aangebouwde constructies met een ondergeschikt karakter, wordt de vergunningsplicht vervangen door een meldingsplicht. Volgende voorwaarden worden evenwel opgelegd :
- In de zijtuin dienen deze geplaatst te worden op minimaal 3 m van perceelsgrens;
- In de achtertuin dienen deze geplaatst te worden op minimaal 2 m van perceelsgrens;
- Het bijgebouw mag ook tot tegen de perceelsgrens voorzien worden, tegen bestaande, aanpalende bebouwing, voor zover men zich beperkt tot de bouwdiepte van de aanpalende bebouwing. Dit wordt mede gegarandeerd door te stellen dat er geen wijzigingen aan de scheidingsmuren kunnen worden uitgevoerd.
Dit artikel heeft betrekking op de veel voorkomende nevenvolumes die vaak in een tweede fase aan een hoofdgebouw worden bijgeplaatst in achter- of zijtuin. Voorbeelden hiervan zijn de gebruikelijke carport, de veranda, een annex waarin een bijkeuken voorzien wordt, een kleine uitbreiding van het gelijkvloerse volume van een rijwoning waarin de leefruimte wordt uitgebreid, e.a.
De ruimtelijke impact van een volume dat voldoet aan de gestelde voorwaarden is praktisch nihil waardoor een ruimtelijke beoordeling van een vergunningverlenende overheid een formaliteit wordt. Gelet op de voorgestelde maximale afmeting in combinatie met de inplantingsvereisten wordt het nevenkarakter van het bijgebouw ten opzichte van het hoofdgebouw gegarandeerd en blijft de ruimtelijke impact op aanpalenden en omgeving beperkt. Omwille van andere regelgeving (vb. energieprestatieregelgeving) en de veelvoorkomende combinatie met constructieve binnen- of gevelwerken, kunnen dergelijke werken niet vrijgesteld worden van de vergunningplicht.
De totale oppervlakte van alle aangebouwde bijgebouwen blijft beperkt tot 40 m2, dit om te vermijden dat door een cumulatief gebruik van deze regeling, de werken een te grote stedenbouwkundige impact op de omgeving krijgen.
Voor bedrijfswoningen blijft de decretale volumebepaling de bovengrens, het artikel 4.3.6. van de Vlaamse Codex Ruimtelijke Ordening is daarin bepalend.
Voor zonevreemde woningen verwijzen we naar de toelichting bij artikel 6.
```

### flemish-notification-acts-decree-2010-07-16 p-41ea66e65c81b14daca68b97 (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Artikel 5.
Voor verbouwings- en uitbreidingswerkzaamheden aan een bestaand, hoofdzakelijk vergund industrieel of ambachtelijk bedrijf in industriegebied wordt de vergunningsplicht onder bepaalde voorwaarden vervangen door de meldingsplicht. Gelet op de aard en het karakter van industrieterreinen en op de restricties die in de voorwaarden van dit besluit worden gesteld, naar hoogtes en inplantingswijze, is de meerwaarde van een bijkomende ruimtelijke beoordeling beperkt. Voor die gevallen waarbij een beoordeling een vrijwaring van de goede ruimtelijke ordening zou betekenen kunnen de nodige restricties in de milieuvergunning worden opgelegd. De koppeling met een milieuvergunning klasse I of klasse II is dan ook een vereiste opdat dit artikel kan toegepast worden.
Dit artikel is enkel van toepassing op gebouwen die in functie staan van de industriële of ambachtelijke bedrijvigheid, met uitsluiting van een bedrijfswoning. Het is niet toepasbaar op de complementaire dienstverlenende bedrijven ten behoeve van de andere industriële bedrijven.
```

### flemish-notification-acts-decree-2010-07-16 p-ffff528a9d91c1b7b359f400 (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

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
Dossiernummer : 2010071629
Naar boven
Naar boven
```

### flemish-notification-acts-decree-2010-07-16 p-6810c1a8880974de5042dda3 (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Titel
2010035576
16 JULI 2010. - Besluit van de Vlaamse Regering betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening(NOTA : Raadpleging van vroegere versies vanaf 10-09-2010 en tekstbijwerking tot 26-02-2026)
Bron: Vlaamse Overheid
Publicatie: 10 september 2010
Nummer: 2010035576
bladzijde: 57496
Dossiernummer: 2010-07-16/29
Inwerkingtreding : 1 december 2010
13 gearchiveerde versies
6 uitvoeringbesluiten
```

### flemish-notification-acts-decree-2010-07-16 p-093ff02d7b4c36234c9a8ab6 (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df, lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5043469aa1680d523713ee2a (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- de Vlaamse Codex Ruimtelijke Ordening, artikel 4.2.2, §1, eerste lid, vervangen bij het decreet van 25 april 2014 en gewijzigd bij het decreet van 17 mei 2024;
- het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening, artikel 134.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 17 juni 2025.
- De Strategische Adviesraad Ruimtelijke Ordening - Onroerend Erfgoed heeft advies gegeven op 27 augustus 2025.
- De Raad van State heeft advies nr. 78.591/1 gegeven op 24 december 2024 met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5f68d6e509e12ec7bbdb15f5 (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d, lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening worden punt 1° en 2° en punt 4° tot en met 9° opgeheven.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-afd5d0d1695cfe9152320d03 (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d, lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 2 tot en met 4;
2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-da3d76fae107b527d3539c12 (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d, lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-c3d01c53412c531904c2cdf5 (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d, lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Artikel 71 en 79 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening treden in werking op de datum van de inwerkingtreding van dit besluit.
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-fdaea196e15016d3124e004a (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df, lk-2f992102-61ba-4266-8bfb-bc40efab7a5d, lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-9577bc8fee6fbbd1487ca55a (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
VERSLAG AAN DE VLAAMSE REGERING
1. Gewijzigd toepassingsgebied stedenbouwkundige vrijstellingen en meldingen
Sinds de totstandkoming van zowel het Vrijstellingenbesluit1 als het Besluit Meldingen2, zijn deze besluiten één keer grondig gewijzigd, nl. met een besluit van 15 juli 2016. Andere wijzigingen waren eerder punctueel van aard. Het in vraag stellen van het onderliggend systeem kwam daarbij nooit aan de orde.
Meer dan tien jaar nadat bovenvermelde indeling in werking trad, drong een nadenken over dit systeem zich op. Door de verschillende afzonderlijke wijzigingen, bleek het onderscheid tussen wat vrijgesteld, wat meldingsplichtig en wat (niet-)vergunningsplichtig is, niet steeds helder.
Bijgevolg werden reeds keuzes naar voor geschoven in de Mededeling aan de Vlaamse Regering betreffende de "Conceptnota bijsturing van de regelgeving inzake de omgevingsvergunning"3.
Daarnaast bekrachtigde de Vlaamse Regering op 17 mei 2024 het Verzameldecreet Omgeving 20244.
In uitvoering van de conceptnota, voorzag dit decreet in een wijziging van het toepassingsgebied van vrijstellingen en meldingen bij stedenbouwkundige vergunningsplicht.
Zo worden meldingen geheroriënteerd naar die tijdelijke handelingen waarvoor een melding gewenst is.5 Tegelijkertijd wordt ook het toepassingsgebied van de vrijstellingen herbekeken, deze zullen betrekking hebben op occasionele handelingen en de zeer frequent voorkomende handelingen met een beperkte impact6.
De memorie van toelichting bij het Verzameldecreet Omgeving 20247 gaf reeds aan dat de herijking van het systeem van vrijgestelde en meldingsplichtige handelingen [en de vaststelling van de limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau] gepaard zou gaan met een aanpassing van Vrijstellingenbesluit en het Besluit Meldingen.
De memorie geeft aan dat de melding als eenvoudig instrument thans zijn meerwaarde grotendeels lijkt verloren te hebben, terwijl een melding nog steeds de opmaak van een plan - al dan niet met architect - en de samenstelling van een dossier vereist. Daarom wordt het instrument van de melding voor stedenbouwkundige handelingen geheroriënteerd naar tijdelijke handelingen waarvoor een melding aangewezen is.
De wijzigingen rond meldingen (artikel 4.2.2 VCRO) moeten samen gelezen worden met de wijzigingen rond vrijgestelde stedenbouwkundige handelingen (artikel 4.2.3 VCRO)
Deze herijking brengt een verschuiving met zich mee van stedenbouwkundige handelingen, die thans via meldingsplicht geregeld worden, richting vrijstelling of richting vergunningsplicht.
Naast de decretaal voorziene meldingsmogelijkheid voor zorgwonen, wordt de melding voorbehouden voor tijdelijke handelingen.
Dat betekent ook dat de permanente handelingen, die momenteel in het Besluit Meldingen zijn opgenomen, ofwel opgenomen worden in het Vrijstellingenbesluit, ofwel vergunningsplichtig worden.
Dit heeft tot gevolg dat een aantal definities niet langer opgenomen worden, aangezien de termen in kwestie niet langer opgenomen zijn in het Besluit Meldingen.
2. Bespreking van de handelingen die niet langer opgenomen worden in het besluit Meldingen
=> Oud artikel 2.
Dit artikel voorzag een meldingsmogelijkheid voor handelingen met stabiliteitswerken die uitgevoerd worden binnen in hoofdzakelijk vergunde of vergund geachte gebouwen.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld gelet op de geringe impact en omvang van de handelingen. Ze worden bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit.
=> Oud artikel 3.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-2a0260a992b8ec440126864a (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Dit artikel voorzag een meldingsmogelijkheid voor handelingen met stabiliteitswerken die uitgevoerd worden aan zijgevels, achtergevels en daken van hoofdzakelijk vergunde of vergund geachte gebouwen.
Ook hier betreft het permanente handelingen, die worden vrijgesteld gelet op de geringe impact en omvang van de handelingen. Dit artikel wordt bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit. Er wordt toegevoegd dat de energieprestatiewaarde van het gebouw in kwestie niet mag verslechteren.
=> Oud artikel 4.
Dit artikel voorzag dat
"Voor de oprichting van bijgebouwen die aangebouwd zijn aan de hoofdzakelijk vergunde of vergund geachte woning, wordt de vergunningsplicht vervangen door een verplichte melding als aan de volgende voorwaarden voldaan is.
1° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
2° het aantal woongelegenheden blijft ongewijzigd;
3° de totale oppervlakte van de bestaande en de op te richten aangebouwde bijgebouwen bedraagt maximaal 40 vierkante meter;
4° de gebouwen worden geplaatst in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 2 meter van de perceelsgrenzen;
5° de hoogte is beperkt tot 4 meter.
In afwijking van 4°, mag, als het hoofdgebouw is opgetrokken op of tegen de perceelsgrens, het aangebouwde bijgebouw ook opgetrokken worden op of tegen de perceelsgrens, tegen een bestaand aanpalend gebouw, als de bestaande scheidingsmuur niet gewijzigd wordt. De bouwdiepte van het nieuw op te richten aangebouwde bijgebouw overschrijdt de bouwdiepte van het aanpalende gebouw niet. Voor de toepassing van dit artikel worden als bijgebouwen beschouwd: de fysiek aansluitende aanhorigheden die in bouwtechnisch opzicht een rechtstreekse aansluiting of steun vinden bij het hoofdgebouw.".
Dit is een permanente handeling. Uit contacten met lokale besturen blijkt dat ze het vaakst bij deze melding een weigering van aktename moeten verrichten.
Een opname in het Vrijstellingenbesluit is dan ook niet aangewezen.
Burgers zouden onwetend talrijke overtredingen begaan, die vaak ook niet regulariseerbaar zouden blijken te zijn, wegens strijdigheid met lokale voorschriften of voorschriften van verkavelingen. Dit leidt tot rechtsonzekerheid en moeilijkheden bij een latere verkoop van de woning.
Om de burgers te beschermen en meer rechtszekerheid te scheppen is het dan ook aangewezen om deze constructies vergunningsplichtig te houden. Deze vergunningsprocedure zal quasi steeds verlopen zonder openbaar onderzoek. De vertraging die op zal treden door van een meldingsprocedure over te schakelen op een vergunningsprocedure is dan ook eerder beperkt.
=> Oud artikel 5.
Dit artikel voorzag een meldingsmogelijkheid voor handelingen in zeehavengebied.
Het verschil met de handelingen in zeehavengebied die vrijgesteld zijn (art. 4.1 t.e.m. art. 4.4 Vrijstellingenbesluit) is zeer miniem, en heeft enkel betrekking op de maximale (grond)oppervlakte.
Omwille van de eenvoud worden dan ook niet langer 2 regelingen voorzien, nl. vrijstellingen & meldingen, maar slechts 1 regeling, een vrijstelling.
De bespreking van de overheveling van meldingsplichtige naar vrijgestelde handelingen in het licht van het standstill-beginsel van artikel 23 van de Grondwet gebeurt in het verslag bij het huidig wijzigingstraject m.b.t. het Stedenbouwkundig Vrijstellingenbesluit.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-631bd534d3e15baaeb92ee88 (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
3. Bespreking van de inwerkingtreding
Handelingen die gemeld zijn voor de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van melding. Aangezien meldingen snel behandeld worden, zal dit een korte overgangstermijn zijn.
Voorliggend besluit voorziet tevens in de inwerkingtreding van artikel 71 en 79 van het Verzameldecreet Omgeving 2024, die het toepassingsgebied van de stedenbouwkundige meldingen wijzigen. De Vlaamse Regering kreeg immers delegatie om deze datum te bepalen.
Een inwerkingtreding van het besluit wordt voorzien op 1 maart 2026.
De wijzigingen aan het Besluit Meldingen dienen samen gelezen te worden met de voorgestelde wijzingen van het Stedenbouwkundige Vrijstellingenbesluit en het Besluit m.b.t. de limitatieve lijst gemeentelijke vergunningsplichten.
_______
Nota's
1 Besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, B.S. 10 september 2010.
2 Besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening, B.S. 10 september 2010.
3 VR 2022 1102 MED.0045/1TER.
4 Decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening, B.S. 10 juli 2024.
5 Wijziging van artikel 4.2.2 VCRO.
6 Wijziging van artikel 4.2.3 VCRO.
7 Parl.St. Vl.Parl. 2023-24, nr. 2182/1.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-2cace99cd11983f6afba920a (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Punt 7°
Er wordt verduidelijkt dat een zijgevel niet gericht is naar een voorliggende weg.
Punt 8°
Er wordt een definitie van projectzone toegevoegd. De projectzone is het gebied waar de van de gehele, van vergunning vrijgestelde stedebouwkundige handeling, wordt opgetrokken. De projectzone kan verschillende percelen omvatten.
HOOFDSTUK 2 Handelingen in, aan en bij woningen
Artikel 2. (artikel 2.1 Vrijstellingenbesluit)
Punt 1° (art. 2.1, 2° Vrijstellingenbesluit)
Momenteel geldt er een vrijstelling voor “handelingen zonder stabiliteitswerken en zonder wijziging van het fysiek bouwvolume aan zijgevels, achtergevels en daken”.
Hier worden drie inhoudelijke wijzigingen aangebracht aan de vrijstelling voor zijgevels, achtergevels en daken.
Bij besluit van de Vlaamse Regering van 6 juni 2024 werd het aanbrengen van isolatie aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt, vrijgesteld van vergunning; onder verwijzing naar de Vlaamse langetermijn-renovatiestrategie voor gebouwen 2050. Hierbij worden geen voorwaarden voorzien naar soort afwerking, materialen, uitzicht,… Men kan dus, in geval van vrijgesteld isoleren, een voorgevel veranderen van gevelsteen in crepi of omgekeerd.
Echter, dit had echter het ongewenste gevolg dat men wel de voorgevel van uitzicht kon wijzigen indien men isolatie aanbracht, maar dat dit vergunningsplichtig is zonder isolatiewerken.
Bijgevolg en ten eerste wordt deze vrijstelling uitgebreid naar àlle gevels, niet louter de zij- en achtergevels.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld van de vergunningsplicht gelet op de geringe impact en omvang van de handelingen.
Punt 2° (art. 2.1, 2/1° Vrijstellingenbesluit)
Zoals aangegeven is sinds de inwerkingtreding van het besluit van de Vlaamse Regering van 7 juni 2024 het aanbrengen van isolatie aan de buitenzijde van gevels en daken vrijgesteld van de vergunningsplicht.
Door de formulering rees bij sommigen de vraag of de afwerking inbegrepen was in de vrijstelling. Vanzelfsprekend was het de bedoeling om de afwerking mee vrij te stellen, zoniet heeft de vrijstelling geen zin. Dit wordt dan ook verduidelijkt. De afwerking kan ook in een ander gevelmateriaal zijn dan de oorspronkelijke gevel had. Het betreft niet enkel de afwerking van de vlakke wand, maar ook van de randen.
Daarnaast voorziet dit punt tevens dat de vrijstelling voor het aanbrengen van isolatie niet geldt voor bepaalde erfgoedpanden. Voortaan worden de uitzonderingen op de vrijstellingen inzake erfgoed gebundeld in artikel 2.2, 6° Vrijstellingenbesluit. Gelet op die bundeling, wordt de uitzondering voor erfgoed hier opgeheven.
Punt 3° (art. 2.1, 3° Vrijstellingenbesluit)
Huidig artikel 2.1, 3° handelt over zonnepanelen of zonneboilers op een plat dak of iets boven de dakrand, en zonnepanelen of zonneboilers geïntegreerd in het hellende dakvlak.
Sinds 17 april 2025 zijn ook stekkerzonnepanelen toegelaten in Vlaanderen. Deze zonnepanelen kunnen worden bevestigd aan gevels of aan balkonafsluitingen.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-4855c3f73881fb555dd4389d (cited by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Hoewel deze aanzien kunnen worden als gebruikelijke technische constructies wordt thans een specifieke vrijstelling voorzien, om alle twijfel weg te nemen.
Punt 4° (art. 2.1, 4° Vrijstellingenbesluit)
Voortaan worden alle binnenverbouwingen (zonder functiewijziging of wijziging van het aantal woongelegenheden) vrijgesteld van vergunning. De binnenverbouwingen met stabiliteitsaspecten worden dus van het Besluit Meldingen naar het Vrijstellingenbesluit overgeheveld.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld gelet op de geringe impact en omvang van de handelingen.
Punt 5° (art. 2.1, 8° Vrijstellingenbesluit)
Artikel 2.1, 8°, bevat de vrijstelling voor de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur.
Ook warmtepompen en airco’s worden beschouwd als niet-overdekte constructies, en zouden in zij- en achtertuin tot op 1 meter van de perceelsgrens geplaatst kunnen worden.
Sinds voormeld besluit van de Vlaamse Regering van 6 juni 2024 geldt een afzonderlijke vrijstelling voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur.
Deze twee meter werd ingegeven vanuit de bekommernis om geluidsoverlast in te perken.
Om te voorkomen dat bovengrondse onderdelen van warmtepompen en airco’s in zij- of achtertuin toch geplaatst zouden worden op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, wordt expliciet voorzien dat de vrijstelling voor de plaatsing van niet-overdekte constructies niet geldt voor die bovengrondse onderdelen.
Op die manier wordt ook hier rekening gehouden met mogelijke geluidshinder.
Bovendien is de plaatsing ervan binnen gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen of aan niet-beschermde maar in de vastgestelde inventaris van bouwkundig erfgoed-opgenomen gebouwen niet vrijgesteld (zie artikel 2.2, 6°)
Punt 6° (art. 2.1, 8/1° Vrijstellingenbesluit)
Zoals aangegeven geldt er sinds voormeld besluit van de Vlaamse Regering van 6 juni 2024 een afzonderlijke vrijstelling voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s.
Dit betekent echter niet dat zij niet langer beschouwd zouden worden als een gebruikelijke technische constructie, die onder voorwaarden vrijgesteld zijn (zie artikel 2.1, 14°).
Sommigen zouden echter van oordeel kunnen zijn dat aangezien warmtepompen en airco’s letterlijk vermeld zijn in punt 8°/1, een plaatsing op het plat dak niet langer vrijgesteld zou zijn .
Om hierover geen discussie te laten bestaan, wordt de plaatsing op een plat dak expliciet vrijgesteld in punt 8°/1.
Daarnaast wordt niet langer gesproken over ‘in een voortuin, een zijtuin en een achtertuin’ maar over ‘de tuin’ – waardoor elk soort tuin gevat wordt.
Idem voor gevel, ook hierdoor wordt elk soort gevel gevat (plaatsing tegen de voorgevel kon immers ook op basis van artikel 2.1, 14°).
Punt 7° en 8° (art. 2.1, 9° en 9°/1 Vrijstellingenbesluit)
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-e692e8f95ca8cde8928c88f7 (context by lk-25165a94-d2ef-4f27-bdb1-3edc581a73df)

```text
Punt 9° en 9°/1, van artikel 2.1 Vrijstellingenbesluit gaan over vergunningsplichtig blijven van overwelven of inbuizen van grachten en waterlopen, behalve in geval van een overwelving of inbuizing van een baangracht (onder bepaalde voorwaarden).
De vrijstelling voor inbuizing of overwelving van baangrachten geldt in volgende gevallen:
Aan en bij hoofdzakelijk vergunde of vergund geachte woningen (artikel 2.1, 9° en 9°/1 )
Dus niet voor onbebouwde percelen of nog niet vergunde woningen
Aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen (artikel 3.1, 8° en 8/1°)
Dus niet voor onbebouwde percelen of nog niet vergunde gebouwen
Toegang tot agrarische bedrijfsgebouwen en percelen voor land- en tuinbouw in agrarisch gebied (artikel 5.2, 3° en 3°/1)
Dus niet voor een landbouwperceel gelegen in een niet agrarische bestemming.
In welbepaalde plannen (o.a. landinrichtingsprojecten, natuurinrichtingsprojecten, beheer-plannen, ruilverkavelingen) (artikel 6.2 )
Toegang tot installaties van algemeen belang (artikel 11.7)
Bedoeling van de regeling was om de noodzakelijke toegang naar een woning of gebouw of terrein te vrijwaren, zij het voor baangrachten.
Gezien deze doelstelling niet helemaal bereikt wordt, wordt thans de vrijstelling voor het overwelven of inbuizen van een baangracht opgenomen in hoofdstuk 12/1, zodat deze niet gekoppeld is aan een welbepaald gebouw of gebied.
Vandaar dat punt 9°/1 wordt opgeheven, en de verwijzing in punt 9° wordt aangepast.
Punt 9° (art. 2.1, 14° Vrijstellingenbesluit)
Daar artikel 2.1, 3° Vrijstellingenbesluit de vrijstelling bevat voor de plaatsing van zonnepanelen en zonneboilers en punt 8/3° deze inzake de bovengrondse onderdelen van warmtepompen en airco’s, worden zonnepanelen, zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s uitgesloten van de vrijstelling, opgenomen in punt 14° (vrijstelling voor gebruikelijke technische constructies aan of op een woning).
Dit heeft tot gevolg dat bij plaatsing op een plat dak de afstand van twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur geldt.
Artikel 3. (artikel 2.2 Vrijstellingenbesluit)
Punt 1°
Door de wijziging van artikel 2.2 bij besluit van 7 juni 2024 is er in artikel 2.2 sprake van zowel “tot” als “tot en met”.
Voor deze wijziging was er alleen sprake van ‘tot’, waarbij dit gelezen werd als ‘tot en met’.
```

### flemish-notification-acts-decree-2010-07-16 p-c9b89f04b6eee1ffd0056a26 (cited by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Art. 1
HOOFDSTUK 2. - Aanwijzing van meldingsplichtige handelingen met toepassing van artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening
```

### flemish-notification-acts-decree-2010-07-16 p-b952af8c5d0b1d0a3afcee09 (cited by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Art. 2-5, 5/1, 5/2, 6
HOOFDSTUK 3. - Indienings- en betekeningswijze van de melding
```

### flemish-notification-acts-decree-2010-07-16 p-e363e26891ddfb18e9248ee1 (context by lk-7f7d77c8-fafa-42d2-b597-47032ead75c3)

```text
Art. 7
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-permit-decree-2014 p-d1588154ee4060d3068365af (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§3. De termijnen, vermeld in paragraaf 1, gaan altijd in op de dag na de datum dat de vergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten.
```

### flemish-permit-decree-2014 p-9856e452169670efc4733eea (cited by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§4. Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd.
In afwijking van het eerste lid, worden de termijnen, vermeld in paragraaf 1, als termijnen van orde beschouwd als de vergunningsaanvraag het gevolg is van een wijziging of aanvulling van de indelingslijst waardoor een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd. In voorkomend geval mag de exploitatie worden voortgezet tot een definitieve beslissing wordt genomen over de vergunningsaanvraag.
```

### flemish-permit-decree-2014 p-72c994614513dcb9b281b3f4 (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-f0046b67956f7b92789e26e3 (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
Als de bevoegde overheid, vermeld in artikel 15 of artikel 52, vaststelt dat een onregelmatigheid die kan leiden tot een vernietiging van de beslissing, is begaan, kan ze de onregelmatigheid herstellen. De bevoegde overheid, vermeld in artikel 52, kan ook van die mogelijkheid gebruikmaken om onregelmatigheden te herstellen die de bevoegde overheid, vermeld in artikel 15, heeft begaan.
De bevoegde overheid kan in voorkomend geval:
1° een nieuw openbaar onderzoek organiseren;
2° het advies van de omgevingsvergunningscommissie, vermeld in artikel 16, § 1, of de adviezen, vermeld in artikel 24, artikel 42 of artikel 59, alsnog, dan wel een tweede keer inwinnen.
```

### flemish-permit-decree-2014 p-1dd1060a16d434ee26a4d8d2 (cited by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:
1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;
2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is.
```

### flemish-permit-decree-2014 p-0c200269f70319e1d1e85938 (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§2. De termijnen, vermeld in paragraaf 1, worden van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:
1° als met toepassing van artikel 30, derde lid, een openbaar onderzoek georganiseerd wordt;
2° als toepassing wordt gemaakt van de administratieve lus, vermeld in artikel 13;
3° als de vergunningsaanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat waarover de gemeenteraad beslissingsbevoegdheid heeft.
De mededeling van de termijnverlenging wordt aan de aanvrager verzonden vóór de einddatum van de normale beslissingstermijn.
```

### flemish-permit-decree-2014 p-91bef2037fdc781c4c7f8a9b (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
Het college van burgemeester en schepenen of zijn omgevingsambtenaar is bevoegd voor de aktename van meldingsplichtige handelingen en de meldingsplichtige exploitatie of de weigering ervan.
Onverminderd artikel 5.2.1 van het DABM geldt de omgevingsvergunning als aktename voor dat deel van het project dat meldingsplichtig is als tegelijkertijd uitspraak wordt gedaan over de vergunningsaanvraag en de melding. In het geval de vergunning wordt geweigerd, wordt aan de melding geen verder gevolg gegeven.
```

### flemish-permit-decree-2014 p-aaf7a43a8c67347255d1795a (cited by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
De bevoegde overheid, vermeld in artikel 107, gaat na of de gemelde handelingen of exploitatie meldingsplichtig zijn of niet verboden zijn bij of krachtens:
1° artikel 5.4.3, § 3, van het DABM;
2° artikel 4.2.2, § 1, en artikel 4.2.4 van de VCRO.
De bevoegde overheid, vermeld in artikel 107, neemt een beslissing over de melding binnen een termijn van:
1° twintig dagen als de melding louter betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse;
2° dertig dagen in alle andere gevallen.
Deze overheid stelt de persoon die de melding heeft verricht binnen dezelfde termijn daarvan in kennis. De termijnen, vermeld in het tweede lid, gaan in op de dag na de datum van de melding.
Als geen beslissing is genomen en ter kennis gebracht aan de persoon die de melding heeft verricht binnen de termijn, vermeld in het tweede lid, wordt de melding geacht te zijn geakteerd.
```

### flemish-permit-decree-2014 p-6013a581d810fb30d3308212 (cited by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
Het project mag worden uitgevoerd of geëxploiteerd de dag na de datum van de betekening van de meldingsakte dan wel de dag na het verstrijken van de beslissingstermijn als de melding geacht wordt te zijn geakteerd.
De vervalregeling, vermeld in artikel 99 en 101, is van overeenkomstige toepassing op de meldingsakte.
```

### flemish-permit-decree-2014 p-46771a9dc3f2b05ce4723aa3 (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
§ 1. Er bestaan twee onderscheiden procedures voor het verlenen van de omgevingsvergunning in eerste administratieve aanleg, namelijk:
1° de gewone vergunningsprocedure, vermeld in afdeling 2;
2° de vereenvoudigde vergunningsprocedure, vermeld in afdeling 3.
```

### flemish-permit-decree-2014 p-486431e605800772d58b67e5 (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
De melding wordt per beveiligde zending bezorgd aan de bevoegde overheid, vermeld in artikel 107.
```

### flemish-permit-decree-2014 p-61b929ef99b3b85b3066adb3 (cited by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
De exploitant van een ingedeelde inrichting of activiteit die meldingsplichtig is geworden door aanvulling of wijziging van de indelingslijst, deelt binnen een termijn van zes maanden te rekenen vanaf de dag na de datum van de inwerkingtreding van die aanvulling of wijziging het bestaan van de exploitatie mee aan de bevoegde overheid, vermeld in artikel 107.
In afwijking van artikel 112 mag de exploitatie worden voortgezet.
```

### flemish-permit-decree-2014 p-2fee2248ac7d0e19526ef05a (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
§ 1. De bevoegde overheid, vermeld in artikel 107, kan in de meldingsakte voorwaarden, met inbegrip van bijzondere milieuvoorwaarden, opleggen.
De bevoegde overheid, vermeld in artikel 107, kan ook tijdens de exploitatie bijzondere milieuvoorwaarden opleggen aan de exploitatie van de ingedeelde inrichting of activiteit. In dat geval bezorgt de bevoegde overheid haar beslissing daartoe per beveiligde zending aan de persoon die de melding heeft verricht.
```

### flemish-permit-free-acts-decree-2010-07-16 p-b3a030b9950e11441a623c65 (context by lk-05958d50-a124-4502-a274-812a6716cd4c)

```text
Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2.
----------
(1)<BVR 2018-09-28/07, art. 23, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2025-10-24/24, art. 84, 022; Inwerkingtreding : 01-12-2025>
HOOFDSTUK 12. - Telecommunicatie
```

### flemish-permit-free-acts-decree-2010-07-16 p-605c949c5f9e5c928b77d09d (cited by lk-05958d50-a124-4502-a274-812a6716cd4c)

```text
Art. 12.1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen met betrekking tot zend- en ontvangstinstallaties voor telecommunicatie :
1° de plaatsing van de volledige installatie, binnen in bestaande gebouwen of constructies. In voorkomend geval wordt de zend- en ontvangstinstallatie geplaatst achter materialen die er hetzelfde uitzien als de bestaande materialen, maar die radiogolven doorlaten;
2° [1 de plaatsing van een installatie voor telecommunicatie aan de buitenkant van bestaande gebouwen of constructies, in de kleur van de gevel of de constructie, of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt;]1
3 de plaatsing van een installatie op een bestaand gebouw gelegen in een industriegebied in de ruime zin. De totale hoogte van de dragende structuur bedraagt maximaal 5 meter boven het gebouw. De bijbehorende technische installatie wordt ondergebracht in het gebouw, ondergronds of op het dak;
4° de plaatsing van een installatie op een [3 ...]3 vergunde pyloon of mast op voorwaarde dat de hoogte niet toeneemt [3 ...]3;
5° de plaatsing van een installatie aan een bestaande vergunde hoogspanningspyloon, op voorwaarde dat de hoogte met maximaal vijf meter toeneemt en de bijbehorende technische installatie ondergronds geplaatst wordt of onmiddellijk aansluit bij de pyloon [3 , met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator]3;
6° de plaatsing van installaties op bestaande verlichtingspalen, met inbegrip van de vervanging ervan, op openbaar domein, op voorwaarde dat de installatie niet meer dan vijf meter boven de verlichtingsarmatuur of boven de bestaande infrastructuur uitsteekt;
7° de plaatsing van installaties en constructies ter verzekering van de stabiliteit en veiligheid bij bestaande installaties;
[1 8° [3 de plaatsing op de grond van installaties met een maximale hoogte van vijf meter, en de bij deze installaties horende ondergrondse constructies waarbij het maximaal bovengronds volume per openbare telecommunicatie-operator als volgt bedraagt :
a) drie kubieke meter als het hoogste punt van de hoogste antenne lager is dan 15 meter boven het maaiveld;
b) vijf kubieke meter als het hoogste punt van de hoogste antenne lager is dan 25 meter boven het maaiveld;
c) tien kubieke meter als het hoogste punt van de hoogste antenne lager is dan 35 meter boven het maaiveld;
d) dertig kubieke meter als het hoogste punt van de hoogste antenne hoger is dan 35 meter boven het maaiveld;]3]1
[3 9° de plaatsing op openbaar domein van installaties met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator en met een maximale hoogte van vijf meter.]3
----------
(1)<BVR 2016-07-15/42, art. 29, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 24, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8e12af729958e11f0e97f1e9 (context by lk-05958d50-a124-4502-a274-812a6716cd4c)

```text
Art. 12.2.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor de plaatsing van de volgende schotelantennes :
1° een schotelantenne met een maximale diameter van 80 centimeter, geplaatst op hellende daken achter de dakrand of tegen de achtergevel van gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur;
2° een schotelantenne met een maximale diameter van 120 centimeter, geplaatst op een plat dak, op voorwaarde dat de hoogte beperkt blijft tot 150 centimeter;
3° een schotelantenne met een maximale diameter van 120 centimeter, in de achtertuin, op voorwaarde dat de hoogte beperkt blijft tot 150 centimeter.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-0bff45f5-37b0-44f5-9420-81454ef21e62, lk-157f3d82-019d-4e3e-af49-f944c8683f3c, lk-23bf2424-fccd-4e23-bda0-f369868a4e62)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-0bff45f5-37b0-44f5-9420-81454ef21e62, lk-157f3d82-019d-4e3e-af49-f944c8683f3c, lk-23bf2424-fccd-4e23-bda0-f369868a4e62)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-23bf2424-fccd-4e23-bda0-f369868a4e62)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen;
[2 14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.]2
----------
(1)<BVR 2014-01-17/15, art. 2, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 666, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 38, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>
(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8875e1801c927d596c64b197 (context by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-23bf2424-fccd-4e23-bda0-f369868a4e62)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-cc97b77cfc8a04a3df02d513 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-23bf2424-fccd-4e23-bda0-f369868a4e62)

```text
Artikel 1.1.In dit besluit wordt verstaan onder :
1° achtergevel : gevel die geen voorgevel of zijgevel is;
2° achtertuin : tuingedeelte van het goed dat geen voortuin of zijtuin is;
[1 2° /1. afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;]1
3° agrarisch gebied in de ruime zin : elk gebied, hoofdzakelijk bestemd voor de landbouw, ook als het onderworpen is aan bijzondere voorwaarden;
[4 3° /0 baangracht: een gracht die parallel loopt met een weg en als prioriteit heeft het hemelwater van de weg [5 ...]5 op te vangen, te infiltreren en af te voeren en die geen ingedeelde waterloop is;]4
3° /1. [5 erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid]5;
[3 3° /2. gebied met middelgrote kans op overstromingen: het als dusdanig vastgestelde gebied, in bijlage IV en V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;]3
4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;[4 Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed]4;
5° industriegebied in de ruime zin : elk gebied, bestemd voor industrie en [5 bedrijvigheid]5, ook als het onderworpen is aan bijzondere voorwaarden;
6° niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;
7° [4 ...]4;
8° open afsluiting : afsluiting in draad of draadgaas;
[5 8° /1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;]5
[3 ...]3
9° Ramsargebied : een gebied dat aangewezen is krachtens de overeenkomst inzake watergebieden die van internationale betekenis zijn, opgemaakt in Ramsar op 2 februari 1971;
10° schuilhok : een eenvoudige constructie, waarin een of meer weidedieren tijdelijk kunnen verblijven. Schuilhokken zijn geenszins uitgerust zoals stallen, die bestemd zijn om dieren permanent te huisvesten;
11° [5 voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels]5;
12° voorgevellijn : de lijn die gevormd wordt door de voorgevel of voorgevels door te trekken tot op de zijgrenzen van het goed;
13° voortuin : gedeelte van het goed dat voor de voorgevellijn [5 of voorgevellijnen]5 van het hoofdgebouw ligt;
```

### flemish-permit-free-acts-decree-2010-07-16 p-5e852954790032a399c3d2f7 (context by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-23bf2424-fccd-4e23-bda0-f369868a4e62)

```text
14° woongebied in de ruime zin : elk gebied, bestemd voor de oprichting van residentiële woningen, ook als het onderworpen is aan bijzondere voorwaarden;
15° [5 zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw]5;
16° zijtuin : gedeelte van het goed dat ter hoogte van een zijgevel ligt;
[5 16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan]5.
----------
(1)<BVR 2016-07-15/42, art. 1, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2019-04-26/48, art. 95, 014; Inwerkingtreding : 01-01-2019>
(3)<BVR 2022-11-25/07, art. 17, 018; Inwerkingtreding : 01-01-2023>
(4)<BVR 2024-06-07/26, art. 1, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 1, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c3f15c4b9fc86725c1d9fe40 (context by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1)

```text
In artikel 1.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 25 november 2022 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 3°/0 worden de woorden “en de aanpalende percelen” opgeheven;
2° punt 3°/1 wordt vervangen door wat volgt:
“3°/1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;”;
3° in punt 5° wordt het woord “ambacht” vervangen door het woord “bedrijvigheid”;
4° een punt 8°/1 wordt ingevoegd, dat luidt als volgt:
“8°/1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;”;
5° punt 11° wordt vervangen door wat volgt:
“11° voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels;”;
6° in punt 13° worden tussen de woorden “voor de voorgevellijn” en de woorden “van het hoofdgebouw” de zinsnede “of voorgevellijnen” ingevoegd;
7° punt 15° wordt vervangen door wat volgt:
“15° zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw;
8° er wordt een punt 16 ° toegevoegd dat luidt als volgt:
“16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan.“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-241d78e420519f38a6642a94 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1)

```text
In artikel 2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° aan punt 8° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;”;
6° in punt 8/1° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
7° in punt 9° wordt de zinsnede “vermeld in punt 9°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3”;
8° punt 9°/1 wordt opgeheven;
9° aan punt 14° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1)

```text
In artikel 2.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 17 januari 2014, 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 2.1, 1° tot 5°” vervangen door de zinsnede “artikel 2.1, 1° tot en met 5°” en wordt de zinsnede “11° tot 14°” vervangen door de zinsnede “11° tot en met 14°”;
2° er wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.”.
```

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-23bf2424-fccd-4e23-bda0-f369868a4e62)

```text
Art. 2.2.De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° [3 ...]3
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
[5 6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5.
----------
(1)<BVR 2014-01-17/15, art. 3, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 7, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2024-06-07/26, art. 4, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 3. - Handelingen in, aan en bij andere gebouwen dan woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-066c797f-b3a8-4191-98f5-20db1a5a77a1, lk-23bf2424-fccd-4e23-bda0-f369868a4e62)

```text
Art. 3.1.[2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :
1° [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;
2° [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
2/1° [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;
3° [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]6;
4° [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [1 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]1
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
[1 7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1
[5 7° /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5
8° [5 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [6 vermeld in artikel 12/1.3 van dit besluit]6]5]3;
[5 8° /1 het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken;
[1 10° [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5. [6 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]6;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### flemish-permit-free-acts-decree-2010-07-16 p-efc534bfca2b33939fbe954b (cited by lk-0bff45f5-37b0-44f5-9420-81454ef21e62, lk-157f3d82-019d-4e3e-af49-f944c8683f3c)

```text
Art. 13.1.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-0887e8391b47c67ebce7d3c6 (cited by lk-0bff45f5-37b0-44f5-9420-81454ef21e62, lk-157f3d82-019d-4e3e-af49-f944c8683f3c)

```text
Art. 13.2.Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :
1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;
2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, [2 vastgesteld]2 met toepassing van artikel [1 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed]1 [5 of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde]5 ;
3° [4 het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;]4
[4 4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.]4
[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.]4
----------
(1)<BVR 2014-01-17/15, art. 11, 004; Inwerkingtreding : onbepaald >
(2)<BVR 2015-12-04/12, art. 64, 007; Inwerkingtreding : 01-01-2016>
(3)<BVR 2015-11-27/29, art. 684, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 21, 021; Inwerkingtreding : 24-08-2024>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b71a12493a95ced571d2f1a6 (context by lk-0bff45f5-37b0-44f5-9420-81454ef21e62)

```text
Art. 13.3. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige afbraak of volledige bovengrondse afbraak van een bestaande pyloon of mast en aanhorigheden zoals leidingen en omvormingsstations.]1
----------
(1)<Ingevoegd bij BVR 2018-09-28/07, art. 28, 012; Inwerkingtreding : 22-11-2018>
HOOFDSTUK 13/1.
<Opgeheven bij BVR 2021-04-02/34, art. 2, 017; Inwerkingtreding : 01-05-2022>
```

### flemish-permit-free-acts-decree-2010-07-16 p-a1b569eaf483168d9cd65c91 (context by lk-0bff45f5-37b0-44f5-9420-81454ef21e62, lk-157f3d82-019d-4e3e-af49-f944c8683f3c)

```text
Art. 1.5. [1 Overeenkomstig artikel 4.2.3. van de Vlaamse Codex Ruimtelijke Ordening zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 4, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-permit-free-acts-decree-2010-07-16 p-a3775510372d460760d7d5e1 (context by lk-157f3d82-019d-4e3e-af49-f944c8683f3c)

```text
Art. 12/1.6. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van volgende infrastructuur ter inrichting van een vrije zwemzone als vermeld in hoofdstuk 5.32, subafdeling 5.32.8.5 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne:
1° voorzieningen die voortvloeien uit de verplichtingen of maatregelen opgelegd bij titel II van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, of uit een risicobeoordeling als vereist door die regelgeving;
2° installaties voor het afbakenen, beveiligen en toegankelijk maken van de zwemzone, zoals steigers, infoborden, toegangsvoorzieningen, drijvende constructies, boeien en signalisatie;
3° basisvoorzieningen inzake hygiëne en afvalbeheer.
De vrijstelling, vermeld in het eerste lid, geldt wanneer aan al de volgende voorwaarden is voldaan:
1° het gaat om een vrije zwemzone die toegankelijk is of openbaar voor iedereen om te zwemmen, al dan niet binnen bepaalde openingstijden en al dan niet tegen betaling van een toegangsprijs;
2° de vrije zwemzone beschikt over een goedgekeurde risicoanalyse van het Departement Zorg en een akte name voor een melding van een vrije zwemzone;
3° het betreft geen gebouwen.]1
----------
(1)<Ingevoegd bij BVR 2026-10-16/09, art. 34, 025; Inwerkingtreding : 06-12-2026>
HOOFDSTUK 13. - Afbraak
```

### flemish-permit-free-acts-decree-2010-07-16 p-d9a609972057f6d38647bd17 (context by lk-22df8b82-6cba-4e30-8224-e28cde55b19d, lk-37266f26-5470-481e-8120-7c63d2521295)

```text
(1)<BVR 2023-05-12/17, art. 16, 020; Inwerkingtreding : 01-01-2024>
HOOFDSTUK 10. - Openbaar domein
```

### flemish-permit-free-acts-decree-2010-07-16 p-768bbeec3c015f9fc1e3feaf (cited by lk-22df8b82-6cba-4e30-8224-e28cde55b19d, lk-37266f26-5470-481e-8120-7c63d2521295)

```text
Art. 10.Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de uitvoering van de volgende handelingen op openbaar domein of op een terrein dat na de handelingen tot het openbaar domein zal behoren :
1° de aanleg [4 ...]4 van verhardingen waarvan [5 de totale bijkomende oppervlakte van de voorgenomen ruimtelijk samen horende handelingen]5 [4 300]4 vierkante meter of minder bedraagt, met een reliëfwijziging van minder dan 50 cm;
2° [5 het geheel of gedeeltelijk wijzigen van een bestaande verharding. De vrijstelling geldt niet als de bestaande verharding een waterdoorlatend karakter heeft en vervangen wordt door een niet-waterdoorlatende verharding]5 ;
3° de aanleg van verhoogde kruispunten, verkeersdrempels en andere verkeersremmende ingrepen binnen de bestaande verhardingsbreedte;
4° gebruikelijke ondergrondse constructies en aansluitingen [2 , zoals installaties voor het transport of de distributie van drinkwater, [5 hemelwater,]5 afvalwater, elektriciteit, [4 aardgas, warmte- en koudenetleidingen en andere nutsvoorzieningen]4]2;
5° gebruikelijke aanhorigheden;
6° [6 de aanleg van overdekte fietsenstallingen met een totale maximale oppervlakte van 100 vierkante meter en een maximale hoogte van 5 meter, op voorwaarde dat het hemelwater dat erop valt, ter plaatse in de bodem infiltreert]6;
7° de ondergrondse aanhoging of uitdieping [5 of herprofilering tot een diepte of hoogte van 50 cm]5 van waterlichamen of de versteviging [6 of herprofilering]6 van oevers, [5 ...]5;
8° waterbeheersingswerkzaamheden die niet zonder acuut gevaar of schade kunnen worden uitgesteld, zoals het doorbreken van waterkeringen bij rechtstreeks overstromingsgevaar;
9° strand- en duinophogingen, strand- en duinverbredingen, het slopen van niet meer gebruikte strandhoofden;
10° de plaatsing van [6 ...]6 niet-overdekte terrassen bij horecazaken;
11° kleinschalige faunavoorzieningen langs wegen, spoorwegen en waterlopen;
[2 12° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, als de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter.]2
[5 13° de plaatsing van elektrische laadinfrastructuur, met uitzondering van gebouwen;
14° de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten in opdracht van of na goedkeuring of machtiging van de waterloopbeheerder]5
[6 15° de plaatsing van zonnepanelen en aanhorigheden ervan op openbaar domein door, in opdracht van of met toestemming van de wegbeheerder in de berm of op het talud van autosnelwegen of spoorwegen, op minder dan dertig meter van de grens van de wegverharding of de spoorrail. Deze vrijstelling geldt niet in ruimtelijk kwetsbaar gebied;
16° de vervanging van bruggen, tunnels en vergelijkbare constructies door kennelijk dezelfde constructies om veiligheidsredenen of om de draagkracht te verhogen]6.
----------
(1)<BVR 2010-11-26/06, art. 1, 002; Inwerkingtreding : 01-12-2010>
(2)<BVR 2016-07-15/42, art. 27, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-permit-free-acts-decree-2010-07-16 p-d8980cd901f08830c10c119d (cited by lk-22df8b82-6cba-4e30-8224-e28cde55b19d, lk-37266f26-5470-481e-8120-7c63d2521295)

```text
(3)<BVR 2015-11-27/29, art. 682, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2018-09-28/07, art. 21, 012; Inwerkingtreding : 22-11-2018>
(5)<BVR 2024-06-07/26, art. 17, 021; Inwerkingtreding : 01-01-2025>
(6)<BVR 2026-02-06/03, art. 20, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 11. - Algemeen belang
```

### flemish-permit-free-acts-decree-2010-07-16 p-5b36c2d9b6f1ccd35642071a (context by lk-22df8b82-6cba-4e30-8224-e28cde55b19d, lk-37266f26-5470-481e-8120-7c63d2521295)

```text
Art. 11.1.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor door de overheid of in opdracht van de overheid geplaatste kleinschalige technische infrastructuur, om gegevens over gezondheids-, milieu- of veiligheidsaspecten te verzamelen of bekend te maken.
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor technische constructies van algemeen belang als aan al de volgende voorwaarden voldaan is:
1° de maximale hoogte is beperkt tot vijf meter boven het maaiveld;
2° het maximale bovengrondse volume is beperkt tot:
a) dertig kubieke meter op privaat domein. De vrijstelling geldt niet in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972 en wanneer de constructie zich op minder dan 30 meter bevindt van gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn;
b) zestig kubieke meter op openbaar domein.]2
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2026-02-06/03, art. 21, 023; Inwerkingtreding : 01-03-2026>
```


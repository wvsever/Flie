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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-c8998190-acc5-4661-b8b3-2aec8c54432b

- inputSha256: `9508bbf6b271a179d85a88a00f1521816cadb2b0e895aa4a84dd0b558c39afc7`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-e4d86e37b7d97d1567f5533e (cited), flemish-housing-code-government-decree-2021/p-a123eb0f3464e53b694472de (cited), flemish-housing-code-government-decree-2021/p-a47cd623258fffe94d045b07 (cited), flemish-housing-code-government-decree-2021/p-c55b9d9fcc004167f51b3c87 (context), flemish-housing-code-government-decree-2021/p-1dead1df2975673193cba4d0 (cited), flemish-housing-code-government-decree-2021/p-ea8475f82e7225f793621610 (cited), flemish-housing-code-government-decree-2021/p-7a108166025a0c99da4f5f90 (context), flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8998190-acc5-4661-b8b3-2aec8c54432b","kind":"obligation","title":"Besluit Vlaamse Codex Wonen arts. 5.187, 5.188 and 5.190 (versions from 1 July 2025): the renovation allowance (tegemoetkoming) of this chapter is applied for at the single window (uniek loket) after the works of art. 5.189 § 2, 1° to 6° have been carried out, and all categories may be requested in one application; only occupants in income categories 3 and 4 qualify; the income ceilings in the text are base amounts that applied unchanged only until 31 December 2025 and are adapted every 1 January, so for applications in 2026 and from 1 January 2027 the adapted amounts count; the occupant may own no other full dwelling or building plot, and an allowance to a landlord who lets to a housing company is de minimis aid","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-a123eb0f3464e53b694472de","versionId":"1527421","versionStart":"2025-07-01","quote":"§ 1. De aanvraag van de tegemoetkoming wordt ingediend na de uitvoering van de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, bij het unieke loket.\nPer aanvraag kunnen alle categorieën, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, worden aangevraagd."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"3° inkomenscategorie 3: het inkomen bedraagt niet meer dan:\na) 42.340 euro voor een alleenstaande;\nb) 59.270 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;\nc) 59.270 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;\n4° inkomenscategorie 4: het inkomen bedraagt niet meer dan:\na) 24.230 euro voor een alleenstaande;\nb) 36.340 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;\nc) 36.340 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"De bewoner die niet voldoet aan de voorwaarden, vermeld in artikel 5.188, wordt ingedeeld in inkomenscategorie 1 als vermeld in het tweede lid."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-e4d86e37b7d97d1567f5533e","versionId":"1527419","versionStart":"2025-07-01","quote":"1° de bewoner heeft naast de premiewoning geen andere woning volledig in volle eigendom, tenzij het gaat om een ongeschikte verklaarde woning;\n2° de bewoner heeft naast de premiewoning geen perceel bestemd voor woningbouw, volledig in volle eigendom."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-a47cd623258fffe94d045b07","versionId":"1527421","versionStart":"2025-07-01","quote":"§ 2. De tegemoetkoming die met toepassing van dit hoofdstuk wordt toegekend aan de verhuurder, vermeld in artikel 5.186, eerste lid, 8°, wordt verleend met inachtneming van de voorwaarden, vermeld in de verordening (EU) nr. 2023/2832"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan."},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-ea8475f82e7225f793621610","versionId":"1527418","versionStart":"2025-07-01","quote":"De bedragen vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer 132,96 van oktober 2024 (basisjaar 2013). Ze worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing en afgerond naar het hogere tiental."}],"actor":{"text":"Applicant: the occupant holding the real right in the premium dwelling, or a landlord letting it for at least nine years to a housing company; the contractor is not the applicant.","evidenceIds":["e1","e7"]},"action":{"text":"The application is filed at the single window only after the works are carried out, and only applicants in income categories 3 and 4 qualify.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The income stays within the ceiling of category 3 or 4 as adapted on 1 January of the year of the application; the amounts under quantities are the base amounts.","evidenceIds":["e3","e8"]},{"text":"On the application date the occupant owns no other full dwelling (unless declared unfit) and no full building plot besides the premium dwelling; otherwise the occupant is placed in income category 1 and does not qualify.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"An allowance to a landlord who lets to a housing company is granted within the de minimis rules of Regulation (EU) 2023/2832.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Application after the works of categories 1° to 6° are carried out.","evidenceIds":["e1"]},{"text":"The amounts in the text are tied to the health index of October 2024. They are adapted every 1 January to the index of the preceding October and rounded up to the next ten euros. They applied as printed to applications from 1 July 2025 to 31 December 2025. Applications in 2026 fall under the amounts adapted on 1 January 2026, and applications from 1 January 2027 under those adapted on that day; neither set is archived.","evidenceIds":["e8"]}],"quantities":[{"text":"Base amount, not the amount for 2026 or 2027. Category 3: 42,340 euro for a single person; 59,270 euro for a single person with one dependant, plus 4,320 euro from the second dependant; 59,270 euro for other persons, plus 4,320 euro per dependant.","evidenceIds":["e3","e8"]},{"text":"Base amount, not the amount for 2026 or 2027. Category 4: 24,230 euro for a single person; 36,340 euro for a single person with one dependant, plus 4,320 euro from the second dependant; 36,340 euro for other persons, plus 4,320 euro per dependant.","evidenceIds":["e3","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); arts. 5.187, 5.188 and 5.190 are shown in their versions from 1 July 2025 (version IDs 1527418, 1527419 and 1527421); the indexation paragraph of art. 5.187 (passage p-ea8475f82e7225f793621610, health index of October 2024) is quoted. The adapted amounts for 2026 and 2027 are not archived. Later amendments were not verified.","Art. 5.186 (definitions, version from 1 July 2022, passage p-0022a405b68319ea46e11655) is cited only as context for the landlord definition.","The register entry REG-4a1509f9 says Flie shows the office what the customer will need and never applies for a premium, computes an amount or tells a customer that works qualify; the income test is the customer's business and must not be collected by Flie.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e1","e2","e5","e6","e8"],"note":"Start of the archived Codex Vlaanderen versions of arts. 5.187, 5.188 and 5.190. The landlord definition of art. 5.186 is older (1 July 2022)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The rule goes on, but its income ceilings change every 1 January: the printed base amounts applied as such only until 31 December 2025."},"verifiedOn":"2026-12-25"}}
```

## lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1

- inputSha256: `e8d75c23739753f63b6ccda6d44f65e17c9a8cf9ac908bbf4c3183389740d6f1`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-3db2f3bea7950706818ca601 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e2c4b16bdbb1d0b19149b207 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-10b8243bc8adc8a568eddf2f (context), flemish-energy-climate-various-provisions-2025-12-12/p-412f0cfa0361c261b7747c90 (context), flemish-energy-climate-various-provisions-2025-12-12/p-c6146a625fbc8f95b7f3276e (cited), flemish-energy-climate-various-provisions-2025-12-12/p-3649e5a3643069d6701ceae3 (context), flemish-energy-climate-various-provisions-2025-12-12/p-902f3088e94cc27478f0cb8b (context), flemish-energy-climate-various-provisions-2025-12-12/p-ced61f41d11da736d8c134f2 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-d6c9fb9c84451909f2ffbd1f (context), flemish-energy-climate-various-provisions-2025-12-12/p-b151dc99fd85a1b9b88c7b0a (cited), flemish-energy-climate-various-provisions-2025-12-12/p-0ef0c185302b71c5bf0b43fa (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1","kind":"amendment","title":"Historical rule until 31 December 2025, Energiebesluit art. 6.4.1/3 (sentence added by art. 17 of the Flemish single-desk premiums decree of 4 February 2022, in force from 1 July 2022): the premium of that article was requested within twelve months after the date of the EPC at construction and only once per dwelling or housing unit; art. 6.4.1/3 was repealed from 1 January 2026 and still applies, as in force on 31 December 2025, to applications filed before 1 January 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e2c4b16bdbb1d0b19149b207","quote":"Art. 17. Aan artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013, 27 november 2015 en 15 juli 2016, wordt een vijfde lid toegevoegd dat luidt als volgt:\n\"De aanvraag van de premie wordt ingediend binnen twaalf maanden na de datum van het energieprestatiecertificaat bij de bouw. De premie kan per woning of wooneenheid slechts één keer worden aangevraagd.\"."},{"id":"e2","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-c6146a625fbc8f95b7f3276e","quote":"Artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt opgeheven."},{"id":"e3","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-ced61f41d11da736d8c134f2","quote":"Artikel 6.4.1/3 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2025, blijft van toepassing op aanvragen die voor 1 januari 2026 zijn ingediend."},{"id":"e4","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-b151dc99fd85a1b9b88c7b0a","quote":"Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Applicants for the Energiebesluit art. 6.4.1/3 premium whose application was filed before 1 January 2026.","evidenceIds":["e1","e3"]},"action":{"text":"Art. 17 added the twelve-month request deadline after the EPC at construction and the once-per-dwelling limit; since 1 January 2026 the article is repealed and survives only for applications filed before that date.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Art. 17 entered into force on 1 July 2022 (art. 50, 2°); the repeal by art. 39 of the decision of 12 December 2025 took effect on 1 January 2026 (art. 95).","evidenceIds":["e8","e2","e4"]}],"timing":[{"text":"Twelve months after the date of the EPC at construction, for applications filed before 1 January 2026; no new applications under art. 6.4.1/3 from 1 January 2026.","evidenceIds":["e1","e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, LEGISLATION; SHA-256 45e5fcbe…); the passages carry no version dates. Under its art. 50, 2° the decree entered into force on 1 July 2022 except arts. 11, 21, 37 to 42 and 49, which do not include this article. The current Energiebesluit text was read in flemish-energy-decree-2010 (Codex Vlaanderen) and the Codex text valid on 7 January 2027.","The archived Energiebesluit shows art. 6.4.1/3 without text ('...') from 1 January 2026, and the Codex text valid on 7 January 2027 also shows no text for it. The content of the premium itself was not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","evidenceIds":["e1"],"note":"Atomic successor: art. 17 (Energiebesluit art. 6.4.1/3, repealed from 1 January 2026)"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e1"],"note":"Art. 50, 2°, of the decree of 4 February 2022, which does not list art. 17 among the exceptions."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2","e4","e3"],"note":"Exclusive, by date of the application. Art. 39 of the decision of 12 December 2025 repeals art. 6.4.1/3 from 1 January 2026 (art. 95)."},"transitional":[{"text":"For applications filed before 1 January 2026 art. 6.4.1/3 as in force on 31 December 2025 stays applicable.","evidenceIds":["e3"]}],"verifiedOn":"2026-12-25"}}
```

## lk-7bfcc303-f178-4180-a70f-15952a771642

- inputSha256: `b63af49862bb3a7587253ebfdb92812d5abf4c6e79b80491a5ed32d9ba243258`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-1dec4f426eea355038b59452 (context), flemish-single-desk-premiums-decree-2022-02-04/p-dda06e328736e0f20ec97cec (cited), flemish-single-desk-premiums-decree-2022-02-04/p-3db2f3bea7950706818ca601 (context), flemish-energy-decree-2010/p-0b75e7832d44e4e17136701f (context), flemish-energy-decree-2010/p-c8c22825c5901228700013bb (cited), flemish-energy-decree-2010/p-bb395840a5aba82816657dca (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7bfcc303-f178-4180-a70f-15952a771642","kind":"amendment","title":"Flemish single-desk premiums decree of 4 February 2022, art. 15 (in force from 1 July 2022): under art. 6.4.1/1/5 of the Energiebesluit the premium for a control device can only be paid for invoices dated in the 24 months before the application date; because the premium covers only investments executed and invoiced from 1 January 2021 to 31 December 2024, an application can in practice succeed only until about 31 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-dda06e328736e0f20ec97cec","quote":"Art. 15. In artikel 6.4.1/1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt tussen het derde en het vierde lid een lid ingevoegd, dat luidt als volgt:\n\"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.\"."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024"},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Investors applying for the Energiebesluit art. 6.4.1/1/5 control-device premium.","evidenceIds":["e1","e3"]},"action":{"text":"Art. 15 inserted the 24-month invoice window; the current article still provides that the premium can only be paid for invoices dated in the 24 months before the application date.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The premium covers only investments executed and invoiced from 1 January 2021 to 31 December 2024.","evidenceIds":["e3"]},{"text":"Art. 15 entered into force on 1 July 2022 (art. 50, 2°).","evidenceIds":["e8"]}],"timing":[{"text":"Invoices dated within the 24 months before the application date.","evidenceIds":["e2"]},{"text":"Consequence of both limits read together: an invoice of 31 December 2024, the last possible day, is more than 24 months old for applications made in January 2027. The text prints no last application day and does not say how the 24 months are counted.","evidenceIds":["e2","e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, LEGISLATION; SHA-256 45e5fcbe…); the passages carry no version dates. Under its art. 50, 2° the decree entered into force on 1 July 2022 except arts. 11, 21, 37 to 42 and 49, which do not include this article. The current Energiebesluit text was read in flemish-energy-decree-2010 (Codex Vlaanderen) and the Codex text valid on 7 January 2027.","The premium itself, its amount and the last application date that follows from the window are stated in lk-c8c22825-c590-4228-a000-13bbc3d4e5f6.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","evidenceIds":["e1"],"note":"Atomic successor: art. 15 (Energiebesluit art. 6.4.1/1/5)"},{"type":"AMENDS","target":"lk-c8c22825-c590-4228-a000-13bbc3d4e5f6","evidenceIds":["e1","e2"],"note":"Inserted the 24-month invoice window that the target states as part of art. 6.4.1/1/5."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e1"],"note":"Art. 50, 2°, of the decree of 4 February 2022, which does not list art. 15 among the exceptions."},"applicationUntil":{"status":"UNKNOWN","note":"The article has no end date in the archived text. Its invoice window makes the premium unusable for applications more than 24 months after 31 December 2024, that is from about 1 January 2027; the text does not say how the 24 months are counted, so no exact last day is stated."},"verifiedOn":"2026-12-25"}}
```

## lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65

- inputSha256: `35f9e652e67a56e5bef92eb721cc2315c14e3a552234db07854e4291ddd0cd61`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-21339a0f505b75968765ccb6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-98d317152e7839fe62291aa9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6f5ed7b4cbfc92756f8c29b4 (context), flemish-energy-decree-2010/p-ed8d4c715800e41c9c370ed8 (context), flemish-energy-decree-2010/p-b5346c4a2ca5b12fada143bb (cited), flemish-energy-decree-2010/p-1f77c33cd819a729c5efa8d8 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65","kind":"amendment","title":"Historical rule only for premium applications from 1 July 2022 to 31 December 2022, Energiebesluit art. 12.3.8 (reinstated by art. 33 of the Flemish single-desk premiums decree of 4 February 2022): in derogation from art. 6.4.1/6, § 5, premiums applied for before 1 January 2023 could be paid for invoices dated in the 27 months before the application date; the archived Energiebesluit shows art. 12.3.8 without text from 1 July 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-98d317152e7839fe62291aa9","quote":"Art. 33. Artikel 12.3.8 van hetzelfde besluit, opgeheven bij het besluit van de Vlaamse Regering van 26 januari 2018, wordt opnieuw opgenomen in de volgende lezing:\n\"Art. 12.3.8. In afwijking van artikel 6.4.1/6, § 5 van het Energiebesluit van 19 november 2010, kunnen de premies die voor 1 januari 2023 worden aangevraagd, worden uitbetaald voor facturen die zijn gedateerd in de periode van 27 maanden die voorafgaan aan de aanvraagdatum.\"."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-b5346c4a2ca5b12fada143bb","versionId":"1527413","versionStart":"2025-07-01","quote":"..."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Applicants for the energy premiums referred to in Energiebesluit art. 6.4.1/6, § 5 who applied before 1 January 2023.","evidenceIds":["e1"]},"action":{"text":"Art. 33 allowed premiums applied for before 1 January 2023 to be paid for invoices dated in the 27 months before the application date, by derogation from art. 6.4.1/6, § 5.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 33 entered into force on 1 July 2022 (art. 50, 2°).","evidenceIds":["e8"]},{"text":"The archived Energiebesluit shows art. 12.3.8 without text ('...') in its version from 1 July 2025.","evidenceIds":["e2"]}],"timing":[{"text":"Applications before 1 January 2023: invoices of the 27 preceding months.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, LEGISLATION; SHA-256 45e5fcbe…); the passages carry no version dates. Under its art. 50, 2° the decree entered into force on 1 July 2022 except arts. 11, 21, 37 to 42 and 49, which do not include this article. The current Energiebesluit text was read in flemish-energy-decree-2010 (Codex Vlaanderen) and the Codex text valid on 7 January 2027.","The act that removed the text of art. 12.3.8 from 1 July 2025 was not identified; the Codex text valid on 7 January 2027 also shows the article without text. The rule concerned only applications filed before 1 January 2023.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","evidenceIds":["e1"],"note":"Atomic successor: art. 33 (Energiebesluit art. 12.3.8, without text from 1 July 2025)"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e1"],"note":"Art. 50, 2°, of the decree of 4 February 2022, which does not list art. 33 among the exceptions."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Exclusive, by date of the application: the rule covers only premiums applied for before 1 January 2023. The payment of such a premium could come later. The article lost its text only from 1 July 2025."},"verifiedOn":"2026-12-25"}}
```

## lk-309ce473-54fe-4d31-bed2-7947dce8b964

- inputSha256: `650709b479d1ca9ef33cd88bb70f0c528dec53ff8f57aed261df925108e0460c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-045e57febad1369a0b37196c (context), flemish-vlarem-ii-1995/p-a7a8f80a0cee093e2582c5ae (cited), flemish-vlarem-ii-1995/p-0c99aaf635fd24d061767353 (context), flemish-vlarem-ii-1995/p-2b30b7ebfafc5426b5e5d3ed (cited), flemish-vlarem-ii-1995/p-c6704cd39ea95572aaaae14e (context), flemish-vlarem-ii-1995/p-214a1397736e9100e7a523e5 (context), flemish-vlarem-ii-1995/p-2d73abee04813caf6198ec99 (cited), flemish-vlarem-ii-1995/p-a7f34f85cb4f973eccddc3b3 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3a03fceab1e064b7456bbe8b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f2816fb8b96d4590983c61b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ae9c7e6c4331f20c3e1b730c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-309ce473-54fe-4d31-bed2-7947dce8b964","kind":"obligation","title":"VLAREM II art. 4.1.9.2.2 § 2 (version from 3 November 2026): for installations or activities marked 'A' in column 5 of the classification list, or for a technical unit or group of installations or activities that includes one, the environmental coordinator holds a master's degree in a field listed in annex 4.1.9.2.2, any master's degree with at least three years of useful in-house environmental experience, a bachelor's degree in a listed field with three years, or any bachelor's degree with five years; unless recognised on an application filed before 1 January 2000, the coordinator has also completed the first-level supplementary course or the transition course from the second to the first level at a VLAREL-recognised centre, or holds the recognised professional qualification of environmental coordinator type A; derogations for persons recognised on an application filed before 1 January 2027, for employees who did the tasks before 3 November 2026 or before 4 July 1996, for an employee enrolled in the course (once, at most three years) and, under § 8, for a coordinator of a 'B' installation when an 'A' installation is first added; until 31 December 2026 an external coordinator for several separate installations must also be recognised under VLAREL","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a7a8f80a0cee093e2582c5ae","versionStart":"2026-11-03","quote":"ART. 4.1.9.2.2. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b30b7ebfafc5426b5e5d3ed","versionStart":"2026-11-03","quote":"§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b30b7ebfafc5426b5e5d3ed","versionStart":"2026-11-03","quote":"1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;\n2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;\n3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;\n4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsin­terne mi­lieuzorg."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b30b7ebfafc5426b5e5d3ed","versionStart":"2026-11-03","quote":"Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:\n1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;\n2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;\n3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b30b7ebfafc5426b5e5d3ed","versionStart":"2026-11-03","quote":"In afwijking van het eerste en tweede lid kan een persoon die de taken van milieu­co­ördinator als werknemer van de ex­ploitant al uitoefende voor 4 juli 1996, als milieucoö­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­rdinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechni­sche eenheid waarin die is tewerkgesteld, als­ook voor soortgelijke in­richtingen, activiteiten of milieu­technische eenheden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d73abee04813caf6198ec99","versionStart":"2026-11-03","quote":"§8. Als de verandering van een ingedeelde inrichting of activiteit of de wijziging van de indelingslijst tot gevolg heeft dat een ingedeelde inrichting of activiteit voor het eerst inrichtingen of activiteiten omvat die in de vijfde kolom van de indelingslijst met de letter \"A\" zijn aangeduid, kan de milieucoördinator die op dat ogenblik is aangesteld voor een inrichting of activiteit die in de vijfde kolom van de indelingslijst met de letter \"B\" is aangeduid, voor het geheel van de inrichtingen en activiteiten die aan de milieucoördinatorplicht onderworpen zijn, verder aangesteld blijven."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend."},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."}],"actor":{"text":"The operator that appoints, and the person appointed as, environmental coordinator for an installation or activity marked 'A' in column 5 of the classification list (or a technical unit or group that includes one).","evidenceIds":["e2"]},"action":{"text":"Appoints as first-level coordinator only a person who holds one of the listed qualifications and has also completed the recognised course or holds the recognised type A professional qualification, unless one of the derogations below applies.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Applies to installations or activities marked 'A' in column 5 of the classification list, and to a technical unit or group of installations or activities that includes such an installation or activity.","evidenceIds":["e2"]},{"text":"Qualifications (at least one): master's degree (or equivalent under arts. II.60 and II.377 of the Higher Education Codex) in a field listed in annex 4.1.9.2.2; any master's degree (or equivalent) with at least three years of useful in-house environmental experience; bachelor's degree (or equivalent) in a listed field with at least three years; or any bachelor's degree (or equivalent) with at least five years.","evidenceIds":["e3"]},{"text":"In addition (at least one): completed the supplementary course for first-level coordinators, or the transition course from the second to the first level, at a centre recognised under VLAREL of 19 November 2010; or holds the recognised professional qualification of environmental coordinator type A (level 7 of the Flemish qualification structure).","evidenceIds":["e4"]},{"text":"Only until 31 December 2026: a coordinator who is not the operator's employee and is appointed for two or more installations or activities that do not form one technical unit must also be recognised as environmental coordinator under VLAREL. From 1 January 2027 this recognition is no longer required (lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde).","evidenceIds":["e9"]}],"exceptions":[{"text":"The additional course or professional-qualification condition does not apply to a coordinator recognised by the Flemish minister on an application filed before 1 January 2000.","evidenceIds":["e4"]},{"text":"By way of derogation from the first subparagraph (the degree or diploma and the years of experience), a person recognised as environmental coordinator by the Flemish minister on an application filed before 1 January 2027, or who performed the coordinator tasks as the operator's employee before 3 November 2026, may be appointed and stay appointed for the level, installation, activity or technical unit for which that person was or could be appointed before, and for similar ones (lk-41ac5e29-1cff-4a45-bb6b-b6a77a1cc99f).","evidenceIds":["e7"]},{"text":"By way of derogation from the second subparagraph (course or professional qualification), an employee of the operator may be appointed once, for at most three years, if enrolled in the supplementary course for environmental coordinators (lk-915bd6f3-6767-4ee9-abdd-7c20e9ed86f3).","evidenceIds":["e8"]},{"text":"By way of derogation from the first and second subparagraphs (qualification, and course or professional qualification), a person who already performed the coordinator tasks as the operator's employee before 4 July 1996 may be appointed and stay appointed for the installation, activity or technical unit where that person is employed, and for similar installations, activities or technical units.","evidenceIds":["e5"]},{"text":"§ 8: where a change of a classified installation or activity, or an amendment of the classification list, makes it include for the first time installations or activities marked 'A', the coordinator then appointed for an installation or activity marked 'B' may stay appointed for all installations and activities subject to the coordinator duty.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 3 November 2026.","evidenceIds":["e1"]},{"text":"The other requirements stay the same on 1 January 2027; only the VLAREL recognition for a coordinator who is not an employee and serves several installations ends then.","evidenceIds":["e9"]}],"quantities":[{"text":"Three or five years of useful in-house environmental experience, depending on the degree.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. The archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.1.9.2.2 only as '03/11/2026 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","This record states § 2 (first level) of art. 4.1.9.2.2; § 3 (second level) is stated in lk-f3436093-692b-4ad6-bfbf-4178639e3b0e. The derogations and the temporary VLAREL recognition are also stated in their own records, named in the text; those records still point to the split original lk-e3229298-5344-4f2b-acdf-0ff466ed524d. The text of the derogation for recognised persons and employees before 3 November 2026 concerns only the first subparagraph; it does not say whether the course or professional qualification of the second subparagraph is still needed.","The annex listing the fields of study (bijlage 4.1.9.2.2) and the cited Higher Education Codex articles were not read; which degrees are listed is not claimed. § 8 does not say how long the continued appointment lasts.","Only relevant where the company itself operates an installation marked A; most contractor activities are class 2 or 3 without a coordinator letter.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e3229298-5344-4f2b-acdf-0ff466ed524d","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: art. 4.1.9.2.2 § 2 (first-level qualifications and their derogations)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e11","e1"],"note":"Art. 76, 2°, of the Flemish government decree of 1 October 2026 brings the decree, except arts. 51 to 56, 58 to 60 and 64, into force on 3 November 2026; art. 15, which contains VLAREM II art. 4.1.9.2.2, is not among the exceptions. An earlier version of the qualification rules is not covered."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. One part ends earlier: the VLAREL recognition of a coordinator who is not an employee and serves several installations is required only until 31 December 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-f3436093-692b-4ad6-bfbf-4178639e3b0e

- inputSha256: `6352c2b567035c5ebe38879803717b9ffa99fc202891f55c60a42d827ec74556`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-045e57febad1369a0b37196c (context), flemish-vlarem-ii-1995/p-a7a8f80a0cee093e2582c5ae (cited), flemish-vlarem-ii-1995/p-0c99aaf635fd24d061767353 (context), flemish-vlarem-ii-1995/p-2b30b7ebfafc5426b5e5d3ed (context), flemish-vlarem-ii-1995/p-c6704cd39ea95572aaaae14e (cited), flemish-vlarem-ii-1995/p-87f3905b22136d2222b1b1e3 (context), flemish-vlarem-ii-1995/p-214a1397736e9100e7a523e5 (context), flemish-vlarem-ii-1995/p-2d73abee04813caf6198ec99 (cited), flemish-vlarem-ii-1995/p-a7f34f85cb4f973eccddc3b3 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f2816fb8b96d4590983c61b3 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ae9c7e6c4331f20c3e1b730c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aa74449171bcb7b198ee4ed7 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3436093-692b-4ad6-bfbf-4178639e3b0e","kind":"obligation","title":"VLAREM II art. 4.1.9.2.2 § 3 (version from 3 November 2026): for installations or activities marked 'B' in column 5 of the classification list, or for a technical unit or group that includes one and includes no installation or activity marked 'A', the environmental coordinator holds a bachelor's degree in a field listed in annex 4.1.9.2.2, any bachelor's degree with at least three years of useful in-house environmental experience, a higher vocational diploma in a listed field with three years, or a secondary-education diploma in a listed field with five years; unless recognised on an application filed before 1 January 2000, the coordinator has also completed the second-level supplementary course at a VLAREL-recognised centre or holds the recognised professional qualification of environmental coordinator type B; derogations for persons recognised on an application filed before 1 January 2027, for employees who did the tasks before 3 November 2026 or before 4 July 1996, and for employees or others enrolled in the course; until 31 December 2026 an external coordinator for several separate installations must also be recognised under VLAREL","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a7a8f80a0cee093e2582c5ae","versionStart":"2026-11-03","quote":"ART. 4.1.9.2.2. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6704cd39ea95572aaaae14e","versionStart":"2026-11-03","quote":"§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechni­sche een­heid of een groep van inrich­tin­gen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6704cd39ea95572aaaae14e","versionStart":"2026-11-03","quote":"1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;\n2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin­terne mi­lieuzorg;\n3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;\n4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsin­terne milieuzorg."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6704cd39ea95572aaaae14e","versionStart":"2026-11-03","quote":"Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:\n1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;\n2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6704cd39ea95572aaaae14e","versionStart":"2026-11-03","quote":"In afwijking van het eerste en tweede lid kan een persoon die de taken van milieu­co­ördinator als werknemer van de ex­ploitant al uitoefende voor 4 juli 1996, als milieucoö­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­rdinator worden aange­steld en aangesteld blijven voor de inrichting, activiteit of milieutechni­sche eenheid waarin die is tewerkgesteld, als­ook voor soortgelijke in­richtingen, activiteiten of milieu­technische eenheden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d73abee04813caf6198ec99","versionStart":"2026-11-03","quote":"§8. Als de verandering van een ingedeelde inrichting of activiteit of de wijziging van de indelingslijst tot gevolg heeft dat een ingedeelde inrichting of activiteit voor het eerst inrichtingen of activiteiten omvat die in de vijfde kolom van de indelingslijst met de letter \"A\" zijn aangeduid, kan de milieucoördinator die op dat ogenblik is aangesteld voor een inrichting of activiteit die in de vijfde kolom van de indelingslijst met de letter \"B\" is aangeduid, voor het geheel van de inrichtingen en activiteiten die aan de milieucoördinatorplicht onderworpen zijn, verder aangesteld blijven."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend."},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd."}],"actor":{"text":"The operator that appoints, and the person appointed as, environmental coordinator for an installation or activity marked 'B' in column 5 of the classification list (or a technical unit or group that includes one and no installation or activity marked 'A').","evidenceIds":["e2"]},"action":{"text":"Appoints as second-level coordinator only a person who holds one of the listed qualifications and has also completed the recognised course or holds the recognised type B professional qualification, unless one of the derogations below applies.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Applies to installations or activities marked 'B', and to a technical unit or group of installations or activities that includes one, only where the unit or group includes no installation or activity referred to in § 2 (marked 'A'); a unit or group that includes an 'A' installation falls under § 2 (stated in lk-309ce473-54fe-4d31-bed2-7947dce8b964, including the § 8 continuation for a coordinator of a 'B' installation).","evidenceIds":["e2","e6"]},{"text":"Qualifications (at least one): bachelor's degree (or equivalent under arts. II.59 and II.378 of the Higher Education Codex) in a field listed in annex 4.1.9.2.2; any bachelor's degree (or equivalent) with at least three years of useful in-house environmental experience; a higher vocational education diploma (or recognised equivalent, art. II.176) in a listed field with at least three years; or a secondary-education diploma (or equivalent certificate) in a listed field with at least five years.","evidenceIds":["e3"]},{"text":"In addition (at least one): completed the supplementary course for second-level coordinators at a centre recognised under VLAREL of 19 November 2010; or holds the recognised professional qualification of environmental coordinator type B (level 6 of the Flemish qualification structure).","evidenceIds":["e4"]},{"text":"Only until 31 December 2026: a coordinator who is not the operator's employee and is appointed for two or more installations or activities that do not form one technical unit must also be recognised as environmental coordinator under VLAREL. From 1 January 2027 this recognition is no longer required (lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde).","evidenceIds":["e9"]}],"exceptions":[{"text":"The additional course or professional-qualification condition does not apply to a coordinator recognised by the Flemish minister on an application filed before 1 January 2000.","evidenceIds":["e4"]},{"text":"By way of derogation from the first subparagraph (the degree or diploma and the years of experience), a person recognised as environmental coordinator by the Flemish minister on an application filed before 1 January 2027, or who performed the coordinator tasks as the operator's employee before 3 November 2026, may be appointed and stay appointed for the level, installation, activity or technical unit for which that person was or could be appointed before, and for similar ones (lk-41ac5e29-1cff-4a45-bb6b-b6a77a1cc99f).","evidenceIds":["e7"]},{"text":"By way of derogation from the second subparagraph (course or professional qualification), an employee of the operator may be appointed once, for at most three years, if enrolled in the supplementary course for environmental coordinators (lk-915bd6f3-6767-4ee9-abdd-7c20e9ed86f3).","evidenceIds":["e8"]},{"text":"A person enrolled before 3 November 2026 in the supplementary course for second-level coordinators who completes it successfully is deemed, for qualifications 3° and 4° (higher vocational or secondary diploma), to hold a diploma from a listed field (lk-815113a0-4beb-4fb7-8eaa-52c776d21d99).","evidenceIds":["e12"]},{"text":"By way of derogation from the first and second subparagraphs (qualification, and course or professional qualification), a person who already performed the coordinator tasks as the operator's employee before 4 July 1996 may be appointed and stay appointed for the installation, activity or technical unit where that person is employed, and for similar installations, activities or technical units.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 3 November 2026.","evidenceIds":["e1"]},{"text":"The other requirements stay the same on 1 January 2027; only the VLAREL recognition for a coordinator who is not an employee and serves several installations ends then.","evidenceIds":["e9"]}],"quantities":[{"text":"Three or five years of useful in-house environmental experience, depending on the diploma.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. The archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.1.9.2.2 only as '03/11/2026 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","This record states § 3 (second level) of art. 4.1.9.2.2; § 2 (first level) is stated in lk-309ce473-54fe-4d31-bed2-7947dce8b964. The derogations and the temporary VLAREL recognition are also stated in their own records, named in the text; those records still point to the split original lk-e3229298-5344-4f2b-acdf-0ff466ed524d. The text of the derogation for recognised persons and employees before 3 November 2026 concerns only the first subparagraph; it does not say whether the course or professional qualification of the second subparagraph is still needed.","The annex listing the fields of study (bijlage 4.1.9.2.2) and the cited Higher Education Codex articles were not read; which diplomas are listed is not claimed.","Only relevant where the company itself operates an installation marked B; most contractor activities are class 2 or 3 without a coordinator letter.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e3229298-5344-4f2b-acdf-0ff466ed524d","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: art. 4.1.9.2.2 § 3 (second-level qualifications and their derogations)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e11","e1"],"note":"Art. 76, 2°, of the Flemish government decree of 1 October 2026 brings the decree, except arts. 51 to 56, 58 to 60 and 64, into force on 3 November 2026; art. 15, which contains VLAREM II art. 4.1.9.2.2, is not among the exceptions. An earlier version of the qualification rules is not covered."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. One part ends earlier: the VLAREL recognition of a coordinator who is not an employee and serves several installations is required only until 31 December 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b

- inputSha256: `7510081ef66212b6ab0162ebf4ed1614928dcc75bb67bed8abf85cee0db5a9b5`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-059d433647db1230c24c0343 (context), gazette-1999-05-21-works-signalling-annexes/p-070a53675a7bf6ae7552407b (cited), gazette-1999-05-21-works-signalling-annexes/p-7078c24e26ff3a89f14faaf2 (context), gazette-1999-05-21-works-signalling-annexes/p-38cdee08379e3c52bce4be27 (context), gazette-1999-05-21-works-signalling-annexes/p-206e693efaac58e58cf22b61 (cited), gazette-1999-05-21-works-signalling-annexes/p-d091fbc5ecbbbad776e35a8a (context), gazette-1999-05-21-works-signalling-annexes/p-e27dcb0ecfa6fc4664e45d84 (cited), gazette-1999-05-21-works-signalling-annexes/p-12ae36c76a22aa3c19693cc8 (context), gazette-1999-05-21-works-signalling-annexes/p-d8875a5526389ddeb131e82c (cited), gazette-1999-05-21-works-signalling-annexes/p-51fd0ba4617bd5628b303c0a (context), road-code-1975/p-ea986bb1b8baed4349586721 (context), road-code-1975/p-3091697348cc6a913acca4c9 (cited), road-code-1975/p-df2333e24d397afd71b646c2 (context), public-road-code-royal-decree-2024/p-0bc5da49260e3fb9c2ad53b3 (context), public-road-code-royal-decree-2024/p-0ea0792f6046419d413c6e50 (cited), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context), brussels-public-road-code-2024/p-e2dc7a2077e5e43de5862971 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (cited), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context), walloon-public-road-code-decree-2025/p-0e1c200f6dd327a0da95f99c (context), walloon-public-road-code-decree-2025/p-c614d0e36d71bf36aad2cc34 (cited), walloon-public-road-code-decree-2025/p-12a6be73b4a69e73b9a7dfdc (cited), walloon-public-road-code-decree-2025/p-ff59d7dfd403c46d0d01fe0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b","kind":"amendment","title":"1975 Road Code art. 41, applies until 31 May 2027 (wording added by art. 2 of the royal decree of 7 May 1999, in force on publication on 21 May 1999): road users must follow the directions that site supervisors give to ensure the safety of the personnel of works on the public road (art. 41.3.1, 2°, d) and site supervisors are among those who must use a disc showing sign C3, whose characteristics the Minister sets, to stop traffic (art. 41.3.2); from 1 June 2027 federal and regional traffic codes replace the 1975 Road Code","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-070a53675a7bf6ae7552407b","quote":"7 MAI 1999. — Arrêté royal modifiant l’arrêté royal du 1er décem-"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"Art. 2. A l’article 41 du même arrêté, modifié par les arrêtés royaux"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"1° Dans l’intitulé de l’article 41 les mots « et des groupes de"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"cavaliers » sont remplacés par les mots « , des groupes de cavaliers et"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"du personnel des chantiers établis sur la voie publique. »;"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"zichters op de openbare weg. »;"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"2° L’article 41.3.1. est complété comme suit :"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"« d) du personnel des chantiers établis sur la voie publique, par les"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"surveillants de chantiers. »;"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"3° A l’article 41.3.2. les mots « et chefs de groupes » sont remplacés"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"par les mots « , chefs de groupes et surveillants de chantiers. »."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e27dcb0ecfa6fc4664e45d84","quote":"Art. 4. Le présent arrêté entre en vigueur le jour de sa publication"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d8875a5526389ddeb131e82c","quote":"aux surveillants des travaux ressortissants tant des autorités publiques"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d8875a5526389ddeb131e82c","quote":"que d’entreprises privées de prendre les mesures de sécurité adéquates;"},{"id":"e15","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"41.3.1. De weggebruikers moeten de aanwijzingen opvolgen die gegeven worden :"},{"id":"e16","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"2° om de veiligheid te verzekeren :"},{"id":"e17","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"[d) van het personeel van de werken op de openbare weg door de werfopzichters.] <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999>"},{"id":"e18","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"41.3.2. Om het verkeer stil te leggen, moeten de militairen, signaalgevers, wegkapiteins [1 groepsleiders, werfopzichters, begeleiders en"},{"id":"e19","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"gebruik maken van een schijf waarop het verkeersbord C 3 afgebeeld is en waarvan de karakteristieken bepaald worden door de Minister van Verkeerswezen."},{"id":"e20","sourceId":"public-road-code-royal-decree-2024","passageId":"p-0ea0792f6046419d413c6e50","quote":"Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e21","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e22","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e23","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."},{"id":"e24","sourceId":"brussels-public-road-code-2024","passageId":"p-f368821688ec54215b77d170","quote":"Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven."},{"id":"e25","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1,"},{"id":"e26","sourceId":"walloon-public-road-code-decree-2025","passageId":"p-c614d0e36d71bf36aad2cc34","quote":"Art. 29. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, wordt opgeheven."},{"id":"e27","sourceId":"walloon-public-road-code-decree-2025","passageId":"p-12a6be73b4a69e73b9a7dfdc","quote":"Art. 30.Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Site supervisors (surveillants de chantiers / werfopzichters) of works on the public road; the operative text names site supervisors without more, while the preamble refers to supervisors of public authorities and of private firms. Road users are bound to follow their directions.","evidenceIds":["e8","e9","e13","e14","e15"]},"action":{"text":"Art. 2 of the royal decree amends Road Code art. 41: it changes the heading, adds to art. 41.3.1 a point d) under which road users follow the directions given by site supervisors for the safety of the personnel of works on the public road, and adds site supervisors to the persons of art. 41.3.2 who must use a disc showing sign C3 to stop traffic.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"The directions are given to ensure safety (art. 41.3.1, 2°), here the safety of the personnel of works on the public road (point d).","evidenceIds":["e15","e16","e17"]},{"text":"To stop traffic, site supervisors must use a disc showing sign C3 whose characteristics are set by the Minister (art. 41.3.2, consolidated wording).","evidenceIds":["e18","e19"]}],"timing":[{"text":"The royal decree enters into force on the day of its publication in the Gazette, 21 May 1999 (art. 4); the Justel note on art. 41.3.1 d) gives the same date.","evidenceIds":["e12","e17"]},{"text":"The 1975 Road Code, which holds both provisions, is repealed from 1 June 2027 by the federal royal decree of 3 June 2024 and by the Flemish, Brussels and Walloon traffic codes. Until 31 May 2027 the provisions apply unchanged.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The consolidated 1975 Road Code is saved (road-code-1975, text updated to 16 October 2026); its art. 41.3.1, 2°, d) and art. 41.3.2 still hold the 1999 wording on site supervisors, with later additions for other groups (escorts and traffic coordinators of exceptional vehicles, royal decree of 2 June 2010). The rules from 1 June 2027 are not stated here: for Flanders see lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd (art. 5 of the Flemish traffic regulation) and for Brussels lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb; for Wallonia art. 5 of the Walloon code (walloon-public-road-code-decree-2025, passage p-b9190dbee8965192f42debe4) names site signallers (werfsignaalgevers).","The French amended heading of art. 41 names 'du personnel des chantiers établis sur la voie publique', the Dutch one 'werfopzichters op de openbare weg'; the two language versions of the heading differ.","Preamble (not a condition of the power): the royal decree's recitals state that personnel working on the public road runs very high risks that have already led to many serious accidents and must be better protected without delay by site supervisors, and that the decree therefore enters into force urgently. The same royal decree also amends arts. 40bis and 59.13 of the Road Code (arts. 1 and 3), which are not stated here.","The ministerial decree of 7 May 1999 that amends the heading of art. 2 of the ministerial decree of 1 December 1975 for site supervisors is stated in lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873; the disc's characteristics are not established here.","For Flie: whether a worker acts as site supervisor on a given job is the company's own assignment; Flie decides no traffic power.","The ministerial decree of the same day is a separate instrument with its own entry into force; this record comes from the split of lk-4a088aa2-8167-448e-a87e-8b8eeba144f8.","Research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4a088aa2-8167-448e-a87e-8b8eeba144f8","evidenceIds":["e2"],"note":"Atomic successor: royal decree of 7 May 1999, art. 2 (amendment of Road Code art. 41)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-05-21","evidenceIds":["e12","e17"],"note":"Art. 4 of the royal decree of 7 May 1999: in force on the day of publication, 21 May 1999; the Justel note on art. 41.3.1, d) gives the same date. The archived consolidated wording of art. 41.3.2 also has later additions for other groups."},"applicationUntil":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27"],"note":"Exclusive. The 1975 Road Code is repealed on 1 June 2027 at federal level and in the three Regions; the dates were moved to 1 June 2027 in 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff

- inputSha256: `2e05a75980ee3c7d2bc278351b08a02e2326b7690dca6e403dfd5569d727e356`
- dependencyDigests: `{}`
- passages: judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-5bdce872b04d149bcd8d86ba (context), judicial-code-part-5-seizure-1967/p-fc12d8b5553c0fedae2f55b9 (cited), judicial-code-part-5-seizure-1967/p-75a003f886069aa348ad198f (context), judicial-code-part-5-seizure-1967/p-e2edd4ec1cadc34ff80fff5b (context), judicial-code-part-5-seizure-1967/p-5c2fb5b5be282664ca75eeae (cited), judicial-code-part-5-seizure-1967/p-a91bc3fc6b273bd6d843e301 (context), judicial-code-part-5-seizure-1967/p-ea95c8ff476fccebdfd841c2 (context), judicial-code-part-5-seizure-1967/p-6f2e0a27b7c1424efe1e5e1f (cited), judicial-code-part-5-seizure-1967/p-af160afe01ed83fa1bec00df (context), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), judicial-code-part-5-seizure-1967/p-c2d1848bb1cfd535734573e9 (cited), judicial-code-part-5-seizure-1967/p-4edc04c3564b786595d07ebd (context), wage-seizure-amounts-royal-decree-2026-12-09/p-0dff0abc44776f6f7b75c740 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-71d6d8441780414e81ba8cf5 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-9bb49e9a79604ba3229b7452 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-475aca67bda4801a7cec0ac1 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-745798df6049aa96cd7e1ff1 (context), wage-seizure-amounts-royal-decree-2026-12-09/p-cf77055152ef42e822494be7 (context), judicial-code-part-5-seizure-1967/p-4a1cfe32fbc709e52ef3c59d (context), judicial-code-part-5-seizure-1967/p-a6f2804a015898004e0124fe (cited), judicial-code-part-5-seizure-1967/p-714c3087d9d05bc27e035e78 (context), judicial-code-part-5-seizure-1967/p-ea3a503e609f19841ab32620 (context), judicial-code-part-5-seizure-1967/p-968afc9bcc06a47fb3e40ceb (cited), judicial-code-part-5-seizure-1967/p-0fadd5916d96008c3ec0dd8d (context), economic-law-code-2013/p-27baa1cffeed00317cdfa227 (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (cited), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (context), economic-law-code-2013/p-aa3518853be798493d58d31c (context), economic-law-code-2013/p-70470f4fbc7fa899e3ac5861 (cited), economic-law-code-2013/p-378b5a1e4e41743313023759 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff","kind":"threshold","title":"Seizure or assignment of wages, amounts from 1 January 2027 (Judicial Code arts. 1409-1412): of the net monthly income from work up to EUR 1,478 nothing may be seized or assigned, of the slice up to EUR 1,588 at most one fifth, up to EUR 1,752 at most 30%, up to EUR 1,916 at most 40% and above that everything, less EUR 91 per dependent child, with all such income added together and a separate scale for income of § 1bis; the limits do not protect against the maintenance debts of art. 1412 or payment to a spouse or other beneficiary under that article; meal vouchers under art. 19bis cannot be seized; a minor's pay cannot be seized or assigned for a consumer or mortgage credit debt; in a collective debt settlement the employer pays into the debt mediator's account (arts. 1675/7 and 1675/9)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement"},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie"},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e4","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal"},{"id":"e5","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal"},{"id":"e6","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal."},{"id":"e7","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"verminderd met [2 81 euro]2 per kind ten laste."},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis"},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar."},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"is het aanvangsindexcijfer dat van de maand [2 november 2022]2."},{"id":"e12","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing."},{"id":"e13","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen"},{"id":"e14","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte"},{"id":"e15","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid"},{"id":"e16","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;"},{"id":"e17","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410,"},{"id":"e18","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203"},{"id":"e19","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal"},{"id":"e20","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"vindt bovendien toepassing op:"},{"id":"e21","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing."},{"id":"e22","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier"},{"id":"e23","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte."},{"id":"e24","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"van de bewijsmiddelen bedoeld in artikel 1409quater"},{"id":"e25","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid."},{"id":"e26","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-71d6d8441780414e81ba8cf5","quote":"De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2026:"},{"id":"e27","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-9bb49e9a79604ba3229b7452","quote":"De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:\n91 EUR, 1.478 EUR, 1.588 EUR, 1.752 EUR, 1.916 EUR."},{"id":"e28","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-0dff0abc44776f6f7b75c740","quote":"Overwegende dat overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek de nieuwe bedragen van kracht worden vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2027;"},{"id":"e29","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-475aca67bda4801a7cec0ac1","quote":"Deze bedragen worden afgerond op de hogere euro als volgt: 4.167 EUR, 6.019 EUR en 7.632 EUR.\nDit bericht heeft uitwerking met ingang van 1 december 2026. De nieuwe bedragen worden van kracht vanaf 1 januari 2027."},{"id":"e30","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e31","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221,"},{"id":"e32","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.)"},{"id":"e33","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden."},{"id":"e34","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling."},{"id":"e35","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling"},{"id":"e36","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort"},{"id":"e37","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Deze laatste behouden evenwel hun bewarend karakter."},{"id":"e38","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten."},{"id":"e39","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten."},{"id":"e40","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald"},{"id":"e41","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"in artikel 1280, eerste lid, van dit Wetboek of in een overeenkomst, gesloten krachtens artikel 1288 (...) van dit Wetboek;"},{"id":"e42","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Deze maaltijdcheques vallen niet onder de samenvoeging waarin artikel 1411 voorziet, noch behoren zij tot de uitzonderingen bepaald in artikel 1412."},{"id":"e43","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Elk jaar [2 en onverminderd de toepassing van paragraaf 3]2 past de Koning de in § 1 en § 1bis bepaalde bedragen aan"},{"id":"e44","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e45","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"§ 4. De gevolgen van de beschikking van toelaatbaarheid lopen verder, onder voorbehoud van de bepalingen van de aanzuiveringsregeling, tot de verwerping, het einde of de herroeping van de aanzuiveringsregeling."},{"id":"e46","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"is verplicht om, vanaf de volgende vervaldag van de betaling, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken."}],"actor":{"text":"An employer (or other payer) that pays wages and receives a notice of assignment or seizure of those wages as third-party debtor (derde-beslagene).","evidenceIds":["e1","e13"]},"action":{"text":"Applies the statutory limits, subject to the exceptions below (maintenance debts, collective debt settlement, credit debts of a minor): of a worker’s monthly income from work, the part up to the protected floor is neither assignable nor attachable; the next slices are assignable or attachable only up to one fifth, 30% and 40% in total; the part above the top ceiling without limit.","evidenceIds":["e1","e3","e6","e4","e5","e7","e36","e17","e38","e39"]},"conditions":[{"text":"The protected income of art. 1409 § 1 includes amounts paid under an employment contract, apprenticeship, statute or subscription, work under another’s authority outside an employment contract, and holiday pay. Income from other activities, and the benefits listed in art. 1410 § 1, such as unemployment benefits and payments by funds for subsistence security, follow the scale of art. 1409 § 1bis instead: the same floor and top ceiling, at most one fifth of the first slice and at most two fifths of everything between the second threshold and the top ceiling.","evidenceIds":["e1","e2","e16","e19","e20","e30"]},{"text":"Amounts are counted after deduction of tax and social security withholdings and of deductions under private and collective agreements on supplementary social security benefits, and income from several such sources received by the same person is aggregated to determine the attachable part.","evidenceIds":["e15","e25","e14"]},{"text":"The attachable amount is reduced per dependent child; the reduction applies from the month after the third-party debtor receives the worker’s declaration, if it has ten working days before the usual payment date, the child’s status is established by the form and one of the proofs of art. 1409quater, and the worker declares on honour that the child has no income above the amount set by the King or that its income was part of a joint tax return.","evidenceIds":["e8","e13","e22","e23","e24"]},{"text":"Meal vouchers that meet the conditions of art. 19bis of the royal decree of 28 November 1969 are not attachable or assignable at all. They are not added to the other income, and the exceptions of art. 1412 do not apply to them.","evidenceIds":["e9","e42"]},{"text":"If the reduction for a dependent child is disputed before the attachment judge, the employer, once notified by the court, holds back the disputed amount of the reduction it applied, from the next payment date until it is notified of the decision, unless the worker and the creditor agree otherwise (art. 1409ter, § 3).","evidenceIds":["e46"]}],"exceptions":[{"text":"The limits do not apply when the assignment or seizure is made for the maintenance obligations named in art. 1412, 1°: those under the listed Civil Code articles, under art. 1280, first paragraph, of the Judicial Code, or in an agreement concluded under art. 1288 of that Code.","evidenceIds":["e17","e18","e41"]},{"text":"The limits also do not apply when the pay must be paid out to the spouse or another beneficiary under the Civil Code articles listed in art. 1412, 2°, or when the court has applied art. 387ter, second paragraph, of the Civil Code (art. 1412, 3°). Where part of the pay is already taken for one of the reasons of art. 1412, the pay can be assigned or seized for another reason only up to the amount set by the slices, less what was assigned, seized or paid to the spouse or beneficiary for that reason (art. 1412, last paragraph).","evidenceIds":["e17","e31","e32","e40"]},{"text":"Collective debt settlement (Judicial Code, arts. 1675/7 and 1675/9): once the worker's request is declared admissible, seizures to obtain payment and assignments are suspended, also those made before; earlier seizures keep only their conservatory effect. This runs from the day after the notice of collective debt settlement is drawn up (art. 1675/7, § 6) until the settlement plan ends, is rejected or is revoked, subject to what the plan itself provides (art. 1675/7, § 4). The court registry notifies the worker's debtors concerned, such as the employer; from receipt the employer pays every sum due to the worker into the account that the debt mediator has opened for this, not to the seizing creditor or the assignee, and withholds nothing on the basis of the slices.","evidenceIds":["e33","e34","e35","e36","e37","e45"]},{"text":"The income or wage of a minor, emancipated or not, can be neither assigned nor seized on the basis of a consumer or mortgage credit agreement, whatever the slice: the employer withholds nothing for such a debt (Code of Economic Law, arts. VII.89, § 2, and VII.147/2, § 2; lk-e28fad42-2512-4d0b-b508-050150199e3f).","evidenceIds":["e38","e39"]}],"timing":[{"text":"The amounts are adapted each year to the smoothed health index of November (base index November 2022), and new amounts take effect on 1 January of the following year. The King also adapts them during the year when the index has moved by more than 5% since the last adaptation; such amounts take effect on the first day of the month after their publication.","evidenceIds":["e10","e11","e12","e21","e44","e43"]},{"text":"These amounts (royal decree of 9 December 2026, index of November 2026) apply from 1 January 2027. The next yearly amounts are due on 1 January 2028 and are not known yet.","evidenceIds":["e26","e28","e12","e43"]}],"quantities":[{"text":"Income from work of art. 1409 § 1, per calendar month (royal decree of 9 December 2026): up to EUR 1,478 not attachable or assignable; above EUR 1,478 up to EUR 1,588 at most one fifth; above EUR 1,588 up to EUR 1,752 at most 30%; above EUR 1,752 up to EUR 1,916 at most 40%; above EUR 1,916 no limit.","evidenceIds":["e26","e27","e7","e6","e4","e5","e3"]},{"text":"Reduction of the attachable amount: EUR 91 per dependent child and per month, on both scales.","evidenceIds":["e27","e8"]},{"text":"Income of art. 1409 § 1bis, per calendar month: up to EUR 1,478 nothing; above EUR 1,478 up to EUR 1,588 at most one fifth; above EUR 1,588 up to EUR 1,916 at most two fifths; above EUR 1,916 no limit.","evidenceIds":["e26","e27","e19","e30"]},{"text":"Income ceilings for a dependent child from 1 January 2027 (notice published with the royal decree of 9 December 2026): EUR 4,167, EUR 6,019 and EUR 7,632. Which ceiling applies to which child is set in art. 1, fourth paragraph, of the royal decree of 27 December 2004, which was not read.","evidenceIds":["e29","e23"]}],"limitations":["Source: Judicial Code Part V (judicial-code-part-5-seizure-1967), Justel consolidated Dutch text; the latest amendment seen in the passages read takes effect on 1 September 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","Some quotes were cut and stop mid-phrase. Read the original before relying on the wording.","The euro amounts printed in the Judicial Code (EUR 1,316, 1,414, 1,560, 1,706 and 81) are base amounts tied to the November 2022 index; do not apply them. The amounts here come from the royal decree of 9 December 2026 (Gazette of 17 December 2026). Its articles have no start clause; the date of 1 January 2027 stands in its preamble and follows from art. 1409 § 2. Art. 2 lists the amounts in the order of art. 1: the reduction per child, then the four thresholds from low to high. The index factors printed in art. 1 contain misprints and are not quoted; the rounded amounts of art. 2 were recalculated from the base amounts and agree.","The texts read do not say whether pay for December 2026 that is paid in January 2027 follows the 2026 or the 2027 amounts. The 2026 amounts are in lk-ae91eaad-aade-4048-8886-09a08fbbd639.","The procedure for the third-party debtor (declarations, payment to the creditor, the central register of notices) is not set out here; see lk-1bfd87fe-7b67-436b-8c60-d93733da988d for the simplified tax garnishment and lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3 for the assignment of wages. Art. 1410 lists further benefits under the same limits and benefits that are never attachable; only those most relevant to construction workers are summarised.","For Flie: Flie does not compute pay or deductions; the company’s payroll provider applies any assignment or seizure. Flie must not compute attachable amounts or present them as correct. This is an interpretation.","Art. 1410 § 1 opens with “Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op:”; the quote starts after the list of paragraphs.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The Wage Protection Act of 12 April 1965 is archived as wage-protection-act-1965 (Justel consolidated text updated to 14 April 2026) and its chapter on assignment of wages (arts. 27 to 35) was read. It does not contradict the claims, which rest on the Judicial Code, and adds the procedure for an assignment: a deed separate from the main obligation, on pain of nullity (art. 27, p-83f398a454ce6fc766591b23); the assignment takes effect only after the assignee has notified the worker of the intention to execute it, sent the employer confirmation of that notice and, after the opposition period, sent the employer its decision to execute (art. 28, p-6599dbc135a0302c7ae14e29), the notice to the worker enclosing the dependent-child declaration form (art. 28bis); the worker may oppose within ten days by informing the employer, who must inform the assignee within five days and may then withhold nothing until the justice of the peace validates the assignment (arts. 29 and 31); notices by registered post or bailiff's writ. For the notices to the employer, art. 30 also allows an electronic procedure, but only after prior agreement between sender and recipient and, where the employer is a private undertaking, only once a royal decree setting the detailed rules is in force (art. 30 § 2, p-888f8acfb006f03cc2aff938); no such royal decree was looked for or found in the archive, so do not assume that electronic notice is valid; the chapter does not apply to an assignment in an authentic deed (art. 34, p-b09b01a7dbd107609bf7238d). The yearly amounts are archived separately (see above). Current force not certified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e28","e12","e27"],"note":"Preamble of the royal decree of 9 December 2026 and art. 1409 § 2 of the Judicial Code."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e43","e12"],"note":"Exclusive, for the amounts only: they are adapted every year with effect on 1 January, and earlier if the index moves by more than 5% (§ 2bis). The slices, conditions and exceptions have no end date. The amounts for 2028 are not known and must not be estimated."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4","evidenceIds":["e27","e28"],"note":"Successor with the amounts from 1 January 2027 and all conditions and exceptions of the original."}]}
```

## lk-ae91eaad-aade-4048-8886-09a08fbbd639

- inputSha256: `5669b212e6099a936df9f7bbed8602ae81abe293ddd1ffba43754b56ed3ab6d6`
- dependencyDigests: `{}`
- passages: judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-f0e12d2f86d0b78adbeaa24c (cited), judicial-code-part-5-seizure-1967/p-5bdce872b04d149bcd8d86ba (context), judicial-code-part-5-seizure-1967/p-fc12d8b5553c0fedae2f55b9 (cited), judicial-code-part-5-seizure-1967/p-75a003f886069aa348ad198f (context), judicial-code-part-5-seizure-1967/p-e2edd4ec1cadc34ff80fff5b (context), judicial-code-part-5-seizure-1967/p-5c2fb5b5be282664ca75eeae (cited), judicial-code-part-5-seizure-1967/p-a91bc3fc6b273bd6d843e301 (context), judicial-code-part-5-seizure-1967/p-ea95c8ff476fccebdfd841c2 (context), judicial-code-part-5-seizure-1967/p-6f2e0a27b7c1424efe1e5e1f (cited), judicial-code-part-5-seizure-1967/p-af160afe01ed83fa1bec00df (context), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), judicial-code-part-5-seizure-1967/p-c2d1848bb1cfd535734573e9 (cited), judicial-code-part-5-seizure-1967/p-4edc04c3564b786595d07ebd (context), attachable-wage-amounts-royal-decree-2025-12-03/p-dd747a73894ef8ca9094cbd9 (context), attachable-wage-amounts-royal-decree-2025-12-03/p-3feac6f7500d37d111cf7ff5 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-c2ed3987868894e8634e2c68 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-3645b60a4be4e93aa2f1beac (context), attachable-wage-amounts-royal-decree-2025-12-03/p-cf088cdd027ef4c683a74bc9 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-428e50feede8e1189a5a54d2 (context), wage-seizure-amounts-royal-decree-2026-12-09/p-745798df6049aa96cd7e1ff1 (context), wage-seizure-amounts-royal-decree-2026-12-09/p-0dff0abc44776f6f7b75c740 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-71d6d8441780414e81ba8cf5 (context), judicial-code-part-5-seizure-1967/p-4a1cfe32fbc709e52ef3c59d (context), judicial-code-part-5-seizure-1967/p-a6f2804a015898004e0124fe (cited), judicial-code-part-5-seizure-1967/p-714c3087d9d05bc27e035e78 (context), judicial-code-part-5-seizure-1967/p-ea3a503e609f19841ab32620 (context), judicial-code-part-5-seizure-1967/p-968afc9bcc06a47fb3e40ceb (cited), judicial-code-part-5-seizure-1967/p-0fadd5916d96008c3ec0dd8d (context), economic-law-code-2013/p-27baa1cffeed00317cdfa227 (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (cited), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (context), economic-law-code-2013/p-aa3518853be798493d58d31c (context), economic-law-code-2013/p-70470f4fbc7fa899e3ac5861 (cited), economic-law-code-2013/p-378b5a1e4e41743313023759 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae91eaad-aade-4048-8886-09a08fbbd639","kind":"threshold","title":"Seizure or assignment of wages, amounts from 1 January 2026 to 31 December 2026 (Judicial Code arts. 1409-1412): of the net monthly income from work up to EUR 1,419 nothing may be seized or assigned, of the slice up to EUR 1,524 at most one fifth, up to EUR 1,682 at most 30%, up to EUR 1,839 at most 40% and above that everything, less EUR 88 per dependent child, with all such income added together and a separate scale for income of § 1bis; the limits do not protect against the maintenance debts of art. 1412 or payment to a spouse or other beneficiary under that article; meal vouchers under art. 19bis cannot be seized; a minor's pay cannot be seized or assigned for a consumer or mortgage credit debt; in a collective debt settlement the employer pays into the debt mediator's account (arts. 1675/7 and 1675/9)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement"},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie"},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e4","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal"},{"id":"e5","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal"},{"id":"e6","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal."},{"id":"e7","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"verminderd met [2 81 euro]2 per kind ten laste."},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis"},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar."},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"is het aanvangsindexcijfer dat van de maand [2 november 2022]2."},{"id":"e12","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing."},{"id":"e13","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-f0e12d2f86d0b78adbeaa24c","quote":"<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>"},{"id":"e14","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen"},{"id":"e15","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte"},{"id":"e16","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid"},{"id":"e17","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;"},{"id":"e18","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410,"},{"id":"e19","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203"},{"id":"e20","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal"},{"id":"e21","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"vindt bovendien toepassing op:"},{"id":"e22","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"rekening houdend met de afgevlakte gezondheidsindex van de maand november 2025:"},{"id":"e23","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"81 x 133,07/123,47 = 87,297886 EUR"},{"id":"e24","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.316 x 133,07/123,47 = 1.418, 321212 EUR"},{"id":"e25","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.414 x 133,07/123,47 = 1.523, 940876 EUR"},{"id":"e26","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.560 x 133,07/123,47 = 1.681, 292622 EUR"},{"id":"e27","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.706 x 133,07/123,47 = 1.838, 644367 EUR"},{"id":"e28","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-c2ed3987868894e8634e2c68","quote":"De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:"},{"id":"e29","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-c2ed3987868894e8634e2c68","quote":"88 EUR, 1.419 EUR, 1.524 EUR, 1.682 EUR, 1.839 EUR."},{"id":"e30","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-cf088cdd027ef4c683a74bc9","quote":"van het Gerechtelijk Wetboek worden de nieuwe bedragen van kracht vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2026."},{"id":"e31","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing."},{"id":"e32","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier"},{"id":"e33","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte."},{"id":"e34","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"van de bewijsmiddelen bedoeld in artikel 1409quater"},{"id":"e35","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid."},{"id":"e36","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-0dff0abc44776f6f7b75c740","quote":"Overwegende dat overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek de nieuwe bedragen van kracht worden vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2027;"},{"id":"e37","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e38","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221,"},{"id":"e39","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.)"},{"id":"e40","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden."},{"id":"e41","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling."},{"id":"e42","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling"},{"id":"e43","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort"},{"id":"e44","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Deze laatste behouden evenwel hun bewarend karakter."},{"id":"e45","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten."},{"id":"e46","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten."},{"id":"e47","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald"},{"id":"e48","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"in artikel 1280, eerste lid, van dit Wetboek of in een overeenkomst, gesloten krachtens artikel 1288 (...) van dit Wetboek;"},{"id":"e49","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Deze maaltijdcheques vallen niet onder de samenvoeging waarin artikel 1411 voorziet, noch behoren zij tot de uitzonderingen bepaald in artikel 1412."},{"id":"e50","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Elk jaar [2 en onverminderd de toepassing van paragraaf 3]2 past de Koning de in § 1 en § 1bis bepaalde bedragen aan"},{"id":"e51","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e52","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"§ 4. De gevolgen van de beschikking van toelaatbaarheid lopen verder, onder voorbehoud van de bepalingen van de aanzuiveringsregeling, tot de verwerping, het einde of de herroeping van de aanzuiveringsregeling."},{"id":"e53","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"is verplicht om, vanaf de volgende vervaldag van de betaling, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken."}],"actor":{"text":"An employer (or other payer) that pays wages and receives a notice of assignment or seizure of those wages as third-party debtor (derde-beslagene).","evidenceIds":["e1","e14"]},"action":{"text":"Applies the statutory limits, subject to the exceptions below (maintenance debts, collective debt settlement, credit debts of a minor): of a worker’s monthly income from work, the part up to the protected floor is neither assignable nor attachable; the next slices are assignable or attachable only up to one fifth, 30% and 40% in total; the part above the top ceiling without limit.","evidenceIds":["e1","e3","e6","e4","e5","e7","e43","e18","e45","e46"]},"conditions":[{"text":"The protected income of art. 1409 § 1 includes amounts paid under an employment contract, apprenticeship, statute or subscription, work under another’s authority outside an employment contract, and holiday pay. Income from other activities, and the benefits listed in art. 1410 § 1, such as unemployment benefits and payments by funds for subsistence security, follow the scale of art. 1409 § 1bis instead: the same floor and top ceiling, at most one fifth of the first slice and at most two fifths of everything between the second threshold and the top ceiling.","evidenceIds":["e1","e2","e17","e20","e21","e37"]},{"text":"Amounts are counted after deduction of tax and social security withholdings and of deductions under private and collective agreements on supplementary social security benefits, and income from several such sources received by the same person is aggregated to determine the attachable part.","evidenceIds":["e16","e35","e15"]},{"text":"The attachable amount is reduced per dependent child; the reduction applies from the month after the third-party debtor receives the worker’s declaration, if it has ten working days before the usual payment date, the child’s status is established by the form and one of the proofs of art. 1409quater, and the worker declares on honour that the child has no income above the amount set by the King or that its income was part of a joint tax return.","evidenceIds":["e8","e14","e32","e33","e34"]},{"text":"Meal vouchers that meet the conditions of art. 19bis of the royal decree of 28 November 1969 are not attachable or assignable at all. They are not added to the other income, and the exceptions of art. 1412 do not apply to them.","evidenceIds":["e9","e49"]},{"text":"If the reduction for a dependent child is disputed before the attachment judge, the employer, once notified by the court, holds back the disputed amount of the reduction it applied, from the next payment date until it is notified of the decision, unless the worker and the creditor agree otherwise (art. 1409ter, § 3).","evidenceIds":["e53"]}],"exceptions":[{"text":"The limits do not apply when the assignment or seizure is made for the maintenance obligations named in art. 1412, 1°: those under the listed Civil Code articles, under art. 1280, first paragraph, of the Judicial Code, or in an agreement concluded under art. 1288 of that Code.","evidenceIds":["e18","e19","e48"]},{"text":"The limits also do not apply when the pay must be paid out to the spouse or another beneficiary under the Civil Code articles listed in art. 1412, 2°, or when the court has applied art. 387ter, second paragraph, of the Civil Code (art. 1412, 3°). Where part of the pay is already taken for one of the reasons of art. 1412, the pay can be assigned or seized for another reason only up to the amount set by the slices, less what was assigned, seized or paid to the spouse or beneficiary for that reason (art. 1412, last paragraph).","evidenceIds":["e18","e38","e39","e47"]},{"text":"Collective debt settlement (Judicial Code, arts. 1675/7 and 1675/9): once the worker's request is declared admissible, seizures to obtain payment and assignments are suspended, also those made before; earlier seizures keep only their conservatory effect. This runs from the day after the notice of collective debt settlement is drawn up (art. 1675/7, § 6) until the settlement plan ends, is rejected or is revoked, subject to what the plan itself provides (art. 1675/7, § 4). The court registry notifies the worker's debtors concerned, such as the employer; from receipt the employer pays every sum due to the worker into the account that the debt mediator has opened for this, not to the seizing creditor or the assignee, and withholds nothing on the basis of the slices.","evidenceIds":["e40","e41","e42","e43","e44","e52"]},{"text":"The income or wage of a minor, emancipated or not, can be neither assigned nor seized on the basis of a consumer or mortgage credit agreement, whatever the slice: the employer withholds nothing for such a debt (Code of Economic Law, arts. VII.89, § 2, and VII.147/2, § 2; lk-e28fad42-2512-4d0b-b508-050150199e3f).","evidenceIds":["e45","e46"]}],"timing":[{"text":"The amounts are adapted each year to the smoothed health index of November (base index November 2022), and new amounts take effect on 1 January of the following year. The King also adapts them during the year when the index has moved by more than 5% since the last adaptation; such amounts take effect on the first day of the month after their publication.","evidenceIds":["e10","e11","e12","e31","e51","e50"]},{"text":"These amounts (royal decree of 3 December 2025, index of November 2025) apply from 1 January 2026 to 31 December 2026. From 1 January 2027 other amounts apply (lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff).","evidenceIds":["e22","e30","e13","e36"]}],"quantities":[{"text":"Income from work of art. 1409 § 1, per calendar month (royal decree of 3 December 2025): up to EUR 1,419 not attachable or assignable; above EUR 1,419 up to EUR 1,524 at most one fifth; above EUR 1,524 up to EUR 1,682 at most 30%; above EUR 1,682 up to EUR 1,839 at most 40%; above EUR 1,839 no limit.","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e7","e6","e4","e5","e3"]},{"text":"Reduction of the attachable amount: EUR 88 per dependent child and per month, on both scales.","evidenceIds":["e23","e28","e29","e8"]},{"text":"Income of art. 1409 § 1bis, per calendar month: up to EUR 1,419 nothing; above EUR 1,419 up to EUR 1,524 at most one fifth; above EUR 1,524 up to EUR 1,839 at most two fifths; above EUR 1,839 no limit.","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e20","e37"]}],"limitations":["Source: Judicial Code Part V (judicial-code-part-5-seizure-1967), Justel consolidated Dutch text; the latest amendment seen in the passages read takes effect on 1 September 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","Some quotes were cut and stop mid-phrase. Read the original before relying on the wording.","The euro amounts printed in the Judicial Code (EUR 1,316, 1,414, 1,560, 1,706 and 81) are base amounts tied to the November 2022 index; do not apply them. The amounts here come from the royal decree of 3 December 2025 (Justel text); the start date of 1 January 2026 comes from the note published with it and from art. 1409 § 2. Art. 2 lists the amounts in the order of art. 1: the reduction per child, then the four thresholds from low to high.","The texts read do not say whether pay for December 2026 that is paid in January 2027 follows the 2026 or the 2027 amounts. Whether an adaptation during 2026 under § 2bis changed the 2026 amounts was not checked in the Belgian Official Gazette; the list of adaptations in the archived Justel text names none after the royal decree of 3 December 2025. The income ceilings for a dependent child in 2026 are not archived; the ceilings from 1 January 2027 are in lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff.","The procedure for the third-party debtor (declarations, payment to the creditor, the central register of notices) is not set out here; see lk-1bfd87fe-7b67-436b-8c60-d93733da988d for the simplified tax garnishment and lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3 for the assignment of wages. Art. 1410 lists further benefits under the same limits and benefits that are never attachable; only those most relevant to construction workers are summarised.","For Flie: Flie does not compute pay or deductions; the company’s payroll provider applies any assignment or seizure. Flie must not compute attachable amounts or present them as correct. This is an interpretation.","Art. 1410 § 1 opens with “Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op:”; the quote starts after the list of paragraphs.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The Wage Protection Act of 12 April 1965 is archived as wage-protection-act-1965 (Justel consolidated text updated to 14 April 2026) and its chapter on assignment of wages (arts. 27 to 35) was read. It does not contradict the claims, which rest on the Judicial Code, and adds the procedure for an assignment: a deed separate from the main obligation, on pain of nullity (art. 27, p-83f398a454ce6fc766591b23); the assignment takes effect only after the assignee has notified the worker of the intention to execute it, sent the employer confirmation of that notice and, after the opposition period, sent the employer its decision to execute (art. 28, p-6599dbc135a0302c7ae14e29), the notice to the worker enclosing the dependent-child declaration form (art. 28bis); the worker may oppose within ten days by informing the employer, who must inform the assignee within five days and may then withhold nothing until the justice of the peace validates the assignment (arts. 29 and 31); notices by registered post or bailiff's writ. For the notices to the employer, art. 30 also allows an electronic procedure, but only after prior agreement between sender and recipient and, where the employer is a private undertaking, only once a royal decree setting the detailed rules is in force (art. 30 § 2, p-888f8acfb006f03cc2aff938); no such royal decree was looked for or found in the archive, so do not assume that electronic notice is valid; the chapter does not apply to an assignment in an authentic deed (art. 34, p-b09b01a7dbd107609bf7238d). The yearly amounts are archived separately (see above). Current force not certified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e30","e13","e12"],"note":"Note published with the royal decree of 3 December 2025, and art. 1409 § 2 of the Judicial Code."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e36","e12"],"note":"Exclusive, for the amounts only: the amounts of the royal decree of 9 December 2026 replace them on 1 January 2027. The slices, conditions and exceptions continue."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4","evidenceIds":["e29","e30"],"note":"Successor with the amounts for 2026 and all conditions and exceptions of the original."}]}
```

## lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13

- inputSha256: `14dde12c43eba2d7d2d185e2b346da882175751d964034de33d84310d40805e5`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-cd8986e39e69cf8f96d9bad2 (context), mvp-technical-ministerial-decree-2026/p-ea710ca3a7ed2eac07b4f4c3 (cited), mvp-technical-ministerial-decree-2026/p-c513345c6251cedab046f276 (context), flemish-energy-decree-2010/p-a7789b74068464c27b073368 (context), flemish-energy-decree-2010/p-4392e24cce9dc9abb9732827 (cited), flemish-energy-decree-2010/p-557acfb0c41390f261f225fb (cited), flemish-energy-decree-2010/p-dd3bb0c56b72dfd753577538 (cited), flemish-energy-decree-2010/p-5f0b638e9bafb0b6ca4932b1 (context), flemish-epb-ministerial-decree-2024-10-29-gazette/p-69d096a16b7f2b6783bf1268 (context), flemish-epb-ministerial-decree-2024-10-29-gazette/p-4c38358fa4a3118c20ab83a6 (cited), flemish-epb-ministerial-decree-2024-10-29-gazette/p-539e54c965100e1ee9e818a8 (context), flemish-epb-ministerial-decree-2024-10-29-gazette/p-609c5fecdcdda20b1f09fc52 (context), flemish-epb-ministerial-decree-2024-10-29-gazette/p-83dcc83e0af96a036511cedf (cited), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-f3d9a55f22243775d9f06ad2 (context), flemish-energy-decree-2010/p-c7dbdbb58b2a29136d983994 (cited), flemish-energy-decree-2010/p-886b53ddda773f4987b49279 (context), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (context), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13","kind":"obligation","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 4, for EPC-label renovation premiums requested from 1 March 2026 to 30 June 2026 (no longer open for premiums under the 2025 procedure): the ventilation provisions of art. 6.4.1/1/4, § 2, sixth paragraph of the Energiebesluit, which gave the higher amounts of that premium ('met ventilatievoorzieningen'), had to meet the minimum ventilation provisions of part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018, as shown by the residential energy performance certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ea710ca3a7ed2eac07b4f4c3","versionId":"1539778","versionStart":"2026-03-01","quote":"De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, §2, zesde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ea710ca3a7ed2eac07b4f4c3","versionId":"1539778","versionStart":"2026-03-01","quote":"en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-557acfb0c41390f261f225fb","versionId":"1536094","versionStart":"2026-01-01","quote":"EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-dd3bb0c56b72dfd753577538","versionId":"1536094","versionStart":"2026-01-01","quote":"De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid,"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-dd3bb0c56b72dfd753577538","versionId":"1536094","versionStart":"2026-01-01","quote":"In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing."},{"id":"e7","sourceId":"flemish-epb-ministerial-decree-2024-10-29-gazette","passageId":"p-4c38358fa4a3118c20ab83a6","quote":"wordt vervangen door bijlage 1 die bij dit ministerieel besluit is gevoegd."},{"id":"e8","sourceId":"flemish-epb-ministerial-decree-2024-10-29-gazette","passageId":"p-83dcc83e0af96a036511cedf","quote":"3° artikel 9 dat in werking treedt op 1 juli 2025."},{"sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.","id":"e9"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025,","id":"e10"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"en niet later dan 30 juni 2030.","id":"e11"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"The applicant for the EPC-label renovation premium of art. 6.4.1/1/4 of the Energiebesluit, requested until 30 June 2026, who claimed the amounts with ventilation provisions.","evidenceIds":["e1","e3","e4","e9"]},"action":{"text":"For a premium requested until 30 June 2026, had ventilation provisions meeting part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018, as shown by the residential EPC.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"Art. 6.4.1/1/4, § 2 of the Energiebesluit (version from 1 January 2026) sets two amounts per label reached after renovation, without and with ventilation provisions, and empowers the minister to set the technical requirements for those ventilation provisions (sixth paragraph). Annex 18/4 in the version valid from 1 July 2025 was put in place by art. 9 of the ministerial decree of 29 October 2024 (in force 1 July 2025 under its art. 14, 3°).","evidenceIds":["e4","e5","e7","e8"]},{"text":"This is a technical cross-reference for an otherwise eligible application, not an entitlement to submit a new application. Art. 6.4.1/1/4 §5 and art. 12.3.39 distinguish the ordinary 2025 procedure and pre-2025 activation.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"For major energy renovations the amounts of the column without ventilation provisions always apply.","evidenceIds":["e6"]}],"timing":[{"text":"The procedure in force on 1 January 2025 permits applications only through 30 June 2026. Pre-2025 activated label premiums under the grandfathered procedure have a separate relative deadline and outer cutoff 30 June 2030; do not infer that this 2026 technical provision governs those historical cases.","evidenceIds":["e9","e10","e11"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Follow-up 10 December 2026: art. 6.4.1/1/4 of the Energiebesluit (flemish-energy-decree-2010) was read; the ventilation condition belongs to the EPC-label renovation premium, not to the window premium, so it does not replace art. 5 of the ministerial decree of 28 June 2022 (proof of ventilation for windows under art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021, lk-35558040). Annex 18/4 is archived as flemish-epb-annex-18-4-ventilation-gazette, but its text layer is glyph codes, so the minimum ventilation provisions of part IX.2 could not be quoted or checked; its amendment from 1 July 2026 by the ministerial decree of 15 December 2025 is not archived.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","The claim is limited to the express statutory cross-reference and residential EPC proof, not the technical contents of Annex 18/4 IX.2. The unreadable annex and its amendment remain unresolved; no ventilation design or technical compliance decision."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e12","e1"],"note":"Art. 9 of the ministerial decree of 25 February 2026."},"applicationUntil":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e9"],"note":"Exclusive, by date of the application: premiums under the procedure as in force on 1 January 2025 could be requested until 30 June 2026 (art. 6.4.1/1/4, § 5, of the Energiebesluit). Art. 4 itself has not been repealed in the archived text."},"transitional":[{"text":"Label premiums activated before 1 January 2025 follow the older procedure and can be requested for payment until 30 June 2030 at the latest (art. 12.3.39 of the Energiebesluit). Whether art. 4 applies to them is not settled in the archived text.","evidenceIds":["e10","e11"]}],"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-housing-code-government-decree-2021 p-e4d86e37b7d97d1567f5533e (cited by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

```text
Een bewoner komt in aanmerking voor een tegemoetkoming conform dit hoofdstuk als de bewoner op de aanvraagdatum voldoet aan al de volgende voorwaarden:
1° de bewoner heeft naast de premiewoning geen andere woning volledig in volle eigendom, tenzij het gaat om een ongeschikte verklaarde woning;
2° de bewoner heeft naast de premiewoning geen perceel bestemd voor woningbouw, volledig in volle eigendom.
```

### flemish-housing-code-government-decree-2021 p-a123eb0f3464e53b694472de (cited by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

```text
§ 1. De aanvraag van de tegemoetkoming wordt ingediend na de uitvoering van de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, bij het unieke loket.
Per aanvraag kunnen alle categorieën, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, worden aangevraagd.
```

### flemish-housing-code-government-decree-2021 p-a47cd623258fffe94d045b07 (cited by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

```text
§ 2. De tegemoetkoming die met toepassing van dit hoofdstuk wordt toegekend aan de verhuurder, vermeld in artikel 5.186, eerste lid, 8°, wordt verleend met inachtneming van de voorwaarden, vermeld in de verordening (EU) nr. 2023/2832 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun verleend aan diensten van algemeen economisch belang verrichtende ondernemingen.
```

### flemish-housing-code-government-decree-2021 p-c55b9d9fcc004167f51b3c87 (context by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

```text
§2. De kosten en lasten voor de verhuurder zijn de kosten en lasten die verbonden zijn aan de eigendom van de woning, zoals:
1° de kosten die verbonden zijn aan de berekening en opvolging van de maandelijkse voorafbetalingen en de jaarlijkse afrekening van de kosten en lasten, vermeld in artikel 1, §1;
2° de kosten die verbonden zijn aan:
a) de aanleg van groenruimten;
b) grote onderhoudswerken in de gemeenschappelijke delen en groenruimten, zoals het volledig (her)schilderen van de gemeenschappelijke delen en traphallen;
c) de aankoop, de installatie, het herstel en het groot onderhoud van liften, centraleverwarmingsinstallaties, ventilatiesystemen, regenwaterinstallaties, warmwatertoestellen, zonne-energiesystemen, zonneweersystemen en branddetectie-, brandbestrijdings- en beveiligingssystemen;
3° de belastingen, heffingen en retributies die verbonden zijn aan het bezit van de woning.
Art. 2. Als de verhuurder een onderhoudscontract heeft gesloten, kan het gedeelte van de kosten dat ten laste is van de huurder, aan hem worden doorgerekend.
Art. 3. De kosten en lasten die aan de huurder aangerekend worden, moeten overeenstemmen met de reële uitgaven van de verhuurder en worden aangerekend op basis van bewijskrachtige documenten.
Art. 4. Als de verhuurder de kosten of lasten, vermeld in artikel 1, §1, moet verdelen onder verschillende huurders, doet hij dat op de volgende wijze:
1° voor de kosten, vermeld in artikel 1, §1, 1°, wordt het verbruik per woningcomplex of per kostenplaats, als er individuele tellers per woning zijn, bepaald aan de hand van de tellerstand. De kosten van de huur, het onderhoud en het gebruik van de tellers worden gelijk verdeeld over de woningen. Als er alleen een collectieve teller met individuele meettoestellen in de woningen staat, worden de kosten van de huur, het onderhoud en het gebruik van de tellers verdeeld op basis van de opname van de individuele meterstand of op basis van de verdeelsleutel die wordt aanbevolen door de firma die de meters heeft geïnstalleerd. De kostprijs van de huur, het onderhoud en de opname van de meettoestellen wordt gelijk verdeeld over het aantal woningen, alsook eventuele andere vaste kosten. Als er een collectieve teller staat zonder individuele meettoestellen van water, worden de kosten verdeeld volgens het aantal bewoners per woning. Het verbruik van gas, stookolie, elektriciteit en andere energie wordt gelijk of proportioneel verdeeld op basis van de oppervlakte van de woningen, naargelang de beslissing van de verhuurder;
2° de kosten, vermeld in artikel 1, §1, 2°, worden per woningcomplex gelijk verdeeld over het aantal woningen. Als er alleen een collectieve teller staat zonder individuele meettoestellen en het verbruik van de gemene delen niet kan worden vastgesteld, worden de totale verbruikskosten per woningcomplex verdeeld overeenkomstig de werkwijze, vermeld in 1°;
3° de kosten, vermeld in artikel 1, §1, 3° en 4°, worden gelijk verdeeld over het aantal woningen waarvoor ze zijn gemaakt;
4° als de omniumbrandverzekering, vermeld in artikel 1, §1, 5°, betrekking heeft op verschillende woningen, verdeelt de verhuurder de kostprijs van de premie van de afstand van verhaal en de uitbreiding van het verhaal van derden gelijk over het aantal woningen, of volgens de sleutel die de verzekeraar aanbeveelt;
5° de kosten, vermeld in artikel 1, §1, 6°, worden gelijk verdeeld onder de huurders die van de antenne gebruikmaken;
6° als de kosten, vermeld in artikel 1, §1, 7° en 8°, samenhangen met de kosten, vermeld in artikel 1, §1, 1°, worden ze per woningcomplex verdeeld conform de verdeling van de desbetreffende verbruikspost. In de andere gevallen worden ze op basis van het aantal bewoners of de oppervlakte van de woningen gelijk of proportioneel verdeeld over het aantal woningen waarvoor de kosten zijn gemaakt, naargelang de beslissing van de verhuurder.
```

### flemish-housing-code-government-decree-2021 p-1dead1df2975673193cba4d0 (cited by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

```text
De tegemoetkoming conform dit hoofdstuk is afhankelijk van het inkomen van de bewoner en de gehuwde of wettelijk samenwonende partner die mee de premiewoning bewoont.
De volgende inkomenscategorieën zijn van toepassing:
1° inkomenscategorie 1: het inkomen bedraagt meer dan:
a) 53.880 euro voor een alleenstaande;
b) 76.980 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 76.980 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
2° inkomenscategorie 2: het inkomen bedraagt niet meer dan:
a) 53.880 euro voor een alleenstaande;
b) 76.980 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 76.980 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
3° inkomenscategorie 3: het inkomen bedraagt niet meer dan:
a) 42.340 euro voor een alleenstaande;
b) 59.270 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 59.270 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
4° inkomenscategorie 4: het inkomen bedraagt niet meer dan:
a) 24.230 euro voor een alleenstaande;
b) 36.340 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 36.340 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste.
Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk.
De bewoner die niet voldoet aan de voorwaarden, vermeld in artikel 5.188, wordt ingedeeld in inkomenscategorie 1 als vermeld in het tweede lid.
```

### flemish-housing-code-government-decree-2021 p-ea8475f82e7225f793621610 (cited by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

```text
De bedragen vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer 132,96 van oktober 2024 (basisjaar 2013). Ze worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing en afgerond naar het hogere tiental.
In het vijfde lid wordt verstaan onder gezondheidsindexcijfer: het prijsindexcijfer dat berekend wordt voor de toepassing van artikel 2 van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen.
```

### flemish-housing-code-government-decree-2021 p-7a108166025a0c99da4f5f90 (context by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

```text
Aan de werkmaatschappij wordt binnen de kredieten die daarvoor zijn ingeschreven op de begroting van het Vlaamse Gewest, op kwartaalbasis een vergoeding toegekend voor het uitvoeren van de taken, vermeld in artikel 2, derde lid, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021. Die vergoeding is gelijk aan de som van:
1° 100% van de voor dat kwartaal uitbetaalde tegemoetkomingen, berekend volgens artikel 5.191 voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, punt 5° en 6° ;
2° ...;
3° ...;
4° ...;
5° ....
Aan de werkmaatschappij, vermeld in het eerste lid, kunnen voorschotten van de vergoeding, vermeld in het eerste lid, worden gegeven. Als bij de afrekening blijkt dat een bedrag is uitbetaald dat hoger of lager is dan de werkelijke uitgaven van de werkmaatschappij, wordt naargelang het geval het teveel verrekend of het tekort bijgepast bij de volgende voorschotten die moeten worden betaald. De minister bepaalt in overleg met de Vlaamse minister, bevoegd voor de energie, de entiteit die de voorschotten moet uitbetalen.
```

### flemish-housing-code-government-decree-2021 p-3010681a894f7d09f07470be (context by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

```text
Bouwtechnische en conceptuele richtlijnen voor de realisatie en instandhouding van sociale woningen en voor de infrastructuuraanleg voor sociale woonprojecten als vermeld in artikel 4.3
```

### flemish-housing-code-government-decree-2021 p-0022a405b68319ea46e11655 (cited by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

```text
In dit hoofdstuk wordt verstaan onder:
1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;
2° aanvrager:
a) de particulier, houder van het zakelijk recht van de premiewoning, die de aanvraag indient in naam van de bewoner;
b) de verhuurder, vermeld in punt 8° ;
3° bewoner: de particulier, houder van het zakelijk recht over de premiewoning, die de premiewoning op de aanvraagdatum volgens het bevolkingsregister als hoofdverblijfplaats bewoont;
4° gemeenschappelijke delen: de delen van een appartementsgebouw die niet tot het privatieve gedeelte van de premiewoning behoren;
5° het unieke loket: het unieke loket dat is opgericht bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
6° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
7° persoon ten laste:
a) het kind dat bij de bewoner gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de bewoner dat niet gedomicilieerd is bij de bewoner, maar op regelmatige basis bij de bewoner verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die beschouwd werd als ernstig gehandicapt op het ogenblik van oppensioenstelling;
8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 6°, wordt rekening gehouden met de reële eigen beroepsinkomsten.
Om als persoon ten laste als vermeld in het eerste lid, 7°, c), te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
```

### flemish-housing-code-government-decree-2021 p-6adef4ee871791f69adbffe5 (context by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

```text
Als een persoon ten laste als vermeld in het eerste lid, 7°, a) of b), ook een persoon ten laste is als vermeld in het eerste lid, 7°, c), telt die persoon voor twee personen ten laste.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3db2f3bea7950706818ca601 (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1, lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Art. 16. Artikel 6.4.1/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013 en 18 september 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/2. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
"In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering voor andere werkzaamheden dan de werkzaamheden, vermeld in artikel 6.4.1/1 en 6.4.1/1/1, met een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premieaanvraag indienen.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e2c4b16bdbb1d0b19149b207 (cited by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Art. 17. Aan artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013, 27 november 2015 en 15 juli 2016, wordt een vijfde lid toegevoegd dat luidt als volgt:
"De aanvraag van de premie wordt ingediend binnen twaalf maanden na de datum van het energieprestatiecertificaat bij de bouw. De premie kan per woning of wooneenheid slechts één keer worden aangevraagd.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-10b8243bc8adc8a568eddf2f (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Art. 18. Artikel 6.4.1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/4. De elektriciteitsdistributienetbeheerder biedt een premie van 200 euro voor energiezuinige huishoudtoestellen:
1° aan elke beschermde afnemer die erom verzoekt, in de vorm van een kortingsbon ter waarde van 200 euro voor de aankoop van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast;
2° aan een niet-commerciële instelling of publiekrechtelijke rechtspersoon die erom verzoekt, in het kader van de verhuur met inbegrepen service- en reparatiekosten op een termijn van tien jaar van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast aan een beschermde afnemer en als die verhuur onderdeel vormt van een traject met het oog op begeleiding bij het aanpakken van energiearmoede.
Het VEKA bepaalt, rekening houdend met de Europese energielabels die aan koelkasten, diepvriezers, droogkasten en wasmachines worden toegekend, het minimale kwaliteitslabel waaraan de toestellen moeten voldoen.
Binnen een periode van vierentwintig maanden kan de premie vermeld in het eerste lid, in de vorm van een kortingsbon voor de aankoop per uitvoeringsadres niet meer dan vier keer worden aangevraagd en maar een keer voor hetzelfde type toestel. Bijkomende aanvragen binnen diezelfde periode komen in geen geval in aanmerking voor de kortingsbonnen vermeld in het eerste lid.".
```

### flemish-energy-climate-various-provisions-2025-12-12 p-412f0cfa0361c261b7747c90 (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 39. ( 01/01/2026 - ... )
```

### flemish-energy-climate-various-provisions-2025-12-12 p-c6146a625fbc8f95b7f3276e (cited by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt opgeheven.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-3649e5a3643069d6701ceae3 (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 40. ( 01/01/2026 - ... )
In artikel 6.4.1/5/2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij de besluiten van de Vlaamse regering van 2 december 2022, 16 juni 2023 en 17 november 2023, worden de volgende wijzigingen aangebracht:
1° in het vijfde lid wordt het jaartal “2025” vervangen door het jaartal “2029”;
2° in het vijfde lid wordt in punt 2° de zinssnede “die dateert vanaf 1 januari 2022;” vervangen door de zinssnede “die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie;”;
3° in het vijfde lid wordt in punt 3° de zinssnede “die dateert vanaf 1 januari 2022;” vervangen door de zinssnede “die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie;”;
4° in het zevende lid wordt de zinssnede “die dateert vanaf 1 januari 2022.” Vervangen door de zinssnede “die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie, vermeld in het vijfde lid.”;
5° in het achtste lid wordt de zin “Deze aanmelding moet gebeuren tussen 1 januari 2022 en 30 september 2027.” Vervangen door de zin “Deze aanmelding moet gebeuren tussen 1 januari 2022 en 30 september 2031 en binnen de twee jaar na de aanvraag tot activatie, vermeld in het vijfde lid.”;
6° in het achtste lid wordt de zin “Ten laatste op 31 december 2027 dient de investeerder de aanvraag tot uitbetaling in.” vervangen door de zin “Ten laatste op 31 december 2031 en binnen de drie maanden na de aanmelding van de fotovoltaïsche installatie, dient de investeerder de aanvraag tot uitbetaling in.”;
7° In het achtste lid, punt 2°, wordt punt d) vervangen door wat volgt:
“d) Het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-902f3088e94cc27478f0cb8b (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 95. ( 08/01/2026 - ... )
```

### flemish-energy-climate-various-provisions-2025-12-12 p-ced61f41d11da736d8c134f2 (cited by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 6.4.1/3 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2025, blijft van toepassing op aanvragen die voor 1 januari 2026 zijn ingediend.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-d6c9fb9c84451909f2ffbd1f (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 6.4.1/5/2, §3, van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2025, blijft van toepassing op premies die voor 1 januari 2026 worden geactiveerd in overeenstemming met artikel 6.4.1/5/2, §3, vijfde lid, van het Energiebesluit van 19 november 2010.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-b151dc99fd85a1b9b88c7b0a (cited by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-0ef0c185302b71c5bf0b43fa (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 14, 3°, 4° en 6°, treedt in werking op 1 april 2026.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1, lk-7bfcc303-f178-4180-a70f-15952a771642, lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1, lk-7bfcc303-f178-4180-a70f-15952a771642, lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1, lk-7bfcc303-f178-4180-a70f-15952a771642, lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1dec4f426eea355038b59452 (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Art. 14. In artikel 6.4.1/1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 september 2020 en vervangen bij het besluit van de Vlaamse Regering van 18 december 2020, worden de volgende wijzigingen aangebracht:
1° in § 1 wordt tussen het vijfde en het zesde lid een lid ingevoegd, dat luidt als volgt:
"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid."
2° in § 3, tweede lid, wordt een punt 4° toegevoegd dat luidt als volgt:
"4° de aanvraag van de premie voor de met betrekking tot de op de eindfactuur, vermeld in punt 2°, gedane investeringen wordt ingediend voor 1 juli 2022.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-dda06e328736e0f20ec97cec (cited by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Art. 15. In artikel 6.4.1/1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt tussen het derde en het vierde lid een lid ingevoegd, dat luidt als volgt:
"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-energy-decree-2010 p-0b75e7832d44e4e17136701f (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
De minister kan nadere regels vaststellen betreffende de indeling van biogasinstallaties en verbrandingsinstallaties die gebruik maken van gemengde inputstromen, en legt het betreffende ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
Het VEKA gebruikt voor haar berekening de berekeningsmethodiek en de parameters, zoals bepaald in bijlage III/2.
Voor projecten die ook groenestroomcertificaten ontvangen, wordt eerst de onrendabele top en bandingfactor voor de toekenning van warmtekrachtcertificaten berekend zonder steun via de groenestroomcertificaten. Indien de onrendabele top niet volledig gedekt wordt door de toekenning van warmtekrachtcertificaten, wordt vervolgens de onrendabele top en bandingfactor voor de toekenning van groenestroomcertificaten berekend.
Een aanvraag om bijkomende representatieve projectcategorieën toe te voegen, kan ingediend worden bij het VEKA. Het VEKA stelt daarvoor een aanvraagformulier ter beschikking.
```

### flemish-energy-decree-2010 p-c8c22825c5901228700013bb (cited by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024 een premie aan de investeerder in de installatie van apparaten die de bestaande apparatuur bij accumulatieverwarming, elektrische boilers en warmtepompen sturen om het eigenverbruik in bijna-realtime te verhogen, elektrische belastingen te verschuiven naar perioden waarin er een overvloed aan elektriciteit wordt geproduceerd of het energieverbruik van de afnemer te verminderen.
De premie bedraagt 50% van het factuurbedrag voor het sturingsapparaat, vermeld in het eerste lid, met een maximum van 400 euro.
Per EAN-code kan maximaal één premie, als vermeld in het eerste lid, worden toegekend.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in dit artikel moeten voldoen om in aanmerking te komen voor de premie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-bb395840a5aba82816657dca (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Op initiatief en onder de verantwoordelijkheid van de exploitant stellen aanvaarde energiedeskundigen het energieplan en de energiestudie op. De exploitant stelt de energiedeskundigen alle nodige informatie ter beschikking en verleent de nodige medewerking.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-21339a0f505b75968765ccb6 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 32. In artikel 12.3.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "artikel 6.4.1/1, eerste lid, 1°, artikel 6.4.1/1/2, artikel 6.4.1/4, artikel 6.4.1/5, § 1, 1° " vervangen door de zinsnede "artikel 6.4.1/1 en artikel 6.4.1/5".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-98d317152e7839fe62291aa9 (cited by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 33. Artikel 12.3.8 van hetzelfde besluit, opgeheven bij het besluit van de Vlaamse Regering van 26 januari 2018, wordt opnieuw opgenomen in de volgende lezing:
"Art. 12.3.8. In afwijking van artikel 6.4.1/6, § 5 van het Energiebesluit van 19 november 2010, kunnen de premies die voor 1 januari 2023 worden aangevraagd, worden uitbetaald voor facturen die zijn gedateerd in de periode van 27 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f5ed7b4cbfc92756f8c29b4 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 34. Aan titel XII, hoofdstuk III van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 10 december 2021, wordt een artikel 12.3.27 toegevoegd, dat luidt als volgt:
"Art. 12.3.27. In afwijking van artikel 6.4.1/1 komen beschermde afnemers van wie het inkomen hoger is dan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, in aanmerking voor de tegemoetkomingen, vermeld in artikel 5.191, § 3, tweede lid, 3°, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4°, van de Vlaamse Codex Wonen van 2021, op voorwaarde dat de eindfactuur voor de investering dateert van voor 1 juli 2022 en de aanvraag van de premie is ingediend uiterlijk op 31 december 2022.
In afwijking van artikel 6.4.1/1 komen beschermde afnemers van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, van het Besluit Vlaamse Codex Wonen van 2021, in aanmerking voor de tegemoetkomingen, vermeld in artikel 5.191, § 3, tweede lid, 2°, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4°, op voorwaarde dat de eindfactuur voor de investering dateert van voor 1 juli 2022 en de aanvraag van de premie is ingediend uiterlijk op 31 december 2022.".
Hoofdstuk 3. - Wijzigingen van het Besluit Vlaamse Codex Wonen van 2021
```

### flemish-energy-decree-2010 p-ed8d4c715800e41c9c370ed8 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
...
```

### flemish-energy-decree-2010 p-b5346c4a2ca5b12fada143bb (cited by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
...
```

### flemish-energy-decree-2010 p-1f77c33cd819a729c5efa8d8 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
...
```

### flemish-vlarem-ii-1995 p-045e57febad1369a0b37196c (context by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
§2. De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “N” is aangeduid, is vrijgesteld van de verplichting om een milieucoördinator aan te stellen voor die inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-a7a8f80a0cee093e2582c5ae (cited by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
ART. 4.1.9.2.2. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-0c99aaf635fd24d061767353 (context by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
§1. Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördi­nator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft. De milieucoördinator bezit de nodige technische kennis om mogelijke milieuproblemen binnen die ingedeelde inrichtingen of activiteiten te bestuderen.
```

### flemish-vlarem-ii-1995 p-2b30b7ebfafc5426b5e5d3ed (cited by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsin­terne mi­lieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieu­co­ördinator als werknemer van de ex­ploitant al uitoefende voor 4 juli 1996, als milieucoö­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­rdinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechni­sche eenheid waarin die is tewerkgesteld, als­ook voor soortgelijke in­richtingen, activiteiten of milieu­technische eenheden.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-1995 p-c6704cd39ea95572aaaae14e (cited by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechni­sche een­heid of een groep van inrich­tin­gen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin­terne mi­lieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsin­terne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieu­co­ördinator als werknemer van de ex­ploitant al uitoefende voor 4 juli 1996, als milieucoö­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­rdinator worden aange­steld en aangesteld blijven voor de inrichting, activiteit of milieutechni­sche eenheid waarin die is tewerkgesteld, als­ook voor soortgelijke in­richtingen, activiteiten of milieu­technische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-1995 p-214a1397736e9100e7a523e5 (context by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
§7. De milieucoördinator past de normen en codes van goede praktijk toe die voor de uitvoering van de taken in het Vlaamse Gewest van toepassing zijn.
De documenten die de milieucoördinator aflevert, zijn voldoende duidelijk en uitgebreid zodat het uit de lezing ervan mogelijk is om minstens na te gaan of aan de reglementaire voorschriften is voldaan. De verslagen van de trimestriële controles en de jaarverslagen worden ondertekend door de milieucoördinator.
Het is de milieucoördinator verboden vertrouwelijke gegevens kenbaar te maken aan derden, zelfs na het beëindigen van de functie, waarvan die ten gevolge van de opdrachten kennis heeft gekregen.
De milieucoördinator voert de taken kwalitatief goed uit. De milieucoördinator neemt daarbij een objectieve en onafhankelijke houding aan.
```

### flemish-vlarem-ii-1995 p-2d73abee04813caf6198ec99 (cited by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
§8. Als de verandering van een ingedeelde inrichting of activiteit of de wijziging van de indelingslijst tot gevolg heeft dat een ingedeelde inrichting of activiteit voor het eerst inrichtingen of activiteiten omvat die in de vijfde kolom van de indelingslijst met de letter "A" zijn aangeduid, kan de milieucoördinator die op dat ogenblik is aangesteld voor een inrichting of activiteit die in de vijfde kolom van de indelingslijst met de letter "B" is aangeduid, voor het geheel van de inrichtingen en activiteiten die aan de milieucoördinatorplicht onderworpen zijn, verder aangesteld blijven.
```

### flemish-vlarem-ii-1995 p-a7f34f85cb4f973eccddc3b3 (context by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
ART. 4.1.9.2.3. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3a03fceab1e064b7456bbe8b (context by lk-309ce473-54fe-4d31-bed2-7947dce8b964)

```text
Art. 4.1.9.2.2. §1. Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördinator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft. De milieucoördinator bezit de nodige technische kennis om mogelijke milieuproblemen binnen die ingedeelde inrichtingen of activiteiten te bestuderen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f2816fb8b96d4590983c61b3 (cited by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ae9c7e6c4331f20c3e1b730c (cited by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechnische een-heid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin-terne milieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-309ce473-54fe-4d31-bed2-7947dce8b964, lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-87f3905b22136d2222b1b1e3 (context by lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake mi­lieu­we­ten­schappen, inclusief milieutech­nolo­gie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördi­nator be­draagt ten minste dertig uur per kalender­jaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als nor­male werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, wor­den ver­goed door de ex­ploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-aa74449171bcb7b198ee4ed7 (context by lk-f3436093-692b-4ad6-bfbf-4178639e3b0e)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake milieuweten-schappen, inclusief milieutechnologie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als normale werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, worden vergoed door de exploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### gazette-1999-05-21-works-signalling-annexes p-059d433647db1230c24c0343 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 22. Le Roi fixe la date d’entrée en vigueur de la présente loi. Il Art. 22. De Koning bepaalt de datum waarop deze wet in werking
détermine également les dispositions transitoires applicables aux treedt. Hij bepaalt eveneens de overgangsbepalingen die van toepas-
demandes introduites avant cette date. sing zijn op de aanvragen ingediend vóór deze datum.
Promulguons la présente loi, ordonnons qu’elle soit revêtue du sceau Kondigen deze wet af, bevelen dat zij met ’s Lands zegel zal worden
de l’Etat et publiée par le Moniteur belge. bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Donné à Bruxelles, le 30 avril 1999. Gegeven te Brussel, 30 april 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
La Ministre de l’Emploi et du Travail, De Minister van Tewerkstelling en Arbeid,
Mme M. SMET Mevr. M. SMET
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Scellé du sceau de l’Etat : Met ’s Lands zegel gezegeld :
Le Ministre de la Justice, De Minister van Justitie,
T. VAN PARYS T. VAN PARYS
Note Nota
(1) Session 1998-1999. (1) Zitting 1998-1999.
Chambre des représentants. Kamer van volksvertegenwoordigers.
Documents de la Chambre des représentants. — Projet de loi, 2072, Gedr. St. van de Kamer van volksvertegenwoordigers. — Wetsontwerp,
n˚ 1. — Amendements, 2072, n˚ 2. — Rapport, 2072, n˚ 3. — Texte 2072, nr. 1. — Amendementen, 2072, nr. 2. — Verslag, 2072, nr. 3. —
```

### gazette-1999-05-21-works-signalling-annexes p-070a53675a7bf6ae7552407b (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
adopté par la commission, 2072, n˚ 4. — Texte adopté en séance plénière Tekst aangenomen door de commissie, 2072, nr. 4. — Tekst aangenomen
et transmis au Sénat, 2072, n˚ 5. in plenaire vergadering en overgezonden aan de Senaat, 2072, nr. 5.
Annales de la Chambre. — 31 mars et 1er avril 1999. Handelingen van de Kamer. — 31 maart en 1 april 1999.
Sénat. Senaat.
Document du Sénat. — Projet transmis par la Chambre des représen- Gedr. St. van de Senaat. — Ontwerp overgezonden door de Kamer van
tants, 1-1359, n˚ 1. — Projet non évoqué par le Sénat, 1-1359, n˚ 2. volksvertegenwoordigers, 1-1359, nr. 1. — Ontwerp niet geëvoceerd
door de Senaat, 1-1359, nr. 2.
17804 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
MINISTERE DES COMMUNICATIONS MINISTERIE VAN VERKEER
ET DE L’INFRASTRUCTURE EN INFRASTRUCTUUR
F. 99 — 1426 [C − 99/14132] N. 99 — 1426 [C − 99/14132]
7 MAI 1999. — Arrêté royal modifiant l’arrêté royal du 1er décem- 7 MEI 1999. — Koninklijk besluit tot wijziging van het koninklijk
bre 1975 portant règlement général sur la police de la circulation besluit van 1 december 1975 houdende algemeen reglement op de
routière politie van het wegverkeer
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975 houdende
```

### gazette-1999-05-21-works-signalling-annexes p-7078c24e26ff3a89f14faaf2 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
la police de la circulation routière, modifié par les arrêtés royaux des algemeen reglement op de politie van het wegverkeer, gewijzigd bij de
27 avril 1976, 23 juin 1978, 8 juin 1979, 14 décembre 1979, 15 avril 1980, koninklijk besluiten van 27 april 1976, 23 juni 1978, 8 juni 1979,
25 novembre 1980, 11 mai 1982, 8 avril 1983, 21 décembre 1983, 14 december 1979, 15 april 1980, 25 november 1980, 11 mei 1982,
1er juin 1984, 18 octobre 1984, 25 mars 1987, 17 septembre 1988, 8 april 1983, 21 december 1983, 1 juni 1984, 18 oktober 1984,
22 mai 1989, 20 juillet 1990, 28 janvier 1991, 1er février 1991, 25 maart 1987, 17 september 1988, 22 mei 1989, 20 juli 1990,
18 mars 1991, 18 septembre 1991, 14 mars 1996, 29 mai 1996, 28 januari 1991, 1 februari 1991, 18 maart 1991, 18 september 1991,
11 mars 1997, 16 juillet 1997, 23 mars 1998 et 9 octobre 1998; 14 maart 1996, 29 mei 1996, 11 maart 1997, 16 juli 1997, 23 maart 1998 en
9 oktober 1998;
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, § 1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
Considérant que les mesures prévues dans le présent arrêté modifi- Overwegende dat de maatregelen die in dit besluit tot wijziging van
catif de l’arrêté royal doivent être prises sans délai pour compléter le lot het koninklijk besluit zijn voorzien, onverwijld moeten genomen
de mesures arrêtées au courant de l’année 1998 concernant le caractère worden om, inzonderheid voor groepen voetgangers van bejaarden en
attractif et le fait de rendre plus sûre la circulation des usagers faibles, gehandicapten, het pakket maatregelen dat in de loop van 1998 werd
en particulier des groupes de piétons, de personnes handicapées et de uitgevaardigd om het verkeer van zwakke weggebruikers aantrekke-
personnes âgées; que ces catégories d’usagers de la route sont lijker en veiliger te maken, te vervolledigen; dat deze categorieën van
```

### gazette-1999-05-21-works-signalling-annexes p-38cdee08379e3c52bce4be27 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Article 1er. A l’article 40bis inséré par l’arrêté royal du 25 mars 1987 Artikel 1. In artikel 40bis ingevoegd bij het koninklijk besluit van
dans l’arrêté royal du 1er décembre 1975 portant règlement général sur 25 maart 1987 in het koninklijk besluit van 1 december 1975 houdende
la police de la circulation routière, sont apportées les modifications algemeen reglement op de politie van het wegverkeer, worden de
suivantes : volgende wijzigingen aangebracht :
1° L’intitulé de l’article est remplacé par l’intitulé suivant : « Arti- 1° Het opschrift van het artikel wordt vervangen als volgt :
cle 40bis. — Comportement à l’égard des groupes d’enfants, d’écoliers, « Artikel 40bis. — Gedrag tegenover groepen kinderen, scholieren,
de personnes handicapées ou âgées. »; personen met een handicap en bejaarden. »;
2° Aux articles 40bis 1 et 40bis 2, les mots « ou d’écoliers » sont 2° In de artikelen 40bis 1 en 40bis 2, worden de woorden « of
remplacés par les mots « , d’écoliers, de personnes handicapées ou scholieren » vervangen door de woorden « , scholieren, personen met
âgées. ». een handicap of bejaarden. ».
```

### gazette-1999-05-21-works-signalling-annexes p-206e693efaac58e58cf22b61 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 2. A l’article 41 du même arrêté, modifié par les arrêtés royaux Art. 2. In artikel 41 van hetzelfde besluit, gewijzigd bij de konink-
des 25 mars 1987 et 20 juillet 1990, sont apportées les modifications lijke besluiten van 25 maart 1987 en 20 juli 1990, worden de volgende
suivantes : wijzigingen aangebracht :
1° Dans l’intitulé de l’article 41 les mots « et des groupes de 1° In het opschrift van artikel 41 worden de woorden « en groepen
cavaliers » sont remplacés par les mots « , des groupes de cavaliers et ruiters » vervangen door de woorden « , groepen ruiters en werfop-
du personnel des chantiers établis sur la voie publique. »; zichters op de openbare weg. »;
2° L’article 41.3.1. est complété comme suit : 2° Het artikel 41.3.1. wordt aangevuld als volgt :
« d) du personnel des chantiers établis sur la voie publique, par les « d) van het personeel van de werken op de openbare weg door de
surveillants de chantiers. »; werfopzichters. »;
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17805
3° A l’article 41.3.2. les mots « et chefs de groupes » sont remplacés 3° In artikel 41.3.2. worden de woorden « en groepsleiders » vervan-
par les mots « , chefs de groupes et surveillants de chantiers. ». gen door de woorden « , groepsleiders en werfopzichters. ».
```

### gazette-1999-05-21-works-signalling-annexes p-d091fbc5ecbbbad776e35a8a (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 3. Le deuxième alinéa de l’article 59.13 du même arrêté, modifié Art. 3. Het tweede lid van artikel 59.13 van hetzelfde besluit
par l’arrêté royal du 9 octobre 1998, est remplacé par l’alinéa suivant : gewijzigd door het koninklijk besluit van 9 oktober 1998, wordt
vervangen door het volgend lid :
« En outre, dans les mêmes cas, les conducteurs de ces véhicules ne « In die gevallen moeten de bestuurders van deze voertuigen
sont pas tenus d’observer la limitation de vitesse imposée par le evenmin de snelheidsbeperking opgelegd door het verkeersbord C43,
signal C43, le cas échéant à validité zonale conformément à l’arti- in voorkomend geval met zonale geldigheid conform artikel 65.5., in
cle 65.5. ». acht nemen. ».
```

### gazette-1999-05-21-works-signalling-annexes p-e27dcb0ecfa6fc4664e45d84 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 4. Le présent arrêté entre en vigueur le jour de sa publication Art. 4. Dit besluit treedt in werking de dag waarop het in het
au Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
```

### gazette-1999-05-21-works-signalling-annexes p-12ae36c76a22aa3c19693cc8 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 5. Notre Ministre de l’Intérieur et Notre Secrétaire d’Etat à la Art. 5. Onze Minister van Binnenlandse Zaken en Onze Staatssecre-
Sécurité sont chargés, chacun en ce qui le concerne, de l’exécution du taris voor Veiligheid zijn, ieder wat hem betreft, belast met de
présent arrêté. uitvoering van dit besluit.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
c
F. 99 — 1427 [C − 99/14131] N. 99 — 1427 [C − 99/14131]
7 MAI 1999. — Arrêté royal modifiant l’arrêté royal du 7 avril 1976 7 MEI 1999. — Koninklijk besluit tot wijziging van het koninklijk
désignant les infractions graves au règlement général sur la police besluit van 7 april 1976 tot aanwijzing van de zware overtredingen
de la circulation routière van het algemeen reglement op de politie van het wegverkeer
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 29, modifié par la loi du 9 juin 1975; gecoördineerd op 16 maart 1968, inzonderheid op artikel 29, gewijzigd
bij de wet van 9 juni 1975;
```

### gazette-1999-05-21-works-signalling-annexes p-d8875a5526389ddeb131e82c (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
particulièrement vulnérables dans la circulation; que de récentes weggebruikers bijzonder kwetsbaar zijn in het verkeer; dat uit de laatst
statistiques en matière d’accidents, il ressort que les personnes âgées gekende ongevallenstatistieken blijkt dat bejaarden 50 % van alle
représentent 50 % de la totalité des victimes tuées en tant que piétons; dodelijke slachtoffers van voetgangers uitmaken; dat in het bijzonder,
qu’en particulier, lorsque ces catégories se rendent en groupe sur la voie wanneer deze categorieën zich als groep op de openbare weg begeven,
publique, elles doivent également pouvoir bénéficier de l’accompagne- zij evenzeer moeten kunnen genieten van de begeleiding door gemach-
ment de surveillants habilités comme c’est le cas pour les autres tigde opzichters zoals dit het geval is voor andere groepen met name
groupes, notamment les enfants et les écoliers, que ces personnes voor kinderen en scholieren, dat deze personen onmiddellijk zouden
devraient pouvoir faire appel immédiatement à la possibilité d’accom- moeten kunnen een beroep doen op de mogelijkheid van begeleiding
pagnement de surveillants habilités, que ceci doit se faire sans délai et door gemachtigde opzichters, dat dit onverwijld moet kunnen gebeu-
entrer en vigueur avant l’été encore de telle sorte que ces groupes, qui ren en nog voor deze zomer van kracht moet zijn, zodat deze groepen,
au demeurant utilisent souvent la voie publique durant cette période, die precies in deze periode veel van de openbare weg gebruik maken,
puissent bénéficier immédiatement des mesures de protection; que, onmiddellijk van de beschermings- maatregel kunnen genieten; dat
sans délais l’on doit également garantir une plus grande sécurité du tevens onmiddellijk een grotere veiligheid moet gegarandeerd worden
personnel lors de travaux sur la voie publique en donnant la possibilité aan het personeel bij werken op de openbare weg door aan de
aux surveillants des travaux ressortissants tant des autorités publiques werfopzichters, zowel van de openbare overheid als van de privé
que d’entreprises privées de prendre les mesures de sécurité adéquates; ondernemingen, de bevoegdheid te geven om gepaste veiligheidsmaat-
que ce personnel, en raison de leur tâche spécifique sur la voie publique regelen te nemen; dat dit personeel, door hun bijzondere taak op de
est soumis à de très gros risques ayant déjà eus pour conséquence openbare weg, onderhevig is aan zeer grote risico’s, die al tot menige
maints accidents graves; que ces risques sont injustifiés; que, par zware ongevallen aanleiding hebben gegeven; dat deze risico’s onver-
conséquent, ce personnel doit être sans délai mieux protégé par les antwoord zijn; dat dit personeel bijgevolg door de werfopzichters
```

### gazette-1999-05-21-works-signalling-annexes p-51fd0ba4617bd5628b303c0a (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
surveillants de chantier; que, dès lors, il s’indique que le présent arrêté onverwijld beter beschermd moeten worden; dat het bijgevolg verant-
entre en vigueur d’urgence; woord is dat onderhavig besluit dringend van kracht wordt;
Sur la proposition de Notre Ministre de l’Intérieur et Notre Secrétaire Op de voordracht van Onze Minister van Binnenlandse Zaken en
d’Etat à la Sécurité, Onze Staatssecretaris voor Veiligheid,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### road-code-1975 p-ea986bb1b8baed4349586721 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 40quater. [1 Gedrag tegenover de deelnemers aan een wielerwedstrijd.
Elke weggebruiker moet onmiddellijk uitwijken, de rijbaan zo ver als mogelijk vrijmaken en stoppen:
1° bij het naderen van het openingsvoertuig dat de wedstrijdkaravaan met een rode vlag aankondigt;
2° bij het naderen van het openingsvoertuig dat de publiciteitskaravaan met een rode vlag aankondigt;
3° bij het naderen van een renner of een groep renners die aan een wielerwedstrijd deelnemen;
4° bij het naderen van een voertuig of de voertuigen van de wedstrijdkaravaan of de publiciteitskaravaan.
De bestuurders moeten blijven staan tot dat het sluitingsvoertuig dat het einde van de wedstrijdkaravaan of de publiciteitskaravaan met een groene vlag aankondigt, gepasseerd is. Het normale verkeer is dan terug toegelaten. ]1
----------
(1)<Ingevoegd bij KB 2019-09-16/02, art. 3, 084; Inwerkingtreding : 01-01-2020>
```

### road-code-1975 p-3091697348cc6a913acca4c9 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 41. <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999> Gedrag tegenover militaire kolonnes, stoeten, [groepen voetgangers,] [processies, culturele, sportieve en toeristische evenementen] wielerwedstrijden, niet gemotoriseerde sportwedstrijden of -competities, groepen [fietsers], [groepen motorfietsers] groepen ruiters en werfopzichters op de openbare weg. <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003> <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
41.1. Het is de weggebruikers verboden te breken :
1° door een afdeling van een militaire kolonne bestaande uit een op mars zijnde troep of een voertuigenkonvooi waarvan de gang geregeld wordt door bevoegde personen of door daartoe gemachtigde militairen;
2° door een stoet, [een groep voetgangers,] [een samenkomst naar aanleiding van een cultureel, sportief of toeristisch evenement] of een processie; <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003> <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
3° [door een groep deelnemers aan een wielerwedstrijd of aan een niet gemotoriseerde sportwedstrijd of -competitie.] <KB 1990-07-20/40, art. 15,2°, 002; Inwerkingtreding : 01-01-1991>
4° [opgeheven] <KB 1990-07-20/40, art. 15,3°, 002; Inwerkingtreding : 01-01-1991>
41.2.[2 ...]2
41.3.1. De weggebruikers moeten de aanwijzingen opvolgen die gegeven worden :
1° ter vergemakkelijking van de beweging der legerkolonnes, door daartoe gemachtigde militairen;
2° om de veiligheid te verzekeren :
a) [van culturele, sportieve en toeristische evenementen] [van wielerwedstrijden en van niet gemotoriseerde sportwedstrijden of -competities, door daartoe gemachtigde signaalgevers.] <KB 1990-07-20/40, art. 15,4°, 002; Inwerkingtreding : 01-01-1991> <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003>
b) van de groepen [fietsers] [en groepen motorfietsers] door wegkapiteins; <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
c) van de [groepen voetgangers en] groepen ruiters, door groepsleiders. <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
[d) van het personeel van de werken op de openbare weg door de werfopzichters.] <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999>
[1 e) van uitzonderlijke voertuigen, door de begeleiders en de verkeerscoördinators.]1
41.3.2. Om het verkeer stil te leggen, moeten de militairen, signaalgevers, wegkapiteins [1 groepsleiders, werfopzichters, begeleiders en verkeerscoördinators]1 gebruik maken van een schijf waarop het verkeersbord C 3 afgebeeld is en waarvan de karakteristieken bepaald worden door de Minister van Verkeerswezen.
----------
(1)<KB 2010-06-02/13, art. 38, 048; Inwerkingtreding : 01-07-2010>
(2)<KB 2019-09-16/02, art. 4, 084; Inwerkingtreding : 01-01-2020>
```

### road-code-1975 p-df2333e24d397afd71b646c2 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 42.VOETGANGERS.
42.1. [4 De voetgangers gebruiken in volgorde van aanwezigheid de volgende toegankelijke en begaanbare delen van de openbare weg:
1° het trottoir of het deel van de openbare weg gesignaleerd door het verkeersbord D9, D10 of D11;
2° het deel van de openbare weg gesignaleerd door het verkeersbord D13;
3° de verhoogde berm;
4° de gelijkgrondse berm;
5° de parkeerstrook;
6° de zijdelingse strook;
7° het fietspad;
8° de rijbaan.
Wanneer de voetgangers de rijbaan volgen, houden ze zich zo dicht mogelijk bij de rand van de rijbaan.
Ze gaan links ten opzichte van de door hen gevolgde richting wanneer ze de rijbaan of de zijdelingse stroken volgen, of rechts wanneer veiligheidsredenen het rechtvaardigen.
Wanneer voetgangers het fietspad volgen, verlenen zij doorgang aan de andere weggebruikers die zich hierop bevinden]4
42.2.1. (De personen die [1 een rijwiel, een gemotoriseerd rijwiel]1, een voortbewegingstoestel of een tweewielige bromfiets aan de hand leiden of die voorwerpen vervoeren die veel plaats innemen, moeten de rijbaan volgen zo zij in aanzienlijke mate de andere voetgangers hinderen.) <KB 2007-02-13/33, art. 14, 038; Inwerkingtreding : 15-03-2007>
42.2.2. [5 ...]5
42.3. Stoeten, processies en voetgangers in groep vergezeld van een leider, mogen de rijbaan volgen; in dat geval moeten zij rechts gaan.
(Groepen voetgangers van minimum vijf personen, vergezeld van een leider, mogen evenwel ook de linkerkant van de rijbaan volgen. In dat geval moeten zij achter elkaar lopen.
Wanneer (de zichtbaarheidsvereisten), bedoeld in artikel 30 van toepassing zijn, moet de positie van de lichten, voorgeschreven in artikel 30.3.5°, omgekeerd worden.) <Erratum, zie B.S. 12-01-2004, p. 1400> <KB 2003-04-04/66, art. 26, 025; Inwerkingtreding : 01-01-2004>
42.4.1. De voetgangers moeten de rijbaan haaks op haar aslijn oversteken; zij mogen er, zonder dat het nodig is, noch slenteren, noch blijven staan.
Wanneer er op minder dan ongeveer [3 20 meter]3 afstand een oversteekplaats voor voetgangers is, moeten de voetgangers deze oversteekplaats volgen.
```

### public-road-code-royal-decree-2024 p-0bc5da49260e3fb9c2ad53b3 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 83.Uitrusting en afmetingen van gespannen.
§ 1. Reflectoren:
1° gespannen moeten achteraan twee rode reflectoren voeren.
Deze reflectoren moeten een driehoekige vorm hebben; zij moeten vast aangebracht zijn en goedgekeurd zijn. Een [1 van de]1 toppen van de driehoek moet naar boven gericht zijn, terwijl de tegenoverliggende zijde horizontaal ligt;
2° een of meer oranje reflectoren mogen op de zijkanten van het voertuig aangebracht worden;
3° de reflectoren moeten altijd goed zichtbaar zijn.
§ 2. Remmen:
gespannen moeten voorzien zijn van een voldoende doelmatige reminrichting.
Deze bepaling geldt niet voor tweewielige gespannen waarvan de massa in beladen toestand niet meer dan 1.000 kg bedraagt en waarvan de bespanning zodanig is dat het voertuig tezelfdertijd als het trekdier stilhoudt.
§ 3. Afmetingen:
de afmetingen van gespannen mogen niet groter zijn dan deze bepaald door het technisch reglement van de auto's.
----------
(1)<KB 2026-06-30/09, art. 56, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 11. - Opheffing, overgangsbepalingen en inwerkingtreding.
```

### public-road-code-royal-decree-2024 p-0ea0792f6046419d413c6e50 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 84. Opheffing.
Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### public-road-code-royal-decree-2024 p-bfbcceeb26912ed24f025c9f (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 85.Overgangsbepalingen.
§ 1. De verkeerstekens bedoeld in het koninklijk besluit van 1 december 1975 betreffende de politie over het wegverkeer en het gebruik van de openbare weg worden tot 1 januari 2045 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
§ 2. [1 In afwijking van § 1, de verkeersborden F17, F18 en de wegmarkeringen die overeenstemmen met de artikelen 72.5 en 72.6 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, behouden hun betekenis tot 1 juni 2030. De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busbanen tot 1 juni 2030, ook wanneer dit niet is vermeld op het bord dat de busbaan aanduidt.]1
§ 3. In afwijking van § 1, de verkeersborden F111 en F113 met een zonale geldigheid of met de vermelding "Fietsstraat" die overeenstemmen met het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, worden tot 1 januari 2035 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
----------
(1)<KB 2026-06-30/09, art. 57, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-72333dac1a20a6467933c6d7 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 86.Inwerkingtreding.
Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<KB 2026-06-30/09, art. 58, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-ddaf971596f2871fb3751c4a (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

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

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 60. Het is verboden:
1° de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-c3f1947af061f67c2e1e7d7f (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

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

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-e76976572aeebbd8240d5fb6 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
ART 1. (vanaf 2026-07-20)
In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-11487f03f7ac0f1d22812b56 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
ART 2. (vanaf 2026-07-20)
De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor de weggebonden mobiliteit en het weggebonden transport, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### brussels-public-road-code-2024 p-e2dc7a2077e5e43de5862971 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 24. Artikel 3 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt aangevuld met een punt 15°, luidend als volgt :
"de havenkapiteins en adjunct-havenkapiteins en de haveninspecteurs, als bedoeld in de wet van 5 mei 1936 tot vaststelling van het statuut der havenkapiteins, evenals de leidend ambtenaar, de adjunct-leidend ambtenaar of de ambtenaar van niveau A die daartoe is aangesteld door de raad van bestuur van de publiekrechtelijke Gewestelijke Vennootschap van de Haven van Brussel als bedoeld in de ordonnantie van de Brusselse Hoofdstedelijke Regering van 3 december 1992 betreffende de exploitatie en de ontwikkeling van het kanaal, de haven, de voorhaven, en de aanhorigheden ervan in het Brusselse Hoofdstedelijk Gewest, en dit in het exclusieve kader van de controles die worden verricht op de openbare weg van het havendomein, als afgebakend door de bijlagen 2 en 3 bedoeld in artikel 1, tweede lid, van het besluit van de Brusselse Hoofdstedelijke Executieve van 27 mei 1993 houdende bepaling van het bestek waaraan de Haven van Brussel is onderworpen."
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### walloon-public-road-code-decree-2025 p-0e1c200f6dd327a0da95f99c (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 28. Artikel 84 van het besluit van de Waalse Regering van 23 mei 2019 betreffende de overdrachten van bevoegdheden in de Waalse Overheidsdienst, laatstelijk gewijzigd bij het besluit van de Waalse Regering van 16 december 2020 tot wijziging van het besluit van de Waalse Regering van 23 mei 2019 betreffende de overdrachten van bevoegdheden in de Waalse Overheidsdienst, wordt aangevuld met de punten 6° en 7°, luidend als volgt:
"6° overeenkomstig artikel 13 van het besluit van de Waalse Regering van 17 juli 2025 betreffende de geregionaliseerde regels van de ode van de openbare weg, is de directeur-generaal gemachtigd om voor verkeersborden die in experimenten worden gebruikt, de voorwaarden te bepalen waaronder hij afwijkingen van de gewestelijke regels van de Code van de openbare weg toestaat;
7° overeenkomstig artikel 23 van het besluit van de Waalse Regering van 17 juli 2025 betreffende de geregionaliseerde regels van de Code van de openbare weg wordt de directeur-generaal gemachtigd om alle voorlopige maatregelen te nemen om het verkeer op een bepaald punt van de openbare weg te regelen wegens bijzondere omstandigheden . ".
HOOFDSTUK 11. - Slotbepalingen
```

### walloon-public-road-code-decree-2025 p-c614d0e36d71bf36aad2cc34 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 29. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, wordt opgeheven.
```

### walloon-public-road-code-decree-2025 p-12a6be73b4a69e73b9a7dfdc (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 30.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BWG 2026-06-25/02, art. 4, 002; Inwerkingtreding : 02-07-2026>
```

### walloon-public-road-code-decree-2025 p-ff59d7dfd403c46d0d01fe0f (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 31. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N.
Bevelen en aanwijzingen
a De bevelen van bevoegde personen niet opvolgen. Art. 4 174 €
b Het niet opvolgen van de aanwijzingen van werfsignaalgevers, beambten aangesteld voor het toezicht op de bruggen wegverkeerscoördinatoren en begeleiders van uitzonderlijke voertuigen. Art. 5 174 €
Te groot voertuig inclusief lading of alleen de lading
c Overmatige lengte in strijd met verkeersborden. Art. 32 bis van het Technisch reglement, art. 8 en art. 12 58 €
d Overmatige hoogte in strijd met verkeersborden. Art. 32 bis van het Technisch reglement, art. 8 en art. 12 58 €
e Overmatige breedte in strijd met verkeersborden. Art. 32 bis van het Technisch reglement, art. 8 en art. 12 58 €
Overtollige massa
f) Overmatige breedte in strijd met verkeersborden. Art. 32 bis van het Technisch reglement, art. 17 en art. 12 174 €
Signalisatie van de lading
g De lading wordt niet correct gesignaleerd. Art. 9 116 €
Vastzetten
h De lading wordt niet correct vastgezet. Art. 10 116 €
Bescherming van de weginfrastructuur
i Op bruggen moeten bestuurders van voertuigen en slepen met een maximale toegelaten massa van meer dan 7,5 ton een minimumafstand van 15 meter bewaren. Art. 14., lid 1. 116 €
j Op bruggen moeten bestuurders van voertuigen en slepen met een maximale toegelaten massa van meer dan 7,5 ton een minimumafstand van 50 meter bewaren. Art. 14., lid 2 116 €
k) Gebruikers moeten alle nodige maatregelen nemen om schade aan de weg te voorkomen. Om dit te doen, passen bestuurders hun snelheid aan, verlichten ze de lading van hun voertuig of nemen ze een andere weg. Art. 15 116 €
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1408.<W 1993-01-14/34, art. 6, 011; Inwerkingtreding : 1993-03-02>
§ 1. Behalve op zaken, niet vatbaar voor beslag verklaard door bijzondere wetten, mag ook geen beslag worden gelegd :
1° op het nodige bed en beddegoed van de beslagene en van zijn gezin, de kleren en het linnengoed volstrekt noodzakelijk voor hun persoonlijk gebruik alsmede de meubelen nodig om deze op te bergen, [1 een wasmachine, een strijkijzer en een strijkplank]1 voor het onderhoud van het linnen, de toestellen die noodzakelijk zijn voor de verwarming van de gezinswoning, de tafel en de stoelen die voor de familie een gemeenschappelijke maaltijd mogelijk maken, alsook het vaatwerk en het huishoudgerei dat volstrekt noodzakelijk is voor het gezin, een meubel om het vaatwerk en het huishoudgerei op te bergen, een toestel om warme maaltijden te bereiden, een toestel om voedingsmiddelen te bewaren, één verlichtingstoestel per bewoonde kamer, de voorwerpen die noodzakelijk zijn voor de mindervalide gezinsleden, de voorwerpen die bestemd zijn om te worden gebruikt door de kinderen ten laste die onder hetzelfde dak wonen, de gezelschapsdieren, de voorwerpen en produkten die noodzakelijk zijn voor de lichaamsverzorging en voor het onderhoud van de vertrekken, het gereedschap dat nodig is voor het onderhoud van de tuin, een en ander met uitsluiting van de luxemeubelen en luxeartikelen;
2° [1 op de boeken en overige voorwerpen nodig voor de voortzetting van studies of voor de beroepsopleiding van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen; in zoverre het om toestellen en benodigdheden voor toegang tot het internet gaat, geldt de onbeslagbaarheid niet voor de betaling van de prijs van die goederen;]1
3° [1 op de goederen die de beslagene, zijn echtgenoot of wettelijk samenwonende volstrekt nodig heeft voor zijn beroep, daarin begrepen de toestellen en de benodigdheden voor toegang tot het internet, tot een totale waarde van 2500 euro, geraamd op het tijdstip van het beslag en naar keuze van de beslagene, behalve voor de betaling van de prijs van die goederen;]1
4° op de voorwerpen die dienen voor de uitoefening van de eredienst;
5° op de levensmiddelen en brandstof die de beslagene en zijn gezin voor een maand nodig hebben;
6° [1 een computer met internetverbinding en een printer in zoverre er geen enkele computer en/of printer geviseerd wordt door de bepalingen onder 2° of 3°, behalve voor de betaling van de prijs van die goederen;]1
[1 7° op de mobiele telefoon van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen, tot een waarde van 500 euro per telefoon, geraamd op het tijdstip van het beslag, behalve voor de betaling van de prijs van die goederen, en, indien voormeld bedrag wordt overschreden, wordt er in ieder geval ten minste één mobiele telefoon van inbeslagname vrijgesteld.]1
§ 2. De in § 1 bedoelde voorwerpen blijven voor beslag vatbaar indien zij zich op een andere plaats bevinden dan daar waar de beslagene gewoonlijk woont of werkt.
§ 3. De moeilijkheden inzake de toepassing van dit artikel worden beslecht door de beslagrechter op grond van het proces-verbaal van beslaglegging, waarin de opmerkingen van de beslagene, op straffe van verval aan de gerechtsdeurwaarder mee te delen, hetzij op het tijdstip van het beslag, hetzij binnen [1 vijftien]1 dagen na de betekening van de eerste akte van beslag, worden aangetekend.
Bij de neerlegging ter griffie van een afschrift van het proces-verbaal van beslaglegging door de gerechtsdeurwaarder of door de meest gerede partij, binnen [1 vijfentwintig]1 dagen na de overhandiging van het afschrift van dat proces-verbaal of, indien daartoe grond bestaat, van de betekening van het beslag aan de schuldenaar, bepaalt de beslagrechter dag en uur van het onderzoek en de regeling van de moeilijkheden, de schuldeiser en de schuldenaar vooraf gehoord of opgeroepen. De griffier roept de partijen op en verwittigt de instrumenterende gerechtsdeurwaarder.
De procedure kan niet worden voortgezet indien de in het vorige lid bedoelde neerlegging van het afschrift van het proces-verbaal niet heeft plaatsgehad.
De vordering schorst de [1 verdere procedure over de betwiste goederen]1, doch de goederen blijven onder beslag totdat uitspraak is gedaan.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen; zijn beschikking is niet vatbaar voor verzet of hoger beroep; de rechtspleging kan onmiddellijk worden hervat.
----------
(1)<W 2023-04-07/45, art. 3, 132; Inwerkingtreding : 25-06-2023>
```

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand.
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van die bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een in Ministerraad overlegd koninklijk besluit] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 2°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004 wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Voor 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die voor 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
[1 § 1ter . De maaltijdcheques bedoeld in artikel 19bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis , § § 2 en 3, van hetzelfde koninklijk besluit.
Deze maaltijdcheques vallen niet onder de samenvoeging waarin artikel 1411 voorziet, noch behoren zij tot de uitzonderingen bepaald in artikel 1412.]1
§ 2. Elk jaar [2 en onverminderd de toepassing van paragraaf 3]2 past de Koning de in § 1 en § 1bis bepaalde bedragen aan, rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar.
Voor de bedragen vermeld in de eerste drie leden van § 1 en § 1bis is het aanvangsindexcijfer dat van de maand [2 november 2022]2. Voor het bedrag vermeld in het vierde lid van § 1 en § 1bis is het aanvangsindexcijfer [2 dat van de maand november 2022]2.
Elke verhoging of verlaging van het indexcijfer brengt een verhoging of verlaging van de bedragen met zich mee, overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag, vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond tot [3 op de hogere euro]3.
Het aldus aangepaste laatste bedrag mag evenwel nooit lager zijn dan het bedrag bepaald bij [2 artikel 14, § 1, eerste lid, van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, dat van kracht zal zijn op 1 januari van het jaar volgend op de aanpassing, afgerond tot [3 op de hogere euro]3]2.
[2 Voor 31]2 december van elk jaar, worden de nieuwe bedragen bekendgemaakt in het Belgisch Staatsblad. Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing.
[2 § 2bis. De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing.
De nieuwe bedragen worden bekendgemaakt binnen de maand die volgt op de verhoging of verlaging. Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad.]2
§ 3. De Koning kan bovendien de in § 1 en § 1bis bepaalde bedragen [2 bij een besluit vastgesteld na overleg in de Ministerraad]2 aanpassen, rekening houdend met de economische toestand.
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
[2 De nieuwe bedragen treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad. Ze treden uit werking op de door de Koning bepaalde datum of, bij gebreke daarvan, op 31 december van het jaar van hun inwerkingtreding en uiterlijk één jaar na hun inwerkingtreding.
Tijdens de laatste maand waarin zij van kracht zijn, verricht de Koning de in paragraaf 2 of in deze paragraaf bedoelde aanpassing. Indien de aanpassing geschiedt op basis van paragraaf 2, houdt hij rekening met het indexcijfer van de maand die aan de aanpassing voorafgaat. De nieuwe bedragen treden in werking op de eerste dag van de maand die volgt op hun aanpassing.]2
(NOTA 1 : Aanpassing der bedragen.
Voor de aanpassingen van de bedragen 27 000 F, 29 000 F en 35 000 F vóór 01-01-2001, zie gearchiveerde versie 035. Het bedrag 32.000 F werd niet vóór 01-01-2001 aangepast ; zie B.S. 20-10-2000, p. 35374.
De bedragen 27.000 F, 29.000 F, 32.000 F, 35.000 F en 2.000 F worden respetievelijk
vanaf 01-01-2001 : 33.400 F = 827,96 EUR, 35.800 F = 887,46 EUR, 39.500 F = 979,18 EUR, 43.200 F = 1070,90 EUR en 2.100 F = 52,06 EUR; KB 2000-12-06/32, art. 1-3; Inwerkingtreding : 01-01-2001; VARIA 2000-12-16/31, art. M.
Andere aanpassingen van bedragen vermeld in artikel 1409 :
<2001-12-07/31, art. 1 tot 3; Inwerkingtreding : 01-01-2002>
<2002-12-10/33, art. 1 tot 3; Inwerkingtreding : 01-01-2003>
<2003-12-04/30, art. 1 tot 3; Inwerkingtreding : 01-01-2004>
<2004-12-09/30, art. 1 tot 3; Inwerkingtreding : 01-01-2005>
<2005-12-07/32, art. 1 tot 3; Inwerkingtreding : 01-01-2006>
<2006-12-05/31, art. 1 tot 3; Inwerkingtreding : 01-01-2007>
<KB 2007-12-11/30, art. 1 tot 3; Inwerkingtreding : 01-01-2008>
<KB 2008-12-08/30, art. 1 tot 3, Inwerkingtreding : 01-01-2009>
<KB 2009-12-03/14, art. 1 tot 3, 067; Inwerkingtreding : 01-01-2010>
<KB 2010-12-08/02, art. 1 et 2; Inwerkingtreding : 01-01-2011>
<KB 2011-12-12/07, art. 1, 2 en 3, 073; Inwerkingtreding : 01-01-2012>
<KB 2012-12-13/01, art. 1, 2 en 3, 075; Inwerkingtreding : 01-01-2013>
<KB 2013-12-15/28, art. 1 en 2, 078; Inwerkingtreding : 01-01-2014> )
```

### judicial-code-part-5-seizure-1967 p-5bdce872b04d149bcd8d86ba (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1409bis. <ingevoegd bij W 1993-01-14/34, art. 8, Inwerkingtreding : 1993-03-02> De schuldenaar die niet beschikt over inkomsten als bedoeld in artikel 1409, kan voor hem en zijn gezin de noodzakelijke inkomsten behouden welke berekend worden overeenkomstig de artikelen 1409 (, § 1,) en 1411. <W 2000-03-24/50, art. 3, 034; Inwerkingtreding : 14-05-2000>
Iedere aanspraak van de schuldenaar, steunend op het eerste lid, wordt aan de beslagrechter voorgelegd overeenkomstig artikel 1408, § 3. Deze kan de duur beperken tijdens welke deze inkomsten van de schuldenaar niet voor beslag vatbaar zijn.
```

### judicial-code-part-5-seizure-1967 p-fc12d8b5553c0fedae2f55b9 (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1409ter.<W 2006-07-20/39, art. 16, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> § 1. De beslagen schuldenaar die aanspraak kan maken op een verhoging van zijn inkomsten die niet vatbaar zijn voor beslag met toepassing van artikel 1409, § 1, vierde lid, of 1409, § 1bis, vierde lid, doet hiervan aangifte, afgegeven tegen ontvangstbewijs respectievelijk aan de derde-beslagene en, in afschrift, aan de beslaglegger of verzonden aan dezen bij aangetekende brief, door middel van een formulier waarvan het model bepaald is door de minister van Justitie.
Per procedure is evenwel één enkele verklaring van kind ten laste vereist, ongeacht het aantal erbij betrokken schuldeisers in elk stadium ervan.
§ 2. De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen vóór de gewone datum van de betaling, de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier en één van de bewijsmiddelen bedoeld in artikel 1409quater en de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte.
§ 3. Iedere betwisting wordt door de beslaglegger of de beslagen schuldenaar aan de beslagrechter voorgelegd door een eenvoudige schriftelijke verklaring neergelegd ter griffie of aan de griffie verzonden. De beslaglegger en de beslagen schuldenaar worden bij gerechtsbrief opgeroepen voor de voor de rechter vastgestelde zitting.
De derde-beslagene wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken.
Onverminderd een overeenkomst tussen de beslagen schuldenaar en de beslaglegger loopt het gevolg van de onbeschikbaarheid verder tot de kennisgeving van de beschikking over de betwisting.
De rechter doet uitspraak bij voorrang boven alle andere zaken. De beschikking is niet vatbaar voor verzet of hoger beroep. Zij wordt onmiddellijk bij gerechtsbrief ter kennis gebracht van de beslaglegger, van de beslagen schuldenaar en van de derde-beslagene.
Indien de vermeerdering niet werd toegepast door de derde-beslagene, zal de beschikking die de hoedanigheid van kind ten laste erkent rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door deze voor zover hij beschikt over een termijn van tien werkdagen vóor de gewone datum van de betaling.
Indien de vermeerdering werd toegepast door de derde-beslagene en in overeenstemming met het tweede lid in zijn handen onbeschikbaar werd gemaakt, wordt het bedrag van de onbeschikbaar geworden vermeerdering al naargelang het geval gestort aan de beslagen schuldenaar of aan de beslaglegger.
In geval van een invorderingsprocedure waarbij vanaf de aanvang of in de loop van de procedure meerdere schuldeisers betrokken zijn, wordt de beschikking geacht ten aanzien van alle schuldeisers op tegenspraak te zijn gewezen.
§ 4. In geval van veranderende omstandigheden wordt de vermeerdering voor kind ten laste aangepast overeenkomstig de paragrafen 2 en 3.
Indien de beslagen schuldenaar onrechtmatig en ten onrechte de vermeerdering geniet, worden de bedragen die daarmee overeenstemmen, op grond van een beschikking gewezen overeenkomstig paragraaf 3, zonder enige beperking gereïntegreerd in het voor beslag vatbare bedrag, onverminderd de toepassing van enige andere invorderingsmaatregel.
```

### judicial-code-part-5-seizure-1967 p-75a003f886069aa348ad198f (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1409quater.<Ingevoegd bij KB 2004-12-27/41, art. 2; Inwerkingtreding : 30-01-2007> Onverminderd andere mogelijks in te roepen bewijsmiddelen wordt de hoedanigheid van kind ten laste aangetoond ten genoege van recht op een of meer van de volgende wijzen :
een verklaring afgeleverd door een verzekeringsinstelling in het kader van de ziektekostenverzekering, waarin bepaald wordt dat het kind ten laste is van de titularis van de beslagen of overgedragen inkomsten, in de zin van de wetgeving inzake de ziektekostenverzekering;
het attest van gezinssamenstelling die de verblijfplaats van het kind vaststelt op de woonplaats van de genieter van de beslagen of overgedragen inkomsten;
de gerechtelijke beslissing of de overeenkomst die de gedeelde materiële bewaring vastelt, alsook een verklaring op erewoord dat de gerechtelijke beslissing of de overeenkomst wordt nagekomen;
de rekeninguittreksels die een geregelde storting aantonen van een bijdrage in het onderhoud voor een bedrag hoger dan de gevraagde verhoging van het niet voor beslag vatbare bedrag.
```

### judicial-code-part-5-seizure-1967 p-e2edd4ec1cadc34ff80fff5b (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
----------
(1)<W 2013-06-28/04, art. 36, 077; Inwerkingtreding : 01-08-2013>
(2)<W 2014-05-05/01, art. 18, 082; Inwerkingtreding : 01-01-2015>
(3)<W 2014-04-25/77, art. 78, 084; Inwerkingtreding : 16-06-2014>
(4)<W 2016-03-18/03, art. 90, 094; Inwerkingtreding : 01-04-2016>
(5)<KB 2018-05-15/05, art. 3,2°, 105; Inwerkingtreding : 01-01-2018>
(6)<KB 2018-09-06/13, art. 2, 109; Inwerkingtreding : 01-01-2017>
(7)<ORD 2018-12-21/35, art. 31, 112; Inwerkingtreding : 01-01-2019>
(8)<KB 22 2020-06-04/12, art. 28, 122; Inwerkingtreding : 11-03-2020>
(9)<W 2019-05-07/07, art. 9, 118; Inwerkingtreding : 01-04-2019>
(10)<W 2018-12-21/09, art. 135, 113; Inwerkingtreding : 01-01-2017>
(11)<W 2019-03-01/39, art. 11, 115; Inwerkingtreding : 21-04-2019>
(12)<W 2022-12-26/01, art. 208, 129; Inwerkingtreding : 01-01-2023>
(13)<W 2022-12-26/05, art. 13, 131; Inwerkingtreding : 09-01-2023>
(14)<ORD 2024-04-04/24, art. 200, 141; Inwerkingtreding : 01-01-2025>
(15)<ORD 2024-05-16/69, art. 192, 144; Inwerkingtreding : 01-01-2026>
```

### judicial-code-part-5-seizure-1967 p-5c2fb5b5be282664ca75eeae (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1411. Komen iemand tegelijk de bedragen toe bedoeld ((in de artikel 1409 en 1409bis)) en pensioenen, gelden, uitkeringen, vergoedingen, (renten of rentebijslagen) als bedoeld in artikel 1410, § 1, dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte (zoals bedoeld in artikel 1409, § 1). <W 12-05-1971, art. 10> <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02> <W 2000-03-24/50, art. 5, 034; Inwerkingtreding : 14-05-2000>
Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid, en krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid.
```

### judicial-code-part-5-seizure-1967 p-a91bc3fc6b273bd6d843e301 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1411bis.<Ingevoegd bij W 2005-12-27/31, art. 4; Inwerkingtreding : 01-01-2007> § 1. De beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien, zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening, geopend bij een kredietinstelling als bedoeld in artikel 1 van de wet van 22 maart 1993 op het statuut van en het toezicht op de kredietinstellingen.
§ 2. De schuldenaar mag met alle wettelijke middelen bewijzen dat overeenkomstig de artikelen 1409, 1409bis en 1410 niet voor beslag of overdracht vatbare bedragen gecrediteerd werden op een zichtrekening die het voorwerp uitmaakt van beslag of overdracht.
Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht overeenkomstig artikel 1409, § 1. Dit vermoeden geldt alleen bij de verhoudingen tussen de schuldenaar en zijn schuldeisers.
§ 3. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening. Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening.
Deze laatste verplichting geldt niet voor inschrijvingen op de creditzijde van de zichtrekening ten gevolge van een storting in contanten, behalve in de door de Koning bepaalde gevallen en volgens de door Hem vastgelegde nadere regels.
§ 4. De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410, §§ 1, 2° tot 8°, en 2, deelt de in § 3 bedoelde code mee aan zijn financiële instelling, die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt.
§ 5. De opdrachtgever van een betaling bedoeld in § 4, die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financiële instelling waarvan sprake in § 4, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410, § 1, 1°.
De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
[1 ...]1
§ 6. De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, en die daartoe voor de beslagrechter wordt opgeroepen, kan geheel of ten dele schuldenaar worden verklaard van de oorzaken en de kosten van het beslag of de overdracht, onverminderd schadevergoeding ten aanzien van de partij, indien daartoe grond bestaat.
----------
(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>
```

### judicial-code-part-5-seizure-1967 p-ea95c8ff476fccebdfd841c2 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1409quinquies.(Opgeheven) <W 2006-07-20/39, art. 17, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
```

### judicial-code-part-5-seizure-1967 p-6f2e0a27b7c1424efe1e5e1f (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1410.§ 1. Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op: <W 2000-03-24/50, art. 4, 034; Inwerkingtreding : 14-05-2000>
1° (de al dan niet provisionele uitkeringen tot onderhoud, door de rechter toegewezen, alsmede de uitkeringen die na echtscheiding aan de niet schuldige echtgenoot worden toegekend; <W 09-07-1975, art. 3>
2° de (pensioenen, aanpassingsuitkeringen, [2 overgangsuitkeringen,]2 renten, rentebijslagen) of als pensioen geldende voordelen betaald krachtens een wet, een statuut of een overeenkomst; <W 12-05-1971, art. 9,1°>
(2°bis. het vakantiegeld en de aanvullende toeslag bij het vakantiegeld betaald krachtens de wetgeving betreffende het rust- en overlevingspensioen voor werknemers;) <W 2004-07-09/30, art. 300, 046; Inwerkingtreding : 25-07-2004>
3° de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;
4° de uitkeringen wegens arbeidsongeschiktheid en de invaliditeitsuitkeringen betaald krachtens de wetgeving op de ziekte- en invaliditeitsverzekering of de wet van 16 juni 1960 die onder meer de maatschappelijke prestaties waarborgt ten gunste van de gewezen werknemers van Belgisch-Congo en Ruanda-Urundi en de wetgeving betreffende de overzeese sociale zekerheid;
5° de (uitkeringen, renten en toelagen) betaald krachtens de wetgeving op de vergoeding van schade uit arbeidsongevallen of beroepsziekten, of de genoemde wet van 16 juni 1960 of verzekeringsovereenkomsten aangegaan bij toepassing van de wetgeving op de overzeese sociale zekerheid, met uitzondering van het gedeelte van de uitkering bedoeld in § 2, 4°, van dit artikel; <W 12-05-1971, art.9,2°>
6° (...) <W 2005-12-27/31, art. 3, 054; Inwerkingtreding : 09-01-2006>
7° de militievergoedingen bedoeld bij de wet van 9 juli 1951;
(8° de uitkering toegekend bij onderbreking van de beroepsloopbaan.) <W 1993-01-14/34, art. 9, 1°, 011; Inwerkingtreding : 1993-03-02>
§ 2. (De volgende schuldvorderingen zijn niet vatbaar voor overdracht of beslag ten laste van de rechthebbende :) <W 1999-03-18/36, art. 3, 030; Inwerkingtreding : 08-06-1999>
1° (de gezinsbijslagen, met inbegrip van deze betaald krachtens de wetgeving betreffende de soldijtrekkende militairen;) <W 12-05-1971, art.9,3°>
2° de wezenpensioenen of -renten betaald krachtens een wet, een statuut of een overeenkomst;
3° (de tegemoetkomingen aan minder-validen;) <W 27-06-1969, art. 31, §1>
4° het gedeelte van de vergoedingen uitgekeerd krachtens de wetgeving op de vergoeding van schade uit arbeidsongevallen die 100 pct. overschrijdt en toegekend wordt aan zwaar verminkten wier toestand de hulp van een andere persoon volstrekt en (normaal vergt, evenals de bedragen toegekend voor de behoefte aan andermans hulp krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994); <W 1999-12-24/36, art. 95, 033; Inwerkingtreding : 10-01-2000>
5° (de bedragen uit te keren :
1. aan de rechthebbende van geneeskundige verstrekkingen als tegemoetkoming ten laste van de verzekering voor geneeskundige verzorging en uitkeringen of krachtens de wet van 16 juni 1960 of de wetgeving betreffende de overzeese sociale zekerheid;
2. als kosten voor geneeskundige, heelkundige, farmaceutische en verplegingszorgen of als kosten voor prothesen en orthopedische toestellen aan een door een arbeidsongeval of een beroepsziekte getroffen persoon krachtens de wetgeving betreffende de arbeidsongevallen of de beroepsziekten.) <W 1999-03-18/36, art. 3, 030; Inwerkingtreding : 08-06-1999>
(6° de bedragen uitgekeerd als gewaarborgd inkomen voor bejaarden of als inkomensgarantie voor ouderen.) <W 2001-03-22/31, art. 3, 038; Inwerkingtreding : 01-06-2001>
7° (de bedragen uitgekeerd als bestaansminimum;) <W 07-08-1974, art. 21, §2>
```

### judicial-code-part-5-seizure-1967 p-af160afe01ed83fa1bec00df (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639; excerpt; retrieve the complete passage with source.passages)

```text
(8° de bedragen uitgekeerd als maatschappelijke dienstverlening door de openbare centra voor maatschappelijk welzijn.) <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02>
9° [11 de financiële uitkering voorzien in hoofdstuk 3 van titel 9 van de programmawet van 26 december 2022]11;
(10° de al dan niet provisionele vergoedingen voor prothesen, medische hulpmiddelen en implantaten.) <W 2003-04-22/42, art. 2, 042; Inwerkingtreding : 29-05-2003>
(11° de bedragen bepaald in artikel 120 van de programmawet (I) van 27 december 2006 uitgekeerd als tussenkomst van het Schadeloosstellingsfonds voor asbestslachtoffers;) <W 2006-12-27/30, art. 130, 060; Inwerkingtreding : 01-04-2007>
[8 12° de kostenvergoedingen bedoeld in artikel 10 van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers;]8
[10 13° de bedragen bepaald in de artikelen 15 en 16 van het koninklijk besluit nr. 22 van 4 juni 2020 tot oprichting van een Schadeloosstellingfonds voor de vrijwilligers COVID-19-slachtoffers uitgekeerd als tussenkomst van het Schadeloosstellingfonds voor de vrijwilligers COVID-19-slachtoffers;]10
[12 14° de terugbetalingen van medische zorg en de herstelpensioenen bedoeld in de wet van 18 juli 2017 betreffende de oprichting van het statuut van nationale solidariteit, de toekenning van een herstelpensioen en de terugbetaling van medische zorg ingevolge daden van terrorisme.]12
[8 De begunstigde van de in de bepaling onder 12° bedoelde kostenvergoedingen kan afstand doen van de onvatbaarheid voor beslag en van de onoverdraagbaarheid van de kostenvergoedingen.]8
§ 3. In afwijking van § 1, kan twee derde van het pensioen en van de sociale uitkeringen der personen in een ziekenhuis opgenomen op kosten van de commissies van openbare onderstand en van het speciaal onderstandsfonds, aan die instellingen worden overgedragen.
(De Koning kan de in het eerste lid bepaalde verhouding wijzigen.) <W 12-05-1971, art. 9, 5°>
§ 4. (In afwijking van de bepalingen van de §§ 1 en 2, kunnen de prestaties die ten onrechte uitgekeerd zijn uit de middelen van [9 de Rijksdienst voor Sociale Zekerheid, het Federaal agentschap voor beroepsrisico's, of van openbare of particuliere instellingen belast met de toepassing van de wetgeving betreffende het sociaal statuut van de zelfstandigen, hetzij uit de middelen die ingeschreven zijn in de begroting van de Federale Overheidsdienst Sociale Zekerheid of uit die ingeschreven in de begroting van de pensioenen met het oog op de toekenning van het gewaarborgd inkomen voor bejaarden, hetzij uit middelen dienstig voor de toekenning van het bestaansminimum of een gelijkaardige uitkering ingeschreven in de begroting van de Programmatorische federale Overheidsdienst Maatschappelijke Integratie, Armoedebestrijding en Sociale Economie ]9 of uit die ingeschreven in de begroting van de pensioenen met het oog op de toekenning van het gewaarborgd inkomen voor bejaarden, hetzij uit middelen dienstig voor de toekenning van het bestaansminimum of een gelijkaardige uitkering ingeschreven in de begroting van het ministerie van Sociale Zaken en uit die ingeschreven in de begrotingen van de openbare centra voor maatschappelijk welzijn, [3 hetzij uit de financiële middelen die aan de gemeenschappen en de gemeenschappelijke gemeenschapscommissie ter beschikking staan voor de betaling van de gezinsbijslag vanaf 1 januari 2015]3 ambtshalve teruggevorderd worden ten belope van 10 % van iedere latere prestatie die aan de debiteur van het onverschuldigde bedrag of aan zijn rechthebbenden wordt uitgekeerd. [1 Hetzelfde geldt voor de intresten op die prestaties ingeval de onterechte betaling frauduleus werd uitgekeerd.]1
Voor het bepalen van deze 10 % wordt het bedrag van die prestatie desgevallend verhoogd met de overeenkomstige prestatie die krachtens één of meerdere buitenlandse regelingen wordt genoten.
Wanneer de in het eerste, derde en vierde lid, bedoelde terugvordering, niet meer kan worden uitgevoerd door de instelling of door de uitbetalingsdienst bij gebrek aan nog te betalen prestaties, kan die terugvordering op haar verzoek ambtshalve worden uitgevoerd door een instelling of dienst die één der prestaties bedoeld in § 1, 2°, 3°, 4°, 5° en 8° verschuldigd is, ten belope van 10 % van dat bedrag.
Werd de betaling ten onrechte bedrieglijk verkregen, dan kan de ambtshalve terugvordering [1 van de onverschuldigd betaalde prestaties en intresten op die bedragen]1 slaan op het geheel van de latere prestaties van éénzelfde aard of die door dezelfde instelling of dienst worden uitgekeerd.
Werden de gezinsbijslagen ten onrechte verkregen ingevolge een nalatigheid of een verzuim van de rechthebbende of van de bijslagtrekkende, dan kan de terugvordering slaan op het geheel van de gezinsbijslag die later verschuldigd is aan dezelfde bijslagtrekkende.
Indien de debiteur of zijn rechthebbenden het bewijs leveren dat het inkomen, zoals berekend volgens de principes vastgelegd in de wet van 7 augustus 1974 tot instelling van het recht op een bestaansminimum, lager ligt of komt te liggen ingevolge de ambtshalve terugvordering dan het bedrag van het bestaansminimum naargelang de onderscheiden categorieën vastgelegd in dezelfde wet, wordt de terugvordering naargelang het geval geschorst of beperkt.
Ter verificatie van de voorgelegde stukken beschikken de instellingen over de bevoegdheid om een onderzoek naar de bestaansmiddelen te voeren.
Alle federale overheidsdiensten, alle instellingen die belast zijn met de toepassing van een wetgeving betreffende de sociale zekerheid, de arbeidsongevallen en de beroepsziekten, de openbare centra voor maatschappelijk welzijn, alsook de gerechtigden, hun lasthebbers, hun erfgenamen of rechtverkrijgenden zijn verplicht aan de instellingen en uitbetalingsdiensten, op eenvoudig verzoek, alle dienstige stukken voor te leggen.
De instelling of dienst die een voordeel uitbetaalt, voorzien in §§ 1 en 2, en met terugwerkende kracht verkregen, kan van de vervallen en nog niet uitb
[... 719 more characters]
```

### judicial-code-part-5-seizure-1967 p-cc78ab7e40943ef9b729fcf5 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1411quater. <Ingevoegd bij W 2005-12-27/31, art. 6; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag op een zichtrekening, deelt de kredietinstelling in de in artikel 1452 bedoelde verklaring een lijst mee van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die aan de datum van het beslag voorafgaat.
In geval van overdracht van een bedrag dat op een zichtrekening gecrediteerd is, deelt de kredietinstelling bij ter post aangetekende brief aan de gerechtsdeurwaarder, de overnemer of de schuldeiser, binnen vijftien dagen vanaf de ontvangst van de kennisgeving de overdracht, het saldo op de zichtrekening mee evenals een lijst van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die de datum van de overdracht voorafgaat alsook de datum waarop die bedragen voorzien van een code gecrediteerd werden.
§ 2.
1. Indien het beslag of de overdracht werd betekend door een gerechtsdeurwaarder maakt deze de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt de gerechtsdeurwaarder deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
2. Indien het beslag of de overdracht niet werd betekend door een gerechtsdeurwaarder, maakt de overnemer of de schuldeiser de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
3. Op straffe van nietigheid van het beslag of van de overdracht wordt bij de ter post aangetekende brief met bericht van ontvangst aan de schuldenaar, een antwoordformulier gevoegd waarvan de Koning het model bepaalt.
4. Op straffe van verval deelt de schuldenaar, binnen acht dagen vanaf de aanbieding aan zijn woonplaats van de ter post aangetekende brief met bericht van ontvangst, zijn opmerkingen op het antwoordformulier mee aan de afzender bij ter post aangetekende brief met bericht van ontvangst.
5. Op straffe van verval legt de gerechtsdeurwaarder, de schuldeiser of de overnemer, binnen vijf dagen vanaf de aanbieding aan het op het antwoordformulier vermelde adres van de ter post aangetekende brief met bericht van ontvangst die de opmerkingen van de schuldenaar bevat, ter griffie van de beslagrechter een afschrift van de berekening en van het gestandaardiseerd antwoordformulier met de opmerkingen van de schuldenaar neer.
De beslagrechter bepaalt dag en uur van het onderzoek en de regeling van de moeilijkheden, na de schuldeiser of de overnemer en de schuldenaar te hebben gehoord of opgeroepen.
De griffier roept de partijen op en verwittigt, in voorkomend geval, de instrumenterende gerechtsdeurwaarder.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen.
Zijn beschikking is niet vatbaar voor verzet of hoger beroep.
```

### judicial-code-part-5-seizure-1967 p-c2d1848bb1cfd535734573e9 (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1412. <W 1987-03-31/52, art. 87, 004; Inwerkingtreding : 06-06-1987> (De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410, § 1, § 2, 1° tot 7°, §3 en § 4 voorzien, zijn niet van toepassing:) <W 1993-01-14/34, art. 11, 1°, 011; Inwerkingtreding : 1993-03-02>
1° wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203, 203bis, 205, 206, 207, 213, 223, 301, 303, (...) 336 of 364 van het Burgerlijk Wetboek, in artikel 1280, eerste lid, van dit Wetboek of in een overeenkomst, gesloten krachtens artikel 1288 (...) van dit Wetboek; <W 2007-04-27/00, art. 39, 1°, 062; Inwerkingtreding : 01-09-2007>
2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221, (301, § 11) van het Burgerlijk Wetboek of van artikel 1280, vijfde lid, van dit Wetboek; <W 2007-04-27/00, art. 39, 2°, 062; Inwerkingtreding : 01-09-2007>
(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.) <W 2006-07-18/38, art. 5, 057; Inwerkingtreding : 14-09-2006>
Wanneer de bedragen die aan de (onderhoudsplichtige)verschuldigd zijn hem geheel of gedeeltelijk niet mogen worden uitgekeerd om een van de redenen in het eerste lid bedoeld, zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald, krachtens de wetsbepalingen die in het eerste lid worden genoemd. <W 1993-01-14/34, art. 11, 2°, 011; Inwerkingtreding : 1993-03-02>
```

### judicial-code-part-5-seizure-1967 p-4edc04c3564b786595d07ebd (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1412bis. <ingevoegd bij W 1994-06-30/32, art. 1, Inwerkingtreding : 21-01-1995> § 1. De goederen die toebehoren aan de Staat, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de instellingen van openbaar nut en, in het algemeen, aan alle publiekrechtelijke rechtspersonen, zijn niet vatbaar voor beslag.
§ 2. Onverminderd het bepaalde in artikel 8, tweede lid, van de wet van 21 maart 1991 betreffende de hervorming van sommige ecomomische overheidsbedrijven, zijn echter wel vatbaar voor beslag :
1° de goederen ten aanzien waarvan de in § 1 bedoelde publiekrechtelijke rechtspersonen verklaard hebben dat ze in beslag genomen kunnen worden. Deze verklaring moet uitgaan van de bevoegde organen. Ze moet worden neergelegd op de plaatsen die door artikel 42 zijn bepaald voor de betekening van de gerechtelijke akten.
De Koning bepaalt de wijze waarop deze neerlegging geschiedt;
2° bij gebreke van een dergelijke verklaring of wanneer de tegeldemaking van de erin opgenomen goederen niet volstaat tot voldoening van de schuldeiser, de goederen die voor deze rechtspersonen kennelijk niet nuttig zijn voor de uitoefening van hun taak of voor de continuïteit van de openbare dienst.
§ 3. De in § 1 bedoelde publiekrechtlijke rechtspersonen wier goederen overeenkomstig § 2, 2°, in beslag genomen worden, kunnen verzet doen. Ze kunnen aan de beslagleggende schuldeiser andere goederen ter beslagneming aanbieden. Het aanbod is bindend voor de beslagleggende schuldeiser indien het goed op het Belgisch grondgebied gelegen is en de tegeldemaking volstaat tot voldoening van de schuldeiser.
Indien de beslagleggende schuldeiser aanvoert dat niet is voldaan aan de in het vorige lid bedoelde voorwaarden inzake de vervanging van het in beslag genomen goed, wendt de meest gerede partij zich tot de rechter onder de in artikel 1395 gestelde voorwaarden.
§ 4. Verzet kan alleen worden gedaan bij exploot te betekenen aan de beslaglegger, samen met een dagvaarding om te verschijnen voor de beslagrechter. De eis schorst de tenuitvoerlegging en moet, op straffe van verval, worden ingesteld binnen een maand te rekenen van het beslagexploot betekend aan de schuldenaar.
Het vonnis kan niet bij voorraad ten uitvoer worden gelegd. Het is niet vatbaar voor verzet.
De termijn om hoger beroep in te stellen is een maand te rekenen van de betekening van het vonnis. De rechter in hoger beroep doet uitspraak met voorrang boven alle andere zaken. Tegen een bij verstek gewezen arrest kan geen verzet worden gedaan.
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-0dff0abc44776f6f7b75c740 (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Federale Overheidsdienst Justitie
9 DECEMBER 2026. - Koninklijk besluit tot uitvoering van artikel 1409, § 2, van het Gerechtelijk Wetboek
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op artikel 1409, § 2, van het Gerechtelijk Wetboek, ingevoegd bij de wet van 14 januari 1993 en gewijzigd bij de wet van 19 december 2023 en van 8 februari 2026;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen bij de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat artikel 1409, § 2, van het Gerechtelijk Wetboek, ingevoegd bij de wet van 14 januari 1993 en gewijzigd bij de wet van 19 december 2023 en van 8 februari 2026, een formule voorschrijft voor de jaarlijkse aanpassing van de bedragen die niet voor beslag vatbaar zijn aan de afgevlakte gezondheidsindex;
Overwegende dat de formule de afgevlakte gezondheidsindex vermeldt van de maand november van het jaar waarin de aanpassing wordt verricht;
Overwegende dat de formule als aanvangsindex de afgevlakte gezondheidsindex van de maand november 2022 (basisjaar 2013=100) hanteert;
Overwegende de conversiecoëfficiënten gepubliceerd op 27 november 2026 door de Federale overheidsdienst Economie;
Overwegende dat artikel 1409, § 2, van het Gerechtelijk Wetboek voorschrijft dat de aangepaste bedragen die niet in beslag mogen worden genomen voor 31 december van elk jaar in het Belgisch Staatsblad worden bekendgemaakt;
Overwegende derhalve dat dit besluit zo spoedig mogelijk moet worden genomen en bekendgemaakt;
Overwegende de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, inzonderheid op artikel 14, § 1;
Overwegende dat overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek de nieuwe bedragen van kracht worden vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2027;
Op de voordracht van de Minister van Justitie,
Hebben Wij besloten en besluiten Wij :
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-71d6d8441780414e81ba8cf5 (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Artikel 1. De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2026:
1. 81 x 138,62/123;47 = 90,938852 EUR
2. 1.316 x 138,62/123,47 = 1.477,475662 EUR
3. 1.414 x 138,62/123,47 = 1.587,500445 EUR
4. 1.560 x 138,62/123,47 = 1.751,414919 EUR
5. 1.706 x 136,62/123,47 = 1.915,329392 EUR
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-9bb49e9a79604ba3229b7452 (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff)

```text
Art. 2. De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:
91 EUR, 1.478 EUR, 1.588 EUR, 1.752 EUR, 1.916 EUR.
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-475aca67bda4801a7cec0ac1 (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff)

```text
Art. 3. De minister bevoegd voor Justitie is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 9 december 2026.
FILIP
Van Koningswege :
De Minister van Justitie,
A.VERLINDEN
Bericht over de indexering van de bedragen vermeld in artikel 1, vierde lid, van het koninklijk besluit van 27 december 2004 ter uitvoering van artikel 1409, § 1, vierde lid, en 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek inzake de beperking van de inbeslagneming wanneer er kinderen ten laste zijn
Overeenkomstig artikel 1, vijfde tot achtste lid, van het koninklijk besluit van 27 december 2004 ter uitvoering van artikel 1409, § 1, vierde lid, en 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek inzake de beperking van de inbeslagneming wanneer er kinderen ten laste zijn, vervangen bij het koninklijk besluit van 23 november 2006, worden de bedragen vermeld in artikel 1, vierde lid, van voormeld koninklijk besluit aangepast met de volgende formule, rekening houdend met de prijsindex die daartoe berekend en benoemd wordt van de maand oktober 2026;
Overwegende dat de formule als aanvangsindex de afgevlakte gezondheidsindex van de maand oktober 2006 (basisjaar 2004=100) hanteert;
Overwegende de conversiecoëfficiënten gepubliceerd door de Federale overheidsdienst Economie;
a) 2,610 x 166,55/104,32 = 4.166,943060 EUR
b) 3.770 x 166,55/104,32 = 6.018,917753 EUR
c) 4.780 x 166,55/104,32 = 7.631,412960 EUR
Deze bedragen worden afgerond op de hogere euro als volgt: 4.167 EUR, 6.019 EUR en 7.632 EUR.
Dit bericht heeft uitwerking met ingang van 1 december 2026. De nieuwe bedragen worden van kracht vanaf 1 januari 2027.
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-745798df6049aa96cd7e1ff1 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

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
Belgisch Staatsblad
Inhoudstafel van 17 december 2026
Numac : 2026009383
2026009383
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-cf77055152ef42e822494be7 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/12/09/2026009383/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 17 december 2026
JUSTEL - Geconsolideerde wetgeving
```

### judicial-code-part-5-seizure-1967 p-4a1cfe32fbc709e52ef3c59d (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1675/6.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [2 De rechter onderzoekt de vordering. Hij kan te dien einde de verzoeker in raadkamer oproepen.
Binnen de acht dagen na de neerlegging van het verzoekschrift, na de zitting in raadkamer, of na neerlegging van het vervolledigde verzoekschrift overeenkomstig artikel 1675/4, § 3, doet de rechter uitspraak over de toelaatbaarheid van de vordering.]2
§ 2 Als de rechter het verzoek toelaatbaar acht, stelt hij in zijn beschikking, met diens akkoord, een schuldbemiddelaar aan en, in voorkomend geval, een gerechtsdeurwaarder en/of een notaris.
§ 3. In zijn beschikking doet de rechter ambtshalve uitspraak over de eventuele toekenning van volledige of gedeeltelijke rechtsbijstand.
§ 4. [1 [2 De griffie voert de beschikking van toelaatbaarheid in het register bedoeld in artikel 1675/20 in, en deelt deze beschikking mee aan de griffies [3 van de rechtbanken en van de hoven]3 waarbij de in artikel 1675/5 bedoelde procedures aanhangig zijn gemaakt.]2]1
----------
(1)<W 2010-04-06/20, art. 3, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2019-05-05/19, art. 36, 117; Inwerkingtreding : 01-01-2023>
(3)<W 2023-12-19/05, art. 65, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-a6f2804a015898004e0124fe (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1675/7.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. Onverminderd de toepassing van § 3, doet de beschikking van toelaatbaarheid een toestand van samenloop ontstaan tussen de schuldeisers en heeft de opschorting van de loop van de interesten en de onbeschikbaarheid van het vermogen van de verzoeker tot gevolg.
Tot de boedel behoren alle goederen van de verzoeker op het ogenblik van de beschikking, alsmede de goederen die hij tijdens de uitvoering van de collectieve aanzuiveringsregeling verkrijgt.
(De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling. Op dezelfde wijze, behalve in geval van tegeldemaking van het vermogen, worden de gevolgen van de zakelijke zekerheden en van de voorrechten geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling.) <W 2005-12-13/35, art. 7, 051; Inwerkingtreding : 31-12-2005>
§ 2. [2 Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden. Deze laatste behouden evenwel hun bewarend karakter.
Echter, indien de dag van de gedwongen verkoop van de in beslag genomen roerende goederen reeds vóór de beschikking van toelaatbaarheid was bepaald en door aanplakking bekendgemaakt, geschiedt deze verkoop voor rekening van de boedel. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling, uitstel of afstel van de verkoop toestaan.
Indien voorafgaand aan deze beschikking van toelaatbaarheid, de beschikking gewezen overeenkomstig de artikelen 1580, 1580bis en 1580ter, niet langer vatbaar is voor het verzet bedoeld in de artikelen 1033 en 1034, kunnen de verkoopverrichtingen na uitvoerend onroerend beslag eveneens voor rekening van de boedel worden voortgezet. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling en na oproeping van de ingeschreven hypothecaire [4 schuldeisers, de ingeschreven bevoorrechte schuldeisers, desgevallend de in het Pandregister geregistreerde schuldeisers, de beslagleggende schuldeiser en de schuldeisers die een vordering ingesteld krachtens artikel 5.243 van het Burgerlijk Wetboek hebben laten kantmelden]4, ten minste acht dagen voor de zitting bij gerechtsbrief, uitstel of afstel van de verkoop toestaan. De schuldenaar of de schuldbemiddelaar dient de notaris belast met de verkoop van het goed schriftelijk te informeren van zijn verzoek tot uitstel of afstel. Dit verzoek tot uitstel of afstel van de verkoop is niet langer ontvankelijk na aanmaning aan de schuldenaar die plaatsvindt overeenkomstig artikel 1582.
In geval van beslag gevoerd tegen meerdere schuldenaars waarvan slechts één tot de collectieve schuldenregeling werd toegelaten, wordt de gedwongen verkoop van de roerende of onroerende goederen voortgezet overeenkomstig de regels van het roerend of onroerend beslag. Na betaling van de hypothecaire en bijzonder bevoorrechte schuldeisers, stort de notaris desgevallend het saldo van het gedeelte van de verkoopprijs dat aan de schuldenaar toekomt, aan de schuldbemiddelaar. Deze storting is bevrijdend net zoals de storting gedaan door de koper overeenkomstig artikel 1641.
Ten aanzien van personen die zich persoonlijk [4 zeker]4 hebben gesteld voor een schuld van de schuldenaar, worden de middelen van tenuitvoerlegging geschorst tot de homologatie van de minnelijke aanzuiveringsregeling, tot de neerlegging van het in artikel 1675/11, § 1, bedoelde proces-verbaal of tot de verwerping van de aanzuiveringsregeling. Ten aanzien van personen die de in artikel 1675/16bis, § 2, bedoelde verklaring hebben neergelegd, worden de uitvoeringsmaatregelen geschorst tot de rechter uitspraak heeft gedaan over de bevrijding.]2
[3 § 2bis. De beschikking van toelaatbaarheid brengt van rechtswege de schrapping [4 mee]4 van de vorderingen ingediend op basis van de procedure bedoeld in artikel 1675/5.]3
§ 3. De beschikking van toelaatbaarheid houdt voor de verzoeker het verbod in om, behoudens toestemming van de rechter :
- enige daad te stellen die een normaal vermogensbeheer te buiten gaat;
- enige daad te stellen die een schuldeiser zou bevoordelen, behoudens de betaling van een onderhoudsschuld voor zover deze geen achterstallen betreft;
- zijn onvermogen te vergroten.
§ 4. De gevolgen van de beschikking van toelaatbaarheid lopen verder, onder voorbehoud van de bepalingen van de aanzuiveringsregeling, tot de verwerping, het einde of de herroeping van de aanzuiveringsregeling.
§ 5. Onverminderd de toepassing van artikel 1675/15 is iedere daad gesteld door de schuldenaar in weerwil van de gevolgen verbonden aan de beschikking van toelaatbaarheid niet tegenwerpbaar aan de schuldeisers.
§ 6. De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling bedoeld in [3 1390quater]3.
(NOTA : op een datum vastgesteld door de Koning zal § 6 zo zijn :
§ 6. (De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op de ontvangst in het bestand van berichten van het bericht van collectieve schuldenregeling als bedoeld in artikel 1390quater.) <W 2000-05-29/36, art. 24, 035; Inwerkingtreding : 29-01-2011>)
----------
(1)<W 2017-08-11/14, art. 50, 102; Inwerkingtreding : 01-05-2018>
```

### judicial-code-part-5-seizure-1967 p-714c3087d9d05bc27e035e78 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
(2)<W 2018-04-15/14, art. 3, 103; Inwerkingtreding : 01-05-2018>
(3)<W 2019-05-05/19, art. 37, 117; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-19/05, art. 66, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-ea3a503e609f19841ab32620 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1675/8bis.[1 In geval van niet-toelaatbaarheid, geeft de griffier binnen de drie dagen [2 na de uitspraak]2 kennis van de beschikking aan de verzoeker en aan zijn echtgenoot of wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/16ter en, in voorkomend geval, aan zijn raadsman.]1
----------
(1)<Ingevoegd bij W 2019-05-05/19, art. 39, 117; Inwerkingtreding : 01-01-2023>
(2)<W 2023-12-19/05, art. 67, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-968afc9bcc06a47fb3e40ceb (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 1675/9.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [7 Uiterlijk vijf dagen na de uitspraak van de beschikking van toelaatbaarheid moet de griffier deze ter kennis brengen van:
1° de verzoeker en zijn echtgenoot of de wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/7 en, in voorkomend geval, aan zijn raadsman;
2° de schuldeisers en de personen die een persoonlijke zekerheid hebben gesteld onder toevoeging van de tekst van paragraaf 2 van dit artikel, alsook van de tekst van artikel 1675/7 en, in voorkomend geval, van een formulier van aangifte van schuldvordering;
3° de schuldbemiddelaar;
4° de betrokken schuldenaars onder toevoeging van de tekst van artikel 1675/7. Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort, waarop alle betalingen aan de verzoeker worden gestort. De schuldbemiddelaar stelt de verzoeker in staat doorlopend te worden geïnformeerd over de rekening, de verrichtingen erop en het saldo ervan.
De griffie deelt zowel de nadere regels van inschrijving in het register bedoeld in artikel 1675/20 als de tekst van artikel 1675/15bis, § 1, mee.]7
[4 § 1bis. [7 ...]7]4
§ 2. [4 De aangifte van schuldvordering moet uiterlijk een maand na kennisgeving van de beschikking van toelaatbaarheid aan de schuldbemiddelaar worden meegedeeld [8 ...]8.]4 [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven is deze termijn drie maanden; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is de termijn vijf maanden.]5
Die aangifte omschrijft de aard van de schuldvordering alsmede de verantwoording ervan, het bedrag ervan in hoofdsom, interesten en kosten, de eventuele redenen van voorrang, alsook de procedures waartoe ze aanleiding kan geven.
(§ 3. [4 Wanneer een schuldeiser geen aangifte van schuldvordering doet binnen de termijn bedoeld in paragraaf 2, eerste lid, deelt de schuldbemiddelaar hem mee dat hij over een laatste termijn van vijftien dagen beschikt, te rekenen vanaf ontvangst van deze mededeling, om alsnog aangifte te doen. [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven, is deze termijn dertig dagen; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is deze termijn vijfenvijftig dagen.]5 Wanneer de aangifte niet wordt meegedeeld binnen deze termijn, wordt de betreffende schuldeiser geacht afstand te doen van zijn schuldvordering. In dat geval verliest de schuldeiser zijn recht om zich te verhalen op de schuldenaar en de personen die voor hem een persoonlijke zekerheid hebben gesteld. Hij herwint dit recht in geval van afwijzing of herroeping van de aanzuiveringsregeling.
De tekst van dit artikel en van de [9 kennisgeving bedoeld in paragraaf 1]9 wordt gevoegd bij de mededeling bedoeld in het eerste lid.]4) <W 2005-12-13/35, art. 9, 051; Inwerkingtreding : 31-12-2005>
§ 4. [2 De schuldbemiddelaar stelt, uit de bedragen die hij met toepassing van § 1, 4°, ontvangt, een leefgeld ter beschikking van de verzoeker dat [6 tenminste]6 gelijk is aan het bedrag dat met toepassing van de artikelen [7 1409 tot 1412]7 wordt beschermd. Met de uitdrukkelijke schriftelijke instemming van de verzoeker mag dit leefgeld tijdelijk worden verminderd, maar moet het altijd hoger zijn, zowel in de minnelijke als in de gerechtelijke aanzuiveringsregeling, dan de in artikel 14 van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie bedoelde bedragen, vermeerderd met de som van de in artikel 1410, § 2, 1°, bedoelde bedragen.]2
----------
(1)<W 2010-04-06/20, art. 5, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2012-03-26/01, art. 2, 074; Inwerkingtreding : 23-04-2012>
(3)<W 2013-01-14/16, art. 80, 076; Inwerkingtreding : 01-09-2013>
(4)<W 2019-05-05/19, art. 40, 117; Inwerkingtreding : 01-01-2023>
(5)<W 2022-12-26/05, art. 15, 131; Inwerkingtreding : 09-01-2023>
(6)<W 2023-12-19/05, art. 68, 134; Inwerkingtreding : 06-01-2024>
(7)<W 2019-05-05/19, art. 117, 131; Inwerkingtreding : 08-11-2023>
```

### judicial-code-part-5-seizure-1967 p-0fadd5916d96008c3ec0dd8d (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
(8)<W 2024-05-15/03, art. 77, 138; Inwerkingtreding : 07-06-2024>
(9)<W 2026-02-08/04, art. 56, 147; Inwerkingtreding : 26-02-2026>
Afdeling 3. - Minnelijke aanzuiveringsregeling. <Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999>
```

### economic-law-code-2013 p-27baa1cffeed00317cdfa227 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. VII.147.[1 � 1. [2 Koppelverkoop is verboden. Het is de kredietgever en de kredietbemiddelaar eveneens verboden om de consument te verplichten in het raam van het sluiten van een kredietovereenkomst, een andere overeenkomst te ondertekenen bij de kredietgever, de kredietbemiddelaar of een door hen aangewezen derde, tenzij het een gebundelde verkoop betreft.]2
[3 � 1/1. De voorwaardelijke vermindering op de kost van het krediet, en in het bijzonder op de debetrentevoet, toegekend in het raam van een gebundelde verkoop is enkel toegestaan voor een van de verzekeringen bedoeld in artikel VII.146, � 1, tweede lid, zonder dat het noodzakelijk een aangehecht contract moet zijn, en voor een betaalrekening als bedoeld in artikel I.9, 8�.
De voorwaardelijke vermindering wordt voor elke voorwaarde afzonderlijk aangeboden en in de kredietovereenkomst vastgelegd.
De kredietgever of, in voorkomend geval, de kredietbemiddelaar mag de consument geen bemiddelaar voor de aangeduide dienstverlener opleggen om de voorwaardelijke vermindering van een gebundelde verkoop bij het sluiten van de kredietovereenkomst te kunnen behouden.
In het raam van een voorwaardelijke vermindering is de kredietgever verplicht het verlaagde tarief van de kredietovereenkomst zonder extra kosten te handhaven indien de consument gebruik maakt van zijn recht om te veranderen naar een dienstverlener van zijn keuze:
1� na het eerste derde deel van de duur van de kredietovereenkomst;
2� voor het eerste derde deel van de duur van de kredietovereenkomst, indien gedurende die periode:
a) de verzekeraar een tariefverhoging toepast, met dien verstande dat de toepassing van de ABEX-index op de verzekerde waarde geen tariefverhoging vormt in de betekenis van deze bepaling;
b) de verzekering bedoeld in het eerste lid is opgezegd nadat een schadegeval is ontstaan;
c) de consument de kaderovereenkomst van zijn betaalrekening, die deel uitmaakt van de gebundelde verkoop die recht geeft op een voorwaardelijke vermindering, be�indigt in het raam van een overstapdienst betaalrekeningen als bepaald in boek VII, titel 3, hoofdstuk 9/1.
De duur van de kredietovereenkomst in het vierde lid betreft de oorspronkelijk overeengekomen duur vanaf de ondertekening van de kredietovereenkomst.
De consument handhaaft de domicili�ring die de betaling van de termijnbedragen op de vervaldata van zijn kredietovereenkomst waarborgt indien dit een voorwaarde is van de kredietovereenkomst.
De kredietovereenkomst vermeldt vanaf wanneer de consument kan veranderen van dienstverlener van elke verzekering en van de betaalrekening die deel uitmaakt van de gebundelde verkoop bedoeld in het vierde lid, met behoud van het verlaagde tarief.
De kredietgever is gehouden de consument tijdens de duur van de kredietovereenkomst de exacte datum van het eerste derde deel van de duur van de kredietovereenkomst bedoeld in het vierde lid mee te delen op diens eenvoudig verzoek.
De vermelding in het zevende lid en de plicht van de kredietgever in het achtste lid staan duidelijk en beknopt in de buurt van het verlaagde tarief bedoeld in het vierde lid.]3
[2 � 1/2. Indien de kredietgever, of, in voorkomend geval, de kredietbemiddelaar, het afsluiten van een nevendienst of een aangehecht contract bedingt, is hij gehouden de door de consument voorgestelde dienstverlener, die verschillend is van de dienstverlener die werd verkozen door de kredietgever, te aanvaarden, indien die een gelijkwaardige nevendienst aanbiedt of, in voorkomend geval, een gelijkwaardig aangehecht contract aanbiedt voor eenzelfde of een lagere prijs. De kredietgever stelt de consument zo spoedig mogelijk en uiterlijk binnen dertig kalenderdagen na ontvangst van het verzoek van de consument op een duurzame drager in kennis van zijn besluit tot aanvaarding of weigering van de dienstverlener, voorgesteld door de consument. Elke beslissing tot weigering door de kredietgever van de dienstverlener, voorgesteld door de consument, is expliciet en omvat de volledige motivering van de weigering alsook, in voorkomend geval, de ontbrekende informatie en garanties. De bewijslast dat de consument de vrije keuze heeft gehad met betrekking tot het sluiten van ieder nevendienstovereenkomst, die bijkomend met de kredietovereenkomst wordt gesloten, komt toe aan de kredietgever en de kredietbemiddelaar.]2
� 2. Het is de kredietgever en de kredietbemiddelaar eveneens verboden om bij het sluiten van een kredietovereenkomst, van de consument te bedingen om het ontleende kapitaal, geheel of gedeeltelijk, in pand te geven, of om het, geheel of gedeeltelijk, te bestemmen als deposito of voor de aankoop van effecten of andere financi�le instrumenten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2023-11-05/07, art. 21, 123; Inwerkingtreding : 01-06-2024>
```

### economic-law-code-2013 p-fcc6e0a24c80aca99337e212 (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
(3)<W 2024-05-03/21, art. 18, 135; Inwerkingtreding : 01-06-2024>
Onderafdeling 4. - [1 Ongeoorloofde waarborgen]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/1. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/2.[1 � 1. Elke afstand van rechten betreffende de bedragen bepaald [2 in de artikelen 1409, 1409bis en 1410, � 1, van het Gerechtelijk Wetboek]2, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-07-30/47, art. 15, 065; Inwerkingtreding : 15-09-2018>
Afdeling 6. - [1 Uitvoering van de kredietovereenkomst]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/3. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever, tenzij het schattingskosten betreft.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
```

### economic-law-code-2013 p-11ed90fade99ee01dc70fd89 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Het kredietbedrag noch het kapitaal mag aan een index gekoppeld worden.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een besluit vastgesteld na overleg in de Ministerraad, rekening houdend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten van de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/4. [1 De bepalingen van deze onderafdeling hebben betrekking op de hypothecaire kredieten met een roerende bestemming.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/5.[1 Wanneer het gefinancierde goed of de gefinancierde dienstverlening in de kredietovereenkomst wordt vermeld, of wanneer het bedrag van de kredietovereenkomst rechtstreeks door de kredietgever aan de verkoper of de dienstverlener wordt gestort, krijgen de verplichtingen van de consument slechts uitwerking vanaf de levering van het goed of de verlening van de dienst, ingeval van een verkoop of dienstverlening met opeenvolgende uitvoeringen, krijgen de verplichtingen uitwerking vanaf de aanvang van de leveringen van het goed of de verlening van de dienst en houden ze op te werken wanneer deze onderbroken worden, tenzij de consument zelf het kredietbedrag ontvangt en de identiteit van de verkoper of de dienstverlener niet gekend is door de kredietgever.
Het kredietbedrag mag pas aan de verkoper of de dienstverlener overgemaakt worden na kennisgeving aan de kredietgever van de levering van het goed of de verlening van de dienst.
De kennisgeving bedoeld in het tweede lid gebeurt op een [2 duurzame gegevensdrager]2, onder meer een leveringsbewijs, dat door de consument gedagtekend en ondertekend moet zijn.
De krachtens de kredietovereenkomst verschuldigde rente gaat eerst in op de dag van deze kennisgeving.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
Art. VII.147/6. [1 Indien de consument een contract voor de levering van een goed of de verrichting van een dienst heeft herroepen, is hij niet langer gebonden aan de daarmee gelieerde kredietovereenkomst.
Indien de onder de gelieerde kredietovereenkomst vallende goederen of diensten niet of slechts gedeeltelijk geleverd, respectievelijk verricht worden of niet met de voorwaarden van het contract voor de levering van een goed of het verrichten van een dienst in overeenstemming zijn, heeft de consument het recht om verhaal uit te oefenen bij de kredietgever, indien hij niet de genoegdoening heeft gekregen waarop hij overeenkomstig de wet of het contract voor de levering van een goed of het verrichten van een dienst recht heeft, na zijn rechten te hebben doen gelden jegens de leverancier, respectievelijk de dienstverrichter.
```

### economic-law-code-2013 p-aa3518853be798493d58d31c (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. VII.88. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-70470f4fbc7fa899e3ac5861 (cited by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. VII.89. [1 � 1. Elke afstand van rechten betreffende de bedragen bepaald in artikel 1410, � 1, van het Gerechtelijk Wetboek, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Afdeling 5. - [1 Uitvoering van de kredietovereenkomst.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-378b5a1e4e41743313023759 (context by lk-88bb3188-1bd9-408e-a0b2-a1db26e75dff, lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. VII.90. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een in Ministerraad overlegd besluit, rekeninghoudend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### judicial-code-part-5-seizure-1967 p-f0e12d2f86d0b78adbeaa24c (cited by lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
<KB 2015-12-14/03, art. 1 en 2, 092; Inwerkingtreding : 01-01-2016>
<KB 2016-12-11/02, art. 1, 2 en 3, 098; Inwerkingtreding : 01-01-2017>
<KB 2017-12-17/14, art. 1-3, 101; Inwerkingtreding : 01-01-2018>
<KB 2018-12-16/06, art. 1-3, 111; Inwerkingtreding : 01-01-2019>
<KB 2019-12-09/04, art. 1-3, 121; Inwerkingtreding : 01-01-2020>
<W 2020-12-20/02, art. 6, 124; Inwerkingtreding : 24-12-2020; Opheffing : 31-03-2021>
<KB 2021-12-17/06, art. 1-3, 127; Inwerkingtreding : 03-01-2022>
<KB 2023-12-12/05, art. 1, 136; Inwerkingtreding : 28-12-2023>
<KB 2024-12-05/09, art. 1, 140; Inwerkingtreding : 23-12-2024>
<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>
----------
(1)<W 2009-05-06/03, art. 12, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2023-12-19/05, art. 57, 134; Inwerkingtreding : 06-01-2024>
(3)<W 2026-02-08/04, art. 55, 147; Inwerkingtreding : 26-02-2026>
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-dd747a73894ef8ca9094cbd9 (context by lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Tekst
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-3feac6f7500d37d111cf7ff5 (cited by lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Artikel 1. De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2025:
1.81 x 133,07/123,47 = 87,297886 EUR
2.1.316 x 133,07/123,47 = 1.418, 321212 EUR
3.1.414 x 133,07/123,47 = 1.523, 940876 EUR
4.1.560 x 133,07/123,47 = 1.681, 292622 EUR
5.1.706 x 133,07/123,47 = 1.838, 644367 EUR
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-c2ed3987868894e8634e2c68 (cited by lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 2. De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:
88 EUR, 1.419 EUR, 1.524 EUR, 1.682 EUR, 1.839 EUR.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-3645b60a4be4e93aa2f1beac (context by lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Art. 3. De minister bevoegd voor Justitie is belast met de uitvoering van dit besluit.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-cf088cdd027ef4c683a74bc9 (cited by lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Parlementaire werkzaamheden
Nota{BR}(1) Overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek worden de nieuwe bedragen van kracht vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2026.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-428e50feede8e1189a5a54d2 (context by lk-ae91eaad-aade-4048-8886-09a08fbbd639)

```text
Handtekening
Gegeven te Brussel, 3 december 2025.
FILIP
Van Koningswege :
De Minister van Justitie
A. VERLINDEN
```

### mvp-technical-ministerial-decree-2026 p-cd8986e39e69cf8f96d9bad2 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, §1, vijfde en zesde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-ea710ca3a7ed2eac07b4f4c3 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, §2, zesde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen.
```

### mvp-technical-ministerial-decree-2026 p-c513345c6251cedab046f276 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1/1, artikel 6.4.1/1/4 en artikel 6.4.1/2, §2 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
```

### flemish-energy-decree-2010 p-a7789b74068464c27b073368 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
premieaanvragen die vanaf 1 juli 2025 zijn ingediend 1200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in dit artikel, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-dd3bb0c56b72dfd753577538 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
B 3000 euro 3500 euro
In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing.
Als de voormelde aanvrager een nieuwe houder van het zakelijk recht is, wordt altijd rekening gehouden met de inkomensgroep van de nieuwe eigenaar om de bijkomende premie te berekenen. In het voormelde geval is de bijkomende premie dan het verschil tussen de premie, die wordt gegeven voor het vorige bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht, en de premie die gekoppeld is aan het nieuw bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de installateurs van de voormelde de ventilatievoorzieningen moeten voldoen om in aanmerking te komen voor de bedragen, vermeld in deze paragraaf.
```

### flemish-energy-decree-2010 p-5f0b638e9bafb0b6ca4932b1 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§3. In afwijking van paragraaf 1 komen aanvragers die voor 1 januari 2021 al minstens één investering als vermeld in artikel 6.4.1/1/3, met eindfacturen tot en met 31 december 2020 hebben gedaan en daarvoor een premie hebben aangevraagd, niet in aanmerking voor de premie, vermeld in paragraaf 1, tenzij de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken, dan dateert het energieprestatiecertificaat, vermeld in paragraaf 1, derde lid, echter van na het verstrijken van de termijn, vermeld in artikel 6.4.1/1/3, eerste lid.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, niet is verstreken, blijft de woning, het collectieve woongebouw of de wooneenheid onderworpen aan de premievoorwaarden, vermeld in artikel 6.4.1/1/3.
In afwijking van het eerste tot en met het derde lid komen aanvragers die vanaf 1 januari 2021 de nieuwe houder van het zakelijk recht van de woning, het collectieve woongebouw of de wooneenheid zijn geworden, in aanmerking voor de premie, vermeld in dit artikel. In hoofde van de nieuwe houder van het zakelijk recht wordt het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, beëindigd. Het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, van de nieuwe houder van het zakelijk recht wordt beëindigd op de datum van de eigendomsoverdracht.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-69d096a16b7f2b6783bf1268 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
¸?[r>Z6 j´6
[a>=r>Z6 j6
¹>k>=r>Z6 j²6
º6
6
BELGISCH STAATSBLAD — 08.11.2024 — MONITEUR BELGE 125729
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-4c38358fa4a3118c20ab83a6 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Art. 9. Bijlage 18/4 van hetzelfde besluit, ingevoegd bij het besluit van 22 december 2021 en vervangen bij het
ministerieel besluit van 27 november 2023, wordt vervangen door bijlage 1 die bij dit ministerieel besluit is gevoegd.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-539e54c965100e1ee9e818a8 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Art. 10. Bijlage 18/6 van hetzelfde besluit, ingevoegd bij het besluit van 15 november 2022 en vervangen bij het
ministerieel besluit van 27 november 2023, wordt vervangen door bijlage 2 die bij dit ministerieel besluit is gevoegd.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-609c5fecdcdda20b1f09fc52 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Art. 13. Bijlage 24 van hetzelfde besluit, vervangen bij het besluit van 5 december 2019, 22 december 2021,
17 mei 2023 en 27 november 2023, wordt vervangen door bijlage 5 die bij dit ministerieel besluit is gevoegd.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-83dcc83e0af96a036511cedf (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Art. 14. Dit ministerieel besluit treedt in werking 10 dagen na de bekendmaking in het Belgisch Staatsblad met
uitzondering van:
1° artikel 7 en 8 die voor het eerst van toepassing zijn op dossiers waarvan de melding gedaan wordt of de
aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2025;
2° artikel 10, 11, 12 en 13 die in werking treden op 1 januari 2025;
3° artikel 9 dat in werking treedt op 1 juli 2025.
Brussel, 29 oktober 2024.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
125730 BELGISCH STAATSBLAD — 08.11.2024 — MONITEUR BELGE

"#$$%&'("&%)**(*'*+
-28788667858673756 862881408286
0112342567892786878267833425678882
2 88825878
882
872347

000 2882 88587
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-f3d9a55f22243775d9f06ad2 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§2. Met behoud van de toepassing van paragraaf 1 behouden de kortingsbonnen, vermeld in artikel 6.4.1/4, die vóór 1 januari 2026 zijn aangevraagd of uitgegeven, hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze zijn uitgegeven.
```

### flemish-energy-decree-2010 p-c7dbdbb58b2a29136d983994 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025, en waarop conform artikel 112 van het besluit van de Vlaamse Regering van 16 juni 2023 tot wijziging van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030.
```

### flemish-energy-decree-2010 p-886b53ddda773f4987b49279 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Het VEKA heeft als missie de motor te zijn van het Vlaams energie- en klimaatbeleid.
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
* Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
* Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
Minimaal Europees productlabel voor
ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns*
```


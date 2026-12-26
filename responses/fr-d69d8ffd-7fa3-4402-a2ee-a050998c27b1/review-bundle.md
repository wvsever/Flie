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
  "seconds": 16.9,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.6,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 }
]
```

## lk-8ecab534-4488-4667-b826-282b7e617789

- inputSha256: `b04455725f7d6dff2db40abb2b569d5b4750788779e57b0d88ce2a53948827e6`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-c6217b968390facb620008dd (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (cited), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ecab534-4488-4667-b826-282b7e617789","kind":"definition","title":"Besluit Vlaamse Codex Wonen art. 5.189 §§ 1-2 (version from 1 January 2026): the works for the renovation allowance must aim to bring the premium dwelling at least to the housing-quality standards and the Energiebesluit art. 6.4.1/1 norms, and are listed exhaustively in categories: 1° roof renovation, 2° outer-wall renovation, 3° exterior joinery, 4° floors and foundations, 5° preparation for insulation (damp and fungus treatment), 6° preparatory electrical and plumbing works, 7° sanitary appliances, 8° interior renovation; categories 1° to 6° qualify for the allowance and for a verbouwlening","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-70e6b034a182ec8b5277bc78","versionId":"1535853","versionStart":"2026-01-01","quote":"§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:\n1° dakrenovatie:\na) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;"},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"2° buitenmuurrenovatie:\na) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"e) de verwijdering van asbesthoudende gevelbekleding;"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"3° renovatie van buitenschrijnwerk:\na) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;\nb) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"4° renovatie van vloeren en funderingen:"},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"5° voorbereiding in functie van isolatie:"},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"6° voorbereidingswerken in functie van elektriciteit en sanitair:"},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"7° sanitaire toestellen:"},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"8° binnenrenovatie:"},{"id":"e12","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.\nDe werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°."},{"id":"e13","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;"},{"id":"e14","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen."}],"actor":{"text":"Applicant for the renovation allowance; the categories describe the contractor's works that can count.","evidenceIds":["e2","e12"]},"action":{"text":"Only works in the listed categories count; categories 1° to 6° qualify for the allowance and for a verbouwlening, and the works must aim at the housing-quality and Energiebesluit insulation norms.","evidenceIds":["e1","e2","e12"]},"conditions":[{"text":"Insulation items must meet the criteria set by or under Energiebesluit art. 6.4.1/1 (roof or attic floor, outer walls, glazing, floors).","evidenceIds":["e2","e4","e6"]},{"text":"The list includes asbestos removal from roof covering or underlay and from facade cladding, floors and foundations, preparation for insulation, preparatory electricity and plumbing works, sanitary appliances and interior renovation.","evidenceIds":["e3","e5","e7","e8","e9","e10","e11"]},{"text":"The minister may set further rules and technical requirements for the listed works.","evidenceIds":["e14"]}],"quantities":[{"text":"Technical values in the list include skylight glazing Ug at most 1.0 W/m²K and solid exterior doors U at most 2.0 W/m²K.","evidenceIds":["e6","e13"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.189 is shown in its version from 1 January 2026 (version ID 1535853). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Categories 7° (sanitary appliances) and 8° (interior renovation) are listed, but the quoted text says only 1° to 6° qualify for the allowance and for the verbouwlening; art. 5.162/1 only defines the verbouwlening by reference to the Energiebesluit, and the saved Energiebesluit (art. 7.9.2/0/12, version from 1 January 2026, `flemish-energy-decree-2010`) also grants it for categories 1° to 6° only. What 7° and 8° are used for was not resolved; Energiebesluit arts. 6.4.15 and 7.9.2 still refer to art. 5.189, § 2, first paragraph, 1° to 4° and 7°, which does not match the current list and may be an older numbering. Several sub-items read '...' (repealed or empty in the extraction).","Asbestos removal items (roof covering, facade cladding) count only together with insulation (art. 5.189 § 3, separate proposition); asbestos removal itself is governed by other rules (REG-c4e859dd) not read here.","The ministerial technical rules (ministerial decree of 25 February 2026, art. 6) on what the form, the contractor's attestation and invoices must contain are recorded under REG-4a1509f9 but are not part of this source; Flie must not decide that a job falls in a category.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e6","e12"],"note":"Start of the archived version of art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021, the only article quoted. An earlier version had a different list of categories. The act that made the 2026 version is not archived, so it is not verified which list covers applications filed before 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8ddf65e8-de23-420c-914b-9b010ff4e51e

- inputSha256: `a65a28a236abb4781d4a0742fbeba9d6d6bf891183b30e4f9edaeffa4e6817d2`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-f55f8f05f4b3dc44d80915cf (cited), flemish-housing-code-government-decree-2021/p-06b96f6f112cc5194a622f67 (cited), flemish-housing-code-government-decree-2021/p-868159875e95c5a03d70a8ec (context), flemish-housing-code-government-decree-2021/p-7a108166025a0c99da4f5f90 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ddf65e8-de23-420c-914b-9b010ff4e51e","kind":"prohibition","title":"Besluit Vlaamse Codex Wonen art. 5.194 (version from 1 July 2025): an occupant or landlord who received the renovation allowance under the chapter as in force before 1 July 2025 cannot apply for the same category of works for the same dwelling for five years from the application date, and invoices (or parts of invoices) already used for an allowance under this chapter or under Energiebesluit arts. 6.4.1/1 or 6.4.1/9 with an application before 1 July 2025, or under chapter 2, cannot be used again","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-06b96f6f112cc5194a622f67","versionId":"1527425","versionStart":"2025-07-01","quote":"De bewoner of verhuurder die een tegemoetkoming heeft ontvangen conform de bepalingen van dit hoofdstuk, zoals van kracht voor 1 juli 2025, kan gedurende vijf jaar te rekenen vanaf de aanvraagdatum geen aanvraag doen voor diezelfde categorie van werken voor diezelfde premiewoning conform dit hoofdstuk."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-06b96f6f112cc5194a622f67","versionId":"1527425","versionStart":"2025-07-01","quote":"Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een tegemoetkoming conform dit hoofdstuk van dit besluit, en artikel 6.4.1/1 van het Energiebesluit van 19 november 2010, zoals van kracht vóór 1 juli 2025, en artikel 6.4.1/9 van het voormelde besluit, te berekenen en waarbij de aanvraag is ingediend vóór 1 juli 2025, komen niet in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-06b96f6f112cc5194a622f67","versionId":"1527425","versionStart":"2025-07-01","quote":"Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een tegemoetkoming conform hoofdstuk 2, te berekenen, komen niet in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-f55f8f05f4b3dc44d80915cf","versionId":"1527424","versionStart":"2025-07-01","quote":"De categorieën van werken, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, die betrekking hebben op de premiewoning of de privatieve delen van de premiewoning, kunnen maar eenmaal worden aangevraagd in een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag voor dezelfde premiewoning door dezelfde bewoner of dezelfde verhuurder."}],"actor":{"text":"Occupant or landlord applying for the renovation allowance; the invoices are those of the contractor.","evidenceIds":["e1"]},"action":{"text":"An invoice or part of an invoice already counted for an earlier allowance cannot support a new one, and the same category of works for the same dwelling cannot be applied for again within five years.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to allowances under the pre-1 July 2025 rules and to invoices used with applications filed before 1 July 2025, and to invoices used for chapter 2.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Five years from the application date of the earlier allowance; art. 5.193 sets the same five-year rule per category for applications under the current chapter.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.194 is shown in its version from 1 July 2025 (version ID 1527425). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Art. 5.193 (passage p-f55f8f05f4b3dc44d80915cf, assigned to batch P3-111) is cited only as context. Chapter 2 and Energiebesluit arts. 6.4.1/1 and 6.4.1/9 were not read here.","A contractor cannot know which of its invoices a customer has already used; Flie must not tell a customer that an invoice can still be used for a premium.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived versions of arts. 5.193 and 5.194 of the Besluit Vlaamse Codex Wonen van 2021. Art. 5.194 itself uses 1 July 2025 as the dividing line between earlier and new applications. A similar rule with 1 July 2022 as the dividing line stood in the earlier version. The amending act is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a839a181-b903-4834-a14b-8794642fd9a7

- inputSha256: `41fef807d8337aae1df016568047cdf035f7eb65d66c420e8149af6fe1715d38`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a839a181-b903-4834-a14b-8794642fd9a7","kind":"definition","title":"Besluit Vlaamse Codex Wonen van 2021, art. 5.186 (title 3, chapter 1, premium for renovating or improving an existing dwelling or realising a new one, version from 1 July 2022): the application date is the date of digital submission at the single desk (uniek loket) of the decree of 4 February 2022; the applicant is the private holder of a real right in the premium dwelling applying in the name of the occupant, or the landlord; the landlord is an adult private person or a company that lets the premium dwelling for at least nine years to a housing company (woonmaatschappij) for subletting; common parts are the parts of an apartment building outside the private part of the premium dwelling","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;\n2° aanvrager:\na) de particulier, houder van het zakelijk recht van de premiewoning, die de aanvraag indient in naam van de bewoner;\nb) de verhuurder, vermeld in punt 8° ;\n3° bewoner: de particulier, houder van het zakelijk recht over de premiewoning, die de premiewoning op de aanvraagdatum volgens het bevolkingsregister als hoofdverblijfplaats bewoont;\n4° gemeenschappelijke delen: de delen van een appartementsgebouw die niet tot het privatieve gedeelte van de premiewoning behoren;\n5° het unieke loket: het unieke loket dat is opgericht bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan."}],"actor":{"text":"Applicants for the premium of title 3, chapter 1: a private holder of a real right applying for the occupant, or a landlord letting to a housing company.","evidenceIds":["e1","e2"]},"action":{"text":"Defines application date, applicant, occupant, common parts, single desk and landlord for that chapter.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The occupant is a private holder of a real right who has the premium dwelling as main residence according to the population register on the application date.","evidenceIds":["e1"]},{"text":"A landlord qualifies when, on the application date, it lets the premium dwelling for at least nine years to a housing company for subletting; it may be an adult private person or a company.","evidenceIds":["e2"]}],"timing":[{"text":"The application date is the date of digital submission of the form at the single desk.","evidenceIds":["e1"]}],"quantities":[{"text":"Lease to the housing company of at least nine years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…3d1d32f); art. 5.186 is shown in its version from 1 July 2022 with no end date. Whether this is still the current definition on 9 December 2026 was not verified.","Only the definitions are covered here. The income categories, eligible works, minimum amounts, invoice rules and application terms of the same chapter (arts. 5.187 to 5.195) are assigned to another research batch and are summarised in docs/legal-sources.md ('Mijn VerbouwPremie'); the income definition (art. 5.186, 6°-7°) was read but is a client-side matter.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.186 of the Flemish Housing Code Decree of 11 September 2020. Both quoted definitions stand in that version. An earlier wording may have applied before; how applications from around that date were treated is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1

- inputSha256: `3a6b4bfe981fa856f617825bf8aa83095f41a852927600ec77e12840648e755b`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-725a7450bb705e8d4032ede0 (context), flemish-housing-code-government-decree-2021/p-59e35640296a3abc938e7354 (cited), flemish-housing-code-government-decree-2021/p-a776ac00eec56d51154acdfe (context), flemish-single-desk-premiums-decree-2022-02-04/p-f3e08199b064c493c14a985c (context), flemish-single-desk-premiums-decree-2022-02-04/p-60b2d7bfbff649d14f7b6335 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-ba68005486b43a8eaf006501 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1","kind":"exception","title":"Besluit Vlaamse Codex Wonen van 2021, art. 5.204 (aanpassingspremie, version from 1 January 2021): an invoice, or the part of an invoice, already counted for the premium of chapter 1 of title 3 (the renovation and improvement premium, Mijn VerbouwPremie) or for a premium under the Flemish government decrees of 21 December 2018 and 30 October 2015 (renovation premium) or the improvement premium of 18 December 1992 does not count for the adaptation premium","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-59e35640296a3abc938e7354","versionId":"1412802","versionStart":"2021-01-01","quote":"Een factuur die of het gedeelte van een factuur dat in aanmerking is genomen voor de berekening van de tegemoetkoming conform hoofdstuk 1 van deze titel, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-59e35640296a3abc938e7354","versionId":"1412802","versionStart":"2021-01-01","quote":"Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een tegemoetkoming conform het besluit van de Vlaamse Regering van 21 december 2018 tot instelling van een tegemoetkoming in de kosten bij de renovatie of verbetering van een bestaande woning of bij de realisatie van een nieuwe woning, komt niet meer in aanmerking voor een aanpassingspremie volgens dit hoofdstuk."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-59e35640296a3abc938e7354","versionId":"1412802","versionStart":"2021-01-01","quote":"Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een tegemoetkoming conform het besluit van de Vlaamse Regering van 30 oktober 2015 tot instelling van een tegemoetkoming in de kosten bij de renovatie van een bestaande woning of bij de realisatie van een nieuwe woning, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-59e35640296a3abc938e7354","versionId":"1412802","versionStart":"2021-01-01","quote":"Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een verbeteringspremie conform het besluit van de Vlaamse regering van 18 december 1992 houdende instelling van een aanpassingspremie en een verbeteringspremie voor woningen, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk."},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-60b2d7bfbff649d14f7b6335","quote":"1° hoofdstuk 1, dat bestaat uit artikel 5.186 tot en met 5.195, wordt vervangen door wat volgt:"},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"}],"actor":{"text":"The applicant for the adaptation premium, whose invoices are assessed by the agency.","evidenceIds":["e1"]},"action":{"text":"An invoice or invoice part already counted for one of the listed premiums is not counted again for the adaptation premium.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies to invoices (or parts) counted for the premium of chapter 1 of the same title, for a premium under the decrees of 21 December 2018 or 30 October 2015 on renovation and new dwellings, or for an improvement premium under the decree of 18 December 1992.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…3d1d32f); art. 5.204 is shown in its version from 1 January 2021 with no end date; whether it still applies on 9 December 2026 was not verified.","Chapter 1 of title 3 is headed 'Tegemoetkoming voor te renoveren of te verbeteren bestaande woning of voor te realiseren nieuwe woning' in the saved table of contents (replaced by the decree of 4 February 2022 from 1 July 2022, Mijn VerbouwPremie); its own conditions (arts. 5.187 onwards) are assigned to another batch and are not part of this proposition.","For a contractor, one invoice covering works for both premiums may need a split that lets the client show which part goes where; whether the agency accepts such a split is not stated in the text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Art. 5.204 stands in the quoted wording from 1 January 2021. The record describes the premium of chapter 1 as Mijn VerbouwPremie, and that chapter was replaced by art. 36 of the Flemish Government decree of 4 February 2022, in force on 1 July 2022 (art. 50). The later date is used; from 1 January 2021 the same rule applied to the earlier chapter 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-98a43b64-1007-49e1-a977-4986122757cf

- inputSha256: `6cc128958aa69a381a27d9768209bdb2f50325d89c7ad7a6c2ff702e45962d24`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-cc1cce1d424e11d92169c700 (cited), flemish-housing-code-government-decree-2021/p-56e2e0692a5638d4e13159b0 (cited), flemish-housing-code-government-decree-2021/p-b9e47a22c4e22272e0110b1e (context), flemish-housing-code-government-decree-2021/p-21d00fb02717166c79faaa29 (cited), flemish-housing-code-government-decree-2021/p-5222f89cc173a4b940c73992 (cited), flemish-housing-code-government-decree-2021/p-5bcf9fe1b16efe9d9485009b (context), flemish-housing-code-government-decree-2021/p-e7a21a54fcd654e04658921a (context), flemish-housing-code-government-decree-2021/p-29c985816bdef491cdbf1827 (cited), flemish-housing-code-government-decree-2021/p-b4b6db1a697e4a6e468260d2 (context), flemish-housing-code-government-decree-2021/p-be05a0ba324973c518970bd0 (context), flemish-housing-code-government-decree-2021/p-857cc5a32cdaa20de305cd0b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98a43b64-1007-49e1-a977-4986122757cf","kind":"deadline","title":"Besluit Vlaamse Codex Wonen van 2021, arts. 5.201, 5.202 and 5.206 (aanpassingspremie, versions from 25 April 2022 and 1 January 2021): the premium is applied for only after the adaptation works are carried out, with the model form and copies of the invoices of the eligible works; an applicant may file at most two applications in ten years, not for the same category of works; the agency acknowledges receipt within a month, sends the overview of accepted invoices within three months of the documents, pays within six months, and may ask for additional evidence that the works were carried out; under art. 5.200 it may inspect on site and payment proofs are kept for two years after payment","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-56e2e0692a5638d4e13159b0","versionId":"1446993","versionStart":"2022-04-25","quote":"De aanvraag van de aanpassingspremie wordt ingediend na de uitvoering van de werkzaamheden, vermeld in artikel 5.200. De premie wordt aangevraagd met een modelformulier dat het agentschap op papier en via elektronische weg ter beschikking stelt."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-56e2e0692a5638d4e13159b0","versionId":"1446993","versionStart":"2022-04-25","quote":"De aanvrager kan maximaal twee aanvragen indienen in een periode van tien jaar vanaf de aanvraagdatum van de eerste aanvraag, op voorwaarde dat de aanvragen geen betrekking hebben op dezelfde categorie van werken, vermeld in artikel 5.200, eerste lid."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-56e2e0692a5638d4e13159b0","versionId":"1446993","versionStart":"2022-04-25","quote":"De verhuurder kan de aanvraag niet indienen in de laatste drie jaar van zijn lopende huurovereenkomst met de woonmaatschappij."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-56e2e0692a5638d4e13159b0","versionId":"1446993","versionStart":"2022-04-25","quote":"2° afschriften van de facturen voor de werkzaamheden die conform artikel 5.200 in aanmerking komen;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-5222f89cc173a4b940c73992","versionId":"1412797","versionStart":"2021-01-01","quote":"Het agentschap bezorgt de aanvrager binnen een maand nadat het de aanvraag heeft ontvangen, een ontvangstmelding per brief of via een elektronisch bericht, met vermelding van het verdere verloop van de procedure.\nBinnen drie maanden nadat de aanvrager de documenten, vermeld in artikel 5.201, vierde lid, heeft voorgelegd, bezorgt het agentschap aan de aanvrager het overzicht van de facturen die in aanmerking worden genomen, en van de overige elementen die nuttig zijn voor de berekening van de aanpassingspremie of de beslissing tot weigering."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-5222f89cc173a4b940c73992","versionId":"1412797","versionStart":"2021-01-01","quote":"Het betaalt de aanpassingspremie uit binnen zes maanden nadat de documenten, vermeld in artikel 5.201, vierde lid, voorgelegd zijn."},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-29c985816bdef491cdbf1827","versionId":"1412805","versionStart":"2021-01-01","quote":"Het agentschap kan de aanvrager aanvullende bewijsstukken vragen om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan."},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-21d00fb02717166c79faaa29","versionId":"1412795","versionStart":"2021-01-01","quote":"Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden die de minister daarvoor heeft gesteld en of ze effectief zijn uitgevoerd. De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de aanpassingspremie ter beschikking van het agentschap en legt ze onmiddellijk voor op eenvoudig verzoek van het agentschap."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-cc1cce1d424e11d92169c700","versionId":"1446992","versionStart":"2022-04-25","quote":"2° aanvrager:\na) de bewoner;\nb) de verhuurder;"}],"actor":{"text":"The applicant for the adaptation premium: the occupant or the landlord of the premium dwelling.","evidenceIds":["e9"]},"action":{"text":"Applies for the premium after the works are carried out, with the model form and copies of the invoices of the eligible works, and keeps payment proofs available for the agency.","evidenceIds":["e1","e4","e8"]},"conditions":[{"text":"At most two applications in ten years from the first application date, and not for the same category of works; a landlord cannot apply in the last three years of his lease with the housing company.","evidenceIds":["e2","e3"]},{"text":"The agency may ask for additional evidence that the works were carried out, and may inspect on site whether the works meet the ministerial conditions and were actually carried out.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Application only after the works; acknowledgement within one month of receipt; overview of accepted invoices or refusal within three months of the documents; payment within six months of the documents.","evidenceIds":["e1","e5","e6"]},{"text":"Payment proofs are kept for two years after the premium is paid and shown at once on request.","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…3d1d32f); art. 5.201 is shown in its version from 25 April 2022, arts. 5.200, 5.202 and 5.206 in versions from 1 January 2021, all without end date. Whether the aanpassingspremie is still open to applications on 9 December 2026 was not verified.","The appeal routes of art. 5.202, third to fifth subparagraphs, and the data the agency consults under art. 5.201, last subparagraph, were read but are not part of this proposition. Art. 5.200 is cited as context; it is not assigned to batch P1-107.","The agency addresses these requests to the applicant, not to the contractor: copies of the invoices with the application, additional evidence that the works were carried out, and proof of payment for two years after payment (the ministerial decree of 2019, art. 7, saved as `adaptation-premium-ministerial-decree-2019`, see lk-dd025dbd, adds the original invoices on request). A contractor may be asked by its client for these documents; Flie would keep them as the company's own records, not as proof that a premium is due.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-25","evidenceIds":["e1","e2","e3","e4","e9"],"note":"Start of the archived versions of arts. 5.196 and 5.201 of the Besluit Vlaamse Codex Wonen van 2021, the latest among the quoted articles. Arts. 5.200, 5.202 and 5.206 (payment terms, evidence, inspection) stand in their quoted wording from 1 January 2021. An earlier wording of the application rules may have applied before 25 April 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e37a76e9-f322-467a-ae17-b08807ba8367

- inputSha256: `319c0cf93eb1374fb9a347691996a2eecfad8bc29be71a5ccaf3cb0693ab8718`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context), brussels-lez-decree-2018-consolidated-2026-11/p-c92ddc9bf5e3fe842256af00 (context), brussels-lez-decree-2018-consolidated-2026-11/p-3929148ea663350266c4f04d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-2990ba9189feb9dae10cdd1e (context), brussels-lez-decree-2018-consolidated-2026-11/p-eab78c71211a6557868d0995 (context), brussels-lez-decree-2018-consolidated-2026-11/p-ee7d2ac626062c002db2286e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-6a4d1d8c7aa578680c469931 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e37a76e9-f322-467a-ae17-b08807ba8367","kind":"definition","title":"Brussels LEZ decree of 25 January 2018 art. 5 § 4 (consolidated to 9 July 2026): without prejudice to the correction of § 5, when a vehicle's Euro standard is unknown it is determined on the basis of the date of first registration in accordance with annex 1; the emission standard of a national vehicle is unknown when it is not in the database of the public service in charge of vehicle registration, and that of a foreign vehicle when it is not on the registration certificate","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 wordt de euronorm van een voertuig wanneer deze niet gekend is overeenkomstig het volgende lid, bepaald op basis van de datum van eerste inschrijving van het voertuig, in overeenstemming met bijlage 1.\nDe emissienorm van een nationaal voertuig is niet gekend wanneer dit gegeven niet in de databank van de openbare dienst belast met de inschrijving van de voertuigen is opgenomen. De emissienorm van een buitenlands voertuig is niet gekend wanneer dit gegeven niet op het inschrijvingsbewijs staat."},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"Art. 5.[1 § 1."},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-ee7d2ac626062c002db2286e","quote":"<BESL 2024-03-14/05, art. 7, 009; Inwerkingtreding : 05-04-2024>"}],"actor":{"text":"No actor is named: § 4 is worded in the passive and applies to the vehicle whose Euro standard is unknown.","evidenceIds":["e2"]},"action":{"text":"An unknown Euro standard is determined on the basis of the vehicle's date of first registration, in accordance with annex 1.","evidenceIds":["e2"]},"conditions":[{"text":"Unknown means: for a national vehicle, the standard is not recorded in the database of the public service in charge of vehicle registration; for a foreign vehicle, it is not on the registration certificate.","evidenceIds":["e2"]}],"exceptions":[{"text":"Without prejudice to the derogation of § 5 (correction of the LEZ database on the basis of the certificate of conformity or another accepted document).","evidenceIds":["e2"]}],"timing":[{"text":"Art. 5 in this wording (marked [1 … ]1) comes from the decree of 30 June 2022, art. 3, in force 11 July 2022; the text is consolidated up to 9 July 2026.","evidenceIds":["e3","e4","e1"]}],"limitations":["Successors of lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e: lk-e37a76e9-f322-467a-ae17-b08807ba8367 (determination of an unknown Euro standard, § 4) and lk-90655a58-4fe1-462d-983d-6c21a480df3f (the keeper's correction request, § 5, an exception to § 4).","Annex 1 (Euro standard by date of first registration) is not in the extracted Justel text ('Beeld niet opgenomen om technische redenen'). It is archived as page images in the Gazette of 11 July 2022 (brussels-lez-gazette-2022-07-11) and in a secondary copy of those pages (brussels-lez-annex-1-gazette-2022); the text layer of both is garbled. The decree of 14 March 2024, art. 7 (proposition lk-87dcd732-4c20-456a-a0dc-d63b93e96314) changed one cell of it. docs/legal-sources.md reports that the Dutch and French versions differ for the Euro II lorry row.","All quotations from the decree of 25 January 2018 come from one archived Justel copy, brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…), consolidated up to 9 July 2026 ('tekstbijwerking tot 09-07-2026'). Justel amendment markers such as '[2 … ]2' are part of the quoted text.","The decree of 17 September 2026 (brussels-lez-amendment-2026-09-17, archived) amends the decree of 25 January 2018 in its chapter 21, arts. 29 and 30: art. 29 replaces in art. 1, 2° (definition of Brussel Fiscaliteit) the words 'Gewestelijke Overheidsdienst Brussel Fiscaliteit' by 'het departement Fiscale Diensten van Atlas.brussels', and art. 30 amends art. 7, second paragraph. Under its art. 48 it enters into force on the integration date set by the competent minister or, failing such a decision, on 1 January 2027. Chapter 21 does not amend arts. 5, 6 or 8. Other amendments made after 9 July 2026 were not checked.","Flie must not infer a vehicle's Euro standard itself.","LR5 improvement 2026-12-25: split from the compound record lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e after blind Opus reviews (claude-w25-rev-a and claude-w25-rev-b, final review of package lp-4e532aef85168e43980bbe36 and initial review of package lp-b7ead29ba28f7ff0ef94de2e) found that it joined rules with different actors, triggers or amending acts; this record states only the determination of an unknown Euro standard (art. 5 § 4). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e","evidenceIds":["e2"],"note":"Atomic successor of the compound original: determination of an unknown Euro standard, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-05","evidenceIds":["e3","e2","e5"],"note":"Latest start among the parts used. Art. 5, § 4, has this wording since 11 July 2022 (decree of 30 June 2022, art. 3). Annex 1, on which the method relies, was last changed from 5 April 2024 (decree of 14 March 2024, art. 7), so the rule itself applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (updated to 30 November 2026). The change list names a decree of 17 September 2026 that only amends arts. 1 and 7 (the authority Brussel Fiscaliteit becomes a department of Atlas.brussels, at the latest on 1 January 2027). Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-90655a58-4fe1-462d-983d-6c21a480df3f

- inputSha256: `411bb194c7e6ac5774fae38f0f85c5847028f66b66a528e29597229b83d127e1`
- dependencyDigests: `{"lk-e37a76e9-f322-467a-ae17-b08807ba8367": "319c0cf93eb1374fb9a347691996a2eecfad8bc29be71a5ccaf3cb0693ab8718"}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context), brussels-lez-decree-2018-consolidated-2026-11/p-c92ddc9bf5e3fe842256af00 (context), brussels-lez-decree-2018-consolidated-2026-11/p-3929148ea663350266c4f04d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-2990ba9189feb9dae10cdd1e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90655a58-4fe1-462d-983d-6c21a480df3f","kind":"exception","title":"Brussels LEZ decree of 25 January 2018 art. 5 § 5 (consolidated to 9 July 2026): if the European certificate of conformity or another document accepted by a public body shows another emission standard, category or fuel type of the vehicle than the DIV and/or LEZ database, the keeper of the vehicle can have the emission standard, category or fuel type in the LEZ database corrected with those documents by filing a derogation request with Brussel Fiscaliteit as provided in art. 8, paragraphs 1 to 9","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"5. Indien op basis van het Europese gelijkvormigheidsattest of een ander document aanvaard door een overheidsinstantie, een andere emissienorm, een andere categorie of een ander brandstoftype van het voertuig dan vermeld in de DIV en/of LEZ-databank kan worden aangetoond, kan de houder van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen met behulp van deze documenten door een aanvraag tot afwijking in te dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en met 9."},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5"},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"Art. 5.[1 § 1."}],"actor":{"text":"The keeper (houder) of the vehicle.","evidenceIds":["e2"]},"action":{"text":"May have the emission standard, category or fuel type in the LEZ database corrected with the supporting documents, by filing a derogation request with Brussel Fiscaliteit as provided in art. 8, paragraphs 1 to 9.","evidenceIds":["e2"]},"conditions":[{"text":"The European certificate of conformity or another document accepted by a public body shows another emission standard, category or fuel type than the DIV and/or LEZ database.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 5 in this wording (marked [1 … ]1) comes from the decree of 30 June 2022, art. 3, in force 11 July 2022; the text is consolidated up to 9 July 2026.","evidenceIds":["e4","e5","e1"]}],"limitations":["Successors of lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e: lk-e37a76e9-f322-467a-ae17-b08807ba8367 (determination of an unknown Euro standard, § 4) and lk-90655a58-4fe1-462d-983d-6c21a480df3f (the keeper's correction request, § 5, an exception to § 4).","The art. 8 procedure is stated in the successors of lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee: lk-0e109133-60be-467e-acc4-311aaf612c7a (filing), lk-29bdf983-193c-40df-b0f2-19f0f3b24cde (decision term), lk-6693ce8b-7e54-42a5-a7f9-6f165045c211 (fine until a final decision), lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd (appeal), lk-912f07ab-631d-4408-8d1a-902465e68cd0 (validity and renewal) and lk-516a2659-947d-49de-aeef-3ba7c7f3cbff (reporting). Art. 8, first paragraph, names the art. 5 § 2 categories for which a prior electronic request is required; how that list applies to a § 5 correction is not stated.","All quotations from the decree of 25 January 2018 come from one archived Justel copy, brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…), consolidated up to 9 July 2026 ('tekstbijwerking tot 09-07-2026'). Justel amendment markers such as '[2 … ]2' are part of the quoted text.","The decree of 17 September 2026 (brussels-lez-amendment-2026-09-17, archived) amends the decree of 25 January 2018 in its chapter 21, arts. 29 and 30: art. 29 replaces in art. 1, 2° (definition of Brussel Fiscaliteit) the words 'Gewestelijke Overheidsdienst Brussel Fiscaliteit' by 'het departement Fiscale Diensten van Atlas.brussels', and art. 30 amends art. 7, second paragraph. Under its art. 48 it enters into force on the integration date set by the competent minister or, failing such a decision, on 1 January 2027. Chapter 21 does not amend arts. 5, 6 or 8. Other amendments made after 9 July 2026 were not checked.","A company could keep the certificate of conformity with the vehicle record so the office can request a correction; Flie must not infer the Euro standard itself.","LR5 improvement 2026-12-25: split from the compound record lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e after blind Opus reviews (claude-w25-rev-a and claude-w25-rev-b, final review of package lp-4e532aef85168e43980bbe36 and initial review of package lp-b7ead29ba28f7ff0ef94de2e) found that it joined rules with different actors, triggers or amending acts; this record states only the keeper's request to correct the LEZ database (art. 5 § 5). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e","evidenceIds":["e2"],"note":"Atomic successor of the compound original: the keeper's correction request, from the same archived text."},{"type":"EXCEPTION_TO","target":"lk-e37a76e9-f322-467a-ae17-b08807ba8367","evidenceIds":["e3"],"note":"Art. 5 § 4 applies 'without prejudice to the derogation referred to in paragraph 5'."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e4","e2"],"note":"The note in the consolidated text says that art. 3 of the decree of 30 June 2022, which replaced art. 5, entered into force on 11 July 2022. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (updated to 30 November 2026). The change list names a decree of 17 September 2026 that only amends arts. 1 and 7 (the authority Brussel Fiscaliteit becomes a department of Atlas.brussels, at the latest on 1 January 2027). Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8

- inputSha256: `a9d0a6f7658728f2773d350d58389beaf13a70b07157dd941ca4d00516a1b3a2`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (context), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-4a2d2913cc3af35b2a46166a (context), brussels-lez-gazette-2022-07-11/p-fdbd9a0101ac056454001b02 (context), brussels-lez-gazette-2022-07-11/p-e0a32375f48ff0e21d6e0137 (cited), brussels-lez-gazette-2022-07-11/p-51296c12a5d7292f03f9eb8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8","kind":"threshold","title":"Brussels LEZ decree of 25 January 2018 art. 6 § 2, first paragraph (consolidated to 9 July 2026): an LEZ day pass can be bought and used at most 8 times per calendar year by the number plate concerned, and at most 24 times per calendar year from 15 July 2022; a calendar year runs from 1 January to 31 December","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"2 De LEZ-dagpas kan maximaal 8 keer per kalenderjaar aangekocht en gebruikt worden door de betrokken nummerplaat [2 en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022]2. Een kalenderjaar loopt steeds van 1 januari en eindigt op 31 december."},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"(2)<BESL 2022-06-30/02, art. 4, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e4","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e0a32375f48ff0e21d6e0137","quote":"aangevuld met de woorden “en maximaal 24 keer per"}],"actor":{"text":"The number plate for which LEZ day passes are bought and used.","evidenceIds":["e2"]},"action":{"text":"At most 8 day passes per calendar year can be bought and used for the number plate concerned, and at most 24 per calendar year from 15 July 2022.","evidenceIds":["e2","e4"]},"timing":[{"text":"A calendar year always runs from 1 January to 31 December.","evidenceIds":["e2"]},{"text":"The words on 24 passes from 15 July 2022 were added by the decree of 30 June 2022, art. 4, in force 11 July 2022; the text is consolidated up to 9 July 2026.","evidenceIds":["e2","e3","e4","e1"]}],"quantities":[{"text":"Maximum 8 passes per calendar year per number plate; maximum 24 per calendar year from 15 July 2022.","evidenceIds":["e2","e4"]}],"limitations":["Successors of lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a: lk-fb3fb308-4736-4574-9e61-cdf10a6faad0 (definition, eligibility and validity), lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8 (yearly maximum per number plate), lk-563f7a9f-9df8-4dba-964e-b623db4183f5 (online purchase, application data, fee and electronic payment) and lk-0095941f-cbac-4598-963b-b17edfa3687c (no refund, no change of date). The purchase deadline of art. 6 § 3, second paragraph (before entering the zone; if that was impossible, at the latest on the fifth day after; on the spot at a mobile check) is not restated in a successor because the ACTIVE record lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2 already states it from the amending decree of 14 March 2024.","The decree of 30 June 2022, art. 4, 1° (Gazette of 11 July 2022, archived as brussels-lez-gazette-2022-07-11) completes the sentence on 8 passes with the words 'en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022' and does not delete the 8-pass words. Reading 24 as the yearly maximum from 15 July 2022 follows those words; how the 8-pass words still apply (for example to passes used in 2022 before 15 July) is not stated and stays unknown.","All quotations from the decree of 25 January 2018 come from one archived Justel copy, brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…), consolidated up to 9 July 2026 ('tekstbijwerking tot 09-07-2026'). Justel amendment markers such as '[2 … ]2' are part of the quoted text.","The decree of 17 September 2026 (brussels-lez-amendment-2026-09-17, archived) amends the decree of 25 January 2018 in its chapter 21, arts. 29 and 30: art. 29 replaces in art. 1, 2° (definition of Brussel Fiscaliteit) the words 'Gewestelijke Overheidsdienst Brussel Fiscaliteit' by 'het departement Fiscale Diensten van Atlas.brussels', and art. 30 amends art. 7, second paragraph. Under its art. 48 it enters into force on the integration date set by the competent minister or, failing such a decision, on 1 January 2027. Chapter 21 does not amend arts. 5, 6 or 8. Other amendments made after 9 July 2026 were not checked.","LR5 improvement 2026-12-25: split from the compound record lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a after blind Opus reviews (claude-w25-rev-a and claude-w25-rev-b, final review of package lp-4e532aef85168e43980bbe36 and initial review of package lp-b7ead29ba28f7ff0ef94de2e) found that it joined rules with different actors, triggers or amending acts; this record states only the yearly maximum of day passes per number plate (art. 6 § 2, first paragraph). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a","evidenceIds":["e2"],"note":"Atomic successor of the compound original: the yearly maximum per number plate, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-15","evidenceIds":["e2","e3","e4"],"note":"The maximum of 24 passes applies from 15 July 2022, as the text itself says. The words were added by art. 4 of the decree of 30 June 2022, in force on 11 July 2022. Before 15 July 2022 the maximum was 8 a year."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (updated to 30 November 2026). The change list names a decree of 17 September 2026 that only amends arts. 1 and 7 (the authority Brussel Fiscaliteit becomes a department of Atlas.brussels, at the latest on 1 January 2027). Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-563f7a9f-9df8-4dba-964e-b623db4183f5

- inputSha256: `9e225c200ad05113bb8feaa2e8d64fc59f2003ddcf957bf80c1db09bca4d494f`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (context), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-4a2d2913cc3af35b2a46166a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-563f7a9f-9df8-4dba-964e-b623db4183f5","kind":"financial","title":"Brussels LEZ decree of 25 January 2018 art. 6 § 2, second paragraph, and § 4 (consolidated to 9 July 2026): an LEZ day pass can only be bought online; the application must state at least the number plate, type, Euro standard, make, country of registration, date of first registration and fuel of the vehicle and the applicant's identity; the fee is 20 EUR for categories L1 to L7, 50 EUR for N2 and N3 and 35 EUR for all other vehicles, paid by electronic means","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"Bij de aanvraag van een LEZ-dagpas moeten minstens de onderstaande gegevens worden vermeld:\n1° de nummerplaat van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n2° het type van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n3° de euronorm van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n4° het merk van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n5° land van inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n6° datum van eerste inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n7° de brandstof van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n8° identiteit van de aanvrager."},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"4 [2 Het retributietarief wordt vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die vallen onder categorie N2 en N3 en op 35 EUR voor alle andere betrokken voertuigen]2. De LEZ-dagpas kan uitsluitend online worden aangekocht. De betaling van het retributietarief moet via elektronische betaalwijze."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"(2)<BESL 2022-06-30/02, art. 4, 008; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"The applicant buying an LEZ day pass.","evidenceIds":["e2"]},"action":{"text":"Buys the day pass online, states at least the listed data in the application and pays the fee by electronic means.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The application states at least: number plate, vehicle type, Euro standard, make, country of registration, date of first registration and fuel of the vehicle, and the applicant's identity.","evidenceIds":["e2"]}],"timing":[{"text":"Fee wording from the decree of 30 June 2022, art. 4, in force 11 July 2022; the text is consolidated up to 9 July 2026.","evidenceIds":["e3","e4","e1"]}],"quantities":[{"text":"Fee: 20 EUR for categories L1 to L7, 50 EUR for N2 and N3, 35 EUR for all other vehicles concerned.","evidenceIds":["e3"]}],"limitations":["Successors of lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a: lk-fb3fb308-4736-4574-9e61-cdf10a6faad0 (definition, eligibility and validity), lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8 (yearly maximum per number plate), lk-563f7a9f-9df8-4dba-964e-b623db4183f5 (online purchase, application data, fee and electronic payment) and lk-0095941f-cbac-4598-963b-b17edfa3687c (no refund, no change of date). The purchase deadline of art. 6 § 3, second paragraph (before entering the zone; if that was impossible, at the latest on the fifth day after; on the spot at a mobile check) is not restated in a successor because the ACTIVE record lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2 already states it from the amending decree of 14 March 2024.","All quotations from the decree of 25 January 2018 come from one archived Justel copy, brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…), consolidated up to 9 July 2026 ('tekstbijwerking tot 09-07-2026'). Justel amendment markers such as '[2 … ]2' are part of the quoted text.","The decree of 17 September 2026 (brussels-lez-amendment-2026-09-17, archived) amends the decree of 25 January 2018 in its chapter 21, arts. 29 and 30: art. 29 replaces in art. 1, 2° (definition of Brussel Fiscaliteit) the words 'Gewestelijke Overheidsdienst Brussel Fiscaliteit' by 'het departement Fiscale Diensten van Atlas.brussels', and art. 30 amends art. 7, second paragraph. Under its art. 48 it enters into force on the integration date set by the competent minister or, failing such a decision, on 1 January 2027. Chapter 21 does not amend arts. 5, 6 or 8. Other amendments made after 9 July 2026 were not checked.","The vehicle categories are defined in art. 1, 10° and 11° by reference to the royal decrees of 15 March 1968 and 10 October 1974; those definitions are not quoted here. Fees can change; check the current text before showing amounts.","LR5 improvement 2026-12-25: split from the compound record lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a after blind Opus reviews (claude-w25-rev-a and claude-w25-rev-b, final review of package lp-4e532aef85168e43980bbe36 and initial review of package lp-b7ead29ba28f7ff0ef94de2e) found that it joined rules with different actors, triggers or amending acts; this record states only the purchase channel, the application data, the fee and the payment method (art. 6 § 2, second paragraph, and § 4). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a","evidenceIds":["e2","e3"],"note":"Atomic successor of the compound original: purchase channel, application data, fee and payment, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e4","e3"],"note":"Latest start among the parts: the fees of art. 6, § 4, come from art. 4 of the decree of 30 June 2022, in force on 11 July 2022. The other parts of art. 6 are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (updated to 30 November 2026). The change list names a decree of 17 September 2026 that only amends arts. 1 and 7 (the authority Brussel Fiscaliteit becomes a department of Atlas.brussels, at the latest on 1 January 2027). Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fb3fb308-4736-4574-9e61-cdf10a6faad0

- inputSha256: `dbb25c4390bd7fc6579100b4344f4bf3babc8c3d63fcd5a50df3e90e38a2f504`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (context), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-4a2d2913cc3af35b2a46166a (context), brussels-lez-decree-2018-consolidated-2026-11/p-b40343b9edc2fcfa3c93f431 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb3fb308-4736-4574-9e61-cdf10a6faad0","kind":"exception","title":"Brussels LEZ decree of 25 January 2018 arts. 1, 18° and 6 §§ 1 and 3 (consolidated to 9 July 2026): every motor vehicle qualifies for an LEZ day pass, a paid permission giving one specific motor vehicle access to the low-emission zone; the pass is valid after payment of the fee and gives access on the calendar day for which it was bought until 6.00 on the next calendar day, and it counts as paid once the payment institution used confirms that the fee will be executed","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"18° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;"},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"1 Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"De LEZ-dagpas is geldig na betaling van het retributietarief bedoeld in § 4 van dit artikel en geeft aan het motorvoertuig waarvoor de LEZ-dagpas werd aangeschaft het recht op toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien."},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"De LEZ-dagpas wordt geacht betaald te zijn nadat de gebruikte betalingsinstantie bevestigt dat het retributietarief zoals bepaald in § 4 van dit artikel zal uitgevoerd worden."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"(NOTA : Inwerkingtreding van artikel 6 vastgesteld op 01-10-2018"},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-a4a349373cc0624f3992e882","quote":"(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"Any motor vehicle, through the person who buys the day pass for it: all motor vehicles qualify for an LEZ day pass.","evidenceIds":["e3"]},"action":{"text":"With a paid day pass, the specific motor vehicle for which it was bought has access to the low-emission zone on the calendar day for which the pass was bought, until 6.00 on the next calendar day.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The pass is valid only after payment of the fee of art. 6 § 4; it is deemed paid once the payment institution used confirms that the fee will be executed.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Valid on the calendar day for which it was bought until 6.00 on the following calendar day.","evidenceIds":["e2","e4"]},{"text":"Art. 6 entered into force on 1 October 2018; the text is consolidated up to 9 July 2026.","evidenceIds":["e6","e1"]}],"limitations":["Successors of lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a: lk-fb3fb308-4736-4574-9e61-cdf10a6faad0 (definition, eligibility and validity), lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8 (yearly maximum per number plate), lk-563f7a9f-9df8-4dba-964e-b623db4183f5 (online purchase, application data, fee and electronic payment) and lk-0095941f-cbac-4598-963b-b17edfa3687c (no refund, no change of date). The purchase deadline of art. 6 § 3, second paragraph (before entering the zone; if that was impossible, at the latest on the fifth day after; on the spot at a mobile check) is not restated in a successor because the ACTIVE record lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2 already states it from the amending decree of 14 March 2024.","All quotations from the decree of 25 January 2018 come from one archived Justel copy, brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…), consolidated up to 9 July 2026 ('tekstbijwerking tot 09-07-2026'). Justel amendment markers such as '[2 … ]2' are part of the quoted text.","The decree of 17 September 2026 (brussels-lez-amendment-2026-09-17, archived) amends the decree of 25 January 2018 in its chapter 21, arts. 29 and 30: art. 29 replaces in art. 1, 2° (definition of Brussel Fiscaliteit) the words 'Gewestelijke Overheidsdienst Brussel Fiscaliteit' by 'het departement Fiscale Diensten van Atlas.brussels', and art. 30 amends art. 7, second paragraph. Under its art. 48 it enters into force on the integration date set by the competent minister or, failing such a decision, on 1 January 2027. Chapter 21 does not amend arts. 5, 6 or 8. Other amendments made after 9 July 2026 were not checked.","In practice a day pass matters for a vehicle that does not meet the access criteria of art. 5; that is an inference, the text itself makes every motor vehicle eligible.","LR5 improvement 2026-12-25: split from the compound record lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a after blind Opus reviews (claude-w25-rev-a and claude-w25-rev-b, final review of package lp-4e532aef85168e43980bbe36 and initial review of package lp-b7ead29ba28f7ff0ef94de2e) found that it joined rules with different actors, triggers or amending acts; this record states only the definition of the day pass, its eligibility and its validity (arts. 1, 18°, 6 §§ 1 and 3, first and third paragraphs). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a","evidenceIds":["e2","e3","e4"],"note":"Atomic successor of the compound original: definition, eligibility and validity of the day pass, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e6","e7"],"note":"Latest start among the parts: art. 1, with the definition of the day pass, was replaced from 11 July 2022 (decree of 30 June 2022, art. 1). Art. 6 itself entered into force on 1 October 2018, so the day pass is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (updated to 30 November 2026). The change list names a decree of 17 September 2026 that only amends arts. 1 and 7 (the authority Brussel Fiscaliteit becomes a department of Atlas.brussels, at the latest on 1 January 2027). Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2

- inputSha256: `e92435b832d9e505993e3ee9af0b500df2c78d98abbe21ff46b5004b9abd64af`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2024-03-14/p-80e4e4c9ebcd1f962c981f24 (context), brussels-lez-decree-2024-03-14/p-0299c0c237396fbf7972cccb (cited), brussels-lez-decree-2024-03-14/p-dada938609ad70edf55137ef (context), brussels-lez-decree-2024-03-14/p-c13bde9c0a7aff6b697be2ae (context), brussels-lez-decree-2024-03-14/p-1ded4343fc036942bf8fe52d (cited), brussels-lez-decree-2024-03-14/p-ae8186a4b17ef6f709f88d4b (context), brussels-lez-decree-2024-03-14/p-e51683e78c4cf5b158892870 (context), brussels-lez-decree-2024-03-14/p-e503f007db3deec9a824c91f (cited), brussels-lez-decree-2024-03-14/p-0236988158e4bc22d4716474 (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (context), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-4a2d2913cc3af35b2a46166a (context), brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2","kind":"deadline","title":"Brussels LEZ decree of 25 January 2018, art. 6 § 3, second paragraph, as replaced by art. 4 of the decree of 14 March 2024 (in force on publication, 26 March 2024): an LEZ day pass must be bought before the vehicle drives into the low-emission zone; if the driver could not buy it in advance, it can still be bought at the latest on the fifth day after the day the vehicle drove in the zone; if the vehicle is stopped by a mobile check, the regularisation takes place on the spot","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt."},{"id":"e2","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed."},{"id":"e3","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen"},{"id":"e4","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."},{"id":"e5","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad."},{"id":"e6","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-e503f007db3deec9a824c91f","quote":"Publicatie: 26 maart 2024"},{"id":"e7","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Art. 4. In artikel 6, § 3 van hetzelfde besluit, wordt het tweede lid vervangen als volgt:"},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"[3 Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt."},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"}],"actor":{"text":"Driver of the vehicle for which a LEZ day pass is required.","evidenceIds":["e1","e3"]},"action":{"text":"Purchase the required day pass before driving into the zone.","evidenceIds":["e1","e8","e9"]},"conditions":[{"text":"If prior purchase was impossible, the amendment allows late purchase.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If stopped by mobile control, regularise on the spot.","evidenceIds":["e4"]}],"timing":[{"text":"Normally before entry; conditional late purchase by the fifth day following the day of entry.","evidenceIds":["e1","e2","e3"]},{"text":"Article 4 takes effect on publication, indicated as 26 March 2024 in the archive.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-0b68fdb1c90f27f68e4a88e850abf430; archived Brussels decree of 14 March 2024, NUMAC 2024002730, amending the LEZ decree of 25 January 2018. Verify authentic publication, current consolidated wording, later amendments and applicable exceptions before using this proposition.","No executable rule. Empty collections do not imply absence.","The consolidated text of the decree of 25 January 2018 (brussels-lez-decree-2018-consolidated-2026-11, consolidated to 9 July 2026) contains this wording as art. 6 § 3, second paragraph, marked [3 … ]3. The other day-pass rules of art. 6 are stated in lk-fb3fb308-4736-4574-9e61-cdf10a6faad0 (definition, eligibility, validity), lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8 (yearly maximum), lk-563f7a9f-9df8-4dba-964e-b623db4183f5 (purchase, data, fee) and lk-0095941f-cbac-4598-963b-b17edfa3687c (no refund); none of them states this deadline. lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, which also stated it, is SPLIT into those records.","LR5 improvement 2026-12-25: kept as the only ACTIVE record of the purchase deadline of art. 6 § 3, second paragraph; the title now names the article and the amending decree, and the consolidated wording is cited. Quotations re-read against the archived texts.","Check eligibility, price, yearly pass limits and current payment channels separately. Do not treat the five-day period as an unconditional grace period."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-26","evidenceIds":["e5","e6","e7"],"note":"Art. 4 of the decree of 14 March 2024 entered into force on the day of its publication, 26 March 2024. An earlier wording of the purchase deadline applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (updated to 30 November 2026). The change list names a decree of 17 September 2026 that only amends arts. 1 and 7 (the authority Brussel Fiscaliteit becomes a department of Atlas.brussels, at the latest on 1 January 2027). Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-217578b3-e045-48bf-97e7-d291f2fd60dd

- inputSha256: `487dd0ba8f56a09ef681a3cb1f5f7dd9185fbfca3bdef3984633448d075e40e7`
- dependencyDigests: `{"lk-027670f8-8353-4067-81e2-4f9016623cfd": "6f8ff57908f883c1c4a78c6918911b450530c432800c72d9e4ef6aed9c3b9fc8", "lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2": "919ba700c9fa56514f1817edbbd61ade254c4f2b670636b07b84d0995da6ce75", "lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0": "1485226dcde491db3f2ed3abaa65711596684ce6b3558f9edc705bbceee29f21"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b4b4352cffcf2d6be29d10a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-49bf503d2da41f35070c11a9 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (cited), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-217578b3-e045-48bf-97e7-d291f2fd60dd","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 64, § 3 (in force since 1 October 2019): the mayor may allow work outside the working hours set by the Government under § 2; the verzoeker (art. 2, 6°: any person who intends to carry out, carries out or has carried out the worksite, or for whose account it is carried out, so the executing contractor as well as its client) must then state the site-related reasons on which the exception request rests and post the mayor's decision granting the exception on site, visibly and legibly, at the latest on the first day of the permission and throughout it; the mayor's exception is not the only route outside the standard hours (decree of 4 April 2019, art. 39, §§ 3 and 4: urgency, or express permission in the execution permit)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;\n- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"In dit kader, dient de verzoeker :"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :\n1° En cas d'urgence;\n2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires."},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents."},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e12","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"}],"actor":{"text":"The verzoeker (French 'impétrant'), defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'): this covers the contractor that carries out the works as well as the person for whose account they are carried out. The duty to state the reasons by its nature falls on the verzoeker that files the exception request; the duty to post the mayor's decision on site binds the verzoeker of the worksite, and all persons who are verzoeker on the same worksite are jointly liable for the Book III duties (art. 55). On a coordinated worksite art. 54 would put the duty on the lead verzoeker (a coordinated verzoeker being one that takes part in a coordination procedure, art. 2, 7°), but the coordination title is not yet in force.","evidenceIds":["e3","e11","e12","e5","e6","e8"]},"action":{"text":"State the reasons connected with the worksite that ground the exception request, and post the mayor's decision granting the exception on site, visibly and legibly.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Trigger: the applicant seeks a mayor's exception allowing work outside the working hours set under § 2 (art. 39, §§ 1 and 2 of the decree of 4 April 2019: general hours in lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0, tunnel and tram-line hours in lk-027670f8-8353-4067-81e2-4f9016623cfd). The duty applies only to this route: the decree also allows work 24 hours a day in an emergency or where the execution permit expressly allows it after finding that night work will not cause noise or vibration nuisance (art. 39, § 3), and wider hours for pile driving, debris crushing and jackhammers where the permit expressly allows them (art. 39, § 4, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2); those routes do not require a mayor's exception under this article.","evidenceIds":["e1","e9","e10"]},{"text":"Scope: art. 53 excludes from Book III, unless stated otherwise, worksites exempt from both the execution permit and particular execution conditions; § 3 contains no contrary statement.","evidenceIds":["e4"]}],"timing":[{"text":"The decision is posted at the latest on the day the permission starts and stays posted for its whole duration.","evidenceIds":["e2"]},{"text":"In force since 1 October 2019 (decree of 4 April 2019, art. 49, § 1); art. 64 is not among the deferred provisions.","evidenceIds":["e7"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…); Justel records no amendments and no text update; the French text is not archived. Implementing rules read in the archived French text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…).","Entry into force: art. 49, § 1 of the decree of 4 April 2019 (passage p-3545b53a685f09a3a77e9b16; lk-13e180eb-6e26-4309-a46a-b70024a7049e) puts the ordinance in force on 1 October 2019 except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph and part of art. 91, which take effect on a date still to be set; the Justel note under art. 95 repeats this. Art. 64 is not among those exceptions. Later amendments were not found in the archive.","Scope: art. 53 makes Book III inapplicable, unless stated otherwise, to worksites exempt from both the execution permit and particular execution conditions (the exemptions are in arts. 10 and 24 of the decree of 4 April 2019, lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1 and lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32). Art. 54 puts the applicant's Book III duties on a coordinated worksite on the lead applicant, but Book II title 4 on coordination has not entered into force under art. 49, § 1, 1° of the decree; art. 55 makes all applicants on the same worksite jointly liable.","The ordinance does not say how the mayor's exception is requested or decided, nor what happens if the decision is not posted; no administrative fine in art. 81 names art. 64, § 3 (art. 81, § 2, 4° concerns the working hours referred to in § 1, lk-cf434c02-6499-45eb-a250-046101bf72c4).","The duty to limit the duration of the works within the authorised hours (§ 1) is in lk-4417537f-e4be-4711-af21-026b962bd593.","A site record could hold a copy of the mayor's decision and its period and remind the crew to post it; it does not replace the posted original.","LR5 improvement 2026-12-16: split from lk-00ffdbce-0c60-4c7d-9d96-baedf8418f8e after a blind Opus review (run-lr5-opus-w21-03e4-b) found it compound and found that its condition presented the mayor's exception as the only way to work outside the hours; the art. 39, §§ 3 and 4 routes of the decree of 4 April 2019, the art. 53 scope and the art. 54 lead-applicant rule were added from the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON relationship pointed at lk-693a8863-ce46-49c4-9dde-6b2e21179182 (art. 39 of the decree of 4 April 2019), which has been split; it is replaced by DEPENDS_ON relationships to its successors lk-f555abba (§ 1 with § 3), lk-027670f8 (§ 2 with § 3) and lk-383a5e77 (§ 4), and conditions[0] names them. Art. 64 of the ordinance and art. 39 of the decree were re-read in the archived texts; no other change.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the title and actor now state the actor under that definition (with art. 2, 7°, art. 54 and art. 55); no other change.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-00ffdbce-0c60-4c7d-9d96-baedf8418f8e","evidenceIds":["e1","e2"],"note":"Atomic successor holding art. 64, § 3 (mayor's exception, reasons and posting duty)."},{"type":"DEPENDS_ON","target":"lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0","evidenceIds":["e1","e9"],"note":"The exception is measured against the working hours set under § 2; for works other than tunnel and tram-line works those are the hours of art. 39, § 1 of the decree of 4 April 2019 (with the § 3 routes), recorded in lk-f555abba (successor of the split lk-693a8863)."},{"type":"DEPENDS_ON","target":"lk-027670f8-8353-4067-81e2-4f9016623cfd","evidenceIds":["e1","e9"],"note":"For tunnel and open-air tram-line works the hours set under § 2 are those of art. 39, § 2 of the decree (with the § 3 routes), recorded in lk-027670f8 (successor of the split lk-693a8863)."},{"type":"DEPENDS_ON","target":"lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2","evidenceIds":["e10"],"note":"The art. 39, § 4 route for pile driving, debris crushing and jackhammers named in conditions[0] is recorded in lk-383a5e77 (successor of the split lk-693a8863)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e7","e8","e13"],"note":"Art. 49 of the decree of 4 April 2019 brought the ordinance into force on 1 October 2019, with exceptions that do not include art. 64. The decree with the working hours started on the same day, but art. 39, § 1, 1° and 2°, a), only on 1 December 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6

- inputSha256: `dcd9887e97a8cee360f8648a1a85e89168e6a5ffc9e2fc4d0926e8bdc502e58c`
- dependencyDigests: `{"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4": "21819d9528987ca27617e027b14c199afd8d80c253bdc17943b72f13779d03db"}`
- passages: flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (context), flemish-permit-decree-2014/p-ce3621ff4b2c0a36eec7c686 (context), flemish-permit-decree-2014/p-20818f5d529b7a4d6e4fe6bc (cited), flemish-permit-decree-2014/p-d404a2c2e05d2279ac855364 (cited), flemish-permit-decree-2014/p-2c38e20ce50ebd8c9651c9ae (context), flemish-permit-government-decree-2015/p-8671cdd393691dcf5bedd2f9 (context), flemish-permit-government-decree-2015/p-b2b305f72801aa9e877a501e (cited), flemish-permit-government-decree-2015/p-953d71056089535ed79a5b0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 11 (version from 23 October 2020): subject to art. 17, §§ 3 and 4, of the Environmental Permit Decree (no simplified procedure where the application must include an environmental impact report, a safety report or an appropriate assessment, or where a municipal council decision on a municipal road is required under art. 31), the simplified permit procedure applies to limited changes of classified installations (art. 12), to classified installations consisting only of temporary installations or activities (DABM art. 5.1.1, 11°) and changes to them, to installations that became permit-bound through a change of the classification list, to changes adding only a class 3 rubric, to extensions consisting only of temporary installations, to projects of urban-planning works listed in art. 13, to retail projects of at most 20,000 m² net sales area, to vegetation changes, and to mixed projects meeting the cumulative conditions of art. 14","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;\nb) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;\nc) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;\nd) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;\ne) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-20818f5d529b7a4d6e4fe6bc","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:\n1° een milieueffectrapport;\n2° een veiligheidsrapport;\n3° een passende beoordeling"},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-d404a2c2e05d2279ac855364","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"3° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige kleinhandelsactiviteiten met een netto handelsoppervlakte van maximaal 20.000 vierkante meter;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"4° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige wijzigingen van de vegetatie als vermeld in artikel 9bis, § 7, en artikel 13, § 4 en § 5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b2b305f72801aa9e877a501e","versionId":"1336762","versionStart":"2018-08-01","quote":"Voor vergunningsaanvragen voor projecten of voor veranderingen aan projecten die minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, omvatten, is de vereenvoudigde vergunningsprocedure van toepassing als voldaan is aan al de volgende voorwaarden :\n1° de vergunningsplichtige exploitatie valt onder de toepassing van artikel 11, 1°, a), b) en d);\n2° de stedenbouwkundige handelingen vallen onder de toepassing van artikel 13.\n3° de kleinhandelsactiviteiten vallen onder de toepassing van artikel 11, 3° ;\n4° de vegetatiewijzigingen vallen onder de toepassing van artikel 11, 4°."}],"actor":{"text":"Permit applicant and competent authority for an environmental permit application in Flanders.","evidenceIds":["e1"]},"action":{"text":"Apply the simplified permit procedure to the listed categories of applications instead of the ordinary procedure.","evidenceIds":["e1"]},"conditions":[{"text":"For projects only about the operation of classified installations: limited changes (art. 12), installations consisting only of temporary installations or activities and changes to them, installations that became subject to a permit through a change of the classification list, changes adding only a class 3 rubric, and extensions consisting only of temporary installations.","evidenceIds":["e2"]},{"text":"For projects only about urban-planning works, parcelling of land or adjusting a parcelling permit: the projects listed in art. 13 or changes to them.","evidenceIds":["e3"]},{"text":"For projects only about permit-bound retail activities: a net sales area of at most 20,000 m² (point 3°).","evidenceIds":["e7"]},{"text":"For projects only about permit-bound vegetation changes under arts. 9bis, § 7, and 13, §§ 4 and 5, of the nature conservation decree of 21 October 1997 (point 4°).","evidenceIds":["e8"]},{"text":"For projects combining at least two permit duties of art. 5, 1°, of the decree of 25 April 2014: the projects listed in art. 14 or changes to them (point 5°). Art. 14 (version from 1 August 2018) applies the simplified procedure only if every component meets its own criterion: the operation falls under art. 11, 1°, a), b) and d), the urban-planning works under art. 13, the retail activities under art. 11, 3°, and the vegetation changes under art. 11, 4°.","evidenceIds":["e4","e9"]}],"exceptions":[{"text":"Art. 17, § 3, of the decree of 25 April 2014: the simplified procedure does not apply to projects whose application must include at least one of an environmental impact report, a safety report or an appropriate assessment.","evidenceIds":["e1","e5"]},{"text":"Art. 17, § 4, of the decree of 25 April 2014: the simplified procedure does not apply to projects for which a municipal council decision on the construction, change, relocation or abolition of a municipal road is required under art. 31.","evidenceIds":["e1","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 11 is shown in its version from 23 October 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 17 of the decree of 25 April 2014 was read in its version from 1 September 2019 (Codex version 1382418, the only version of that article in the archive); the § 3, 3°, quote stops before the reference to art. 36ter, § 3, of the nature conservation decree. Art. 14 of this decree was read in its version from 1 August 2018. DABM art. 5.1.1, 11° (definition of temporary installations), art. 31 of the decree of 25 April 2014 and arts. 12 and 13 of this decree are not restated here.","LR5 improvement 2026-12-25: the art. 17, §§ 3 and 4, exclusions are now quoted from the archived decree of 25 April 2014 and stated as exceptions, points 3° and 4° of art. 11 and the cumulative conditions of art. 14 are stated, and a DEPENDS_ON relationship to lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4 (art. 17, §§ 2 to 4) is added.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4","evidenceIds":["e1","e5","e6"],"note":"Art. 11 applies the simplified procedure in accordance with art. 17, § 2, and subject to art. 17, §§ 3 and 4, of the decree of 25 April 2014, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-10-23","evidenceIds":["e1","e2","e3","e4","e7","e8","e5","e6","e9"],"note":"Start of the archived Codex Vlaanderen version of art. 11 of the Flemish government decree of 27 November 2015, the latest start among the quoted parts. Art. 17 of the decree of 25 April 2014 is archived from 1 September 2019 and art. 14 of the government decree from 1 August 2018. An earlier wording of art. 11 may have applied before this date. Whether the amending decree had a rule for applications already filed on that day was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of art. 11 shows no end date. The archive already holds an adopted successor of art. 17 of the decree of 25 April 2014 whose start date is still to be set by the Flemish Government; check this record again when that date is fixed. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5

- inputSha256: `0397672267b386e0237f18624a772cc3cbfac78a8feba799d79b35acc81bd625`
- dependencyDigests: `{"lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07": "d725c01ca42de0a8458dfa4875d320db991b330c954a29aa4c6c9ba939b190a1"}`
- passages: flemish-vlarem-ii-1995/p-572f98e7f93f53e03073c68a (cited), flemish-vlarem-ii-1995/p-b9f61c82ddf76f187b9da439 (cited), flemish-vlarem-ii-1995/p-c2299fb3f49a03d011abafa7 (cited), flemish-vlarem-ii-1995/p-0757740560e4a7619726e12c (context), flemish-vlarem-ii-1995/p-9cb6be9a58efa360ed48daf1 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-vlarem-ii-1995/p-74a5f7c63978ac49c1dd2210 (context), flemish-vlarem-ii-1995/p-6ed2c2c1a5ff86665f3982d6 (cited), flemish-vlarem-ii-1995/p-2f725a91dfe35a4f57c26d2e (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5","kind":"obligation","title":"Flemish VLAREM II art. 5.6.1.1.7 (storage of flammable liquids, rubric 6.4): the operator of a class 1 installation keeps a register or alternative information carrier with at least the nature and quantities of the stored flammable liquids, kept so that the quantities present can be determined at any moment, and holds it on site for the supervisor for at least one month","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9f61c82ddf76f187b9da439","versionStart":"2015-06-01","quote":"§1. De exploitant van een inrichting, die ingedeeld is in klasse 1, houdt een register of een alternatieve informatiedrager bij waarin ten minste de aard en de hoeveelheden van de opgeslagen brandbare vloeistoffen worden vermeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9f61c82ddf76f187b9da439","versionStart":"2015-06-01","quote":"Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de in het bedrijf aanwezige hoeveelheden brandbare vloeistoffen te bepalen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2299fb3f49a03d011abafa7","versionStart":"2015-06-01","quote":"§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-572f98e7f93f53e03073c68a","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.7. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6ed2c2c1a5ff86665f3982d6","versionStart":"2017-02-23","quote":"De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6ed2c2c1a5ff86665f3982d6","versionStart":"2017-02-23","quote":"ART. 4.1.4.2. (vanaf 2017-02-23)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a class 1 installation storing flammable liquids.","evidenceIds":["e1","e4"]},"action":{"text":"Keeps a register or alternative information carrier of the nature and quantities of stored flammable liquids and keeps it on site available to the supervisor.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Only for an installation classified in class 1; whether this is the class of the rubric 6.4 store itself or of the classified installation as a whole is not settled (see limitations).","evidenceIds":["e1"]},{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e13"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading and unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree's rules (art. 5.6.1.1.1 § 2); stores in ports, along quays or in railway yards intended for regular short-term storage of such liquids are subject to them.","evidenceIds":["e14","e15"]}],"timing":[{"text":"The data must allow the quantities present to be determined at any moment; the register is held available on site to the supervisor for at least one month (art. 5.6.1.1.7 § 2).","evidenceIds":["e2","e3"]},{"text":"Art. 4.1.4.2 (version from 23 February 2017) requires the operator to keep the data of the registration duties imposed by VLAREM II or the environmental permit, registers included, available to the supervisor and to retain them for at least 5 years.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"On-site availability to the supervisor: at least 1 month (art. 5.6.1.1.7 § 2); retention of the register data: at least 5 years (art. 4.1.4.2).","evidenceIds":["e3","e11"]},{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passages p-572f98e7f93f53e03073c68a, p-c2299fb3f49a03d011abafa7; context passage p-b9f61c82ddf76f187b9da439.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.7 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Whether the one-month period means the register covers at least the last month or must be kept for one month after each entry is not stated; the reading was not checked against guidance. The one month concerns availability on site to the supervisor; the general retention of at least 5 years of art. 4.1.4.2 for data of registration duties imposed by VLAREM II also covers this register, and the text does not otherwise settle how the two periods relate.","The text says 'een inrichting, die ingedeeld is in klasse 1' and does not say whether that is the class of the rubric 6.4 store alone (more than 5,000,000 l, which is unusual for a small construction company) or the class of the classified installation as a whole, which can be class 1 because of another rubric; this was not settled. For Flie: if a company keeps a fuel stock list in Flie it remains the company's own record; Flie must not claim it satisfies this article.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same.","LR5 improvement 2026-12-25: added the 5-year retention of art. 4.1.4.2 (with a DEPENDS_ON link to lk-ad3e1b94), the scope of art. 5.6.1.1.1 § 1 as a quoted condition, the transport-storage exclusion of art. 5.6.1.1.1 § 2, and the open class-1 question in the condition. The archived Codex Vlaanderen consolidation of 13 December 2026 lists art. 5.6.1.1.7 and art. 5.6.1.1.1 only as '01/06/2015 - ...' and art. 4.1.4.2 only as '23/02/2017 - ...', with the same wording."],"relationships":[{"type":"DEPENDS_ON","target":"lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07","evidenceIds":["e11"],"note":"The register is a registration duty imposed by VLAREM II; its retention for at least 5 years and availability to the supervisor follow from art. 4.1.4.2, stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e7","e5","e6","e8","e9","e10","e1","e3","e4","e11","e12","e13","e14"],"note":"Later than strictly necessary. Latest start among the quoted parts: the definition of flammable liquids in art. 1.1.2 of VLAREM II is quoted from the version from 12 December 2026; rubrics 6.4 and 17.3 are quoted from the version from 3 November 2026. The register duty of art. 5.6.1.1.7 itself starts on 1 June 2015 and the 5-year retention of art. 4.1.4.2 stands in the version from 23 February 2017, so the duty applied before 12 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60

- inputSha256: `2c559aba0d3dc305ede98965f9bbb0628f4262e4b4fb0134bb6b75d344427fcc`
- dependencyDigests: `{"lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d": "c75bbbeacdd23aebb8594bc3e92cc3c6453b04320380637804310ee9ead42911", "lk-b975175c-0947-4605-a972-0fb8f089dc99": "c40279a3e6497dcfc148f65a4354a64df1547161928f3e1a363ae61bf971bded"}`
- passages: flemish-accessibility-decree-2009/p-90f8705c877880c34acf2e13 (cited), flemish-accessibility-decree-2009/p-4c73fd46a998767f32527b15 (cited), flemish-accessibility-decree-2009/p-fd18d83ac8d215753e56ce20 (cited), flemish-accessibility-decree-2009/p-c2044f0c61efd9cf1de57ad8 (context), flemish-accessibility-decree-2009/p-6dc293202e1f5e21f8f553d0 (context), flemish-accessibility-decree-2009/p-3a3f6534a82398851bd1e4ce (cited), flemish-accessibility-decree-2009/p-551ae266cc159814a4e1040d (context), flemish-accessibility-decree-2009/p-a3fdeaa6fc535c96101b8f9c (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60","kind":"obligation","title":"Flemish accessibility regulation, art. 10 (version from 31 March 2011): when works are done on the existing access to a publicly accessible construction or its publicly accessible parts, and in the cases where art. 9 applies, the regulation also applies to at least one access path from the public domain to the compliant access and, where the construction has its own parking, to at least one access path from that parking to that path or to the compliant access, excluding paths governed by the Flemish building regulation on pedestrian ways of 29 April 1997; for works on buildings with a total publicly accessible area below 150 m² (other than the buildings of arts. 4 and 5), art. 3, third paragraph (version from 21 September 2011), keeps only art. 10 § 1 for their access, not the parking path of § 2, and not for renovation where the norms could only be met by structurally disproportionate works","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-4c73fd46a998767f32527b15","quote":"§ 1. Bij handelingen aan de bestaande toegang tot een publiek toegankelijke constructie of tot de publiek toegankelijke delen ervan, en in de gevallen, waarin artikel 9 van toepassing is, is dit besluit ook van toepassing op minstens één toegangspad dat leidt tot de toegang die aan de bepalingen van dit besluit voldoet en dat vertrekt vanaf het openbaar domein, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-fd18d83ac8d215753e56ce20","quote":"§ 2. Als de constructie over een eigen parkeervoorziening beschikt, is dit besluit ook van toepassing op minstens één toegangspad dat vertrekt vanaf de parkeervoorziening en leidt naar het toegangspad, vermeld in paragraaf 1 of naar de toegang die aan de bepalingen van dit besluit voldoet, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Artikel 3. ( 21/09/2011 - ... )"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing."},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-90f8705c877880c34acf2e13","quote":"Artikel 10. ( 31/03/2011 - ... )"},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad"},{"id":"e10","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."}],"actor":{"text":"Builders of works on the existing access of publicly accessible constructions, or of works within art. 9, within scope.","evidenceIds":["e4"]},"action":{"text":"Make at least one access path from the public domain to the compliant access, and where there is own parking at least one path from that parking, meet the regulation; for buildings with a total publicly accessible area below 150 m² only the § 1 path is required.","evidenceIds":["e4","e5","e7"]},"conditions":[{"text":"Works on the existing access to a publicly accessible construction or its publicly accessible parts, or a case where art. 9 applies.","evidenceIds":["e4"]},{"text":"The path from parking applies only where the construction has its own parking facility.","evidenceIds":["e5"]}],"exceptions":[{"text":"Paths governed by the Flemish building regulation on pedestrian ways of 29 April 1997 are excluded.","evidenceIds":["e4","e5"]},{"text":"Works on buildings with a total publicly accessible area below 150 m²: the regulation does not apply, but, except for works on the buildings of arts. 4 and 5, art. 10 § 1 (with arts. 12 to 14, 16, 18, 19, 22 to 25 and 33) does apply to the access of those buildings; art. 10 § 2 is not among the provisions kept, so the path from own parking is not required. The kept obligation does not apply to renovation works where the norms could only be met by works that are structurally disproportionate to the renovation requested (art. 3, third paragraph, version from 21 September 2011).","evidenceIds":["e6","e7"]}],"limitations":["Passages p-4c73fd46… and p-fd18d83a… (art. 10 §§ 1-2), the art. 10 header p-90f8705c… and art. 3 p-3a3f6534… (third paragraph, buildings below 150 m²). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The articles' own Codex version dates are quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The art. 9 duty that is one of the triggers of § 1 is lk-b975175c-0947-4605-a972-0fb8f089dc99; the art. 3 area thresholds, including the paragraph on buildings below 150 m², are lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d. The 1997 pedestrian-ways regulation was not read.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-177535e9-511c-4845-8301-6906772d0081; this record states the art. 10 access-path rule only. Quotations re-checked against the archived Codex text.","LR5 improvement 2026-12-25: added the art. 3, third paragraph, limit: for works on buildings with a total publicly accessible area below 150 m² (other than the buildings of arts. 4 and 5) only art. 10 § 1 is kept for their access, not the § 2 path from own parking, and not for renovation needing structurally disproportionate works.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-177535e9-511c-4845-8301-6906772d0081","evidenceIds":["e4","e5"],"note":"Atomic successor: art. 10 §§ 1-2 (access paths from the public domain and from own parking)."},{"type":"DEPENDS_ON","target":"lk-b975175c-0947-4605-a972-0fb8f089dc99","evidenceIds":["e4"],"note":"Art. 10 § 1 applies 'in de gevallen, waarin artikel 9 van toepassing is'."},{"type":"DEPENDS_ON","target":"lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d","evidenceIds":["e7"],"note":"Art. 3, third paragraph, keeps only art. 10 § 1 for the access of buildings with a total publicly accessible area below 150 m², other than the buildings of arts. 4 and 5."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-09-21","evidenceIds":["e6","e7","e8","e9","e10"],"note":"Latest start among the parts: the exception for buildings below 150 m² in art. 3 starts on 21 September 2011, six months after the publication of the decree of 18 February 2011. Art. 10 itself is archived in the version from 31 March 2011; an earlier wording applied from 1 March 2010. Applications filed before 1 March 2010 are exempt (art. 38). For applications filed before 1 January 2013, art. 35/1 limited some of the norms for some buildings. The general scope article 2, named only in the limitations, has a version from 1 April 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-40b5938b-1243-48cf-b897-09b963cab401

- inputSha256: `bb6d65dd63b2a59b2d50cc8531859e18bf4b3f12ac2db04c0f13ef8e1855a71d`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-50078d8aa3150b14ad0ac494 (context), flemish-rainwater-decree-2023/p-c00a75c77bfe7fca58bfa324 (cited), flemish-rainwater-decree-2023/p-b9bb62197a1b895e2d3ed92c (context), flemish-vlarem-ii-1995/p-fe5f12546ef3572901e53383 (context), flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (cited), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (cited), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (cited), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-e3688f1408c29b7fd82ba8d4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-40b5938b-1243-48cf-b897-09b963cab401","kind":"obligation","title":"Flemish rainwater regulation 2023 art. 9 (version from 2 October 2023): if an infiltration facility cannot be built for technical reasons, a buffer facility is built where the counted drained surface is 1000 m² or more, with 43 litres per m² of that surface and a maximum discharge flow of 5 l/s/ha, its volume measured between the overflow and the delayed outlet; its emergency overflow follows VLAREM II art. 6.2.2.1.2 § 4 except the duty of use","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c00a75c77bfe7fca58bfa324","quote":"Als er om technische redenen geen infiltratievoorziening kan worden aangelegd, wordt een buffervoorziening aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c00a75c77bfe7fca58bfa324","quote":"Het volume van de buffervoorziening bedraagt 43 liter per vierkante meter van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2, met een maximaal lozingsdebiet van 5 l/s/ha van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2.\nHet volume van de buffervoorziening wordt bepaald tussen de hoogte van de noodoverlaat en de vertraagde afvoer."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c00a75c77bfe7fca58bfa324","quote":"De noodoverlaat van de buffervoorziening wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-09787f3f20b4f9d28d51b5c5","versionStart":"2025-04-08","quote":"§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :\n1° opvang voor hergebruik;\n2° infiltratie op eigen terrein;\n3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;\n4° lozing in de regenwaterafvoerleiding (RWA) in de straat.\nSlechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-18a7fac83783015e8050afec","quote":"Aan de bepalingen van dit besluit kan worden voldaan door de aanleg van afzonderlijke voorzieningen of door de aanleg van collectieve voorzieningen voor verschillende overdekte constructies of verhardingen. Collectieve voorzieningen worden gedimensioneerd op basis van de som van de oppervlakten die erop aangesloten worden."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-18a7fac83783015e8050afec","quote":"Als er om technische redenen geen collectieve infiltratievoorziening kan worden aangelegd, wordt een collectieve buffervoorziening, gedimensioneerd conform artikel 9, aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. De afwaterende oppervlakte is gelijk aan de aan te sluiten wegverharding vermeerderd met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein. De verplichtingen op de individuele percelen, vermeld in de artikelen 7, 8 en 9 van dit besluit, blijven van toepassing."},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e9","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."},{"id":"e10","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.\nDit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat."}],"actor":{"text":"The permit applicant and whoever designs and builds the rainwater facilities where infiltration is technically impossible.","evidenceIds":["e1"]},"action":{"text":"Builds a buffer facility with delayed discharge sized at 43 l/m² and at most 5 l/s/ha discharge, with its emergency overflow built in line with VLAREM II art. 6.2.2.1.2 § 4, except the duty of use.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only where no infiltration facility can be built for technical reasons and the counted drained surface (art. 8 § 2) is at least 1000 m².","evidenceIds":["e1"]},{"text":"The buffer may be an individual facility or a collective facility for several covered constructions or pavings, sized on the sum of the connected surfaces (art. 11, first paragraph). For a project with new or relaid roads, a collective buffer sized under art. 9 is built where a collective infiltration facility is technically impossible and the counted surface is at least 1000 m²; that surface is the road paving to be connected plus 80 m² per buildable plot in the project or bordering the public domain, and the individual plot obligations of arts. 7, 8 and 9 still apply (art. 11, third paragraph).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"On a reasoned request of the permit applicant, the competent permit authority may allow exceptions to the obligations of the regulation where specific reasons relating to the possibilities of use, legal provisions or local site characteristics justify or require it (art. 12, first paragraph).","evidenceIds":["e5"]}],"timing":[{"text":"In force from 2 October 2023 (art. 22, first paragraph); not applicable to permit applications and notifications filed, or permit-exempt acts started, before that date (art. 21).","evidenceIds":["e8","e10"]},{"text":"On public domain the obligations apply only to permit applications filed from 7 January 2025; that later date does not apply to public domain that forms part of a permit application for subdividing land (art. 22, second paragraph).","evidenceIds":["e9"]}],"quantities":[{"text":"43 litres per m² of counted drained surface; maximum discharge 5 l/s/ha; volume between overflow and delayed outlet.","evidenceIds":["e2"]},{"text":"VLAREM II art. 6.2.2.1.2 § 4, to which the overflow rule refers, sets the order of preference for disposing of rainwater: collection for reuse, infiltration on own land, buffering with delayed discharge to surface water or an artificial rainwater drain, then the street's rainwater pipe; the public sewer only when best available techniques allow none of these.","evidenceIds":["e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","What counts as a technical reason is not defined in this article; the permit authority judges it. Art. 12, second paragraph (the authority takes the integral water policy decree and the water test into account), was read but is not stated here.","VLAREM II art. 6.2.2.1.2 § 4 is quoted from the archived Codex consolidation (version from 8 April 2025). Which step of its order of preference 'the duty of use' excluded by art. 9 refers to is not spelled out in either text; reading it as the first step (collection for reuse) is an interpretation, not established here.","LR5 improvement 2026-12-25: the overflow rule moved from exceptions to the action; art. 12 reasoned exceptions added as the exception; art. 11 collective facilities, the VLAREM II § 4 order of preference and timing from arts. 21 and 22 added with quotations.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e4","e8","e9","e1"],"note":"Latest start among the parts the record states: VLAREM II art. 6.2.2.1.2, § 4, whose order of preference is set out in the record, is archived in its version from 8 April 2025. Art. 9 itself applies from 2 October 2023 (Art. 22, first paragraph, of the Rainwater Regulation of 10 February 2023) and on public domain to permit applications filed from 7 January 2025 (Art. 22, second paragraph), so for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc

- inputSha256: `cb3e6576272fc7fcaf3c9439bfa4208c756151d96c072e658e30b82377bb696c`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-e71109fe32c97219fea69c11 (context), ghent-lez-regulation-2026/p-899123ec4736f127739e6ec4 (cited), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (context), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (context), ghent-lez-regulation-2026/p-29d300aa4e02604a7fa5b310 (cited), ghent-lez-regulation-2026/p-add39ae0d4a652f71496b682 (context), ghent-lez-page-verapaz/p-a696bec69b476ff02baaccee (context), ghent-lez-page-verapaz/p-d327ddd4d30a6a30ab737e61 (cited), ghent-lez-page-verapaz/p-548b95fe74676b4d2f762508 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc","kind":"definition","title":"Ghent LEZ regulation art. 3: the regulation applies to motor vehicles of categories M, N and T; from 1 January 2020 the low-emission zone covers the public roads inside the R40, with the R40 itself, the N430, specified access roads to the Gent-Zuid and AZ Sint-Lucas car parks and peripheral car parks outside it; the area enclosed by the Verapaz bridge, Koopvaardijlaan, Afrikalaan, Dok-Zuid, Klipperstraat, Stapelplein and Dok-Noord is listed as outside the zone by the amendment that takes effect when the bridge is taken into use","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-899123ec4736f127739e6ec4","quote":"Dit reglement geldt voor motorvoertuigen van de categorie M, N en T."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-899123ec4736f127739e6ec4","quote":"Vanaf 1 januari 2020 wordt er een lage-emissiezone ingevoerd op de openbare wegen\nbinnen de R40. Hierbij wordt de contour van de lage-emissiezone bepaald door de\nvolgende wegen die buiten de lage-emissiezone vallen:"},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-899123ec4736f127739e6ec4","quote":"- R40 stadsring, exclusief vertakkingen die hier deel van kunnen uitmaken\n- N430, exclusief vertakkingen die hier deel van kunnen uitmaken\n- De toegangsweg tot parking Gent-Zuid van R40 en E17 (B401 en Zuidparklaan)\n- Keerpunt lage-emissiezone B401 : Jules de Bruyckerdreef\n- De uitvalsweg van parking Gent-Zuid richting R40 en E17\n- Toegangsweg tot de parking AZ Sint-Lucas: Terhagen\n- Randparkings die op - en afgereden worden zonder de LEZ te moeten inrijden\n- Het gebied omsloten door de Verapazbrug, Koopvaardijlaan, Afrikalaan, Dok-Zuid,\nKlipperstraat, Stapelplein, Dok-Noord, inclusief de genoemde brug en straten zelf."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-899123ec4736f127739e6ec4","quote":"[gewijzigd gemeenteraad mei 2025; treedt in werking bij ingebruikname van de Verapazbrug zoals bekendgemaakt op de website\nvan de Stad Gent]"},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-899123ec4736f127739e6ec4","quote":"Een weergave van de LEZ-zone is opgenomen in bijlage 1 van dit reglement."},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-29d300aa4e02604a7fa5b310","quote":"Motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M, vermeld\nin artikel 1, §1, van het koninklijk besluit van 15 maart 1968"},{"id":"e7","sourceId":"ghent-lez-page-verapaz","passageId":"p-d327ddd4d30a6a30ab737e61","quote":"Sinds de Verapazburg is opengegaan (juli 2025),"}],"actor":{"text":"Users of motor vehicles of categories M, N and T (as defined by reference to art. 1, § 1 of the royal decree of 15 March 1968) on the public roads of the zone.","evidenceIds":["e1","e6"]},"action":{"text":"The zone's admission rules apply on the public roads inside the R40 from 1 January 2020; the listed boundary roads and areas are outside the zone.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The zone is shown in annex 1 of the regulation.","evidenceIds":["e5"]}],"exceptions":[{"text":"Outside the zone: the R40 city ring, the N430, the access and exit roads of the Gent-Zuid car park, the B401 turning point, the access road to the AZ Sint-Lucas car park, peripheral car parks reachable without entering the zone, and the area enclosed by the Verapaz bridge, Koopvaardijlaan, Afrikalaan, Dok-Zuid, Klipperstraat, Stapelplein and Dok-Noord.","evidenceIds":["e3"]}],"timing":[{"text":"Zone in force from 1 January 2020; the Verapaz-area change takes effect when the bridge is taken into use as published on the city's website.","evidenceIds":["e2","e4"]},{"text":"The city's LEZ page (guidance, not law) says the Verapaz bridge opened in July 2025; it gives no day.","evidenceIds":["e7"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted here) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The exact zone contour is in annex 1 (`ghent-lez-annex-1-area`, a map, not read here); street-level membership of an address cannot be derived from this proposition.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e4","e7","e2"],"note":"Possibly later than strictly necessary. The present zone boundary (the Verapaz area is outside) took effect when the bridge was taken into use. The city page says July 2025 without a day, so 1 August 2025 is the first day on which it certainly applied. The zone itself has existed since 1 January 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which includes the council decisions up to December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200

- inputSha256: `2c71f394acfe149f293136eb593b4c50f4d139cf8b35f4c9b6d623dbe9dc7fd7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (context), flemish-vlarem-ii-1995/p-1bf77ef008f2f82df17f6226 (cited), flemish-vlarem-ii-1995/p-cbea27a63f47bcc5017927a3 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (context), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (cited), flemish-vlarem-ii-1995/p-b749efec27c5d65606202d98 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (context), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (cited), flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-038ce67f10dff6c94c3455a6 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f571e90fb394a2356df34c23 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6ad620e55d7ca9b37cffb095 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ad4f376a7ea5bdb7973ea7b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200","kind":"definition","title":"Scope of VLAREM II section 6.2.2 on non-classified discharges (art. 6.2.2.1.1 § 1, version from 4 October 2014): the section governs the discharge of domestic wastewater from dwellings, of other domestic wastewater up to 600 m³ a year, of non-polluted rainwater and of non-polluted dewatering water, and the operation and maintenance of individual pre-treatment installations, in municipalities whose municipal zoning plan is definitively adopted; the conditions for other domestic wastewater above 600 m³ a year (rubric 3) are in part 4 (§ 3), and the discharge of dewatering water classified under rubric 3.8 falls under chapter 4.2 of part 4","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"1° huishoudelijk afvalwater afkomstig van woongelegenheden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"3° niet-verontreinigd hemelwater;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"4° niet-verontreinigd bemalingswater;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf77ef008f2f82df17f6226","versionStart":"2014-10-04","quote":"De voorwaarden waaraan de lozing van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, met een debiet van meer dan 600 m3/jaar, zoals bedoeld in rubriek 3 van de indelingslijst, moet voldoen, zijn opgenomen in deel 4 van dit besluit."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4a738f4a0c32c6646e41b2e","quote":"Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden,"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9594fc4aefe84d6c98cbbaec","versionStart":"2025-04-08","quote":"De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst."},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5."},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"De volgende inrichtingen zijn niet ingedeeld in deze rubriek:"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6ad620e55d7ca9b37cffb095","versionStart":"2014-10-04","quote":"ART. 6.2.2.1.1. (vanaf 2014-10-04)"}],"actor":{"text":"Anyone discharging the listed non-classified waters, and anyone operating or maintaining an individual pre-treatment installation.","evidenceIds":["e1","e6","e12"]},"action":{"text":"Applies the discharge conditions of section 6.2.2 to these discharges and to the operation and maintenance of individual pre-treatment installations.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The discharge takes place in a municipality whose municipal zoning plan has been definitively adopted.","evidenceIds":["e7","e12"]},{"text":"Section 6.2.2 is headed as covering non-classified discharges of rainwater, dewatering water, domestic wastewater from dwellings and other domestic wastewater up to 600 m³ a year in such a municipality.","evidenceIds":["e12"]},{"text":"Consistent with this scope, rubric 3 of the classification list (note 2) lists as not classified the discharge of domestic wastewater from dwellings, of other domestic wastewater up to 600 m³ a year (each with any treatment installation belonging to it) and of dewatering water exempted under rubric 53.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"The conditions that the discharge of domestic wastewater other than from dwellings with a flow above 600 m³ a year, as meant in rubric 3 of the classification list, must meet are in part 4 of the decree (art. 6.2.2.1.1 § 3); chapter 4.2 of part 4 applies to domestic wastewater as meant in rubric 3.2 (art. 4.2.1.1). The classes of rubric 3.2 are stated in lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d.","evidenceIds":["e8","e13","e15"]},{"text":"Rubric 3.8 classifies the discharge of dewatering water from a dewatering classified under rubric 53.1, 1°, 53.2 or 53.5, and lists cases that are not classified in that rubric. Chapter 4.2 of part 4 applies to the discharge of dewatering water as meant in rubric 3.8 (art. 4.2.1.1, version from 8 April 2025), and art. 4.2.9.1 applies to it; such a classified discharge is therefore not a non-classified discharge within section 6.2.2. The cases that rubric 3.8 does not classify, and the classes of rubric 3.8, are stated in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac and lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506.","evidenceIds":["e12","e13","e14","e16","e17","e18"]}],"timing":[{"text":"Art. 6.2.2.1.1 stands in its version from 4 October 2014, which the Codex copy of the versions in force on 13 December 2026 still prints; no later version was found in the archive.","evidenceIds":["e1","e19"]}],"quantities":[{"text":"600 m³ a year for domestic wastewater other than from dwellings.","evidenceIds":["e3","e8","e10"]}],"limitations":["Sources: art. 6.2.2.1.1 §§ 1 and 3 (version from 4 October 2014) and the heading of section 6.2.2 from the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995); arts. 4.2.1.1 and 4.2.9.1 § 1 in their versions from 8 April 2025; rubric 3 note 2 a), b) and h) and rubric 3.8 from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, from 3 November 2026). The Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) prints art. 6.2.2.1.1 in its version from 4 October 2014 with the quoted wording. Later versions of the classification list and the authentic Official Gazette texts were not read.","The rule of § 2 of the article (domestic wastewater not included in a treatment zone) is stated in lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1. The conditions for non-classified dewatering water are in art. 6.2.2.1.2 § 5 (lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, with scope and context in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac); the dewatering cascade for subrubric 53.2 is stated in lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c.","Rubric 3 note 2 h) leaves unclassified the discharge of dewatering water 'exempted in rubric 53'; rubric 53 itself is quoted in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac. Whether a given discharge of dewatering water is classified depends on rubrics 3.8 and 53 and on the facts; this record does not decide it.","Section 6.2.1 (arts. 6.2.1.1 to 6.2.1.4) is repealed (Codex heading: art. 197 of the Flemish government decree of 23 December 2011, from 31 March 2012); the older order of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 does not bound this scope.","In municipalities without a definitive zoning plan other rules apply that were not read here.","For Flie: a site that uses dewatering can record whether the water is discharged and where, as company-entered data; Flie must not decide that water is 'non-polluted', that a discharge is not classified or that the cascade was followed.","Split from lk-a0aeede0-3e44-43cd-99b8-f90a41631124: this record states only the scope of section 6.2.2 (art. 6.2.2.1.1 § 1) with its boundaries towards part 4 (§ 3 and rubric 3.8).","Research proposition only, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a0aeede0-3e44-43cd-99b8-f90a41631124","evidenceIds":["e1"],"note":"Atomic successor: scope of section 6.2.2 (art. 6.2.2.1.1 § 1) with the referral of § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e9","e10","e11","e17","e18","e14","e16","e19","e1"],"note":"Latest start among the quoted parts: rubric 3 (note 2) and rubric 3.8 of the classification list, which the record uses to mark the boundary with classified discharges, are archived in the version from 3 November 2026. Later than strictly necessary: art. 6.2.2.1.1 of VLAREM II, which holds the scope, stands in its version from 4 October 2014, and arts. 4.2.1.1 and 4.2.9.1 in those from 8 April 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-housing-code-government-decree-2021 p-c6217b968390facb620008dd (context by lk-8ecab534-4488-4667-b826-282b7e617789)

```text
Ter uitvoering van artikel 6.21, eerste lid, van de Vlaamse Codex Wonen van 2021 worden de volgende algemene uitzonderingen toegestaan:
1° de verwerving ten kosteloze titel van een woning volledig in volle eigendom of een woning waarop een volledig recht van erfpacht of opstal is gegeven;
2° de verwerving ten kosteloze titel van een volledig recht van erfpacht, opstal of vruchtgebruik op een woning;
3° de verwerving ten kosteloze titel van een perceel dat bestemd is voor woningbouw, waarop een volledig recht van erfpacht of opstal is gegeven;
4° de verwerving ten kosteloze of de verwerving onder bezwarende titel van een perceel dat bestemd is voor woningbouw, volledig in volle eigendom of van een volledig recht van erfpacht, opstal of vruchtgebruik op een perceel dat bestemd is voor woningbouw.
In de gevallen, vermeld in het eerste lid, 1° tot en met 3°, voldoet de huurder een jaar na de verwerving opnieuw aan de onroerend bezitsvoorwaarde, vermeld in artikel 6.12, eerste lid. Als een huurder daarvoor gegronde redenen kan aanvoeren, kan hij de verhuurder verzoeken om die termijn te verlengen. Als de huurder niet voldoet aan de onroerend bezitsvoorwaarde na een jaar of, in voorkomend geval, na de verlengde termijn, wordt de huurovereenkomst opgezegd.
In het geval, vermeld in het eerste lid, 4°, voldoet de huurder na vijf jaar opnieuw aan de onroerend bezitsvoorwaarde, vermeld in artikel 6.12, eerste lid. Als de huurder niet voldoet aan de onroerend bezitsvoorwaarde na vijf jaar, wordt de huurovereenkomst opgezegd.
Als een huurder niet meer voldoet aan de onroerend bezitsvoorwaarde, meldt hij dat onmiddellijk aan de verhuurder.
```

### flemish-housing-code-government-decree-2021 p-70e6b034a182ec8b5277bc78 (cited by lk-8ecab534-4488-4667-b826-282b7e617789)

```text
§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
```

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (cited by lk-8ecab534-4488-4667-b826-282b7e617789)

```text
§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
g) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);
h) ...;
i) ...;
j) ...;
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-8ecab534-4488-4667-b826-282b7e617789)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-8ecab534-4488-4667-b826-282b7e617789)

```text
c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;
7° sanitaire toestellen:
a) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning;
b) het plaatsen en vervangen van een regenwaterinstallatie;
8° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
d) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°.
Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:
1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (context by lk-8ecab534-4488-4667-b826-282b7e617789)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### flemish-housing-code-government-decree-2021 p-f55f8f05f4b3dc44d80915cf (cited by lk-8ddf65e8-de23-420c-914b-9b010ff4e51e)

```text
De categorieën van werken, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, die betrekking hebben op de gemeenschappelijke delen van een appartementsgebouw waar de premiewoning deel van uitmaakt, kunnen maar eenmaal worden aangevraagd in een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag voor dezelfde premiewoning door dezelfde bewoner of dezelfde verhuurder.
De categorieën van werken, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, die betrekking hebben op de premiewoning of de privatieve delen van de premiewoning, kunnen maar eenmaal worden aangevraagd in een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag voor dezelfde premiewoning door dezelfde bewoner of dezelfde verhuurder.
```

### flemish-housing-code-government-decree-2021 p-06b96f6f112cc5194a622f67 (cited by lk-8ddf65e8-de23-420c-914b-9b010ff4e51e)

```text
De bewoner of verhuurder die een tegemoetkoming heeft ontvangen conform de bepalingen van dit hoofdstuk, zoals van kracht voor 1 juli 2025, kan gedurende vijf jaar te rekenen vanaf de aanvraagdatum geen aanvraag doen voor diezelfde categorie van werken voor diezelfde premiewoning conform dit hoofdstuk.
Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een tegemoetkoming conform dit hoofdstuk van dit besluit, en artikel 6.4.1/1 van het Energiebesluit van 19 november 2010, zoals van kracht vóór 1 juli 2025, en artikel 6.4.1/9 van het voormelde besluit, te berekenen en waarbij de aanvraag is ingediend vóór 1 juli 2025, komen niet in aanmerking voor een tegemoetkoming conform dit hoofdstuk.
Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een tegemoetkoming conform hoofdstuk 2, te berekenen, komen niet in aanmerking voor een tegemoetkoming conform dit hoofdstuk.
```

### flemish-housing-code-government-decree-2021 p-868159875e95c5a03d70a8ec (context by lk-8ddf65e8-de23-420c-914b-9b010ff4e51e)

```text
§1. Bij de vrijwillige verkoop van sociale huurwoningen aan de zittende huurder wordt de kandidaat-koper als woonbehoeftig beschouwd als hij op de referentiedatum aan al de volgende voorwaarden voldoet:
1° hij of een van zijn gezinsleden heeft geen woning of perceel, bestemd voor woningbouw, volledig in volle eigendom;
2° hij of een van zijn gezinsleden heeft geen volledig of gedeeltelijk recht van erfpacht, opstal of vruchtgebruik op een woning of een perceel, bestemd voor woningbouw;
3° hij of een van zijn gezinsleden heeft geen woning die of perceel, bestemd voor woningbouw, dat hij of een van zijn gezinsleden zelf volledig in erfpacht of opstal heeft gegeven;
4° hij of een van zijn gezinsleden heeft geen woning die of perceel, bestemd voor woningbouw, dat hij of een van zijn gezinsleden zelf volledig in vruchtgebruik heeft gegeven;
5° hij of een van zijn gezinsleden is geen zaakvoerder, bestuurder of aandeelhouder van een vennootschap waarin hij zakelijke rechten als vermeld in punt 1° tot en met 4°, heeft ingebracht.
6° hij of een van zijn gezinsleden heeft geen woning of perceel, bestemd voor woningbouw, waarvan hij of een van zijn gezinsleden binnen drie jaar vóór de referentiedatum een gedeeltelijk zakelijk recht heeft vervreemd en waarvan hij of een van zijn gezinsleden vóór die vervreemding over het volledige zakelijke recht beschikte.
Voor de toepassing van het eerste lid worden de gezinsleden die de sociale huurwoning niet mee zullen bewonen, niet mee in aanmerking genomen.
```

### flemish-housing-code-government-decree-2021 p-7a108166025a0c99da4f5f90 (context by lk-8ddf65e8-de23-420c-914b-9b010ff4e51e)

```text
Aan de werkmaatschappij wordt binnen de kredieten die daarvoor zijn ingeschreven op de begroting van het Vlaamse Gewest, op kwartaalbasis een vergoeding toegekend voor het uitvoeren van de taken, vermeld in artikel 2, derde lid, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021. Die vergoeding is gelijk aan de som van:
1° 100% van de voor dat kwartaal uitbetaalde tegemoetkomingen, berekend volgens artikel 5.191 voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, punt 5° en 6° ;
2° ...;
3° ...;
4° ...;
5° ....
Aan de werkmaatschappij, vermeld in het eerste lid, kunnen voorschotten van de vergoeding, vermeld in het eerste lid, worden gegeven. Als bij de afrekening blijkt dat een bedrag is uitbetaald dat hoger of lager is dan de werkelijke uitgaven van de werkmaatschappij, wordt naargelang het geval het teveel verrekend of het tekort bijgepast bij de volgende voorschotten die moeten worden betaald. De minister bepaalt in overleg met de Vlaamse minister, bevoegd voor de energie, de entiteit die de voorschotten moet uitbetalen.
```

### flemish-housing-code-government-decree-2021 p-3010681a894f7d09f07470be (context by lk-a839a181-b903-4834-a14b-8794642fd9a7)

```text
Bouwtechnische en conceptuele richtlijnen voor de realisatie en instandhouding van sociale woningen en voor de infrastructuuraanleg voor sociale woonprojecten als vermeld in artikel 4.3
```

### flemish-housing-code-government-decree-2021 p-0022a405b68319ea46e11655 (cited by lk-a839a181-b903-4834-a14b-8794642fd9a7)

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

### flemish-housing-code-government-decree-2021 p-6adef4ee871791f69adbffe5 (context by lk-a839a181-b903-4834-a14b-8794642fd9a7)

```text
Als een persoon ten laste als vermeld in het eerste lid, 7°, a) of b), ook een persoon ten laste is als vermeld in het eerste lid, 7°, c), telt die persoon voor twee personen ten laste.
```

### flemish-housing-code-government-decree-2021 p-725a7450bb705e8d4032ede0 (context by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
De toezichthouder kan zich laten bijstaan door deskundigen, in het bijzonder bij het afleggen van plaatsbezoeken.
Conform artikel 4.81, eerste lid, van de Vlaamse Codex Wonen van 2021 beschikt de toezichthouder over de bevoegdheid om alle informatie te verkrijgen die noodzakelijk of nuttig is voor de uitoefening van zijn toezichtsfunctie. Die informatie wordt hem kosteloos bezorgd.
```

### flemish-housing-code-government-decree-2021 p-59e35640296a3abc938e7354 (cited by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
Een factuur die of het gedeelte van een factuur dat in aanmerking is genomen voor de berekening van de tegemoetkoming conform hoofdstuk 1 van deze titel, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk.
Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een tegemoetkoming conform het besluit van de Vlaamse Regering van 21 december 2018 tot instelling van een tegemoetkoming in de kosten bij de renovatie of verbetering van een bestaande woning of bij de realisatie van een nieuwe woning, komt niet meer in aanmerking voor een aanpassingspremie volgens dit hoofdstuk.
Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een tegemoetkoming conform het besluit van de Vlaamse Regering van 30 oktober 2015 tot instelling van een tegemoetkoming in de kosten bij de renovatie van een bestaande woning of bij de realisatie van een nieuwe woning, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk.
Een factuur die of het gedeelte van een factuur dat in aanmerking genomen is voor de berekening van een verbeteringspremie conform het besluit van de Vlaamse regering van 18 december 1992 houdende instelling van een aanpassingspremie en een verbeteringspremie voor woningen, komt niet in aanmerking voor een aanpassingspremie volgens dit hoofdstuk.
```

### flemish-housing-code-government-decree-2021 p-a776ac00eec56d51154acdfe (context by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
De toezichthouder heeft de vrije toegang tot de lokalen van de verhuurdersorganisaties en de actoren. Hij heeft het recht zich ter plaatse alle administratieve stukken ter inzage te laten overhandigen die noodzakelijk zijn voor de uitoefening van zijn opdracht.
De toezichthouder heeft daarnaast het recht om zich een kopie van alle administratieve stukken te laten overhandigen die noodzakelijk zijn voor de uitoefening van zijn opdracht.
De toezichthouder heeft het recht deel te nemen aan alle overlegvergaderingen die de verhuurdersorganisaties en de actoren beleggen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-f3e08199b064c493c14a985c (context by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
Art. 35. In artikel 1.2, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021 worden de volgende wijzigingen aangebracht:
1° er wordt een punt 11° /1 ingevoegd, dat luidt als volgt:
"11° /1. appartementsgebouw: elk bebouwd onroerend goed bestaande uit meerdere premiewoningen of bestaande uit een premiewoning en een of meerdere eenheden zonder woonfunctie;
2° in punt 86° worden tussen het woord "wordt" en het woord "gerealiseerd" de woorden "of werd" ingevoegd.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-60b2d7bfbff649d14f7b6335 (cited by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
Art. 36. In boek 5, deel 5, titel 3, van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° hoofdstuk 1, dat bestaat uit artikel 5.186 tot en met 5.195, wordt vervangen door wat volgt:
"Hoofdstuk 1. Tegemoetkoming voor te renoveren of te verbeteren bestaande woning of voor te realiseren nieuwe woning
Afdeling 1. - Algemene bepalingen
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ba68005486b43a8eaf006501 (context by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
Art. 5.186. In dit hoofdstuk wordt verstaan onder:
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

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-8c58ee6a-e30a-47f4-8be0-271b265b8ae1)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-housing-code-government-decree-2021 p-cc1cce1d424e11d92169c700 (cited by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
In dit hoofdstuk wordt verstaan onder:
1° aanvraagdatum: de datum van het bewijs van afgifte van het aanvraagformulier op een dienst van het agentschap, de postdatum bij verzending van het aanvraagformulier met de post of de datum van de digitale indiening van het aanvraagformulier;
2° aanvrager:
a) de bewoner;
b) de verhuurder;
3° bewoner: de meerderjarige particulieren die de premiewoning op de aanvraagdatum als hoofdverblijfplaats bewonen op grond van een zakelijk recht of een huurovereenkomst waarvan de duur meer dan drie jaar bedraagt. Het gaat om een huurovereenkomst voor de hoofdverblijfplaats als vermeld in boek III, titel VIII, hoofdstuk II, afdeling II, van het Burgerlijk Wetboek of in titel II van het Vlaams Woninghuurdecreet van 9 november 2018, die niet onder de toepassing valt van boek 6 van de Vlaamse Codex Wonen van 2021;
4° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
5° persoon ten laste:
a) het kind dat bij de bewoner gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de bewoner dat niet gedomicilieerd is bij hem, maar op regelmatige basis bij hem verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die op het ogenblik waarop hij met pensioen ging, beschouwd werd als ernstig gehandicapt;
6° verhuurder: de meerderjarige particulier die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan.
Het aanslagbiljet, vermeld in het eerste lid, 4°, moet betrekking hebben op de inkomsten van maximaal drie jaar vóór de aanvraagdatum.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 4°, wordt rekening gehouden met de reële eigen beroepsinkomsten.
Om als persoon ten laste als vermeld in het eerste lid, 5°, c), te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
Als een persoon ten laste, als vermeld in het eerste lid, 5°, a) of b), ook een persoon ten laste is, als vermeld in het eerste lid, 5°, c), telt die persoon voor twee personen ten laste.
```

### flemish-housing-code-government-decree-2021 p-56e2e0692a5638d4e13159b0 (cited by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
De aanvraag van de aanpassingspremie wordt ingediend na de uitvoering van de werkzaamheden, vermeld in artikel 5.200. De premie wordt aangevraagd met een modelformulier dat het agentschap op papier en via elektronische weg ter beschikking stelt. De minister bepaalt de vorm en de inhoud van het modelformulier.
De aanvrager kan maximaal twee aanvragen indienen in een periode van tien jaar vanaf de aanvraagdatum van de eerste aanvraag, op voorwaarde dat de aanvragen geen betrekking hebben op dezelfde categorie van werken, vermeld in artikel 5.200, eerste lid.
De verhuurder kan voor dezelfde premiewoning maximaal twee aanvragen indienen in een periode van tien jaar vanaf de eerste aanvraag, op voorwaarde dat de aanvragen geen betrekking hebben op dezelfde categorieën van werken, vermeld in artikel 5.200, eerste lid. De verhuurder kan de aanvraag niet indienen in de laatste drie jaar van zijn lopende huurovereenkomst met de woonmaatschappij.
De aanvraag wordt ingediend door afgifte bij het agentschap, door verzending per brief of via elektronische weg met digitale handtekening. Ze bevat:
1° het volledig ingevulde en ondertekende aanvraagformulier;
2° afschriften van de facturen voor de werkzaamheden die conform artikel 5.200 in aanmerking komen;
3° als de bewoner een huurder is, een kopie van de huurovereenkomst, vermeld in artikel 5.196, eerste lid, 3°;
4° de huurovereenkomst met de woonmaatschappij, als de verhuurder de aanvraag indient.
Door de aanvraag in te dienen geeft de aanvrager toestemming aan het agentschap om bij de bevoegde diensten van de Federale Overheidsdienst Financiën, het Rijksregister, de Kruispuntbank van de Sociale Zekerheid, de lokale besturen, het Vlaams Energie- en Klimaatagentschap en het Departement Omgeving digitaal de noodzakelijke gegevens te verkrijgen over het inkomen, de gezinssamenstelling, de eigendomsvoorwaarde en een conforme uitvoering van de werkzaamheden, vermeld in artikel 5.198, 5.199 en 5.200.
```

### flemish-housing-code-government-decree-2021 p-b9e47a22c4e22272e0110b1e (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
In dit deel wordt verstaan onder:
1° beveiligde zending: een van de volgende betekeningswijzen:
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
c) elke andere betekeningswijze die door de minister is toegestaan, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
2° inkomen: de som van de volgende inkomsten van de kandidaat-koper en alle personen die met hem dezelfde woning zullen betrekken, die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
3° persoon ten laste:
a) het kind dat op de referentiedatum bij de kandidaat-koper gedomicilieerd is en dat minderjarig is, of dat recht geeft op gezinsbijslagen;
b) het kind van de kandidaat-koper dat niet gedomicilieerd is bij hem, maar op regelmatige basis bij hem verblijft en dat minderjarig is, of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die op het ogenblik waarop hij met pensioen ging, beschouwd werd als ernstig gehandicapt;
4° referentiedatum: naargelang van het geval de datum van inschrijving of de eenzijdige belofte van aankoop.
In afwijking van het eerste lid, 2°, worden de inkomsten van ongehuwde en niet wettelijk samenwonende kinderen die vanaf hun meerderjarigheid zonder onderbreking deel uitmaken van het gezin en die minder dan 25 jaar oud zijn op de referentiedatum, en de inkomsten van de familieleden van de kandidaat-koper van de eerste en de tweede graad die als ernstig gehandicapt erkend zijn of die ten minste 65 jaar oud zijn, niet meegerekend. De inkomsten van de inwonende ascendenten van de kandidaat-koper worden maar voor de helft meegerekend.
Het aanslagbiljet, vermeld in het eerste lid, 2°, heeft betrekking op de inkomsten van maximaal drie jaar voorafgaand aan de toepassing.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 2°, a), wordt alleen rekening gehouden met de reële eigen beroepsinkomsten.
Het inkomen, vermeld in het eerste lid, 2°, wordt geïndexeerd volgens de gezondheidsindex van de maand juni van het jaar dat aan de toepassing ervan voorafgaat, met als basis de maand juni van het jaar waarop het inkomen betrekking heeft.
Om als persoon ten laste als vermeld in het eerste lid, 3°, c, te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald worden ter uitvoering van artikel 6.1, eerste lid, 4°, c).
```

### flemish-housing-code-government-decree-2021 p-21d00fb02717166c79faaa29 (cited by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
De aanpassingswerken hebben betrekking op een of meer van de volgende categorieën:
1° de aanpassing van de technische of sanitaire uitrusting aan de lichamelijke gesteldheid van de 65-plusser;
2° de aanpassing van de constructieonderdelen van de woning aan de lichamelijke gesteldheid van de 65-plusser.
De minister bepaalt welke werken in aanmerking komen voor de aanpassingspremie.
Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden die de minister daarvoor heeft gesteld en of ze effectief zijn uitgevoerd. De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de aanpassingspremie ter beschikking van het agentschap en legt ze onmiddellijk voor op eenvoudig verzoek van het agentschap.
De werkzaamheden worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009.
```

### flemish-housing-code-government-decree-2021 p-5222f89cc173a4b940c73992 (cited by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
Het agentschap bezorgt de aanvrager binnen een maand nadat het de aanvraag heeft ontvangen, een ontvangstmelding per brief of via een elektronisch bericht, met vermelding van het verdere verloop van de procedure.
Binnen drie maanden nadat de aanvrager de documenten, vermeld in artikel 5.201, vierde lid, heeft voorgelegd, bezorgt het agentschap aan de aanvrager het overzicht van de facturen die in aanmerking worden genomen, en van de overige elementen die nuttig zijn voor de berekening van de aanpassingspremie of de beslissing tot weigering.
Als de aanvrager het niet eens is met het overzicht, vermeld in het tweede lid, kan hij binnen een maand nadat hij het overzicht heeft ontvangen, met een aangetekende brief beroep instellen bij de administrateur-generaal van het agentschap, die een beslissing neemt over de berekeningselementen binnen een termijn van drie maanden. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming betwisten door binnen een maand na de ontvangst ervan met een aangetekende brief beroep in te stellen bij de administrateur-generaal van het agentschap, die binnen een termijn van drie maanden de weigering bevestigt of de berekeningselementen voor de tegemoetkoming aan de aanvrager bezorgt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen drie maanden nadat hij de documenten, vermeld in artikel 5.201, vierde lid, heeft voorgelegd, noch een beslissing tot weigering, noch het overzicht heeft ontvangen, vermeld in het tweede lid, kan de aanvrager binnen een maand met een aangetekende brief beroep aantekenen bij de administrateur-generaal tegen het stilzitten van de administratie die binnen een termijn van drie maanden de aanvraag weigert of de berekeningselementen voor de tegemoetkoming aan de aanvrager bezorgt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Met behoud van de toepassing van artikel 5.200, eerste lid, en na de vastlegging van het benodigde krediet, bezorgt het agentschap de definitieve beslissing tot het verlenen van de aanpassingspremie. Het betaalt de aanpassingspremie uit binnen zes maanden nadat de documenten, vermeld in artikel 5.201, vierde lid, voorgelegd zijn.
```

### flemish-housing-code-government-decree-2021 p-5bcf9fe1b16efe9d9485009b (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
De aanpassingspremie wordt vastgesteld op 50% van de kostprijs, inclusief btw, van de werkzaamheden die in aanmerking worden genomen conform artikel 5.200. De premie wordt afgerond naar het hogere tiental en bedraagt maximaal 1250 euro per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid. Het in aanmerking te nemen investeringsbedrag bedraagt minstens 1.200 euro, inclusief btw, per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid.
De premie wordt berekend op basis van de facturen die daarvoor voorgelegd zijn, en die:
1° betrekking hebben op werkzaamheden die uitgevoerd zijn door een aannemer, die daarvoor facturen op naam van de aanvrager aflevert conform het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of op werkzaamheden uitgevoerd door een dienst die erkend is voor de lokale diensteneconomie conform artikel 4 van het decreet van 22 december 2006 houdende de lokale diensteneconomie;
2° betrekking hebben op de aankoop van materialen of uitrustingsgoederen die de aanvrager zelf heeft verwerkt of geplaatst en die passen binnen de werkzaamheden die in aanmerking worden genomen;
3° dateren van voor de aanvraagdatum, en op de aanvraagdatum maximaal twee jaar oud zijn.
```

### flemish-housing-code-government-decree-2021 p-e7a21a54fcd654e04658921a (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
Als de bewoner al een aanpassingspremie heeft gekregen voor de aanpassing van de technische of sanitaire uitrusting, vermeld in artikel 8, eerste lid, van het besluit van de Vlaamse regering van 18 december 1992 houdende instelling van een aanpassingspremie en een verbeteringspremie voor woningen, kan hij gedurende tien jaar vanaf de aanvraagdatum geen aanpassingspremie aanvragen voor de categorie, vermeld in artikel 5.200, eerste lid, 1°, van dit besluit.
Als de bewoner al een aanpassingspremie heeft gekregen voor de aanpassing van de constructieonderdelen, vermeld in artikel 8, eerste lid, van het voormelde besluit van 18 december 1992, kan hij gedurende tien jaar vanaf de aanvraagdatum geen aanpassingspremie aanvragen voor de categorie, vermeld in artikel 5.200, eerste lid, 2°, van dit besluit.
Als de verhuurder voor een premiewoning al een aanpassingspremie heeft gekregen voor de aanpassing van de technische of sanitaire uitrusting, vermeld in artikel 8, eerste lid, van het voormelde besluit van 18 december 1992, kan hij voor dezelfde premiewoning gedurende tien jaar vanaf de aanvraagdatum geen aanpassingspremie aanvragen voor de categorie, vermeld in artikel 5.200, eerste lid, 1°, van dit besluit.
Als de verhuurder voor een premiewoning al een aanpassingspremie heeft gekregen voor de aanpassing van de constructieonderdelen, vermeld in artikel 8, eerste lid, van het voormelde besluit van 18 december 1992, kan hij voor dezelfde premiewoning gedurende tien jaar vanaf de aanvraagdatum geen aanpassingspremie aanvragen voor de categorie, vermeld in artikel 5.200, eerste lid, 2°, van dit besluit.
```

### flemish-housing-code-government-decree-2021 p-29c985816bdef491cdbf1827 (cited by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
Het agentschap kan de aanvrager aanvullende bewijsstukken vragen om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
```

### flemish-housing-code-government-decree-2021 p-b4b6db1a697e4a6e468260d2 (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
De toezichthouder geeft kennis van de schorsing met een beveiligde zending. Als de toezichthouder een beslissing schorst of vernietigt op de vergadering zelf van het beheersorgaan, wordt de beslissing tot schorsing of vernietiging, binnen twee werkdagen na de mondelinge beslissing tot schorsing of vernietiging, met een beveiligde zending overgemaakt aan het beheersorgaan. Als daaraan niet voldaan is, is de beslissing tot schorsing of vernietiging niet geldig.
Voor de berekening van de termijn, vermeld in dit artikel, is de vervaldag in de termijn begrepen. Als de vervaldag een zaterdag, een zondag of een wettelijke of decretale feestdag is, wordt die verplaatst naar de eerstvolgende werkdag.
Elke beslissing tot schorsing of vernietiging van de toezichthouder vermeldt de geschonden regels, een toelichting over de schending van de regels, of, in voorkomend geval, een motivering over de wijze waarop het algemeen belang is geschonden. Als die vermeldingen ontbreken, is de beslissing niet geldig.
```

### flemish-housing-code-government-decree-2021 p-be05a0ba324973c518970bd0 (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
De 65-plusser heeft op de aanvraagdatum naast de premiewoning geen andere woning volledig in volle eigendom, tenzij het een ongeschikte woning betreft die hij heeft bewoond.
Als de 65-plusser bij de bewoner inwoont, is de 65-plusser een bloed- of aanverwant tot de tweede graad van de bewoner.
```

### flemish-housing-code-government-decree-2021 p-857cc5a32cdaa20de305cd0b (context by lk-98a43b64-1007-49e1-a977-4986122757cf)

```text
In deze titel wordt verstaan onder:
1° aanvrager: een of meer natuurlijke personen die het aanvraagformulier voor een huurwaarborglening ondertekenen en die ook de huurovereenkomst hebben ondertekend of zullen ondertekenen. Elke natuurlijke persoon die de huurovereenkomst heeft ondertekend of zal ondertekenen, wordt van rechtswege als aanvrager beschouwd;
2° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
3° kredietgever: het VWF;
4° ontlener: een of meer natuurlijke personen aan wie een huurwaarborglening is toegestaan, die zich ertoe verbinden de huurwaarborglening terug te betalen en de andere leningsvoorwaarden na te leven;
5° persoon ten laste:
a) het kind dat bij de aanvrager gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de aanvrager dat niet gedomicilieerd is bij hem, maar op regelmatige basis bij hem verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die op het ogenblik waarop hij met pensioen ging, beschouwd werd als ernstig gehandicapt;
6° sanctierentevoet: de rentevoet die maandelijks wordt vastgesteld op basis van de evolutie van de OLO20, de lineaire obligatie met een resterende looptijd van twintig jaar, die berekend wordt volgens de modaliteiten, bepaald in artikel 5.126, §1;
Het aanslagbiljet, vermeld in het eerste lid, 2°, heeft betrekking op de inkomsten van maximaal drie jaar voorafgaand aan de toepassing.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 2°, wordt alleen rekening gehouden met de reële eigen beroepsinkomsten.
Het inkomen, vermeld in het eerste lid, 2°, wordt geïndexeerd volgens de gezondheidsindex van de maand juni van het jaar dat aan de toepassing ervan voorafgaat, met als basis de maand juni van het jaar waarop het inkomen betrekking heeft.
Om als persoon ten laste als vermeld in het eerste lid, 5°, c), te worden beschouwd, gelden dezelfde voorwaarden als die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
Als een persoon ten laste als vermeld in het eerste lid, 5°, a) of b), ook een persoon ten laste is als vermeld in het eerste lid, 5°, c), telt die persoon voor twee personen ten laste.
De sanctierentevoet, vermeld in het eerste lid, 6°, wordt voor elke huurwaarborglening vastgesteld op de datum van de toekenning van de huurwaarborglening en wordt vermeld in de beslissing tot toekenning van de huurwaarborglening. In afwijking van het eerste lid, 6°, stemt de eerste sanctierentevoet die op 1 januari 2019 door de kredietgever wordt toegepast, overeen met de referentierentevoet die wordt gebruikt bij de toekenning van bijzondere sociale leningen, met toepassing van de bepaling, vermeld in het eerste lid, 6°.
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8fcd60803821c02055d9771a (context by lk-e37a76e9-f322-467a-ae17-b08807ba8367, lk-90655a58-4fe1-462d-983d-6c21a480df3f, lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8, lk-563f7a9f-9df8-4dba-964e-b623db4183f5, lk-fb3fb308-4736-4574-9e61-cdf10a6faad0, lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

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
Dossiernummer : 2018012503
Naar boven
Naar boven
```

### brussels-lez-decree-2018-consolidated-2026-11 p-d38834dddedde8f7220c418e (cited by lk-e37a76e9-f322-467a-ae17-b08807ba8367, lk-90655a58-4fe1-462d-983d-6c21a480df3f, lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8, lk-563f7a9f-9df8-4dba-964e-b623db4183f5, lk-fb3fb308-4736-4574-9e61-cdf10a6faad0, lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Titel
2018030279
25 JANUARI 2018. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het instellen van een lage-emissiezone(NOTA : Raadpleging van vroegere versies vanaf 02-02-2018 en tekstbijwerking tot 09-07-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 2 februari 2018
Nummer: 2018030279
bladzijde: 8008
Dossiernummer: 2018-01-25/03
Inwerkingtreding : 2 februari 2018
9 gearchiveerde versies
10 uitvoeringbesluiten
```

### brussels-lez-decree-2018-consolidated-2026-11 p-44d840455479b30ef6a4024d (context by lk-e37a76e9-f322-467a-ae17-b08807ba8367, lk-90655a58-4fe1-462d-983d-6c21a480df3f, lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8, lk-563f7a9f-9df8-4dba-964e-b623db4183f5, lk-fb3fb308-4736-4574-9e61-cdf10a6faad0, lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2870a172cbab2cf97a27f60d (context by lk-e37a76e9-f322-467a-ae17-b08807ba8367, lk-90655a58-4fe1-462d-983d-6c21a480df3f)

```text
L3, L4, L5, L6, L7 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3** Minimum Euro 4 Minimum Euro 5 Verbod Interdiction Verbod Interdiction
*alleen voor N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt en voor N3/
uniquement pour N2 dont la masse réf. > 2 610 kg et les N3
** alleen voor L3, L4, L5/
uniquement pour L3, L4, L5
(1)<BESL 2024-03-14/05, art. 2, 009; Inwerkingtreding : 05-04-2024>
§ 2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:
1° de voertuigen voor speciale doeleinden in de betekenis van het koninklijk besluit van 15 maart 1968 die voldoen aan de definitie van kampeerwagen;
2° [3 de voertuigen, waarbij de nummerplaathouder geregistreerd is als huisvesting verlenende ouder in de bevolkingsregisters of het vreemdelingenregister als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister of als ouder vermeld staat op de geboorteakte en waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals bedoeld in artikel 27.4.1van de Wegcode. Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder. De afwijking kan per ouder slechts voor één enkel voertuig worden gevraagd;]3
[3 2/1° de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten. De afwijking kan per mantelzorger slechts voor één enkel voertuig worden gevraagd;]3
3° de voertuigen waarvan de titularis van de nummerplaat of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, [3 ...]3 houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De afwijking kan per speciale kaart slechts voor één enkel voertuig worden gevraagd;
4° de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen en die niet zijn vermeld in punt 2°. Deze afwijking wordt niet toegekend aan de voertuigen van categorie M2 en M3, klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP, zoals bedoeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968 ;
5° de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen;
6° de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld [2 artikel 4, § 2]2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze meer dan dertig jaar in gebruik zijn genomen;
7° de voertuigen die sedert meer dan dertig jaar in gebruik zijn genomen en die gebruikt worden voor toeristische vrijetijdsdoeleinden of andere commerciële doeleinden waarvoor het "oldtimer voertuig" deel uitmaakt van het "businessconcept";
8° de voertuigen die in noodsituaties of bij reddingswerken worden gebruikt op verzoek van de brandweer, de politie, het leger, de civiele bescherming of de wegenautoriteiten;
9° de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;
10° de voertuigen die speciaal aangepast zijn voor markten, kermissen, optochten en ambulante handel, evenals voor de productie van audiovisuele films;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-99d42a57000233a4893b95ad (cited by lk-e37a76e9-f322-467a-ae17-b08807ba8367, lk-90655a58-4fe1-462d-983d-6c21a480df3f, lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8, lk-563f7a9f-9df8-4dba-964e-b623db4183f5, lk-fb3fb308-4736-4574-9e61-cdf10a6faad0, lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
11° uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;
12° mobiele kranen, zoals bedoeld in artikel 1, § 1, 9 van het koninklijk besluit van 15 maart 1968;
13° de voertuigen van klasse M2 en M3 van klasse I, II en A met een plug-in hybride motorisatie die uitgerust zijn met geofencingtechnologie.
14° de voertuigen van categorie M1 met 8 zitplaatsen, die van de bestuurder niet meegerekend, van categorie M2, van categorie M3 en van categorie N1-I, N1-II en N1-III die exclusief worden ingezet voor het schoolvervoer en voor het collectief vervoer van personen met een handicap, in voorvallend geval, samen met hun materiaal of goederen,en die voor het eerst ingeschreven zijn voor 31 december 2025, en dit tot het voertuig in kwestie de levensduur van 11 jaar bereikt vanaf de eerste inschrijving;
15° de prioritaire voertuigen, bedoeld in artikel 37 van de Wegcode;
16° de voertuigen van de krijgsmacht;
17° de landbouwvoertuigen;
18° tot en met 31 december 2024, de motorvoertuigen die niet beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen van categorie N1 met carrosseriecode BC zoals opgenomen in artikel 1.2. van het Koninklijk Besluit van 15 maart 1968.
§ 3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8.
§ 4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 wordt de euronorm van een voertuig wanneer deze niet gekend is overeenkomstig het volgende lid, bepaald op basis van de datum van eerste inschrijving van het voertuig, in overeenstemming met bijlage 1.
De emissienorm van een nationaal voertuig is niet gekend wanneer dit gegeven niet in de databank van de openbare dienst belast met de inschrijving van de voertuigen is opgenomen. De emissienorm van een buitenlands voertuig is niet gekend wanneer dit gegeven niet op het inschrijvingsbewijs staat.
§ 5. Indien op basis van het Europese gelijkvormigheidsattest of een ander document aanvaard door een overheidsinstantie, een andere emissienorm, een andere categorie of een ander brandstoftype van het voertuig dan vermeld in de DIV en/of LEZ-databank kan worden aangetoond, kan de houder van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen met behulp van deze documenten door een aanvraag tot afwijking in te dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en met 9.
§ 6. Indien, in geval een verkeersgeleiding of wegomleiding door politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van buiten de lage-emissiezone verplicht wordt omgeleid via de lage-emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, zal er voor dit voertuig geen administratieve boete worden opgelegd ]1.
----------
(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 3, 009; Inwerkingtreding : 05-04-2024>
(3)<BESL 2024-03-14/05, art. 3,a,b,c, 009; Inwerkingtreding : 01-01-2025>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8aa4990fe358c97d792fb51a (cited by lk-e37a76e9-f322-467a-ae17-b08807ba8367, lk-90655a58-4fe1-462d-983d-6c21a480df3f, lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8, lk-563f7a9f-9df8-4dba-964e-b623db4183f5, lk-fb3fb308-4736-4574-9e61-cdf10a6faad0, lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 6.§ 1 Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas.
§ 2 De LEZ-dagpas kan maximaal 8 keer per kalenderjaar aangekocht en gebruikt worden door de betrokken nummerplaat [2 en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022]2. Een kalenderjaar loopt steeds van 1 januari en eindigt op 31 december.
Bij de aanvraag van een LEZ-dagpas moeten minstens de onderstaande gegevens worden vermeld:
1° de nummerplaat van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
2° het type van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
3° de euronorm van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
4° het merk van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
5° land van inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
6° datum van eerste inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
7° de brandstof van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
8° identiteit van de aanvrager.
§ 3 De LEZ-dagpas is geldig na betaling van het retributietarief bedoeld in § 4 van dit artikel en geeft aan het motorvoertuig waarvoor de LEZ-dagpas werd aangeschaft het recht op toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
[3 Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse]3.
De LEZ-dagpas wordt geacht betaald te zijn nadat de gebruikte betalingsinstantie bevestigt dat het retributietarief zoals bepaald in § 4 van dit artikel zal uitgevoerd worden.
§ 4 [2 Het retributietarief wordt vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die vallen onder categorie N2 en N3 en op 35 EUR voor alle andere betrokken voertuigen]2. De LEZ-dagpas kan uitsluitend online worden aangekocht. De betaling van het retributietarief moet via elektronische betaalwijze.
§ 5 De aankoop van een LEZ-dagpas is onvoorwaardelijk en niet-restitueerbaar. In geen enkel geval kan er na de aankoop van een LEZ-dagpas terugbetaling worden gevraagd. De datum van de geldigheid van de LEZ-dagpas kan niet meer worden gewijzigd.
(NOTA : Inwerkingtreding van artikel 6 vastgesteld op 01-10-2018 door MB 2018-09-13/06, art. 1)
----------
(1)<BESL 2019-12-12/22, art. 2, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2022-06-30/02, art. 4, 008; Inwerkingtreding : 11-07-2022>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-c92ddc9bf5e3fe842256af00 (context by lk-e37a76e9-f322-467a-ae17-b08807ba8367, lk-90655a58-4fe1-462d-983d-6c21a480df3f)

```text
Art. 4.§ 1 In uitvoering van artikel 3.2.16 van het Wetboek wordt op het grondgebied van het Brussels Hoofdstedelijk Gewest een lage-emissiezone in de zin van onderhavig besluit gecreëerd die het grondgebied van het administratief arrondissement "Brussel-Hoofdstad" omvat,[1 ...]1 afgezien van de weggedeelten die aangeduid zijn als "de Ring" in het Brussels Hoofdstedelijk Gewest.
§ 2 De toegangswegen tot bepaalde overstapparkings, alsook deze die de bereikbaarheid verzekeren tot de Ring voor het vekeer dat van buiten de zone komt, zoals opgenomen in bijlage 2, zijn uitgesloten van de lage-emissiezone.
§ 3 Zonder afbreuk te doen aan artikel 5, is deze lage-emissiezone overeenkomstig artikel 3.2.16, § 1 van het Wetboek, permanent en van toepassing op elk voertuig, ingeschreven in België of in het buitenland, dat de openbare weg in de voornoemde zone gebruikt.
----------
(1)<BESL 2018-09-27/04, art. 2, 002; Inwerkingtreding : 20-10-2018>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-3929148ea663350266c4f04d (cited by lk-e37a76e9-f322-467a-ae17-b08807ba8367, lk-90655a58-4fe1-462d-983d-6c21a480df3f)

```text
Art. 5.[1 § 1. Zonder afbreuk te doen aan paragraaf 2, gezien de emissies van luchtverontreinigende stoffen van de gemotoriseerde voertuigen, is de toegang tot de lage-emissiezone enkel toegelaten voor:
1° de gemotoriseerde voertuigen waarvan de motor geen luchtverontreinigende stoffen uitstoot, zoals elektrische voertuigen en de voertuigen die werken op waterstof;
2° de motorvoertuigen van categorie M1, M2 en M3 van klasse I, klasse II, klasse III, klasse A, klasse B en N1-1, N1-II, en N1-III die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2018 tot en met 31 december 2018,:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm II of 2;
2) de voertuigen met een benzine- of aardgasmotor;
b) vanaf 1 januari 2019 tot en met 31 december 2019:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm III of 3;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
c) vanaf 1 januari 2020 tot en met 31 december 2021:
1) de voertuigen waarvan de dieselmotor ten minste voldoet aan de euronorm IV of 4;
2) de voertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
d) vanaf 1 januari 2022 tot en met 31 december 2024:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm V of 5, 5a of 5b;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:
Categorieën van voertuigen/
Catégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036
M1 Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2990ba9189feb9dae10cdd1e (context by lk-e37a76e9-f322-467a-ae17-b08807ba8367, lk-90655a58-4fe1-462d-983d-6c21a480df3f)

```text
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-I Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-II; N1-III; M2 Diesel Minimum Euro 6 Minimum Euro 6d- TEMP Minimum Euro 6d Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
M3 van klasse I, II en A /
M3 de classe I, II, et A Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Verbod Interdiction
M3 van klasse III en B / M3 de classe III et B Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe
Benzine, LPG, CNG
Essence LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Minimum Euro VIe
N2; N3 Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
L1, L2 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG [1 Autorisé/Toegelaten]1 [1 Minimum Euro 5 ]1 Verbod Interdiction Verbod Interdiction Verbod Interdiction
```

### brussels-lez-decree-2018-consolidated-2026-11 p-eab78c71211a6557868d0995 (context by lk-e37a76e9-f322-467a-ae17-b08807ba8367)

```text
Art. 22. Het besluit treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
HOOFDSTUK 7. - Slotbepalingen
```

### brussels-lez-decree-2018-consolidated-2026-11 p-ee7d2ac626062c002db2286e (cited by lk-e37a76e9-f322-467a-ae17-b08807ba8367)

```text
Art. 23. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financiën en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - Gebruikte data om de norm te bepalen wanneer dit gegeven niet gekend is, in de zin van [1 artikel 5, § 4]1 van het besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-02-2018, p. 8016)
----------
(1)<BESL 2020-05-20/07, art. 4, 004; Inwerkingtreding : 28-05-2020>
Gewijzigdbdoor :
<BESL 2022-06-30/02, art. 12, 008; Inwerkingtreding : 11-07-2022>
<BESL 2024-03-14/05, art. 7, 009; Inwerkingtreding : 05-04-2024> Art. N2. Bijlage 2. - Toegangswegen tot bepaalde de overstapparkings alsook tot delen van wegen die naar de Ring leiden en die niet tot de Lage-Emissiezone behoren.
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-02-2018, p. 8020)
Gewijzigd door:
<BESL 2019-12-12/22, art. 4, 003; Inwerkingtreding : 01-01-2020>
<BESL 2022-06-30/02, art. 13, 008; Inwerkingtreding : 01-04-2021>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-6a4d1d8c7aa578680c469931 (context by lk-e37a76e9-f322-467a-ae17-b08807ba8367)

```text
Handtekening
Brussel, 25 januari 2018.
Voor de Brusselse Hoofdstedelijke Regering :
De Minister-President van de Brusselse Hoofdstedelijke Regering,
R. VERVOORT
De Minister van Financiën, Begroting, Externe betrekkingen, en Ontwikkelingssamenwerking,
G. VANHENGEL
De Minister van Mobiliteit en Openbare Werken,
P. SMET
De Minister van Huisvesting, Levenskwaliteit, Leefmilieu en Energie,
C. FREMAULT
De Staatsecretaris bevoegd voor Informaticabeleid, Digitalisering, Gelijke Kansen, Verkeersveiligheid,
B. DEBAETS
```

### brussels-lez-decree-2018-consolidated-2026-11 p-4a2d2913cc3af35b2a46166a (context by lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8, lk-563f7a9f-9df8-4dba-964e-b623db4183f5, lk-fb3fb308-4736-4574-9e61-cdf10a6faad0, lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
(3)<BESL 2024-03-14/05, art. 4, 009; Inwerkingtreding : 26-03-2024>
HOOFDSTUK 3. - Afwijkingen en registraties
Afdeling 1. - Aanduiding van de personeelsleden
```

### brussels-lez-gazette-2022-07-11 p-fdbd9a0101ac056454001b02 (context by lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8)

```text
§ 6. Indien, in geval een verkeersgeleiding of wegomleiding door § 6. Si, en cas de déviation ou contournement du trafic imposé par la
politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van police ou le gestionnaire de voirie, le trafic de transit de l’extérieur de
buiten de lage-emissiezone verplicht wordt omgeleid via de lage- la zone de basses émissions est obligatoirement dévié en passant à
emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet l’intérieur de la zone de basses émissions et que cette situation fait en
beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, sorte qu’un véhicule ne répondant pas aux critères d’accès circule dans
zal er voor dit voertuig geen administratieve boete worden opgelegd.” la zone de basses émissions, aucune amende administrative ne sera
infligée pour ce véhicule. ».
55408 BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE
```

### brussels-lez-gazette-2022-07-11 p-e0a32375f48ff0e21d6e0137 (cited by lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8)

```text
Art. 4. In artikel 6 van hetzelfde besluit worden de volgende Art. 4. Dans l’article 6 du même arrêté, les modifications suivantes
wijzigingen aangebracht: sont apportées :
1° in §2, eerste lid wordt de zin “De LEZ-dagpas kan maximaal 8 keer 1° au paragraphe 2, alinéa 1er, la phrase « Le pass LEZ d’une journée
per kalenderjaar aangekocht en gebruikt worden door de betrokken peut être acheté au maximum 8 fois sur une année calendrier et utilisé
nummerplaat” aangevuld met de woorden “en maximaal 24 keer per par la plaque d’immatriculation concernée » est complétée par les mots
kalenderjaar vanaf 15 juli 2022.”; « et au maximum 24 fois par année à partir du 15 juillet 2022 » ;
2° in §4 wordt de zin “Het retributietarief wordt vastgesteld op 35 2° au paragraphe 4, la phrase « Le tarif de rétribution est fixé à 35
EUR.” vervangen door de volgende zin: “Het retributietarief wordt EUR. » est remplacée par la phrase « Le tarif de rétribution est fixé à 20
vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de EUR pour les véhicules à moteur des catégories L1, L2, L3, L4, L5, L6 et
categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die L7 ; à 50 EUR pour les véhicules à moteur des catégories N2 et N3 et à
vallen onder categorie N2 en N3 en op 35 EUR voor alle andere 35 euros pour tous les autres véhicules concernés. ».
betrokken voertuigen.”.
```

### brussels-lez-gazette-2022-07-11 p-51296c12a5d7292f03f9eb8d (context by lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8)

```text
Art. 5. In artikel 8 van hetzelfde besluit, gewijzigd bij de besluiten Art. 5. Dans l’article 8 du même arrêté, modifié par les arrêtés du
van de Brusselse Hoofdstedelijke Regering van 20 mei 2020 en Gouvernement de la Région de Bruxelles-Capitale du 20 mai 2020 et du
17 december 2020, worden de volgende wijzigingen aangebracht : 17 décembre 2020, les modifications suivantes sont apportées :
1° in het eerste lid, worden de woorden “zoals bedoeld in artikel 5, 1° à l’alinéa 1er, les mots « telle que visée à l’article 5, § 3 » sont
§3” vervangen door de woorden “met betrekking tot een voertuig remplacés par les mots « concernant un véhicule visé à l’article 5, § 2,
opgenomen in artikel 5, §2, 1° (indien het voertuig niet ingeschreven is 1° (si le véhicule n’est pas immatriculé en Belgique), 2°, 3°, 4° et 7° à
in België), 2°, 3°, 4° en 7° tot en met 14°”. 14 » ;
2° Tussen lid 9 en lid 10 wordt een volgend lid opgenomen: 2° un alinéa rédigé comme suit est inséré entre les alinéas 9 et 10 :
“ Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de « Bruxelles-Fiscalité accorde les dérogations concernant les véhicules
voertuigen opgenomen in artikel 5, §2, 1° (indien de voertuigen visés à l’article 5, § 2, 1° (si les véhicules sont immatriculés en Belgique),
ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de 5°, 6° et 15° à 18° sur la base des informations visées à l’article 17, 1° et
informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit 5°. Bruxelles-Fiscalité publie les dérogations sur son site internet. ».
publiceert de afwijkingen op zijn website.
```

### brussels-lez-decree-2018-consolidated-2026-11 p-fff56aae6c4aafceb5a2d174 (context by lk-fb3fb308-4736-4574-9e61-cdf10a6faad0)

```text
Tekst
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-f2fc9059583bcdf96a96d108 (cited by lk-fb3fb308-4736-4574-9e61-cdf10a6faad0)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1° Wetboek: de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;
3° CIBG: Het Centrum voor Informatica voor het Brusselse Gewest;
4° Motorvoertuigen van categorie M1: motorvoertuigen uit categorie M1, bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
5° Motorvoertuigen van categorie M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B: de motorvoertuigen uit deze categorieën zoals bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
6° Motorvoertuigen van categorie N1-I: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa minder is dan of gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I;
7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend met gewichtsklassen N1-II;
8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.760 kg, overeenstemmend met gewichtsklassen N1-III;
9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie; het betreft de massa van het voertuig in rijklare toestand, verminderd met een massa van 75 kg voor de bestuurder en vermeerderd met een massa van 100 kg;
10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk besluit van 15 maart 1968;
11° Motorvoertuigen van categorie L1, L2, L3, L4, L5, L6, L7: motorvoertuigen uit categorie L1, L2, L3, L4, L5, L6, L7, bedoeld in het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen.;
12° Euronorm I, II, III, IV, V, EEV, VI, VId ou VIe: de norm die van toepassing is op de voertuigen uit de categorieën M3 die voldoen aan de emissienormen, bedoeld in de Europese richtlijnen 88/77/EEG en 2005/55/EG en in de verordening (EG) nr. 595/2009;
13° Euronorm 1, 2, 3, 4, 5, 6, 6d-TEMP of 6d: de norm die van toepassing is op de personenwagens en lichte bedrijfsvoertuigen die voldoen aan de corresponderende emissienormen, bedoeld in richtlijn 70/220/EEG en in de verordeningen (EG) nrs. 715/2007 en 136/2014;
14° Aardgas: vloeibaar of samengeperst aardgas;
15° Koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
16° Ring: openbare weg ingedeeld in de categorie van de autosnelwegen en "Ring om Brussel" genoemd in het koninklijk besluit van 15 mei 1981 waarbij de autosnelweg "Ring om Brussel" aan het stelsel van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen wordt onderworpen;
17° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, bedoeld bij artikel 37, § 19, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
18° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;
19° ANPR camera: camera die automatisch nummerplaten herkent;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a4a349373cc0624f3992e882 (cited by lk-fb3fb308-4736-4574-9e61-cdf10a6faad0)

```text
20° Elektrisch voertuig: voertuig dat uitsluitend aangedreven wordt door een elektromotor;
21° Voertuig dat werkt op waterstof: voertuig dat waterstof gebruikt als enige energiebron;
22° Brussel Mobiliteit: Administratie van de Gewestelijk Overheidsdienst Brussel belast met uitrustingen, infrastructuur en vervoer;
23° Brussel Preventie en Veiligheid: Brussel Preventie en Veiligheid zoals opgericht door de Ordonnantie van 28 mei 2015 tot oprichting van een instelling van openbaar nut waarin het beheer van het preventie- en veiligheidsbeleid in het Brussels Hoofdstedelijk Gewest is samengebracht;
24° Voertuig met plug-in hybride motorisatie: voertuig dat een dubbele motor combineert, een verbrandingsmotor enerzijds en een elektromotor anderzijds, waarvan de tractiebatterij ontworpen is om te worden opgeladen door aansluiting op een externe energiebron;
25° Geofencingtechnologie: geolokaliseringstechnologie waarmee gegarandeerd kan worden dat het plug-in hybride voertuig uitsluitend de elektromotor gebruikt binnen de Lage-emissiezone.
26° : Landbouwvoertuigen: voertuigen van categorie T en C zoals opgenomen in artikel 1, § 1, 5. en 6. van het Koninklijk Besluit van 15 maart 1968]1.
[2 27° mantelzorger met sociale rechten: de mantelzorger die erkend is voor de toekenning van sociale rechten in de zin van artikel 4/1 van de wet van 12 mei 2014 betreffende de erkenning van de mantelzorger;
28° mobiele controle: de controle op de openbare weg zoals bedoeld in artikel 3.2.19 van het Wetboek.]2
----------
(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 1, 009; Inwerkingtreding : 05-04-2024>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-b40343b9edc2fcfa3c93f431 (context by lk-fb3fb308-4736-4574-9e61-cdf10a6faad0)

```text
Art. 2. Voor de toepassing van dit besluit worden met voertuigen die werken op een benzinemotor gelijkgesteld:
1° De voertuigen die werken op LPG;
2° De voertuigen die werken op bio-ethanol.
```

### brussels-lez-decree-2024-03-14 p-80e4e4c9ebcd1f962c981f24 (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 3. In artikel 5, § 2 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
a) de bepaling onder 2° wordt vervangen als volgt:
"de voertuigen, waarbij de nummerplaathouder geregistreerd is als huisvesting verlenende ouder in de bevolkingsregisters of het vreemdelingenregister als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister of als ouder vermeld staat op de geboorteakte en waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals bedoeld in artikel 27.4.1van de Wegcode. Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder. De afwijking kan per ouder slechts voor één enkel voertuig worden gevraagd;";
b) een nieuw 2/1° wordt ingevoegd, luidende:
"de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten. De afwijking kan per mantelzorger slechts voor één enkel voertuig worden gevraagd;";
c) in de bepaling onder 3° worden de woorden "recht heeft op een verhoogde tegemoetkoming en", opgeheven;
d) in de bepaling onder 6° worden de woorden "artikel 4, § 3" vervangen door de woorden "artikel 4, § 2".
```

### brussels-lez-decree-2024-03-14 p-0299c0c237396fbf7972cccb (cited by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 4. In artikel 6, § 3 van hetzelfde besluit, wordt het tweede lid vervangen als volgt:
"Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."
```

### brussels-lez-decree-2024-03-14 p-dada938609ad70edf55137ef (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 5. In artikel 8, eerste lid, van hetzelfde besluit wordt het woord "2° /1," ingevoegd tussen de woorden "2°, " en "3° ".
```

### brussels-lez-decree-2024-03-14 p-c13bde9c0a7aff6b697be2ae (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, in de tabel onder punt "5. Voertuigen van categorie M3, N3 of N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt", in de laatste rij, tweede kolom, worden de woorden "Euro Ve" vervangen door de woorden "Euro VIe".
```

### brussels-lez-decree-2024-03-14 p-1ded4343fc036942bf8fe52d (cited by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 8. De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025.
```

### brussels-lez-decree-2024-03-14 p-ae8186a4b17ef6f709f88d4b (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 9. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financiën en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-decree-2024-03-14 p-e51683e78c4cf5b158892870 (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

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
Dossiernummer : 2024031405
Naar boven
Naar boven
```

### brussels-lez-decree-2024-03-14 p-e503f007db3deec9a824c91f (cited by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Titel
2024002730
14 MAART 2024. - Besluit van de Brusselse Hoofdstedelijke Regering van 14/03/2024 tot wijziging, met het oog op het instellen van meer flexibiliteit voor mantelzorgers en personen met beperkte mobiliteit, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 26 maart 2024
Nummer: 2024002730
bladzijde: 37271
Dossiernummer: 2024-03-14/05
Inwerkingtreding : 5 april 2024
Deze tekst wijzigt de volgende tekst:
2018030279
```

### brussels-lez-decree-2024-03-14 p-0236988158e4bc22d4716474 (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Inhoudstafel
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b16f69443a65b86f904b37fa (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 63. § 1. Vanaf de start tot het einde van de bouwplaats is de verzoeker verantwoordelijk voor het beheer ervan om de leefbaarheid van de openbare weg te vrijwaren.
Te dien einde moet de verzoeker :
1° het terrein van de bouwplaats afsluiten met afsluitingen ;
2° de aanhorigheden van de openbare weg gelegen op het terrein van de bouwplaats en in de onmiddellijke omgeving, beschermen ;
3° het terrein van de bouwplaats en de onmiddellijke omgeving in goede staat houden wat betreft orde en netheid ;
4° signalisatie aanbrengen op zijn terrein en in de omgeving ;
5° verlichting aanbrengen op zijn terrein en in de onmiddellijke omgeving ;
6° indien nodig, de bouwplaats in fasen uitvoeren ;
7° het verkeer van de bouwplaatsvoertuigen over vastgestelde routes regelen ;
8° langs het terrein van de bouwplaats, op de openbare weg, de ruimte aangeven die is voorbehouden voor de verplaatsingen van de actieve gebruikers ;
9° langs het terrein van de bouwplaats en de onmiddellijke omgeving, het verkeer verzekeren van voertuigen die een openbare dienst verzekeren ;
10° de toegang tot de naburige gebouwen verzekeren ;
11° zorgen voor de toegang tot de ingangen van metrostations, haltes van het openbaar vervoer, taxistandplaatsen, zones voor het laden en lossen van goederen en plaatsen en installaties voor personen met beperkte mobiliteit ;
12° geen enkel materiaal, materieel, toestel of voertuig van de bouwplaats buiten zijn terrein plaatsen.
De Regering kan de bovenstaande voorschriften nader bepalen en eender welk ander voorschrift vaststellen dat van aard is de leefbaarheid van de openbare weg te verzekeren en de afsluitingen en de omgeving van de bouwplaats te verfraaien.
§ 2. Tijdens de werken en voor zover de leefbaarheid van de openbare weg dit vereist, mag de bestuurder, mits gegronde motivering, aan een verzoeker bevelen zijn werken stil te leggen en ze, in voorkomend geval, te hervatten op de door hem bepaalde datum.
Werfuren
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4b4b4352cffcf2d6be29d10a (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 64. § 1. De verzoeker is gehouden op alle werven werken te organiseren op een manier waardoor de duur van de werken wordt beperkt ; in dit verband moet hij gebruik maken van de meest uitgebreid mogelijke werfuren waarbinnen hij geautoriseerd is te werken. De Regering kan bepaalde werven vrijstellen van deze verplichting wegens van hun miniem belang of wegens van het gebrek aan pertinentie van deze vereiste voor de betrokken werf.
De wegbestuurder kan op elk moment aan de verzoeker vragen om het voorgaande lid te rechtvaardigen.
§ 2. Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden.
Binnen dit kader, kan een onderscheid gemaakt worden tussen verschillende categorieën van werken, zoals :
- de werken die plaatsvinden in een tunnel ;
- de werken in open lucht met betrekking tot tramlijnen ;
- andere werken in open lucht ;
- onafhankelijk van de omgeving waarin ze plaatsvinden, de werken die geen geluidsoverlast en/of trillingen veroorzaken.
§ 3. De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2.
In dit kader, dient de verzoeker :
- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;
- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan.
HOOFDSTUK 3. - Aan het einde van de bouwplaats
Einde van de bouwplaats
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-49bf503d2da41f35070c11a9 (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 65. § 1. Zodra de werken zijn voltooid, geeft de verzoeker het terrein van de bouwplaats vrij en haalt hij alle bouwplaatsmaterieel weg teneinde de leefbaarheid van de openbare weg te herstellen overeenkomstig de leefbaarheid die bestond vóór de werken of de leefbaarheid die moet bestaan na afloop van de werken. De termijn tussen het moment waarop de werken worden beëindigd en het vrijgeven van de bouwplaats en het weghalen van het materiaal mag niet meer bedragen dan drie werkdagen.
Hoe dan ook, schikt de verzoeker zich naar de voorschriften van de uitvoeringsvergunning of van de bijzondere uitvoeringsvoorwaarden.
§ 2. De dag waarop er volledig is voldaan aan alle verplichtingen zoals bedoeld in § 1, brengt de verzoeker de bevoegde wegbestuurder daarvan op de hoogte.
Binnen de tien werkdagen die volgen op de vervulling van de formaliteit zoals bedoeld in lid 1, kan de bevoegde bestuurder aan de verzoeker laten weten :
- dat hij niet beschouwt dat de bouwplaats is beëindigd ;
- welke problemen inzake leefbaarheid hij heeft vastgesteld en op grond waarvan hij tot deze conclusie komt ;
- welke maatregelen de verzoeker moet nemen om de leefbaarheid van de openbare weg te verzekeren overeenkomstig de eisen van § 1.
Wanneer de verzoeker meent dat hij de maatregelen zoals bedoeld in het tweede lid volledig heeft uitgevoerd, zijn §§ 1 en 2 opnieuw toepasselijk.
§ 3. Het einde van de bouwplaats wordt bereikt op het einde van de termijn zoals bedoeld in § 2, tweede lid, bij gebrek aan verzet vanwege de bevoegde bestuurder dat voldoet aan alle voorwaarden waarin deze bepaling voorziet.
Vrijgave van de bankwaarborg
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7d8a34fd5ad3e97b6db051e5 (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0cffdbec3f23f698ee8e3028 (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0feb4e2c164e7e1facb1785 (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cb3c02aa292529715ed5aeb0 (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek.
TITEL 2. - Bouwplaatsverplichtingen
HOOFDSTUK 1. - Vóór het begin van de bouwplaats
Afdeling 1. - Actieve informatie
Informatie van de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4badd7aecc225654b2b96b1e (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 56. § 1. De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :
- ofwel een bericht van opstarting van de bouwplaats, met vermelding van de exacte datum van het begin van de bouwplaats ;
- ofwel een bericht van afzien van de bouwplaats.
§ 2. Wordt er, vóór aanvang van de bouwplaats, een verzoek of een voorstel ingediend tot wijziging van de begindatum van de bouwplaats zoals voorzien in de uitvoeringsvergunning, dan mag de bouwplaats niet beginnen zolang er geen uitspraak is gedaan over dit verzoek of dit voorstel.
§ 3. Is de begindatum van de bouwplaats al meegedeeld overeenkomstig § 1, dan dient de verzoeker of zijn afgevaardigde die naderhand een gewijzigde uitvoeringsvergunning wat betreft de begindatum van de bouwplaats heeft ontvangen onmiddellijk een wijzigingsbericht van opstarting van bouwplaats in en bevestigt hij opnieuw, desgevallend, dat de einddatum van de werken wordt vastgesteld overeenkomstig hetgeen wordt opgelegd door de gewijzigde uitvoeringsvergunning.
Informatie aan weggebruikers en omwonenden
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 49. Entrée en vigueur
§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;
2° Dans le livre II, titre 5, chapitre 1er, section 1re, la sous-section 4, relative à la possibilité de délégation à la Commission;
3° L'article 45, relatif à la demande d'autorisation modificative introduite par un impétrant non coordonné;
4° L'article 62, relatif à l'identification du matériel;
5° Le livre VI, relatif aux recours;
6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;
7° L'article 91 en ce qu'il abroge, dans l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie :
a) le titre 3, relatif à la coordination des chantiers;
b) le livre V relatif aux recours.
§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :
1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;
2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :
a) L'article 8, relatif aux autres décisions à charger dans le système informatique;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;
c) L'article 33, relatif à l'identification du matériel;
d) L'article 46, § 2, 2°.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-road-works-implementing-decree-2019-04-04 p-657425483305795fa8dcb986 (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 39. Horaires du chantier
§ 1er. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux autres que ceux visés aux paragraphes suivants ont lieu :
1° De 6 heures à 22 heures en continu pour :
a) les chantiers de niveau 1 ou 2 au sens de l'article 85 de l'ordonnance;
b) les chantiers programmés exécutés sur les voiries de classe A0 à A2 au sens de l'annexe 1 du présent arrêté;
c) les chantiers programmés exécutés sur les voiries de classe A3 au sens de l'annexe 1 du présent arrêté lorsqu'ils sont situés dans une zone d'hyper-coordination.
2° pendant minimum 7h30 en continu entre :
a) 7 heures et 19 heures pour les autres chantiers des impétrants institutionnels;
b) 6 heures et 22 heures pour les chantiers des impétrants non-institutionnels.
§ 2. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux suivants ont lieu dans les plages horaires suivantes :
1° Travaux en tunnel : de minuit à 6 heures, en continu;
2° Travaux aux lignes de tram à l'air libre : pendant minimum 7h30 en continu, soit entre 22 heures et 6 heures, soit entre 7 heures et 19 heures; si nécessaire, les travaux peuvent commencer dès 6 heures ou se terminer à 22 heures.
§ 3. En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :
1° En cas d'urgence;
2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires.
§ 4. Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents.
```

### brussels-road-works-implementing-decree-2019-04-04 p-cdc55ee8012da0243efcc159 (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 40. Interdiction d'exécution de chantier soumis à autorisation durant la période de fin d'année.
Sauf urgence ou dérogation accordée par l'administrateur dans l'autorisation d'exécution de chantier, un chantier soumis à autorisation ne peut pas se dérouler durant la période de fin d'année fixée par la Commission.
Si, en dehors des exceptions visées à l'alinéa 1er, un chantier n'est pas arrivé à son terme au moment où débute cette période de fin d'année, l'impétrant :
1° interrompt les travaux jusqu'à la fin de la période de fin d'année;
2° pendant la période de fin d'année, se conforme à l'invitation de l'administrateur de soit restaurer provisoirement la viabilité de la voirie, soit limiter autant que possible l'emprise du chantier dans le respect des obligations imposées par l'ordonnance, le présent arrêté et l'autorisation d'exécution de chantier.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
Art. 2. Voor de toepassing van deze ordonnantie wordt begrepen onder :
1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :
a) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;
b) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;
2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;
3° Gecoördineerde bouwplaats : een bouwplaats die meerdere verzoekers heeft, en in het kader waarvan de verschil-lende administratieve en technische taken van elk van deze verzoeker gecoördineerd worden ;
4° Terrein : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, die de werkzone en de ruimtes omvat waarvan de leefbaarheid aangetast wordt of moet worden wegens de indirecte behoeftes van de uitvoering van de bouwplaats omgeeft, hierbij inbegrepen :
- de los- en laadzones voor materialen en bouwplaatsmaterialen ;
- de parkeerplaatsen voor toestellen en voertuigen voor de bouwplaats ;
- wanneer de bouwplaats wordt uitgevoerd onder of boven de openbare weg, de orthogonaal op de oppervlakte van de openbare weg geprojecteerde zones ;
5° Regering : de Brusselse Hoofdstedelijke Regering ;
6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;
7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;
8° Institutionele verzoeker : een van de volgende personen :
a) de verzoekers die afhangen van een federale, gewestelijke, gemeenschaps-, provinciale of gemeentelijke administratie ;
b) de politiezones ;
c) de MIVB ;
d) Vivaqua ;
e) de Haven van Brussel ;
f) Leefmilieu Brussel-BIM ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (context by lk-217578b3-e045-48bf-97e7-d291f2fd60dd)

```text
g) Beliris ;
h) de naamloze vennootschap van publiek recht Infrabel ;
i) de naamloze vennootschap van publiek recht Citeo ;
j) de verzoekers waarvoor een wetgeving of sectorale reglementering het recht erkent om werken op de openbare weg uit te voeren ;
9° Installaties :
a) de kabels, wachtleidingen, bovengrondse kabels of kabelkanalen, hierbij inbegrepen de verwante uitrustingen en bouwwerken ervan ;
b) de basisstations, steunen, antennes en telefoon- en semafoonantennesites, in de betekenis van de wet van 13 juni 2005 betreffende de elektronische communicatie ;
10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;
11° Uitvoeringsperiode : de periode van het jaar tijdens welke de bouwplaats wordt uitgevoerd, bepaald in uur, dag, week, halve maand, maand of trimester ;
12° Omwonende : iedere persoon die, voor private of professionele doeleinden, een gebouw of een gedeelte van een gebouw bezet langs het gedeelte van de openbare weg dat het voorwerp is van de bouwplaats ;
13° Informaticasysteem : het informaticasysteem dat door artikel 9 van de huidige ordonnantie wordt ingesteld ;
14° Dringende noodzakelijkheid : situatie waarin er
a) een risico bestaat op aantasting :
- hetzij van de integriteit van de personen ;
- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;
- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;
- hetzij van de continuïteit van de hulpdiensten ;
- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;
b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;
15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;
```

### flemish-permit-government-decree-2015 p-2a39630564231c3c48a68b3d (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
De gewestelijke omgevingsambtenaar is in eerste administratieve aanleg bevoegd om een beslissing te nemen over de volgende vergunningsaanvragen :
1° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de vereenvoudigde vergunningsprocedure;
2° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de gewone procedure en het advies van de gewestelijke omgevingsvergunningscommissie in de desbetreffende aanleg niet hoeft te worden gevraagd.
De gewestelijke omgevingsambtenaar is bevoegd om een beslissing te nemen over beroepen tegen beslissingen over vergunningsaanvragen, waarvoor de deputatie in eerste administratieve aanleg bevoegd is, als de aanvragen behandeld zijn conform de vereenvoudigde vergunningsprocedure.
In procedures waarvoor de beslissingsbevoegdheid zich op gewestelijk niveau situeert, is de gewestelijke omgevingsambtenaar gemachtigd om:
1° te beslissen over de toepassing van:
a) de administratieve lus, vermeld in artikel 13 van het decreet van 25 april 2014;
b) het toestaan van wijzigingen aan de vergunningsaanvraag, vermeld in artikel 30, 45 en 64 van het decreet van 25 april 2014;
2° het vergunningsbesluit aan te passen conform artikel 79 van het decreet van 25 april 2014.
De regeling, vermeld in het eerste, tweede en derde lid, houdt niet in dat de Vlaamse Regering de mogelijkheid om beslissingen te nemen, verliest.
```

### flemish-permit-government-decree-2015 p-69895b3f44ba44374f4103b1 (cited by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :
1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :
a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;
b) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;
c) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;
d) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;
e) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM.
2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;
3° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige kleinhandelsactiviteiten met een netto handelsoppervlakte van maximaal 20.000 vierkante meter;
4° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige wijzigingen van de vegetatie als vermeld in artikel 9bis, § 7, en artikel 13, § 4 en § 5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan.
```

### flemish-permit-government-decree-2015 p-f3c4c9293170448c0da47777 (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
De vereenvoudigde vergunningsprocedure is van toepassing op :
1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :
a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;
b) de handelingen hebben geen betrekking op :
1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;
ii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;
iii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;
2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;
3) uitgevoerd buiten industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;
ii) het verbouwen van kleinere gebouwen en constructies waardoor die dezelfde oppervlakte bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 500 vierkante meter;
4) uitgevoerd buiten een industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;
ii) het verbouwen van kleinere gebouwen of constructies waardoor die een brutovolume van meer dan 3000 kubieke meter bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 3000 kubieke meter;
5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :
i) het ontbossen;
ii) het aanmerkelijk wijzigen van het reliëf van de bodem;
iii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;
```

### flemish-permit-decree-2014 p-ce3621ff4b2c0a36eec7c686 (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
§ 2. De vereenvoudigde vergunningsprocedure is van toepassing voor:
1° een beperkte verandering van een vergund project;
2° een project dat uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM;
3° de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst, tenzij de wijziging of aanvulling van de indelingslijst tot gevolg heeft dat een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd;
4° de types van projecten die door de Vlaamse Regering worden aangewezen.
De Vlaamse Regering bepaalt de criteria waaronder de vergunningverlenende overheid vaststelt dat een verandering van een vergund project beperkt is als vermeld in het eerste lid, 1°.
```

### flemish-permit-decree-2014 p-20818f5d529b7a4d6e4fe6bc (cited by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:
1° een milieueffectrapport;
2° een veiligheidsrapport;
3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
```

### flemish-permit-decree-2014 p-d404a2c2e05d2279ac855364 (cited by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg.
```

### flemish-permit-decree-2014 p-2c38e20ce50ebd8c9651c9ae (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
§ 1. Als de aanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat, roept het college van burgemeester en schepenen, in voorkomend geval op verzoek van de bevoegde overheid, vermeld in artikel 15, de gemeenteraad samen om te beslissen over de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg.
De gemeenteraad spreekt zich uit over de ligging, de breedte en de uitrusting van de gemeenteweg, en over de eventuele opname in het openbaar domein. Hierbij wordt rekening gehouden met de doelstellingen en principes, vermeld in artikel 3 en 4 van het decreet van 3 mei 2019 houdende de gemeentewegen, en in voorkomend geval met het gemeentelijk beleidskader en afwegingskader, vermeld in artikel 6 van het decreet van 3 mei 2019 houdende de gemeentewegen. De gemeenteraad kan daarbij voorwaarden opleggen en lasten verbinden, die de bevoegde overheid in de eventuele vergunning opneemt.
```

### flemish-permit-government-decree-2015 p-8671cdd393691dcf5bedd2f9 (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
Als het departement vaststelt of op basis van technische indicaties verwacht dat een algemene technische storing minimaal veertien dagen de digitale indiening of behandeling van aanvragen, verzoeken, meldingen of beroepen in het gedrang brengt of zal brengen, brengt het de Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, daarvan op de hoogte.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, worden gemachtigd om, na daarvan op de hoogte te zijn gebracht, tijdelijk de analoge indiening of indiening per digitale drager en analoge behandeling toe te laten of te verplichten. De voormelde ministers kunnen daarbij een onderscheid maken tussen de soorten aanvragen, verzoeken of ambtshalve initiatieven of meldingen, vermeld in artikel 14/1, tweede lid, van het decreet van 25 april 2014, de verschillende vergunningsplichten, vermeld in artikel 5 van het voormelde decreet, en het feit of het een aanvraag, een verzoek of een melding betreft. De voormelde ministers bepalen in één of meerdere beslissingen het begin en het einde van de langdurige technische storing.
Het bevoegd bestuur bepaalt in het geval van een tijdelijk toegelaten of verplichte analoge indiening of behandeling het aantal benodigde exemplaren van de aanvraag, het verzoek of de melding.
De beslissingstermijnen van de met toepassing van dit artikel met een analoge zending ingediende aanvragen, verzoeken of meldingen worden met veertien dagen verlengd.".
```

### flemish-permit-government-decree-2015 p-b2b305f72801aa9e877a501e (cited by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
Voor vergunningsaanvragen voor projecten of voor veranderingen aan projecten die minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, omvatten, is de vereenvoudigde vergunningsprocedure van toepassing als voldaan is aan al de volgende voorwaarden :
1° de vergunningsplichtige exploitatie valt onder de toepassing van artikel 11, 1°, a), b) en d);
2° de stedenbouwkundige handelingen vallen onder de toepassing van artikel 13.
3° de kleinhandelsactiviteiten vallen onder de toepassing van artikel 11, 3° ;
4° de vegetatiewijzigingen vallen onder de toepassing van artikel 11, 4°.
```

### flemish-permit-government-decree-2015 p-953d71056089535ed79a5b0e (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
Als een vergunningsaanvraag of een beroep uitgaat van een instantie die conform artikel 35, 37, 38/1 of 38/3 advies moet uitbrengen, verleent die instantie geen advies.
```

### flemish-vlarem-ii-1995 p-572f98e7f93f53e03073c68a (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b9f61c82ddf76f187b9da439 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§1. De exploitant van een inrichting, die ingedeeld is in klasse 1, houdt een register of een alternatieve informatiedrager bij waarin ten minste de aard en de hoeveelheden van de opgeslagen brandbare vloeistoffen worden vermeld.
Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de in het bedrijf aanwezige hoeveelheden brandbare vloeistoffen te bepalen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-c2299fb3f49a03d011abafa7 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand.
```

### flemish-vlarem-ii-1995 p-0757740560e4a7619726e12c (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.8. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen brandbare vloeistoffen en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste éénmaal per jaar worden deze instructies door de exploitant geëvalueerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-9cb6be9a58efa360ed48daf1 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§3. Voor installaties waarop het Algemeen Reglement op de Elektrische Installaties nog niet van toepassing is, geschiedt de zone-indeling overeenkomstig artikel 105 van dit Algemeen Reglement.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-74a5f7c63978ac49c1dd2210 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§ 2. Deze voorzieningen en hun toegangswegen zijn steeds gemakkelijk en veilig toegankelijk en maken het mogelijk de metingen en monsternames op veilige wijze te verrichten.
```

### flemish-vlarem-ii-1995 p-6ed2c2c1a5ff86665f3982d6 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 4.1.4.2. (vanaf 2017-02-23)
De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
```

### flemish-vlarem-ii-1995 p-2f725a91dfe35a4f57c26d2e (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 4.1.5.2. (vanaf 2017-02-23)
Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherming op het werk. Bij ontstentenis van deze beide organen worden de documenten en gegevens ter beschikking gesteld van de syndicale delegatie van de onderneming.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-accessibility-decree-2009 p-90f8705c877880c34acf2e13 (cited by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Artikel 10. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 9.
Inhoud
```

### flemish-accessibility-decree-2009 p-4c73fd46a998767f32527b15 (cited by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
§ 1. Bij handelingen aan de bestaande toegang tot een publiek toegankelijke constructie of tot de publiek toegankelijke delen ervan, en in de gevallen, waarin artikel 9 van toepassing is, is dit besluit ook van toepassing op minstens één toegangspad dat leidt tot de toegang die aan de bepalingen van dit besluit voldoet en dat vertrekt vanaf het openbaar domein, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer.
```

### flemish-accessibility-decree-2009 p-fd18d83ac8d215753e56ce20 (cited by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
§ 2. Als de constructie over een eigen parkeervoorziening beschikt, is dit besluit ook van toepassing op minstens één toegangspad dat vertrekt vanaf de parkeervoorziening en leidt naar het toegangspad, vermeld in paragraaf 1 of naar de toegang die aan de bepalingen van dit besluit voldoet, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer.
```

### flemish-accessibility-decree-2009 p-c2044f0c61efd9cf1de57ad8 (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
HOOFDSTUK III. Normbepalingen (... - ...)
```

### flemish-accessibility-decree-2009 p-6dc293202e1f5e21f8f553d0 (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
§ 2. Dit besluit is niet van toepassing op :
1. technische handelingen zoals opgesomd in artikel 3, 2° tot 14° van het Besluit van de Vlaamse Regering van 23 mei 2003 tot bepaling van de werking en handelingen die vrijgesteld zijn van de medewerking van de architect;
2. vergunningsplichtige handelingen die beperkt blijven tot onderdelen van een constructie waarvoor in dit besluit geen normen worden opgelegd;
3. onverminderd de toepassing van artikel 35, vergunningsplichtige handelingen die worden geadviseerd door de gewestelijke erfgoedambtenaar van het agentschap van het beleidsdomein Omgeving dat belast is met het uitvoeren van het beleid inzake onroerend erfgoed op grond van een decretale of reglementaire adviesverplichting voor aanvragen met betrekking tot voorlopig of definitief beschermde monumenten of archeologische sites of voor aanvragen met betrekking tot percelen die gelegen zijn in voorlopig of definitief beschermde stads- en dorpsgezichten,cultuurhistorisch landschappen of voor aanvragen met betrekking tot het varend erfgoed.
```

### flemish-accessibility-decree-2009 p-3a3f6534a82398851bd1e4ce (cited by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Artikel 3. ( 21/09/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Inhoud
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale publiek toegankelijke oppervlakte groter is dan 400m2, op alle nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies.
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale voor het publiek toegankelijke oppervlakte kleiner is dan of gelijk is aan 400m2, op :
1° de gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies;
2° de niet-gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies, tenzij een vertrek op een andere verdieping of buiteninfrastructuur eenzelfde functie vervult en voldoet aan de bepalingen van dit besluit.
Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing.
```

### flemish-accessibility-decree-2009 p-551ae266cc159814a4e1040d (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Artikel 4. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 4.
Inhoud
```

### flemish-accessibility-decree-2009 p-a3fdeaa6fc535c96101b8f9c (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Artikel 9. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 8.
Inhoud
Als de bestaande toegang tot de publiek toegankelijke delen van een constructie niet voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25 en als er geen handelingen aan die toegang gepland zijn, moet bij uitbreidings- of verbouwingswerken een toegang tot de publiek toegankelijke delen van de constructie die voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25, gegarandeerd worden. Onder andere als de geplande handelingen niet raken aan de gevel van de constructie of als het onmogelijk is een ontsluiting naar het openbaar domein te realiseren vanuit het deel waaraan handelingen uitgevoerd worden, kan met toepassing van artikel 33 en artikel 34, § 1, van die verplichting worden afgeweken.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-91aeb26acb5764c0bdb2c0e6 (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
In hoofdstuk IV van hetzelfde besluit wordt een artikel 37/1 ingevoegd, dat luidt als volgt :
Art. 37/1. De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-61f19299a479d57c05e657b9 (cited by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-31127e0a193f59980d01f5bc (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het gelijkekansenbeleid zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-accessibility-decree-2009 p-138719c2af8462ff183336c1 (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Artikel 37/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 32.
Inhoud
De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-decree-2009 p-80f9a4d1c9a860251b31466c (cited by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Artikel 38. ( 01/03/2010 - ... )
Dit besluit treedt in werking op 1 maart 2010. Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010.
```

### flemish-accessibility-decree-2009 p-431c2981957dfc02b77c7e86 (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Artikel 39. ( 01/03/2010 - ... )
De Vlaamse minister bevoegd voor gelijke kansen bepaalt de voorwaarden en procedure van de erkenning van de instanties die adviezen kunnen uitbrengen conform artikel 34. Artikel 34 en artikel 36 treden in werking op de eerste dag van de derde maand nadat de instanties in kwestie erkend werden.
```

### flemish-rainwater-decree-2023 p-50078d8aa3150b14ad0ac494 (context by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
§6. De noodoverlaat van infiltratievoorzieningen wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik. De noodoverlaat bevindt zich op minder dan 30 centimeter onder het maaiveld.
```

### flemish-rainwater-decree-2023 p-c00a75c77bfe7fca58bfa324 (cited by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Artikel 9. ( 02/10/2023 - ... )
Als er om technische redenen geen infiltratievoorziening kan worden aangelegd, wordt een buffervoorziening aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. Het volume van de buffervoorziening bedraagt 43 liter per vierkante meter van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2, met een maximaal lozingsdebiet van 5 l/s/ha van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2.
Het volume van de buffervoorziening wordt bepaald tussen de hoogte van de noodoverlaat en de vertraagde afvoer.
De noodoverlaat van de buffervoorziening wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik.
```

### flemish-rainwater-decree-2023 p-b9bb62197a1b895e2d3ed92c (context by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Artikel 10. ( 02/10/2023 - ... )
Met betrekking tot het aansluiten van daken en verhardingen op de geplande voorzieningen zijn de volgende regels van toepassing.
Een deel van of alle daken van de overdekte constructie of het gebouw in kwestie, met inbegrip van de bestaande daken, voor zover deze nog niet zijn aangesloten, worden op de hemelwaterput, de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de daken, berekend overeenkomstig artikel 8, §2, 2°.
Een deel van of alle verhardingen, met inbegrip van de bestaande verhardingen, voor zover deze nog niet zijn aangesloten, worden op de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de verhardingen, berekend overeenkomstig artikel 8, §2, 1°.
```

### flemish-vlarem-ii-1995 p-fe5f12546ef3572901e53383 (context by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
§3. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in het uitvoeringsplan.
Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd. Onder bestaande gebouwen worden hier de gebouwen bedoeld die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet gevat worden door deze verordening.
```

### flemish-vlarem-ii-1995 p-09787f3f20b4f9d28d51b5c5 (cited by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-rainwater-decree-2023 p-18a7fac83783015e8050afec (cited by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Artikel 11. ( 02/10/2023 - ... )
Aan de bepalingen van dit besluit kan worden voldaan door de aanleg van afzonderlijke voorzieningen of door de aanleg van collectieve voorzieningen voor verschillende overdekte constructies of verhardingen. Collectieve voorzieningen worden gedimensioneerd op basis van de som van de oppervlakten die erop aangesloten worden. Het geheel van afzonderlijke voorzieningen die onderling uitwisselbaar zijn, wordt beschouwd als collectieve voorziening.
Als de aanvrager ervoor kiest om aan de verplichtingen, opgenomen in dit besluit, gedeeltelijk of volledig collectief te voldoen, wordt dat in de omgevingsvergunningsaanvraag afdoende aangetoond. In de aanvraag wordt bijgevolg duidelijk opgenomen welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9.
Voor elk project met nieuwe of her aan te leggen wegenis is een collectieve infiltratievoorziening verplicht, gedimensioneerd conform artikel 8, §4. Als er om technische redenen geen collectieve infiltratievoorziening kan worden aangelegd, wordt een collectieve buffervoorziening, gedimensioneerd conform artikel 9, aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. De afwaterende oppervlakte is gelijk aan de aan te sluiten wegverharding vermeerderd met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein. De verplichtingen op de individuele percelen, vermeld in de artikelen 7, 8 en 9 van dit besluit, blijven van toepassing.
```

### flemish-rainwater-decree-2023 p-e230f7c7fa07d865dd073e3a (cited by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Artikel 12. ( 02/10/2023 - ... )
Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is.
De bevoegde overheid houdt daarbij rekening met de bepalingen vermeld in titel I van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, in het bijzonder met de bepalingen vermeld in artikel 1.3.1.1 van het voormelde decreet wat de watertoets betreft.
```

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (cited by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-rainwater-decree-2023 p-e3688f1408c29b7fd82ba8d4 (context by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 16.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 13.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 14.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 17.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 18.
Inhoud
Het besluit van de Vlaamse Regering van 5 juli 2013 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 26 april 2019, wordt opgeheven.
```

### ghent-lez-regulation-2026 p-e71109fe32c97219fea69c11 (context by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
uitstalling met het oog op de verkoop van diensten aan de consument in het kader van de uitbating
van kermisattracties of van vestigingen van kermisgastronomie.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 3 van 10
Motorvoertuigen voor ceremonieel vervoer: vervoer vermeld in artikel 2, 1° van het ministerieel
besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van
personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het
decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer.
Termijnen:
- Onder een kalenderdag wordt in dit reglement begrepen: een kalenderdag van 0.00 uur tot
en met 23.59 uur.
- Onder een week wordt in dit reglement begrepen: de periode van 7 opeenvolgende
kalenderdagen.
- Elke termijn die in dit reglement in maanden of in jaren uitgedrukt wordt, wordt gerekend
van de zoveelste tot en met de dag vóór de zoveelste.
```

### ghent-lez-regulation-2026 p-899123ec4736f127739e6ec4 (cited by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Artikel 3. Doelgroep en toepassingsgebied
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
[gewijzigd gemeenteraad mei 2025; treedt in werking bij ingebruikname van de Verapazbrug zoals bekendgemaakt op de website
van de Stad Gent]
Dit reglement geldt voor motorvoertuigen van de categorie M, N en T.
Vanaf 1 januari 2020 wordt er een lage-emissiezone ingevoerd op de openbare wegen
binnen de R40. Hierbij wordt de contour van de lage-emissiezone bepaald door de
volgende wegen die buiten de lage-emissiezone vallen:
- R40 stadsring, exclusief vertakkingen die hier deel van kunnen uitmaken
- N430, exclusief vertakkingen die hier deel van kunnen uitmaken
- De toegangsweg tot parking Gent-Zuid van R40 en E17 (B401 en Zuidparklaan)
- Keerpunt lage-emissiezone B401 : Jules de Bruyckerdreef
- De uitvalsweg van parking Gent-Zuid richting R40 en E17
- Toegangsweg tot de parking AZ Sint-Lucas: Terhagen
- Randparkings die op - en afgereden worden zonder de LEZ te moeten inrijden
- Het gebied omsloten door de Verapazbrug, Koopvaardijlaan, Afrikalaan, Dok-Zuid,
Klipperstraat, Stapelplein, Dok-Noord, inclusief de genoemde brug en straten zelf.
Een weergave van de LEZ-zone is opgenomen in bijlage 1 van dit reglement.
De plaatsing van de verkeersborden (F117 en F118) die het begin en het einde van de lage-
emissiezone aanduiden wordt vastgesteld in een aanvullend verkeersreglement.
```

### ghent-lez-regulation-2026 p-a9661e9ce4d5372a45f7a01f (context by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Artikel 4. Regels
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
Toegelaten motorvoertuigen zonder bijkomende formaliteiten
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 4 van 10
De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel
2 van het LEZ-besluit zijn zonder bijkomende formaliteiten toegelaten tot de LEZ, op voorwaarde
dat zij niet onderworpen zijn aan de registratieplicht zoals bedoeld in artikel 4 van het LEZ-
besluit.
Toegelaten motorvoertuigen mits LEZ-registratie.
a. Motorvoertuigen die zich dienen te registreren
De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in
```

### ghent-lez-regulation-2026 p-38f3f0581f323f662a4330c8 (context by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Laattijdige registratie: de registratie van de nodige voertuiggegevens overeenkomstig artikel 2, §5
en artikel 4, §2 van het LEZ-besluit, buiten de daarvoor voorziene termijn van 1 kalenderdag na het
betreden van de LEZ, wanneer de Stad Gent niet automatisch over deze gegevens kan beschikken.
De laattijdige registratie is onderworpen aan aanvullende voorwaarden, zoals bepaald in artikel 4, §2,
b, 3) van dit reglement.
LEZ-toelating: een betalende tijdelijke toelating die een specifiek motorvoertuig toegang verschaft
tot de LEZ. De retributietarieven zijn opgenomen in het ‘Retributiereglement voor een lage-
emissiezone in Gent’.
LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage-
emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en
met 6.00 uur van de kalenderdag nadien. De retributietarieven zijn opgenomen in het
‘Retributiereglement voor een lage-emissiezone in Gent’.
LEZ-databank: de in artikel 5 van het LEZ-decreet bedoelde databank waarin de gegevens
noodzakelijk voor het toezicht op de LEZ-reglementering worden verzameld.
LEZ-toezichthouder: de instantie of personeelsleden ervoor bevoegd om toezicht uit te oefenen op
de naleving van de LEZ-reglementering en om de overtredingen van die reglementering in een verslag
van vaststelling op te nemen. De Vlaamse Regering kan nadere regels betreffende de vorm en de
inhoud van het verslag van vaststelling bepalen.
Beboetingsambtenaar: De persoon die belast is met het opleggen van de administratieve geldboete
en die hiertoe aangesteld is door de gemeenteraad.
```

### ghent-lez-regulation-2026 p-29d300aa4e02604a7fa5b310 (cited by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 2 van 10
Euronormverificatie: De controle van de euronorm van een voertuig op basis van de COC-code die
terug te vinden is op het conformiteitsattest van het motorvoertuig, of op basis van een testverslag
zoals door de regelgeving inzake lage-emissiezones bepaald.
Motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M, vermeld
in artikel 1, §1, van het koninklijk besluit van 15 maart 1968, houdende algemeen reglement op de
technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun
veiligheidstoebehoren moeten voldoen, met inbegrip van de motorvoertuigen voor speciale
doeleinden, vermeld in artikel 1, §1,9 van voormeld koninklijk besluit, voor zover deze
motorvoertuigen onder het toepassingsgebied van de categorie M vallen.
Motorvoertuigen van de categorie N: de motorvoertuigen die vallen onder de categorie N, vermeld
in artikel 1, §1, van het koninklijk besluit van 15 maart 1968, houdende algemeen reglement op de
technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun
veiligheidstoebehoren moeten voldoen met inbegrip van de motorvoertuigen voor speciale
doeleinden, vermeld in artikel 1, §1,9 van voormeld koninklijk besluit, voor zover deze
motorvoertuigen onder het toepassingsgebied van de categorie N vallen.
Motorvoertuigen van de categorie T: de motorvoertuigen die vallen onder de categorie T, vermeld
in artikel 1, §1, van het koninklijk Besluit van 15 maart 1968, houdende algemeen reglement op de
technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun
veiligheidstoebehoren moeten voldoen.
```

### ghent-lez-regulation-2026 p-add39ae0d4a652f71496b682 (context by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Motorvoertuigen van algemeen belang: voertuigen die blijkens hun bouw, uitrusting of andere
permanente kenmerken speciaal zijn uitgerust voor het toezicht, controle, en onderhoud van
installaties en structuren waarvan het gebruik en de toegang vrij is voor iedereen en waarvan de
instandhouding en de optimalisatie in het belang is van eenieder, zoals daar zijn het wegennet en de
openbare nutsvoorzieningen.
Motorvoertuigen in het kader van een noodsituatie of reddingsoperatie: voertuigen gebruikt door
of in opdracht van het leger, de politiediensten, de civiele bescherming, de brandweer of de
wegbeheerder in het kader van een onverwachte feitelijke toestand of omstandigheid, veroorzaakt
door bv. een ramp of crisis, dewelke bijzondere en/of dringende maatregelen vereist ter vrijwaring
en het herstellen van de openbare rust, veiligheid en gezondheid.
Motorvoertuigen voor ambulante handel en markten: voertuigen die bedoeld zijn voor de verkoop,
te koop aanbieding of uitstalling met het oog op de verkoop aan de consument van producten en
bijkomstig de diensten die op deze producten betrekking hebben door een handelaar buiten de
vestigingen vermeld in zijn inschrijving in de Kruispuntbank van ondernemingen of door een persoon
die niet over een dergelijke vestiging beschikt en die hiervoor permanent zijn ingericht of aangepast.
Voertuigen die, ongeacht hun bouw, voor 1 januari 2020 reeds beschikten over een vaste
(markt)standplaats gelinkt a.d.h.v. een door Stad Gent toegekend abonnement kunnen voor één
voertuig per abonnement eveneens als motorvoertuig voor ambulante handel en markten
beschouwd worden.
Motorvoertuigen voor foren: voertuigen die bedoeld zijn voor de verkoop, te koop aanbieding of
```

### ghent-lez-page-verapaz p-a696bec69b476ff02baaccee (context by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Lage-emissiezone Gent
Om de luchtkwaliteit te verbeteren, is de Gentse binnenstad een lage-emissiezone (LEZ). Vervuilende voertuigen die niet aan de toelatingseisen voldoen, mogen de zone niet in.
Check of je voertuig automatisch binnen mag in de Gentse lage-emissiezone. Niet toegelaten? Beantwoord de vragen en regel meteen de geschikte toegang voor je voertuig.
Check je wagen
Registreer hier je buitenlands voertuig
```

### ghent-lez-page-verapaz p-d327ddd4d30a6a30ab737e61 (cited by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Waar ligt de lage-emissiezone?
Bekijk de Gentse lage-emissiezone op kaart (ingekleurde zone). Typ je bestemmingsadres in de zoekbalk of selecteer een parking en controleer of deze (of de weg ernaartoe) in de LEZ ligt.
Sinds de Verapazburg is opengegaan (juli 2025),
is de kleine stadsring (R40) verlegd naar de Afrikalaan en de Koopvaardijlaan.
De huidige lage-emissiezone blijft behouden zoals hij is.
```

### ghent-lez-page-verapaz p-548b95fe74676b4d2f762508 (context by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Waar ligt de lage-emissiezone?
Bekijk de Gentse lage-emissiezone op kaart hieronder (oranje zone). Typ je bestemmingsadres in de zoekbalk of selecteer een parking en controleer of deze (of de weg ernaar toe) in de LEZ ligt.
Sinds de Verapazburg is opengegaan (juli 2025),
is de kleine stadsring (R40) verlegd naar de Afrikalaan en de Koopvaardijlaan.
De huidige lage-emissiezone blijft behouden zoals hij is.
Parkeren buiten de LEZ? Bekijk je opties.
```

### flemish-vlarem-ii-1995 p-b34b3832274f2c53aba4cbe1 (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 6.2.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-6faa975d393413120da213da (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :
1° huishoudelijk afvalwater afkomstig van woongelegenheden;
2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;
3° niet-verontreinigd hemelwater;
4° niet-verontreinigd bemalingswater;
alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties.
Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld.
```

### flemish-vlarem-ii-1995 p-bd925775a03119aa2c496c7f (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§2. Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied. In dit geval gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor lozingen gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied.
```

### flemish-vlarem-ii-1995 p-1bf77ef008f2f82df17f6226 (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§ 3. De voorwaarden waaraan de lozing van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, met een debiet van meer dan 600 m3/jaar, zoals bedoeld in rubriek 3 van de indelingslijst, moet voldoen, zijn opgenomen in deel 4 van dit besluit.
```

### flemish-vlarem-ii-1995 p-cbea27a63f47bcc5017927a3 (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 6.2.2.5.1. (vanaf 2014-10-04)
De werking en het onderhoud van individuele voorbehandelingsinstallaties moeten aan de volgende algemene bepalingen beantwoorden :
1° het lozen van geruimd septisch materiaal in de openbare riolen of in de collectoren is verboden.
2° septisch materiaal moet afgevoerd worden naar een openbare waterzuiveringsinstallatie. De openbare waterzuiveringsinstallatie kan (een deel van) de aangevoerde lading weigeren dewelke moet worden afgevoerd naar een daartoe vergunde verwerker.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
| b) | fysisch-chemische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | | | | | | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | | | | | | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | fysisch-chemische behandeling | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | voorbehandeling van afval voor verbranding of meeverbranding | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | | | behandeling van slakken en as | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | | | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
| | 1° | | | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | | | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | | | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | | | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | | | | | | | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | | | | | | | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
3. | Opmerkingen:
3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
3. | 2. | c) | | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater
3. | 2. | g) | | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
3.5. | 1° | tot en met 2 m3/h | | | | | | 3
3.5. | 2° | van meer dan 2 m3/h tot en met 100 m3/h | | | | | | 2 | M,T
3.5. | 3° | van meer dan 100 m3/h | | | | | | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3
3.6. | 2. | […]
3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.6. | 3. | 1° | | tot en met 5 m3/h:
3.6. | 3. | a) | | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.6. | 3. | b) | | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.6. | 3. | 2° | | van meer dan 5 m3/h tot en met 50 m3/h | | | | 2 | M,T | | | A
3.6. | 3. | 3° | | van meer dan 50 m3/h | | | | 1 | M | A | M2 | B
3.6. | 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
3.6. | 4. | 1° | | […]
3.6. | 4. | 2° | | van meer dan 20 tot 500 inwonerequivalenten | | | | 2 | M,T
3.6. | 4. | 3° | | met een capaciteit van 500 tot 100.000 inwonerequivalenten | | | | 1 | M | A | M2 | O
3.6. | 4. | 4° | | met een capaciteit van 100.000 inwonerequivalenten of meer | | | | 1 | M | A | M1 | A
3.6. | 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | | | | | | 3
3.6. | 6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | | | | | | 1 | M,X | A | M1 | A,S
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
6.3.0.4. (... - ...)
6.3.0.5.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-8a3063657d44c3313626995d (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART 4.2.9.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9594fc4aefe84d6c98cbbaec (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-038ce67f10dff6c94c3455a6 (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
3.7. | 1° | tot en met 2 m3/h | | | | | | 3
3.7. | 2° | van meer dan 2 m3/h tot 100 m3/h | | | | | | 2 | M
3.7. | 3° | van meer dan 100 m3/h | | | | | | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | | | | | | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | | | | | | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | | | | | | 1 | M, T
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f571e90fb394a2356df34c23 (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 5bis.19.8.4.6.2. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6ad620e55d7ca9b37cffb095 (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 6.2.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ad4f376a7ea5bdb7973ea7b5 (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :
1° huishoudelijk afvalwater afkomstig van woongelegenheden;
2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;
3° niet-verontreinigd hemelwater;
4° niet-verontreinigd bemalingswater;
alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties.
Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld.
```


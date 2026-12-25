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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 }
]
```

## lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7

- inputSha256: `e94275a4e12feca65d3b9b5af14d4461d2114c334824fdd1fc90c2fdd7e08d3f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c4b8ac99435bf3180f9c0d1a (context), flemish-energy-decree-2010/p-00c8c9861e5cd9fa2d488979 (cited), flemish-energy-decree-2010/p-1c21b3189328d1713448b03a (context), flemish-energy-decree-2010/p-59158106302db4e3645b9a91 (context), flemish-energy-decree-2010/p-c381791c9aef7f416c1ded18 (cited), flemish-energy-decree-2010/p-c823be2aa94c14e14611c5a3 (cited), flemish-energy-decree-2010/p-cff158f23aea70e774ff564a (cited), flemish-energy-decree-2010/p-cea9718b9d51d70189c5fb6a (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7","kind":"financial","title":"Historical Energiebesluit battery premium (art. 7.14.1, § 6): VEKA granted the stationary battery premium to investors in Flemish buildings connected to a private distribution network permitted under Energy Decree art. 4.7.1, § 2, first paragraph, 1°, with the substantive premium conditions applied correspondingly; ended: granted only up to and including 31 March 2023","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-00c8c9861e5cd9fa2d488979","versionId":"1465047","versionStart":"2023-02-06","quote":"§6. Het VEKA kent aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premie, vermeld in paragraaf 1, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"De premie wordt toegekend tot en met 31 maart 2023."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"Onder de voorwaarden vermeld in de Verordening 1407/2013/EU voert het Vlaamse Gewest een premie voor een nieuwe stationaire installatie voor elektrochemische opslag van elektriciteit in."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"Het VEKA verleent die premie binnen de perken van de op de uitgavenbegroting voor dat jaar ingeschreven middelen en van de middelen van het Energiefonds en tot het budget is opgebruikt aan de volgende personen:"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"1° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag aan te schaffen"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-c823be2aa94c14e14611c5a3","versionId":"1465047","versionStart":"2023-02-06","quote":"Indienstname 2021 2022 1/01/2023-31/03/2023"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-cff158f23aea70e774ff564a","versionId":"1465047","versionStart":"2023-02-06","quote":"§ 3. De stationaire installatie voor elektrochemische opslag van elektriciteit komt in aanmerking voor de premie, vermeld in paragraaf 1, als ze voldoet aan al de volgende technische voorwaarden:"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"De volledige aanvraag van de premie wordt uiterlijk negen maanden na de datum van de indienstname ingediend bij het VEKA"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid kan voor stationaire installaties voor elektrochemische opslag van elektriciteit die in 2021 in gebruik werden genomen de volledige aanvraag van de premie, vermeld in het eerste lid, uiterlijk vijftien maanden na de datum van de indienstname worden ingediend bij het VEKA."}],"actor":{"text":"VEKA (granting authority); the beneficiary is the investor in a building in the Flemish Region connected to a private distribution network permitted under Energy Decree art. 4.7.1, § 2, first paragraph, 1°.","evidenceIds":["e1"]},"action":{"text":"Historical: granted, up to and including 31 March 2023, the § 1 premium for a new stationary electrochemical electricity-storage installation to such investors; the substantive premium conditions applied correspondingly ('van overeenkomstige toepassing').","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building is in the Flemish Region and connected to a private distribution network referred to in Energy Decree of 8 May 2009 art. 4.7.1, § 2, first paragraph, 1° (distribution inherent in and ancillary to a wider set of services); a connection alone does not establish eligibility.","evidenceIds":["e1"]},{"text":"The substantive conditions of the premium apply correspondingly, including: the de minimis conditions of Regulation (EU) No 1407/2013; grant within the yearly budget and the Energy Fund until the budget is used up; and the § 3 technical and installation conditions of the storage installation.","evidenceIds":["e1","e3","e4","e7"]},{"text":"Under § 1 the premium is granted to natural persons (including traders and self-employed persons) who own or lease a decentralised electricity-production installation. Whether and how this beneficiary condition applies correspondingly to a § 6 'investor' is not settled by the text and stays unknown.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Premium granted only up to and including 31 March 2023; the § 2 amounts cover installations commissioned in 2021, in 2022 and from 1 January to 31 March 2023. Closed for later installations.","evidenceIds":["e2","e6"]},{"text":"Complete application at VEKA within nine months of the commissioning date (date of the AREI inspection report); for installations commissioned in 2021, within fifteen months.","evidenceIds":["e8","e9"]}],"limitations":["Archived article 7.14.1., publisher version 1465047; start metadata 2023-02-06T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical scheme, not current battery subsidy entitlement.","Version 1465047 is the only archived version of art. 7.14.1.","The repayment duty of the premium recipient (art. 7.14.1, § 5, first paragraph) is stated in lk-a0a594df-6652-4414-b536-60632d790f15, the separate notification duty of owner, lessee and leasing company (§ 5, second paragraph) in lk-6a3d7de6-f644-4952-a6f4-b80029b43e8e, and the general application deadline in lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632; they are not restated here. The § 2 amounts and the 40% cap are not restated.","Energy Decree art. 4.7.1 is archived only in the version from 2026-03-21; the wording in force during 2021 to March 2023 was not read and stays unknown.","Relevance to Flie: historical; the scheme grants no new rights to a construction company."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-06","evidenceIds":["e1","e2"],"note":"Start of the only archived Codex Vlaanderen version of art. 7.14.1. The premium table covers installations commissioned from 2021, so an earlier wording applied before this date; it is not archived."},"applicationUntil":{"status":"KNOWN","value":"2023-04-01","evidenceIds":["e2","e6"],"note":"Exclusive. The premium is granted up to and including 31 March 2023. Files for installations commissioned by then could still be completed within the application period of § 4 (see lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632)."},"verifiedOn":"2026-12-24"}}
```

## lk-09e87024-0adc-432d-903d-2f18640b0fe0

- inputSha256: `ca549ada088de84e3f507fd8e6ecfca1fa589be8b04bcf4551c1dbae769d3801`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-61f8ea6441524262bcf766f9 (context), flemish-single-desk-premiums-decree-2022-02-04/p-8737384beab149d8bd673e1c (cited), flemish-single-desk-premiums-decree-2022-02-04/p-028db72101fd64b00df505dc (cited), flemish-single-desk-premiums-decree-2022-02-04/p-f2bc968ac6351988d572301e (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-single-desk-premiums-decree-2022-02-04/p-c4f54c41d235926833206d26 (context), flemish-single-desk-premiums-decree-2022-02-04/p-1697e59ffd9b2af88223e8f9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e0426e206c5b8e46200ec9d7 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (cited), flemish-energy-decree-2010/p-f04ab4c63b1255d2da98e5bb (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09e87024-0adc-432d-903d-2f18640b0fe0","kind":"financial","title":"Historical amounts, only for applications filed from 1 July 2022 to 30 June 2025: Flemish single-desk premiums decree of 4 February 2022, art. 9 (Energy Decision art. 6.4.1/1 in its 2022 wording), premiums per m² for insulation and glazing of dwellings placed by a contractor, with minimum thermal values, capped at 40% of eligible costs excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid"},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"Als de voormelde aannemer niet beschikt over het voormelde certificaat van bekwaamheid, moet de kwaliteitsvolle uitvoering gevalideerd worden door een persoon die beschikt over een certificaat van bekwaamheid"},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-028db72101fd64b00df505dc","quote":"de eindfacturen van de investeringen in enerzijds dak- of zoldervloerisolatie of muurisolatie en anderzijds asbestverwijdering liggen niet meer dan twaalf maanden uit elkaar;"},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-028db72101fd64b00df505dc","quote":"2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021."},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e14","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 /"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /"},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 /"},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /"},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;"},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing."}],"actor":{"text":"The investor who applies for the premium.","evidenceIds":["e1"]},"action":{"text":"Could receive, for an application filed before 1 July 2025, a premium per m² for roof or attic floor insulation, cavity-wall insulation, external or internal wall insulation, floor or cellar-ceiling insulation and glazing newly placed by a contractor. These amounts no longer apply to new applications.","evidenceIds":["e15","e16","e17","e18","e19","e20","e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The works concern existing dwellings and residential buildings, or other buildings wholly or partly converted into them, in the Flemish Region.","evidenceIds":["e1"]},{"text":"Internal wall insulation: the works are supervised by an architect, or placed by a contractor whose manager or an employee holds the certificate of competence; if the contractor does not hold it, a person who does must validate the quality of the work.","evidenceIds":["e8","e9"]},{"text":"In the 2022 wording the asbestos increases required that the final invoices for insulation and asbestos removal were at most twelve months apart and that the first final invoice was dated 1 January 2021 or later. The archived version from 1 January 2026 no longer has the twelve-month condition.","evidenceIds":["e10","e11"]}],"timing":[{"text":"These amounts and the 40% cap apply only to applications filed before 1 July 2025.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]},{"text":"For applications filed from 1 July 2025 to 28 February 2026 other amounts, surface limits and a 20% cap apply. Art. 6.4.1/1, § 1 gives no amount for later applications; for the common parts of residential buildings art. 6.4.1/2, § 2 keeps insulation and glazing premiums open from 1 March 2026.","evidenceIds":["e22","e23"]}],"quantities":[{"text":"Applications filed before 1 July 2025, per m²: roof or attic floor EUR 4 (Rd at least 4.5 m²K/W); cavity wall EUR 5 (materials, techniques and installers meet the technical specifications); outside of an external wall EUR 30 (Rd at least 3); inside of an external wall EUR 15 (at least 2); floor or cellar ceiling EUR 6 (at least 2); glazing EUR 16 (U at most 1.0 W/m²K).","evidenceIds":["e15","e16","e17","e18","e19","e20","e2","e3","e4","e5","e6","e7"]},{"text":"For applications filed up to 30 June 2025 each premium is capped at 40% of the eligible investment costs, excluding VAT.","evidenceIds":["e21","e12"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is the 2022 wording, not the rule in force today. The amending decrees between 2022 and 2025 are not archived. According to the Codex Vlaanderen database (not archived, not verified) the twelve-month condition for the asbestos increases ended on 1 January 2024.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Increases for customers on the exclusive night tariff and for asbestos removal, and lower amounts for final invoices up to 31 December 2020, are in the cited article but not stated in full.","Checked on 10 December 2026 against the saved texts: the Energy Decision as archived (flemish-energy-decree-2010) now reads differently. Art. 6.4.1/1 (article version from 1 January 2026) keeps 4, 5, 30, 15, 6 and 16 euro per m² and the 40% ceiling only for requests filed before 1 July 2025; for requests filed from 1 July 2025 to 28 February 2026 it gives 8, 5, 15, 10, 6 and 30 euro per m², with surface limits, a 20% ceiling and higher amounts for owner-occupiers within income limits; it lists no amount for later requests.","Split on 23 December 2026 from lk-64e1ed08-c35a-472c-8d89-ee43384e5269; this record states only insulation and glazing (art. 9; art. 6.4.1/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-64e1ed08-c35a-472c-8d89-ee43384e5269","evidenceIds":["e1"],"note":"Atomic successor: insulation and glazing (art. 9; art. 6.4.1/1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e13"],"note":"Art. 50 of the decree of 4 February 2022."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"],"note":"Exclusive, by date of application: the archived version of art. 6.4.1/1 keeps these amounts only for applications filed before 1 July 2025."},"transitional":[{"text":"Premiums applied for with the electricity distribution system operators before 1 July 2022 stay under the older wording (art. 46 of the 2022 decree).","evidenceIds":["e14"]}],"verifiedOn":"2026-12-24"}}
```

## lk-13cce71a-6438-4fd3-9af7-12e141ab1517

- inputSha256: `09d8d1ede589397bfbacfcb50a095ea70cadfb5e7c63c13c212a591d7fbccc0d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-f8e4c49a6ceae211c344beb7 (context), flemish-energy-decree-2010/p-405f8d94dd88e368ff31ed07 (cited), flemish-energy-decree-2010/p-026fe68fc159023369393b31 (context), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-f3d9a55f22243775d9f06ad2 (context), flemish-energy-decree-2010/p-c7dbdbb58b2a29136d983994 (cited), flemish-energy-decree-2010/p-886b53ddda773f4987b49279 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-13cce71a-6438-4fd3-9af7-12e141ab1517","kind":"exception","title":"Flemish Energiebesluit art. 6.4.1/6/2, second paragraph: the 20% increase for protected customers no longer applies to payout applications for the label premium of art. 6.4.1/1/4 submitted from 1 January 2025; that premium itself closed after 30 June 2026, except for label premiums activated before 2025 (payout application by 30 June 2030 at the latest)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-405f8d94dd88e368ff31ed07","versionId":"1508262","versionStart":"2024-03-31","quote":"In afwijking van het eerste lid is de verhoging voor beschermde afnemers niet meer van toepassing op aanvragen voor de uitbetaling van de premie, vermeld in artikel 6.4.1/1/4, die worden ingediend vanaf 1 januari 2025."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-405f8d94dd88e368ff31ed07","versionId":"1508262","versionStart":"2024-03-31","quote":"Voor beschermde afnemers worden de premies, vermeld in artikel 6.4.1/1/2 en artikel 6.4.1/1/4 met 20% verhoogd."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"is verstreken, en niet later dan 30 juni 2030."}],"actor":{"text":"Protected customers applying for payout under article 6.4.1/1/4","evidenceIds":["e1"]},"action":{"text":"The 20% increase for protected customers no longer applies to payout applications for the premium of art. 6.4.1/1/4 submitted from 1 January 2025.","evidenceIds":["e1","e2"]},"timing":[{"text":"The premium under the application procedure in force on 1 January 2025 could be applied for up to and including 30 June 2026; no new application under it is possible.","evidenceIds":["e3"]},{"text":"Label premiums activated before 1 January 2025 can still be applied for: within six months after the five-year period from the date of the energy performance certificate has ended, and not later than 30 June 2030 (art. 12.3.39).","evidenceIds":["e4","e5","e6"]}],"limitations":["Archived article 6.4.1/6/2., publisher version 1508262, recorded start 2024-03-31T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"The exception covers payout applications submitted from 1 January 2025. The archived article version itself starts on 31 March 2024."},"applicationUntil":{"status":"KNOWN","value":"2030-07-01","evidenceIds":["e6","e3"],"note":"Exclusive. Art. 6.4.1/6/2 has no end date of its own. After 30 June 2030 no payout application for this premium is possible, so the exception has no further use. For the procedure in force on 1 January 2025 this was already so after 30 June 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-21aceebc-ee7c-41b2-8599-8c0e826dd155

- inputSha256: `6641b9e2753921b39f26bf3824adb01ce5e980d0e1f26ba1fe39e515d6cc6ed0`
- dependencyDigests: `{"lk-f4973d45-4205-449f-89b7-24f68ba81717": "3cf3ad5643e5f99cf64261f513aa63a46c392aa2a2b220cac2a26e79c528cb5c"}`
- passages: flemish-energy-decree-2010/p-1c21b3189328d1713448b03a (context), flemish-energy-decree-2010/p-089d7b1326d2ff40f020560e (cited), flemish-energy-decree-2010/p-7a28159d7f5ec9f353505bab (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-30a6cc170e356ad6ff6ddf20 (context), flemish-energy-decree-2010/p-b76fa99e78471b917dca2bc6 (cited), flemish-energy-decree-2010/p-548d7329321eae42005479e3 (cited), flemish-energy-decree-2010/p-267cfe19026e420b3d68ba70 (context), flemish-energy-decree-2010/p-ad17608588f98200dec12b48 (context), flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (cited), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-decree-2010/p-b6cd7c0ea2d36f673e89d5a2 (context), flemish-energy-decree-2010/p-ff24193cf788fabd82865975 (cited), flemish-energy-decree-2010/p-08476a34aa176a35857a5ab4 (context), flemish-energy-decree-2010/p-23c7b2d77e1ac0110ea41e08 (context), flemish-energy-decree-2010/p-cf2765246bd3fb9c534af65d (cited), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (context), flemish-energy-decree-2010/p-577bf33b0b25028b2d020d23 (context), flemish-energy-decree-2010/p-5a74dbea2a485eff94d32ab1 (cited), flemish-energy-decree-2010/p-12aec8aba4894187a72b6cd8 (context), flemish-energy-decree-2010/p-a608cd1935b58eeecdf85ab5 (context), flemish-energy-decree-2010/p-4d2b8480199f8060be72c62f (cited), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context), flemish-energy-decree-2010/p-21aeef9c97b6f61d83299a37 (context), flemish-energy-decree-2010/p-56cfa8ec98c47f0dfb4fad45 (cited), flemish-energy-decree-2010/p-b86ba39bec7667f1b17f483d (cited), flemish-energy-decree-2010/p-73851119b8901827a81f2cb6 (cited), flemish-energy-decree-2010/p-237b3b389fd04c82cfec5ed2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21aceebc-ee7c-41b2-8599-8c0e826dd155","kind":"threshold","title":"Energiebesluit art. 9.1.11, § 2 (historical limits, only for files notified or applied for before 1 January 2017; read in the version from 6 February 2023): the E-level of a new office or school building is at most E100 (files before 2012), E70 (from 2012), E60 (from 2014) or E55 (from 2016), and E50 for a new office building of a public organisation from 2016; EPN units notified or applied for from 1 January 2017 have their own limits in § 2/1","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-089d7b1326d2ff40f020560e","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 2. Het E-peil van nieuw op te richten kantoor- en schoolgebouwen bedraagt niet meer dan :\n1° E100, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is voor 1 januari 2012;\n2° E70, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2012;\n3° E60, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2014;\n4° E55, als de melding gedaan wordt of de de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2016."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-b76fa99e78471b917dca2bc6","versionId":"1308665","versionStart":"2017-03-01","quote":"§ 1. Het peil van primair energieverbruik van kantoor- en schoolgebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt voor 1 januari 2017, wordt berekend conform de bepalingen van bijlage VI."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-548d7329321eae42005479e3","versionId":"1308665","versionStart":"2017-03-01","quote":"§ 2 Het peil van primair energieverbruik van een EPN-eenheid waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, wordt berekend conform de bepalingen van bijlage VI."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-089d7b1326d2ff40f020560e","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 2/1 Het E-peil van nieuw op te richten EPN-eenheden, die bestaan uit slechts één functioneel deel, bedraagt niet meer dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-089d7b1326d2ff40f020560e","versionId":"1465049","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid bedraagt het E-peil van nieuw op te richten kantoorgebouwen van publieke organisaties, niet meer dan E50, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2016."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1fd55609c7df725d968b04","versionId":"1545996","versionStart":"2026-07-20","quote":"Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing."},{"id":"e10","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-50f1d13f5c564a434a8186e8","quote":"Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven."},{"id":"e11","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e14","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-cf2765246bd3fb9c534af65d","versionId":"1162354","versionStart":"2011-01-01","quote":"Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-5a74dbea2a485eff94d32ab1","versionId":"1308750","versionStart":"2017-03-01","quote":"§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-4d2b8480199f8060be72c62f","versionId":"1546001","versionStart":"2026-07-20","quote":"§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-56cfa8ec98c47f0dfb4fad45","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 3. In afwijking van de bepalingen van paragraaf 1 gelden voor een kantoorgebouw geen eisen op het vlak van het E-peil als het aan elk van de volgende voorwaarden voldoet :\n1° het heeft een beschermd volume dat kleiner is dan 800 m3\n2° het maakt deel uit van een gebouw met een andere specifieke bestemming of van een industrieel gebouw;\n3° alle kantoordelen samen omvatten ten hoogste 40 % van het totale beschermde volume van de delen kantoor en industrie samen of van de delen kantoor en andere specifieke bestemming samen."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 4. Als niet voldaan wordt aan de verplichting, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuw op te richten kantoor-, school- en woongebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid geldt die verstrenging voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid."},{"id":"e27","sourceId":"flemish-energy-decree-2010","passageId":"p-b76fa99e78471b917dca2bc6","versionId":"1308665","versionStart":"2017-03-01","quote":"Als een kantoorgebouw een beschermd volume heeft dat niet groter is dan 800 m3; en deel uitmaakt van een residentieel gebouw, hoeft in afwijking van het eerste lid voor het kantoorgedeelte op zich geen apart E-peil bepaald te worden. In dat geval wordt het kantoorgedeelte als onderdeel van het residentiële gebouw beschouwd en mag een gezamenlijk E-peil worden bepaald conform artikel 9.1.8."},{"id":"e28","sourceId":"flemish-energy-decree-2010","passageId":"p-b76fa99e78471b917dca2bc6","versionId":"1308665","versionStart":"2017-03-01","quote":"Als een gebouw met een andere specifieke bestemming een beschermd volume heeft dat niet groter is dan 800 m3, en deel uitmaakt van een kantoor of een school, dan mag dat deel mee gerekend worden als onderdeel van het kantoorgebouw of de school en dan mag een gezamenlijk E-peil bepaald worden op de wijze, vermeld in het eerste lid."},{"id":"e29","sourceId":"flemish-energy-decree-2010","passageId":"p-73851119b8901827a81f2cb6","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw."},{"id":"e30","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd."},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw."}],"actor":{"text":"The provision is impersonal: its object is the E-level of a new office or school building. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification (exceptions in § 2 for a promotor-bouwheer, not restated). A contractor or installer carries out the works, but neither provision names it as addressee unless it is itself the permit holder or notifier.","evidenceIds":["e1","e2"]},"action":{"text":"For files notified or applied for before 1 January 2017: build the new office or school building so that its E-level does not exceed the limit that belongs to the notification or permit-application date.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first, fifth and sixth paragraphs): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification. A building in which people live, work, stay, do sport, are cared for, shop, spend their leisure time and so on is always considered climate-conditioned, unless it is an industrial building or a non-residential building on a farm (fifth paragraph); a building for which it is not yet known at the notification or permit application whether it will be conditioned after it is taken into use is also considered conditioned (sixth paragraph).","evidenceIds":["e3","e4","e30","e31"]},{"text":"A new office or school building. The E-level of office and school buildings notified or applied for before 1 January 2017 is calculated under Annex VI by art. 9.1.9, § 1; from that date the calculation and the limits are laid down per EPN unit (arts. 9.1.9, § 2 and 9.1.11, § 2/1).","evidenceIds":["e1","e5","e6","e7"]}],"exceptions":[{"text":"By way of derogation, a new office building of a public organisation has a limit of E50 for a notification or application for an urban planning permit from 1 January 2016 (§ 2, second paragraph); a public school building is not covered by that derogation.","evidenceIds":["e8"]},{"text":"The EPB requirements of the chapter do not apply where, for a building with a protected volume under 3,000 m3, the involvement of an architect is not required at the permit application (art. 9.1.20, archived version from 20 July 2026). The repeal of its second paragraph by art. 36 of the Flemish government decree of 29 May 2026 applies only to files notified or applied for from 1 January 2027 (art. 68 of that decree); for earlier files the second paragraph still applies and its wording is not archived and is unknown.","evidenceIds":["e9","e10","e11"]},{"text":"They do not apply to buildings with a fixed-term environmental permit under art. 68, second paragraph, of the decree of 25 April 2014 whose total duration does not exceed two years (art. 9.1.21).","evidenceIds":["e12"]},{"text":"They do not apply to stand-alone buildings with a total useful floor area under 50 m2 (art. 9.1.22, archived version from 20 July 2026); for files before 1 January 2027 the first sentence still carries the proviso ', tenzij het gebouw een zorgwoning bevat' (unless the building contains a care dwelling), which art. 37 of the decree of 29 May 2026 removed only for later files.","evidenceIds":["e13","e14","e11"]},{"text":"No exemption under art. 9.1.27, § 1 for technical, functional or economic reasons is possible from an E-level requirement for new buildings or major energy renovations (second paragraph). On application to VEKA before the works start and within nine months after the permit or notification (art. 9.1.30, § 2), buildings for worship may be exempted from EPB requirements (art. 9.1.26) and a derogation may be asked for certain building parts (art. 9.1.28, § 1); whether the latter can affect an E-level limit is not stated.","evidenceIds":["e15","e16","e17","e18","e19"]},{"text":"§ 3 lifts the E-level requirement for an office building that is smaller than 800 m3 in protected volume, is part of a building with another specific use or of an industrial building, and where all office parts together are at most 40% of the total protected volume of the office and industrial parts together, or of the office and other-specific-use parts together. The text derogates from \"paragraaf 1\", although office limits stand in § 2.","evidenceIds":["e20"]},{"text":"An office building with a protected volume of at most 800 m3 that is part of a residential building needs no separate E-level for the office part: that part is treated as part of the residential building and a joint E-level may be determined under art. 9.1.8 (art. 9.1.9, § 1, third paragraph).","evidenceIds":["e27"]},{"text":"A building with another specific use and a protected volume of at most 800 m3 that is part of an office or a school may be counted as part of that office building or school, and a joint E-level may then be determined for them (art. 9.1.9, § 1, fourth paragraph).","evidenceIds":["e28"]},{"text":"Extension by more than 800 m3 of protected volume or by one or more dwelling units: the E-level is calculated only for the added part (§ 6, first paragraph).","evidenceIds":["e29"]}],"timing":[{"text":"The trigger is the date of the notification or of the permit application, not the date of the permit decision or of the works.","evidenceIds":["e1"]},{"text":"Permit modification (art. 9.1.1, second and third paragraphs): if a modification of an existing permit, requested before or during the works, extends the building with one or more EPB units, those units follow the EPB requirements in force at the modifying application; if a completely new permit is granted for the whole building, those in force at that last application apply; if the modification adds no EPB unit, those in force at the original application apply.","evidenceIds":["e21","e22"]},{"text":"Regularisation (art. 9.1.1, fourth paragraph): where the application regularises a building offence, the requirements that applied when the works concerned started apply.","evidenceIds":["e23"]}],"quantities":[{"text":"E100 (before 1 January 2012); E70 (from 1 January 2012); E60 (from 1 January 2014); E55 (from 1 January 2016).","evidenceIds":["e1"]},{"text":"E50 for new office buildings of public organisations (from 1 January 2016).","evidenceIds":["e8"]},{"text":"Tightening by 10% where the renewable-energy obligation of arts. 9.1.12/2 and 9.1.12/3 is not met, for new office and school buildings from 1 January 2014 (from 1 January 2013 for those of public organisations), rounded up to the unit (§ 4). The text refers to the E-level \"vermeld in paragraaf 1\", although office and school limits stand in § 2.","evidenceIds":["e24","e25","e26"]}],"limitations":["Historical limit: relevant to files notified or applied for before 1 January 2017 that are still open. § 2 states no end date; that § 2/1 takes over from 1 January 2017 follows from its own start date and from art. 9.1.9, not from an express repeal of § 2.","Only the text version from 6 February 2023 is archived; the wording in force at each older application date was not read. The archived Codex item for Annex VI holds only a link to the Gazette and the text of later amendments; the calculation method for EPN units itself is not archived, was not read and is unknown here.","'Publieke organisatie' is defined in Energy Decree art. 1.1.3, 104°/1 and not restated here. The § 3 exemption is lk-bd72e6f4-2c31-4d7b-b9f0-56a8e1c4d302. Exclusions quoted in the version from 20 July 2026 may have had another wording for files before 2017; that wording is not archived.","Version dates are publisher metadata, not verified legal applicability. The authentic Belgian Official Gazette text and any amendment after the archive date were not read. The chapter exclusions are read as reaching this requirement because it is an EPB requirement of the same chapter; the articles do not list it expressly.","Sanctions, the EPB declaration procedure, general ministerial exemptions or derogations under art. 9.1.30, § 4 and the derogation for innovative concepts (art. 9.1.29) were not checked against this requirement and are not restated.","LR5 improvement 2026-12-23: added the joint E-level rules of art. 9.1.9, § 1, third and fourth paragraphs, the extension rule of § 6 and the fifth and sixth paragraphs of art. 9.1.1; the 40% condition of § 3 now names the volume on which it is measured.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e2"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"No single start. The limits start at different dates, set by the notification or permit-application date: E70 from 1 January 2012, E60 from 1 January 2014, E55 and E50 from 1 January 2016; E100 covers files before 2012 and has no stated start. The only archived version of the text starts on 6 February 2023."},"applicationUntil":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e7","e6","e5"],"note":"Exclusive, measured by the date of the notification or permit application: from 1 January 2017 the limits and the calculation are set per EPN unit (§ 2/1 and art. 9.1.9, § 2). For files from before that date the old limits stay relevant."},"verifiedOn":"2026-12-24"}}
```

## lk-2304299d-d8d3-4d72-84bc-181d532a0d58

- inputSha256: `79a3fc28921499e61e2e5882a1ad8d059a76f903b58047ed0bd42f3c9c26e499`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3342228a84fffcffffd85784 (cited), flemish-energy-decree-2010/p-1a917db3e2b4207e53e6fafd (cited), flemish-energy-decree-2010/p-1cfe83fcb3d24f4aba5100b2 (context), flemish-energy-decree-2010/p-5e4b11f079c961864f058007 (context), flemish-energy-decree-2010/p-da4ce7163bef03e76fe7f2ab (cited), flemish-energy-decree-2010/p-4262eecbafdc42486b36f221 (context), flemish-energy-decree-2010/p-518de460682002824554ad79 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2304299d-d8d3-4d72-84bc-181d532a0d58","kind":"obligation","title":"Historical Flemish zero-emission vehicle premium (Energiebesluit art. 7.8.1, § 5, first paragraph; applications registered up to 1 March 2021, at most 1 June 2021 if extended): the premium must be repaid if the owner disposes of the vehicle within three years of its first registration or the lease ends within three years of its start (two years for car-sharing providers)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-1a917db3e2b4207e53e6fafd","versionId":"1414502","versionStart":"2021-01-01","quote":"§ 5. De premie moet worden teruggestort als de eigenaar van het voertuig binnen drie jaar na de eerste inschrijving het voertuig vervreemdt of als de leasing van het voertuig binnen drie jaar na de start van de leasing wordt beëindigd. Voor aanbieders van voertuigdelen bedraagt deze termijn twee jaar."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-da4ce7163bef03e76fe7f2ab","versionId":"1414502","versionStart":"2021-01-01","quote":"natuurlijke personen, verenigingen zonder winstoogmerk, houders van vergunningen voor taxidiensten en aanbieders van voertuigdelen om een nieuw zero-emissievoertuig te leasen"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-3342228a84fffcffffd85784","versionId":"1414502","versionStart":"2021-01-01","quote":"Om in aanmerking te komen voor de premie, meldt de aanvrager zich uiterlijk binnen drie maanden na de eerste inschrijving van het voertuig bij de Dienst voor Inschrijving van Voertuigen (DIV) en niet later dan 1 maart 2021 aan via een webapplicatie die het VEKA ter beschikking stelt."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-3342228a84fffcffffd85784","versionId":"1414502","versionStart":"2021-01-01","quote":"De minister kan de uiterste indieningsdatum van 1 maart 2021, vermeld in het eerste lid, echter driemaal met een maand verlengen."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-da4ce7163bef03e76fe7f2ab","versionId":"1414502","versionStart":"2021-01-01","quote":"natuurlijke personen, verenigingen zonder winstoogmerk, houders van vergunningen voor taxidiensten en aanbieders van voertuigdelen om een nieuw zero-emissievoertuig aan te schaffen"}],"actor":{"text":"The premium must be repaid ('moet worden teruggestort'); the provision does not name who repays. Under § 1 the premium was granted to the natural person, non-profit association, taxi-licence holder or car-sharing provider that bought or leased the vehicle.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Historical scheme, closed to applications since 2021: repay the zero-emission vehicle premium.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The owner disposes of the vehicle within three years after its first registration, or the lease of the vehicle ends within three years after the start of the lease.","evidenceIds":["e1"]},{"text":"The premium was granted under art. 7.8.1 for an application registered with VEKA no later than 1 March 2021 (extendable by the minister three times by one month).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Three years from first registration (disposal) or from the start of the lease (termination); two years for car-sharing providers (aanbieders van voertuigdelen).","evidenceIds":["e1"]},{"text":"The premium could be applied for until 1 March 2021, or 1 June 2021 at most if extended, and only for a vehicle already registered. For a disposal by the owner the three years after first registration therefore ended on 1 June 2024 at the latest. For a lease the period runs from the start of the lease, for which the text gives no last date.","evidenceIds":["e1","e3","e4"]}],"limitations":["Archived article 7.8.1., publisher version 1414502; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Historical scheme: the premium (premium years 2016-2019, art. 7.8.1, § 2) required registration with VEKA within three months after first registration and no later than 1 March 2021, which the minister could extend three times by one month (to 1 June 2021 at most); the archived text sets no later application date. Version 1414502 (from 1 January 2021) is the only archived version. For a vehicle first registered by then the three-year (two-year) disposal window ended by mid-2024 at the latest; for leases the window runs from the start of the lease, which the text does not tie to a date, so a still-open case cannot be excluded from the text alone.","The application window itself is recorded in lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7.","Who must repay, and by when, is not stated in the archived text; no repayment liability of the leasing company or of a lessee that did not receive the premium follows from it. The notification duty of owner, lessee and leasing company is a separate record.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1a917db3-e2b4-407e-a3e6-fafdd4e5f6a7","evidenceIds":["e1"],"note":"Atomic successor: the repayment rule of art. 7.8.1, § 5, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1"],"note":"Start of the only archived Codex Vlaanderen version of art. 7.8.1. The premium covers premium years 2016 to 2019, so an earlier wording applied before this date; it is not archived."},"applicationUntil":{"status":"UNKNOWN","note":"No single end date is proven. For a disposal by the owner the last possible day was 1 June 2024 (three years after a first registration on 1 June 2021 at the latest). For a lease the period runs from the start of the lease, for which the archived text gives no last date. Do not treat this as a current scheme."},"verifiedOn":"2026-12-24"}}
```

## lk-23a00113-f891-4c73-933b-2ae63fbbcf64

- inputSha256: `6b44ce4c1a6443f006df07d84a9cb49f141542ea5790585e0c0a54b7ec4662bd`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context), flemish-energy-decree-2010/p-e27e703488a684083de6f732 (context), flemish-energy-decree-2010/p-3f251584f34cf0615c8f2f3f (cited), flemish-energy-decree-2010/p-e7e35217be8bdd125da67a49 (context), flemish-energy-decree-2010/p-e7148795b0f4d77300ec59b0 (context), flemish-energy-decree-2010/p-062ea6898ae290ef6a331717 (cited), flemish-energy-decree-2010/p-ca73309b2420e30882c78401 (context), flemish-energy-decree-2010/p-6c7b806b5c9da7a25684c2b7 (context), flemish-energy-decree-2010/p-d7f10e3f5ed7f7517edec9e2 (cited), flemish-energy-decree-2010/p-6dcf9f3166849e51f554d76b (context), flemish-energy-decree-2010/p-99fe2fa32788d88b11a7d188 (context), flemish-energy-decree-2010/p-3519dac65fe6aacaac2e171b (cited), flemish-energy-decree-2010/p-0307b6c0903f1b4851a35497 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23a00113-f891-4c73-933b-2ae63fbbcf64","kind":"threshold","title":"Flemish energy premiums (Energy Decision art. 6.4.1/6, § 2, version from 1 July 2025): building connected to the grid or first used before 1 January 2006 for arts. 6.4.1/1 and 6.4.1/5 (this replaced the 15-year rule of 2022); grid connection before 2014 or a permit older than five years for arts. 6.4.1/1/1, 6.4.1/1/2 and 6.4.1/5/1; no rebuild","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-3f251584f34cf0615c8f2f3f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:\n1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-3f251584f34cf0615c8f2f3f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-3f251584f34cf0615c8f2f3f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:\n1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;\n2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-062ea6898ae290ef6a331717","versionId":"1545978","versionStart":"2027-01-01","quote":"De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:\n1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-d7f10e3f5ed7f7517edec9e2","versionId":"1536097","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-3519dac65fe6aacaac2e171b","versionId":"1536098","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"}],"actor":{"text":"The investor who applies for a Flemish energy premium.","evidenceIds":["e6","e1"]},"action":{"text":"Receives the premium only for a building that meets the condition for that premium.","evidenceIds":["e6","e8"]},"conditions":[{"text":"Premiums of arts. 6.4.1/1 and 6.4.1/5: the building was connected to the electricity distribution grid before 1 January 2006, or its first use dates from before 1 January 2006 according to the most recent data of the FPS Finance.","evidenceIds":["e6","e9"]},{"text":"A rebuild does not qualify for the premiums of arts. 6.4.1/1, 6.4.1/1/4 and 6.4.1/5.","evidenceIds":["e7","e2"]},{"text":"Premiums of arts. 6.4.1/1/1, 6.4.1/1/2 and 6.4.1/5/1: the building was connected to the electricity distribution grid before 1 January 2014, or the planning permit was granted more than five years before the date of the final invoice and the building meets the EPB requirements that apply to it or the administrative fine for not meeting them is below EUR 250.","evidenceIds":["e8","e3","e4"]}],"timing":[{"text":"Past rule: under the 2022 wording, in force from 1 July 2022, a building had to be at least 15 years old on the application date for the premiums of arts. 6.4.1/1 and 6.4.1/5, and the permit condition also required an EPB declaration filed in time. The archived version from 1 July 2025 no longer has either rule.","evidenceIds":["e1","e5","e12","e6","e8"]},{"text":"The conditions matter only while a premium is open: the premiums of arts. 6.4.1/5 and 6.4.1/5/1 could be applied for until 28 February 2026 at the latest.","evidenceIds":["e10","e11"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","The current wording comes from the archived Energy Decision (flemish-energy-decree-2010), in the versions from 1 July 2025 and from 1 January 2027, which read the same for § 2. The decrees that changed § 2 are not archived. According to the Codex Vlaanderen database (not archived, not verified) the 15-year rule ended on 1 July 2025 (decree of 23 May 2025, art. 9) and the EPB condition changed by the decree of 3 May 2024. Which wording applies to an application filed earlier was not checked.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates.","Split on 24 December 2026 from lk-28fa8957-012d-4d6f-8e85-db22ca80d695; this record states only the conditions on the building.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","evidenceIds":["e1"],"note":"Atomic successor: the conditions on the building."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e6","e8"],"note":"Start of the archived Codex Vlaanderen version of art. 6.4.1/6. Parts of this wording may have applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version from 1 January 2027 has the same § 2 and no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7

- inputSha256: `102cf8e504ea128dc1d8ca0b7658feae2ac0ae6619dd6a0933671b6ed7318767`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-518de460682002824554ad79 (context), flemish-energy-decree-2010/p-3342228a84fffcffffd85784 (cited), flemish-energy-decree-2010/p-1a917db3e2b4207e53e6fafd (context), flemish-energy-decree-2010/p-5e4b11f079c961864f058007 (context), flemish-energy-decree-2010/p-da4ce7163bef03e76fe7f2ab (cited), flemish-energy-decree-2010/p-4262eecbafdc42486b36f221 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7","kind":"deadline","title":"Energiebesluit art. 7.8.1, § 4 (historical; closed zero-emission vehicle premium, premium years 2016 to 2019): the applicant had to register via the VEKA web application within three months after the first DIV registration of the vehicle and not later than 1 March 2021, a date the minister could extend three times by one month","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3342228a84fffcffffd85784","versionId":"1414502","versionStart":"2021-01-01","quote":"§ 4. Om in aanmerking te komen voor de premie, meldt de aanvrager zich uiterlijk binnen drie maanden na de eerste inschrijving van het voertuig bij de Dienst voor Inschrijving van Voertuigen (DIV) en niet later dan 1 maart 2021 aan via een webapplicatie die het VEKA ter beschikking stelt. De aanmelding bevat minstens de volgende gegevens:"},{"sourceId":"flemish-energy-decree-2010","id":"e2","passageId":"p-3342228a84fffcffffd85784","versionId":"1414502","versionStart":"2021-01-01","quote":"De minister kan de uiterste indieningsdatum van 1 maart 2021, vermeld in het eerste lid, echter driemaal met een maand verlengen."},{"sourceId":"flemish-energy-decree-2010","id":"e3","passageId":"p-da4ce7163bef03e76fe7f2ab","versionId":"1414502","versionStart":"2021-01-01","quote":"1° natuurlijke personen, verenigingen zonder winstoogmerk, houders van vergunningen voor taxidiensten en aanbieders van voertuigdelen om een nieuw zero-emissievoertuig aan te schaffen, op voorwaarde dat het voertuig is ingeschreven op een adres in het Vlaamse Gewest;"},{"sourceId":"flemish-energy-decree-2010","id":"e4","passageId":"p-da4ce7163bef03e76fe7f2ab","versionId":"1414502","versionStart":"2021-01-01","quote":"2° natuurlijke personen, verenigingen zonder winstoogmerk, houders van vergunningen voor taxidiensten en aanbieders van voertuigdelen om een nieuw zero-emissievoertuig te leasen, op voorwaarde dat de natuurlijke persoon-lessee gedomicilieerd is in het Vlaamse Gewest of dat de vereniging zonder winstoogmerk of de aanbieder van voertuigdelen een zetel heeft in het Vlaamse Gewest."},{"sourceId":"flemish-energy-decree-2010","id":"e5","passageId":"p-4262eecbafdc42486b36f221","versionId":"1414502","versionStart":"2021-01-01","quote":"In afwijking van het eerste en derde lid komen voor premiejaar 2019 enkel zero-emissievoertuigen in aanmerking voor zover het voertuig uiterlijk op 31 december 2019 werd besteld."},{"sourceId":"flemish-energy-decree-2010","id":"e6","passageId":"p-4262eecbafdc42486b36f221","versionId":"1414502","versionStart":"2021-01-01","quote":"Voor toepassing van elk premiejaar bepaalt de datum van de aanmelding, vermeld in § 4, eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar van toepassing zijn."}],"actor":{"text":"Applicant for the zero-emission vehicle premium: a natural person, non-profit association, taxi-licence holder or car-sharing provider buying a new zero-emission vehicle registered at a Flemish address, or leasing one (lessee domiciled, or association or provider seated, in the Flemish Region).","evidenceIds":["e1","e3","e4"]},"action":{"text":"Historical: had to register (aanmelden) by 1 March 2021, or by 1 June 2021 at most if extended, via the web application made available by VEKA, with at least the data listed in § 4, to qualify for the premium.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For premium year 2019 only vehicles ordered by 31 December 2019 at the latest qualify; the date of registration determines the premium amount and conditions of the premium year.","evidenceIds":["e5","e6"]}],"timing":[{"text":"At the latest within three months after the first registration of the vehicle with the DIV, and not later than 1 March 2021.","evidenceIds":["e1"]},{"text":"The minister could extend the 1 March 2021 final date three times by one month (so to 1 June 2021 at the latest); no extension decision is archived, so whether and how far it was extended stays unknown.","evidenceIds":["e2"]}],"limitations":["Archived article 7.8.1., publisher version 1414502; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired scheme; not a current vehicle premium.","LR5 improvement 2026-12-16: added the ministerial power to extend the 1 March 2021 date three times by one month (§ 4, last paragraph), the eligible persons and vehicles of § 1 and the 2019 order-date cohort rule of § 2. The premium table covers premium years 2016 to 2019 and the last possible registration date was 1 March 2021, or at most 1 June 2021 if extended; the scheme gives no right to a premium for registrations after that. Companies other than taxi-licence holders and car-sharing providers were not eligible. The repayment duty and the notification duty of § 5 are held separately (lk-2304299d-d8d3-4d72-84bc-181d532a0d58 and lk-91d2e16d-fe3d-4eea-891a-aad66cc9c8a7). Version 1414502 is the only archived version of art. 7.8.1."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1"],"note":"Start of the only archived Codex Vlaanderen version of art. 7.8.1. The premium covers premium years 2016 to 2019, so an earlier wording applied before this date; it is not archived."},"applicationUntil":{"status":"KNOWN","value":"2021-06-02","evidenceIds":["e1","e2"],"note":"Exclusive outer limit. The last day was 1 March 2021; the minister could extend it three times by one month, so to 1 June 2021 at most. No extension decision is archived; without one the rule already ended on 2 March 2021 (exclusive)."},"verifiedOn":"2026-12-24"}}
```

## lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381

- inputSha256: `ada33ae99cfd4aa880d1e8226dc68fd057fd51f01ea878a6607960c0c43abc2a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-0e9325c44f942e1f53ae711a (context), flemish-energy-decree-2010/p-630eb0bbb29c84b8435843d6 (cited), flemish-energy-decree-2010/p-441e67c1b78a7839e40abc01 (cited), flemish-energy-decree-2010/p-d471f3d769c3e996e09e68ab (context), flemish-energy-decree-2010/p-c1bd7ff91e1e6804818b7f0f (context), flemish-energy-decree-2010/p-2a1acc49ff737f3dd350cc60 (cited), flemish-energy-decree-2010/p-e330c2f301946885529868c7 (cited), flemish-energy-decree-2010/p-8b96a4e8fc53106f21a3956f (context), flemish-energy-decree-2010/p-987220d7ecf3ca623ced9da7 (context), flemish-energy-decree-2010/p-1cc426031160277f1e31b4eb (cited), flemish-energy-decree-2010/p-628cc862baeace4113642172 (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (cited), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381","kind":"financial","title":"Energiebesluit art. 6.4.1/1/6 (historical): premium from the electricity distribution system operator for roof or attic-floor insulation newly installed as DIY without a contractor, for investors in dwellings connected (or whose building-permit application dates) before 1 January 2006; only for material invoices dated 1 July 2022 to 30 June 2024, applied for within 24 months of the invoice date, so no new application is possible after 30 June 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"Aan de investeerder in woningen, wooneenheden of woongebouwen die voor 1 januari 2006 zijn aangesloten op het elektriciteitsdistributienet of waarvoor de aanvraag van een stedenbouwkundige vergunning dateert van voor 1 januari 2006 en die daarvoor een premieaanvraag indient, wordt een premie verleend voor nieuw geplaatste dak- of zoldervloerisolatie in geval van uitvoering door doe-het-zelf zonder medewerking van een aannemer."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"Op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt, bedraagt de premie:"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"1° 6 euro per m2;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"2° voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van uitsluitend nachttarief 8 euro per m2."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"Voor beschermde afnemers wordt de premie, vermeld in het tweede lid, verhoogd met 50%."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"1° de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"2° de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"3° de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"4° alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"5° de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"6° zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"7° als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-630eb0bbb29c84b8435843d6","versionId":"1457675","versionStart":"2022-10-31","quote":"8° het aanvraagformulier en andere bewijsstukken, bevatten samen minstens:"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-441e67c1b78a7839e40abc01","versionId":"1457675","versionStart":"2022-10-31","quote":"k) foto's die plaatsing staven van de aangebrachte dak- of zoldervloerisolatie."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1acc49ff737f3dd350cc60","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1acc49ff737f3dd350cc60","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"Deze factuur vermeldt minstens de volgende gegevens:"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1acc49ff737f3dd350cc60","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1acc49ff737f3dd350cc60","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-e330c2f301946885529868c7","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-1cc426031160277f1e31b4eb","versionId":"1527394","versionStart":"2025-07-01","quote":"Elke elektriciteitsdistributienetbeheerder verleent de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, §3, van dit besluit."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-4577b1a19432b7e0c57f1fbb","versionId":"1536095","versionStart":"2026-01-01","quote":"Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:"},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-4577b1a19432b7e0c57f1fbb","versionId":"1536095","versionStart":"2026-01-01","quote":"2° de individuele investeerder, voor werkzaamheden aan privatieve delen."}],"actor":{"text":"An investor in dwellings, residential units or residential buildings connected to the electricity distribution grid before 1 January 2006, or whose building-permit application dates from before 1 January 2006, who applies for the premium. The premium is granted by the electricity distribution system operator (art. 6.4.1 § 1).","evidenceIds":["e1","e20"]},"action":{"text":"May receive a premium for newly installed roof or attic-floor insulation placed as DIY without a contractor's involvement, applied for on an invoice for the material bought and installed by the investor. Historical: only invoices dated 1 July 2022 to 30 June 2024 qualify.","evidenceIds":["e1","e15","e18"]},"conditions":[{"text":"Building connected to the electricity distribution grid, or building-permit application, before 1 January 2006; roof or attic-floor insulation newly installed as DIY without a contractor; a premium application is filed.","evidenceIds":["e1"]},{"text":"The new insulation layer has a thermal resistance Rd of at least 4.5 m²K/W; the Rd of an existing insulation layer and of the finishing layer may not be counted towards that minimum; lambda values are determined under NBN B 62-002 or an ETA, or appear on the product's CE marking and declaration of performance (DOP).","evidenceIds":["e2","e6","e7"]},{"text":"Only insulation of spaces that are directly or indirectly heated after insulation qualifies; the premium covers either roof insulation or attic-floor insulation within the same protected volume, not both; attic-floor insulation counts only where it is the floor of an unheated attic; a pitched roof also needs a vapour barrier on the inside of the building.","evidenceIds":["e9","e10","e11","e12"]},{"text":"The application form and supporting documents together contain at least the invoice(s) for the insulation material bought, the purchase date, whether roof or attic floor was insulated, declarations on the Rd and lambda values, on heated spaces, on the unheated attic and on the vapour barrier, the newly insulated area, the total Rd of the new insulation and photographs showing the installation (art. 6.4.1/1/6, fourth paragraph, 8°). In derogation from art. 6.4.1/6 § 5 the premium is applied for on an invoice for the material bought and self-installed, which states at least the investor's name and address, the type, brand and model of the material, its cost, the number of square metres, its thickness and its Rd value (art. 6.4.1/6 § 5/1).","evidenceIds":["e13","e14","e15","e16"]},{"text":"In residential buildings in forced co-ownership with an association of co-owners, the premium goes to the individual investor for work on private parts (art. 6.4.1/2 § 1, 2°, version from 1 January 2026; earlier wording not checked).","evidenceIds":["e21","e22"]}],"exceptions":[{"text":"Not granted to housing companies (woonmaatschappijen) for dwellings, residential units and residential buildings that are the subject of their tasks under art. 4.40 of the Vlaamse Codex Wonen van 2021 (art. 6.4.1/6 § 6).","evidenceIds":["e19"]}],"timing":[{"text":"Only invoices dated 1 July 2022 up to and including 30 June 2024 can be paid; the premium can be applied for up to 24 months after the invoice date (art. 6.4.1/6 § 5/1, in the version from 1 July 2025 to 31 December 2026 and unchanged in the archived version from 1 January 2027). The last possible application date was therefore 30 June 2026 (24 months after the last eligible invoice date); no new application is possible. The rule remains relevant only for applications already filed and their checks.","evidenceIds":["e18"]}],"quantities":[{"text":"Minimum Rd 4.5 m²K/W. Premium EUR 6 per m², or EUR 8 per m² for household customers connected to the distribution grid on an exclusive night tariff; increased by 50% for protected customers (beschermde afnemers).","evidenceIds":["e2","e3","e4","e5"]},{"text":"The premium is calculated on the roof or attic-floor area insulated with the newly bought material and can never exceed the number of square metres of insulation material bought. The premium plus the 50% increase, together with any art. 6.4.1/1/3 premium, is capped at 100% of the investment costs on the invoices concerned, excluding VAT.","evidenceIds":["e8","e17"]}],"limitations":["Archived article 6.4.1/1/6., publisher version 1457675; start metadata 2022-10-31T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Art. 6.4.1/6 § 5/1 is quoted from version 1527401 (1 July 2025 to 31 December 2026) and the archived version 1545978 (from 1 January 2027, passage p-340f1787b5a6bce02506ad24) keeps the same wording; the Government decree of 29 May 2026 (art. 18) changes only § 5, first paragraph, and its transitional art. 66 concerns applications under art. 6.4.1/5/2. Art. 6.4.1/1/6 has no later archived version and is not amended by that decree. Earlier versions of art. 6.4.1/6 in force when older applications were filed were not checked.","The premium is for DIY work without a contractor's involvement; it creates no duty for, and does not cover work by, a construction company. Ministerial technical rules for energy premiums were not checked for this premium."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-31","evidenceIds":["e1"],"note":"Start of the only archived Codex Vlaanderen version of art. 6.4.1/1/6. Invoices count from 1 July 2022 (art. 6.4.1/6, § 5/1). The invoice, cap, housing-company and co-ownership rules are quoted from later versions (1 July 2025 and 1 January 2026); their earlier wording was not checked."},"applicationUntil":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e18"],"note":"Exclusive. The last eligible invoice date is 30 June 2024 and the premium can be applied for up to 24 months after the invoice date, so the last possible application day was 30 June 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-676edbe6-cd0f-418c-8688-1902333a20ba

- inputSha256: `aca7d45edc3eb676a2bfe947dca1b2ea453ad79e0d1a8ae0ec9316c3516b5bc3`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-028db72101fd64b00df505dc (context), flemish-single-desk-premiums-decree-2022-02-04/p-f2bc968ac6351988d572301e (cited), flemish-single-desk-premiums-decree-2022-02-04/p-b9cd39c7cb6bbdc5f7bddb17 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-c0daac3fe1c0bba65b42e340 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-d138e31253dc5e1ef661247a (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-single-desk-premiums-decree-2022-02-04/p-c4f54c41d235926833206d26 (context), flemish-single-desk-premiums-decree-2022-02-04/p-1697e59ffd9b2af88223e8f9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e0426e206c5b8e46200ec9d7 (context), flemish-energy-decree-2010/p-0d7a0b9896860f2767e4af8a (context), flemish-energy-decree-2010/p-813471889569088b03547deb (cited), flemish-energy-decree-2010/p-c12a49528e75f9a0859180ea (cited), flemish-energy-decree-2010/p-7424f9d654e83daf81ae52dd (cited), flemish-energy-decree-2010/p-514fd96d6f0c7478d6b9fc0d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-676edbe6-cd0f-418c-8688-1902333a20ba","kind":"financial","title":"Historical amounts, only for applications filed from 1 July 2022 to 30 June 2025: Flemish single-desk premiums decree of 4 February 2022, art. 10 (Energy Decision art. 6.4.1/1/1), premiums for solar collectors, heat pumps and heat-pump boilers placed by a contractor in dwellings, capped at 40% of eligible costs excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"een premie van 550 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 2750 euro per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw en begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw;"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste geothermische warmtepomp"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp"},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-c0daac3fe1c0bba65b42e340","quote":"De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-c0daac3fe1c0bba65b42e340","quote":"zijn alleen cumuleerbaar met elkaar als de plaatsing van de warmtepompboiler voorafgaat aan die van de warmtepomp."},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"/ 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"/ 2250 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"/ 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"5° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:\ncriterium premie"},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-b9cd39c7cb6bbdc5f7bddb17","quote":"premieaanvragen tot en met 31 december 2025 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e14","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-c0daac3fe1c0bba65b42e340","quote":"In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020."},{"id":"e15","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e16","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-813471889569088b03547deb","versionId":"1536071","versionStart":"2026-01-01","quote":"1° een premie van 550 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend"},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-813471889569088b03547deb","versionId":"1536071","versionStart":"2026-01-01","quote":"premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-813471889569088b03547deb","versionId":"1536071","versionStart":"2026-01-01","quote":"premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-c12a49528e75f9a0859180ea","versionId":"1536071","versionStart":"2026-01-01","quote":"premieaanvragen (ander dan de tweede en derde rij) die voor 1 juli 2025 zijn ingediend 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-c12a49528e75f9a0859180ea","versionId":"1536071","versionStart":"2026-01-01","quote":"premieaanvragen (ander dan de tweede rij) die vóór 1 juli 2025 zijn ingediend\n900 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-813471889569088b03547deb","versionId":"1536071","versionStart":"2026-01-01","quote":"Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 4000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-813471889569088b03547deb","versionId":"1536071","versionStart":"2026-01-01","quote":"Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 1500 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-c12a49528e75f9a0859180ea","versionId":"1536071","versionStart":"2026-01-01","quote":"Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 300 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-7424f9d654e83daf81ae52dd","versionId":"1536071","versionStart":"2026-01-01","quote":"Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 450 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw"}],"actor":{"text":"The investor who applies for the premium.","evidenceIds":["e1"]},"action":{"text":"Could receive, for an application filed before 1 July 2025, a premium for a solar thermal collector system for hot water, a geothermal, air-water or air-air heat pump, or a heat-pump boiler, newly placed by a contractor. The solar-collector premium has ended; heat pumps and heat-pump boilers have other amounts and caps since.","evidenceIds":["e17","e18","e19","e20","e21","e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The works concern existing dwellings and residential buildings, or other buildings wholly or partly converted into them, in the Flemish Region.","evidenceIds":["e1"]},{"text":"A heat-pump boiler is used only for producing domestic hot water and has a control that raises the water temperature on an external signal, so that heat can be stored. That control is not required for investments with final invoices up to 31 December 2020.","evidenceIds":["e12","e14"]}],"exceptions":[{"text":"Premiums for a solar thermal collector system and for a heat-pump boiler cannot be combined. Premiums for a geothermal heat pump, an air-water heat pump and a heat-pump boiler can be combined only if the heat-pump boiler is placed before the heat pump.","evidenceIds":["e7","e8"]}],"timing":[{"text":"These amounts and the 40% cap apply only to applications filed before 1 July 2025.","evidenceIds":["e17","e18","e19","e20","e21"]},{"text":"Later applications follow other rows of art. 6.4.1/1/1. For applications filed from 1 March 2026 to 31 December 2027 the basic amounts are EUR 4,000 (geothermal), EUR 1,500 (air-water), EUR 300 (air-air) and EUR 450 (heat-pump boiler), each capped at 20%. There is no solar-collector premium for applications filed from 1 July 2025.","evidenceIds":["e22","e23","e24","e25","e17"]}],"quantities":[{"text":"Solar thermal collectors, applications filed before 1 July 2025: EUR 550 per m² of aperture, at most EUR 2,750 per dwelling and 40% of the eligible costs excluding VAT.","evidenceIds":["e17","e2"]},{"text":"Basic amounts per dwelling for applications filed before 1 July 2025: geothermal heat pump EUR 4,000, air-water heat pump EUR 3,000, air-air heat pump EUR 300, each capped at 40% of the eligible costs excluding VAT. The decree of 4 February 2022 as first adopted gave EUR 2,250 for an air-water heat pump.","evidenceIds":["e18","e19","e20","e9","e10","e11"]},{"text":"Heat-pump boiler, basic amount for applications filed before 1 July 2025: EUR 900, capped at 40% of the eligible costs excluding VAT. The decree of 4 February 2022 as first adopted gave EUR 300 for applications up to 31 December 2025.","evidenceIds":["e21","e13"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is a historical rule, not the rule in force today. The decrees that changed the first 2022 amounts are not archived. According to the Codex Vlaanderen database (not archived, not verified) EUR 3,000 for air-water heat pumps applied from 1 July 2022 for final invoices from 1 January 2022, and EUR 900 for heat-pump boilers to final invoices from 1 July 2022, with lower amounts for older invoices.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Higher amounts for the exclusive night tariff, for replacing electric resistance heating or an area without a gas grid, and for residents and landlords who meet the housing-code criteria (50% ceiling) are in the cited passages but not stated in full. Hybrid heat pumps were added by art. 11. Older final invoices can have lower amounts.","Checked on 10 December 2026 against the saved texts: in the Energy Decision as archived (flemish-energy-decree-2010), art. 6.4.1/1/1 (version from 1 January 2026) sets its amounts by request date, the solar-collector premium only for requests before 1 July 2025 and some heat-pump rows up to 31 December 2027. The rule that solar-collector and heat-pump-boiler premiums cannot be combined is still there.","Split on 23 December 2026 from lk-64e1ed08-c35a-472c-8d89-ee43384e5269; this record states only solar collectors, heat pumps and heat-pump boilers (art. 10; art. 6.4.1/1/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-64e1ed08-c35a-472c-8d89-ee43384e5269","evidenceIds":["e1"],"note":"Atomic successor: solar collectors, heat pumps and heat-pump boilers (art. 10; art. 6.4.1/1/1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e15"],"note":"Art. 50 of the decree of 4 February 2022. The amounts of EUR 3,000 and EUR 900 come from later changes whose start is not archived."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e17","e18","e19","e20","e21"],"note":"Exclusive, by date of application: the archived version of art. 6.4.1/1/1 keeps these amounts only for applications filed before 1 July 2025."},"transitional":[{"text":"Premiums applied for with the electricity distribution system operators before 1 July 2022 stay under the older wording (art. 46 of the 2022 decree).","evidenceIds":["e16"]}],"verifiedOn":"2026-12-24"}}
```

## lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194

- inputSha256: `1ea49d3ebebe6e3f39975ed6d7ccc1166cc08358daff6702f710f8bff8d6df02`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-3f280159fd7fe29e7918fafd (context), brussels-air-climate-energy-code-2013/p-6cd7c4fe494b046fb665204e (cited), brussels-air-climate-energy-code-2013/p-7777280b50433a5dd41eb87e (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context), constitutional-court-2025-174/p-65a3e5b300cb4a38a3d961ec (context), constitutional-court-2025-174/p-dd1f8558cdecd411b99ba9a9 (cited), constitutional-court-2025-174/p-395aca3b886c5ccf844cb3b5 (cited), constitutional-court-2025-174/p-ee1cc3c310caaa96f0602bce (cited), constitutional-court-2025-174/p-2352f17391c74f369ea3e84b (context), constitutional-court-2025-174/p-b06b278a6ec3e1c84b592d2f (context), constitutional-court-2025-174/p-9b5076e86c4bd51c7f930729 (cited), constitutional-court-special-act-1989-01-06/p-8c2195896ca316d073d7f76a (context), constitutional-court-special-act-1989-01-06/p-c3615120f92e2778333bf984 (cited), constitutional-court-special-act-1989-01-06/p-5e8ce41780f34ff015886051 (cited), constitutional-court-special-act-1989-01-06/p-ba12bfa95c182f776ff21336 (context), constitutional-court-2025-115/p-b9604698bf1afeaacebbe95b (context), constitutional-court-2025-115/p-ef1129257c2a4cb844ac767e (cited), brussels-lez-ordinance-2025-03-21/p-b218540c683a6283251cb8f2 (context), brussels-lez-ordinance-2025-03-21/p-ffb3db71292e218e228cca60 (cited), brussels-lez-ordinance-2025-03-21/p-9f91352cb13d910475d73183 (context), constitutional-court-special-act-1989-01-06/p-27a60c693ce915afcc55ca46 (context), constitutional-court-special-act-1989-01-06/p-ac4c02f8947a9fc05243bcc2 (cited), constitutional-court-special-act-1989-01-06/p-72cf2204ec8fe90189ec36f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194","kind":"exception","title":"COBRACE art. 3.2.16, § 6 in the wording of the ordinance of 21 March 2025 (Justel consolidation updated to 28 March 2025), suspended from 16 September 2025 and annulled by Constitutional Court ruling 174/2025 of 11 December 2025 without any effect maintained: the annulled wording admitted to the Brussels low-emission zone until 31 December 2026, besides vehicles already admitted after 1 January 2025 under the 2018 LEZ decree, M1, M2, M3 and N1 (classes I-III) vehicles with a diesel engine meeting at least Euro 5/5a/5b or a petrol or natural gas engine meeting at least Euro 2, and all N2, N3 and L1-L7 vehicles; historical wording, not an access right","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"zijn toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026:"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"indien ze een dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7.]2"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na 1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"(2)<ORD 2024-10-17/01, art. 2, 019; Inwerkingtreding : 01-01-2025>"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III"},{"id":"e7","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025\n« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,\nKlimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone\ntot 31 december 2026 »."},{"id":"e8","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"Grondwettelijk Hof, op 11 december 2025."},{"id":"e9","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"Wetboek van Lucht, Klimaat en Energiebeheersing wordt paragraaf 6, ingevoegd bij de\nordonnantie van 17 oktober 2024, vervangen als volgt :"},{"id":"e10","sourceId":"constitutional-court-2025-174","passageId":"p-395aca3b886c5ccf844cb3b5","quote":"2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7. ’."},{"id":"e11","sourceId":"constitutional-court-2025-174","passageId":"p-ee1cc3c310caaa96f0602bce","quote":"Art. 3. Deze ordonnantie heeft uitwerking met ingang van 1 januari 2025 »."},{"id":"e12","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing\nzijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van\n30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025."},{"id":"e13","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"dat er geen enkele wijziging werd\ndoorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-\nemissiezone."},{"id":"e14","sourceId":"constitutional-court-2025-174","passageId":"p-9b5076e86c4bd51c7f930729","quote":"L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in [artikel] 5, § 1, 3°, derde kolom\nvan het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die\nbeantwoorden aan hogere normen, zijn toegelaten tot de lage-emissiezone tot en met\n31 december 2026."},{"id":"e15","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-c3615120f92e2778333bf984","quote":"Zo het Hof dit nodig oordeelt, wijst het, bij wege van algemene beschikking, die gevolgen van de vernietigde bepalingen aan welke als gehandhaafd moeten worden beschouwd of voorlopig gehandhaafd worden voor de termijn die het vaststelt."},{"id":"e16","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-5e8ce41780f34ff015886051","quote":"De door het [1 Grondwettelijk Hof]1 gewezen vernietigingsarresten hebben een absoluut gezag van gewijsde vanaf hun bekendmaking in het Belgisch Staatsblad."},{"id":"e17","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>"},{"id":"e18","sourceId":"constitutional-court-2025-115","passageId":"p-ef1129257c2a4cb844ac767e","quote":"schorst de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025"},{"id":"e19","sourceId":"brussels-lez-ordinance-2025-03-21","passageId":"p-ffb3db71292e218e228cca60","quote":"Arrest Grondwettelijk Hof van 11-09-2025 gepubliceerd op 16-09-2025"},{"id":"e20","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-ac4c02f8947a9fc05243bcc2","quote":"Het heeft gevolg vanaf de dag van zijn bekendmaking."},{"id":"e21","sourceId":"brussels-lez-ordinance-2025-03-21","passageId":"p-ffb3db71292e218e228cca60","quote":"Arrest Grondwettelijk Hof van 11-12-2025 gepubliceerd op 30-01-2026"}],"actor":{"text":"Drivers and fleet owners of vans, lorries and cars entering the Brussels LEZ, including construction companies' fleets.","evidenceIds":["e6","e3"]},"action":{"text":"Under the annulled wording only: could enter the LEZ until 31 December 2026 with the listed vehicles in addition to those admitted under the 2018 decree. The Constitutional Court annulled the ordinance that gave § 6 this wording, so the wording grants no access.","evidenceIds":["e1","e4","e7"]},"conditions":[{"text":"Annulled wording: M1-M3 and N1: diesel at least Euro 5/5a/5b, petrol or natural gas at least Euro 2; all N2, N3 and L1-L7.","evidenceIds":["e2","e3","e6"]},{"text":"The quoted § 6 is the wording that art. 2 of the ordinance of 21 March 2025 substituted for the § 6 inserted by the ordinance of 17 October 2024; the ruling reproduces it word for word. Constitutional Court ruling 174/2025 of 11 December 2025 annuls that ordinance in its operative part and indicates no effect of it to be maintained, which art. 8, third paragraph, of the special act of 6 January 1989 would have allowed it to do.","evidenceIds":["e9","e10","e7","e8","e15"]},{"text":"The Court holds that the access restrictions of the timetable introduced by the decree of 30 June 2022 entered into force on 1 January 2025, and reads the § 6 inserted by the ordinance of 17 October 2024 (vehicles meeting the standards of the third column of art. 5, § 1, 3° of the decree of 25 January 2018, or higher standards, admitted until 31 December 2026) as making no change for the vehicles admitted and banned from 2025.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"Annulled wording: until and including 31 December 2026. Justel marks § 6 with the markers of the ordinance of 17 October 2024 (footnote 2) and also lists art. 2 of the ordinance of 21 March 2025 with entry into force 1 January 2025 (footnote 3); art. 3 of the annulled ordinance gave it effect from 1 January 2025.","evidenceIds":["e1","e5","e17","e11"]},{"text":"Suspended by Constitutional Court ruling 115/2025 of 11 September 2025, published on 16 September 2025; a suspension takes effect on the day of publication (art. 24 of the special act of 6 January 1989).","evidenceIds":["e18","e19","e20"]},{"text":"Annulment by the judgment of 11 December 2025, published in the Belgian Official Gazette on 30 January 2026; an annulment judgment has absolute authority of res judicata from that publication (art. 9, § 1 of the special act of 6 January 1989).","evidenceIds":["e8","e16","e21"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.2.16 § 6. The copy predates ruling 174/2025 and still prints the annulled wording; no later consolidation is archived. What § 6 reads after the annulment (the ruling does not say whether the 17 October 2024 wording it quotes in B.1.4 applies again) and any Brussels act after 11 December 2025 were not verified. The French text, equally authentic, was not compared.","Ended version: Constitutional Court ruling 174/2025 of 11 December 2025 annulled the ordinance of 21 March 2025 that gave § 6 the quoted wording, without maintaining any of its effects. Successor proposition: lk-33a546b7-bec6-41cf-934f-40b783a71a78 (the annulment). For the rules that apply instead see lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26 and lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d (criteria from 1 January 2025 in the decree of 25 January 2018) and lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b (transition period of art. 20 of that decree). This proposition is kept as history and must not be used to admit any vehicle.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","This proposition does not state what applies from 1 January 2027 or the date from which fines were imposed for the vehicles concerned; see the propositions named above.","Possible Flie function (E3 vehicles): show for each company vehicle its Euro standard and fuel as entered by the office, with a note that LEZ access depends on the current decree; Flie must not state that a vehicle is allowed and must not rely on this annulled paragraph.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e11","e17"],"note":"Art. 3 of the ordinance of 21 March 2025 gave the wording effect from 1 January 2025. The ordinance was later annulled without any effect maintained, so this date gives no access right for the past either."},"applicationUntil":{"status":"KNOWN","value":"2025-09-16","evidenceIds":["e18","e19","e20"],"note":"Exclusive: suspended from 16 September 2025 and then annulled by ruling 174/2025 of 11 December 2025, published on 30 January 2026. The date 31 December 2026 in the wording itself was never reached."},"verifiedOn":"2026-12-24"}}
```

## lk-91d2e16d-fe3d-4eea-891a-aad66cc9c8a7

- inputSha256: `a62217a42054511522129973f103d8ccd8ad2053d6246712360481162da4f5bd`
- dependencyDigests: `{"lk-2304299d-d8d3-4d72-84bc-181d532a0d58": "79a3fc28921499e61e2e5882a1ad8d059a76f903b58047ed0bd42f3c9c26e499"}`
- passages: flemish-energy-decree-2010/p-3342228a84fffcffffd85784 (cited), flemish-energy-decree-2010/p-1a917db3e2b4207e53e6fafd (cited), flemish-energy-decree-2010/p-1cfe83fcb3d24f4aba5100b2 (context), flemish-energy-decree-2010/p-518de460682002824554ad79 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-91d2e16d-fe3d-4eea-891a-aad66cc9c8a7","kind":"obligation","title":"Historical Flemish zero-emission vehicle premium (Energiebesluit art. 7.8.1, § 5, second paragraph; applications registered up to 1 March 2021, at most 1 June 2021 if extended): the owner, the lessee and the leasing company of the vehicle notify VEKA when ownership ends within three years of first registration or the lease ends within three years of its start (two years for car-sharing providers)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-1a917db3e2b4207e53e6fafd","versionId":"1414502","versionStart":"2021-01-01","quote":"De eigenaar, de lessee en de betrokken leasemaatschappij van het voertuig melden aan het VEKA als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-1a917db3e2b4207e53e6fafd","versionId":"1414502","versionStart":"2021-01-01","quote":"§ 5. De premie moet worden teruggestort als de eigenaar van het voertuig binnen drie jaar na de eerste inschrijving het voertuig vervreemdt of als de leasing van het voertuig binnen drie jaar na de start van de leasing wordt beëindigd. Voor aanbieders van voertuigdelen bedraagt deze termijn twee jaar."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-3342228a84fffcffffd85784","versionId":"1414502","versionStart":"2021-01-01","quote":"Om in aanmerking te komen voor de premie, meldt de aanvrager zich uiterlijk binnen drie maanden na de eerste inschrijving van het voertuig bij de Dienst voor Inschrijving van Voertuigen (DIV) en niet later dan 1 maart 2021 aan via een webapplicatie die het VEKA ter beschikking stelt."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-3342228a84fffcffffd85784","versionId":"1414502","versionStart":"2021-01-01","quote":"De minister kan de uiterste indieningsdatum van 1 maart 2021, vermeld in het eerste lid, echter driemaal met een maand verlengen."}],"actor":{"text":"The owner, the lessee and the leasing company concerned of a vehicle for which the zero-emission vehicle premium was granted.","evidenceIds":["e1"]},"action":{"text":"Historical scheme, closed to applications since 2021: notify VEKA that the ownership or the lease has ended as described in the first paragraph of § 5.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The owner disposes of the vehicle within three years after first registration, or the lease ends within three years after its start (two years for car-sharing providers).","evidenceIds":["e1","e2"]},{"text":"The premium was granted under art. 7.8.1 for an application registered with VEKA no later than 1 March 2021 (extendable by the minister three times by one month).","evidenceIds":["e3","e4"]}],"timing":[{"text":"The premium could be applied for until 1 March 2021, or 1 June 2021 at most if extended, and only for a vehicle already registered. For a disposal by the owner the three years after first registration therefore ended on 1 June 2024 at the latest. For a lease the period runs from the start of the lease, for which the text gives no last date.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived article 7.8.1., publisher version 1414502; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Historical scheme: the premium (premium years 2016-2019, art. 7.8.1, § 2) required registration with VEKA within three months after first registration and no later than 1 March 2021, which the minister could extend three times by one month (to 1 June 2021 at most); the archived text sets no later application date. Version 1414502 (from 1 January 2021) is the only archived version. For a vehicle first registered by then the three-year (two-year) disposal window ended by mid-2024 at the latest; for leases the window runs from the start of the lease, which the text does not tie to a date, so a still-open case cannot be excluded from the text alone.","The application window itself is recorded in lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7.","The text sets no term or form for the notification; both are unknown. The notification duty does not make the leasing company or the lessee liable for repayment (separate record).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1a917db3-e2b4-407e-a3e6-fafdd4e5f6a7","evidenceIds":["e1"],"note":"Atomic successor: the notification duty of art. 7.8.1, § 5, second paragraph."},{"type":"DEPENDS_ON","target":"lk-2304299d-d8d3-4d72-84bc-181d532a0d58","evidenceIds":["e1","e2"],"note":"The notification refers to the endings of ownership or lease 'als vermeld in het eerste lid'."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1"],"note":"Start of the only archived Codex Vlaanderen version of art. 7.8.1. The premium covers premium years 2016 to 2019, so an earlier wording applied before this date; it is not archived."},"applicationUntil":{"status":"UNKNOWN","note":"No single end date is proven. For a disposal by the owner the last possible day was 1 June 2024 (three years after a first registration on 1 June 2021 at the latest). For a lease the period runs from the start of the lease, for which the archived text gives no last date. Do not treat this as a current scheme."},"verifiedOn":"2026-12-24"}}
```

## lk-93375dd9-98cd-4a92-bb03-07c9949b12ba

- inputSha256: `8745845393579c6a3f8616db3c0c2423490f5ccb90c805468e231e23534123e9`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (cited), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93375dd9-98cd-4a92-bb03-07c9949b12ba","kind":"deadline","title":"Past deadline (before 31 December 2014): one-off exploratory soil investigation for common property in forced co-ownership where a risk installation stood (Flemish Soil Decree art. 30bis)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-6b82063272e8429464dca946","versionId":"1451111","versionStart":"2022-07-18","quote":"In de volgende gevallen moet voor een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek, een oriënterend bodemonderzoek worden uitgevoerd op initiatief en op kosten van de vereniging van mede-eigenaars voor 31 december 2014 :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-6b82063272e8429464dca946","versionId":"1451111","versionStart":"2022-07-18","quote":"1° voor de vestiging van de gedwongen mede-eigendom was een risico-inrichting gevestigd op de grond waarop de gedwongen mede-eigendom gevestigd is;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-6b82063272e8429464dca946","versionId":"1451111","versionStart":"2022-07-18","quote":"2° in de gemeenschappelijke delen was een risico-inrichting gevestigd die bestemd was ten behoeve van de gedwongen mede-eigendom."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-6b82063272e8429464dca946","versionId":"1451111","versionStart":"2022-07-18","quote":"Bij afwezigheid van een vereniging van mede-eigenaars wordt het oriënterend bodemonderzoek uitgevoerd op initiatief en op kosten van de mede-eigenaars."}],"actor":{"text":"Association of co-owners; without an association, the co-owners.","evidenceIds":["e1","e4"]},"action":{"text":"Had to have an exploratory soil investigation (oriënterend bodemonderzoek) carried out before 31 December 2014, at its own initiative and cost, where a risk installation stood on the land before the co-ownership was set up, or stood in the common parts and served the co-ownership. The deadline has passed.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Without an association of co-owners, the co-owners take the initiative and bear the cost.","evidenceIds":["e4"]}],"timing":[{"text":"The investigation was due before 31 December 2014. The text gives no later deadline.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 30bis. (Codex version 1451111; publisher start 2022-07-18T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Whether an investigation that was never carried out is still owed today is not established here; the article is still in the archived text without an end date. According to the Codex Vlaanderen database (not archived, not verified) the article was inserted by the decree of 12 December 2008, in force from 14 February 2009.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The only archived version starts on 18 July 2022, after the deadline in the text, so it does not show when the duty started."},"applicationUntil":{"status":"UNKNOWN","note":"The deadline passed on 31 December 2014, but the archived article has no end date. Whether an overdue investigation is still owed is not established."},"verifiedOn":"2026-12-24"}}
```

## lk-9479acc3-a5b9-4e11-b73b-dd654ad03018

- inputSha256: `d25a0838ffdaf739c2f9a240ca95482b9de87fc499dd173a22261c9369746748`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-21b74f3016156e42ccc442db (cited), gazette-1999-05-21-works-signalling-annexes/p-e439fe66e9b0c0a79eeda02c (cited), gazette-1999-05-21-works-signalling-annexes/p-c9a0b0afb2cccae62f3dca47 (context), gazette-1999-05-21-works-signalling-annexes/p-2e0535d7bea36be3f5554f05 (context), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9479acc3-a5b9-4e11-b73b-dd654ad03018","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 10 (obstacles; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): without prejudice to arts. 51 and 78.2 of the Road Code, the most appropriate measures are taken to ensure traffic safety, and between dusk and dawn or when visibility is below about 200 m obstacles are signalled by lights of sufficient intensity","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e439fe66e9b0c0a79eeda02c","quote":"Art. 10. Sans préjudice des dispositions des articles 51 et 78.2. du"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e439fe66e9b0c0a79eeda02c","quote":"règlement général sur la police de la circulation routière, les mesures les"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e439fe66e9b0c0a79eeda02c","quote":"plus appropriées doivent être prises pour garantir la sécurité de la"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e439fe66e9b0c0a79eeda02c","quote":"distance d’environ 200 m, les obstacles sont signalés par des feux"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e439fe66e9b0c0a79eeda02c","quote":"d’intensité lumineuse suffisante."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-21b74f3016156e42ccc442db","quote":"CHAPITRE II. — Obstacles HOOFDSTUK II. — Verkeersbelemmeringen"},{"id":"e7","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.2. De verkeersbelemmeringen moeten worden gesignaleerd :"},{"id":"e8","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- hetzij door de overheid die het beheer van de openbare weg heeft, wanneer het een belemmering betreft die niet te wijten is aan de daad van een derde;"},{"id":"e9","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- hetzij door hem die de belemmering in het leven geroepen heeft."},{"id":"e10","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e12","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e13","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e14","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>"}],"actor":{"text":"Outside the Walloon Region, whoever must signal an obstacle on the public road (chapter II, obstacles): under art. 78.2 of the Road Code the authority managing the road where the obstacle is not a third party's doing, otherwise the person who created the obstacle. Art. 78 of the Road Code is repealed for the Walloon Region from 1 January 2019.","evidenceIds":["e6","e7","e8","e9","e14","e10"]},"action":{"text":"Take the most appropriate measures to ensure traffic safety.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. The transitional rule of art. 73, second paragraph, concerns the signalling of works under earlier authorisations, not obstacles. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e10","e11","e12","e13"]}],"timing":[{"text":"Between nightfall and daybreak, and whenever one can no longer see clearly up to about 200 m, obstacles are also signalled by lights of sufficient intensity.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Visibility threshold of about 200 m.","evidenceIds":["e4"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","In the Walloon Region obstacles on the public road are governed by arts. 70 and 71 of the decree of 16 December 2020 (lk-d6b9f9f3, lk-4c1a212a). Art. 10 itself does not say who is responsible; the actor comes from art. 78.2 of the Road Code, read in the saved consolidation (road-code-1975, text updated to 16 October 2026), which adds that the road authority acts and may recover its costs where the person who created the obstacle fails to. Art. 51 of the Road Code concerns broken-down vehicles and fallen loads. That copy marks art. 78 repealed for the Walloon Region from 1 January 2019, and the Road Code is repealed from 1 June 2027; the Flemish traffic regulation, art. 56, restates art. 78.2 from that day.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition only; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e10","e12"],"note":"Start of the present territorial scope, without the Walloon Region. The rule itself is older: the decree applies from 1 July 1999 and covered the Walloon Region until 28 February 2021."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; later amendments and regional replacements were not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-c4b8ac99435bf3180f9c0d1a (context by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 5. De persoon vermeld in paragraaf 1, tweede lid, 1° of 2°, stort de premie terug als de stationaire installatie voor elektrochemische opslag van elektriciteit binnen tien jaar na de aanmelding wordt vervreemd, behalve in geval van eigendomsoverdracht van het onroerend goed, of als de leasing binnen tien jaar na de start van de leasing wordt beëindigd. De premie moet eveneens worden teruggestort als niet voldaan is aan de voorwaarden, vermeld in paragraaf 3, eerste lid.
De eigenaar, de lessee en de leasemaatschappij in kwestie van de stationaire installatie voor elektrochemische opslag van elektriciteit brengen het VEKA op de hoogte als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-00c8c9861e5cd9fa2d488979 (cited by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§6. Het VEKA kent aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premie, vermeld in paragraaf 1, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-1c21b3189328d1713448b03a (context by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 1. Het E-peil van een nieuwe EPW-eenheid bedraagt niet meer dan :
1° E100, als de stedenbouwkundige vergunning aangevraagd is voor 1 januari 2010;
2° E80, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is vanaf 1 januari 2010;
3° E70, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is vanaf 1 januari 2012;
4° E60, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2014.
5° E50, als de melding gedaan wordt of de de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2016;
6° E40, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018;
7° E35, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020;
8° E30, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2021.
```

### flemish-energy-decree-2010 p-59158106302db4e3645b9a91 (context by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
1° waterrijke gebieden, tenzij is aangetoond dat de oogst van de grondstoffen noodzakelijk is voor het behoud of beheer van het waterrijke gebied;
2° land dat na 1 januari 2008 is geconverteerd van waterrijk gebied naar andere (drogere) ecosystemen;
3° hout uit productiebossen (inclusief houtplantages) die vanaf 1 januari 2008 zijn aangelegd door middel van conversie van (semi) natuurlijke bossen;
4° rondhout uit een bos met een rotatieperiode van meer dan veertig jaar, tenzij er gedocumenteerd bewijs is dat alleen een beperkt deel van de waarde van het gekapte hout (i.e. op volumebasis minder dan de helft van het gekapte rondhout op jaarbasis) gebruikt wordt voor de productie van bio-energie (exclusief dunningshout);
5° stronken, met uitzondering van de stronken die om een andere reden dan de hout- of biomassaproductie moeten worden verwijderd, zoals bijvoorbeeld voor de aanleg van wegen;
6° houtblokken die geschikt zijn voor verzaging conform de lokale gangbare standaard.
De minister kan nadere regels vastleggen betreffende de manier waarop aangetoond kan worden dat aan de voorwaarden 1° tot en met 6°, vermeld in het eerste lid, wordt voldaan, en legt dit ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
§ 1/8. ...
§ 1/9. ....
§ 1/10. Bij het gebruik van biomassa wordt uitgegaan van beste praktijken voor de instandhouding of verbetering van de bodem en de bodemkwaliteit met het oog op de productie of de beheerdoelstellingen die zijn vastgelegd in een toezicht- of beheerplan van de exploitanten of de bevoegde autoriteit.
De minister kan nadere regels vastleggen betreffende de afbakening van beste praktijken zoals vermeld in het eerste lid, en legt dit ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
```

### flemish-energy-decree-2010 p-c381791c9aef7f416c1ded18 (cited by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 1. In dit artikel wordt verstaan onder stationaire installatie voor elektrochemische opslag van elektriciteit: een vast opgestelde installatie die bestaat uit een of meer elektrochemische cellen waarmee elektrische energie wordt afgenomen van het netwerk of de binneninstallatie waaraan ze gekoppeld is, om die elektrische energie op een later moment terug te voeden aan het netwerk of de binneninstallatie waaraan ze gekoppeld is.
Onder de voorwaarden vermeld in de Verordening 1407/2013/EU voert het Vlaamse Gewest een premie voor een nieuwe stationaire installatie voor elektrochemische opslag van elektriciteit in. Het VEKA verleent die premie binnen de perken van de op de uitgavenbegroting voor dat jaar ingeschreven middelen en van de middelen van het Energiefonds en tot het budget is opgebruikt aan de volgende personen:
1° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag aan te schaffen, op voorwaarde dat die wordt aangesloten op het elektriciteitsdistributienet in het Vlaamse Gewest;
2° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag te leasen, op voorwaarde dat de ze gedomicilieerd zijn in het Vlaamse Gewest, de installatie wordt aangesloten op het elektriciteitsdistributienet in het Vlaamse Gewest en het leasecontract een periode van minstens tien jaar omvat.
Per gebouw kan maximaal één premie, als vermeld in het tweede lid, elke tien jaar worden toegekend, met uitzondering van het geval van een eigendomsoverdracht van een onroerend goed waarbij voorafgaand aan de eigendomsoverdracht de installatie werd verwijderd. De premie wordt toegekend tot en met 31 maart 2023.
```

### flemish-energy-decree-2010 p-c823be2aa94c14e14611c5a3 (cited by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 2. De premie voor de aankoop of leasing van een stationaire installatie voor elektrochemische opslag van elektriciteit bedraagt:
Indienstname 2021 2022 1/01/2023-31/03/2023
0 tot 4 kWh €300 €225 €150
4 tot 6 kWh €300 €187,50 €125
6 tot en met 9 kWh €250 €150 /
De premie wordt berekend op basis van de geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur voor de eerste 4 kilowattuur, en wordt verhoogd op basis van extra geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur bovenop de eerste 4 kilowattuur en tot maximaal 6 kilowattuur. In 2021 en 2022 wordt de premie nogmaals verhoogd op basis van extra geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur bovenop de 6 kilowattuur en dit tot maximaal 9 kilowattuur. De premie bedraagt maximaal 2550 euro in 2021, 1725 euro in 2022 en 850 euro vanaf 1 januari 2023 tot en met 31 maart 2023. De premie kan echter nooit meer bedragen dan 40% van de investeringskosten.
In geval van aankoop, worden onder de investeringskosten, vermeld in het eerste lid, volgende kosten verstaan:
1° de aankoopprijs van de stationaire installatie voor elektrochemische opslag, inclusief btw;
2° de installatie- en plaatsingskosten van de stationaire installatie voor elektrochemische opslag;
3° de kostprijs van de omvormer. In het geval van een hybride omvormer voor zowel een productie-installatie op basis van zonne-energie en installatie voor elektrochemische opslag van elektriciteit, wordt voor premieaanvragen ingediend tot en met 31 december 2021 50% van de kostprijs van de omvormer in rekening gebracht.
In geval van leasing worden onder de investeringskosten, vermeld in het eerste lid, de totale leasingkosten verstaan gedurende de eerste tien jaar van het leasecontract.
```

### flemish-energy-decree-2010 p-cff158f23aea70e774ff564a (cited by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 3. De stationaire installatie voor elektrochemische opslag van elektriciteit komt in aanmerking voor de premie, vermeld in paragraaf 1, als ze voldoet aan al de volgende technische voorwaarden:
1° de afname en injectie van elektriciteit kunnen apart worden gemeten;
2° ze beschikt over een tweerichtingscommunicatie-interface en heeft de mogelijkheid om het laad- en ontlaadvermogen van de stationaire installatie voor elektrochemische opslag van elektriciteit te sturen in functie van de tijd of op basis van externe signalen;
3° ze wordt niet als een klassieke loodbatterij met waternavulmogelijkheid beschouwd.
De stationaire installatie voor elektrochemische opslag van elektriciteit komt in aanmerking voor de premie, vermeld in paragraaf 1, als ze naast de technische voorwaarden, vermeld in het eerste lid, ook voldoet aan al de volgende voorwaarden:
1° ze is geïnstalleerd door een elektrotechnisch installateur;
2° ze is gekeurd en de aanvrager beschikt over een keuringsbewijs waarin het merk, het type, de opslagtechnologie, de werkelijke capaciteit, uitgedrukt in kWh, het vermogen, uitgedrukt in kW en de wijze van aansluiting zijn opgenomen;
3° ze is aangemeld bij de netbeheerder;
4° ze is aangesloten op een toegangspunt waarop een decentrale productie-installatie voor elektriciteit met een maximaal vermogen van 10 kW of in het geval van een installatie op basis van zonne-energie met een maximaal AC-vermogen van de omvormer(s) van 10 kW is aangesloten, en waarbij een digitale meter of een andere meter die de afname en injectie afzonderlijk kan meten is geplaatst;
5° ...
```

### flemish-energy-decree-2010 p-cea9718b9d51d70189c5fb6a (cited by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 4. De volledige aanvraag van de premie wordt uiterlijk negen maanden na de datum van de indienstname ingediend bij het VEKA aan de hand van een elektronisch aanvraagformulier dat ter beschikking wordt gesteld op de website van de Vlaamse Overheid. De datum van de indienstname is de datum van het AREI-keuringsverslag. Op het elektronisch aanvraagformulier worden in elk geval de EAN-code, het adres waarop de stationaire installatie voor elektrochemische opslag van elektriciteit is geïnstalleerd, de contactgegevens van de aanvrager en het rekeningnummer waarop de premie wordt uitbetaald vermeld.
Bij het elektronisch aanvraagformulier, vermeld in het eerste lid, worden minstens de volgende documenten gevoegd:
1° een kopie van de gedateerde factuur of van het leasecontract, eventueel aangevuld met andere documenten, waaruit het onderscheid blijkt tussen de kosten, vermeld in paragraaf 2, tweede en derde lid, enerzijds en eventuele andere kosten anderzijds;
2° een kopie van het elektrisch keuringsattest;
3° een verklaring op eer waarin de elektrotechnisch installateur verklaart over welke type batterij het gaat, de bruikbare capaciteit ervan, de investeringskost van de stationaire installatie voor elektrochemische opslag zoals vermeld in paragraaf 2, indien van toepassing de kostprijs van de hybride omvormer, en dat er een tweerichtingscommunicatie-interface aanwezig is.
Het VEKA behandelt de aanvragen in de volgorde waarin ze worden ingediend. De premies worden toegekend tot het budget voor het betreffende kalenderjaar in kwestie is opgebruikt.
Als op 1 maart premieaanvragen zijn aangemeld voor meer dan 25 percent van het in de begroting beschikbaar gestelde budget, of als op 1 mei premieaanvragen zijn aangemeld voor meer dan 50 percent van het in de begroting beschikbaar gestelde budget, of als op 1 augustus premieaanvragen zijn aangemeld voor meer dan 75 percent van het in de begroting beschikbaar gestelde budget, kan de minister op basis van een cijfermatig onderbouwde evaluatie besluiten het premiebedrag of het premieplafond voor toekomstige premieaanvragen gedurende het lopende jaar verlagen.
Voor toepassing van elk premiejaar of -periode bepaalt de datum van de indienstname, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn.
Voor installaties die in dienst zijn genomen in 2021, bepaalt, in afwijking van het vijfde lid, de datum van de eerste volledige aanvraag, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn.
In afwijking van het eerste lid kan voor stationaire installaties voor elektrochemische opslag van elektriciteit die in 2021 in gebruik werden genomen de volledige aanvraag van de premie, vermeld in het eerste lid, uiterlijk vijftien maanden na de datum van de indienstname worden ingediend bij het VEKA.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-61f8ea6441524262bcf766f9 (context by lk-09e87024-0adc-432d-903d-2f18640b0fe0)

```text
Art. 8. Artikel 6.4.1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 29 november 2013, wordt vervangen door wat volgt:
"Art. 6.4.1. § 1. Elke elektriciteitsdistributienetbeheerder verleent de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 2, van dit besluit. De beheerder van het plaatselijk vervoernet van elektriciteit verleent investeringssteun als vermeld in artikel 6.4.1/5/2, § 3, van dit besluit. De steun in deze onderafdeling wordt door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit verleend onder de voorwaarden, vermeld in de Verordening 1407/2013/EU.
§ 2. De begrippen en definities, vermeld in de volgende artikelen van de Vlaamse Codex Wonen van 2021 en het Besluit Vlaamse Codex Wonen van 2021, zijn van toepassing op artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1 van dit besluit:
1° de definitie van renovatie, vermeld in artikel 1.3, § 1, eerste lid, 41°, van de Vlaamse Codex Wonen van 2021;
2° de definitie van een woning, vermeld in artikel 1.3, § 1, eerste lid, 66°, van de Vlaamse Codex Wonen van 2021;
3° de definitie van een nieuwe premiewoning, vermeld in artikel 1.2, 86°, van het Besluit Vlaamse Codex Wonen van 2021;
4° de definitie van een premiewoning, vermeld in artikel 1.2, 105°, van het Besluit Vlaamse Codex Wonen van 2021;
5° de definitie van aanvraagdatum, vermeld in artikel 5.186, 1°, van het Besluit Vlaamse Codex Wonen van 2021.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-8737384beab149d8bd673e1c (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0)

```text
Art. 9. Artikel 6.4.1/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016, en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;
4° een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8°, van dit besluit. Als de voormelde aannemer niet beschikt over het voormelde certificaat van bekwaamheid, moet de kwaliteitsvolle uitvoering gevalideerd worden door een persoon die beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8° van dit besluit;
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen ingediend tot en met 31 december 2025:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 tot en met 31 december 2022. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Opdat de verwijdering van asbest, vermeld in het vijfde en zesde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
```

### flemish-single-desk-premiums-decree-2022-02-04 p-028db72101fd64b00df505dc (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
1° de eindfacturen van de investeringen in enerzijds dak- of zoldervloerisolatie of muurisolatie en anderzijds asbestverwijdering liggen niet meer dan twaalf maanden uit elkaar;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-f2bc968ac6351988d572301e (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 10. Artikel 6.4.1/1/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 29 november 2013, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/1/1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 550 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 2750 euro per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw en begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste geothermische warmtepomp, volgens de volgende criteria:
criterium premie
/ 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 4800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 8000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten
3° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 2250 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 2700 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 4500 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
4° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp, volgens de volgende criteria:
criterium premie
/ 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 360 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium premie
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-23a00113-f891-4c73-933b-2ae63fbbcf64, lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-23a00113-f891-4c73-933b-2ae63fbbcf64, lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-23a00113-f891-4c73-933b-2ae63fbbcf64, lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-c4f54c41d235926833206d26 (context by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 45. Tot en met 30 juni 2023 worden de erkende sociale verhuurkantoren die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021 en artikel 35 van dit besluit gelijkgesteld met woonmaatschappijen.
Tot en met 30 juni 2023 worden de erkende sociale huisvestingsmaatschappijen die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van artikel 6.4.1/6, § 6 van het Energiebesluit van 19 november 2010, gelijkgesteld met woonmaatschappijen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1697e59ffd9b2af88223e8f9 (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 46. Met behoud van toepassing van artikel 12.3.7 en 12.3.27 van het Energiebesluit van 19 november 2010 blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022.
Investeringen waarvoor door de elektriciteitsdistributienetbeheerder een premie werd toegekend volgens de bepalingen van artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, komen niet in aanmerking voor een premie volgens artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010 zoals gewijzigd bij hoofdstuk 2 van dit besluit, noch voor een tegemoetkoming volgens Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het Besluit Vlaamse Codex Wonen van 2021, zoals gewijzigd volgens hoofdstuk 3 van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e0426e206c5b8e46200ec9d7 (context by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 47. De bepalingen van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht op 30 juni 2022, blijven van toepassing op de aanvragen tot tegemoetkoming die conform de vermelde bepalingen zijn aangevraagd vóór 1 juli 2022.
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-09e87024-0adc-432d-903d-2f18640b0fe0)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-energy-decree-2010 p-f04ab4c63b1255d2da98e5bb (context by lk-09e87024-0adc-432d-903d-2f18640b0fe0)

```text
2° de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten, de certificering van aannemers en installateurs en de renovatieverplichting.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat voldaan is aan de eisen, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-13cce71a-6438-4fd3-9af7-12e141ab1517, lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-2a6a4f4d9a382749bbaf7847 (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van artikel 6.4.1/1, §1, eerste en tweede lid, zijn bij premieaanvragen die vanaf 1 juli 2025 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen de premies, vermeld in artikel 6.4.1/1, §2, en artikel 6.4.1/1/1, tweede lid, van toepassing. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van het tweede lid en van artikel 6.4.1/1, §1, eerste en tweede lid, en artikel 6.4.1/1/1, is de volgende regeling van toepassing:
1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement.
Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw conform artikel 5.191, §5, tweede lid van het Besluit Vlaamse Codex Wonen van 2021. De premie wordt in haar geheel uitbetaald aan deze aanvrager.
```

### flemish-energy-decree-2010 p-88d80fe10190fb0e8ebef65d (context by lk-09e87024-0adc-432d-903d-2f18640b0fe0)

```text
...
```

### flemish-energy-decree-2010 p-f8e4c49a6ceae211c344beb7 (context by lk-13cce71a-6438-4fd3-9af7-12e141ab1517)

```text
§ 2. ...
```

### flemish-energy-decree-2010 p-405f8d94dd88e368ff31ed07 (cited by lk-13cce71a-6438-4fd3-9af7-12e141ab1517)

```text
Voor beschermde afnemers worden de premies, vermeld in artikel 6.4.1/1/2 en artikel 6.4.1/1/4 met 20% verhoogd. Voor beschermde afnemers worden de premies, vermeld in artikel 6.4.1/1/3 met 50% verhoogd.
In afwijking van het eerste lid is de verhoging voor beschermde afnemers niet meer van toepassing op aanvragen voor de uitbetaling van de premie, vermeld in artikel 6.4.1/1/4, die worden ingediend vanaf 1 januari 2025.
```

### flemish-energy-decree-2010 p-026fe68fc159023369393b31 (context by lk-13cce71a-6438-4fd3-9af7-12e141ab1517)

```text
...
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (context by lk-13cce71a-6438-4fd3-9af7-12e141ab1517)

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

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited by lk-13cce71a-6438-4fd3-9af7-12e141ab1517, lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-f3d9a55f22243775d9f06ad2 (context by lk-13cce71a-6438-4fd3-9af7-12e141ab1517)

```text
§2. Met behoud van de toepassing van paragraaf 1 behouden de kortingsbonnen, vermeld in artikel 6.4.1/4, die vóór 1 januari 2026 zijn aangevraagd of uitgegeven, hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze zijn uitgegeven.
```

### flemish-energy-decree-2010 p-c7dbdbb58b2a29136d983994 (cited by lk-13cce71a-6438-4fd3-9af7-12e141ab1517)

```text
Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025, en waarop conform artikel 112 van het besluit van de Vlaamse Regering van 16 juni 2023 tot wijziging van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030.
```

### flemish-energy-decree-2010 p-886b53ddda773f4987b49279 (context by lk-13cce71a-6438-4fd3-9af7-12e141ab1517)

```text
Het VEKA heeft als missie de motor te zijn van het Vlaams energie- en klimaatbeleid.
```

### flemish-energy-decree-2010 p-089d7b1326d2ff40f020560e (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 2. Het E-peil van nieuw op te richten kantoor- en schoolgebouwen bedraagt niet meer dan :
1° E100, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is voor 1 januari 2012;
2° E70, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2012;
3° E60, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2014;
4° E55, als de melding gedaan wordt of de de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2016.
In afwijking van het eerste lid bedraagt het E-peil van nieuw op te richten kantoorgebouwen van publieke organisaties, niet meer dan E50, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2016.
§ 2/1 Het E-peil van nieuw op te richten EPN-eenheden, die bestaan uit slechts één functioneel deel, bedraagt niet meer dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
Eeis, fct 2017 2018 2021 2022
Logeerfunctie 80 70 70 70
Kantoor 55 55 50 50
Onderwijs 55 55 55 55
Gezondheidszorg met verblijf 80 70 70 60
Gezondheidszorg zonder verblijf 80 65 65 65
Gezondheidszorg operatiezalen 60 50 50 50
Bijeenkomst hoge bezetting 80 65 65 65
Bijeenkomst lage bezetting 80 65 65 55
Bijeenkomst cafetaria/refter 70 60 60 55
Keuken 70 55 55 55
Handel 70 60 60 50
Sport: sporthal, sportzaal 65 50 50 50
```

### flemish-energy-decree-2010 p-7a28159d7f5ec9f353505bab (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Sport: fitness, dans 65 40 40 40
Sport: sauna, zwembad 65 50 50 45
Technische ruimten 55 45 45 35
Gemeenschappelijk 55 55 50 50
Andere 85 80 80 70
Onbekend 85 80 80 80
Voor EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 en die verschillende functionele delen bevatten, wordt de eis voor de EPN-eenheid bepaald als weging van de bruikbare vloeroppervlakte en de eis van elk functioneel deel ten opzichte van de volledige bruikbare vloeroppervlakte van de EPN-eenheid, conform de volgende formule :
Eeis =
∑
Agross, fct f . Eeis, fcf f
f
Agross
waarin :
Eeisde E-peil eis voor de EPN-eenheid, (-);
Agross, fct f de bruikbare vloeroppervlakte van het functionele deel f, in m²;
Eels,fct f de E-peil eis voor het functioneel deel f, zoals in bovenstaande tabel weergegeven, (-);
Agross de totale bruikbare vloeroppervlakte van de EPN-eenheid, in m².
Er moet gesommeerd worden over alle functionele delen f van de EPN-eenheid.
In afwijking van het eerste lid voldoen de nieuw op te richten EPN-eenheden van publieke organisaties, aan de eisen die opgenomen zijn in de volgende tabel, afhankelijk van de functie en de datum waarop de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt :
Eeis, fct 1/1/2017 1/1/2018 1/1/2019 1/1/2022
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2010 p-82fbaa70c051f493d2013bc0 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
3) nieuwe installaties met een maximaal AC-vermogen van de omvormer(s) groter dan 250 kW tot en met 750 kW;
is de maximaal toegelaten bandingfactor: 0,870;
b) voor installaties met betrekking tot windenergie op land, met een maximaal vermogen per turbine tot en met 4 MWe is de maximaal toegelaten bandingfactor: 0,857;
c) voor groenestroominstallaties, voor zover ze niet tot 1° en 2° of tot de vastgelegde representatieve projectcategorieën, vermeld in artikel 6.2/1.2, behoren en een minimaal vermogen hebben van meer dan 20 MWe is de maximaal toegelaten bandingfactor: 0,940.
```

### flemish-energy-decree-2010 p-16488804c1df152158ee3dab (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend. Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding.
Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing.
In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat.
In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden.
Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd.
Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw.
```

### flemish-energy-decree-2010 p-c3c4d3cf7f8877ba29ba2831 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt.
```

### flemish-energy-decree-2010 p-30a6cc170e356ad6ff6ddf20 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
In afwijking van de bepalingen van artikel 9.1.2 gelden voor nieuw op te richten EPN-eenheden de eisen voor nieuw op te richten industriële gebouwen als het EPN-eenheid aan elk van de volgende voorwaarden voldoet :
1° het heeft een beschermd volume kleiner dan 800 m3
2° het maakt deel uit van een industrieel gebouw;
3° de EPN-eenheid omvat ten hoogste 40 % van het totale beschermde volume van de EPN-eenheid en industrie samen.
```

### flemish-energy-decree-2010 p-b76fa99e78471b917dca2bc6 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 1. Het peil van primair energieverbruik van kantoor- en schoolgebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt voor 1 januari 2017, wordt berekend conform de bepalingen van bijlage VI.
De referentiewaarde om het E-peil, vermeld in het eerste lid, te bepalen, wordt berekend op basis van de volgende waarden van de constanten, vermeld in hoofdstuk 4 van bijlage VI :
1° b1 = 105;
2° b2 = 175;
3° b3 = 50;
4° b4 = 35;
5° b5 = 0,7.
Als een kantoorgebouw een beschermd volume heeft dat niet groter is dan 800 m3; en deel uitmaakt van een residentieel gebouw, hoeft in afwijking van het eerste lid voor het kantoorgedeelte op zich geen apart E-peil bepaald te worden. In dat geval wordt het kantoorgedeelte als onderdeel van het residentiële gebouw beschouwd en mag een gezamenlijk E-peil worden bepaald conform artikel 9.1.8.
Als een gebouw met een andere specifieke bestemming een beschermd volume heeft dat niet groter is dan 800 m3, en deel uitmaakt van een kantoor of een school, dan mag dat deel mee gerekend worden als onderdeel van het kantoorgebouw of de school en dan mag een gezamenlijk E-peil bepaald worden op de wijze, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-548d7329321eae42005479e3 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 2 Het peil van primair energieverbruik van een EPN-eenheid waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, wordt berekend conform de bepalingen van bijlage VI.
Als een EPN-eenheid een beschermd volume heeft dat niet groter is dan 800 m3 en deel uitmaakt van een residentieel gebouw, hoeft in afwijking van het eerste lid voor die EPN-eenheid op zich geen apart E-peil bepaald te worden. In dat geval wordt die EPN-eenheid als onderdeel van het residentiële gebouw beschouwd en mag een gezamenlijk E-peil worden bepaald conform artikel 9.1.8.
```

### flemish-energy-decree-2010 p-267cfe19026e420b3d68ba70 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
...
```

### flemish-energy-decree-2010 p-ad17608588f98200dec12b48 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§6. Bij de ingrijpende energetische renovatie wordt het peil van primair energieverbruik berekend overeenkomstig de bepalingen van artikel 9.1.8 en artikel 9.1.9.
```

### flemish-energy-decree-2010 p-2a1fd55609c7df725d968b04 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing.
```

### flemish-energy-decree-2010 p-0a1ee4ad800e1e551cfa4c48 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2.
De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0b9a46dacf78450af1bf749a (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Art. 35. In artikel 9.1.17, § 6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 13 januari 2017, wordt de zinsnede ", met uitzondering van het laatste lid van paragraaf 12.1.1 van bijlage V" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-50f1d13f5c564a434a8186e8 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-2c69bcfac4e2ce5aec1af5dc (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede ", tenzij het gebouw een zorgwoning bevat" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-219aadcb147b3ad7a79603f3 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-decree-2010 p-e771738d0b44dd7e21f5c1ff (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
In afwijking van artikel 3/1.2.1, § 1, van dit besluit wordt in bestaande gebouwen waar uiterlijk op 31 december 2016 al individuele meters voor het warmte-, koelings- of warmwaterverbruik zijn geplaatst die, bij de plaatsing, voldeden aan de op dat moment geldende vereisten van het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten, alleen overgegaan tot vervanging als de verbruiksmeters niet meer voldoen aan de vereiste nauwkeurigheidsklasse, vermeld in respectievelijk het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten. In dat geval is artikel 3/1.2.1, § 1, van overeenkomstige toepassing op de vervanging van de verbruiksmeters.
```

### flemish-energy-decree-2010 p-d6b6c7e2cea067d78e571d59 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :
1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII.
2° in de bestaande ruimten waar vensters worden vervangen, gelden geen ventilatie-eisen.
In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-a724682977772969e0e18a10 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Art. 38. Aan artikel 9.1.23 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 mei 2011, 29 november 2013 en 16 mei 2014 en 13 januari 2017, wordt een derde lid toegevoegd, dat luidt als volgt:
"In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.".
```

### flemish-energy-decree-2010 p-b6cd7c0ea2d36f673e89d5a2 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
...
```

### flemish-energy-decree-2010 p-ff24193cf788fabd82865975 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-08476a34aa176a35857a5ab4 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 2. Industriële gebouwen waarin industriële processen plaatsvinden die zelf warmte produceren en waarvoor om die reden in koeling of in een geforceerde ventilatie moet worden voorzien om een aanvaardbaar binnenklimaat te creëren, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-23c7b2d77e1ac0110ea41e08 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
De minister legt de technologieën vast waarvoor een EPB-haalbaarheidsstudie moet worden opgesteld. Die heeft betrekking op de technische, milieutechnische en economische haalbaarheid van alternatieve systemen, zoals gedecentraliseerde systemen voor energievoorziening op basis van hernieuwbare energiebronnen, warmtekrachtkoppeling, stads/blokverwarming of -koeling indien beschikbaar, en warmtepompen onder bepaalde voorwaarden.
De EPB-haalbaarheidsstudie bepaalt voor elk van de alternatieve systemen :
1° het aangewezen te installeren vermogen van het alternatieve systeem;
2° de investeringskosten zonder overheidssteun;
3° de investeringskosten met overheidssteun;
4° de meerinvesteringen ten opzichte van een klassiek systeem, rekening houdend met de overheidssteun;
5° de besparingen of meeruitgaven qua energieverbruik en exploitatie ten gevolge van het alternatieve systeem ten opzichte van een klassiek systeem;
6° de eenvoudige terugverdientijd;
7° of de bouwheer van plan is, rekening houdend met de resultaten van de EPB-haalbaarheidsstudie, de technologie toe te passen.
De eenvoudige terugverdientijd, vermeld in 6°, wordt berekend als de meerinvesteringen, vermeld in 4°, gedeeld door de besparingen vermeld in 5°, als die positief zijn.
De minister bepaalt de nadere regels voor de indiening van de EPB-haalbaarheidsstudie.
```

### flemish-energy-decree-2010 p-cf2765246bd3fb9c534af65d (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk.
```

### flemish-energy-decree-2010 p-80ccc87e7e40d5bfe47131c8 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Voor gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën waarop de berekeningswijzen, vermeld in de bijlagen bij dit hoofdstuk, niet kunnen worden toegepast, kan een afwijking aangevraagd worden om te worden beoordeeld door middel van een alternatieve berekeningswijze, voor zover aangetoond kan worden dat de prestatieniveaus van het gebouw minstens gelijkwaardig zijn aan de eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-577bf33b0b25028b2d020d23 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 3. Beschermde monumenten, die worden herbouwd naar origineel model met hergebruik van de bestaande materialen en die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-5a74dbea2a485eff94d32ab1 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw.
```

### flemish-energy-decree-2010 p-12aec8aba4894187a72b6cd8 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 2. Voor industriële gebouwen waarin industriële processen plaatsvinden die zelf warmte produceren en waarvoor om die reden in koeling of in een geforceerde ventilatie moet worden voorzien om een aanvaardbaar binnenklimaat te creëren, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw.
```

### flemish-energy-decree-2010 p-a608cd1935b58eeecdf85ab5 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 1. De vrijstellingen, vermeld in artikel 9.1.23, eerste lid en artikel 9.1.24, worden voor het aanvatten van de werken en de handelingen gemeld aan het VEKA.
```

### flemish-energy-decree-2010 p-4d2b8480199f8060be72c62f (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd.
De aanvraag van een afwijking, vermeld in artikel 9.1.29/1, tweede lid, wordt ingediend namens de aangifteplichtige en kan alleen worden aangevraagd zolang een van de volgende voorwaarden niet is vervuld:
1° de EPB-eenheid is in gebruik genomen, waarbij bij nieuwbouw dit moment steeds ten laatste de eerste domiciliering van een natuurlijke persoon is;
2° de termijn van zes jaar, vermeld in artikel 11.1.8, § 1, tweede lid van het Energiedecreet van 8 mei 2009, is verstreken zonder dat een EPB-aangifte is ingediend.
Het aanvraagdossier moet minstens de plannen, de ligging, de gegevens van de bouwheer en een bewijsstuk van de aanvraagdatum van de vergunning bevatten.
Het aanvraagdossier bevat een onderbouwing van de technische, functionele of economische onhaalbaarheid van de EPB-eisen waarvoor een vrijstelling of afwijking aangevraagd wordt. De minister kan nadere regels bepalen voor de situaties die worden beschouwd als technisch, functioneel of economisch niet haalbaar.
```

### flemish-energy-decree-2010 p-5c337a17ec2744acc2a870ba (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 3. De administrateur-generaal van het VEKA kan de individuele vrijstellingen, vermeld in artikel 9.1.26 en 9.1.27, en de individuele afwijkingen, vermeld in artikel 9.1.23, tweede lid, en artikel 9.1.28, toestaan.
```

### flemish-energy-decree-2010 p-21aeef9c97b6f61d83299a37 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
Kantoor 50 50 50 50
Bijeenkomst hoge bezetting 80 65 65 65
Bijeenkomst cafetaria/refter 70 60 60 55
Keuken 70 55 55 55
Technische ruimten 50 45 45 35
Gemeenschappelijk 50 50 50 50
Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
```

### flemish-energy-decree-2010 p-56cfa8ec98c47f0dfb4fad45 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 3. In afwijking van de bepalingen van paragraaf 1 gelden voor een kantoorgebouw geen eisen op het vlak van het E-peil als het aan elk van de volgende voorwaarden voldoet :
1° het heeft een beschermd volume dat kleiner is dan 800 m3
2° het maakt deel uit van een gebouw met een andere specifieke bestemming of van een industrieel gebouw;
3° alle kantoordelen samen omvatten ten hoogste 40 % van het totale beschermde volume van de delen kantoor en industrie samen of van de delen kantoor en andere specifieke bestemming samen.
§ 3/1. In afwijking van paragraaf 2/1 gelden voor een nieuw op te richten EPN-eenheid waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, geen eisen op het vlak van het E-peil als ze aan elk van de volgende voorwaarden voldoet :
1° ze heeft een beschermd volume dat kleiner is dan 800 m3;
2° ze maakt deel uit van een industrieel gebouw of een niet voor bewoning bestemd landbouwgebouw;
3° alle EPN-eenheden samen omvatten ten hoogste 40 % van het totale beschermde volume.
```

### flemish-energy-decree-2010 p-b86ba39bec7667f1b17f483d (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 4. Als niet voldaan wordt aan de verplichting, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuw op te richten kantoor-, school- en woongebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPW-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPN-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, het E-peil, vermeld in paragraaf 2/1, verstrengd met 10 percent.
Voor nieuwe EPW-eenheden of nieuwe EPN-eenheden waarvoor de melding gedaan wordt vanaf 1 januari 2023, of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, geldt het volgende:
1° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als de voorwaarden, vermeld in artikel 9.1.12/2 en 9.1.12/3, niet zijn vervuld;
2° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als niet wordt voldaan aan de verplichting, vermeld in artikel 9.1.12/4, tweede lid;
3° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 30% als de voorwaarden vermeld in artikel 9.1.12/2 en 9.1.12/3 niet zijn vervuld en de verplichting, vermeld in artikel 9.1.12/4, tweede lid, niet is nageleefd.
Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
In afwijking van het eerste lid geldt die verstrenging voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-73851119b8901827a81f2cb6 (cited by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw.
In afwijking van het eerste lid wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3 en dat in totaal slechts 1 wooneenheid bevat, het E-peil enkel berekend voor de volledige wooneenheid.
```

### flemish-energy-decree-2010 p-237b3b389fd04c82cfec5ed2 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
De databank voor energiegebruik en energieproductie kan de volgende gegevens of categorieën van gegevens bevatten:
1° ligging van gebouwen;
2° de jaarlijkse aardgas- en elektriciteitsafname in gebouwen, afgenomen van het distributienet;
3° de jaarlijkse elektriciteits- en warmteproductie ten gevolge van verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
4° de jaarlijkse elektriciteitsinjectie in het distributienet door verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
5° de jaarlijkse energieconsumptie in gebouwen;
6° de jaarlijkse emissies ten gevolge van het energiegebruik in gebouwen;
7° de energieprestatiegegevens van een gebouw;
8° het bouwjaar van een gebouw;
9° de beschermde volumes en de bruikbare vloeroppervlakte van een gebouw;
10° de aanwezige verwarmingsinstallatie(s) en energieopwekkingsinstallatie(s) in een gebouw;
11° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties, waaronder type installatie en energiedrager;
12° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties uit toegekende premies;
13° de attesten en meldingen van de plaatsing, de keuring en het onderhoud van verwarmingsinstallaties of energieopwekkingsinstallaties;
14° het vestigingsnummer van ondernemingen;
15° het ondernemingsnummer van ondernemingen;
16° de naam van ondernemingen;
17° de sectorgegevens en NACE-code van ondernemingen.
```

### flemish-energy-decree-2010 p-3342228a84fffcffffd85784 (cited by lk-2304299d-d8d3-4d72-84bc-181d532a0d58, lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7, lk-91d2e16d-fe3d-4eea-891a-aad66cc9c8a7)

```text
§ 4. Om in aanmerking te komen voor de premie, meldt de aanvrager zich uiterlijk binnen drie maanden na de eerste inschrijving van het voertuig bij de Dienst voor Inschrijving van Voertuigen (DIV) en niet later dan 1 maart 2021 aan via een webapplicatie die het VEKA ter beschikking stelt. De aanmelding bevat minstens de volgende gegevens:
1° de unieke identificatie en de contactgegevens van de premieaanvrager;
2° een kopie van de factuur en het betalingsbewijs of de betalingsbewijzen, waaruit blijkt dat aan de voorwaarden, vermeld in paragraaf 1, tweede en derde lid, is voldaan, en waaruit het merk, het type en de cataloguswaarde blijken;
3° een kopie van het inschrijvingsbewijs van het voertuig, waaruit blijkt dat het voertuig en de aanvrager voldoen aan de voorwaarden, vermeld in paragraaf 1;
4° het rekeningnummer waarop de premie wordt uitbetaald.
Een natuurlijke persoon kan per voertuigcategorie maar één keer de premie ontvangen.
De minister kan de uiterste indieningsdatum van 1 maart 2021, vermeld in het eerste lid, echter driemaal met een maand verlengen.
```

### flemish-energy-decree-2010 p-1a917db3e2b4207e53e6fafd (cited by lk-2304299d-d8d3-4d72-84bc-181d532a0d58, lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7, lk-91d2e16d-fe3d-4eea-891a-aad66cc9c8a7)

```text
§ 5. De premie moet worden teruggestort als de eigenaar van het voertuig binnen drie jaar na de eerste inschrijving het voertuig vervreemdt of als de leasing van het voertuig binnen drie jaar na de start van de leasing wordt beëindigd. Voor aanbieders van voertuigdelen bedraagt deze termijn twee jaar.
De eigenaar, de lessee en de betrokken leasemaatschappij van het voertuig melden aan het VEKA als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-1cfe83fcb3d24f4aba5100b2 (context by lk-2304299d-d8d3-4d72-84bc-181d532a0d58, lk-91d2e16d-fe3d-4eea-891a-aad66cc9c8a7)

```text
De steun aan ondernemingen, die toegekend wordt met toepassing van artikel 7.8.1, wordt verleend binnen de grenzen en de voorwaarden, vermeld in de Algemene Groepsvrijstellingsverordening. Indien de individuele aanmeldingsdrempels, vermeld in artikel 4 van voormelde verordening, overschreden worden, zal de voorgenomen steun voorafgaandelijk worden aangemeld bij de Europese Commissie.
Het VEKA kan met toepassing van dit besluit investeringssteun toekennen aan ondernemingen om hen in staat te stellen verder te gaan dan Unienormen inzake milieubescherming of om, bij ontstentenis van Unienormen, het niveau van milieubescherming te verhogen zoals vermeld in artikel 36 van de groepsvrijstellingsverordening. De steunintensiteit per begunstigde bedraagt maximaal de steunpercentages, vermeld in artikel 36, lid 6 en 7, van de voormelde verordening. De totale steun per begunstigde per jaar bedraagt maximaal 200.000 euro.
De onderneming, die de steunaanvraag indient, mag op de datum van de toekenning van de steunaanvraag geen achterstallige schulden hebben bij de Rijksdienst voor Sociale Zekerheid, geen onderneming in moeilijkheden zijn als vermeld in art 2, 18, van de Algemene Groepsvrijstellingsverordening en geen procedure op basis van Europees of nationaal recht hebben lopen waarbij een toegekende steun wordt teruggevorderd als vermeld in art 1, lid 4, van de voormelde verordening.
Er kan geen steun worden toegekend met toepassing van dit besluit voor werkzaamheden die verband houden met de uitvoer naar derde landen of voor werkzaamheden die afhangen van het gebruik van binnenlandse goederen, vermeld in art 1, lid 2, van de voormelde verordening.
Er kan geen steun worden toegekend met toepassing van dit besluit voor activiteiten van ondernemingen in de sectoren, vermeld in art 1, lid 3, van de voormelde verordening.
De steun kan niet worden toegekend als ze zou leiden tot een schending van het Unierecht als vermeld in art 1, lid 5, van de voormelde verordening.
```

### flemish-energy-decree-2010 p-5e4b11f079c961864f058007 (context by lk-2304299d-d8d3-4d72-84bc-181d532a0d58, lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7)

```text
De subsidie wordt als volgt uitbetaald :
1° een eerste schijf van 40 % van de subsidie wordt uitbetaald na ondertekening van de subsidieovereenkomst en na indiening van een schuldvordering bij het VEKA;
2° een tweede schijf van 25 % wordt uitbetaald na :
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat een derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenis;
3° een derde schijf van 25 % wordt uitbetaald na :
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat twee derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenis;
4° het saldo wordt uitbetaald nadat de looptijd, vermeld in artikel 7.2.19, § 3, 4° is verstreken en na :
a) indiening van een schuldvordering bij het VEKA;
b) indiening van een verklaring op erewoord van eer van de promotor dat de ingediende kosten niet gesubsidieerd werden of zullen worden door andere subsidieverstrekkers;
c) goedkeuring door het VEKA van het eindverslag, met inbegrip van het financiële verslag.
```

### flemish-energy-decree-2010 p-da4ce7163bef03e76fe7f2ab (cited by lk-2304299d-d8d3-4d72-84bc-181d532a0d58, lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7)

```text
§ 1. Het Vlaamse Gewest voert een premie voor zero-emissievoertuigen in. Het VEKA verleent die premie binnen de perken van de daarvoor op de algemene uitgavenbegroting van de Vlaamse Gemeenschap beschikbare middelen en tot het budget is opgebruikt aan:
1° natuurlijke personen, verenigingen zonder winstoogmerk, houders van vergunningen voor taxidiensten en aanbieders van voertuigdelen om een nieuw zero-emissievoertuig aan te schaffen, op voorwaarde dat het voertuig is ingeschreven op een adres in het Vlaamse Gewest;
2° natuurlijke personen, verenigingen zonder winstoogmerk, houders van vergunningen voor taxidiensten en aanbieders van voertuigdelen om een nieuw zero-emissievoertuig te leasen, op voorwaarde dat de natuurlijke persoon-lessee gedomicilieerd is in het Vlaamse Gewest of dat de vereniging zonder winstoogmerk of de aanbieder van voertuigdelen een zetel heeft in het Vlaamse Gewest.
Alleen zero-emissie voertuigen die behoren tot de categorieën M1 en N1, vermeld in het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen en zero-emissievoertuigen van het type motorfiets en bromfiets klasse B (met uitzondering van de speed pedelecs), zoals vermeld in het Koninklijk besluit van 1/12/1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, komen in aanmerking voor deze premie. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan deze voertuigen moeten voldoen.
```

### flemish-energy-decree-2010 p-4262eecbafdc42486b36f221 (cited by lk-2304299d-d8d3-4d72-84bc-181d532a0d58, lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7)

```text
§ 2. De hoogte van de premie bedraagt :
batterij-elektrische wagen of brandstofcelwagen* (M1 of N1) cataloguswaarde C premiejaar 2016 premiejaar 2017 premiejaar 2018 premiejaar 2019
C < 31.000 euro 5000 euro 4000 euro 4000 euro 4000 euro
31.000 euro =< C < 41.000 euro 4500 euro 3500 euro 3500 euro 3500 euro
41.000 euro =< C < 61.000 euro 3000 euro 2500 euro 2500 euro 2500 euro
C => 61.000 euro 2500 euro 2000 euro 2000 euro 2000 euro
brandstofcelwagen n.v.t n.v.t 4000 euro 4000 euro
motorfiets geen Geen 1500 euro 1500 euro
bromfiets klasse B geen Geen 750 euro 750 euro
De bedragen in bovenstaande tabel kunnen niet leiden tot een premie die hoger is dan 25% van de effectieve aankoopwaarde.
Als op 1 maart premieaanvragen zijn aangemeld voor meer dan 25 percent van het in de begroting beschikbaar gestelde budget, of als op 1 mei premieaanvragen zijn aangemeld voor meer dan 50 percent van het in de begroting beschikbaar gestelde budget, of als op 1 augustus premieaanvragen zijn aangemeld voor meer dan 75 percent van het in de begroting beschikbaar gestelde budget, kan de minister op basis van een cijfermatig onderbouwde evaluatie besluiten het premiebedrag voor toekomstige premieaanvragen gedurende het lopende jaar verlagen.
Voor toepassing van elk premiejaar bepaalt de datum van de aanmelding, vermeld in § 4, eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar van toepassing zijn.
In afwijking van het eerste en derde lid komen voor premiejaar 2019 enkel zero-emissievoertuigen in aanmerking voor zover het voertuig uiterlijk op 31 december 2019 werd besteld.
```

### flemish-energy-decree-2010 p-518de460682002824554ad79 (context by lk-2304299d-d8d3-4d72-84bc-181d532a0d58, lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7, lk-91d2e16d-fe3d-4eea-891a-aad66cc9c8a7)

```text
§ 3. De cataloguswaarde wordt voor de toepassing van de premieregeling voor een bepaald model van zero-emissievoertuig door het VEKA per kalenderjaar eenmaal vastgesteld en blijft tot de vaststelling ervan bij het volgende kalenderjaar van kracht.
Het VEKA stelt in het kader van de premieregeling op zijn website een lijst van die cataloguswaarden van categorie M1 en N1 ter beschikking, en past de samenstelling van de voertuigen op die lijst op basis van de best beschikbare gegevens op regelmatige wijze aan.
Indien voor een bepaald model van zero-emissievoertuig nog geen cataloguswaarde bekend is, dan geldt zolang in afwijking van paragraaf 2 voor de bepaling van de premiehoogte de aankoopprijs in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief btw, voor een periode van 36 maanden gerekend.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-edceb24f1bbd94dae9296874 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
De investeringssteun is afhankelijk van de berekende terugverdientermijn in de energiestudie of energieaudit die door de beheerder van het plaatselijk vervoernet van elektriciteit is goedgekeurd. Bij nieuwe installaties of uitbreidingen worden enkel de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht, met een totaal jaarlijks maximum van 200.000 euro per eindafnemer en per site. De afnemer die eigenaar, vruchtgebruiker, huurder of verhuurder is van andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit, moet de energiestudie of energieaudit, alvorens de investering uit te voeren, ter goedkeuring voorleggen aan de beheerder van het plaatselijk vervoernet van elektriciteit. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie of de terugverdientermijn verkeerd is berekend in de energiestudie of energieaudit, wordt de steun toegekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing en de gecorrigeerde terugverdientermijn. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk aan twee jaar, wordt de premie niet toegekend. De minister kan de hoogte van de investeringssteun nader bepalen afhankelijk van de goedgekeurde terugverdientermijn.
De investeringssteun kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw.
De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag.
De premies, vermeld in paragraaf 2 en 4, worden pas uitbetaald als de facturen voor de uitgevoerde investeringen die zijn aangegeven in de energiestudie of energieaudit, worden voorgelegd. Die facturen moeten gedateerd zijn na de datum van de uitvoering van de energieaudit of de energiestudie en mogen daarenboven maximaal één jaar oud zijn op de datum van de indiening van de factuur.
§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4acd3ff82dcc79a686f5f91f (cited by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
Art. 23. Artikel 6.4.1/6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/6. § 1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
§ 2. De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009.
§ 3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
§ 4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, of aan investeerders in gebouwen in eilandwerking, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
§ 5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§ 6. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6478303d359629789875e008 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
Art. 24. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt een artikel 6.4.1/6/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/6/1. In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
In afwijking van het eerste lid komen de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, wel in aanmerking voor de premie, vermeld in artikel 6.4.1/1, eerste lid, 6°, als niet voldaan is aan de ventilatievoorzieningen in woongebouwen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor zover de plaatsing van de nieuwe oppervlaktebeglazing niet vergunningsplichtig is of niet onderworpen aan de meldingsplicht, conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.".
```

### flemish-energy-decree-2010 p-e27e703488a684083de6f732 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
§1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-3f251584f34cf0615c8f2f3f (cited by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-e7e35217be8bdd125da67a49 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-e7148795b0f4d77300ec59b0 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
§1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-062ea6898ae290ef6a331717 (cited by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-ca73309b2420e30882c78401 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-6c7b806b5c9da7a25684c2b7 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
Aan de investeerder die een niet-commerciële instelling of coöperatieve vennootschap is en die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie voor nieuwe isolatie die een aannemer aan de buitenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2
4° een premie voor nieuwe isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De som van de premie, vermeld in het eerste lid, 1°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De som van de premie, vermeld in het eerste lid, 3°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
Opdat de verwijdering van asbest, vermeld in het derde en vierde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
1° ...;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
```

### flemish-energy-decree-2010 p-d7f10e3f5ed7f7517edec9e2 (cited by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, derde en vierde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het derde en vierde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het derde en vierde lid koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
```

### flemish-energy-decree-2010 p-6dcf9f3166849e51f554d76b (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
Aan de investeerder die daarvoor een aanvraag indient, worden de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 200 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;
2° een premie voor een door een aannemer nieuw geplaatste warmtepomp, volgens de volgende criteria:
datum eindfactuur datum premieaanvraag type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
/ / geothermische warmtepomp 1) tot en met 10 kW: 4000 euro
2) hoger dan 10 kW tot en met 25 kW: 4000 euro + 800 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 16.000 euro + 600 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 28.000 euro + 400 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 34.000 euro + 200 euro * (vermogen-60)
6) hoger dan 100 kW: 42.000 euro + 150 euro * (vermogen-100) met een maximum van 57.000 euro
tot en met 31 december 2021 / lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
vanaf 1 januari 2022 Tot en met 30 juni 2025 lucht-waterwarmtepomp 1) tot en met 10 kW: 3000 euro
2) hoger dan 10 kW tot en met 25 kW: 3000 euro + 600 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 12.000 euro + 460 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 21.200 euro + 320 euro * (vermogen-45)
```

### flemish-energy-decree-2010 p-99fe2fa32788d88b11a7d188 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
Vanaf 1 januari 2022 Tot en met 30 juni 2025 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 2000 euro
2) hoger dan 10 kW tot en met 25 kW: 2000 euro + 400 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 8000 euro + 307,5 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 14.150 euro + 212,5 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 17.337,5 euro + 145 euro * (vermogen-60)
6) hoger dan 100 kW: 23.137,5 euro + 80 euro * (vermogen-100) met een maximum van 31.250 euro
/ Vanaf 1 juli 2025 tot en met 28 februari 2026 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
3° een premie voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium vermogen premie
premieaanvragen die vanaf 1 juli 2022 zijn ingediend tot en met 2 kW 900 euro per geplaatste warmtepompboiler
hoger dan 2 kW 900 euro + 180 euro * (vermogen-2) met een maximum van 11.340 euro per geplaatste warmtepompboiler
Als de warmtepomp, vermeld in het eerste lid, 2°, wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw of collectief woongebouw, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken wordt:
1° de premie en, in voorkomend geval, het maximum, vermeld in het eerste lid, 2°, verdubbeld voor premieaanvragen ingediend tot en met 30 juni 2025;
2° de premie voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026 met 50% verhoogd.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw. De verdubbeling, vermeld in het tweede lid wordt eveneens beperkt tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
```

### flemish-energy-decree-2010 p-3519dac65fe6aacaac2e171b (cited by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp , een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid worden de premies, vermeld in het eerste lid, 1°, 2° en 3°, niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het zesde lid.
```

### flemish-energy-decree-2010 p-0307b6c0903f1b4851a35497 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
§1. Kortingsbonnen als vermeld in artikel 6.4.1/4 die voorafgaand aan de inwerkingtreding van het besluit van de Vlaamse Regering van 4 maart 2025 tot wijziging van het Energiebesluit van 19 november 2010, wat betreft de premie voor de aankoop of verhuur van energiezuinige huishoudtoestellen, vermeld in artikel 6.4.1/4 van het voormelde besluit en wat betreft de verbouwlening, vermeld in artikel 7.9.2/0/7 e.v. van het voormelde besluit werden uitgegeven behouden hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze werden uitgeven.
```

### flemish-energy-decree-2010 p-0e9325c44f942e1f53ae711a (context by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§ 4. De volledige looptijd van de energielening+ bedraagt maximaal twintig jaar.
De looptijd, vermeld in het eerste lid, bevat niet de opnameperiode van de energielening+ die niet langer kan duren dan 24 maanden. Deze opnameperiode kan op gemotiveerd verzoek van het energiehuis en mits voorafgaand schriftelijk akkoord van het energiehuis door de administrateur-generaal van het VEKA met maximaal zes maanden worden verlengd.
```

### flemish-energy-decree-2010 p-630eb0bbb29c84b8435843d6 (cited by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
Aan de investeerder in woningen, wooneenheden of woongebouwen die voor 1 januari 2006 zijn aangesloten op het elektriciteitsdistributienet of waarvoor de aanvraag van een stedenbouwkundige vergunning dateert van voor 1 januari 2006 en die daarvoor een premieaanvraag indient, wordt een premie verleend voor nieuw geplaatste dak- of zoldervloerisolatie in geval van uitvoering door doe-het-zelf zonder medewerking van een aannemer.
Op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt, bedraagt de premie:
1° 6 euro per m2;
2° voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van uitsluitend nachttarief 8 euro per m2.
Voor beschermde afnemers wordt de premie, vermeld in het tweede lid, verhoogd met 50%.
Om voor de premie in aanmerking te komen voldoen de werken aan de volgende voorwaarden:
1° de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
2° de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
3° de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
4° alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
5° de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
6° zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
7° als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
8° het aanvraagformulier en andere bewijsstukken, bevatten samen minstens:
a) de factuur of facturen van het aangekochte isolatiemateriaal;
b) de datum waarop het isolatiemateriaal werd aangekocht;
c) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
d) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
e) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
f) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-decree-2010 p-441e67c1b78a7839e40abc01 (cited by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
g) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
h) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
i) de nieuw geïsoleerde oppervlakte;
j) de totale Rd-waarde van de nieuw geplaatste isolatie;
k) foto's die plaatsing staven van de aangebrachte dak- of zoldervloerisolatie.
Voor toepassing van dit artikel wordt onder direct verwarmde ruimte verstaan: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel.
Voor toepassing van dit artikel wordt onder indirect verwarmde ruimte verstaan: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden.
```

### flemish-energy-decree-2010 p-d471f3d769c3e996e09e68ab (context by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
In afwijking van artikel 5.3.10, § 1, dient de elektriciteitsdistributienetbeheerder in de periode van 1 november 2022 tot en met 30 april 2023 geen verzoek tot uitschakeling van de minimale levering in bij de lokale adviescommissie.
```

### flemish-energy-decree-2010 p-c1bd7ff91e1e6804818b7f0f (context by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-2a1acc49ff737f3dd350cc60 (cited by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e330c2f301946885529868c7 (cited by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-8b96a4e8fc53106f21a3956f (context by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§7. Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling.
```

### flemish-energy-decree-2010 p-987220d7ecf3ca623ced9da7 (context by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§3. Het VEKA is de verwerkingsverantwoordelijke die belast is met de behandeling en de verwerking van de controle van de toekenningsvoorwaarden van een tegemoetkoming als vermeld in artikel 7.9.2/1, §1, 5°.
De energiehuizen staan in voor de toekenning van de voormelde tegemoetkomingen.
Het VEKA wordt, conform artikel 11.1.6, belast met de controle op de taken die uitgevoerd zijn door de energiehuizen.
De verdeling van de taken tussen het VEKA en de energiehuizen wordt verder gedetailleerd vastgelegd in een samenwerkingsovereenkomst.
```

### flemish-energy-decree-2010 p-1cc426031160277f1e31b4eb (cited by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§ 1. Elke elektriciteitsdistributienetbeheerder verleent de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, §3, van dit besluit. De beheerder van het plaatselijk vervoernet van elektriciteit verleent investeringssteun als vermeld in artikel artikel 6.4.1/5/2, §4, van dit besluit. De steun in deze onderafdeling wordt door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit verleend onder de voorwaarden, vermeld in de verordening (EU) 2023/2831.
```

### flemish-energy-decree-2010 p-628cc862baeace4113642172 (context by lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381)

```text
§ 2. De begrippen en definities, vermeld in de volgende artikelen van de Vlaamse Codex Wonen van 2021 en het Besluit Vlaamse Codex Wonen van 2021, zijn van toepassing op artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1 van dit besluit:
1° de definitie van renovatie, vermeld in artikel 1.3, § 1, eerste lid, 41°, van de Vlaamse Codex Wonen van 2021;
2° de definitie van een woning, vermeld in artikel 1.3, § 1, eerste lid, 66°, van de Vlaamse Codex Wonen van 2021;
3° de definitie van een nieuwe premiewoning, vermeld in artikel 1.2, 86°, van het Besluit Vlaamse Codex Wonen van 2021;
4° de definitie van een premiewoning, vermeld in artikel 1.2, 105°, van het Besluit Vlaamse Codex Wonen van 2021;
5° de definitie van aanvraagdatum, vermeld in artikel 5.186, 1°, van het Besluit Vlaamse Codex Wonen van 2021.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-b9cd39c7cb6bbdc5f7bddb17 (cited by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
premieaanvragen tot en met 31 december 2025 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 360 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het eerste lid worden aan bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, derde lid, van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 7°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning en die in het Vlaamse Gewest liggen:
1° een premie van 660 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water. De premie wordt beperkt tot 3300 euro per premiewoning of nieuwe premiewoning en begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw;
2° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste geothermische warmtepomp, volgens de volgende criteria:
criterium premie
/ 6400 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 9600 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
3° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 3600 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 5400 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
4° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp, volgens de volgende criteria:
criterium premie
/ 480 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 720 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning of nieuwe premiewoning voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium premie
premieaanvragen tot en met 31 december 2025 360 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning of nieuwe premiewoning van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 540 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
```

### flemish-single-desk-premiums-decree-2022-02-04 p-c0daac3fe1c0bba65b42e340 (cited by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,een lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing van de warmtepompboiler voorafgaat aan die van de warmtepomp.
In afwijking van het eerste lid, 3°, zijn volgende premiebedragen en premievoorwaarden van toepassing voor investeringen met eindfactuur tot en met 31 december 2021:
1° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 1500 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 1800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het derde lid, 1°, zijn volgende premiebedragen en premievoorwaarden van toepassing voor investeringen met eindfactuur tot en met 31 december 2021 voor bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, derde lid, van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 7°, van het Besluit Vlaamse Codex Wonen van 2021:
1° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 1800 euro begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 3600 euro begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste en vierde lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste en tweede lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-d138e31253dc5e1ef661247a (context by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 11.[1 In artikel 6.4.1/1/1 van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt een punt 3/1° ingevoegd dat luidt als volgt:
"3/1° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste hybride lucht-waterwarmtepomp, volgens de volgende criteria:
datum eindfactuur criterium premie
Tot en met 31 december 2021 / 800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Tot en met 31 december 2021 plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectieve woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 960 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Tot en met 31 december 2021 vervanging elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen tot en met 31 december 2025 1600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 / 2000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectieve woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 2400 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 vervanging elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen tot en met 31 december 2025 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 / 1500 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 1800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 vervanging elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen tot en met 31 december 2025 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
";
2° in het tweede lid wordt een punt 3/1° ingevoegd dat luidt als volgt:
"3/1° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste hybride lucht-waterwarmtepomp, volgens de volgende criteria:
datum eindfactuur criterium premie
Tot en met 31 december 2021 / 960 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
Tot en met 31 december 2021 vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning, voor premieaanvragen tot en met 31 december 2025 1920 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 / 3200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
```

### flemish-energy-decree-2010 p-0d7a0b9896860f2767e4af8a (context by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
§2. In afwijking van paragraaf 1, eerste en tweede lid, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend voor eigenaars-bewoners van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021 en als voldaan is aan de voorwaarden, vermeld in artikel 5.188 van het voormelde besluit:
1° de premie, vermeld in paragraaf 1, eerste lid, 1°, verdubbeld;
2° de premie, vermeld in paragraaf 1, eerste lid, 2° tot en met 5°, met 50% verhoogd,
3° de premie, vermeld in paragraaf 1, eerste lid, 6°, verhoogd tot 64 euro/m2.
De premies, vermeld in het eerste lid, worden begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw.
De overige voorwaarden, vermeld in paragraaf 1, blijven van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-813471889569088b03547deb (cited by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 550 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 2750 euro per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw en begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste geothermische warmtepomp, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend 4800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die in een gebied liggen waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 8000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend
4000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 4000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
3° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 3600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die in een gebied liggen waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 6000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 2250 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 3375 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 1500 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
3/1° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste hybride lucht-waterwarmtepomp, volgens de volgende criteria:
```

### flemish-energy-decree-2010 p-c12a49528e75f9a0859180ea (cited by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 2000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectieve woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 2400 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging van elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 1500 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 2250 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 800 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
4° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die voor 1 juli 2025 zijn ingediend 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 30 juni 2025 360 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 30 juni 2025 600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend
300 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 450 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 300 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede rij) die vóór 1 juli 2025 zijn ingediend
900 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
```

### flemish-energy-decree-2010 p-7424f9d654e83daf81ae52dd (cited by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken en premieaanvragen die vóór 1 juli 2025 zijn ingediend 1080 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
premieaanvragen die vanaf 1 juli 2025 zijn ingediend
900 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 450 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het eerste lid worden aan eigenaars die bewoners zijn als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het voormelde besluit, en als voldaan is aan de voorwaarden, vermeld in artikel 5.188 van het voormelde besluit, de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, of andere gebouwen die volledig of gedeeltelijk worden herbestemd tot nieuwe premiewoning en die in het Vlaamse Gewest liggen:
1° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een nieuwe geothermische warmtepomp, die een aannemer heeft geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie
Premieaanvragen (ander dan de tweede rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 4000 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6000 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 4000 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
2° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp. De premie wordt op de volgende wijze vastgesteld:
criterium premie
Premieaanvragen (ander dan de tweede rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 2250 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming of plaatsing in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 3375 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 1500 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
3° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste hybride lucht-waterwarmtepomp. De premie wordt op de volgende wijze vastgesteld:
criterium premie
premieaanvragen (ander dan de tweede rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 1500 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 2250 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 800 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
```

### flemish-energy-decree-2010 p-514fd96d6f0c7478d6b9fc0d (context by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
4° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp. De premie wordt op de volgende wijze vastgesteld:
criterium premie
premieaanvragen (ander dan de tweede rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 300 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 450 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 300 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen. De premie wordt op de volgende wijze vastgesteld:
criterium premie
premieaanvragen die vanaf 1 juli 2025 zijn ingediend 900 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 450 euro, begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het eerste lid worden aan bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 7°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning en die in het Vlaamse Gewest liggen:
1° een premie van 660 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water. De premie wordt beperkt tot 3300 euro per premiewoning of nieuwe premiewoning en begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw;
2° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste geothermische warmtepomp, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede rij) die voor 1 juli 2025 zijn ingediend 6400 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 30 juni 2025 9600 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
premieaanvragen (ander dan de vierde rij) die vanaf 1 juli 2025 zijn ingediend 6000 euro, begrensd tot 35% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 zijn ingediend 9000 euro, begrensd tot 35% van de in aanmerking komende investeringskosten, exclusief btw
3° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
datum eindfactuur criterium premie
vanaf 1 januari 2022 premieaanvragen (ander dan de tweede rij) die vóór 1 juli 2025 zijn ingediend 4800 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
```

### brussels-air-climate-energy-code-2013 p-3f280159fd7fe29e7918fafd (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 3.2.15.Bij overschrijding van één of meer alarmdrempels, wordt het persbericht gepubliceerd in twee Nederlandstalige kranten en in twee Franstalige kranten die in het Gewest worden verspreid en officieel op radio en televisie aangekondigd op een uur met grote luister- en kijkdichtheid. Dat bericht wordt ook gepubliceerd op de internetsite van [1 Leefmilieu Brussel]1.
Bovendien kan [1 Leefmilieu Brussel]1 de Regering bijkomende informatiemaatregelen voorstellen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
HOOFDSTUK 8. - Lage-emissiezones
```

### brussels-air-climate-energy-code-2013 p-6cd7c4fe494b046fb665204e (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 3.2.16.[1 § 1. De Regering bepaalt één of meerdere lage-emissiezones op het grondgebied van het Brussels Hoofdstedelijk Gewest die permanent van toepassing is (zijn) om de luchtkwaliteit te verbeteren.
§ 2. De beperking van het toegangsrecht van voertuigen tot de lage-emissiezone(s) wordt verbonden aan de emissies van luchtverontreinigende stoffen van het gemotoriseerde voertuig, zoals [2 , onder voorbehoud van de toepassing van paragraaf 6,]2 bepaald door de Regering.
De Regering kan voorts afwijkingen definiëren op de beperking van het toegangsrecht tot de lage-emissiezone(s) in functie van de aard, het type, het gebruik van het betreffende motorvoertuig, socio-economische criteria, evenals in geval van uitzonderlijke situaties welke beperkt zijn in de tijd.
De Regering bepaalt de procedure voor de toekenning van de afwijkingen en stelt de statutaire of contractuele ambtenaren aan die deze zullen toekennen.
Onverminderd de registratie zoals bedoeld in § 3, dienen bepaalde door de Regering te bepalen types van voertuigen geregistreerd te worden om toegang te krijgen tot de LEZ.
De Regering bepaalt de voorwaarden van de registratie.
§ 3. Elk voertuig dat niet is geregistreerd in het repertorium van de voertuigen zoals vermeld in de artikelen 6 tot en met 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, moet voorafgaandelijk geregistreerd worden om toegang te verkrijgen tot de lage-emissiezone(s).
De Regering bepaalt de voorwaarden van de registratie.
§ 4. Het plaatsen van verkeerstekens die de lage-emissiezone(s) aangeven, met name de verkeerstekens F117 en F118, bedoeld in artikel 71.2 van de Wegcode, gebeurt overeenkomstig de bepalingen van de ordonnantie van 3 april 2014 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
§ 5. De Regering kan een systeem van tijdelijke toegang tot de lage-emissiezone(s) tegen betaling invoeren.
De Regering :
1° legt de modaliteiten van dit systeem vast en legt de procedure voor aanvraag, toekenning en betaling van deze tijdelijke toegang tegen betaling vast ;
2° bepaalt desgevallend het bedrag van de retributie die voor deze toegang verschuldigd is.]1
[2 § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na 1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026:
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7.]2
----------
(1)<ORD 2017-12-07/03, art. 3, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-10-17/01, art. 2, 019; Inwerkingtreding : 01-01-2025>
(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>
```

### brussels-air-climate-energy-code-2013 p-7777280b50433a5dd41eb87e (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 3.2.17.[1 § 1. De uitvoering van de bepalingen van dit hoofdstuk en zijn uitvoeringsbesluiten, met uitzondering van artikel 3.2.27, en van artikel 3.4.1/1, leidt tot de verwerking van persoonsgegevens door de dienst, die optreedt als verwerkingsverantwoordelijke in de zin van artikel 4,7), van de AVG, die door de Regering is aangewezen voor de uitvoering van de in artikel 3.2.16 bedoelde taken.
Deze verwerking van persoonsgegevens streeft de volgende doeleinden na:
1° het verlenen van afwijkingen op de door de Regering met toepassing van artikel 3.2.16, § 2, tweede lid, vastgestelde beperkingen van het toegangsrecht;
2° de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3;
3° het verlenen van tijdelijke toegang tegen betaling bepaald door de Regering met toepassing van artikel 3.4.16, § 5;
4° het toezicht op de naleving van de door de Regering krachtens artikel 3.2.16, § 1, vastgestelde beperkingen inzake de toegang tot lage-emissiezones en, in geval van niet-naleving, het bestraffen van de niet-naleving van deze beperkingen overeenkomstig artikel 3.4.1/1;
5° het toezicht op de naleving van de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3, en, in voorkomend geval, het bestraffen van de niet-naleving van deze verplichting overeenkomstig artikel 3.1.1/1, § 6;
6° het uitvoeren van statistische en wetenschappelijke onderzoeken om de effecten van de invoering van de lage-emissiezones op de luchtkwaliteit in het Brussels Hoofdstedelijk Gewest te analyseren.
§ 2. De categorieën van persoonsgegevens waarop de in paragraaf 1 bedoelde verwerking betrekking heeft en de categorieën van betrokkenen op wie deze verwerking betrekking heeft, zijn:
1° met het oog op de toekenning van afwijkingen die door de Regering zijn bepaald in toepassing van artikel 3.2.16, § 2, tweede lid:
a) de identificatiegegevens van de persoon die de afwijkingsaanvraag indient, van de nummerplaathouder van het motorvoertuig waarop de afwijkingsaanvraag betrekking heeft en, in voorkomend geval, de identificatiegegevens van de persoon wiens situatie in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van het identificatienummer van het Rijksregister bedoeld in artikel 2, § 3, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen en het identificatienummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
b) de nummerplaat en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld in uitvoering van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp vormt van de afwijkingsaanvraag alsmede, indien de door de Regering vastgestelde afwijking daarmee rekening houdt, de bewijzen van het gebruik van het motorvoertuig of van de bijzondere aanpassingen die aan het motorvoertuig zijn aangebracht;
c) de gegevens die nodig zijn voor de verificatie van de situatie van de betrokkene die in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van gegevens over gezondheid in de zin van artikel 4, 15) van de AVG, die verband houden met een bijzondere, door de bevoegde overheidsinstantie erkende, toestand van kwetsbaarheid of lichamelijke of mentale beperking, wanneer de door de Regering vastgestelde afwijking rekening houdt met dergelijke omstandigheden;
2° voor de registratie van voertuigen als bedoeld in artikel 3.2.16, § 3:
a) de identificatiegegevens van de persoon die de inschrijving van het motorvoertuig verricht en de identificatiegegevens van de nummerplaathouder van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld overeenkomstig artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
3° voor het verlenen van tijdelijke toegang tegen betaling in uitvoering van artikel 3.2.16, § 5:
a) de identificatiegegevens van de persoon die de aanvraag van tijdelijke toegang tegen betaling heeft ingediend;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld met toepassing van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig waarvoor tijdelijke toegang tegen betaling wordt gevraagd;
4° met het oog op de controle op de naleving van de toegangsbeperkingen tot lage-emissiezones die de Regering met toepassing van artikel 3.2.16, § 1, heeft vastgelegd en op de naleving van de verplichting tot registratie van de voertuigen bedoeld in artikel 3.2.16, § 3:
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
die studie zijn er doelgroepen die kunnen worden afgebakend, met dien verstande dat « in het
Brussels Gewest […] 5,7 % van de gedepriveerde huishoudens een auto [bezit] » (ibid., p. 45).
Rekening houdend met hetgeen in B.8.2 is vermeld, kan de aangevoerde hoogdringendheid,
namelijk de zeer korte tijdspanne tussen de verkiezingen van 2024 en de datum van
1 januari 2025, op zich niet volstaan om de ontstentenis van specifieke
begeleidingsmaatregelen te verantwoorden.
Een groot aantal personen kan dus, als gevolg van de bestreden veralgemeende maatregel,
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de loutere opeenvolging van
gezondheids-, energie- en inflatiecrisissen niet zulk een onevenredige weerslag van de
doorgevoerde wijziging verantwoorden. Ook de verwijzing naar het draagvlak bij de bevolking
kan geen verantwoording bieden voor een maatregel die afbreuk doet aan de rechten van een
bepaalde bevolkingscategorie.
ECLI:BE:GHCC:2025:ARR.174
22
B.8.4. Rekening houdend met die elementen, kan het argument dat is afgeleid uit de
bescherming van de gezinnen met een laag inkomen, de aanzienlijke achteruitgang van het
beschermingsniveau van het recht op gezondheid en van het recht op een gezond leefmilieu die
de bestreden veralgemeende maatregel met zich meebrengt, niet verantwoorden.
B.9. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
```

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
met name van de context van het daar bestaande drukke wegverkeer, en bij ontstentenis van
een verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu niet verantwoorden. Het is overigens niet aangetoond dat het niet uitstellen
van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een economische
afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van pendelaars
zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt getroffen,
doet daaraan geen afbreuk.
B.10. Het enige middel is gegrond.
ECLI:BE:GHCC:2025:ARR.174
23
Om die redenen,
het Hof
vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025
« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 december 2025.
```

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

### constitutional-court-2025-174 p-65a3e5b300cb4a38a3d961ec (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025 ».
Niettegenstaande de bewoordingen van de voormelde ordonnantie blijkt uit de lezing van
```

### constitutional-court-2025-174 p-dd1f8558cdecd411b99ba9a9 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd
doorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-
emissiezone.
B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing
zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van
30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025.
B.1.6. De bestreden ordonnantie van het Brusselse Hoofdstedelijke Gewest van
21 maart 2025 « tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in
de lage-emissiezone tot 31 december 2026 » (hierna : de ordonnantie van 21 maart 2025)
bepaalt :
ECLI:BE:GHCC:2025:ARR.174
13
« Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing wordt paragraaf 6, ingevoegd bij de
ordonnantie van 17 oktober 2024, vervangen als volgt :
‘ § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na
1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke
Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn
toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026 :
```

### constitutional-court-2025-174 p-395aca3b886c5ccf844cb3b5 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,
Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een
dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of
aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7. ’.
```

### constitutional-court-2025-174 p-ee1cc3c310caaa96f0602bce (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 3. Deze ordonnantie heeft uitwerking met ingang van 1 januari 2025 ».
B.2.1. De parlementaire voorbereiding van de bestreden ordonnantie vermeldt :
« Door de goedkeuring van de ordonnantie van 17 oktober 2024 die ertoe strekt de
uitvoeringsdatum van de volgende fase van de lage-emissiezone (LEZ) vast te stellen op
1 januari 2027, heeft het parlement reeds de wens geuit om de inwerkingtreding van de nieuwe
fase van de lage-emissiezone uit te stellen.
Deze ordonnantie voegde met name een zesde paragraaf toe aan artikel 3.2.16 van het
BWLKE [Brussels Wetboek van Lucht, Klimaat en Energiebeheersing], die tot doel had om de
inwerkingtreding van de volgende fase van de LEZ uit te stellen van 1 januari 2025 naar
1 januari 2027.
Het is evenwel gebleken dat deze nieuwe zesde paragraaf van artikel 3.2.16 van het
BWLKE die intentie, vanuit juridisch oogpunt, niet duidelijk genoeg vertaalde.
Om alle twijfels of interpretaties met betrekking tot het uitstel van de volgende fase van de
LEZ te voorkomen en om de in de pers aangekondigde gerechtelijke betwistingen hieromtrent
te voorkomen, wordt artikel 3.2.16, § 6, van het BWLKE aangepast.
Deze aanpassing zal, met terugwerkende kracht, in werking treden op 1 januari 2025, de
datum van de inwerkingtreding van de ordonnantie van 17 oktober 2024 die ertoe strekt de
uitvoeringsdatum van de volgende fase van de lage-emissiezone (LEZ) vast te stellen op
1 januari 2027.
De wil van de wetgever om de volgende fase van de LEZ uit te stellen werd duidelijk
```

### constitutional-court-2025-174 p-2352f17391c74f369ea3e84b (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
uitgedrukt in de voorbereidende werkzaamheden en deze werd ook via de pers aangekondigd
op het moment van de goedkeuring van deze ordonnantie. Het is ook op deze manier dat de
betrokken administraties de ordonnantie hebben geïnterpreteerd. Zij zijn overgegaan tot de
aanpassing van hun communicatie, gedrag en planning. Ook de burgers werden in die zin
geïnformeerd.
ECLI:BE:GHCC:2025:ARR.174
14
Dit voorstel van ordonnantie beoogt dan ook om de rechtszekerheid te garanderen vanaf
1 januari 2025 » (Parl. St., Brussels Hoofdstedelijk Parlement, 2024-2025, A-79/1, p. 2).
B.2.2. In haar advies nr. 77.511/1 van 28 februari 2025 heeft de afdeling wetgeving van
de Raad van State opgemerkt :
« Zelfs wanneer men zich op het standpunt zou stellen dat het relevante tijdstip voor het
beoordelen van de standstill-verplichting zich zou situeren bij de aanname van de ordonnantie
van 17 oktober 2024, mag, anders dan lijkt te worden aangevoerd in de toelichting bij het
voorstel dat daartoe leidde, uit het feit dat de uitgestelde beperkingen nog niet van toepassing
waren, niet worden afgeleid dat er geen achteruitgang in het beschermingsniveau zou kunnen
zijn. Teneinde de inachtneming van de in artikel 23 van de Grondwet vervatte standstill-
verplichting te toetsen, dient rekening te worden gehouden met de eventuele achteruitgang die
zou worden waargenomen tussen het waarborgniveau dat werd geboden door de regelgeving
vóór de wijzigingen en het waarborgniveau dat wordt geboden na diezelfde wijzigingen. Het
```

### constitutional-court-2025-174 p-b06b278a6ec3e1c84b592d2f (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
B.1.3. Dat besluit werd vervolgens gewijzigd bij het besluit van de Brusselse
Hoofdstedelijke Regering van 30 juni 2022 « tot wijziging van het besluit van de Brusselse
Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-
emissiezone gericht op de invoering van de criteria voor 2025-2036 » (hierna : het besluit van
30 juni 2022), waarin een preciezer tijdschema wordt bepaald, vastgesteld in een tabel voor de
jaren 2025, 2028, 2030, 2035 en 2036.
B.1.4. Op 17 oktober 2024 werd de ordonnantie van het Brusselse Hoofdstedelijke Gewest
« [die] ertoe strekt de uitvoeringsdatum van de volgende fase van de lage-emissiezone (LEZ)
vast te stellen op 1 januari 2027 » (hierna : de ordonnantie van 17 oktober 2024) aangenomen.
Die bepaalt :
ECLI:BE:GHCC:2025:ARR.174
12
« Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing, ingevoegd bij de ordonnantie van
7 december 2017, worden de volgende wijzigingen aangebracht :
1° in paragraaf 2, eerste lid, worden de woorden ‘ , onder voorbehoud van de toepassing
van paragraaf 6, ’ ingevoegd tussen het woord ‘ zoals ’ en de woorden ‘ bepaald door de
Regering. ’;
2° het artikel wordt aangevuld met een paragraaf 6, luidende :
‘ § 6. Motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,
```

### constitutional-court-2025-174 p-9b5076e86c4bd51c7f930729 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II et N1-III, N2, N3, L1, L2, L3,
L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in [artikel] 5, § 1, 3°, derde kolom
van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die
beantwoorden aan hogere normen, zijn toegelaten tot de lage-emissiezone tot en met
31 december 2026.
Elke titularis van de nummerplaat van het motorvoertuig dat in de voormelde periode in de
lage-emissiezone rijdt en door middel van nummer-plaatherkenning geïdentificeerd wordt,
wordt in kennis gesteld van de datum waarop het motorvoertuig niet meer toegelaten is in de
lage-emissiezone, de gevolgen van het rijden met een niet-toegelaten motorvoertuig na deze
datum in de lage-emissiezone en de voorziene begeleidende maatregelen. De Regering kan de
vorm en de inhoud van de kennisgeving nader bepalen. ’.
```

### constitutional-court-special-act-1989-01-06 p-8c2195896ca316d073d7f76a (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 7. De verzoekende partij voegt bij haar verzoekschrift een afschrift van de wet, het decreet of de in (artikel 134 van de Grondwet) bedoelde regel waartegen het beroep gericht is, en, in voorkomend geval, van de bijlagen ervan. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
Indien het beroep wordt ingesteld door de Ministerraad, door de Executieve van een Gemeenschap of een Gewest of door de voorzitter van een wetgevende vergadering, voegt de verzoekende partij daarenboven bij haar verzoekschrift een voor eensluidend verklaard afschrift van de beslissing waarbij zij besloten heeft het beroep in te stellen.
Indien een rechtspersoon het beroep instelt of in het geding tussenkomt, legt deze partij, op het eerste verzoek, het bewijs voor, (van de beslissing om het beroep in te stellen of voort te zetten of om tussen te komen en, wanneer haar statuten moeten worden bekendgemaakt in de bijlagen bij het Belgisch Staatsblad, een kopie van die bekendmaking). <W 2003-03-09/47, art. 4, 006; Inwerkingtreding : 21-04-2003>
```

### constitutional-court-special-act-1989-01-06 p-c3615120f92e2778333bf984 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 8.Indien het beroep gegrond is, vernietigt het [1 Grondwettelijk Hof]1 geheel of ten dele de wet, het decreet of de in (artikel 134 van de Grondwet) bedoelde regel waartegen het beroep is gericht. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
[2 Indien het Hof een decreet of een in artikel 134 van de Grondwet bedoelde regel, die overeenkomstig artikel 92bis/1 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen werd aangenomen, geheel of gedeeltelijk vernietigt, vernietigt het ook de overeenstemmende bepalingen die in het decreet of de decreten, of de regel of regels als bedoeld in artikel 134 van de Grondwet, voorkomen die gelijktijdig werd(en) aangenomen.]2
Zo het Hof dit nodig oordeelt, wijst het, bij wege van algemene beschikking, die gevolgen van de vernietigde bepalingen aan welke als gehandhaafd moeten worden beschouwd of voorlopig gehandhaafd worden voor de termijn die het vaststelt.
----------
(1)<W 2010-02-21/01, art. 9, 009; Inwerkingtreding : 08-03-2010>
(2)<W 2014-01-06/52, art. 4, 010; Inwerkingtreding : 10-02-2014>
Afdeling II. - Gevolgen van de vernietigingsarresten.
```

### constitutional-court-special-act-1989-01-06 p-5e8ce41780f34ff015886051 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 9. § 1. De door het [1 Grondwettelijk Hof]1 gewezen vernietigingsarresten hebben een absoluut gezag van gewijsde vanaf hun bekendmaking in het Belgisch Staatsblad.
§ 2. De door het [1 Grondwettelijk Hof]1 gewezen arresten waarbij beroepen tot vernietiging verworpen worden, zijn bindend voor de rechtscolleges wat de door die arresten beslechte rechtspunten betreft.
----------
(1)<W 2010-02-21/01, art. 10, 009; Inwerkingtreding : 08-03-2010>
```

### constitutional-court-special-act-1989-01-06 p-ba12bfa95c182f776ff21336 (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 10.De in kracht van gewijsde gegane beslissing van een strafgerecht kan, in zoverre zij gegrond is op een bepaling van een wet, een decreet of een in (artikel 134 van de Grondwet) bedoelde regel die vervolgens door het [1 Grondwettelijk Hof]1 is vernietigd, of op een verordening ter uitvoering van zodanige wet, decreet of in (artikel 134 van de Grondwet) bedoelde regel, geheel of ten dele worden ingetrokken door het gerecht dat die beslissing heeft gewezen. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
----------
(1)<W 2010-02-21/01, art. 11, 009; Inwerkingtreding : 08-03-2010>
```

### constitutional-court-2025-115 p-b9604698bf1afeaacebbe95b (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
doet aan de rechten van een bepaalde bevolkingscategorie.
B.11.4. Rekening houdend met die elementen, blijkt niet dat het argument dat is afgeleid
uit de bescherming van de gezinnen met een laag inkomen de aanzienlijke achteruitgang kan
verantwoorden van het beschermingsniveau van het recht op gezondheid en van het recht op
een gezond leefmilieu die de bestreden veralgemeende maatregel met zich meebrengt.
B.12. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
met name van de context van het er bestaande drukke wegverkeer, en bij ontstentenis van een
verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu op zich niet verantwoorden. Het is overigens niet aangetoond dat het niet
uitstellen van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een
economische afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van
pendelaars zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt
getroffen, doet daaraan geen afbreuk.
B.13. In het beperkte kader van het onderzoek waartoe het Hof vermag over te gaan bij de
behandeling van de vordering tot schorsing, dient het middel dat is afgeleid uit de schending
van artikel 23 van de Grondwet als ernstig te worden beschouwd in de zin van artikel 20, 1°,
van de bijzondere wet van 6 januari 1989.
B.14. Daar is voldaan aan de twee in artikel 20, 1°, van de bijzondere wet van 6 januari
```

### constitutional-court-2025-115 p-ef1129257c2a4cb844ac767e (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
1989 voorgeschreven grondvoorwaarden om tot de schorsing te kunnen besluiten, dient deze te
worden bevolen.
ECLI:BE:GHCC:2025:ARR.115
22
Om die redenen,
het Hof
schorst de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025 « tot
wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 september 2025.
De griffier, De voorzitter,
Nicolas Dupont Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.115
```

### brussels-lez-ordinance-2025-03-21 p-b218540c683a6283251cb8f2 (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Handtekening
Kondigen deze ordonnantie af, bevelen dat ze in het Belgisch Staatsblad zal worden bekendgemaakt.
Brussel, 21 maart 2025.
De Minister-President van de Brusselse Hoofdstedelijke Regering, belast met Territoriale Ontwikkeling en Stadsvernieuwing, Toerisme, de promotie van het Imago van Brussel en Biculturele zaken van gewestelijk belang,
R. VERVOORT
De Minister van de Brusselse Hoofdstedelijke Regering, belast met Mobiliteit, Openbare Werken en Verkeersveiligheid,
E. VAN DEN BRANDT
De Minister van de Brusselse Hoofdstedelijke Regering, belast met Klimaattransitie, Leefmilieu, Energie en Participatieve Democratie,
A. MARON
De Minister van de Brusselse Hoofdstedelijke Regering, belast met Financiën, Begroting, Openbaar Ambt, de Promotie van Meertaligheid en van het Imago van Brussel,
S. GATZ
De Minister van de Brusselse Hoofdstedelijke Regering,
belast met Werk en Beroepsopleiding, Digitalisering en de Plaatselijke Besturen,
B. CLERFAYT
```

### brussels-lez-ordinance-2025-03-21 p-ffb3db71292e218e228cca60 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Wijziging(en)
Arrest Grondwettelijk Hof van 11-12-2025 gepubliceerd op 30-01-2026
Arrest Grondwettelijk Hof van 11-09-2025 gepubliceerd op 16-09-2025
Gewijzigd artikel :1-3
VERNIETIGD DOOR
```

### brussels-lez-ordinance-2025-03-21 p-9f91352cb13d910475d73183 (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Links
https://www.ejustice.just.fgov.be/eli/ordonnantie/2025/03/21/2025002542/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### constitutional-court-special-act-1989-01-06 p-27a60c693ce915afcc55ca46 (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 23. Onverminderd de bepalingen van de artikelen 70 tot 73 , doet het Hof onverwijld uitspraak op de vordering bij een met redenen omkleed arrest, na de partijen te hebben gehoord.
```

### constitutional-court-special-act-1989-01-06 p-ac4c02f8947a9fc05243bcc2 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 24. Het arrest dat de schorsing beveelt, wordt in het Nederlands, in het Frans en in het Duits gesteld. Ten verzoeke van de griffier wordt het binnen vijf dagen na de uitspraak (in zijn geheel of bij uittreksel) in het Belgisch Staatsblad bekendgemaakt. <W 2003-03-09/47, art. 8, 006; Inwerkingtreding : 21-04-2003>
Het heeft gevolg vanaf de dag van zijn bekendmaking.
```

### constitutional-court-special-act-1989-01-06 p-72cf2204ec8fe90189ec36f0 (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 25. Het Hof wijst zijn arrest op de hoofdvordering binnen drie maanden na de uitspraak van het arrest dat de schorsing beveelt. De termijn kan niet worden verlengd.
Indien het arrest op de hoofdvordering niet gewezen is binnen die termijn, houdt de schorsing onmiddellijk op gevolg te hebben.
Afdeling IV. - [1 Beroepen tegen beslissingen van de Controlecommissie inzake de controle van de verkiezingsuitgaven voor de verkiezing van de Kamer van volksvertegenwoordigers]1
----------
(1)<Ingevoegd bij W 2014-01-06/47, art. 2, 011; Inwerkingtreding : 25-05-2014>
```

### flemish-soil-decree-2006 p-7c94da8cc001eb7a90ac2eec (context by lk-93375dd9-98cd-4a92-bb03-07c9949b12ba)

```text
In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:
1° in dat privatieve deel is of was een risico-inrichting gevestigd;
2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel.
Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde.
```

### flemish-soil-decree-2006 p-6b82063272e8429464dca946 (cited by lk-93375dd9-98cd-4a92-bb03-07c9949b12ba)

```text
In de volgende gevallen moet voor een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek, een oriënterend bodemonderzoek worden uitgevoerd op initiatief en op kosten van de vereniging van mede-eigenaars voor 31 december 2014 :
1° voor de vestiging van de gedwongen mede-eigendom was een risico-inrichting gevestigd op de grond waarop de gedwongen mede-eigendom gevestigd is;
2° in de gemeenschappelijke delen was een risico-inrichting gevestigd die bestemd was ten behoeve van de gedwongen mede-eigendom.
Bij afwezigheid van een vereniging van mede-eigenaars wordt het oriënterend bodemonderzoek uitgevoerd op initiatief en op kosten van de mede-eigenaars.
```

### flemish-soil-decree-2006 p-1cc6f670adecf049a59f2ce5 (context by lk-93375dd9-98cd-4a92-bb03-07c9949b12ba)

```text
§ 1. Risicogronden kunnen slechts overgedragen worden als er vooraf een orienterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd.
In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek. Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht.
De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd.
```

### gazette-1999-05-21-works-signalling-annexes p-21b74f3016156e42ccc442db (cited by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 9. Dispositions particulières. Art. 9. Bijzondere bepalingen.
9.1. Nonobstant les dispositions de l’article 2.1.1.1° f), les signaux 9.1. Onverminderd de bepalingen van artikel 2.1.1.1° f), mogen de
peuvent être répétés à gauche. verkeersborden links herhaald worden.
9.2. Sur les chantiers de grande étendue, le panneau indiquant en 9.2. Op de werken met een grote uitgestrektheid mag het bord
jaune sur fond noir le nom du responsable de la signalisation et son waarop in het geel, op een zwarte achtergrond, de naam staat van de
numéro de téléphone peut être répété le long du chantier même. verantwoordelijke voor de signalisatie en diens telefoonnummer,
langsheen het werk herhaald worden.
CHAPITRE II. — Obstacles HOOFDSTUK II. — Verkeersbelemmeringen
```

### gazette-1999-05-21-works-signalling-annexes p-e439fe66e9b0c0a79eeda02c (cited by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 10. Sans préjudice des dispositions des articles 51 et 78.2. du Art. 10. Onverminderd de bepalingen van de artikelen 51 en 78.2
règlement général sur la police de la circulation routière, les mesures les van het algemeen reglement op de politie van het wegverkeer, moeten
plus appropriées doivent être prises pour garantir la sécurité de la ter verzekering van de verkeersveiligheid de best geschikte maatrege-
circulation. len genomen worden.
De plus, entre la tombée et le lever du jour ainsi qu’en toute Tussen het vallen van de avond en het aanbreken van de dag en in
circonstance où il n’est plus possible de voir distinctement jusqu’à une alle omstandigheden wanneer het niet meer mogelijk is duidelijk te
distance d’environ 200 m, les obstacles sont signalés par des feux zien tot op een afstand van ongeveer 200 m, worden de verkeersbe-
d’intensité lumineuse suffisante. lemmeringen bovendien gesignaleerd door lichten met een voldoende
lichtsterkte.
CHAPITRE III. — Disposition finale HOOFDSTUK III. — Slotbepaling
```

### gazette-1999-05-21-works-signalling-annexes p-c9a0b0afb2cccae62f3dca47 (context by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 11. L’arrêté ministériel du 25 mars 1977 relatif à la signalisation Art. 11. Het ministerieel besluit van 25 maart 1977 betreffende het
des chantiers et des obstacles sur la voie publique est abrogé. signaleren van werken en verkeersbelemmeringen op de openbare weg
wordt opgeheven.
CHAPITRE IV. — Disposition transitoire HOOFDSTUK IV. — Overgangsbepaling
```

### gazette-1999-05-21-works-signalling-annexes p-2e0535d7bea36be3f5554f05 (context by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
piétons et les conducteurs de bicyclettes et de cyclomoteurs à deux geplaatst is dat de voetgangers, de fietsers en de bestuurders van
roues à circuler sur la chaussée. tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
8.5. Une inscription ou un panneau indiquant en jaune sur fond noir 8.5. Een opschrift of een bord waarop in het geel, op een zwarte
le nom du responsable de la signalisation et son numéro de téléphone achtergrond, de naam staat van de verantwoordelijke voor de signali-
est apposé sur une des parois latérales du conteneur. satie en diens telefoonnummer, wordt aangebracht op één van de
zijkanten van de container.
8.6. Les dispositions des articles 8.1. à 8.3. ne sont pas applicables aux 8.6. De bepalingen van de artikelen 8.1. tot 8.3. zijn niet van
conteneurs placés sur des aires de stationnement qui ne sont pas situées toepassing op de containers die op een parking geplaatst zijn die niet
le long de la chaussée et sur des emplacements lorsqu’ils ne gênent pas aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van
la circulation des conducteurs ni des piétons. de bestuurders noch van de voetgangers hinderen.
```

### road-code-1975 p-b3f415516615927788474732 (context by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
77.8. <Ingevoegd bij KB 1997-07-16/32, art. 14, 2°; Inwerkingtreding : 01-10-1997> Een dambordmarkering die bestaat uit witte vierkanten, mag op de grond worden aangebracht.
[3 Zij bakent af:
- de bijzonder overrijdbare bedding voorbehouden aan voertuigen van geregelde diensten voor gemeenschappelijk vervoer,
- de plaats die deze beddingen met elkaar verbindt of het begin of einde aankondigt van die bedding,
- een overweg.]3
Stilstaan en parkeren op deze markering is verboden.
----------
(1)<W 2022-05-15/07, art. 12, 099; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-07-30/21, art. 26, 100; Inwerkingtreding : 01-10-2022>
(3)<KB 2022-07-30/21, art. 27, 100; Inwerkingtreding : 01-10-2022>
HOOFDSTUK IV. - ALLERHANDE BEPALINGEN.
```

### road-code-1975 p-2b1dedac0bcd49515cca219d (cited by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 78. SIGNALEREN VAN WERKEN EN VERKEERSBELEMMERINGEN.
78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert.
Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :
- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;
- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft.
De toelating bepaalt in elk geval de verkeerstekens die zullen gebruikt worden.
78.1.2. De verkeerstekens moeten weggenomen worden door diegene die de werken uitvoert zodra deze beëindigd zijn.
78.2. De verkeersbelemmeringen moeten worden gesignaleerd :
- hetzij door de overheid die het beheer van de openbare weg heeft, wanneer het een belemmering betreft die niet te wijten is aan de daad van een derde;
- hetzij door hem die de belemmering in het leven geroepen heeft.
Ingeval deze laatste in gebreke blijft, neemt de overheid die het beheer van de openbare weg heeft, deze verplichting op zich; de kosten die hieruit voortvloeien kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
Art. 78_WAALS_GEWEST.
<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>
```

### road-code-1975 p-51edaa91f897d024451bb8b5 (context by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 79. AFBAKENING VAN DE OPENBARE WEG.
De randen van de openbare weg of van de rijbaan mogen gesignaleerd worden door reflectoren.
Deze reflectoren moeten zodanig aangebracht zijn dat de weggebruikers aan hun rechterzijde slechts de rode of oranje en aan hun linkerzijde slechts de witte reflectoren zien.
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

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
Dossiernummer : 1999050748
Naar boven
Naar boven
```

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Titel
1999014134
7 MEI 1999. - Ministerieel besluit betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg (NOTA : opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 11-02-2021)
Bron: Verkeerswezen
Publicatie: 21 mei 1999
Nummer: 1999014134
bladzijde: 17808
Dossiernummer: 1999-05-07/48
Inwerkingtreding : 1 juli 1999
Deze tekst wijzigt de volgende tekst:
1977032512
1 gearchiveerde versie
1 uitvoeringbesluit
```

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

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


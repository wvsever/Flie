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
  "seconds": 12.9,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-afed83d9-3278-40ef-8ee9-103813d51abc

- inputSha256: `af915416bb7b9adb51f596d528305003daa469d2f2d7d0abeaf0a74589ccba1f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-577e1d4283865f6b31f4876b (context), flemish-energy-decree-2010/p-a102b19557759d714702e491 (cited), flemish-energy-decree-2010/p-a4108ae0f699d92ff5f38e00 (context), flemish-energy-decree-2010/p-a2e303788f2ecbb89c7511e8 (context), flemish-energy-decree-2010/p-c6644f6b45226971b393eb41 (cited), flemish-energy-decree-2010/p-609e4169c01eeba81c9fb795 (context), flemish-energy-decree-2010/p-0dc85c96ccc8a6c72a19d08c (context), flemish-energy-decree-2010/p-020248adadf2388664566010 (cited), flemish-energy-decree-2010/p-624b68c3e54b32e74c07441f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afed83d9-3278-40ef-8ee9-103813d51abc","kind":"obligation","title":"Energiebesluit art. 3/1.5.1, § 4, third paragraph: in apartment and multifunctional buildings with a central heating or cooling source (or heat/cold network supply), the fixed share of the heating or cooling energy costs is divided between end users by their share in the co-ownership under the Civil Code or, where applicable, the basic deed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-a102b19557759d714702e491","versionId":"1407443","versionStart":"2020-11-07","quote":"Het gedeelte dat als vaste kost beschouwd wordt, wordt verdeeld over de eindgebruikers van thermische energie zoals bepaald in het Burgerlijk Wetboek wat betreft mede-eigendom, of indien van toepassing zoals bepaald in de basisakte van de mede-eigendom, namelijk het aandeel in de mede-eigendom."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c6644f6b45226971b393eb41","versionId":"1407443","versionStart":"2020-11-07","quote":"§ 1. De verdeling van de kosten van het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, gebeurt op basis van de in dit artikel bepaalde wijze."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-020248adadf2388664566010","versionId":"1512708","versionStart":"2025-01-01","quote":"Voor de toepassing van dit artikel wordt een beheerder van een centrale bron, die een natuurlijke of rechtspersoon kan zijn, en die warmte, koude of warm water binnen een appartementengebouw of multifunctioneel gebouw verder verdeelt bij verschillende eindgebruikers van thermische energie, beschouwd als een warmte- of koudeleverancier, vermeld in artikel 1.1.3, 133° /1 van het Energiedecreet van 8 mei 2009."}],"actor":{"text":"Not named in the article: § 4 is impersonal. Whoever carries out the cost allocation (for example the manager of the central source or the building's syndic) is an inference. Art. 3/1.4.1 treats a manager of a central source who redistributes heat, cold or hot water to several end users within an apartment or multifunctional building as a heat or cold supplier for that article's billing duties.","evidenceIds":["e1","e3"]},"action":{"text":"Divide the fixed share among the end users of thermal energy according to their share in the co-ownership, as set by the Civil Code on co-ownership or, where applicable, the basic deed of the co-ownership","evidenceIds":["e1"]},"conditions":[{"text":"Scope of the whole article (art. 3/1.5.1, § 1): cost allocation of thermal or hot-water consumption in apartment buildings and multifunctional buildings with a central source for heating, cooling or hot water serving several consumers within one building, or supplied from a heating or cooling network or a central source serving several buildings. Other buildings are not covered.","evidenceIds":["e2"]}],"limitations":["Archived article 3/1.5.1., publisher version 1407443; start metadata 2020-11-07T00:00:00, end metadata unknown, no future version archived and not amended by the government decree of 29 May 2026. Dates are not a current applicability conclusion.","The Civil Code co-ownership rules and any basic deed were not read. The text does not say how the fixed share is divided in a building that is not in co-ownership.","LR5 improvement 2026-12-17: split from the compound record lk-a102b195-5775-4d71-a702-e491c3d4e5f6 after package lp-1b65025d4d4b5c09c97f4087, blind Opus initial reviews run-lr5-opus-w23-1b65-a and -b (MAJOR SCOPE: § 1 scope missing; MAJOR ATOMICITY: five rules of § 4 in one record); this record states only the fixed share by co-ownership share (§ 4, third paragraph). Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a102b195-5775-4d71-a702-e491c3d4e5f6","evidenceIds":["e1"],"note":"Atomic successor: art. 3/1.5.1, § 4, fixed share by co-ownership share (§ 4, third paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-07","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 3/1.5.1, which holds the rule. The quoted sentence of Art. 3/1.4.1 only gives context for the actor; it is quoted in the version from 1 January 2025, and its earlier versions are not archived. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date. Read in the Codex open data on 24 December 2026, not archived and so unverified: a Flemish Government decree of 11 December 2026, not yet published in the Belgian Official Gazette, will replace Art. 3/1.4.1, quoted here only as context; it does not amend Art. 3/1.5.1, which holds the rule."},"verifiedOn":"2026-12-24"}}
```

## lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687

- inputSha256: `ac6407702a0ea0665579c907dd1c8d4200deae64cdcae2114d4adf516366aeba`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-577e1d4283865f6b31f4876b (context), flemish-energy-decree-2010/p-a102b19557759d714702e491 (cited), flemish-energy-decree-2010/p-a4108ae0f699d92ff5f38e00 (context), flemish-energy-decree-2010/p-a2e303788f2ecbb89c7511e8 (context), flemish-energy-decree-2010/p-c6644f6b45226971b393eb41 (cited), flemish-energy-decree-2010/p-609e4169c01eeba81c9fb795 (context), flemish-energy-decree-2010/p-0dc85c96ccc8a6c72a19d08c (context), flemish-energy-decree-2010/p-020248adadf2388664566010 (cited), flemish-energy-decree-2010/p-624b68c3e54b32e74c07441f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687","kind":"threshold","title":"Energiebesluit art. 3/1.5.1, § 4, first paragraph: in apartment and multifunctional buildings with a central heating or cooling source (or heat/cold network supply), the energy costs for heating or cooling are split into a variable share of at least 40% and at most 90%, the rest being the fixed share","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-a102b19557759d714702e491","versionId":"1407443","versionStart":"2020-11-07","quote":"§ 4. De energiekosten voor verwarming of koeling worden opgedeeld in een deel variabele kost, en een deel vaste kost. Het deel van de energiekosten dat als variabele kost beschouwd wordt, is minstens 40% van deze kosten en ten hoogste 90%. Het overige deel is de vaste kost."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c6644f6b45226971b393eb41","versionId":"1407443","versionStart":"2020-11-07","quote":"§ 1. De verdeling van de kosten van het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, gebeurt op basis van de in dit artikel bepaalde wijze."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-020248adadf2388664566010","versionId":"1512708","versionStart":"2025-01-01","quote":"Voor de toepassing van dit artikel wordt een beheerder van een centrale bron, die een natuurlijke of rechtspersoon kan zijn, en die warmte, koude of warm water binnen een appartementengebouw of multifunctioneel gebouw verder verdeelt bij verschillende eindgebruikers van thermische energie, beschouwd als een warmte- of koudeleverancier, vermeld in artikel 1.1.3, 133° /1 van het Energiedecreet van 8 mei 2009."}],"actor":{"text":"Not named in the article: § 4 is impersonal. Whoever carries out the cost allocation (for example the manager of the central source or the building's syndic) is an inference. Art. 3/1.4.1 treats a manager of a central source who redistributes heat, cold or hot water to several end users within an apartment or multifunctional building as a heat or cold supplier for that article's billing duties.","evidenceIds":["e1","e3"]},"action":{"text":"Split the energy costs for heating or cooling into a variable share and a fixed share","evidenceIds":["e1"]},"conditions":[{"text":"Scope of the whole article (art. 3/1.5.1, § 1): cost allocation of thermal or hot-water consumption in apartment buildings and multifunctional buildings with a central source for heating, cooling or hot water serving several consumers within one building, or supplied from a heating or cooling network or a central source serving several buildings. Other buildings are not covered.","evidenceIds":["e2"]}],"quantities":[{"text":"Variable share at least 40% and at most 90% of the energy costs for heating or cooling; the remainder is the fixed share.","evidenceIds":["e1"]}],"limitations":["Archived article 3/1.5.1., publisher version 1407443; start metadata 2020-11-07T00:00:00, end metadata unknown, no future version archived and not amended by the government decree of 29 May 2026. Dates are not a current applicability conclusion.","Applies to the energy costs for heating or cooling as defined in § 2, 1°; hot-water energy costs (§ 5) and maintenance, auxiliary and other fixed costs (§ 6) follow separate rules not restated here. The article does not say who chooses the percentage within the range.","LR5 improvement 2026-12-17: split from the compound record lk-a102b195-5775-4d71-a702-e491c3d4e5f6 after package lp-1b65025d4d4b5c09c97f4087, blind Opus initial reviews run-lr5-opus-w23-1b65-a and -b (MAJOR SCOPE: § 1 scope missing; MAJOR ATOMICITY: five rules of § 4 in one record); this record states only the 40-90% variable/fixed split (§ 4, first paragraph). Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a102b195-5775-4d71-a702-e491c3d4e5f6","evidenceIds":["e1"],"note":"Atomic successor: art. 3/1.5.1, § 4, 40-90% variable/fixed split (§ 4, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-07","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 3/1.5.1, which holds the rule. The quoted sentence of Art. 3/1.4.1 only gives context for the actor; it is quoted in the version from 1 January 2025, and its earlier versions are not archived. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c0691675-1842-43b6-b654-88eb065a6d69

- inputSha256: `8a118fa2177129916dd21f8548b707fe4437645e74ac570e024e6e0eb1e7f4d4`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-d8e8a95dbbba338147d70b70 (context), flemish-materials-decree-2011/p-03d61f300d5f95510b8f16e5 (cited), flemish-materials-decree-2011/p-d8bfaa42af3d6895e8bd790d (context), flemish-vlarema-2012/p-a1b6f514bf2fce0615750911 (context), flemish-vlarema-2012/p-b6afa4bd3bca577e25da6973 (cited), flemish-vlarema-2012/p-ab23f3720ed7fbccbb7b3ed6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0691675-1842-43b6-b654-88eb065a6d69","kind":"obligation","title":"Materials Decree art. 33/10 § 3, first and last paragraphs (version from 20 July 2024) with VLAREMA art. 5.4.11: an asbestos inventory is drawn up by an asbestos inventory expert (art. 33/16) under the inspection protocol for asbestos inventories; an employer's internal prevention adviser or internal environmental coordinator may draw it up for the part of an accessible construction with a risk building year owned or operated by the employer where it employs workers, only if that person holds a personal certificate as asbestos inventory expert and acts as employee of the owner or operator and the employer is registered with a recognised asbestos certification body","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-03d61f300d5f95510b8f16e5","versionId":"1510790","versionStart":"2024-07-20","quote":"§ 3. Een asbestinventaris wordt opgemaakt door een asbestdeskundige inventarisatie als vermeld in artikel 33/16, conform een inspectieprotocol asbestinventarisatie."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-03d61f300d5f95510b8f16e5","versionId":"1510790","versionStart":"2024-07-20","quote":"De Vlaamse Regering kan bepalen onder welke voorwaarden een interne preventieadviseur of interne milieucoördinator die de werkgever heeft aangesteld, de taken van de asbestdeskundige inventarisatie, vermeld in artikel 33/16, kan vervullen om een asbestinventaris op te maken voor de toegankelijke constructie met risicobouwjaar waar de werkgever werknemers tewerkstelt."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b6afa4bd3bca577e25da6973","versionId":"1499455","versionStart":"2024-04-08","quote":"Overeenkomstig artikel 33/10, § 3, laatste lid Materialendecreet kunnen interne preventieadviseurs of interne milieucoördinators voor een toegankelijke constructie met risico-bouwjaar in eigendom of exploitatie van de werkgever een asbestinventaris opmaken voor het deel van de toegankelijke constructie met risicobouwjaar waar de werkgever werknemers tewerkstelt, als voldaan is aan al de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-b6afa4bd3bca577e25da6973","versionId":"1499455","versionStart":"2024-04-08","quote":"1° ze bezitten een persoonscertificaat asbestdeskundige inventarisatie;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-b6afa4bd3bca577e25da6973","versionId":"1499455","versionStart":"2024-04-08","quote":"2° ze treden op als werknemer van de eigenaar of exploitant;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-b6afa4bd3bca577e25da6973","versionId":"1499455","versionStart":"2024-04-08","quote":"3° de werkgever is geregistreerd bij een erkende certificatie-instelling asbest."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-b6afa4bd3bca577e25da6973","versionId":"1499455","versionStart":"2024-04-08","quote":"De erkende certificatie-instelling asbest houdt toezicht op de geregistreerde interne preventieadviseur of intern milieucoördinator."},{"id":"e8","sourceId":"flemish-materials-decree-2011","passageId":"p-03d61f300d5f95510b8f16e5","versionId":"1510790","versionStart":"2024-07-20","quote":"De Vlaamse Regering bepaalt hoe het inspectieprotocol asbestinventarisatie wordt vastgesteld."}],"actor":{"text":"The asbestos inventory expert (asbestdeskundige inventarisatie, art. 33/16) who draws up an asbestos inventory.","evidenceIds":["e1"]},"action":{"text":"Draws up the asbestos inventory in accordance with the inspection protocol for asbestos inventories.","evidenceIds":["e1"]},"conditions":[{"text":"The Flemish government determines how the inspection protocol is set and may set its further content.","evidenceIds":["e8"]}],"exceptions":[{"text":"Under the power of art. 33/10 § 3, last paragraph, VLAREMA art. 5.4.11 (version from 8 April 2024) lets an internal prevention adviser or internal environmental coordinator appointed by the employer draw up the inventory for the part of an accessible construction with a risk building year, owned or operated by the employer, where the employer employs workers, if all of the following are met: the person holds a personal certificate as asbestos inventory expert; the person acts as employee of the owner or operator; the employer is registered with a recognised asbestos certification body. That body supervises the registered adviser or coordinator.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"limitations":["Split in LR5 from lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc; passages: p-03d61f300d5f95510b8f16e5, p-b6afa4bd3bca577e25da6973.","Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 33/10 § 3 is shown in its version from 20 July 2024 with no end date; whether it is still in force on 15 December 2026, and any later amendment, was not verified. VLAREMA (flemish-vlarema-2012) art. 5.4.11 is shown in its version from 8 April 2024 with no end date; the minister may elaborate its conditions in a certification regulation, not read.","Art. 33/16 (recognition of the inventory expert) and the inspection protocol itself were not read. A construction company that is not a certified inventory expert, and whose adviser does not meet the VLAREMA art. 5.4.11 conditions, cannot draw up the inventory.","LR5 improvement 2026-12-15: split from the compound record lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc, which two blind Opus initial reviews (run-lr5-opus-w5-9ce7-a and -b, package lp-9ce79074794b7f90bf5e5716) found bundled duties of two actors (the inventory expert and the owner) with different triggers; this record states the expert and inspection-protocol rule with the internal-adviser route and its VLAREMA art. 5.4.11 conditions. Quotations checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc","evidenceIds":["e1","e2"],"note":"Atomic successor: who draws up the asbestos inventory and under which protocol, with the internal-adviser route (art. 33/10 § 3, first and last paragraphs)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1","e2","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 33/10, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date. Not verified in the archive: the live Codex Vlaanderen shows that art. 18 of the decree of 13 November 2026 (Belgian Official Gazette 14 December 2026, in force 24 December 2026) gives art. 33/10 a new version. The rule stated here on who draws up an asbestos inventory and under which protocol continues; it then also covers the adapted asbestos inventory, and the owner commissions the expert in an assignment agreement. That decree is not archived."},"verifiedOn":"2026-12-24"}}
```

## lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937

- inputSha256: `239e8cf4ffd43349d4dd5f2996b2bf3d2b7357c92edde89793aab505e4740703`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-577e1d4283865f6b31f4876b (context), flemish-energy-decree-2010/p-a102b19557759d714702e491 (cited), flemish-energy-decree-2010/p-a4108ae0f699d92ff5f38e00 (context), flemish-energy-decree-2010/p-a2e303788f2ecbb89c7511e8 (context), flemish-energy-decree-2010/p-c6644f6b45226971b393eb41 (cited), flemish-energy-decree-2010/p-609e4169c01eeba81c9fb795 (context), flemish-energy-decree-2010/p-0dc85c96ccc8a6c72a19d08c (context), flemish-energy-decree-2010/p-020248adadf2388664566010 (cited), flemish-energy-decree-2010/p-624b68c3e54b32e74c07441f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937","kind":"obligation","title":"Energiebesluit art. 3/1.5.1, § 4, second paragraph: in apartment and multifunctional buildings with a central heating or cooling source (or heat/cold network supply), the variable share of the heating or cooling energy costs is divided between end users in proportion to the consumption measured by their individual heat or cooling consumption meters","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-a102b19557759d714702e491","versionId":"1407443","versionStart":"2020-11-07","quote":"Het gedeelte dat als variabele kost beschouwd wordt, wordt verdeeld over de eindgebruikers van thermische energie in verhouding tot het verbruik, dat door de individuele verbruiksmeters voor het warmte- of koelingsverbruik, zoals bedoeld in artikel 1.1.1, § 2, 48/1°, gemeten wordt."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c6644f6b45226971b393eb41","versionId":"1407443","versionStart":"2020-11-07","quote":"§ 1. De verdeling van de kosten van het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, gebeurt op basis van de in dit artikel bepaalde wijze."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-020248adadf2388664566010","versionId":"1512708","versionStart":"2025-01-01","quote":"Voor de toepassing van dit artikel wordt een beheerder van een centrale bron, die een natuurlijke of rechtspersoon kan zijn, en die warmte, koude of warm water binnen een appartementengebouw of multifunctioneel gebouw verder verdeelt bij verschillende eindgebruikers van thermische energie, beschouwd als een warmte- of koudeleverancier, vermeld in artikel 1.1.3, 133° /1 van het Energiedecreet van 8 mei 2009."}],"actor":{"text":"Not named in the article: § 4 is impersonal. Whoever carries out the cost allocation (for example the manager of the central source or the building's syndic) is an inference. Art. 3/1.4.1 treats a manager of a central source who redistributes heat, cold or hot water to several end users within an apartment or multifunctional building as a heat or cold supplier for that article's billing duties.","evidenceIds":["e1","e3"]},"action":{"text":"Divide the variable share among the end users of thermal energy in proportion to the consumption measured by the individual heat or cooling consumption meters","evidenceIds":["e1"]},"conditions":[{"text":"Scope of the whole article (art. 3/1.5.1, § 1): cost allocation of thermal or hot-water consumption in apartment buildings and multifunctional buildings with a central source for heating, cooling or hot water serving several consumers within one building, or supplied from a heating or cooling network or a central source serving several buildings. Other buildings are not covered.","evidenceIds":["e2"]},{"text":"Individual consumption meters for heating or cooling (art. 1.1.1, § 2, 48/1°) are installed; where they are not, the fallbacks of the fourth and fifth paragraphs of § 4 apply instead.","evidenceIds":["e1"]}],"limitations":["Archived article 3/1.5.1., publisher version 1407443; start metadata 2020-11-07T00:00:00, end metadata unknown, no future version archived and not amended by the government decree of 29 May 2026. Dates are not a current applicability conclusion.","The definition in art. 1.1.1, § 2, 48/1° was not restated. Whether individual meters must be installed is governed by art. 3/1.1.1 and the Energy Decree, not by this record.","LR5 improvement 2026-12-17: split from the compound record lk-a102b195-5775-4d71-a702-e491c3d4e5f6 after package lp-1b65025d4d4b5c09c97f4087, blind Opus initial reviews run-lr5-opus-w23-1b65-a and -b (MAJOR SCOPE: § 1 scope missing; MAJOR ATOMICITY: five rules of § 4 in one record); this record states only the variable share by individual meters (§ 4, second paragraph). Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a102b195-5775-4d71-a702-e491c3d4e5f6","evidenceIds":["e1"],"note":"Atomic successor: art. 3/1.5.1, § 4, variable share by individual meters (§ 4, second paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-07","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 3/1.5.1, which holds the rule. The quoted sentence of Art. 3/1.4.1 only gives context for the actor; it is quoted in the version from 1 January 2025, and its earlier versions are not archived. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1de7dd0-70e4-484d-b139-2f293d301d85

- inputSha256: `065ac777c4de161fdd8d1c56b4baeb274f7fd17d7eabfa10891c4fb4a463663c`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-8dd661c83759ed039a3bf548 (context), flemish-vlarel-2010/p-f92605f6a45319d2a2a29260 (cited), flemish-vlarel-2010/p-a2159a9688e74fe7b131d156 (context), flemish-vlarel-2010/p-06cb8a8db25aa51358e0f49c (context), flemish-vlarel-2010/p-97f81b3139c4262e6cef0788 (cited), flemish-vlarel-2010/p-44a5a9eaff3948a206206839 (context), flemish-vlarel-2010/p-1a79116e49d42d1353fa1460 (context), flemish-vlarel-2010/p-34f6a752ec9a67d05d67054f (cited), flemish-vlarel-2010/p-fbce84dc3d40635021318e01 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1de7dd0-70e4-484d-b139-2f293d301d85","kind":"obligation","title":"VLAREL art. 53/9, 3° and 4°, with annex 22 (wording from 1 January 2021; annex 22 from 26 November 2022): the recognised inspection body that inspects a refrigeration company under art. 25/4, 4°, issues a certificate within one month after a successful inspection, sends a copy of it to the competent department, and sends the competent department every month an overview of the companies inspected with a favourable result, containing at least the annex 22 data, among them the names and certificate numbers of the company's refrigeration technicians","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-f92605f6a45319d2a2a29260","versionStart":"2021-01-01","quote":"De erkende keuringsinstelling, vermeld in artikel 6, 8° :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-97f81b3139c4262e6cef0788","versionStart":"2016-09-05","quote":"4° met goed gevolg gekeurd zijn door een erkende keuringsinstelling als vermeld in artikel 32, § 2, eerste lid, 14°, waarbij de voorwaarden, vermeld in punt 1° tot en met 3°, nagegaan worden."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-f92605f6a45319d2a2a29260","versionStart":"2021-01-01","quote":"3° reikt binnen een maand nadat een bedrijf met goed gevolg gekeurd werd als vermeld in artikel 25/4, 4°, een certificaat uit."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-f92605f6a45319d2a2a29260","versionStart":"2021-01-01","quote":"Een kopie van het uitgereikte certificaat wordt bezorgd aan de bevoegde afdeling;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-f92605f6a45319d2a2a29260","versionStart":"2021-01-01","quote":"4° bezorgt maandelijks aan de bevoegde afdeling, een overzicht van de bedrijven die met gunstig gevolg gekeurd zijn."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-34f6a752ec9a67d05d67054f","versionStart":"2022-11-26","quote":"8° de voor- en achternaam en het certificaatnummer van de koeltechnici;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f92605f6a45319d2a2a29260","versionStart":"2021-01-01","quote":"ART 53/9. (vanaf 2021-01-01)"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-97f81b3139c4262e6cef0788","versionStart":"2016-09-05","quote":"ART 25/4. (vanaf 2016-09-05)"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-34f6a752ec9a67d05d67054f","versionStart":"2022-11-26","quote":"BIJLAGE 22 (vanaf 2022-11-26)"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-0235126e-035f-4369-bd17-710737d820c2","evidenceIds":["e3","e5"],"note":"Atomic successor for the inspection body's certificate and monthly-overview duties (art. 53/9, 3° and 4°)."}],"actor":{"text":"A recognised inspection body (keuringsinstelling, art. 6, 8°) that inspects refrigeration companies under art. 25/4, 4°.","evidenceIds":["e1","e2"]},"action":{"text":"After a successful inspection of a refrigeration company, issue a certificate and send a copy to the competent department; every month, send the competent department an overview of the companies inspected with a favourable result.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The monthly overview contains at least the annex 22 data, which include the first and last names and certificate numbers of the company's refrigeration technicians.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Certificate: within one month after the company was inspected with a successful result. Overview: monthly.","evidenceIds":["e3","e5"]}],"limitations":["Art. 53/9, 3°, also requires the certificate to contain at least the annex 24 data, to follow the competent department's instructions and to use a model approved by it; annex 24 is not quoted here. The other points of art. 53/9 (accreditation, inspectors, complaints, attendance of inspections, five-year retention of inspection reports) are not covered by this record.","For a construction or HVAC company this is context: the company being inspected carries no duty under these points; the certificate is the inspection body's output, and the company's recognition by right is in lk-6a8be29b-1f63-4523-98df-69fe1d11e8d7.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-16: split from the compound record lk-0235126e-035f-4369-bd17-710737d820c2 after the blind Opus initial reviews of package lp-51f56700dad27fb6d14ed164 (sessions run-lr5-opus-w16-51f5-a and -b) found that it joined the company's recognition conditions with these duties of a different actor. Only one version of art. 53/9 (from 1 January 2021) is in the archived VLAREL copy.","Research proposition only, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e8","e9","e10"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown, that of the quoted annex 22. The certificate and overview duties themselves in art. 53/9 stand in the quoted version from 1 January 2021, art. 25/4 in that from 5 September 2016. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6

- inputSha256: `d414aa6ac602e29d4d8eebbdccf66f7298f9ed04f2718e106393330b9586dddf`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-decree-2013/p-1d887400c37a314050e1a07d (cited), flemish-heritage-decree-2013/p-e262affa7c0a5adcb7319a23 (context), flemish-heritage-government-decree-2014/p-3cbfb509860fc3fa49aebb6b (context), flemish-heritage-government-decree-2014/p-949e318595c906f4f5fefea2 (cited), flemish-heritage-government-decree-2014/p-3265583087cc27982e4b2f8c (cited), flemish-heritage-government-decree-2014/p-95941c6eabb820cc45d941a7 (context), flemish-heritage-government-decree-2014/p-c9270579c13eed2df6674696 (context), flemish-heritage-government-decree-2014/p-855eb990a7ed614d6472ab4f (cited), flemish-heritage-government-decree-2014/p-15112970e2b09bb85b733f6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6","kind":"obligation","title":"Immovable Heritage Decree art. 5.4.1, first to third paragraphs (version from 1 January 2023): before an environmental permit for urban-planning acts is applied for, an archaeology note must be drawn up and notified when the application concerns parcels in a provisionally or definitively protected archaeological site, or when the permit-bound soil intervention totals 100 m² or more and the cadastral parcels 300 m² or more with the parcels wholly or partly in an inventoried archaeological zone, or when the intervention totals 1000 m² or more and the parcels 3000 m² or more with the parcels wholly outside such zones; the applicant is exempted in nine listed cases","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"Voorafgaand aan het aanvragen van een omgevingsvergunning voor stedenbouwkundige handelingen moet een archeologienota zoals vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:"},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"1° aanvragen met betrekking tot percelen die gelegen zijn in een voorlopig of definitief beschermde archeologische site;"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"2° aanvragen waarbij de totale oppervlakte van de vergunningsplichtige ingreep in de bodem 100 m² of meer beslaat en de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 300 m² of meer bedraagt en waarbij de betrokken percelen geheel of gedeeltelijk gelegen zijn in archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"3° aanvragen waarbij de totale oppervlakte van de vergunningsplichtige ingreep in de bodem 1000 m² of meer beslaat en de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 3000 m² of meer bedraagt en waarbij de percelen volledig gelegen zijn buiten archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"Voor de toepassing van dit artikel op terreinen zonder kadastraal nummer geldt de totale oppervlakte van de hele werf van het te vergunnen werk."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen wordt van die verplichting vrijgesteld:"},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"1° indien de aanvraag volledig betrekking heeft op een gebied waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van het archeologisch erfgoed geen relevante kenniswinst oplevert, zoals vastgesteld door de Vlaamse Regering;"},{"id":"e8","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"2° indien de aanvraag betrekking heeft op werkzaamheden aan bestaande lijninfrastructuur en haar aanhorigheden binnen een archeologische zone, opgenomen in de vastgestelde inventaris van archeologische zones, waarbij de oppervlakte van de vergunningsplichtige ingreep in de bodem buiten het gabarit van de bestaande lijninfrastructuur en haar aanhorigheden minder dan 100 m² beslaat;"},{"id":"e9","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"3° indien de aanvraag betrekking heeft op werkzaamheden aan bestaande lijninfrastructuur en haar aanhorigheden buiten een archeologische zone, opgenomen in de vastgestelde inventaris van archeologische zones en buiten een voorlopig of definitief beschermde archeologische site, waarbij de oppervlakte van de vergunningsplichtige ingreep in de bodem buiten het gabarit van de bestaande lijninfrastructuur en haar aanhorigheden minder dan 1000 m² beslaat, wanneer de lijninfrastructuur waarvoor de omgevingsvergunning wordt aangevraagd meer dan 1000 meter bedraagt;"},{"id":"e10","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"4° indien de aanvrager een natuurlijke persoon of privaatrechtelijke rechtspersoon is, de totale oppervlakte van de vergunningsplichtige ingreep in de bodem minder dan 5000 m² beslaat, en de betrokken percelen volledig gelegen zijn buiten woongebied of recreatiegebied en buiten archeologische zones opgenomen in de vastgestelde inventaris van archeologische zones en buiten beschermde archeologische sites;"},{"id":"e11","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"5° indien de handelingen louter betrekking hebben op verbouwingswerken of vernieuwbouw, zonder bijkomende vergunningsplichtige ingreep in de bodem;"},{"id":"e12","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"6° indien de handelingen louter betrekking hebben op de regularisatie van vergunningsplichtige projecten, overeenkomstig artikel 81 van het decreet van 25 april 2014 betreffende de omgevingsvergunning en alle vergunningsplichtige ingrepen in de bodem al zijn uitgevoerd;"},{"id":"e13","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"7° indien de stedenbouwkundige aanvraag kadert in verbeterd bodembeheer en uitsluitend betrekking heeft op een reliëfwijziging in agrarisch gebied, niet gelegen in een archeologische zone zoals opgenomen in de vastgestelde inventaris van archeologische zones of een voorlopig of definitief beschermde archeologische site, als gevolg van een afgraving van teelaarde tot 40 cm en de latere toevoeging met dezelfde teelaarde."},{"id":"e14","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"8° indien de aanvraag betrekking heeft op werkzaamheden binnen het gabarit van bestaande lijninfrastructuur en haar aanhorigheden;"},{"id":"e15","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"9° indien de aanvraag geheel betrekking heeft op percelen binnen het grondgebied van een erkende onroerenderfgoedgemeente waarvoor de gemeenteraad in een gemeentelijk reglement een vrijstelling heeft voorzien. De vrijstellingen in het gemeentelijk reglement zijn gebaseerd op onderzoek naar de archeologische situatie in de betrokken gemeente door een erkende archeoloog in dienst van de erkende onroerenderfgoedgemeente."},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-949e318595c906f4f5fefea2","versionId":"1455971","versionStart":"2023-01-01","quote":"De gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van het archeologisch erfgoed geen relevante kenniswinst oplevert, worden vastgesteld als een plan waarop die gebieden nauwkeurig worden aangeduid. Dat plan wordt publiek toegankelijk gemaakt op een GIS-laag op een website van het agentschap."},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3265583087cc27982e4b2f8c","versionId":"1455972","versionStart":"2023-01-01","quote":"De gemeentelijke vrijstellingen gelden zodra ze publiek toegankelijk gemaakt zijn op een GIS-laag op de website van het agentschap."},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-855eb990a7ed614d6472ab4f","versionId":"1278883","versionStart":"2016-04-01","quote":"De aanvragen van een stedenbouwkundige vergunning of verkavelingsvergunning waarin ook moet geoordeeld worden over archeologisch vooronderzoek of een archeologische opgraving, die ingediend zijn vóór de inwerkingtreding van artikel 5.4.1, 5.4.2, 5.4.3 en 5.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, worden behandeld overeenkomstig de regels die golden voorafgaand aan die datum."},{"id":"e19","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"In het derde lid wordt verstaan onder gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van archeologisch erfgoed geen relevante kenniswinst oplevert: de gebieden waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid geen archeologische waarde hebben, of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert."}],"actor":{"text":"The applicant for an environmental permit for urban-planning acts (aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen): the first paragraph states the duty in the passive voice, and the third paragraph names this applicant as the one exempted from 'die verplichting'. Applications for a subdivision permit fall under art. 5.4.2, not under this record.","evidenceIds":["e1","e6"]},"action":{"text":"Before applying for the permit, has an archaeology note as referred to in arts. 5.4.8 and 5.4.12 drawn up and notified ('opgesteld en gemeld') in any one of the three situations listed.","evidenceIds":["e1"]},"conditions":[{"text":"Situation 1°: the application concerns parcels located in a provisionally or definitively protected archaeological site (no surface threshold is stated for this situation).","evidenceIds":["e2"]},{"text":"Situation 2°: the permit-bound soil intervention totals 100 m² or more AND the cadastral parcels the permit concerns total 300 m² or more AND the parcels lie wholly or partly in archaeological zones included in the established inventory of archaeological zones.","evidenceIds":["e3"]},{"text":"Situation 3°: the permit-bound soil intervention totals 1000 m² or more AND the cadastral parcels total 3000 m² or more AND the parcels lie wholly outside archaeological zones included in the established inventory.","evidenceIds":["e4"]},{"text":"For land without a cadastral number, the total surface of the whole site (werf) of the work to be permitted applies.","evidenceIds":["e5"]}],"exceptions":[{"text":"Exemption 1°: the application relates entirely to an area where no archaeological heritage is to be expected or where research yields no relevant gain in knowledge, as established by the Flemish Government. Art. 5.4.1, sixth paragraph defines these as areas for which observations and scientific arguments substantiate that they very probably have no archaeological value, or that further research of the archaeological site and artefacts present yields no relevant gain in knowledge. Under art. 5.4.1 of the Government Decree of 16 May 2014 (version from 1 January 2023) those areas are established as a plan published on a GIS layer on the agency's website.","evidenceIds":["e6","e7","e19","e16"]},{"text":"Exemption 2°: works on existing line infrastructure and its appurtenances inside an inventoried archaeological zone where the permit-bound soil intervention outside the gauge (gabarit) of the existing line infrastructure is less than 100 m².","evidenceIds":["e8"]},{"text":"Exemption 3°: works on existing line infrastructure and its appurtenances outside an inventoried archaeological zone and outside a protected archaeological site, where the soil intervention outside the gauge is less than 1000 m², when the line infrastructure for which the permit is sought is more than 1000 metres long.","evidenceIds":["e9"]},{"text":"Exemption 4°: the applicant is a natural person or a legal person governed by private law, the permit-bound soil intervention totals less than 5000 m², and the parcels lie wholly outside residential or recreational areas, outside inventoried archaeological zones and outside protected archaeological sites (all conditions together).","evidenceIds":["e10"]},{"text":"Exemption 5°: the acts relate solely to alteration works or renovation-rebuild works (verbouwingswerken of vernieuwbouw; the Decree does not define 'vernieuwbouw', and its exact reach was not researched) without an additional permit-bound soil intervention.","evidenceIds":["e11"]},{"text":"Exemption 6°: the acts relate solely to the regularisation of permit-bound projects under art. 81 of the Environmental Permit Decree of 25 April 2014 and all permit-bound soil interventions have already been carried out.","evidenceIds":["e12"]},{"text":"Exemption 7°: improved soil management consisting solely of a relief change in agricultural area, not in an inventoried archaeological zone or protected archaeological site, by removing topsoil up to 40 cm and later adding the same topsoil.","evidenceIds":["e13"]},{"text":"Exemption 8°: works within the gauge of existing line infrastructure and its appurtenances.","evidenceIds":["e14"]},{"text":"Exemption 9°: the application relates entirely to parcels in the territory of a recognised immovable-heritage municipality whose municipal council provided an exemption in a municipal regulation; the exemptions in that regulation are based on research into the archaeological situation in the municipality by a recognised archaeologist employed by the recognised immovable-heritage municipality. Under art. 5.4.1/1 of the Government Decree (version from 1 January 2023) the municipal exemptions apply once they are made publicly accessible on a GIS layer on the agency's website.","evidenceIds":["e15","e17"]},{"text":"Transitional rule (Government Decree art. 13.3.10, version from 1 April 2016): applications for an urban-planning or subdivision permit submitted before the entry into force of arts. 5.4.1 to 5.4.4 of the Decree are handled under the rules that applied before that date.","evidenceIds":["e18"]}],"timing":[{"text":"The note must be drawn up and notified before the permit application is made ('Voorafgaand aan het aanvragen').","evidenceIds":["e1"]}],"quantities":[{"text":"Situation 2°: soil intervention 100 m² or more and cadastral parcels 300 m² or more (both inclusive).","evidenceIds":["e3"]},{"text":"Situation 3°: soil intervention 1000 m² or more and cadastral parcels 3000 m² or more (both inclusive).","evidenceIds":["e4"]},{"text":"Exemptions: less than 100 m² outside the gauge (2°); less than 1000 m² outside the gauge with line infrastructure of more than 1000 metres (3°); less than 5000 m² of soil intervention (4°); topsoil removal up to 40 cm (7°).","evidenceIds":["e8","e9","e10","e13"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability: the Codex Vlaanderen version dates of each quoted passage were added by legal-review.py fill; whether the quoted version is the one in force on a given date, and any later amendment, was not verified.","Version read: art. 5.4.1 in the Codex version from 1 January 2023 (version 1455665, publisher end 2999-12-31). A future version with publisher start 3000-01-01 (p-cf818ff501e3fafd31dd7e68, version 1513604) was compared line by line: it is identical except that exemption 6° refers to art. 87 instead of art. 81 of the Environmental Permit Decree; that change is recorded separately in lk-102a9f81-895e-4602-84de-ee6d79426188.","Negative scenario: a company's client applies for a permit for a renovation (verbouwing) without any additional permit-bound soil intervention; exemption 5° applies and no archaeology note is required under this article. Likewise, a permit-bound soil intervention of 900 m² on 5000 m² of cadastral parcels wholly outside inventoried archaeological zones and outside a protected site meets none of the three situations (situation 3° needs 1000 m² or more).","Not read or not archived: the established inventory of archaeological zones and the list of protected archaeological sites; the GIS layers of areas without expected heritage and of municipal exemptions; municipal regulations under exemption 9°; the date on which art. 5.4.1 first entered into force (needed for the transitional rule of Government Decree art. 13.3.10, whose companion arts. 13.3.11 to 13.3.13 cover appeals and older written permits). Whether a given parcel or project falls in a situation or an exemption is a fact the applicant must establish; unknown facts are not negative results.","Related provisions not covered by this record: art. 5.4.2 (the parallel duty for subdivision permits); art. 5.4.3 (the applicant appoints a recognised archaeologist and adds the note to the application); arts. 5.4.8 and 5.4.12 (who notifies the note and its contents); art. 5.4.1, fourth paragraph (the Flemish Government may set further rules for these exemptions) and fifth paragraph (reuse of an already acknowledged note, lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665); art. 10.3.1 (unless otherwise agreed, the costs of the archaeological preliminary research and excavation are borne by the permit applicant) and the premiums of Government Decree arts. 11.7.1, 11.10.1 and 11.10.3; and lk-9a679cc0-65bd-4581-98f5-96e2351f7695 (permit refused if the acknowledged note is not delivered in time).","Relevance (inference, not stated in the text): a construction company is bound when it is itself the permit applicant (for example as developer or in a design-and-build project); otherwise the applicant is its client, and the company may record on a site, as company-entered data, whether a note was required and acknowledged. Flie does not decide whether a note is required.","Exceptions checked in arts. 5.4.1 to 5.4.4, 5.4.8, 5.4.12 and 10.3.1 of the Decree and arts. 5.4.1, 5.4.1/1 and 13.3.10 to 13.3.14 of the Government Decree: those found are listed; the delegation 'De Vlaamse Regering kan de nadere regels voor deze vrijstellingen bepalen' may have produced further detail not found in the archived Government Decree.","LR5 improvement 2026-12-11: the reuse rule is now located in art. 5.4.1, fifth paragraph (the fourth paragraph is the delegation to the Flemish Government for the exemptions), as the blank-line paragraph breaks of the archived text show; 'vernieuwbouw' in exemption 5° is no longer glossed as new construction replacing existing buildings, because the Decree does not define it. The nine exemptions and the transitional rule stay in this record because they qualify the same duty of the same actor with one consequence (no note required); the future change to 6° (lk-102a9f81-895e-4602-84de-ee6d79426188) and the reuse rule (lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665) are separate records.","LR5 improvement 2026-12-11: exemption 9° now carries its second sentence (the municipal exemptions are based on research by a recognised archaeologist employed by the recognised immovable-heritage municipality), and exemption 1° summarises the definition in art. 5.4.1, sixth paragraph (version 1455665). Neither changes the duty, its conditions or its thresholds; whether a given area or municipal exemption meets these requirements is not verified here and is taken from the published GIS layers.","No executable rule, eligibility determination or government submission. Research proposition, not reviewed; not legal advice. Empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e19"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.1, Art. 5.4.1/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version of Art. 5.4.1 of the Immovable Heritage Decree carries the end date 2999-12-31. That is a placeholder: the publisher marks the end as a date still to be set by the Flemish Government. A successor version is archived with the placeholder start 3000-01-01 and has not commenced. The other quoted articles show no end date. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e

- inputSha256: `a156af334f960c5259e4c11803dfe352f141cee8ce6b0ee2d4e77a4f6e0dba71`
- dependencyDigests: `{"lk-90ee2c92-823b-4c11-9432-62dcd65c0d29": "1c95ff9790578f8eedb02d3a7809eb35531fc5bde5c7e9219f96ed82348a5147"}`
- passages: flemish-heritage-decree-2013/p-35145607195754f14c1e5fb1 (context), flemish-heritage-decree-2013/p-affa44fe3469e4c0331bfe43 (cited), flemish-heritage-decree-2013/p-3434fff2be2b2e8ef3b20641 (context), flemish-heritage-decree-2013/p-64a05b61f35f712f41fc4c7b (context), flemish-heritage-decree-2013/p-aa34c82f470db31d95918690 (cited), flemish-heritage-decree-2013/p-599a55e7444aeb15099e0677 (context), flemish-heritage-decree-2013/p-35c39c53e68ac92827b60d9c (context), flemish-heritage-decree-2013/p-8fd25ec3267118b87469e61f (cited), flemish-heritage-decree-2013/p-a686fc647b28f16490b3203a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e","kind":"prohibition","title":"Archaeological artefacts, sites and ensembles: damage prohibition","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-affa44fe3469e4c0331bfe43","versionId":"1223510","versionStart":"2016-04-01","quote":"Het is verboden archeologische artefacten, archeologische sites en archeologische ensembles te ontsieren, te beschadigen of te vernielen."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"Na het verstrijken van de termijn zijn de zakelijkrechthouder, de gebruiker en de vinder niet langer onderworpen aan het passief-behoudsbeginsel voor archeologisch erfgoed voor wat betreft de gemelde vondst."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"De zakelijkrechthouder, de gebruiker en de vinder moeten tot de tiende dag na de aangifte de gevonden goederen, vermeld in het eerste lid, en hun context:"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"In functie van het onderzoek, vermeld in het derde lid, 3°, kan het agentschap de termijn van tien dagen inkorten of verlengen."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-8fd25ec3267118b87469e61f","versionId":"1507139","versionStart":"2026-04-01","quote":"7° het niet naleven van het passiefbehoudsbeginsel, vermeld in artikel 5.1.1 en 6.4.3;"}],"actor":{"text":"Anyone","evidenceIds":["e1"]},"action":{"text":"Do not disfigure, damage or destroy them.","evidenceIds":["e1"]},"exceptions":[{"text":"Reported chance find: once the period of Article 5.1.4 has expired (until the tenth day after the report, unless the agency shortens or extends it), the rights holder, the user and the finder are no longer subject to the passive-conservation principle for that find. Article 11.2.2, first paragraph, 7°, identifies that principle with Article 5.1.1.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Art. 5.1.1; version 1223510 (2016-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The exception covers only the reported find and only the rights holder, the user and the finder. It does not cover an unreported find, and it does not show that other restrictions on the works end.","Preliminary investigation with ground disturbance and excavation change a site and are lawful only with an authorisation (Article 5.1.3) or an acknowledged archaeology note that counts as one (Article 5.4.9). The decree does not state in words how this relates to Article 5.1.1; that authorised investigation within its conditions is not a breach is an inference from the system of the decree.","LR5 improvement 2026-12-23: actor corrected to anyone, and the end of the passive-conservation duty for a reported chance find added, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"relationships":[{"type":"DEPENDS_ON","target":"lk-90ee2c92-823b-4c11-9432-62dcd65c0d29","evidenceIds":["e2","e3","e4"],"note":"That record states the preservation period after a reported chance find; the exception starts when that period ends."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.1.4, which holds the exception. The prohibition in Art. 5.1.1 is archived in its version from 1 April 2016. The penal provision Art. 11.2.2 is quoted in its version from 1 April 2026, only to identify the passive-conservation principle; its earlier versions are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df949b75-ce32-4c92-a549-4d69ebc50011

- inputSha256: `db74aa01cac3c69ee599349675c89265d3092b17b298db9cbffaf6fdc44126a1`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-c346ea6f00868d0223edb87c (context), flemish-heritage-decree-2013/p-807c5b5f940d34543805490c (cited), flemish-heritage-decree-2013/p-78768a8689465dd99a200a69 (context), flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-decree-2013/p-1d887400c37a314050e1a07d (cited), flemish-heritage-decree-2013/p-e262affa7c0a5adcb7319a23 (cited), flemish-heritage-decree-2013/p-ef9588df22ca4bfffe325d9b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df949b75-ce32-4c92-a549-4d69ebc50011","kind":"obligation","title":"Immovable Heritage Decree art. 5.4.4, first paragraph, first sentence (version from 1 April 2019): the authority granting an environmental permit for urban-planning acts or for subdividing land includes compliance with the acknowledged archaeology note and with the Decree as a condition in the permit, except in the exemption cases of art. 5.4.1, third paragraph, and art. 5.4.2, fourth and fifth paragraphs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-807c5b5f940d34543805490c","versionId":"1349469","versionStart":"2019-04-01","versionEnd":"2999-12-31","quote":"De verlener van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden neemt, behoudens in de gevallen omschreven in artikel 5.4.1, derde lid, en artikel 5.4.2, vierde en vijfde lid, het naleven van de archeologienota waarvan akte is genomen en van dit decreet op als voorwaarde in de vergunning."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen wordt van die verplichting vrijgesteld:"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-e262affa7c0a5adcb7319a23","versionId":"1455666","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt de aanvrager van een omgevingsvergunning voor het verkavelen van gronden van de verplichting, vermeld in het eerste lid, vrijgesteld:"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-e262affa7c0a5adcb7319a23","versionId":"1455666","versionStart":"2023-01-01","quote":"Bij de aanvraag voor het bijstellen van een omgevingsvergunning voor het verkavelen van gronden overeenkomstig artikel 85 en 86 van het decreet van 25 april 2014 betreffende de omgevingsvergunning moet geen gemelde archeologienota worden toegevoegd, voor zover dit niet gepaard gaat met bijkomende ingrepen in de bodem."}],"actor":{"text":"The authority granting the environmental permit for urban-planning acts or for subdividing land (de verlener van de omgevingsvergunning).","evidenceIds":["e1"]},"action":{"text":"Includes, as a condition in the permit, compliance with the acknowledged archaeology note (archeologienota waarvan akte is genomen) and with the Decree.","evidenceIds":["e1"]},"conditions":[{"text":"An acknowledged archaeology note exists for the application: the sentence speaks of 'de archeologienota waarvan akte is genomen'. The sentence does not expressly address an application for which no note was required because none of the situations of art. 5.4.1, first paragraph, or of art. 5.4.2 applies; it names only the exemption cases as exceptions.","evidenceIds":["e1"]}],"exceptions":[{"text":"Not in the cases described in art. 5.4.1, third paragraph: in the current text that paragraph is the list of nine cases in which the applicant for a permit for urban-planning acts is exempted from the archaeology note (see lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6).","evidenceIds":["e1","e2"]},{"text":"Not in the cases described in art. 5.4.2, fourth paragraph (the exemptions for subdivision permits) and fifth paragraph (no notified note needs to be added to an application to adjust a subdivision permit under arts. 85 and 86 of the Environmental Permit Decree, insofar as it involves no additional soil interventions).","evidenceIds":["e1","e3","e4"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability: the Codex Vlaanderen version dates of each quoted passage were added by legal-review.py fill; whether the quoted version is the one in force on a given date, and any later amendment, was not verified.","Version read: art. 5.4.4 in the Codex version from 1 April 2019 (version 1349469, publisher end 2999-12-31). The future version with publisher start 3000-01-01 (p-512517ad10fca0575061b2f2, version 1513606) has the same first and second paragraphs word for word; only its third paragraph differs (lk-f82ea037-9697-4344-ae9c-89892ed720d8).","The paragraph numbers of arts. 5.4.1 and 5.4.2 were counted in their current versions (from 1 January 2023), which are later than this version of art. 5.4.4; the definition paragraph of art. 5.4.1 ('In het derde lid wordt verstaan onder gebieden waar geen archeologisch erfgoed te verwachten valt …') confirms that its third paragraph is the exemption list. Whether earlier amendments changed the paragraph numbering was not verified.","Relevance (inference, not stated in this article): no construction-company obligation; this is a duty of the permit-granting authority only. Its indirect effect is that the condition binds the permit holder, so a company carrying out the works under such a permit works under a permit whose conditions include compliance with the acknowledged note; the note's own content (phasing, excavation zones, conditions of the acknowledgement) was not read. Flie could record the condition with the site's other permit conditions as company-entered data.","Negative scenario: a permit for renovation works without additional soil intervention (exemption 5° of art. 5.4.1) falls under the stated exception, so this article does not require the condition to be included. Likewise, a permit for works below the thresholds of art. 5.4.1, first paragraph (no note was required and none was acknowledged), has no acknowledged note whose compliance could be made a condition; the text does not say so expressly.","The second paragraph (the grantor sends a copy of the permit to the agency in writing within a ten-day term of order) binds only the authority and is not recorded as a separate claim. Exceptions checked in arts. 5.4.1 to 5.4.4 of the Decree: those found are listed.","LR5 improvement 2026-12-11: added the condition, presupposed by the text, that an acknowledged archaeology note exists for the application, a negative scenario for a permit below the thresholds without a note, and an explicit statement that the duty binds only the authority.","No executable rule, eligibility determination or government submission. Research proposition, not reviewed; not legal advice. Empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.1, Art. 5.4.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex versions of Arts. 5.4.1 and 5.4.4 of the Immovable Heritage Decree carry the end date 2999-12-31. That is a placeholder: the publisher marks the end as a date still to be set by the Flemish Government. For each article a successor version is archived with the placeholder start 3000-01-01; neither has commenced. Art. 5.4.2 shows no end date. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731

- inputSha256: `1653f513ee473e70c9b5691edbd2843a2a4dd4f1310fcb6f5e23d937745d5e41`
- dependencyDigests: `{"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6": "d414aa6ac602e29d4d8eebbdccf66f7298f9ed04f2718e106393330b9586dddf"}`
- passages: flemish-heritage-decree-2013/p-fa4777b5085532e6885425d3 (context), flemish-heritage-decree-2013/p-1ec706e0c4d6ad30dbc56401 (cited), flemish-heritage-decree-2013/p-935a8ae7415825bc013c553e (context), flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-decree-2013/p-1d887400c37a314050e1a07d (cited), flemish-heritage-decree-2013/p-e262affa7c0a5adcb7319a23 (cited), flemish-heritage-decree-2013/p-ef9588df22ca4bfffe325d9b (context), flemish-heritage-decree-2013/p-807c5b5f940d34543805490c (context), flemish-heritage-decree-2013/p-78768a8689465dd99a200a69 (cited), flemish-heritage-decree-2013/p-5851df158ca50db84d3e2603 (context), flemish-heritage-decree-2013/p-5f334df279dbd3f3f7469f33 (cited), flemish-heritage-decree-2013/p-c935197ffa0a20ffb6494412 (context), flemish-heritage-decree-2013/p-96448493b6489d8db891761d (context), flemish-heritage-decree-2013/p-70b3f0e8061fcfaeee8fbce1 (cited), flemish-heritage-decree-2013/p-405918af06522bc8afe20dc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731","kind":"obligation","title":"Archaeology note submission following preliminary investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-1ec706e0c4d6ad30dbc56401","versionId":"1349473","versionStart":"2019-04-01","quote":"Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-1ec706e0c4d6ad30dbc56401","versionId":"1349473","versionStart":"2019-04-01","quote":"Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"Voorafgaand aan het aanvragen van een omgevingsvergunning voor stedenbouwkundige handelingen moet een archeologienota zoals vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-e262affa7c0a5adcb7319a23","versionId":"1455666","versionStart":"2023-01-01","quote":"Voorafgaand aan het aanvragen van een omgevingsvergunning voor het verkavelen van gronden moet een archeologienota als vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:"},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-78768a8689465dd99a200a69","versionId":"1349470","versionStart":"2019-04-01","quote":"Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-5f334df279dbd3f3f7469f33","versionId":"1349480","versionStart":"2019-04-01","quote":"Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-70b3f0e8061fcfaeee8fbce1","versionId":"1349486","versionStart":"2019-04-01","quote":"Als het digitale platform, vermeld in de artikelen 5.4.6, 5.4.8, 5.4.12, 5.4.20, 5.4.21 en 5.5.4 omwille van technische redenen onbeschikbaar is, kan de erkende archeoloog of het agentschap indienen of verzenden per beveiligde zending."}],"actor":{"text":"Archaeologist authorised by project initiator","evidenceIds":["e1","e2"]},"action":{"text":"Notify an archaeology note (archeologienota) to the agency or, where competent, the recognised heritage municipality via the digital platform of the agency after completing the preliminary archaeological investigation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The preliminary investigation was completed before the application for an environmental permit for urban-planning acts or for subdividing land, in one of the situations of Article 5.4.1 or 5.4.2 in which an archaeology note is required.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"For parcels across multiple municipalities, submit to agency.","evidenceIds":["e1","e2"]},{"text":"Postponed route: if a preliminary investigation with ground disturbance before the permit application is impossible or legally, economically or socially undesirable, the archaeologist follows subdivision 7 instead: an archaeology note under Article 5.4.12 on the investigation without ground disturbance and, after the later investigation with ground disturbance, a separate document called a \"nota\" (Article 5.4.16).","evidenceIds":["e5","e6"]},{"text":"If the digital platform is unavailable for technical reasons, the recognised archaeologist may submit by secured delivery (beveiligde zending).","evidenceIds":["e7"]}],"timing":[{"text":"After completion of preliminary investigation.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.8; version 1349473 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Investigation for scientific questions is not covered: it ends in an archaeology report and a final report (Article 5.5.4). The applicant exemptions of Articles 5.4.1 and 5.4.2 are not repeated here.","The minimum content of the archaeology note (Article 5.4.8, second paragraph, and implementing rules) is outside this record.","LR5 improvement 2026-12-23: link to the permit application, postponed route and secured delivery added, and the archaeology note named in the action, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"relationships":[{"type":"DEPENDS_ON","target":"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6","evidenceIds":["e3"],"note":"That record states when an archaeology note under Articles 5.4.8 and 5.4.12 is required before an application for urban-planning acts."}],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Immovable Heritage Decree Article 5.4.2 (archaeology note before an application for a permit to subdivide land)","sourceId":"flemish-heritage-decree-2013","evidenceIds":["e4"],"note":"No proposition on this obligation was found."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.1, Art. 5.4.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version of Art. 5.4.1 of the Immovable Heritage Decree carries the end date 2999-12-31. That is a placeholder: the publisher marks the end as a date still to be set by the Flemish Government. A successor version is archived with the placeholder start 3000-01-01 and has not commenced. The other quoted articles show no end date. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e2e91c92-d952-4ca1-a236-00b305854907

- inputSha256: `23a3b9b9ace320efdbf7e37cd15bf48298682be7aa016ed8e49046e1b6f5bf36`
- dependencyDigests: `{}`
- passages: flemish-foreign-workers-government-decree-2018/p-e58c01e2e1c031e2bb117e28 (context), flemish-foreign-workers-government-decree-2018/p-5dd8a2366ca09cea18fa150a (cited), flemish-foreign-workers-government-decree-2018/p-203c8bd2208d55c4e00a2641 (context), flemish-foreign-workers-amendment-2025-11-28/p-3a330f3ce496a8f0b1f1cbf7 (context), flemish-foreign-workers-amendment-2025-11-28/p-f3bd110eb5969adf722977c0 (cited), flemish-foreign-workers-amendment-2025-11-28/p-019cd8e06bc0c52c2d6def8e (context), flemish-foreign-workers-amendment-2025-11-28/p-e4fd009243bcdce0d73b5304 (context), flemish-foreign-workers-amendment-2025-11-28/p-88847a971819fdff33d935a8 (cited), flemish-foreign-workers-amendment-2025-11-28/p-616c26cb9ca9badcb08aaee4 (cited), flemish-foreign-workers-amendment-2025-11-28/p-1cb06ef3ec676e4edf2e9a00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2e91c92-d952-4ca1-a236-00b305854907","kind":"reference","title":"Discretionary refusal grounds for a Flemish work authorisation from 1 January 2026, including chain-liability sanctions in the last three years and a workforce over 80% on fixed-duration permits","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-5dd8a2366ca09cea18fa150a","versionId":"1535530","versionStart":"2026-01-01","quote":"§ 2. De toelating tot arbeid kan geweigerd worden als:"},{"id":"e2","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-5dd8a2366ca09cea18fa150a","versionId":"1535530","versionStart":"2026-01-01","quote":"1° tegen de werkgever, de gastentiteit, of hun bestuurders of tegen de mandataris gedurende drie jaar voor de aanvraag een sanctie uitgesproken is op grond van een van de volgende bepalingen:"},{"id":"e3","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-5dd8a2366ca09cea18fa150a","versionId":"1535530","versionStart":"2026-01-01","quote":"a) artikel 12/1, §1, artikel 12/3, §1, of artikel 12/4 van de wet van 30 april 1999;"},{"id":"e4","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-5dd8a2366ca09cea18fa150a","versionId":"1535530","versionStart":"2026-01-01","quote":"3° de werkgever, de gastentiteit of diens bestuurders in staat van faillissement of van kennelijk onvermogen verkeren, het voorwerp uitmaken van een procedure tot faillietverklaring, of de voorbije vijf jaar failliet zijn verklaard, of een gerechtelijke reorganisatie hebben aangevraagd of verkregen;"},{"id":"e5","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-5dd8a2366ca09cea18fa150a","versionId":"1535530","versionStart":"2026-01-01","quote":"9° de onderneming waarin buitenlandse werknemers zullen worden tewerkgesteld, minder dan drie jaar geleden is opgericht of geen personeelsleden in dienst heeft;"},{"id":"e6","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-5dd8a2366ca09cea18fa150a","versionId":"1535530","versionStart":"2026-01-01","quote":"10° het personeelsbestand van de onderneming of de gastentiteit voor meer dan 80% bestaat uit buitenlandse arbeidskrachten met een toelating tot arbeid van bepaalde duur."},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-5dd8a2366ca09cea18fa150a","versionId":"1535530","versionStart":"2026-01-01","quote":"houdt het personeelslid van de bevoegde overheid dat conform artikel 2, §4, is aangewezen rekening met de specifieke omstandigheden die eigen zijn aan de aanvraag, de belangen van de buitenlandse werknemer, het economische belang van de werkgever en het evenredigheidsbeginsel."},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-f3bd110eb5969adf722977c0","versionId":"1535455","versionStart":"2026-01-01","quote":"“10° het personeelsbestand van de onderneming of de gastentiteit voor meer dan 80% bestaat uit buitenlandse arbeidskrachten met een toelating tot arbeid van bepaalde duur.”;"},{"id":"e9","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-f3bd110eb5969adf722977c0","versionId":"1535455","versionStart":"2026-01-01","quote":"3° in het derde lid wordt de zinsnede “eerste lid, 7° tot en met 9°” vervangen door de zinsnede “eerste lid, 1°, e) en f), en 7° tot en met 10°”."},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-5dd8a2366ca09cea18fa150a","versionId":"1535530","versionStart":"2026-01-01","quote":"De weigeringsgronden, vermeld in het eerste lid, 1°, e) en f), en 7° tot en met 10°, zijn niet van toepassing op de aanvragen van personen als vermeld in artikel 17, eerste lid, 3°, 6°, 7°, 8° en 18°"},{"id":"e11","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-88847a971819fdff33d935a8","versionId":"1535469","versionStart":"2026-01-01","quote":"De aanvragen voor een toelating tot arbeid die zijn ingediend uiterlijk op 31 december 2025, worden beoordeeld conform de bepalingen van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, zoals van kracht vóór 1 januari 2026."},{"id":"e12","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-616c26cb9ca9badcb08aaee4","versionId":"1535470","versionStart":"2026-01-01","quote":"Dit besluit treedt in werking op 1 januari 2026, met uitzondering van de artikelen 9, 13 en 15, die in werking treden op een datum die de Vlaamse minister, bevoegd voor werk, bepaalt."}],"actor":{"text":"The competent Flemish authority; employer, host entity, their directors or the mandatary applying for a work authorisation.","evidenceIds":["e1","e2"]},"action":{"text":"May refuse the authorisation on listed grounds, including a sanction in the three years before the application under the Act's arts. 12/1, §1, 12/3, §1 or 12/4 (chain liability), social or penal code provisions, false data in an earlier application, bankruptcy or judicial reorganisation in five years, poor creditworthiness, an undertaking younger than three years or without staff, or a workforce over 80% foreign workers on fixed-duration authorisations.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The authority weighs the specific circumstances, the worker's interests, the employer's economic interest and proportionality.","evidenceIds":["e7"]}],"exceptions":[{"text":"Grounds 1° e) and f) and 7° to 10° do not apply to Blue Card, researchers, ICT, trainees, art. 17 18° categories and seasonal workers.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Grounds 1° and 2° were replaced and ground 10° added by the decree of 28 November 2025 (art. 2), from 1 January 2026.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"Three-year look-back for sanctions and false data; five years for bankruptcy; undertaking younger than three years; workforce share above 80%.","evidenceIds":["e2","e4","e5","e6"]}],"limitations":["Research package rq-eb7cff99f1b4eef8fbf4409ebd2bfd0c; Flemish government decree of 7 December 2018 implementing the Act of 30 April 1999 on the employment of foreign workers (Codex Vlaanderen consolidated), art. 12, §2 (version 1535530 from 1 January 2026), as amended by the decree of 28 November 2025, art. 2 (package rq-df147e9c9afa25f710978510a2129f26).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","Shows why a chain-liability sanction matters beyond the fine: it may block future work authorisations. Discretionary; not a rule for Flie.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"],"note":"Entry into force of the decree of 28 November 2025 (Art. 17), which gave Art. 12, § 2 this wording. Applications submitted on or before 31 December 2025 are assessed under the rules in force before 1 January 2026 (Art. 16 of that decree). An earlier version applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e71445b9-af84-4c09-9ae4-c15bd8e10b55

- inputSha256: `985774b6396153b57ab86a4f7f2848f68cfac9c17c4a8e04072b25363bfbf84c`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-e9d4aeeb7ed97f6b3cb0abf3 (context), flemish-permit-government-decree-2015/p-f557f7927952477a820f99d1 (cited), flemish-permit-government-decree-2015/p-81c2018e44b3984f06aef2b6 (cited), flemish-permit-government-decree-2015/p-c3040c02631e916e074d3926 (context), flemish-permit-government-decree-2015/p-4e0dd9aecb5b28667edcfedc (cited), flemish-permit-government-decree-2015/p-ab40dc4ddc8542fac3ccfc71 (cited), flemish-permit-government-decree-2015/p-a8c25c42ecce0d3880804f7f (context), flemish-permit-government-decree-2015/p-dbe8113a54c3387f35d8d2f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e71445b9-af84-4c09-9ae4-c15bd8e10b55","kind":"obligation","title":"Omgevingsvergunningsbesluit addenda B2 (buildings) and B12 (industrial buildings), version from 1 December 2025: for a building with a reference height above 15 m, and for an industrial building in fire-load class B (350-900 MJ/m²) or C (above 900 MJ/m²), the applicant adds as addendum B34 the fire service (hulpverleningszone) pre-advice with a statement that the application follows it or a description of how its remarks were handled, or declares that the pre-advice was requested more than 45 days ago and has not yet been received","jurisdiction":"BE-VLG","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f557f7927952477a820f99d1","versionId":"1534814","versionStart":"2025-12-01","quote":"De referentiehoogte is de afstand tussen het laagste peil van de weg die brandweerwagens kunnen gebruiken rond het gebouw en het hoogste afgewerkte vloerpeil van het gebouw."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-81c2018e44b3984f06aef2b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Bedraagt de referentiehoogte meer dan 15 meter?"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-81c2018e44b3984f06aef2b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Ik voeg bij mijn aanvraag als addendum B34 het vooradvies van de hulpverleningszone (brandweer) en verklaar dat de aanvraag rekening houdt met de in het vooradvies geformuleerde opmerkingen"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-81c2018e44b3984f06aef2b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Ik verklaar dat ik het vooradvies van de hulpverleningszone (brandweer) meer dan vijfenveertig dagen geleden heb gevraagd en dat ik tot op vandaag nog geen vooradvies heb ontvangen"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ab40dc4ddc8542fac3ccfc71","versionId":"1534814","versionStart":"2025-12-01","quote":"klasse B. De brandbelasting bedraagt tussen 350 MJ/m² en 900 MJ/m².\nklasse C. De brandbelasting bedraagt meer dan 900 MJ/m²."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ab40dc4ddc8542fac3ccfc71","versionId":"1534814","versionStart":"2025-12-01","quote":"Vul hier in hoe u omgaat met de brandwetgeving voor gebouwen klasse B en C"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4e0dd9aecb5b28667edcfedc","versionId":"1534814","versionStart":"2025-12-01","quote":"Voor industriegebouwen is niet de hoogte van het gebouw bepalend, maar wel de brandbelasting per m², uitgedrukt in MJ/m², zoals bepaald in het koninklijk besluit van 7 juli 1994."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-81c2018e44b3984f06aef2b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Ik voeg bij mijn aanvraag als addendum B34 het vooradvies van de hulpverleningszone (brandweer) en een beschrijving van de wijze waarop ik met de geformuleerde opmerkingen ben omgegaan"}],"actor":{"text":"Permit applicant for a building with a reference height above 15 m or an industrial building of fire-load class B or C.","evidenceIds":["e2","e6"]},"action":{"text":"Adds the fire service pre-advice as addendum B34, with either a statement that the application takes its remarks into account or a description of how they were handled, or declares that it was requested more than 45 days ago without answer.","evidenceIds":["e3","e8","e4"]},"conditions":[{"text":"Reference height (from the lowest level of the road usable by fire engines to the highest finished floor level) above 15 m.","evidenceIds":["e1","e2"]},{"text":"Industrial buildings: fire load per m² under the royal decree of 7 July 1994, class B 350-900 MJ/m² or class C above 900 MJ/m².","evidenceIds":["e5","e7"]}],"timing":[{"text":"The declaration option applies when the pre-advice was requested more than 45 days ago.","evidenceIds":["e4"]}],"quantities":[{"text":"15 m reference height; 350 and 900 MJ/m².","evidenceIds":["e2","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","Passages p-f557f7927952477a820f99d1 and p-81c2018e44b3984f06aef2b6 are read as part of addendum B2 (buildings), whose heading is in the preceding passage; p-4e0dd9aecb5b28667edcfedc and p-ab40dc4ddc8542fac3ccfc71 are addendum B12. The fire-safety rules themselves (royal decree of 7 July 1994) were not read.","Relevant to a company that applies for permits as design-and-build contractor; Flie could record that a pre-advice is attached, not assess fire safety.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of the quoted text, which is annex 2 (bijlage 2, the addenda library) of the decree of 27 November 2015; \"Art. 2\" is only the mechanical label of the passage index. An earlier version may have applied before this date. Not verified in the archive: in the live Codex, art. 8 of the ministerial decree of 21 November 2025, which made this version, says that permit applications filed before 1 December 2025 follow the annexes as in force on 30 November 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b

- inputSha256: `3b24c786e12389d8320571ca0d43fe471ac318cd7de325ca03a1c28fdaa22318`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-d8e8a95dbbba338147d70b70 (context), flemish-materials-decree-2011/p-03d61f300d5f95510b8f16e5 (cited), flemish-materials-decree-2011/p-d8bfaa42af3d6895e8bd790d (context), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context), flemish-materials-decree-2011/p-3a06740228cef90a730b76c8 (cited), flemish-materials-decree-2011/p-20488a47ae988cacdc628ca9 (cited), flemish-materials-decree-2011/p-6f5bf045fae89160643411c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b","kind":"obligation","title":"Materials Decree art. 33/10 § 3, fourth paragraph (version from 20 July 2024): the owner of an accessible construction with a risk building year opens its property and makes it accessible so that the asbestos inventory expert can safely draw up a complete asbestos inventory; this right of access must be exercised reasonably and proportionately, and the Flemish government may set further rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-03d61f300d5f95510b8f16e5","versionId":"1510790","versionStart":"2024-07-20","quote":"De eigenaar van een toegankelijke constructie met risicobouwjaar stelt zijn eigendom open en toegankelijk opdat de asbestdeskundige inventarisatie veilig een volledige asbestinventaris kan opmaken."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-03d61f300d5f95510b8f16e5","versionId":"1510790","versionStart":"2024-07-20","quote":"Dit recht van toegang moet uitgeoefend worden op een redelijke en proportionele wijze. De Vlaamse Regering kan hiervoor nadere regels bepalen."},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-3a06740228cef90a730b76c8","versionId":"1548713","versionStart":"2026-08-20","quote":"2° constructie met risicobouwjaar: de constructie met inbegrip van al wat onroerend is geworden door bestemming of incorporatie, met bouwjaar 2000 of ouder"},{"id":"e4","sourceId":"flemish-materials-decree-2011","passageId":"p-20488a47ae988cacdc628ca9","versionId":"1548713","versionStart":"2026-08-20","quote":"Een constructie kan binnen betreden worden als ze minstens bestaat uit een dak dat gedragen wordt door constructie-elementen, en als een mens er normaal in kan staan of lopen;"}],"actor":{"text":"The owner of an accessible construction with a risk building year.","evidenceIds":["e1"]},"action":{"text":"Opens the property and makes it accessible so that the asbestos inventory expert can safely draw up a complete asbestos inventory.","evidenceIds":["e1"]},"conditions":[{"text":"The right of access must be exercised in a reasonable and proportionate manner; the Flemish government may set further rules.","evidenceIds":["e2"]},{"text":"A construction with a risk building year is one built in 2000 or earlier (art. 3 § 2, 2°); it is accessible if it has at least a roof carried by construction elements and a person can normally stand or walk in it (art. 3 § 2, 9°).","evidenceIds":["e3","e4"]}],"limitations":["Split in LR5 from lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc; passages: p-03d61f300d5f95510b8f16e5, p-3a06740228cef90a730b76c8, p-20488a47ae988cacdc628ca9.","Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 33/10 § 3 is shown in its version from 20 July 2024 with no end date; whether it is still in force on 15 December 2026, and any later amendment, was not verified. Art. 3 § 2 is shown in its version from 20 August 2026.","Whether the government has set further rules on access was not verified. A construction company is concerned as owner of its own buildings.","LR5 improvement 2026-12-15: split from the compound record lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc, which two blind Opus initial reviews (run-lr5-opus-w5-9ce7-a and -b, package lp-9ce79074794b7f90bf5e5716) found bundled duties of two actors (the inventory expert and the owner) with different triggers; this record states the owner's access duty with the reasonable-and-proportionate limit. Quotations checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc","evidenceIds":["e1"],"note":"Atomic successor: owner's duty to give safe access for a complete inventory (art. 33/10 § 3, fourth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e1"],"note":"Start of the archived Codex Vlaanderen version of art. 3, which holds the quoted definitions (e3, e4). The access duty itself in art. 33/10 § 3 stands in the quoted version from 20 July 2024 (e1); whether the definitions read the same before 20 August 2026 was not established."},"applicationUntil":{"status":"UNKNOWN","note":"Not verified in the archive: the live Codex Vlaanderen shows that the decree of 13 November 2026 (Belgian Official Gazette 14 December 2026, in force 24 December 2026) changes this rule from 24 December 2026. Art. 4 replaces the definition of an accessible construction: at least a roof, roof frame and/or ceiling on at least one support, and a height of 1.75 m. Art. 18 extends the access duty to the adapted asbestos inventory. That decree is not archived, so no end date is recorded; the scope as worded here should not be used from 24 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665

- inputSha256: `3c6b5ed5d1427ea9c2208c5e02077adc577fac649af27bdc3b7405e6c50bb506`
- dependencyDigests: `{"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6": "d414aa6ac602e29d4d8eebbdccf66f7298f9ed04f2718e106393330b9586dddf"}`
- passages: flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-decree-2013/p-1d887400c37a314050e1a07d (cited), flemish-heritage-decree-2013/p-e262affa7c0a5adcb7319a23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665","kind":"exception","title":"Immovable Heritage Decree art. 5.4.1, fifth paragraph (version from 1 January 2023): the applicant for an environmental permit for urban-planning acts may submit an archaeology note that was already acknowledged if the application concerns the same parcel or parcels and the soil intervention of the works matches the one described in that note; if that note imposed an archaeological excavation, it must have been carried out and an archaeology report delivered to the agency","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen kan een archeologienota waarvan al akte is genomen indienen als de aanvraag betrekking heeft op hetzelfde perceel of dezelfde percelen en als de ingreep in de bodem van de te vergunnen werken overeenkomt met de ingreep in de bodem van de vergunningsplichtige werkzaamheden die in de archeologienota waarvan akte is genomen zijn omschreven."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"Als er in de archeologienota een archeologische opgraving werd opgelegd, moet deze zijn uitgevoerd en moet daarover een archeologierapport aan het agentschap zijn bezorgd."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"In het geval dat er gebruik is gemaakt van onderafdeling 7 van deze afdeling, moet de nota waarvan akte is genomen zijn uitgevoerd. Als er in de nota een archeologische opgraving wordt opgelegd, moet daarover een archeologierapport aan het agentschap zijn bezorgd."}],"actor":{"text":"The applicant for an environmental permit for urban-planning acts (aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen).","evidenceIds":["e1"]},"action":{"text":"May submit an archaeology note of which acknowledgement has already been taken (archeologienota waarvan al akte is genomen) instead of a new one.","evidenceIds":["e1"]},"conditions":[{"text":"The application concerns the same parcel or the same parcels AND the soil intervention of the works to be permitted corresponds to the soil intervention of the permit-bound works described in the acknowledged note.","evidenceIds":["e1"]},{"text":"If the acknowledged note imposed an archaeological excavation, the excavation must have been carried out and an archaeology report on it must have been delivered to the agency.","evidenceIds":["e2"]},{"text":"If subsection 7 of this section was used, the acknowledged 'nota' must have been carried out, and if that nota imposes an archaeological excavation, an archaeology report on it must have been delivered to the agency.","evidenceIds":["e3"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability: the Codex Vlaanderen version dates of each quoted passage were added by legal-review.py fill; whether the quoted version is the one in force on a given date, and any later amendment, was not verified.","Version read: art. 5.4.1 in the Codex version from 1 January 2023 (version 1455665, publisher end 2999-12-31). The future version with publisher start 3000-01-01 (p-cf818ff501e3fafd31dd7e68) has the same fifth paragraph word for word (checked line by line); its commencement is unknown.","Negative scenario: the earlier acknowledged note covered a smaller soil intervention than the works now applied for, or other parcels; the condition of the first sentence is not met and this paragraph does not allow its reuse.","In the archived Codex structure (legal-sources/flemish-heritage-decree-2013.json, table of contents of Hoofdstuk 5, Afdeling 4) 'onderafdeling 7 van deze afdeling' is 'Onderafdeling 7 Procedure bij de onmogelijkheid of de onwenselijkheid om voorafgaand aan het aanvragen van de vergunning een archeologisch vooronderzoek met ingreep in de bodem uit te voeren' and comprises arts. 5.4.12 to 5.4.19 (the 'nota' procedure where preliminary research with soil intervention before the application is impossible or undesirable). The text sets no time limit on how old the acknowledged note may be.","Exceptions checked in arts. 5.4.1 to 5.4.4, 5.4.9 and 5.4.17 of the Decree: none found that limit this possibility. The parallel rule for subdivision permits is in art. 5.4.2 and is not covered here. The duty to draw up a note in the first place, and its exemptions, are in lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6.","Relevance (inference): a contractor working for a client on a phased project may see a note reused; Flie could record the acknowledged note's reference per site as company-entered data.","LR5 improvement 2026-12-11: the paragraph locator was corrected from the fourth to the fifth paragraph of art. 5.4.1 (the paragraphs are separated by blank lines in the archived text: third = the nine exemptions, as 'In het derde lid wordt verstaan' confirms; fourth = 'De Vlaamse Regering kan de nadere regels voor deze vrijstellingen bepalen.'; fifth = this reuse rule; sixth = the definition); the composition of subsection 7 (arts. 5.4.12 to 5.4.19) was confirmed from the archived Codex structure; an EXCEPTION_TO relationship to the duty in lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6 (same article and version) was added.","No executable rule, eligibility determination or government submission. Research proposition, not reviewed; not legal advice. Empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6","evidenceIds":["e1"],"note":"Art. 5.4.1, fifth paragraph (same version 1455665) lets the applicant submit an archaeology note 'waarvan al akte is genomen' instead of drawing up and notifying a new note under the first paragraph, when the parcels and the soil intervention match."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version of Art. 5.4.1 of the Immovable Heritage Decree carries the end date 2999-12-31. That is a placeholder: the publisher marks the end as a date still to be set by the Flemish Government. A successor version is archived with the placeholder start 3000-01-01 and has not commenced. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7

- inputSha256: `60778896cfe885f3bc4ebe1325f9ee0dea051cad77bcc0b638f55211997ffb99`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (context), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (context), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (cited), flemish-vlarem-ii-1995/p-8841802ee237c48a06bbc856 (context), flemish-vlarem-ii-1995/p-3b02e6b8ff43423a5e982793 (cited), flemish-vlarem-ii-1995/p-4574510b363dd9071d29964f (cited), flemish-vlarem-ii-1995/p-04422146e65b6097f298c58c (context), flemish-vlarem-ii-1995/p-6dcc8da2eb557b61ef05032b (cited), flemish-vlarem-ii-1995/p-4c4111dd0b48a358102b8586 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (cited), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (cited), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (context), flemish-vlarem-ii-1995/p-05f5d7c050d8ee6026d81f8c (cited), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-1ceb0f7949bf00cb15f622ca (context), flemish-vlarem-ii-1995/p-da0278e595518f6e219a7467 (cited), flemish-vlarem-ii-1995/p-27f82285e1fd336095734bd5 (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-54a5bd2554a78bdd0e7f0b1c (context), flemish-vlarem-ii-1995/p-afcaf3bf92bf3bfb83e0bbef (context), flemish-vlarem-ii-1995/p-36009889948c072c96281874 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7","kind":"obligation","title":"VLAREM II art. 5.6.1.2.5 §§ 3, 5, 6 and 8 (version from 1 January 2025; section 5.6.1, rubric 6.4 storage of flammable liquids ('brandbare vloeistoffen'), underground tanks placed in a pit): the pit is built according to annex 5.17.6 or an equivalent code of good practice accepted by an expert, its walls do not touch party walls, it serves no other purpose and only the pipes of its tanks pass through it, a free space of at least 50 cm surrounds a tank of more than 2,000 l, and a prefabricated concrete cylinder with a single-walled metal tank is allowed only for flammable liquids for heating buildings up to 5,300 l built to an accepted prototype; the construction and installation rules do not apply to existing tanks (art. 5.6.1.2.11) or to tanks first classified on 1 June 2015 (art. 5.6.1.2.12)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4875976d2ba53a0357235c5","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b02e6b8ff43423a5e982793","versionStart":"2025-01-01","quote":"§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Enkel de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4574510b363dd9071d29964f","versionStart":"2025-01-01","quote":"§6. Als de houder een inhoud heeft die groter is dan 2000 l is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6dcc8da2eb557b61ef05032b","versionStart":"2025-01-01","quote":"§8. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05f5d7c050d8ee6026d81f8c","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da0278e595518f6e219a7467","versionStart":"2017-02-23","quote":"De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9fb10f1e3e08219f3e41c81","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.1. (vanaf 2015-06-01)"},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36009889948c072c96281874","versionStart":"2017-02-23","quote":"BIJLAGE 5.17.6. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a storage of flammable liquids ('brandbare vloeistoffen') classified under rubric 6.4 in an underground tank placed in a pit (groeve) (section 5.6.1).","evidenceIds":["e6","e2"]},"action":{"text":"Builds the pit according to annex 5.17.6 without its walls touching party walls, uses it only to house the tanks and lets only the pipes needed to operate those tanks pass through it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A tank with a capacity above 2,000 l has a free space of at least 50 cm around it so it can be inspected.","evidenceIds":["e4"]},{"text":"A prefabricated construction of a concrete cylindrical tank containing a single-walled metal tank is allowed only for flammable liquids intended for heating buildings, up to 5,300 l water capacity, if both parts are built to a prototype accepted by an environmental expert for gas or dangerous-substance tanks or a competent expert.","evidenceIds":["e5"]}],"exceptions":[{"text":"Instead of following annex 5.17.6, the pit may be built according to any other equivalent code of good practice accepted by an environmental expert recognised in the discipline of containers for gases or hazardous substances or by a competent expert (annex 5.17.6, point 7).","evidenceIds":["e16"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, on quays or in railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2; the second paragraph brings back stores in such places meant for regular short-term storage).","evidenceIds":["e7"]},{"text":"The distance and ban rules and the provisions of the section on the construction and installation of the tanks, their pipes and filling point do not apply to existing tanks: tanks permitted on 1 January 1993 (or with a renewal application then pending), in use on 1 September 1991 without classification under the General Regulation for Labour Protection, or notified before 1 July 1993 (art. 5.6.1.2.11 §§ 1-2). A replacement tank meets all rules of the decree except the separation distances (§ 6).","evidenceIds":["e8","e9","e10","e11","e12","e13"]},{"text":"Underground tanks of flammable liquids not classified before 1 June 2015 and classified from that date in rubric 6.4 are exempt from the distance and ban rules, the separation distances and the provisions on the construction and installation of the tanks, pipes, filling point and filling place (art. 5.6.1.2.12 § 1); a replacement tank meets all rules of the section except the distance and ban rules and the separation distances (§ 4).","evidenceIds":["e14","e15"]}],"timing":[{"text":"Article versions from 1 January 2025 (arts. 5.6.1.2.5, 5.6.1.2.11 and 5.6.1.2.12).","evidenceIds":["e1","e12","e14"]}],"quantities":[{"text":"Free space at least 50 cm for tanks above 2,000 l; prefab heating-fuel construction at most 5,300 l.","evidenceIds":["e4","e5"]}],"limitations":["Split from lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2 (LR5 improvement 2026-12-15), which joined this article with art. 5.17.4.2.5 (rubric 17 dangerous liquids); the regimes have different scope articles, existing-tank definitions and wording, and are now separate records. Sibling successor: lk-0b77502a-857e-4527-bca9-97f3298afdb3.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.5, 5.6.1.2.11 and 5.6.1.2.12 are shown in the version 'vanaf 2025-01-01', and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still lists them from that date; force rests on that consolidation, and the Official Gazette amending decree was not read.","Which regime applies to a depot tank depends on its classification and CLP labelling: section 5.6.1 covers 'brandbare vloeistoffen' of rubric 6.4 (liquids without a CLP hazard pictogram, or liquid fuels without GHS02, each with a flash point above 60 °C up to 250 °C), section 5.17.4 dangerous liquids of rubric 17 (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); the environmental permit may set other or additional conditions.","Annex 5.17.6 itself (materials, stability, water- and liquid-tightness, filling) is proposed in lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7; only its point 7 is quoted here. Art. 5.6.1.2.5 §§ 1, 2, 4 and 7 (manufacture and identification plate, permanent leak detection, facilities at the lowest point of the pit, measures against vehicles and loads over the pit) were read and are not claimed here. Art. 5.6.1.2.11 §§ 3-5 (first general inspection and later equipment of existing tanks) and art. 5.6.1.2.12 §§ 2-3 and 5-6 were read and are not claimed. Art. 3.1.1 § 5 (siting rules and the CLP adaptation) was not analysed for these pit rules.","LR5 improvement 2026-12-15: the existing-tank exception (art. 5.6.1.2.11 §§ 1-2 and 6), the exemption for tanks first classified on 1 June 2015 (art. 5.6.1.2.12 §§ 1 and 4), the scope article 5.6.1.1.1 with its transport exclusion and the equivalent-code option of annex 5.17.6, point 7, were added, which the original lacked.","For Flie: a store or asset record could show these pit rules as an office reminder; Flie does not classify a tank or decide that it is existing or compliant.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Successor for art. 5.6.1.2.5 (rubric 6.4) of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e17","e18","e19","e20","e22"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.2.5, Art. 5.6.1.2.11, Art. 5.6.1.2.12, Art. 5.6.1.1.1 and annex 5.17.6 (from 23 February 2017). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-015ae90d-efaf-4c9a-a7e2-05767200d01d

- inputSha256: `8e80adb12047d3c24bcf1e067df8efdc392086606f5931e63c4c2bd436277ab7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (cited), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (cited), flemish-vlarem-ii-1995/p-c26f9bfb08b51290131f44b3 (context), flemish-vlarem-ii-1995/p-a209d0c092ca5b2359008444 (cited), flemish-vlarem-ii-1995/p-ea87a60c85f77c79822a97e0 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-015ae90d-efaf-4c9a-a7e2-05767200d01d","kind":"obligation","title":"VLAREM II art. 5.17.4.1.5, § 2 (stores of dangerous solids and liquids, rubric 17, section 5.17.4): where products with different hazard pictograms are stored, the store is divided into compartments under annex 5.17.1, marked by walls, safety screens, floor markings, chains or fixed barriers at 1 m height; all CLP hazard pictograms count, but for liquid fuels only GHS02 (art. 5.17.4.1.2, § 1); not for short-term storage linked to transport","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34afae6c34865232b4f3d09c","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.5. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a209d0c092ca5b2359008444","versionStart":"2015-06-01","quote":"§2. Als in de inrichting diverse producten, die gekenmerkt worden door verschillende gevarenpictogrammen, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten volgens bijlage 5.17.1."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a209d0c092ca5b2359008444","versionStart":"2015-06-01","quote":"Deze compartimenten worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-256c0827eccaf30608e03f3f","versionStart":"2015-06-01","quote":"§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-256c0827eccaf30608e03f3f","versionStart":"2015-06-01","quote":"Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34afae6c34865232b4f3d09c","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.5. (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous solids or liquids classified under rubric 17 (section 5.17.4); the article is worded passively.","evidenceIds":["e1","e5"]},"action":{"text":"Divides the store into compartments under annex 5.17.1 and marks them by walls, safety screens, floor markings, chains or fixed barriers at 1 m height.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids.","evidenceIds":["e1"]},{"text":"Applies where the installation stores several products characterised by different hazard pictograms.","evidenceIds":["e5"]},{"text":"For this section all hazard pictograms under the CLP Regulation that characterise a dangerous product are taken into account; for liquid fuels only pictogram GHS02 is taken into account.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the regulation; stores in ports, along quays or in railway yards intended for regular short-term storage of such products are subject to it.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Article version recorded as in force from 1 June 2015.","evidenceIds":["e4"]}],"quantities":[{"text":"Barrier height 1 m.","evidenceIds":["e6"]}],"limitations":["Split in LR5 from lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa; passages: p-a209d0c092ca5b2359008444 (§ 2), p-34afae6c34865232b4f3d09c (heading), p-256c0827eccaf30608e03f3f (art. 5.17.4.1.2, § 1), p-bed215324516fc36b4f4ceb3 (art. 5.17.4.1.1), p-87ff9921f54b4ffc71c6d2eb (art. 5.17.4.1.2, § 2).","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited version of art. 5.17.4.1.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Annex 5.17.1 table D (solids and liquids) is proposed in lk-b6173ff4-186b-4592-96d9-35ee09030624 (P1-080); phase 2 checked it against the readable Codex article version of the annex (flemish-vlarem-ii-annex-5-17-1-2015-06-01, p-ed5043d2ae17b4de0d109a53 and p-89118c2d3f09955af212ff02) and found the same text. The precedence scheme of table D is 'niet opgenomen' (not included) in Codex itself and cannot be read from the archive; only the Official Gazette original of the amending decree would hold it.","Transitional rules: art. 5.17.4.1.5 has no transitional provision of its own in the archive. The existing-tank rules of arts. 5.17.4.2.11, § 3 and 5.17.4.3.19, § 3 (distance and prohibition rules and the provisions on construction and installation of tanks, pipes and filling point do not apply to existing tanks) concern tanks; whether they reach this article was not determined and stays unknown.","LR5 improvement 2026-12-15: split from the compound record lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found bundled the separately amendable duties of art. 5.17.4.1.5, §§ 1 to 4 and omitted the scope and exclusions of arts. 5.17.4.1.1 and 5.17.4.1.2; this record states § 2 (compartments by hazard pictogram) with the pictogram rule of art. 5.17.4.1.2, § 1. Quotations re-checked against the archived text. The original keeps its text and history.","For Flie: Flie can at most record the storage, the classification typed by the office and related documents and show this condition as advice; it must not decide that a storage complies.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa","evidenceIds":["e5"],"note":"Atomic successor: art. 5.17.4.1.5, § 2 (compartments)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e9","e10","e11","e12"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.17.4.1.1, Art. 5.17.4.1.2, Art. 5.17.4.1.5. An earlier version may have applied before this date. Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e12) required the stricter rules only from 1 June 2016; art. 5.17.4.1.5 is not among the provisions deferred to 1 June 2018. Those dates have passed; whether this rule was stricter for a given store was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0398cacc-5802-4960-892e-c7904b2fd767

- inputSha256: `6e016049d2a31e85330f7ef0b70f079d061cc353078a732e96ccd6f69f809d3b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-69c9171ee3be925de3a9e07f (context), flemish-vlarem-ii-1995/p-2ee4d8bf7903dc8d94b6c228 (cited), flemish-vlarem-ii-1995/p-46f5e9aff12824bf6d02c9a3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c525909571ee7bfdc470342a (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-985fa7d4b55774326772a1a2 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-ddebabbc71ca22780cc9e971 (context), flemish-environment-amendment-decree-2016-03-18/p-3abe304f654858d6ce29ce60 (context), flemish-environment-amendment-decree-2016-03-18/p-c64b5ac118af55eea836fa9c (cited), flemish-environment-amendment-decree-2016-03-18/p-fcde34624d7485c895369928 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0398cacc-5802-4960-892e-c7904b2fd767","kind":"prohibition","title":"VLAREM II art. 5.17.4.3.18, first to third and fifth paragraphs and the first two sentences of the fourth (above-ground fixed tanks for dangerous liquids, version from 1 January 2025): filling, or having filled, a tank whose filling pipe carries a red label or no label is prohibited, and after a red label the operator takes the measures in the certificate and has the installation inspected again; a green-labelled tank may be filled and operated; an orange-labelled tank may still be filled and operated during a transition period of at most six months from the first of the month after the month on the label, a new inspection is due before it ends, the orange label is given only once for the same defects, and the expert or technician may exceptionally extend the period for measures that cannot be done in six months, setting measures and terms in writing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.18. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"Houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.17.4.3.17, mogen worden gevuld, bijgevuld en geëxploiteerd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.3.17, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ee4d8bf7903dc8d94b6c228","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.18. (vanaf 2025-01-01)"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-985fa7d4b55774326772a1a2","quote":"Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen."},{"id":"e14","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-c64b5ac118af55eea836fa9c","versionStart":"2016-09-05","quote":"ART 75. (vanaf 2016-09-05)\nIn artikel 5.17.4.3.18, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht :"},{"id":"e15","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-c64b5ac118af55eea836fa9c","versionStart":"2016-09-05","quote":"Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken"},{"id":"e16","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-c64b5ac118af55eea836fa9c","versionStart":"2016-09-05","quote":"In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd."}],"actor":{"text":"Anyone who fills a tank or has it filled (operator, supplier or other); the operator for the measures after a red label.","evidenceIds":["e8","e9","e10"]},"action":{"text":"Does not fill, and does not have filled, a tank whose filling pipe carries a red sticker or plate or carries none.","evidenceIds":["e8","e9"]},"conditions":[{"text":"A tank with a green sticker or plate may be filled, topped up and operated.","evidenceIds":["e2"]}],"exceptions":[{"text":"An orange-labelled tank may still be filled, topped up and operated during a transition period of at most six months, starting on the first of the month after the month on the label; a new inspection is made before the period ends; an orange label is given only once for the same defects, and defects not remedied at the end of the period lead to a red label.","evidenceIds":["e3","e4","e5","e7"]},{"text":"By way of derogation, the expert or approved technician may exceptionally extend the six-month period for measures that cannot be carried out within six months; the measures and terms are then set in writing.","evidenceIds":["e6"]}],"timing":[{"text":"After a red label the operator takes all necessary measures under the certificate to restore the installation, after which it is inspected again.","evidenceIds":["e10"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Orange transition period: at most six months, from the first of the month after the month on the label, unless exceptionally extended in writing.","evidenceIds":["e3","e4","e6"]}],"limitations":["Force: the Codex Vlaanderen consolidation on 9 December 2026 showed these versions (from 1 January 2025) as current; the Official Gazette amending decrees were not read, and force on 11 December 2026 was not re-verified.","Scope: subsection 5.17.4.3 (above-ground tanks) of section 5.17.4, which applies to rubric 17 installations for dangerous solids or liquids (scope stated in lk-0790c314-d81f-4c19-b221-5fb807f4d6c4; for liquid fuels only those with GHS02 count). Existing tanks: art. 5.17.4.3.19 (lk-086af440-e408-4a13-8f52-ca988674ed96) and art. 5.17.4.3.20 (lk-c298397c-af4b-403b-893c-45e3b019ec27) set first-inspection dates and then apply these articles. Underground tanks have their own articles in subsection 5.17.4.2.","Read and not quoted here: the expert's follow-up of the measures and decision on more frequent interim checks during an extended period (third paragraph); the red-label report (fourth paragraph, last sentence) is stated in lk-9681c676-b22c-49f5-af7f-06c5a89f0b18.","Negative scenario: filling a tank with an orange label in the fourth month after the label month is allowed; filling it after the six months (or after an extension in writing has ended) without a new green label is not.","For Flie: an orange or red label recorded by the office could be shown as advice; Flie must not claim that a tank may be filled or block a worker.","LR5 improvement 2026-12-11: split from lk-9ade937a-2bd6-4335-a24d-b09763fd62d7; the 'at most six months' claim now carries the start date, the one-off nature, the new inspection and the written extension, which the original left out.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9ade937a-2bd6-4335-a24d-b09763fd62d7","evidenceIds":["e1","e3","e8","e9"],"note":"Filling part of the compound record; e1, e3, e8 and e9 repeat the original's e14 to e17."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e11","e12","e13","e14","e15","e16"],"note":"Start of the latest quoted wording: art. 75 of the decree of 18 March 2016 added the one-off nature of the orange label, its possible extension and the red label at the end of the period from 5 September 2016 (e14, e15, e16). The other quoted sentences, such as the ban on filling after a red label (e13), apply from 1 June 2015 under the Flemish Government decree of 16 May 2014 (e12). The archived Codex version of Art. 5.17.4.3.18 starts on 1 January 2025 (e11), but its quoted sentences read the same as in those decrees."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2

- inputSha256: `133440a6c9fb9b433ac2234b79ddc7d68aaab590ef8c8a8d19721fc146858cd5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-1c05e27222905a508a4cacee (context), flemish-vlarem-ii-1995/p-5ffa5b5d16b5b38545c5541f (cited), flemish-vlarem-ii-1995/p-377c0826076a7dc89276e34f (cited), flemish-vlarem-ii-1995/p-ff2e23733695354c79573c96 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2","kind":"obligation","title":"VLAREM II art. 5.17.4.1.14, § 1 (stores of dangerous solids and liquids, rubric 17, section 5.17.4): before repairs or internal inspections of a tank that has contained group 1 dangerous liquids, the installation has a procedure approved (geviseerd) by the operator or its appointee under which the tank is cleaned by a method giving sufficient safeguards for fire and explosion protection and for environmental protection; not for short-term storage linked to transport","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ffa5b5d16b5b38545c5541f","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.14. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-377c0826076a7dc89276e34f","versionStart":"2015-06-01","quote":"§1. Vooraleer aan een houder die gevaarlijke vloeistoffen van groep 1 heeft bevat herstellingen of inwendige onderzoeken uit te voeren, beschikt de inrichting over een procedure die door de exploitant of zijn aangestelde werd geviseerd om dergelijke werkzaamheden uit te voeren."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-377c0826076a7dc89276e34f","versionStart":"2015-06-01","quote":"De procedure houdt in dat de houder moet worden gereinigd volgens een reinigingsmethode die zowel op gebied van brand- en explosiebeveiliging, als op gebied van milieubescherming voldoende waarborgen biedt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ffa5b5d16b5b38545c5541f","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.14. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous solids or liquids classified under rubric 17 (section 5.17.4).","evidenceIds":["e1","e5"]},"action":{"text":"Has a procedure, approved by the operator or its appointee, for repairs or internal inspections of tanks that have contained group 1 liquids, requiring cleaning of the tank by a method that gives sufficient fire, explosion and environmental safeguards.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids.","evidenceIds":["e1"]},{"text":"Applies before repairs or internal inspections of a tank that has contained group 1 dangerous liquids.","evidenceIds":["e5"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the regulation; stores in ports, along quays or in railway yards intended for regular short-term storage of such products are subject to it.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The procedure exists before repairs or internal inspections start; article version recorded as in force from 1 June 2015.","evidenceIds":["e5","e4"]}],"limitations":["Split in LR5 from lk-deb5acad-1ee4-4256-906a-17370f0b9c32; passages: p-377c0826076a7dc89276e34f (§ 1), p-5ffa5b5d16b5b38545c5541f (heading), p-bed215324516fc36b4f4ceb3 (art. 5.17.4.1.1), p-87ff9921f54b4ffc71c6d2eb (art. 5.17.4.1.2, § 2).","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.4.1.14, 5.17.4.1.19 and 5.17.4.1.20 (from 1 June 2015) and annex 5.17.2 (from 1 January 2025) as current, with no later or future version; the Official Gazette amending decrees were not read.","Group 1 liquids are flammable liquids with a flash point below 55 °C (art. 1.1.2, not quoted here); for diesel (group 2) the rule does not apply on its wording.","Parallel rule for rubric 6.4 liquid fuels: P1-077 proposition on art. 5.6.1.1.12-5.6.1.1.13 (lk-1552a91d-9974-4626-a675-616905e223b6); not a duplicate, as the scope differs.","Transitional rules: the existing-tank rules of arts. 5.17.4.2.11, § 3 and 5.17.4.3.19, § 3 exclude only the distance and prohibition rules and the provisions on construction and installation of tanks, pipes and filling point; whether they reach this duty was not determined and stays unknown.","LR5 improvement 2026-12-15: split from the compound record lk-deb5acad-1ee4-4256-906a-17370f0b9c32, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found combined art. 5.17.4.1.14, §§ 1 and 2, arts. 5.17.4.1.19 and 5.17.4.1.20 and annex 5.17.2, with prohibitions and annex rules filed as conditions; this record states § 1 (cleaning procedure), with the scope of art. 5.17.4.1.1 and the transport exclusion of art. 5.17.4.1.2, § 2. Quotations re-checked against the archived text. The original keeps its text and history.","For Flie: a contractor that cleans, repairs or places tanks for customers could keep the customer's approved procedure, certificates and the standard used on the work order as documents; Flie must not approve procedures or decide compliance.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-deb5acad-1ee4-4256-906a-17370f0b9c32","evidenceIds":["e5"],"note":"Atomic successor: art. 5.17.4.1.14, § 1 (cleaning procedure before repair or internal inspection)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e7","e8","e9","e10"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.17.4.1.1, Art. 5.17.4.1.2, Art. 5.17.4.1.14. An earlier version may have applied before this date. Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e10) required the stricter rules only from 1 June 2016; art. 5.17.4.1.14 is not among the provisions deferred to 1 June 2018. Those dates have passed; whether this rule was stricter for a given store was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-577e1d4283865f6b31f4876b (context by lk-afed83d9-3278-40ef-8ee9-103813d51abc, lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687, lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937)

```text
§ 3. Indien verwarming, koeling en/of warmwatervoorziening door dezelfde installatie worden verzorgd, moeten de energiekosten voor die installatie worden verdeeld in energiekosten voor verwarming, energiekosten voor koeling en energiekosten voor warmwatervoorziening. Afhankelijk van de beschikbare meetapparaten moet deze verdeling gebeuren op één van volgende manieren:
1° Indien er afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van deze gemeenschappelijke installatie, die toelaten de geleverde hoeveelheid thermische energie per voorziening te kennen, namelijk voor verwarming, koeling en/of warmwatervoorziening, worden de energiekosten per voorziening verdeeld in verhouding met deze geleverde hoeveelheden thermische energie.
2° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, maar er wel individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen geïnstalleerd zijn, dan worden de energiekosten per voorziening verdeeld in verhouding tot de som van de individuele energiemetingen per voorziening, namelijk verwarming, koeling en/of warm water.
3° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, en er geen individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen beschikbaar zijn, dan moet er op een andere, voor de eindgebruikers van thermische energie transparante manier een schatting gemaakt worden van de verdeling van de energiekosten over de verschillende voorzieningen, namelijk verwarming, koeling en/of warm water. Waar mogelijk wordt wel gebruik gemaakt van de som van eventuele individuele verbruiksmeters van het integrale type, of een inschatting van de benodigde thermische energie voor warmwatervoorziening op basis van het geleverde volume aan warm water en de temperatuur van het water. De minister kan bijkomende voorwaarden bepalen voor de schatting van de verdeling van de energiekosten over de verschillende voorzieningen.
```

### flemish-energy-decree-2010 p-a102b19557759d714702e491 (cited by lk-afed83d9-3278-40ef-8ee9-103813d51abc, lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687, lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937)

```text
§ 4. De energiekosten voor verwarming of koeling worden opgedeeld in een deel variabele kost, en een deel vaste kost. Het deel van de energiekosten dat als variabele kost beschouwd wordt, is minstens 40% van deze kosten en ten hoogste 90%. Het overige deel is de vaste kost.
Het gedeelte dat als variabele kost beschouwd wordt, wordt verdeeld over de eindgebruikers van thermische energie in verhouding tot het verbruik, dat door de individuele verbruiksmeters voor het warmte- of koelingsverbruik, zoals bedoeld in artikel 1.1.1, § 2, 48/1°, gemeten wordt.
Het gedeelte dat als vaste kost beschouwd wordt, wordt verdeeld over de eindgebruikers van thermische energie zoals bepaald in het Burgerlijk Wetboek wat betreft mede-eigendom, of indien van toepassing zoals bepaald in de basisakte van de mede-eigendom, namelijk het aandeel in de mede-eigendom.
Indien er geen individuele verbruiksmeters voor verwarming zijn geïnstalleerd, wordt het gedeelte van de energiekosten voor verwarming dat als variabele kost beschouwd wordt, verdeeld volgens de aangegeven waarden op de warmtekostenverdelers. De eindgebruiker draagt bij in het variabele deel van de energiekosten in verhouding tot de som van de afgelezen waarden van de warmtekostenverdelers in zijn eigendom, rekening houdend met het afgiftevermogen van iedere radiator, in vergelijking met de som van de metingen van alle warmtekostenverdelers in het gebouw. Het afgiftevermogen van de radiator kan in rekening gebracht worden door een aangepaste schaal per warmtekostenverdeler, of via een evenredigheidsfactor in functie van het afgiftevermogen van de radiator.
Indien er geen individuele verbruiksmeters voor koeling zijn geïnstalleerd, worden de energiekosten voor koeling volledig beschouwd als een vaste kost.
```

### flemish-energy-decree-2010 p-a4108ae0f699d92ff5f38e00 (context by lk-afed83d9-3278-40ef-8ee9-103813d51abc, lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687, lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937)

```text
§ 5. De energiekosten voor de warmwatervoorziening worden volledig verdeeld in verhouding met het gemeten warmwaterverbruik dat ofwel gebaseerd is op de meetgegevens van individuele verbruiksmeters voor het warmwaterverbruik ofwel op basis van de meetgegevens van individuele watermeters, zoals vermeld in artikel 3/1.2.1, § 1, vierde lid. Indien er geen individuele verbruiksmeters of watermeters voor de warmwatervoorziening zijn geïnstalleerd, worden de energiekosten voor warmwatervoorziening volledig beschouwd als een vaste kost.
```

### flemish-energy-decree-2010 p-a2e303788f2ecbb89c7511e8 (context by lk-afed83d9-3278-40ef-8ee9-103813d51abc, lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687, lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937)

```text
§ 3. De minister kan nadere regels voor de verificatie van de nauwkeurigheid van verbruiksmeters en warmtekostenverdelers vastleggen. De minister kan bijkomende regels vaststellen voor de minimumvereisten waaraan een op afstand uitleesbare verbruiksmeter of warmtekostenverdeler moet voldoen.
```

### flemish-energy-decree-2010 p-c6644f6b45226971b393eb41 (cited by lk-afed83d9-3278-40ef-8ee9-103813d51abc, lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687, lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937)

```text
§ 1. De verdeling van de kosten van het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, gebeurt op basis van de in dit artikel bepaalde wijze.
```

### flemish-energy-decree-2010 p-609e4169c01eeba81c9fb795 (context by lk-afed83d9-3278-40ef-8ee9-103813d51abc, lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687, lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937)

```text
§ 2. De kosten voor het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, worden onderverdeeld in energiekosten, onderhoudskosten, kosten voor hulpverbruik gerelateerd aan de geleverde verwarming, koeling of warmwatervoorziening en overige vaste kosten:
1° Onder energiekosten worden de kosten voor de afname van thermische energie uit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, de brandstofkosten voor een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of de kosten voor elektriciteit voor een centrale bron voor verwarming, koeling of warmwatervoorziening die elektriciteit verbruikt en waarbij water of koelmiddel gebruikt wordt voor het transporteren van de thermische energie naar de individuele eenheden in appartementengebouwen en multifunctionele gebouwen, verstaan. Deze energiekosten worden onderverdeeld in een deel voor verwarming, een deel voor koeling en een deel voor warmwatervoorziening, voor zover van toepassing.
2° Onder onderhoudskosten worden de kosten voor het onderhouden en keuren van de benodigde installaties verstaan, voor zover deze enkel bedoeld zijn voor de verwarming, koeling of warm watervoorziening in het appartementengebouw of multifunctioneel gebouw waarvoor de kosten verdeeld worden.
3° Onder kosten voor hulpverbruik worden kosten verstaan voor het energieverbruik dat nodig is voor de werking van de centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers bedient, of de warmtewisselaar of het leveringspunt in geval thermische energie geleverd wordt door een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, maar dat niet in hoofdzaak bijdraagt tot de geleverde energiedienst. Het energieverbruik nodig voor het transporteren van de thermische energie van de centrale bron voor verwarming en koeling of van de warmtewisselaar of het leveringspunt naar de individuele eenheden in appartementengebouwen en multifunctionele gebouwen wordt ook beschouwd als hulpverbruik.
4° Onder overige vaste kosten worden alle andere kosten, die niet onder de energiekosten, de onderhoudskosten of de kosten voor hulpverbruik gerekend kunnen worden, verstaan, maar die wel noodzakelijk zijn voor de verwarming, koeling of warmwatervoorziening en die betrekking hebben op het gebouw waarvoor de kosten verdeeld worden.
```

### flemish-energy-decree-2010 p-0dc85c96ccc8a6c72a19d08c (context by lk-afed83d9-3278-40ef-8ee9-103813d51abc, lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687, lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937)

```text
De warmte- of koudenetbeheerder meldt binnen dertig dagen na de indienstneming of uitbreiding van een warmte- of koudenet, de volgende gegevens aan de Vlaamse Nutsregulator:
1° de identiteit en het adres van de warmte- of koudenetbeheerder;
2° de locatie of ligging van het warmte- of koudenet dat de warmte- of koudenetbeheerder beheert;
3° wijzigingen van of uitbreidingen aan het warmte- of koudenet dat de warmte- of koudenetbeheerder beheert;
4° de identiteit en het adres van de warmte- of koudeleveranciers die thermische energie leveren vanuit het warmte- of koudenet dat de warmte- of koudenetbeheerder beheert.
De minister kan de lijst van te melden gegevens, vermeld in het eerste lid, verder specificeren en aanvullen.
```

### flemish-energy-decree-2010 p-020248adadf2388664566010 (cited by lk-afed83d9-3278-40ef-8ee9-103813d51abc, lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687, lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937)

```text
Voor de toepassing van dit artikel wordt een beheerder van een centrale bron, die een natuurlijke of rechtspersoon kan zijn, en die warmte, koude of warm water binnen een appartementengebouw of multifunctioneel gebouw verder verdeelt bij verschillende eindgebruikers van thermische energie, beschouwd als een warmte- of koudeleverancier, vermeld in artikel 1.1.3, 133° /1 van het Energiedecreet van 8 mei 2009.
Elke warmte- of koudeleverancier:
1° bezorgt aan alle eindgebruikers van thermische energie, op basis van het werkelijke verbruik of de totale warmtekosten en meetgegevens van de warmtekostenverdelers minstens jaarlijks een totale afrekeningsfactuur voor de verkoop en het vervoer van thermische energie, op voorwaarde dat de warmte- of koudeleverancier over de nodige meetgegevens beschikt;
1/1° bezorgt aan alle eindgebruikers van thermische energie, minstens jaarlijks een factuur indien deze niet gebaseerd is op het werkelijke verbruik of op meetgegevens van warmtekostenverdelers. De factuur bevat duidelijke en begrijpbare uitleg over de wijze waarop het in de factuur genoemde bedrag is berekend;
2° stuurt aan alle eindgebruikers van thermische energie in een warmte- of koudenet duidelijke en begrijpbare facturen, en herinneringsbrieven en ingebrekestellingen, als vermeld in artikel 5/1.2.3 en artikel 5/1.2.4;
3° biedt de afnemers van thermische energie flexibele betalingsmogelijkheden, waaronder voor huishoudelijke afnemers van thermische energie in ieder geval:
a) betalingen per maand of per kwartaal;
b) betalingen via overschrijving en domiciliëring;
4/1° zorgt ervoor dat de afnemers van thermische energie kunnen kiezen voor elektronische factureringsinformatie en facturering;
4/2° stuurt, voor zover er gegevens over de energiefacturering en het verbruiksverleden van de afnemer van thermische energie beschikbaar zijn, op verzoek van de afnemer van thermische energie die gegevens door naar een door hem aangewezen aanbieder van energiediensten van thermische energie;
5° biedt alle eindgebruikers van thermische energie de mogelijkheid om telefonisch of via een ander communicatiemiddel uitleg te vragen over de factuur;
6° geeft alle eindgebruikers van thermische energie in een warmte- of koudenet de mogelijkheid om inlichtingen te vragen en klachten in te dienen over de levering en facturatie van thermische energie en die te registreren en daarover te rapporteren aan de Vlaamse Nutsregulator conform de methode, bepaald door de Vlaamse Nutsregulator, in het kader van de uitvoering van zijn opdracht, vermeld in artikel 9, 1°, k), van het decreet van 19 april 2024 houdende de operationalisering van een Vlaamse Nutsregulator;
7° bezorgt aan alle afnemers van thermische energie in een warmte- of koudenet een leveringscontract waarin minstens de volgende gegevens zijn opgenomen:
a) de identiteit en het adres van de warmte- of koudeleverancier en de warmte- of koudenetbeheerder;
b) de geleverde diensten en de bijbehorende prijs;
c) de duur van het contract;
d) voor afnemers van thermische energie, de voorwaarden voor de verlenging en de beëindiging van het contract;
e) voor afnemers van thermische energie, het bestaan van het recht op opzegging;
f) de methode om een klacht in te dienen bij de warmte- of koudeleverancier,;
g) de methode om procedures voor de beslechting van geschillen met de warmte- of koudeleverancier in te leiden;
```

### flemish-energy-decree-2010 p-624b68c3e54b32e74c07441f (context by lk-afed83d9-3278-40ef-8ee9-103813d51abc, lk-bf0c2469-e3ed-47f8-8b0f-f49212ba6687, lk-c875d9ce-e42d-4eaf-8675-a7fc297d5937)

```text
h) alle vergoedingen en terugbetalingsregelingen die gelden als de contractuele kwaliteitsniveaus van de diensten niet worden gehaald, met inbegrip van onnauwkeurige en te late facturering;
8° voorziet in een telefoonnummer dat tijdens de kantooruren bereikbaar is voor eindgebruikers van thermische energie, en in een e-mailadres;
9° zorgt ervoor dat hetzij minstens tweemaal per jaar, hetzij wanneer de afnemer van thermische energie gekozen heeft voor elektronische facturering en op zijn vraag minstens elk kwartaal, betrouwbare en nauwkeurige informatie over de facturering of het verbruik kosteloos aan de eindgebruikers van thermische energie wordt verstrekt op basis van het werkelijke verbruik of de meetgegevens van warmtekostenverdelers van alle eindgebruikers van thermische energie.
Vanaf 1 januari 2022 moet deze informatie minstens maandelijks kosteloos worden verstrekt aan de eindgebruikers van thermische energie wanneer op afstand uitleesbare meters of warmtekostenverdelers zijn geïnstalleerd. De informatie wordt op een overzichtelijke en gemakkelijk begrijpbare manier beschikbaar gesteld via een voor de eindgebruiker van thermische energie gepast communicatiekanaal. De warmte- of koudeleverancier vermeldt de mogelijkheid op zijn website.
10° brengt bij het versturen en wijzigen van overeenkomsten, en in de facturen die eindgebruikers van thermische energie ontvangen, of op websites voor individuele klanten zijn eindgebruikers van thermische energie op een duidelijke en begrijpelijke manier op de hoogte van de contactinformatie van onafhankelijke consumentenadviescentra, de Vlaamse Nutsregulator en het VEKA, met inbegrip van hun internetadressen, waar de klanten advies over de beschikbare energie-efficiëntiemaatregelen, benchmarkprofielen van hun energieverbruik en technische details van energieverbruikende apparaten kunnen krijgen om het verbruik van die apparaten te helpen verminderen;
11° zorgt ervoor dat eindgebruikers van thermische energie in of bij elke factuur die is gebaseerd op het werkelijk verbruik of de meetgegevens van de warmtekostenverdelers de huidige actuele prijzen en het werkelijke verbruik van energie of de totale warmtekosten en meetgegevens van de warmtekostenverdelers weergeeft, samen met informatie over de gebruikte brandstofmix en de bijhorende jaarlijkse uitstoot van broeikasgassen, een beschrijving van de verschillende belastingen, heffingen en tarieven, vergelijkingen van het huidige energieverbruik van de eindgebruikers van thermische energie met hun verbruik over dezelfde periode van het voorgaande jaar, in grafiekvorm met een klimaatcorrectie voor verwarming en koeling, en vergelijkingen met benchmarkprofielen van dezelfde verbruikerscategorie;
12° stelt in of bij de factuur informatie ter beschikking aan alle eindgebruikers van thermische energie over relevante klachtenprocedures, ombudsdiensten of alternatieve geschillenbeslechtingsmechanismen.
Aan de verplichting, vermeld in het tweede lid, 9°, kan, behalve in het geval van verbruik vastgesteld via individuele bemetering op basis van warmtekostenverdelers, worden voldaan met een systeem van zelf uitlezen door de afnemer van thermische energie of de eindgebruiker van thermische energie, die de uitgelezen metergegevens meedeelt aan de warmte- of koudeleverancier. Alleen indien de afnemer van thermische energie of de eindgebruiker van thermische energie voor een bepaalde factureringsperiode geen metergegevens heeft verstrekt, wordt de facturering gebaseerd op het geschatte verbruik of op een vast tarief.
De beheerder van een centrale bron kan de in het tweede lid bedoelde verplichtingen ook delegeren aan een derde partij. In geval van uitbesteding aan een derde partij blijft de beheerder van een centrale bron de eindverantwoordelijke voor die verplichtingen. De kosten in verband met de factureringsinformatie betreffende het individuele verbruik van verwarming, koeling en warm water voor huishoudelijk gebruik in appartementsgebouwen en multifunctionele gebouwen mogen, voor zover redelijk, worden doorberekend aan de eindgebruikers van thermische energie ingeval het meten, verdelen en berekenen van het werkelijke individuele verbruik van verwarming, koeling en warm water in appartementengebouwen of multifunctionele gebouwen, wordt uitbesteed aan een derde partij, bijvoorbeeld een dienstenverlener of de lokale energieleverancier.
```

### flemish-materials-decree-2011 p-d8e8a95dbbba338147d70b70 (context by lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 2. De asbestinventaris bevat minstens:
1° de identificatie van de toegankelijke constructie met risicobouwjaar;
2° een opsomming van de aangetroffen asbesthoudende en asbestverdachte materialen;
3° een aanduiding van de geïnventariseerde asbesthoudende materialen waarvoor conform artikel 33/5 of 33/6 een verwijderingsplicht geldt;
4° een risico-evaluatie van de asbesthoudende materialen;
5° een advies over urgente maatregelen ter remediëring van de vastgestelde acute blootstellingsrisico's, als dat nodig is.
```

### flemish-materials-decree-2011 p-03d61f300d5f95510b8f16e5 (cited by lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 3. Een asbestinventaris wordt opgemaakt door een asbestdeskundige inventarisatie als vermeld in artikel 33/16, conform een inspectieprotocol asbestinventarisatie.
Als de eigenaar op de hoogte is of behoort te zijn over de aanwezigheid van ingesloten of bedekte asbesthoudende materialen, meldt de eigenaar dat aan de asbestdeskundige inventarisatie bij de opmaak van de asbestinventaris. De eigenaar bezorgt de asbestdeskundige inventarisatie een verklaring op eer niet op de hoogte te zijn of behoort te zijn van ingesloten of bedekte asbesthoudende materialen die niet gemeld werden.
De Vlaamse Regering bepaalt hoe het inspectieprotocol asbestinventarisatie wordt vastgesteld. De Vlaamse Regering kan de verdere inhoud van het inspectieprotocol asbestinventarisatie bepalen. Het inspectieprotocol asbestinventarisatie kan bepalen welke constructies met risicobouwjaar bijkomend deel moeten uitmaken van de asbestinventaris, kan bepaalde constructies met risicobouwjaar of bepaalde materialen uitsluiten van de asbestinventaris en kan de modaliteiten bepalen voor het opmaken van een asbestinventaris per gebouw, gebouweenheid, wooneenheid, gemene delen en gemeenschappelijk gebruikte delen, kan regels vaststellen over de risico-evaluatie en het veilig beheer van asbesthoudende materialen en de modaliteiten voor het bezorgen van informatie over ingesloten of bedekte asbesthoudende materialen aan de asbestdeskundige inventarisatie.
De eigenaar van een toegankelijke constructie met risicobouwjaar stelt zijn eigendom open en toegankelijk opdat de asbestdeskundige inventarisatie veilig een volledige asbestinventaris kan opmaken. Dit recht van toegang moet uitgeoefend worden op een redelijke en proportionele wijze. De Vlaamse Regering kan hiervoor nadere regels bepalen.
De Vlaamse Regering kan bepalen onder welke voorwaarden een interne preventieadviseur of interne milieucoördinator die de werkgever heeft aangesteld, de taken van de asbestdeskundige inventarisatie, vermeld in artikel 33/16, kan vervullen om een asbestinventaris op te maken voor de toegankelijke constructie met risicobouwjaar waar de werkgever werknemers tewerkstelt.
```

### flemish-materials-decree-2011 p-d8bfaa42af3d6895e8bd790d (context by lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 4. De asbestdeskundige inventarisatie, vermeld in artikel 33/16, geeft de asbestinventaris in een databank asbestinventarisatie in. De asbestdeskundige inventarisatie kan conform de bepalingen van de regelgeving over de bescherming en verwerking van persoonsgegevens hierbij de volgende categorieën van persoonsgegevens verwerken: persoonlijke contactgegevens, woningkenmerken en rijksregisternummer/identificatienummer van de sociale zekerheid. De asbestdeskundige inventarisatie bewaart de persoonlijke contactgegevens en het rijksregisternummer/identificatienummer van de sociale zekerheid uiterlijk tot een geldig asbestinventarisatieattest is afgeleverd conform artikel 33/11.
De databank, vermeld in het eerste lid, wordt beheerd door de OVAM. De OVAM kan in de databank, naast de gegevens, vermeld in paragraaf 2 en in artikel 33/14, § 3, tweede lid, ook conform de bepalingen van de regelgeving over de bescherming en verwerking van persoonsgegevens de volgende categorieën van persoonsgegevens verwerken: persoonlijke contactgegevens, woningkenmerken en rijksregisternummer/identificatienummer van de sociale zekerheid.
Alle persoonsgegevens die de OVAM verkrijgt en verwerkt in het kader van de toepassing van deze afdeling, mogen uitsluitend worden aangewend voor de verwezenlijking van de bepalingen van deze onderafdeling en artikel 12 en de organisatie van het toezicht op en de handhaving van het asbestafbouwbeleid, vermeld in deze onderafdeling en artikel 12.
De persoonlijke contactgegevens en het rijksregisternummer/identificatienummer van de sociale zekerheid die in de databank zijn opgenomen, worden maximaal bewaard tot een overdracht plaatsvindt, overeenkomstig artikel 33/14, § 3.
De OVAM geldt als verwerkingsverantwoordelijke, zoals vermeld in artikel 4, 7°, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.
De Vlaamse Regering bepaalt welke persoonsgegevens onder de categorieën, vermeld in het eerste en het tweede lid, worden opgenomen in de databank. De Vlaamse Regering bepaalt welke actoren toegang krijgen tot de databank alsook de omvang en de modaliteiten van hun toegangsrechten. De categorie van de betrokken personen zijn de eigenaars van de constructies met risicobouwjaar.
De Vlaamse Regering kan nadere regels vaststellen omtrent het beheer en de verwerking van de gegevens en de persoonsgegevens die in de databank worden opgenomen.
```

### flemish-vlarema-2012 p-a1b6f514bf2fce0615750911 (context by lk-c0691675-1842-43b6-b654-88eb065a6d69)

```text
Een natuurlijk persoon kan een persoonscertificaat asbestdeskundige inventarisatie verkrijgen van een certificatie-instelling asbest als die aan al de volgende voorwaarden voldoet:
1° beschikken over een diploma secundair onderwijs type ASO of TSO of een gelijkwaardig diploma of beschikken over minimaal twee jaar relevante beroepservaring, opgedaan in de afgelopen zes jaar. De relevante beroepservaring wordt aangetoond door een verklaring op erewoord;
2° doorlopen van de verplichte opleiding met praktijkgedeelte inzake het inspectieprotocol asbestinventarisatie via een erkende certificatie-instelling asbest;
3° slagen voor het eindexamen dat de eindcompetenties toetst;
4° op erewoord verklaren onafhankelijk en onpartijdig te werken en geen gebruik te maken van hun certificaat als de onafhankelijke en onpartijdige uitvoering van de dienstverlening niet kan worden gewaarborgd ten aanzien van de opdrachtgever of de uitvoerder van asbestverwijderings- of inkapselingswerken van de toegankelijke constructie met risicobouwjaar waarvoor de persoonsgecertificeerde asbestdeskundige inventarisatie de asbestinventaris opstelt.
Het eindexamen, vermeld in de artikelen 5.4.3, 5.4.8 en 5.4.10, eerste lid, 3°, wordt opgesteld, afgenomen en beoordeeld door de OVAM of een door haar daartoe aangestelde organisatie.
Persoonsgecertificeerde asbestdeskundigen inventarisatie kunnen het beroep van asbestdeskundige inventarisatie alleen actief uitoefenen als ze in dienst zijn bij of bestuurder-zaakvoerder zijn van een procesgecertificeerde asbestdeskundige inventarisatie, vermeld in artikel 5.4.12. Een persoonsgecertificeerde asbestdeskundige inventarisatie kan zich maar bij één certificatie-instelling asbest aansluiten. De aansluiting gebeurt bij de certificatie-instelling asbest waarbij het jaarlijkse tarief, vermeld in artikel 5.4.8, tweede lid, betaald wordt.
Persoonsgecertificeerde asbestdeskundigen inventarisatie moeten jaarlijks een verplichte bijscholing volgen bij een erkende certificatie-instelling asbest.
De minister werkt de voorwaarden, vermeld in het eerste lid, verder uit in een certificatiereglement.
Opleidingen over asbestinventarisatie die gevolgd zijn gedurende drie maanden voor de afgifte van de eerste erkenning als certificatie-instelling asbest, vermeld in artikel 5.4.3, kunnen door een erkende certificatie-instelling asbest aanvaard worden als een opleiding, vermeld in het eerste lid, 2°. Het certificatiereglement bepaalt minstens de werkwijze voor de beoordeling of de onafhankelijke en onpartijdige uitvoering van een dienstverlening, vermeld in het eerste lid, punt 4°, kan worden gewaarborgd. De voormelde werkwijze bevat een niet-limitatieve opsomming van de gevallen waarin, tot het bewijs van het tegendeel, wordt vermoed dat de persoonsgecertificeerde asbestdeskundige inventarisatie zich in een situatie van onverenigbaarheid bevindt.
De OVAM stelt een register van de verleende, geschorste en opgeheven persoonscertificaten asbestdeskundige inventarisatie, ter beschikking via haar website.
```

### flemish-vlarema-2012 p-b6afa4bd3bca577e25da6973 (cited by lk-c0691675-1842-43b6-b654-88eb065a6d69)

```text
Overeenkomstig artikel 33/10, § 3, laatste lid Materialendecreet kunnen interne preventieadviseurs of interne milieucoördinators voor een toegankelijke constructie met risico-bouwjaar in eigendom of exploitatie van de werkgever een asbestinventaris opmaken voor het deel van de toegankelijke constructie met risicobouwjaar waar de werkgever werknemers tewerkstelt, als voldaan is aan al de volgende voorwaarden:
1° ze bezitten een persoonscertificaat asbestdeskundige inventarisatie;
2° ze treden op als werknemer van de eigenaar of exploitant;
3° de werkgever is geregistreerd bij een erkende certificatie-instelling asbest.
De erkende certificatie-instelling asbest houdt toezicht op de geregistreerde interne preventieadviseur of intern milieucoördinator.
De minister kan de voorwaarden, vermeld in het eerste lid, verder uitwerken in een certificatiereglement.
```

### flemish-vlarema-2012 p-ab23f3720ed7fbccbb7b3ed6 (context by lk-c0691675-1842-43b6-b654-88eb065a6d69)

```text
Een bedrijf kan een procescertificaat asbestdeskundige inventarisatie verkrijgen van een certificatie-instelling asbest als het aan al de volgende voorwaarden voldoet:
1° beschikken over een verzekeringspolis beroepsaansprakelijkheid voor kosten die voortvloeien uit haar werking als procesgecertificeerd asbestdeskundige inventarisatie;
2° op erewoord verklaren om onafhankelijk en onpartijdig te werken, de persoonsgecertificeerde asbestdeskundigen inventarisatie de tijd en middelen te bieden om kwaliteitsvol asbestinventarissen te kunnen opmaken, alleen een beroep te doen op persoonsgecertificeerde asbestdeskundigen asbestinventarisatie voor de uitvoering en opmaak van asbestinventarissen. Procesgecertificeerde asbestdeskundigen inventarisatie mogen geen gebruik maken van hun certificaat als de onafhankelijke en onpartijdige uitvoering van de dienstverlening niet kan worden gewaarborgd ten aanzien van de opdrachtgever of de uitvoerder van asbestverwijderings- of inkapselingswerken van de toegankelijke constructie met risicobouwjaar waarvoor de procesgecertificeerde asbestdeskundige inventarisatie de asbestinventaris opstelt;
3° beschikken over een zaakvoerder of werknemer die beschikt over een persoonscertificaat asbestdeskundige inventarisatie;
4° werken volgens een intern kwaliteitsbeheerssysteem.
Een bedrijf kan maar over één procescertificaat asbestdeskundige inventarisatie beschikken en is aangesloten bij de certificatie-instelling asbest dat het procescertificaat heeft uitgereikt.
De minister werkt de voorwaarden, vermeld in het eerste lid, verder uit in een certificatiereglement. Het certificatiereglement bepaalt de minimumvereisten voor het kwaliteitsbeheersysteem dat ze moeten volgen en de werkwijze voor de beoordeling of de onafhankelijke en onpartijdige uitvoering van een dienstverlening, vermeld in het eerste lid, punt 2°, kan worden gewaarborgd. De voormelde werkwijze bevat een niet-limitatieve opsomming van de gevallen waarin, tot het bewijs van het tegendeel, wordt vermoed dat de persoonsgecertificeerde asbestdeskundige inventarisatie zich in een situatie van onverenigbaarheid bevindt.
De OVAM stelt een register van de verleende, geschorste en opgeheven procescertificaten asbestdeskundigen inventarisatie ter beschikking via haar website.
```

### flemish-vlarel-2010 p-8dd661c83759ed039a3bf548 (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
9° de activiteiten die de houder mag verrichten.
```

### flemish-vlarel-2010 p-f92605f6a45319d2a2a29260 (cited by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART 53/9. (vanaf 2021-01-01)
De erkende keuringsinstelling, vermeld in artikel 6, 8° :
1° is geaccrediteerd als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020 voor de keuring, vermeld in artikel 25/4, 4°, of behaalt die accreditatie binnen een termijn van een jaar, te rekenen vanaf de dag nadat de erkenning verkregen is;
2° wijst een of meer keurders aan die beschikken over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I of die over minstens drie jaar praktijkervaring in de koelsector beschikken;
3° reikt binnen een maand nadat een bedrijf met goed gevolg gekeurd werd als vermeld in artikel 25/4, 4°, een certificaat uit. Het certificaat bevat minstens de gegevens, vermeld in bijlage 24, die bij dit besluit is gevoegd. Voor de opmaak van het certificaat volgt de keuringsinstelling de instructies van de bevoegde afdeling. Het model van het certificaat wordt ter goedkeuring voorgelegd aan de de bevoegde afdeling. Een kopie van het uitgereikte certificaat wordt bezorgd aan de bevoegde afdeling;
4° bezorgt maandelijks aan de bevoegde afdeling, een overzicht van de bedrijven die met gunstig gevolg gekeurd zijn. Dat overzicht bevat minstens de gegevens, vermeld in bijlage 22, die bij dit besluit is gevoegd;
5° behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling;
6° moet, als daarom wordt verzocht door de bevoegde afdeling personeelsleden de mogelijkheid bieden om de keuring bij te wonen;
7° bewaart de keuringsrapporten minstens vijf jaar.
```

### flemish-vlarel-2010 p-a2159a9688e74fe7b131d156 (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART. 25. (vanaf 2021-07-10)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een laboratorium als vermeld in artikel 6, 5° :
1° voor de aangevraagde pakketten over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest beschikken, gegeven op basis van de evaluatie van beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen die door een referentielaboratorium ter beschikking gesteld zijn en die door de aanvrager uitgevoerd zijn, of op basis van de evaluatie van een technische proef. De beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen of de technische proef zijn uitgevoerd volgens de methoden, vermeld in artikel 45. Een gedeelte van een pakket of een volledig pakket wordt beoordeeld :
a) in geval van een ringtest op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 1, die bij dit besluit is gevoegd. Alleen de resultaten van ringtesten die georganiseerd zijn conform de voorwaarden, vermeld in bijlage 10/1, die bij dit besluit is gevoegd, komen in aanmerking voor evaluatie;
b) in geval van een technische proef op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 2, die bij dit besluit is gevoegd;
2° voor ten minste één parameter per discipline waarvoor het laboratorium de erkenning aanvraagt, over een ISO/IEC 17025-accreditatie beschikken voor de te volgen methoden, vermeld in artikel 45. Als het laboratorium over een ISO/IEC 17025-accreditatie beschikt voor een parameter waarvoor het al een erkenning heeft verkregen en die deel uitmaakt van dezelfde discipline als de parameter waarvoor het de erkenning aanvraagt, wordt deze erkenningsvoorwaarde als vervuld beschouwd;
3° voor de overige parameters die het voorwerp uitmaken van de erkenningsaanvraag, beschikken over :
a) hetzij een ISO/IEC 17025-accreditatie voor de te volgen methoden, vermeld in artikel 45;
b) hetzij een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45.
In de volgende gevallen is het laboratorium vrijgesteld van de erkenningsvoorwaarde, vermeld in het eerste lid, 2° en 3°, a), op voorwaarde dat het beschikt over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45 :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend wil worden voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend wil worden voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend wil worden voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend wil worden voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
De gunstige beoordeling, vermeld in het eerste lid, 1°, en 3°, b), en het tweede lid, mag niet ouder zijn dan één jaar, voorafgaand aan de datum van de indiening van de volledige erkenningsaanvraag.
Een laboratorium als vermeld in artikel 6, 5°, e) en f), kan maximaal 10 % van de parameters van een pakket uitbesteden aan andere laboratoria, op voorwaarde dat het pakket tien of meer parameters bevat. De laboratoria waaraan de parameters worden uitbesteed, moeten erkend zijn voor de analyse van de desbetreffende parameters en moeten de analyses zelf uitvoeren.
```

### flemish-vlarel-2010 p-06cb8a8db25aa51358e0f49c (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART. 25/3. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarde geldt voor een boorbedrijf als vermeld in artikel 6, 7°, a) :
1° voor elk operationeel boortoestel voor het uitvoeren van de werken in het kader van de gewenste erkenning een natuurlijke persoon in dienst hebben die aan minstens een van de volgende voorwaarden voldoet :
a) over minstens drie jaar praktische ervaring beschikken in het uitvoeren van werken in het kader van de gewenste erkenning, verworven binnen vijf jaar, voorafgaand aan de erkenningsaanvraag;
b) over een attest beschikken dat een algemene opleiding als vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg werd gevolgd binnen vijf jaar, voorafgaand aan de erkenningsaanvraag.
```

### flemish-vlarel-2010 p-97f81b3139c4262e6cef0788 (cited by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART 25/4. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
1° minstens één erkende koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben;
2° voldoende erkende koeltechnici als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben om het verwachte activiteitenvolume te halen;
3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende koeltechnicus, vermeld in artikel 32, § 2, eerste lid, 7° ;
4° met goed gevolg gekeurd zijn door een erkende keuringsinstelling als vermeld in artikel 32, § 2, eerste lid, 14°, waarbij de voorwaarden, vermeld in punt 1° tot en met 3°, nagegaan worden.
```

### flemish-vlarel-2010 p-44a5a9eaff3948a206206839 (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART 25/5. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) :
1° minstens één erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben;
2° voldoende erkende technici voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben om het verwachte activiteitenvolume te halen;
3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende technicus voor brandbeveiligingsapparatuur, vermeld in artikel 32, § 2, eerste lid, 8°.
```

### flemish-vlarel-2010 p-1a79116e49d42d1353fa1460 (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
8° ...;
9° ...;
10° het type van certificaat en de afgiftedatum van het certificaat;
11° in geval van een technicus als vermeld in artikel 6, 2°, e) tot en met i): het certificaatnummer.
BIJLAGE 19 (vanaf 2022-11-26)
Identificatiegegevens als vermeld in artikel 27, § 2, 1°, a), artikel 32, artikel 56/1, § 1 en artikel 58/3, § 1
1° in geval van een natuurlijke persoon :
a) de voor- en achternaam;
b) ...;
c) het rijksregisternummer of het BIS-nummer als men niet over een rijksregisternummer beschikt;
d) in voorkomend geval, de naam, de rechtsvorm, het ondernemingsnummer of het btw-nummer als men niet over een ondernemingsnummer beschikt en het adres van de werkgever;
e) de contactgegevens van de aanvrager;
f) als de erkenningsaanvraag uitgaat van een natuurlijke persoon die een zelfstandig beroep uitoefent : het ondernemingsnummer;
2° in geval van een rechtspersoon :
a) de naam;
b) de rechtsvorm van de rechtspersoon die de aanvraag indient of namens wie ze wordt ingediend;
c) het adres van de maatschappelijke zetel;
d) het ondernemingsnummer of het btw-nummer als de rechtspersoon niet over een ondernemingsnummer beschikt en in voorkomend geval het adres van de exploitatiezetel en het vestigingseenheidsnummer;
e) de identificatiegegevens van de personeelsleden en de erkenningen of beroepskwalificaties die ze bezitten;
f) de identificatiegegevens van de bestuurders.
```

### flemish-vlarel-2010 p-34f6a752ec9a67d05d67054f (cited by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
BIJLAGE 22 (vanaf 2022-11-26)
Lijst met minimumgegevens voor het overzicht van de koeltechnische bedrijven die met gunstig gevolg gekeurd zijn als vermeld in artikel 53/9, 4°
1° de naam van het bedrijf;
2° de rechtsvorm van het bedrijf;
3° het adres van de maatschappelijke zetel;
4° het ondernemingsnummer of het btw-nummer als de rechtspersoon niet over een ondernemingsnummer beschikt;
5° het telefoonnummer van het bedrijf;
6° het e-mailadres van het bedrijf;
7° de voor- en achternaam van de directeur van het bedrijf;
8° de voor- en achternaam en het certificaatnummer van de koeltechnici;
9° het erkenningsnummer dat toegekend wordt aan het bedrijf en de aanvangsdatum van de erkenning.
```

### flemish-vlarel-2010 p-fbce84dc3d40635021318e01 (context by lk-d1de7dd0-70e4-484d-b139-2f293d301d85)

```text
ART 13/3. (vanaf 2023-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de deskundige overstromingsattest, vermeld in artikel 6, 1°, h):
1° een natuurlijke persoon zijn;
2° minstens een jaar erkend zijn als keurder en minstens honderd keuringen uitgevoerd hebben ter uitvoering van artikel 12/1 van het besluit van de Vlaamse Regering van 8 april 2011 houdende bepalingen van rechten en plichten van de exploitanten van een openbaar waterdistributienetwerk en hun klanten met betrekking tot de levering van water bestemd voor menselijke consumptie, de uitvoering van de saneringsverplichting voor de niet-aangesloten binneninstallatie en installaties voor tweedecircuitwater in onroerende goederen die niet aangesloten zijn of worden op het openbaar waterdistributienetwerk, en het algemeen waterverkoopreglement;
3° met gunstig gevolg een opleiding hebben genoten waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 25, die bij dit besluit is gevoegd.
```

### flemish-heritage-decree-2013 p-bb84cc4a554a6b08d51e4faa (context by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6, lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731, lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665)

```text
§ 2. Als voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, waarvoor de onroerenderfgoedgemeente een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, van dit decreet, heeft opgelegd, ook een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, gaat de vergunningverlenende overheid na of de aangevraagde handelingen rekening houden met de erfgoedwaarden en -kenmerken van het onroerend goed in kwestie.
De Vlaamse Regering bepaalt de nadere regels over de betrokkenheid van de erkende onroerenderfgoedgemeente als die niet de vergunningverlenende overheid, vermeld in paragraaf 2, eerste lid, is.
```

### flemish-heritage-decree-2013 p-1d887400c37a314050e1a07d (cited by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6, lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731, lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665)

```text
Voorafgaand aan het aanvragen van een omgevingsvergunning voor stedenbouwkundige handelingen moet een archeologienota zoals vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:
1° aanvragen met betrekking tot percelen die gelegen zijn in een voorlopig of definitief beschermde archeologische site;
2° aanvragen waarbij de totale oppervlakte van de vergunningsplichtige ingreep in de bodem 100 m² of meer beslaat en de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 300 m² of meer bedraagt en waarbij de betrokken percelen geheel of gedeeltelijk gelegen zijn in archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones;
3° aanvragen waarbij de totale oppervlakte van de vergunningsplichtige ingreep in de bodem 1000 m² of meer beslaat en de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 3000 m² of meer bedraagt en waarbij de percelen volledig gelegen zijn buiten archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones.
Voor de toepassing van dit artikel op terreinen zonder kadastraal nummer geldt de totale oppervlakte van de hele werf van het te vergunnen werk.
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen wordt van die verplichting vrijgesteld:
1° indien de aanvraag volledig betrekking heeft op een gebied waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van het archeologisch erfgoed geen relevante kenniswinst oplevert, zoals vastgesteld door de Vlaamse Regering;
2° indien de aanvraag betrekking heeft op werkzaamheden aan bestaande lijninfrastructuur en haar aanhorigheden binnen een archeologische zone, opgenomen in de vastgestelde inventaris van archeologische zones, waarbij de oppervlakte van de vergunningsplichtige ingreep in de bodem buiten het gabarit van de bestaande lijninfrastructuur en haar aanhorigheden minder dan 100 m² beslaat;
3° indien de aanvraag betrekking heeft op werkzaamheden aan bestaande lijninfrastructuur en haar aanhorigheden buiten een archeologische zone, opgenomen in de vastgestelde inventaris van archeologische zones en buiten een voorlopig of definitief beschermde archeologische site, waarbij de oppervlakte van de vergunningsplichtige ingreep in de bodem buiten het gabarit van de bestaande lijninfrastructuur en haar aanhorigheden minder dan 1000 m² beslaat, wanneer de lijninfrastructuur waarvoor de omgevingsvergunning wordt aangevraagd meer dan 1000 meter bedraagt;
4° indien de aanvrager een natuurlijke persoon of privaatrechtelijke rechtspersoon is, de totale oppervlakte van de vergunningsplichtige ingreep in de bodem minder dan 5000 m² beslaat, en de betrokken percelen volledig gelegen zijn buiten woongebied of recreatiegebied en buiten archeologische zones opgenomen in de vastgestelde inventaris van archeologische zones en buiten beschermde archeologische sites;
5° indien de handelingen louter betrekking hebben op verbouwingswerken of vernieuwbouw, zonder bijkomende vergunningsplichtige ingreep in de bodem;
6° indien de handelingen louter betrekking hebben op de regularisatie van vergunningsplichtige projecten, overeenkomstig artikel 81 van het decreet van 25 april 2014 betreffende de omgevingsvergunning en alle vergunningsplichtige ingrepen in de bodem al zijn uitgevoerd;
7° indien de stedenbouwkundige aanvraag kadert in verbeterd bodembeheer en uitsluitend betrekking heeft op een reliëfwijziging in agrarisch gebied, niet gelegen in een archeologische zone zoals opgenomen in de vastgestelde inventaris van archeologische zones of een voorlopig of definitief beschermde archeologische site, als gevolg van een afgraving van teelaarde tot 40 cm en de latere toevoeging met dezelfde teelaarde.
8° indien de aanvraag betrekking heeft op werkzaamheden binnen het gabarit van bestaande lijninfrastructuur en haar aanhorigheden;
9° indien de aanvraag geheel betrekking heeft op percelen binnen het grondgebied van een erkende onroerenderfgoedgemeente waarvoor de gemeenteraad in een gemeentelijk reglement een vrijstelling heeft voorzien. De vrijstellingen in het gemeentelijk reglement zijn gebaseerd op onderzoek naar de archeologische situatie in de betrokken gemeente door een erkende archeoloog in dienst van de erkende onroerenderfgoedgemeente.
De Vlaamse Regering kan de nadere regels voor deze vrijstellingen bepalen.
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen kan een archeologienota waarvan al akte is genomen indienen als de aanvraag betrekking heeft op hetzelfde perceel of dezelfde percelen en als de ingreep in de bodem van de te vergunnen werken overeenkomt met de ingreep in de bodem van de vergunningsplichtige werkzaamheden die in de archeologienota waarvan akte is genomen zijn omschreven. Als er in de archeologienota een archeologische opgraving werd opgelegd, moet deze zijn uitgevoerd en moet daarover een archeologierapport aan het agentschap zijn bezorgd. In het geval dat er gebruik is gemaakt van onderafdeling 7 van deze afdeling, moet de nota waarvan akte is genomen zijn uitgevoerd. Als er in de nota een archeologische opgraving wordt opgelegd, moet daarover een archeologierapport aan het agentschap zijn bezorgd.
In het derde lid wordt verstaan onder gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van archeologisch erfgoed geen relevante kenniswinst oplevert: de gebieden waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid geen archeologische waarde hebben, of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert.
```

### flemish-heritage-decree-2013 p-e262affa7c0a5adcb7319a23 (cited by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6, lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731, lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665)

```text
Voorafgaand aan het aanvragen van een omgevingsvergunning voor het verkavelen van gronden moet een archeologienota als vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:
1° aanvragen met betrekking tot percelen die gelegen zijn in een voorlopig of definitief beschermde archeologische site;
2° aanvragen waarbij de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 300 m² of meer bedraagt en waarbij de betrokken kadastrale percelen geheel of gedeeltelijk gelegen zijn in archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones;
3° aanvragen waarbij de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 3000 m² of meer bedraagt en waarbij de betrokken kadastrale percelen helemaal buiten de archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones, liggen.
Voor de toepassing van het eerste lid, 2° en 3°, op terreinen zonder kadastraal nummer geldt de totale oppervlakte van de werf van de te vergunnen verkaveling.
Voor de toepassing van het eerste lid, 2° en 3°, dient enkel rekening gehouden te worden met de terreinen waarop werken uitgevoerd worden met het oog op het bouwrijp maken van de verkaveling en met de oppervlakte van de kavels die verkocht en verhuurd zullen worden voor meer dan negen jaar, waarop een recht van erfpacht of opstal gevestigd zal worden of waarvoor een van die overdrachtsvormen aangeboden zal worden, zulks met het oog op woningbouw of de oprichting van constructies.
In de volgende gevallen wordt de aanvrager van een omgevingsvergunning voor het verkavelen van gronden van de verplichting, vermeld in het eerste lid, vrijgesteld:
1° de aanvraag heeft betrekking op een gebied waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van archeologisch erfgoed geen relevante kenniswinst oplevert, zoals vastgesteld door de Vlaamse Regering;
2° de aanvraag heeft geheel betrekking op percelen binnen het grondgebied van een erkende onroerenderfgoedgemeente waarvoor de gemeenteraad in een gemeentelijk reglement in een vrijstelling heeft voorzien. De vrijstellingen in het gemeentelijk reglement zijn gebaseerd op onderzoek naar de archeologische situatie in de gemeente in kwestie door een erkende archeoloog in dienst van de erkende onroerenderfgoedgemeente.
Bij de aanvraag voor het bijstellen van een omgevingsvergunning voor het verkavelen van gronden overeenkomstig artikel 85 en 86 van het decreet van 25 april 2014 betreffende de omgevingsvergunning moet geen gemelde archeologienota worden toegevoegd, voor zover dit niet gepaard gaat met bijkomende ingrepen in de bodem.
De aanvrager van een omgevingsvergunning voor het verkavelen van gronden kan een archeologienota waarvan al akte is genomen indienen, als de aanvraag betrekking heeft op dezelfde percelen en als de ingreep in de bodem van de te vergunnen werken overeenkomt met de ingreep in de bodem van de werken omschreven in de archeologienota waarvan akte is genomen. Als er in de archeologienota een archeologische opgraving werd opgelegd, moet deze zijn uitgevoerd en moet hierover een archeologierapport aan het agentschap zijn bezorgd. In het geval dat er gebruik is gemaakt van onderafdeling 7 van deze afdeling moet de nota waarvan akte is genomen zijn uitgevoerd. Als er in de nota een archeologische opgraving wordt opgelegd, moet daarover een archeologierapport aan het agentschap zijn bezorgd.
In het vierde lid, 1°, wordt verstaan onder gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van archeologisch erfgoed geen relevante kenniswinst oplevert: de gebieden waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid geen archeologische waarde hebben, of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert.
De Vlaamse Regering kan de nadere regels voor deze vrijstellingen bepalen.
```

### flemish-heritage-government-decree-2014 p-3cbfb509860fc3fa49aebb6b (context by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
Als voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013, waarvoor de onroerenderfgoedgemeente een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, van voormelde decreet, heeft opgelegd, ook een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, wint de overheid die een beslissing neemt over de aanvraag het advies in van de betrokken erkende onroerenderfgoedgemeente.
De adviesplicht vermeld in het eerste lid geldt niet als overeenkomstig artikel 4.1.10/1 § 1, vierde lid van het Onroerenderfgoeddecreet van 12 juli 2013 alleen een toelatingsplicht of meldingsplicht vanuit de bescherming geldt.
```

### flemish-heritage-government-decree-2014 p-949e318595c906f4f5fefea2 (cited by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
De gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van het archeologisch erfgoed geen relevante kenniswinst oplevert, worden vastgesteld als een plan waarop die gebieden nauwkeurig worden aangeduid. Dat plan wordt publiek toegankelijk gemaakt op een GIS-laag op een website van het agentschap.
Over de vaststelling van de gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van het archeologisch erfgoed geen relevante kenniswinst oplevert wordt zesmaandelijks gerapporteerd aan de Vlaamse Regering.
```

### flemish-heritage-government-decree-2014 p-3265583087cc27982e4b2f8c (cited by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
De erkende onroerenderfgoedgemeente kan in een gemeentelijk reglement in vrijstellingen voorzien zoals vermeld in artikel 5.4.1, derde lid, 9° en artikel 5.4.2, vierde lid, 2°, van het Onroerenderfgoeddecreet van 12 juli 2013. Dat gemeentelijk reglement motiveert in het voormelde geval op basis van waarnemingen en wetenschappelijke argumenten welke percelen vrijgesteld worden omdat ze met hoge waarschijnlijkheid geen archeologische waarde hebben of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert. Het gemeentelijk reglement bevat in het voormelde geval ook een plan waarop die percelen nauwkeurig worden aangeduid.
De erkende onroerenderfgoedgemeente bezorgt aan het agentschap na de goedkeuring door de gemeenteraad:
1° het gemeentelijk reglement, vermeld in artikel 5.4.1, derde lid, 9°, van het Onroerenderfgoeddecreet van 12 juli 2013;
2° een geactualiseerde GIS-laag met een nauwkeurige aanduiding van alle vrijgestelde percelen binnen haar grondgebied.
Het agentschap maakt de geactualiseerde GIS-laag publiek toegankelijk op zijn website.
De gemeentelijke vrijstellingen gelden zodra ze publiek toegankelijk gemaakt zijn op een GIS-laag op de website van het agentschap.
```

### flemish-heritage-government-decree-2014 p-95941c6eabb820cc45d941a7 (context by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
De volgende handelingen aan of in beschermde monumenten kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen, slopen, verbouwen of heropbouwen van een constructie;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het verwijderen, vervangen of wijzigen van historische materialen en het toepassen van behandelingen met als doel de historische materialen te reinigen, te herstellen, te verduurzamen of te beschermen tegen verweer en aantasting;
4° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het verwijderen van voegen en het hervoegen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
f) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
5° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het structureel en fundamenteel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen.
```

### flemish-heritage-government-decree-2014 p-c9270579c13eed2df6674696 (context by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
Open monumenten worden, zolang de geldigheidsduur van tien jaar van de goedkeuring van het beleidsplan niet is verstreken en op voorwaarde dat tijdens deze periode blijvend wordt voldaan aan de voorwaarden van de artikelen 18 en 19 van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten, beschouwd als open erfgoed en de betrokken vereniging als open-monumentenvereniging. Na verstrijken van de geldigheidsduur van de goedkeuring van het beleidsplan, vervalt de erkenning als open erfgoed en moet, om in aanmerking te komen voor een verhoogde premie van tachtig procent, worden voldaan aan de voorwaarden vermeld in dit besluit.
```

### flemish-heritage-government-decree-2014 p-855eb990a7ed614d6472ab4f (cited by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
De aanvragen van een stedenbouwkundige vergunning of verkavelingsvergunning waarin ook moet geoordeeld worden over archeologisch vooronderzoek of een archeologische opgraving, die ingediend zijn vóór de inwerkingtreding van artikel 5.4.1, 5.4.2, 5.4.3 en 5.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, worden behandeld overeenkomstig de regels die golden voorafgaand aan die datum. De beslissingen worden, wat het archeologisch vooronderzoek of de archeologische opgraving betreft, bekendgemaakt, uitgevoerd en bestreden overeenkomstig de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-government-decree-2014 p-15112970e2b09bb85b733f6c (context by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
De beroepen bij de deputatie over de toekenning of weigering van een stedenbouwkundige vergunning of verkavelingsvergunning waarin ook geoordeeld wordt over archeologisch vooronderzoek of een archeologische opgraving waarvan de aanvraag bij het college van burgemeester en schepenen ingediend is vóór de inwerkingtreding van artikel 5.4.1, 5.4.2, 5.4.3 en 5.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, worden, wat het archeologisch vooronderzoek of de archeologische opgraving betreft, behandeld overeenkomstig de regels die golden voorafgaand aan die datum. De beslissingen worden, wat het archeologisch vooronderzoek of de archeologische opgraving betreft, bekendgemaakt, uitgevoerd en bestreden overeenkomstig de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-decree-2013 p-35145607195754f14c1e5fb1 (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
De Vlaamse Regering bepaalt de criteria voor het opnemen en schrappen van een onroerend goed in een in artikel 4.1.1 vermelde inventaris.
```

### flemish-heritage-decree-2013 p-affa44fe3469e4c0331bfe43 (cited by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Het is verboden archeologische artefacten, archeologische sites en archeologische ensembles te ontsieren, te beschadigen of te vernielen.
```

### flemish-heritage-decree-2013 p-3434fff2be2b2e8ef3b20641 (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Het is verboden zonder erkenning als metaaldetectorist of in afwijking van de code van goede praktijk met metaaldetectoren archeologische artefacten en archeologische sites op te sporen.
```

### flemish-heritage-decree-2013 p-64a05b61f35f712f41fc4c7b (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Meerjarige subsidiëringsovereenkomsten als vermeld in artikel 11, § 8, tweede lid, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten en gesloten uiterlijk op 31 december 2014 overeenkomstig afdeling VI/1 van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten, kunnen in onderlinge overeenstemming gewijzigd worden door middel van addenda en dit overeenkomstig de regels die golden voor de inwerkingtreding van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-decree-2013 p-aa34c82f470db31d95918690 (cited by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Iedereen die, op een ander moment dan bij het uitvoeren van een archeologisch vooronderzoek, een archeologische opgraving of het gebruik van een metaaldetector, een roerend of onroerend goed vindt waarvan hij weet of redelijkerwijs moet vermoeden dat het archeologische erfgoedwaarde heeft, is verplicht daarvan binnen drie dagen aangifte te doen bij het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
In voorkomend geval brengt het agentschap de zakelijkrechthouder en de gebruiker van de betrokken percelen, als ze niet de vinder zijn, en de gemeenten waar de vondsten worden gedaan ervan op de hoogte dat er vondsten zijn gedaan die vermoedelijk archeologische erfgoedwaarde hebben en wat de rechtsgevolgen daarvan zijn.
De zakelijkrechthouder, de gebruiker en de vinder moeten tot de tiende dag na de aangifte de gevonden goederen, vermeld in het eerste lid, en hun context:
1° in onveranderde toestand bewaren;
2° tegen beschadiging of vernieling beschermen;
3° toegankelijk maken voor archeologisch onderzoek door het agentschap..
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
In functie van het onderzoek, vermeld in het derde lid, 3°, kan het agentschap de termijn van tien dagen inkorten of verlengen. Het agentschap brengt de zakelijkrechthouder en de gebruiker daarvan per beveiligde zending op de hoogte. Na het verstrijken van de termijn zijn de zakelijkrechthouder, de gebruiker en de vinder niet langer onderworpen aan het passief-behoudsbeginsel voor archeologisch erfgoed voor wat betreft de gemelde vondst.
```

### flemish-heritage-decree-2013 p-599a55e7444aeb15099e0677 (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
De zakelijkrechthouders en de gebruikers van een archeologisch ensemble moeten het :
1° als een geheel bewaren;
2° in goede staat behouden;
3° beschikbaar houden voor wetenschappelijk onderzoek.
In afwijking van het eerste lid, 1°, mogen onderdelen van een archeologisch ensemble gedurende een periode van maximaal vijf jaar uit het archeologisch ensemble worden gelicht voor educatieve, wetenschappelijke of conservatiedoeleinden als daarvoor een schriftelijke overeenkomst is gesloten. De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar hernieuwd worden.
De zakelijkrechthouder die het beheer van een archeologisch ensemble toevertrouwt aan een erkend onroerenderfgoeddepot voldoet aan de verplichtingen, vermeld in het eerste lid.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-35c39c53e68ac92827b60d9c (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
...
```

### flemish-heritage-decree-2013 p-8fd25ec3267118b87469e61f (cited by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
De volgende handelingen of nalatigheden worden bestraft met een gevangenisstraf van acht dagen tot vijf jaar en met een geldboete van 26 euro tot 400.000 euro of met een van die straffen alleen :
1° het slopen van een in de vastgestelde inventaris bouwkundig erfgoed opgenomen onroerend goed zonder over de daartoe vereiste uitvoerbare stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen te beschikken;
2° het niet naleven van de bijzondere voorschriften voor de instandhouding en het onderhoud van een voorlopige of definitieve bescherming of het niet naleven van de verplichtingen, vermeld in artikel 6.1.4, § 2, eerste lid, 8° en 9°, artikel 6.1.14, eerste lid, 8° en 9°, artikel 6.2.5, eerste lid, 7° en 8°, en artikel 6.2.6, eerste lid, 7°;
3° het uitvoeren van overeenkomstig artikel 6.4.4, 6.4.5 of 6.4.7 aan een toelating, stedenbouwkundige vergunning, verkavelingsvergunning, milieuvergunning, omgevingsvergunning, machtiging, ontheffing of afwijking onderworpen handeling zonder of in strijd met de toelating, stedenbouwkundige vergunning, verkavelingsvergunning, milieuvergunning, omgevingsvergunning, machtiging, ontheffing of afwijking;
4° het uitvoeren van de handelingen, vermeld in artikel 5.1.3, zonder uitvoerbare toelating of in strijd met de code van goede praktijk, de voorwaarden of maatregelen van de toelating, de bekrachtigde archeologienota, de archeologienota waarvan akte is genomen, de bekrachtigde nota of de nota waarvan akte is genomen;
5° het niet aangeven van een toevalsvondst overeenkomstig de bepalingen van artikel 5.1.4 of het niet naleven van de verplichtingen bepaald in dit artikel;
6° het niet naleven van het actiefbehoudsbeginsel, vermeld in artikel 5.2.1, 6.4.1 en 6.4.2;
7° het niet naleven van het passiefbehoudsbeginsel, vermeld in artikel 5.1.1 en 6.4.3;
8° het in stand houden van schade aan erfgoedwaarden, veroorzaakt door de misdrijven, vermeld in dit lid;
9° handelingen voortzetten in strijd met een niet-vervallen en niet-opgeheven stakingsbevel dat regelmatig is gegeven conform deze titel vóór de datum van de inwerkingtreding van artikel 92 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaam-se Handhaving van 14 juli 2023;
10° het gebruiken van detectoren in strijd met de bepalingen van artikel 5.1.2;
11° het toestaan of aanvaarden door de zakelijkrechthouder dat een van de misdrijven, vermeld in dit lid, wordt gepleegd of in stand gehouden;
12° het niet naleven van de meldingsplicht, vermeld in artikel 6.4.4.
De minimumstraffen zijn een gevangenisstraf van vijftien dagen en een geldboete van 2.000 euro of een van die straffen alleen als een misdrijf als vermeld in het eerste lid wordt begaan binnen een termijn van twee jaar na de uitspraak van een in kracht van gewijsde gegaan vonnis of arrest houdende veroordeling wegens een van de misdrijven, vermeld in het eerste lid.
```

### flemish-heritage-decree-2013 p-a686fc647b28f16490b3203a (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Als de misdrijven, vermeld in artikel 11.2.2, bestuurlijk worden vervolgd, worden ze gesanctioneerd met een alternatieve bestuurlijke geldboete van 6 euro tot 50.000 euro, vermeerderd met de opdeciemen die van toepassing zijn voor de strafrechtelijke geldboeten.
```

### flemish-heritage-decree-2013 p-c346ea6f00868d0223edb87c (context by lk-df949b75-ce32-4c92-a549-4d69ebc50011)

```text
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen met ingreep in de bodem of van een omgevingsvergunning voor het verkavelen van gronden stelt een erkend archeoloog aan in de gevallen, vermeld in artikel 5.4.1 en 5.4.2 om een archeologienota waarvan akte is genomen te verkrijgen.
De archeologienota waarvan akte is genomen of de gemelde archeologienota wordt toegevoegd bij de aanvraag van omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden.
Als bij de aanvraag een gemelde archeologienota is toegevoegd, bezorgt de aanvrager de archeologienota waarvan akte is genomen aan de vergunningverlenende overheid voor het verstrijken van de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-807c5b5f940d34543805490c (cited by lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
De verlener van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden neemt, behoudens in de gevallen omschreven in artikel 5.4.1, derde lid, en artikel 5.4.2, vierde en vijfde lid, het naleven van de archeologienota waarvan akte is genomen en van dit decreet op als voorwaarde in de vergunning. De werken in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 worden geacht te zijn vergund.
Een afschrift van de stedenbouwkundige vergunning of verkavelingsvergunning of van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden waarin het naleven van de archeologienota waarvan akte is genomen als voorwaarde wordt opgenomen, wordt door de vergunningverlener binnen een ordetermijn van tien dagen en schriftelijk bezorgd aan het agentschap.
De verlener in eerste of laatste administratieve aanleg van de omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van dit decreet, waarbij een gemelde archeologienota toegevoegd is, alleen maar een beslissing nemen binnen de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, als de aktename van de gemelde archeologienota bezorgd is door de vergunningsaanvrager voorafgaand aan het verlenen van de vergunning.
```

### flemish-heritage-decree-2013 p-78768a8689465dd99a200a69 (cited by lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling.
Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
```

### flemish-heritage-decree-2013 p-ef9588df22ca4bfffe325d9b (context by lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
§ 1. De door de initiatiefnemer aangestelde erkende archeoloog vraagt via het digitale platform dat het agentschap daarvoor beschikbaar stelt, aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente een toelating om een archeologisch vooronderzoek met ingreep in de bodem uit te voeren.
Als het archeologisch vooronderzoek met ingreep in de bodem betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, vraagt de erkende archeoloog een toelating tot het uitvoeren ervan aan het agentschap.
De aanvraag tot toelating bevat minstens de volgende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° de locatie van het archeologisch vooronderzoek met in voorkomend geval de kadastrale gegevens van de betrokken percelen;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de voorgestelde uitvoeringswijze.
De Vlaamse Regering kan de in de aanvraag tot toelating op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-fa4777b5085532e6885425d3 (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de voorgestelde uitvoeringswijze in de aanvraag tot toelating, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-1ec706e0c4d6ad30dbc56401 (cited by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
2° de resultaten van het archeologisch vooronderzoek;
3° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
4° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
5° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
6° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek en de archeologische opgraving.
De archeologienota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-935a8ae7415825bc013c553e (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
De archeologische opgraving, die beperkt is tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk. Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-5851df158ca50db84d3e2603 (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-5f334df279dbd3f3f7469f33 (cited by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente. Als de nota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de nota aan het agentschap.
Die nota bevat minstens de volgende gegevens:
1° de resultaten van het archeologisch vooronderzoek met ingreep in de bodem;
2° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
3° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
4° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
5° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving.
De nota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de nota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-c935197ffa0a20ffb6494412 (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
De archeologische opgraving, beperkt tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk.
Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-96448493b6489d8db891761d (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Het agentschap stelt een databank van toelatingen en meldingen van vooronderzoek met ingreep in de bodem, archeologienota's en nota's digitaal beschikbaar. Die databank bevat:
1° de aanvragen tot toelating van een archeologisch vooronderzoek met ingreep in de bodem als vermeld in artikel 5.4.6, § 1, en de beslissing die daarover is genomen in eerste administratieve aanleg, vermeld in artikel 5.4.6, § 2;
2° de archeologienota's, vermeld in artikel 5.4.8, eerste lid, en artikel 5.4.12, eerste lid, en de beslissingen die daarover zijn genomen in eerste administratieve aanleg, vermeld in artikel 5.4.9, eerste lid, en artikel 5.4.13, eerste lid;
3° de nota's, vermeld in artikel 5.4.16, eerste lid, en de beslissingen die daarover zijn genomen in eerste administratieve aanleg, vermeld in artikel 5.4.17, eerste lid;
4° de in beroep genomen beslissingen over de aanvragen tot toelating van archeologisch vooronderzoek met ingreep in de bodem, vermeld in artikel 5.4.6, § 3;
5° de in beroep genomen beslissingen over de archeologienota's, vermeld in artikel 5.4.9, derde lid, en artikel 5.4.13, derde lid;
6° de in beroep genomen beslissingen over de nota's, vermeld in artikel 5.4.17, derde lid;
7° de adviezen van de Vlaamse Commissie Onroerend Erfgoed over de in beroep genomen beslissingen over de aanvragen tot toelating van archeologisch vooronderzoek met ingreep in de bodem, de archeologienota's en de nota's, vermeld in artikel 5.4.6, § 3, artikel 5.4.9, derde lid, artikel 5.4.13, derde lid, en artikel 5.4.17, derde lid.
De Vlaamse Regering kan de nadere regels over de vorm van de databank en de toegang ertoe bepalen.
```

### flemish-heritage-decree-2013 p-70b3f0e8061fcfaeee8fbce1 (cited by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Als het digitale platform, vermeld in de artikelen 5.4.6, 5.4.8, 5.4.12, 5.4.20, 5.4.21 en 5.5.4 omwille van technische redenen onbeschikbaar is, kan de erkende archeoloog of het agentschap indienen of verzenden per beveiligde zending.
```

### flemish-heritage-decree-2013 p-405918af06522bc8afe20dc7 (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
De erkende archeoloog meldt aan het agentschap de aanvang van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving met het oog op wetenschappelijke vraagstellingen. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
De erkende archeoloog bezorgt binnen zestig dagen na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem of de archeologische opgraving een archeologierapport aan het agentschap via het digitale platform dat het agentschap daarvoor ter beschikking stelt. Dit archeologierapport omvat minstens :
1° een beknopte beschrijving van de uitgevoerde werken en de resultaten;
2° een beschrijving van de verdere aanpak.
De erkende archeoloog bezorgt binnen twee jaar na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem of de archeologische opgraving een eindverslag aan het agentschap via het digitale platform dat het agentschap daarvoor ter beschikking stelt overeenkomstig de vastgestelde code van goede praktijk.
De erkende archeoloog publiceert het eindverslag. De Vlaamse Regering bepaalt de nadere regels daarvoor.
De eindverslagen van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgravingen met het oog op wetenschappelijke vraagstellingen worden digitaal ontsloten. De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-foreign-workers-government-decree-2018 p-e58c01e2e1c031e2bb117e28 (context by lk-e2e91c92-d952-4ca1-a236-00b305854907)

```text
§1. De toelating tot arbeid wordt geweigerd als:
1° de aanvraag onvolledige, onjuiste, vervalste of onrechtmatig verkregen gegevens, verklaringen of onrechtmatig verrichte aanpassingen bevat;
2° de toelatingsvoorwaarden, vermeld in artikel 4, artikel 4/1 of artikel 5 van de wet van 30 april 1999, of in de uitvoeringsbesluiten niet zijn vervuld;
3° de werkgever, de gastentiteit of de werknemer zich niet houdt aan de bijzondere voorwaarden, vermeld in artikel 10;
4° de werkgever of de gastentiteit de wettelijke en de reglementaire verplichtingen voor de tewerkstelling van werknemers niet naleeft, met inbegrip van de loon- en andere arbeidsvoorwaarden die voor de tewerkstelling gelden;
5° de natuurlijke persoon die optreedt in naam en voor rekening van de werkgever en tevens bemiddelt tussen werkgever en werknemer, de wettelijke verplichtingen inzake private arbeidsbemiddeling niet naleeft, vermeld in hoofdstuk 2 van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
6° de tewerkstelling strijdig is met de openbare orde of de openbare veiligheid, met de wetten en reglementen, of met de internationale overeenkomsten en akkoorden over de indienstneming en de tewerkstelling van buitenlandse werknemers;
7° aan de tewerkstelling onvoldoende inkomsten verbonden zijn die de werknemer in staat stellen te voorzien in zijn behoeften of in de behoeften van die van zijn gezin als bepaald in art. 76, § 1;
8° de onderneming of de gastentiteit is opgericht of opereert met als belangrijkste doel de binnenkomst van buitenlandse werknemers te vergemakkelijken, of geen economische of maatschappelijke activiteiten uitvoert;
9° de werkgever gedurende een periode van zes maanden voorafgaand aan de aanvraag een volledige betrekking heeft afgeschaft om de vacature te creëren die de werkgever met die aanvraag wil vervullen.
De weigeringsgrond, vermeld in het eerste lid, 7°, is niet van toepassing op aanvragen van personen als vermeld in artikel 17, eerste lid, 8°, 10°, 11° en 18°.
De weigeringsgrond, vermeld in het eerste lid, 9°, is niet van toepassing op aanvragen van personen als vermeld in artikel 17, eerste lid, 3°, 6° en 7°, en op aanvragen van seizoenarbeiders als vermeld in afdeling 2 van hoofdstuk 8.
```

### flemish-foreign-workers-government-decree-2018 p-5dd8a2366ca09cea18fa150a (cited by lk-e2e91c92-d952-4ca1-a236-00b305854907)

```text
§ 2. De toelating tot arbeid kan geweigerd worden als:
1° tegen de werkgever, de gastentiteit, of hun bestuurders of tegen de mandataris gedurende drie jaar voor de aanvraag een sanctie uitgesproken is op grond van een van de volgende bepalingen:
a) artikel 12/1, §1, artikel 12/3, §1, of artikel 12/4 van de wet van 30 april 1999;
b) artikel 13/5, en 13/6, §2, §4, of §5, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004;
c) artikel 22 van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen;
d) artikel 175/1, §1, artikel 181, §1, of artikel 181/1 van het Sociaal Strafwetboek;
e) artikel 229, 232, 233, 234 of 235 van het Sociaal Strafwetboek;
f) artikel 433quinquies tot en met artikel 433octies van het Strafwetboek;
2° de werkgever, de gastentiteit, de mandataris of de werknemer gedurende drie jaar voor de aanvraag onjuiste, vervalste of onrechtmatig verkregen gegevens, verklaringen of onrechtmatig verrichte aanpassingen heeft gebruikt bij een aanvraag van een toelating tot arbeid;
3° de werkgever, de gastentiteit of diens bestuurders in staat van faillissement of van kennelijk onvermogen verkeren, het voorwerp uitmaken van een procedure tot faillietverklaring, of de voorbije vijf jaar failliet zijn verklaard, of een gerechtelijke reorganisatie hebben aangevraagd of verkregen;
4° het doel ervan is een ethische rekrutering te verzekeren in de sectoren die in het land van oorsprong een tekort aan gekwalificeerde werknemers hebben;
5° gedurende een jaar voor de aanvraag een toelating tot arbeid voor dezelfde werknemer in dezelfde categorie geweigerd of ingetrokken werd, zonder dat de aanvrager nieuwe elementen kan laten gelden;
6° de werkgever of de gastentiteit zich niet houdt aan de bepalingen van de fiscale, sociaalrechtelijke of vennootschapsrechtelijke wetgeving;
7° de kredietwaardigheid van de onderneming of de gastentiteit ongunstig is;
8° de werkgever of de gastentiteit onvoldoende economische of maatschappelijke activiteiten uitoefent die de tewerkstelling van buitenlandse werknemers verantwoordt;
9° de onderneming waarin buitenlandse werknemers zullen worden tewerkgesteld, minder dan drie jaar geleden is opgericht of geen personeelsleden in dienst heeft;
10° het personeelsbestand van de onderneming of de gastentiteit voor meer dan 80% bestaat uit buitenlandse arbeidskrachten met een toelating tot arbeid van bepaalde duur.
De weigeringsgrond, vermeld in het eerste lid, 4°, is alleen van toepassing op aanvragen van personen als vermeld in artikel 17, eerste lid, 3°.
De weigeringsgronden, vermeld in het eerste lid, 1°, e) en f), en 7° tot en met 10°, zijn niet van toepassing op de aanvragen van personen als vermeld in artikel 17, eerste lid, 3°, 6°, 7°, 8° en 18°, of op de aanvragen van seizoenarbeiders als vermeld in afdeling 2 van hoofdstuk 8.
Bij de beoordeling van de toelating tot arbeid houdt het personeelslid van de bevoegde overheid dat conform artikel 2, §4, is aangewezen rekening met de specifieke omstandigheden die eigen zijn aan de aanvraag, de belangen van de buitenlandse werknemer, het economische belang van de werkgever en het evenredigheidsbeginsel.
```

### flemish-foreign-workers-government-decree-2018 p-203c8bd2208d55c4e00a2641 (context by lk-e2e91c92-d952-4ca1-a236-00b305854907)

```text
§1. De toelating tot arbeid wordt ingetrokken als:
1° voor de aanvraag gebruikgemaakt is van bedrieglijke praktijken, onvolledige, onjuiste of vervalste verklaringen, of als onrechtmatig verkregen gegevens werden bezorgd of onrechtmatig aanpassingen werden verricht;
2° de onderneming of de gastentiteit is opgericht of opereert met als belangrijkste doel de binnenkomst van buitenlandse werknemers te vergemakkelijken, of geen economische of maatschappelijke activiteiten uitvoert;
3° de tewerkstelling strijdig is met de openbare orde of openbare veiligheid, met de wetten en reglementen, of met de internationale overeenkomsten en akkoorden over de indienstneming en tewerkstelling van werknemers van buitenlandse nationaliteit;
4° de werkgever of de gastentiteit de wettelijke en reglementaire verplichtingen voor de tewerkstelling van werknemers niet nakomt, met inbegrip van de loon- en andere arbeidsvoorwaarden die gelden voor de werknemers;
5° de werkgever, de gastentiteit of de werknemer zich niet houdt aan de bijzondere voorwaarden, vermeld in artikel 10.
```

### flemish-foreign-workers-amendment-2025-11-28 p-3a330f3ce496a8f0b1f1cbf7 (context by lk-e2e91c92-d952-4ca1-a236-00b305854907)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, gewijzigd bij de besluiten van de Vlaamse Regering van 8 januari 2021 en 8 maart 2024, wordt een punt 19°/1 ingevoegd, dat luidt als volgt:
“19°/1 VDAB: de Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding, opgericht bij het decreet van 7 mei 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap “Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding”;”.
```

### flemish-foreign-workers-amendment-2025-11-28 p-f3bd110eb5969adf722977c0 (cited by lk-e2e91c92-d952-4ca1-a236-00b305854907)

```text
In artikel 12, §2, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 januari 2021, vervangen bij het besluit van de Vlaamse Regering van 8 maart 2024 en gewijzigd bij het besluit van de Vlaamse Regering van 12 september 2025 worden de volgende wijzigingen aangebracht:
1° punt 1° en 2° worden vervangen door wat volgt:
“1° tegen de werkgever, de gastentiteit, of hun bestuurders of tegen de mandataris gedurende drie jaar voor de aanvraag een sanctie uitgesproken is op grond van een van de volgende bepalingen:
a) artikel 12/1, §1, artikel 12/3, §1, of artikel 12/4 van de wet van 30 april 1999;
b) artikel 13/5, en 13/6, §2, §4, of §5, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004;
c) artikel 22 van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen;
d) artikel 175/1, §1, artikel 181, §1, of artikel 181/1 van het Sociaal Strafwetboek;
e) artikel 229, 232, 233, 234 of 235 van het Sociaal Strafwetboek;
f) artikel 433quinquies tot en met artikel 433octies van het Strafwetboek;
2° de werkgever, de gastentiteit, de mandataris of de werknemer gedurende drie jaar voor de aanvraag onjuiste, vervalste of onrechtmatig verkregen gegevens, verklaringen of onrechtmatig verrichte aanpassingen heeft gebruikt bij een aanvraag van een toelating tot arbeid;”;
2° er wordt een punt 10° toegevoegd, dat luidt als volgt:
“10° het personeelsbestand van de onderneming of de gastentiteit voor meer dan 80% bestaat uit buitenlandse arbeidskrachten met een toelating tot arbeid van bepaalde duur.”;
3° in het derde lid wordt de zinsnede “eerste lid, 7° tot en met 9°” vervangen door de zinsnede “eerste lid, 1°, e) en f), en 7° tot en met 10°”.
```

### flemish-foreign-workers-amendment-2025-11-28 p-019cd8e06bc0c52c2d6def8e (context by lk-e2e91c92-d952-4ca1-a236-00b305854907)

```text
In artikel 13, §2, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 januari 2021, vervangen bij het besluit van de Vlaamse Regering van 8 maart 2024 en gewijzigd bij het besluit van de Vlaamse Regering van 12 september 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, inleidende zin, worden de woorden “werkgever of de gastentiteit” vervangen door de zinsnede “werkgever, de gastentiteit of hun bestuurders”;
2° aan het eerste lid, 1°, worden een punt e) en f) toegevoegd, die luiden als volgt:
“e) artikel 229, 232, 233, 234 of 235 van het Sociaal Strafwetboek;
f) artikel 433quinquies tot en met artikel 433octies van het Strafwetboek;”;
3° in het derde lid wordt de zinsnede “eerste lid, 4°” vervangen door de zinsnede “eerste lid, 1°, e) en f), en 4°”.
```

### flemish-foreign-workers-amendment-2025-11-28 p-e4fd009243bcdce0d73b5304 (context by lk-e2e91c92-d952-4ca1-a236-00b305854907)

```text
§3. De minister legt het bedrag van de retributie, vermeld in paragraaf 1, vast. Dat bedrag wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond.
De minister deelt het bedrag van de retributie mee aan de Vlaamse Regering.”.
```

### flemish-foreign-workers-amendment-2025-11-28 p-88847a971819fdff33d935a8 (cited by lk-e2e91c92-d952-4ca1-a236-00b305854907)

```text
De aanvragen voor een toelating tot arbeid die zijn ingediend uiterlijk op 31 december 2025, worden beoordeeld conform de bepalingen van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, zoals van kracht vóór 1 januari 2026.
De toelatingen tot arbeid die toegekend zijn met toepassing van artikel 18, §1, van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers vóór 1 januari 2026, blijven geldig totdat ze verstrijken. Aanvragen tot hernieuwing van die toelating die zijn ingediend door dezelfde werkgever voor dezelfde functie, worden beoordeeld op basis van de bepalingen zoals van kracht vóór 1 januari 2026.
```

### flemish-foreign-workers-amendment-2025-11-28 p-616c26cb9ca9badcb08aaee4 (cited by lk-e2e91c92-d952-4ca1-a236-00b305854907)

```text
Dit besluit treedt in werking op 1 januari 2026, met uitzondering van de artikelen 9, 13 en 15, die in werking treden op een datum die de Vlaamse minister, bevoegd voor werk, bepaalt.
```

### flemish-foreign-workers-amendment-2025-11-28 p-1cb06ef3ec676e4edf2e9a00 (context by lk-e2e91c92-d952-4ca1-a236-00b305854907)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-permit-government-decree-2015 p-e9d4aeeb7ed97f6b3cb0abf3 (context by lk-e71445b9-af84-4c09-9ae4-c15bd8e10b55)

```text
m²
m²
volume
m³
m³
hoogste nokhoogte
m
m
hoogste kroonlijsthoogte aan de voorgevel
m
m
5
Op welk type gebouw heeft de aanvraag betrekking?
Als het een nieuw gebouw betreft, hoeft u in de kolom bestaande toestand niets aan te kruisen.
toestand na de werken
bestaande toestand
vrijstaand gebouw
vrijstaand gebouw
halfopen bebouwing
halfopen bebouwing
```

### flemish-permit-government-decree-2015 p-f557f7927952477a820f99d1 (cited by lk-e71445b9-af84-4c09-9ae4-c15bd8e10b55)

```text
gesloten bebouwing
gesloten bebouwing
6
Vul de gegevens in van de ondergrondse delen van het gebouw.
Als het een nieuw gebouw betreft, hoeft u de kolom bestaande toestand niet in te vullen. Als er geen ondergrondse delen zijn, vult u 0 in.
toestand na de werken
bestaande toestand
nuttige vloeroppervlakte
m²
m²
volume
m³
m³
diepte
m
m
7
Wat is de referentiehoogte van het gebouw?
Deze informatie is belangrijk in het kader van de brandwetgeving. De referentiehoogte is de afstand tussen het laagste peil van de weg die brandweerwagens kunnen gebruiken rond het gebouw en het hoogste afgewerkte vloerpeil van het gebouw. Er zijn drie soorten normen:
voor laagbouw (referentiehoogte minder dan 10 meter)
```

### flemish-permit-government-decree-2015 p-81c2018e44b3984f06aef2b6 (cited by lk-e71445b9-af84-4c09-9ae4-c15bd8e10b55)

```text
voor middelhoogbouw (referentiehoogte tussen 10 en 25 meter)
voor hoogbouw (referentiehoogte meer dan 25 meter)
m
8
Bedraagt de referentiehoogte meer dan 15 meter?
nee
ja
Ik voeg bij mijn aanvraag als addendum B34 het vooradvies van de hulpverleningszone (brandweer) en verklaar dat de aanvraag rekening houdt met de in het vooradvies geformuleerde opmerkingen
Ik voeg bij mijn aanvraag als addendum B34 het vooradvies van de hulpverleningszone (brandweer) en een beschrijving van de wijze waarop ik met de geformuleerde opmerkingen ben omgegaan
Ik verklaar dat ik het vooradvies van de hulpverleningszone (brandweer) meer dan vijfenveertig dagen geleden heb gevraagd en dat ik tot op vandaag nog geen vooradvies heb ontvangen
9
Wordt er in het gebouw energie verbruikt om een specifieke binnentemperatuur te bereiken?
Het betreft hier verwarming of koeling.
ja
nee
10
Vul de gegevens in over de parkeermogelijkheden in het gebouw zelf.
De parkeerplaatsen buiten het gebouw telt u hier niet mee.
totaal aantal parkeerplaatsen
aantal aangepaste en voorbehouden parkeerplaatsen
```

### flemish-permit-government-decree-2015 p-c3040c02631e916e074d3926 (context by lk-e71445b9-af84-4c09-9ae4-c15bd8e10b55)

```text
aantal plaatsen voor fietsen
11
Vul de gegevens van de hoofdfuncties in.
In de kolom nuttige oppervlakte vermeldt u de nuttige oppervlakte van de functie na de werken. Als het een nieuw gebouw betreft, hoeft u de kolom bestaande hoofdfuncties niet in te vullen.
hoofdfuncties na de werken
bestaande hoofdfuncties
nuttige oppervlakte
wonen
wonen
m²
detailhandel (winkel)
detailhandel (winkel)
m²
dancing, restaurant en café
dancing, restaurant en café
m²
kantoorfunctie, dienstverlening en vrije beroepen
kantoorfunctie, dienstverlening en vrije beroepen
m²
land- en tuinbouw in de ruime zin
```

### flemish-permit-government-decree-2015 p-4e0dd9aecb5b28667edcfedc (cited by lk-e71445b9-af84-4c09-9ae4-c15bd8e10b55)

```text
Addendum B12 Industrie en bedrijvigheid – gegevens van het gebouw
1
Vul dit addendum in voor elk gebouw waarop de aanvraag betrekking heeft.
2
Wat is het nummer van het gebouw op de plannen?
3
Wat is het nummer van de unit op de plannen?
4
Vul de gegevens in van het gedeelte industrie en bedrijvigheid.
totale nuttige vloeroppervlakte van het deel productie en opslag
m²
totale nuttige vloeropp. van het deel ondersteunende functies
m²
aantal uitgangen en nooduitgangen
totale breedte van de uitgangen en nooduitgangen
m
5
Tot welke klasse behoort het gebouw op basis van de brandbelasting voor industriegebouwen?
Deze informatie is belangrijk in het kader van de brandwetgeving. Voor industriegebouwen is niet de hoogte van het gebouw bepalend, maar wel de brandbelasting per m², uitgedrukt in MJ/m², zoals bepaald in het koninklijk besluit van 7 juli 1994.
klasse A. De brandbelasting bedraagt minder dan 350 MJ/m². Ga naar vraag 7.
```

### flemish-permit-government-decree-2015 p-ab40dc4ddc8542fac3ccfc71 (cited by lk-e71445b9-af84-4c09-9ae4-c15bd8e10b55)

```text
klasse B. De brandbelasting bedraagt tussen 350 MJ/m² en 900 MJ/m².
klasse C. De brandbelasting bedraagt meer dan 900 MJ/m².
6
Vul hier in hoe u omgaat met de brandwetgeving voor gebouwen klasse B en C
Ik voeg bij mijn aanvraag als addendum B34 het vooradvies van de hulpverleningszone (brandweer) en verklaar dat de aanvraag rekening houdt met de in het vooradvies geformuleerde opmerkingen
Ik voeg bij mijn aanvraag als addendum B34 het vooradvies van de hulpverleningszone (brandweer) en een beschrijving van de wijze waarop ik met de geformuleerde opmerkingen ben omgegaan
Ik verklaar dat ik het vooradvies van de hulpverleningszone (brandweer) meer dan vijfenveertig dagen geleden heb gevraagd en dat ik tot op vandaag nog geen vooradvies heb ontvangen
7
Voert u stedenbouwkundige handelingen uit aan een bedrijfswoning bij een gebouw met de functie industrie en bedrijvigheid?
ja, aan een van de bedrijfsgebouwen die een vrijstaande bedrijfswoning is. Ga naar vraag 7.
ja, aan een bedrijfswoning die deel uitmaakt van het bedrijfsgebouw. Ga naar vraag 7.
nee. U hoeft de volgende vraag niet in te vullen.
8
Vul de gegevens in van de bedrijfswoning.
totale nuttige vloeroppervlakte
m²
aantal slaapkamers
```

### flemish-permit-government-decree-2015 p-a8c25c42ecce0d3880804f7f (context by lk-e71445b9-af84-4c09-9ae4-c15bd8e10b55)

```text
Addendum B13 Land- en tuinbouw in de ruime zin – gegevens van het complex
1
Vul dit addendum in voor elk land- en tuinbouwcomplex waarop de aanvraag betrekking heeft.
2
Vul de gegevens in van het complex.
Als het een nieuw gebouw is, kruist u geen hokjes aan in de kolom bestaande toestand.
toestand na de werken
bestaande toestand
aantal gebouwen uitgezonderd glasconstructies (serres)
aantal gebouwen uitgezonderd glasconstructies (serres)
totaal aantal glasconstructies (serres)
totaal aantal glasconstructies (serres)
3
Wat zijn de hoofdactiviteiten van het land- en tuinbouwcomplex?
Als het een nieuw complex is, kruist u geen hokjes aan in de kolom bestaande toestand.
toestand na de werken
bestaande toestand
veeteelt
veeteelt
aquacultuur
```

### flemish-permit-government-decree-2015 p-dbe8113a54c3387f35d8d2f1 (context by lk-e71445b9-af84-4c09-9ae4-c15bd8e10b55)

```text
Addendum B11 Industrie en bedrijvigheid – gegevens van het complex
1
Vul dit addendum in voor elk complex waarop de aanvraag betrekking heeft.
2
Vul de gegevens van het hele complex in.
aantal gebouwen in het complex na de werken
aantal bestaande gebouwen in het complex
maximumaantal toegelaten personen
aantal uitgangen en nooduitgangen
totale breedte van de uitgangen en nooduitgangen
m
```

### flemish-materials-decree-2011 p-32df2c1b2328b7b230b4999b (context by lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
22° /1 niet-gevaarlijke afvalstof: een afvalstof die geen gevaarlijke afvalstof is;
23° nuttige toepassing : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
24° preventie : maatregelen die worden genomen voordat een stof of voorwerp afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van voorwerpen of de verlenging van de levensduur van voorwerpen;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid;
c) het gehalte aan schadelijke stoffen in materialen;
25° recyclage : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dat omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
25° /1 regeling voor uitgebreide producentenverantwoordelijkheid: een reeks maatregelen die de Vlaamse Regering conform artikel 21 vaststelt om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase in de levenscyclus van een product;
25° /2 stedelijk afval: gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakkingen, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, grofvuil, met inbegrip van matrassen en meubels, en gemengd afval en gescheiden ingezameld afval uit andere bronnen dan de voormelde bronnen als de aard en samenstelling van dat afval vergelijkbaar zijn met de aard en samenstelling van afval van huishoudens. Stedelijk afval omvat geen afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval;
26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
27° voorbereiding voor hergebruik : elke nuttige toepassing die bestaat uit het controleren, schoonmaken of repareren, waarbij voorwerpen of componenten van voorwerpen die afvalstoffen zijn geworden, worden klaargemaakt zodat ze kunnen worden hergebruikt zonder dat verdere voorbehandeling nodig is.
De definitie, vermeld in het eerste lid, 25° /2, doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer aan publieke of private actoren.
```

### flemish-materials-decree-2011 p-3a06740228cef90a730b76c8 (cited by lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 2. Voor de toepassing van afdeling 6 van hoofdstuk 3 wordt verstaan onder:
1° asbest: de vezelachtige silicaten actinoliet, amosiet, anthofylliet, chrysotiel, crocidoliet en tremoliet;
1° /1 asbestveilig: een toestand waarin bij normaal gebruik van de constructie geen blootstellingsrisico's kunnen ontstaan voor mens en milieu doordat:
a) men zich heeft ontdaan van:
1) alle eenvoudig bereikbare hechtgebonden asbesthoudende materialen met niet-laag risico;
2) alle eenvoudig bereikbare niet-hechtgebonden asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister met een laag risico;
3) alle dak- en gevelbekledingen, dakgoten, rookgaskanalen en hemelwaterafvoerkanalen bestaande uit asbestcement als ze zich aan de buitenzijde bevinden;
4) alle eenvoudig bereikbare asbesthoudende materialen die een afvalstof zijn, met uitzondering van uitgegraven of onuitgegraven steenslag, bodemen puinlagen;
5) alle eenvoudig bereikbare asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister, die werden ingesloten of bedekt als risicobeheersmaatregel als vermeld in artikel 33/1, § 2;
b) de resterende asbesthoudende materialen veilig worden beheerd;
1°/3 asbestinventarisattest: attest afgeleverd door de OVAM voor een toegankelijke constructie met risicobouwjaar na het uitvoeren van de asbestinventaris, vermeld in artikel 33/10;
1°/4 asbestinventarisattest gemene delen: afzonderlijk asbestinventarisattest voor de gemene delen bij mede-eigendom van een toegankelijke constructie met risicobouwjaar;
1°/5 asbestinventarisattest gemeenschappelijk gebruikte delen: afzonderlijk asbestinventarisattest bij splitsing van het attest van een toegankelijke constructie met risicobouwjaar die toebehoort aan één eigenaar voor de delen, die gemeenschappelijk gebruikt worden door verschillende gebruikers in de constructie;
2° constructie met risicobouwjaar: de constructie met inbegrip van al wat onroerend is geworden door bestemming of incorporatie, met bouwjaar 2000 of ouder, met uitsluiting van de openbare ondergrondse infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie. Een constructie is een gebouw, een bouwwerk, een vaste inrichting, een verharding met uitzondering van steenslag, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
3° eenvoudig bereikbare asbesthoudende materialen: de asbesthoudende materialen die waar te nemen en weg te nemen zijn zonder de bouwkundige integriteit van een constructie of erfgoedkenmerken van een beschermd onroerend erfgoed aan te tasten binnen de normale beheers- en onderhoudscycli of een vergelijkbare stilstand bij industriële installaties. Asbesthoudende materialen die bedekt zijn door een ander materiaal, met uitzondering van een laag verf, coating, behang, kunststof of textiel, zijn niet eenvoudig bereikbaar, tenzij het bedekkend materiaal kan worden weggenomen zonder het bedekkende materiaal te beschadigen;
4° eigenaar: de volle of blote eigenaar. Wanneer het eigendomsrecht in onverdeeldheid is, wordt elk van de onverdeelde houders van dat recht hoofdelijk en ondeelbaar beschouwd als eigenaar;
4° /1 gebouweenheid: een in functioneel opzicht zelfstandige eenheid binnen een gebouw;
5° hechtgebonden asbesthoudende materialen: asbesthoudende materialen waarin de asbestvezels in oorsprong sterk gebonden zijn door een bindmiddel dat hoofdzakelijk bestaat uit cement, bitumen, mastiek, kunststof of lijm;
5° /1 laag risico: als op basis van de aard, de staat en het voorkomen van de asbesthoudende materialen het weinig waarschijnlijk is dat asbestvezels kunnen vrijkomen;
6° niet-hechtgebonden asbesthoudende materialen: alle asbesthoudende materialen die niet hechtgebonden zijn;
```

### flemish-materials-decree-2011 p-20488a47ae988cacdc628ca9 (cited by lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
7° openbare, technische toegankelijke constructie met risicobouwjaar: een voor mensen toegankelijke constructie met risicobouwjaar die van openbaar nut is met hoofdzakelijk technische functie vervat onder kunstwerken en lijninfrastructuur en hun aanhorigheden;
8° overdracht: het onder levenden overdragen van een eigendomsrecht, het onder levenden vestigen of overdragen van een recht van vruchtgebruik, een erfpacht, een opstalrecht of een zakelijk recht van gebruik. Een onteigening en een erfenis worden niet beschouwd als een overdracht;
8° /1 risicobeheersmaatregel: een tijdelijke maatregel die erop gericht is om voor een asbesthoudend materiaal een laag risico te verkrijgen in afwachting van het wegnemen van het asbesthoudende materiaal;
9° toegankelijke constructie met risicobouwjaar: elke constructie met risicobouwjaar die mensen binnen kunnen betreden. Een constructie kan binnen betreden worden als ze minstens bestaat uit een dak dat gedragen wordt door constructie-elementen, en als een mens er normaal in kan staan of lopen;
10° publieke constructie met risicobouwjaar: elke constructie met risicobouwjaar die een publieke organisatie huisvest die aan een groot aantal personen overheidsdiensten verstrekken. Een publieke organisatie is een overheid, een parastatale, of een organisatie die publieke diensten aanbiedt die door een overheid worden verzorgd, uitbesteed of gesubsidieerd;
10° /1 veilig beheer: voor laag risico asbesthoudende materialen maatregelen nemen zodat ze deze status behouden en voor niet eenvoudig bereikbare materialen die een afvalstof zijn alle maatregelen nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken;
11° wooneenheid: een gebouweenheid die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren.
```

### flemish-materials-decree-2011 p-6f5bf045fae89160643411c2 (context by lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§1. De Vlaamse Regering kan eisen dat een grondstofverklaring wordt afgeleverd die aantoont dat aan de voorwaarden en criteria, vermeld in artikel 36, 37 en 39, is voldaan.
De OVAM beslist over de aanvragen voor het afleveren van een grondstofverklaring.
De Vlaamse Regering kan nadere regels vaststellen voor de procedure voor het afleveren van een grondstofverklaring en de voorwaarden van een grondstofverklaring.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-db3c3675f6f960b55a3167a5 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-11da2751c659d1575dd4e89d (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c4875976d2ba53a0357235c5 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-8841802ee237c48a06bbc856 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-vlarem-ii-1995 p-3b02e6b8ff43423a5e982793 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Enkel de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd.
```

### flemish-vlarem-ii-1995 p-4574510b363dd9071d29964f (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§6. Als de houder een inhoud heeft die groter is dan 2000 l is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken.
```

### flemish-vlarem-ii-1995 p-04422146e65b6097f298c58c (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§7. Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-6dcc8da2eb557b61ef05032b (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§8. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-vlarem-ii-1995 p-4c4111dd0b48a358102b8586 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.2.6. (vanaf 2025-01-01)
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Brandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000
In afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek overeenkomstig artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.2.8. en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-2cf67269a1f3f87ae385c2d6 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.
Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-05f5d7c050d8ee6026d81f8c (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-1ceb0f7949bf00cb15f622ca (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
- vezelbeton;
- spuitbeton;
- metselwerk in baksteen;
- metselwerk in betonblokken.
2. STABILITEIT
Bij het ontwerp van de groeve en de onderdelen waaruit zij bestaat, dient tekening gehouden met volgende belastingen:
- de optredende gronddrukken en grondwaterdrukken;
- de lastverdeling van de tank op de groeve;
- de daklasten
De berekening en de dimensionering gebeurt in overeenkomst met de hiervoor geldende normen.
3. WATERDICHTHEID VAN DE GROEVE
De waterdichtheid van de groeve kan verzekerd worden volgens de regels beschreven in hoofdstuk 6.5 van aflevering 6 van de Technische Voorschriften van het Algemeen Bestek voor de uitvoering van Privé-Bouwwerken.
4. VLOEISTOFDICHTHEID
Ten einde de vloeistofdichtheid van de groeve te verzekeren dient het sub 3 gekozen dichtheidssysteem bestand te zijn tegen de in de tank opgeslagen produkten.
5. AANBEVELING
Onverminderd de boven vermelde voorschriften kan men zich inspireren op de Regels van goed vakmanschap voor het bouwen van opslagplaatsen voor mengmest in bijlage 4, hoofdstuk I.
6. OPVULING VAN DE GROEVE
Indien bij metalen houders, de groeve wordt opgevuld met zand, aarde of een andere materiaal dan moet door een bevoegd corrosiebureau worden bevestigd dat de aangebrachte grond “weinig corrosief” is, geen bestanddelen bevat die kunnen leiden tot een mechanische beschadiging van de wand of van een corrosiewerende buitenbekleding, of dat het materiaal inert is t.o.v. de houder, zijn bekleding, de opgeslagen vloeistof en het materiaal van de wanden en vloeren. Zo mag de eventuele opvulgrond geen as, gepollueerde of zure grond, steenafval, organisch afval of hoge zoutconcentraties bevatten. De opvulling van de groeve is verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor houders van thermohardende kunststoffen dient er op gelet dat het aanvulmateriaal geen elementen bevat elke kunnen aanleiding geven tot mechanische beschadiging van de wand, of dat het materiaal inert is t.o.v. de opgeslagen vloeistof en het materiaal van de wanden en vloeren.
7. CODES VAN GOEDE PRAKTIJK
```

### flemish-vlarem-ii-1995 p-da0278e595518f6e219a7467 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
BIJLAGE 5.51.3 (vanaf 2017-02-23)
Deel 2
Criteria voor de indeling van genetisch gemodificeerde micro-organismen en organismen in risicoklasse 1
A. Micro-organismen
B. Dieren
C. Genetisch gemodificeerde micro-organismen
Een genetisch gemodificeerd micro-organismen wordt ondergebracht in risicoklasse 1 als aan al de volgende criteria voldaan is.
i) Het ouder- of gastheermicro-organisme mag niet pathogeen zijn voor de mens, voor dieren of planten.
ii) De vector en het insert moeten van die aard zijn dat ze het genetisch gemodificeerde micro-organisme niet belasten met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan verwekken bij de mens, bij dieren of planten of een negatief effect kan hebben op het leefmilieu.
Voor de interpretatie van deze drie vooropgestelde criteria worden de hiernavolgende richtsnoeren gebruikt.
1° De criteria i) tot en met ii) hebben betrekking op immunocompetente mensen en gezonde dieren of planten.
2° Met betrekking tot criterium i) worden de hieronder opgesomde richtsnoeren nageleefd.
a) Om te beslissen of het ouder- of gastheermicro-organisme schadelijke effecten kan hebben op het leefmilieu of een ziekte kan verwekken bij dier- of plantensoorten, moet het leefmilieu in acht genomen worden dat vermoedelijk wordt blootgesteld aan dit GGM.
b) Niet-virulente stammen van erkende pathogene soorten kunnen beschouwd worden als onwaarschijnlijk voor het veroorzaken van ziekten en dus voldoen aan criterium i). In dat geval moet aan minstens een van de volgende voorwaarden voldaan zijn:
1) de niet-virulente stam heeft een voorgeschiedenis van een vaststaand veilig gebruik in het laboratorium en/of in de industrie en geen negatieve impact heeft op de gezondheid van de mens, van dier- en plantensoorten;
2) de stam is op irreversibele wijze deficiënt in genetisch materiaal dat de virulentie bepaalt, of draagt stabiele mutaties die de virulentie voldoende verminderen.
Als het niet essentieel is alle virulentiedeterminanten te verwijderen van een pathogeen, moet speciale aandacht besteed worden aan genen die voor toxines coderen en aan virulentiedeterminanten die gecodeerd worden door plasmiden of fagen. In deze omstandigheden is een beoordeling geval per geval noodzakelijk.
c) De gastheer- of ouderstam/cellijn mag geen bekende contaminerende biologische agentia bevatten (symbionten, mycoplasmen, virussen, viroïden, enz.) die potentieel schadelijk zijn.
3° Met betrekking tot criterium ii), worden de hieronder opgesomde richtsnoeren nageleefd.
```

### flemish-vlarem-ii-1995 p-27f82285e1fd336095734bd5 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
a) De vector/het insert mag geen genen bevatten die coderen voor een actief eiwit of transcript (bijvoorbeeld virulentiedeterminanten, toxines, enz.) in een hoeveelheid of in een zodanige vorm dat dit het genetisch gemodificeerd micro-organisme belast met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten. In ieder geval, als de vector/het insert sequenties bevat die schadelijke eigenschappen tot expressie kunnen brengen in sommige micro-organismen, maar die het micro-organisme niet belasten met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten of negatieve effecten kan hebben op het leefmilieu, mag de vector/ het insert niet zelfoverdraagbaar zijn en moet deze/dit moeilijk te mobiliseren zijn.
b) Bij activiteiten op grote schaal moeten de volgende punten in acht genomen worden:
1) vectoren mogen niet zelfoverdraagbaar zijn, noch bestaan uit functionele overdraagbare sequenties. Zij moeten weinig mibiliseerbaar zijn;
2) om te beslissen of een vector/insert het genetisch gemodificeerd micro-organisme belast met een fenotype dat een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten, of negatieve effecten kan hebben op het leefmilieu, is het belangrijk om ervoor te zorgen dat de vector of het insert goed gekarakeriseerd is of dat de grootte ervan zo veel mogelijk beperkt blijft tot de genetische sequenties die noodzakelijk zijn voor het uitoefenen van de nagestreefde functie.
4° Met betrekking tot criterium iii) worden de hieronder opgesomde richtsnoeren nageleefd.
a) Om te beslissen of het genetisch gemodificeerd micro-organisme een ziekte kan veroorzaken bij dier- of plantensoorten, of negatieve effecten kan hebben op het leefmilieu, moet het leefmilieu in acht genomen worden dat vermoedelijk blootgesteld kan worden aan het GGM.
b) Bij activiteiten op grote schaal moeten, naast criterium iii), ook de volgende punten in acht genomen worden:
1) het genetisch gemodificeerd micro-organisme mag geen resistentiemerkers overdragen op micro-organismen of organismen, als dergelijke overdracht de ziektebehandeling zou benadelen;
2) het genetisch gemodificeerd mircro-organisme moet in de inrichting even veilig zijn als het gastheer- of oudermicro-organisme of organisme, of eigenschappen bezitten die zijn overleving en genenoverdracht beperken;
3) het genetisch gemodificeerd micro-organisme mag niet sporulerend zijn of zijn sporulatiemechanisme moet zodanig gewijzigd zijn dat zijn sporulatiecapaciteit maximaal beperkt is of zijn sporulatiefrequentie tot een minimum beperkt is.
c) Andere GGM’s die ondergebracht kunnen worden in risicoklasse 1, op voorwaarde dat zij geen negatieve effecten hebben op het leefmilieu en voldoen aan de vereisten van punt i), zijn de micro-organismen die opgebouwd zijn uitgaande van één enkel prokaryoot gastheerorganisme (met inbegrip van zijn eigen plasmiden, springende genen en virussen), of uitgaande van één enkel eukaryoot gastheerorganisme (met inbegrip van zijn chloroplasten, mitochondria, plasmiden, maar met uitsluiting van virussen), of volledig bestaan uit genensequenties afkomstig van verschillende soorten die deze sequenties uitwisselen via bekende fysiologische processen. Vooraleer te beslissen of deze GGM’s ondergebracht kunnen worden in risicoklasse 1, moet nagegaan worden of zij vrijgesteld kunnen worden van het huidige besluit op grond van de bepalingen van bijlage 1.5.1.1.B, punt 4), rekening houdend met het feit dat zelfkloning beantwoordt aan het verwijderen van een nucleïnzuur uit een cel of organisme, gevolgd door herinbrengen van hetzelfde nucleïnezuur of een gedeelte ervan - met of zonder enzymatische, scheikundige of mechanische stap - in dezelfde cel (of cellijn) of in cellen van fylogenetisch nauwverwante soorten die op natuurlijke wijze genetisch materiaal uitwisselen met de donorsoorten.
B Transgene dieren
Deze criteria worden bepaald door de technisch deskundige.
C Transgene planten
Deze criteria worden bepaald door de technisch deskundige.
(verv. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.3 (vanaf 2017-02-23)
Deel 4
Referentielijsten en biologische risicoklassen van bepaalde micro-organismen en organismen (inclusief taxonomische synoniemen) als zodanig of als donor of recipiënt van genen bestemd voor ingeperkt gebruik in het laboratorium
Inhoudsopgave
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-54a5bd2554a78bdd0e7f0b1c (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§ 2. De lokalen worden alleen verwarmd door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen. In de lokalen geldt een rookverbod en worden geen werken verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat daarvoor de nodige voorzorgsmaatregelen zijn getroffen. Het rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen in de lokalen aangeplakt.
```

### flemish-vlarem-ii-1995 p-afcaf3bf92bf3bfb83e0bbef (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
totaal chroom | 5,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal koper | 4,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal lood | 1,0 | 0,50
totaal nikkel | 5,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal tin | | 0,50
totaal zilver | | 0,10
totaal zink | 7,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
cadmium :
galvanotechniek :
totaal cadmium | 0,60 | v.g.t.g.
totaal cadmium maandgemiddelde | 0,12
som metalen :
Cu+Ni+Zn+Cr+Pb | 15,0
(*) Op de datum van inwerkingtreding van deze voorwaarden hebben ze voorrang op de bijzondere milieuvoorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de vergunning die op die datum loopt, verder gelden.
c) Met behoud van de toepassing van de voorwaarden vermeld in dit artikel, gelden voor de inrichtingen, vermeld in rubriek 29.5.5 en 29.5.7, de volgende voorwaarden, tot en met 31 december 2018. Vanaf 1 januari 2019 gelden alleen de voorwaarden, vermeld in punt a) en b) :
o Afvalwaterstromen worden gescheiden overeenkomstig de noodzakelijke behandeling zodat een slibsamenstelling wordt verkregen waaruit de metalen gerecupereerd kunnen worden. De behandeling wordt uitgevoerd in batchreactoren.
o Cadmium- en kwikhoudende afvalwaterstromen worden afzonderlijk behandeld en bemonsterd. De maximumconcentraties in die afvalwaterstromen zijn :
totaal cadmium | 0,2 | mg/l
totaal kwik | 0,05 | mg/l
o Voor lozing in de openbare riolering of in oppervlaktewater wordt het afvalwater behandeld zodat de concentraties van de volgende substanties de volgende gehalten niet overschrijden :
```

### flemish-vlarem-ii-1995 p-36009889948c072c96281874 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
totaal chroom | 0,5 | mg/l
totaal chroom (VI) | 0,1 | mg Cr/l
totaal koper | 0,5 | mg/l
totaal lood | 0,5 | mg/l
totaal nikkel | 0,5 | mg/l
totaal zink | 0,5 | mg/l
vrij cyanide | 0,2 | mg/l
som van vluchtige organische halogeenverbindingen, matig vluchtige organische halogeenverbindingen | 0,1 | mg Cl/l
Die gehalten worden bereikt zonder enige vorm van verdunning.
Inrichtingen met een kleine metaalvracht (dat is een vracht waarbij het effluent van de afvalwaterbehandelingsinstallatie een som van totaal chroom, totaal koper, totaal lood, totaal nikkel en totaal zink bevat die kleiner is dan 200 gram per dag), mogen na motivatie door de vergunningverlenende overheid maximaal de volgende gehalten aan totaal chroom, totaal koper, totaal nikkel en totaal zink lozen :
totaal chroom | 2,0 | mg/l
totaal koper | 2,0 | mg/l
totaal nikkel | 2,0 | mg/l
totaal zink | 2,0 | mg/l
o Afvalwater van processen waar vluchtige gehalogeneerde verbindingen worden gebruikt, zoals bij vetten en ontvetten, wordt afzonderlijk behandeld en mag de volgende gehalten niet overschrijden :
som van trichlooretheen, tetrachlooretheen en dichloormethaan | 0,1 | mg Cl/l
BIJLAGE 5.17.6. (vanaf 2017-02-23)
1. MATERIALEN
De volgende materialen mogen voor de bouw van een groeve worden aangewend:
- gewapend beton;
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d, lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d, lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (cited by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d, lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (cited by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d, lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d, lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (cited by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d, lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-c26f9bfb08b51290131f44b3 (context by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d)

```text
§1. Met behoud van de toepassing van verdere bepalingen worden de nodige voorzorgsmaatregelen getroffen om te vermijden dat producten met elkaar in contact komen waarbij: <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° gevaarlijke chemische reacties kunnen plaatsvinden;
2° producten met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
3° producten samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-a209d0c092ca5b2359008444 (cited by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d)

```text
§2. Als in de inrichting diverse producten, die gekenmerkt worden door verschillende gevarenpictogrammen, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten volgens bijlage 5.17.1.
Deze compartimenten worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte.
```

### flemish-vlarem-ii-1995 p-ea87a60c85f77c79822a97e0 (context by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d)

```text
§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in bijlage 5.17.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d, lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d, lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-015ae90d-efaf-4c9a-a7e2-05767200d01d, lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-69c9171ee3be925de3a9e07f (context by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
ART. 5.17.4.3.17. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.17.4.3.4, of de periodieke onderzoeken, vermeld in artikel 5.17.4.3.16, stellen de deskundigen of de erkend technicus een attest op waaruit ondubbelzinnig moet blijken of de houder en de installatie al dan niet voldoen aan de voorschriften van dit reglement. Het bovengenoemde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkend technicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het attest.
Behalve in het geval van een tankenpark brengen ze op of nabij de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing, hetzij de laatst uitgevoerde controle, en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-2ee4d8bf7903dc8d94b6c228 (cited by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
ART. 5.17.4.3.18. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.17.4.3.17, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.3.17, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden. Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-46f5e9aff12824bf6d02c9a3 (context by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
ART. 5.17.4.3.21. (vanaf 2025-01-01)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-97db46be26c67626b31370ac (context by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
ART. 270. (vanaf )
In artikel 5.17.3.20 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008,17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 2 wordt het woord “indien” vervangen door het woord “nadat”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, worden de woorden “en gevuld met zand, schuim of een gelijkwaardig inert materiaal” opgeheven;
4° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen getroffen te worden voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en de voorkoming van bodem- en grondwaterverontreiniging.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2a14804b3619a73ff3d62660 (cited by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
ART. 271. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:
“Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen
Subafdeling 5.17.4.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8790c31227e274e9fea28466 (context by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
Art. 5.17.4.1.1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c525909571ee7bfdc470342a (context by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
Art. 5.17.4.3.17. Naar aanleiding van de controle, vermeld in artikel 5.17.4.3.4, bij de plaatsing of de periodieke onderzoeken, vermeld in artikel 5.17.4.3.4, stellen de deskundigen of de erkend technicus een attest op waaruit ondubbelzinnig moet blijken of de houder en de installatie al dan niet voldoen aan de voorschriften van dit reglement. Het bovengenoemde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkend technicus, die het onderzoek heeft uitgevoerd.
Behalve in het geval van een tankenpark brengen ze op of nabij de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing, hetzij de laatst uitgevoerde controle, en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen, als de houder en de installatie voldoen aan dit besluit;
2° oranje, als de houder en de installatie niet voldoen aan dit besluit doch de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood, als de houder en de installatie niet voldoen aan dit besluit en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-985fa7d4b55774326772a1a2 (cited by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
Art. 5.17.4.3.18. Houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.17.4.3.17, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.3.17, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden. Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de exploitant of op zijn verzoek de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.3.17, te vullen of te laten vullen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-ddebabbc71ca22780cc9e971 (context by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
Art. 5.17.4.3.19. §1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Die houders blijven bestaande houders, ook bij hernieuwing van de milieuvergunning.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-environment-amendment-decree-2016-03-18 p-3abe304f654858d6ce29ce60 (context by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
ART 74. (vanaf 2016-09-05)
In artikel 5.17.4.3.17 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht :
1° in het eerste lid wordt de zinsnede "bij de plaatsing of de periodieke onderzoeken, vermeld in artikel 5.17.4.3.4" vervangen door de zinsnede "bij de plaatsing of de periodieke onderzoeken, vermeld in artikel 5.17.4.3.16";
2° in het derde lid wordt punt 3° vervangen door wat volgt :
"3° rood, als de houder en de installatie niet voldoen aan dit besluit en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder of als volgend op een periode van maximaal zes maanden met oranje label of plaat nog altijd dezelfde gebreken aan de houder en de installatie worden vastgesteld.".
```

### flemish-environment-amendment-decree-2016-03-18 p-c64b5ac118af55eea836fa9c (cited by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
ART 75. (vanaf 2016-09-05)
In artikel 5.17.4.3.18, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht :
1° aan het tweede lid wordt de zin "Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever." toegevoegd;
2° tussen het tweede en het derde lid wordt een lid ingevoegd, dat luidt als volgt :
"In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.".
```

### flemish-environment-amendment-decree-2016-03-18 p-fcde34624d7485c895369928 (context by lk-0398cacc-5802-4960-892e-c7904b2fd767)

```text
ART 76. (vanaf 2016-09-05)
Aan artikel 5.17.4.3.19, § 7, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede ", zoals van toepassing vóór 1 juni 2015" toegevoegd.
```

### flemish-vlarem-ii-1995 p-1c05e27222905a508a4cacee (context by lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
ART. 5.17.4.1.11. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen gevaarlijke producten en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste eenmaal per jaar worden deze instructies door de exploitant geëvalueerd.
```

### flemish-vlarem-ii-1995 p-5ffa5b5d16b5b38545c5541f (cited by lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
ART. 5.17.4.1.14. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-377c0826076a7dc89276e34f (cited by lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
§1. Vooraleer aan een houder die gevaarlijke vloeistoffen van groep 1 heeft bevat herstellingen of inwendige onderzoeken uit te voeren, beschikt de inrichting over een procedure die door de exploitant of zijn aangestelde werd geviseerd om dergelijke werkzaamheden uit te voeren. De procedure houdt in dat de houder moet worden gereinigd volgens een reinigingsmethode die zowel op gebied van brand- en explosiebeveiliging, als op gebied van milieubescherming voldoende waarborgen biedt.
```

### flemish-vlarem-ii-1995 p-ff2e23733695354c79573c96 (context by lk-041e8aaa-7279-480a-a750-4e47c0a8e3f2)

```text
§2. In de werkplaats voor herstelling van houders voor gevaarlijke vloeistoffen van groep 1 mogen geen gevaarlijke vloeistoffen van groep 1 opgeslagen worden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```


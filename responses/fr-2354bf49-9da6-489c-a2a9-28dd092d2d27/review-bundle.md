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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 }
]
```

## lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e

- inputSha256: `90cdb4b16439950cf66650431d2170ea4cd1539ee0440a1d9d49b3c301e8d242`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-462b5b246adc111b2f362f4f (context), royal-decree-2014-02-11/p-ee15cf39e84629e515719c78 (cited), royal-decree-2014-02-11/p-71cb68001458447a03c3279a (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e","kind":"obligation","title":"Royal decree 11 February 2014 art. 2: requirements for the on-site registration device","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"De elektronische aanwezigheidsregistratie kan worden uitgevoerd via meerdere interactieve elektronische applicaties die door voornoemde Rijksdienst ter beschikking worden gesteld."},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"}],"actor":{"text":"On-site presence registration device.","evidenceIds":["e1"]},"action":{"text":"Must transmit data online electronically, communicate only through a channel secured by RSZ or FOD ICT identification and authentication, and guarantee non-falsification of data and security of collected information; registration may be done through several interactive applications made available by RSZ.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"The device may be linked to a geolocation system (permissive, not required).","evidenceIds":["e2"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","Geolocation here is optional for the device; Flie's no-continuous-tracking constraint is unaffected. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d4842be8-5d62-4f06-96bf-ea0610b67846

- inputSha256: `ac43cd2548be794d5f1d509c3cbfe7d2a6e9a95eb6217b974265be04ba943119`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-ee15cf39e84629e515719c78 (context), royal-decree-2014-02-11/p-71cb68001458447a03c3279a (cited), royal-decree-2014-02-11/p-83d021b5b8f853768ab857b0 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4842be8-5d62-4f06-96bf-ea0610b67846","kind":"definition","title":"Royal decree 11 February 2014 art. 3: accepted registration means on site","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk."},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"de door de Belgische overheid uitgereikte elektronische identiteitskaart;"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"de door de Belgische overheid uitgereikte elektronische verblijfskaart;"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"een ander middel vastgesteld door de Kruispuntbank van de sociale zekerheid;"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"enig ander document uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door voornoemde Rijksdienst"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"Ze moeten voldoende beveiligd zijn tegen vervalsing."},{"id":"e8","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"}],"actor":{"text":"Person registering presence on site with a registration means.","evidenceIds":["e1"]},"action":{"text":"The registration means identifies its holder and may be: the Belgian eID card, the Belgian electronic residence card, another means set by the Crossroads Bank for Social Security, a Limosa L1 receipt, or another public social-security or federal document accepted by RSZ; means must ensure holder identification and be sufficiently protected against forgery.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5605f8f5-3cf1-466e-914c-e56fc2ddb1d7

- inputSha256: `2291e5c59ef91ba90f2bb924f4e442bbc64900647019122c32e9117ed719120a`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-b9d6773462014da9695788aa (context), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (cited), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5605f8f5-3cf1-466e-914c-e56fc2ddb1d7","kind":"deadline","title":"RSVZ refunds a withholding surplus within two months of a regular request, but the term cannot start during a judicial, criminal or inspection procedure","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer."},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is."},{"id":"e3","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"}],"actor":{"text":"RSVZ/INASTI (art. 53bis/4, § 2).","evidenceIds":["e1"]},"action":{"text":"Pays the surplus to the applicant on the account number the applicant communicated.","evidenceIds":["e1"]},"exceptions":[{"text":"The term cannot start while a judicial investigation, criminal procedure or inspection investigation is ongoing.","evidenceIds":["e2"]}],"timing":[{"text":"As soon as possible and at the latest within two months of a regularly submitted refund request.","evidenceIds":["e1"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","What makes a request 'regularly submitted', and whether interest is due on late refunds, were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c0967449-04f6-423b-aa68-e04ebfc27b0a

- inputSha256: `33616d1f079a9466795d9d904d9299a7cee7a83f7d7bfc6c9667cb1f688958d2`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-2810d4244fa75833f90fb5bd (context), royal-decree-2024-07-17/p-b9d6773462014da9695788aa (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (cited), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0967449-04f6-423b-aa68-e04ebfc27b0a","kind":"obligation","title":"RSVZ allocates a withheld amount to the social insurance funds holding the debts and forwards it within 10 working days","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Indien het overgeschreven bedrag gelijk is aan of meer bedraagt dan het bedrag van de sociale schulden"},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds ten belope van het bedrag van de sociale schulden bij dat sociaal verzekeringsfonds."},{"id":"e3","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Indien het overgeschreven bedrag minder bedraagt dan het bedrag van de sociale schulden"},{"id":"e4","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering."},{"id":"e5","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid."},{"id":"e6","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt"},{"id":"e7","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"}],"actor":{"text":"The National Institute for the Social Insurance of the Self-Employed (RSVZ/INASTI), art. 53bis/3.","evidenceIds":["e5"]},"action":{"text":"Forwards the withheld amount to the social insurance fund(s) with which the contractor or subcontractor has social debts.","evidenceIds":["e2","e4"]},"conditions":[{"text":"If the amount equals or exceeds the social debts, each fund receives up to the amount of the debt owed to it.","evidenceIds":["e1","e2"]},{"text":"If the amount is less than the social debts, it is split among the funds in proportion to each fund's claim (a single fund receives the whole amount).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Within 10 working days of receiving the amounts and the information of art. 53bis/2, second paragraph.","evidenceIds":["e5"]},{"text":"Extended by ten working days when RSVZ asks for additional information or documents.","evidenceIds":["e6"]}],"quantities":[{"text":"10 working days, plus 10 working days on a request for more information.","evidenceIds":["e5","e6"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","This allocation is internal to RSVZ and the funds; it does not by itself create a duty for the withholding party. Treatment of any surplus is in art. 53bis/4.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1

- inputSha256: `ef6a7539cf49bc7b8c2a190e26a91b669404bc0aea20c89880aa74f73e0f635c`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-2810d4244fa75833f90fb5bd (context), royal-decree-2024-07-17/p-b9d6773462014da9695788aa (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1","kind":"definition","title":"RSVZ withholding chapter: contractor, subcontractor and social debts defined by reference to art. 15/1 of royal decree no. 38","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Art. 53bis/1. Voor de toepassing van dit hoofdstuk wordt verstaan onder:"},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"\"de aannemer\": de aannemer bedoeld in artikel 15/1, "},{"id":"e3","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"\"de onderaannemer\": de onderaannemer bedoeld in artikel 15/1, "},{"id":"e4","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"\"sociale schulden\": de sociale schulden bedoeld in artikel 15/1, "},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten\nuitvoeren;"},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"iedere onderaannemer ten overstaan van de na hem komende onderaannemers;"},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium\nook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten\nuitvoeren of daartoe werknemers ter beschikking te stellen;"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld\nin dit besluit of in zijn uitvoeringsbesluit;"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,\nderde lid;"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en\ndiverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap\nverschuldigde aanhorigheden."},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e13","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Chapter IIbis of the general regulation of 19 December 1967 implementing royal decree no. 38 (self-employed social status), restored by art. 2 of the royal decree of 17 July 2024.","evidenceIds":["e1"]},"action":{"text":"For that chapter, 'contractor', 'subcontractor' and 'social debts' take the meaning given in art. 15/1, § 1, of royal decree no. 38; the chapter does not define them independently.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Art. 15/1 § 1 of royal decree no. 38 defines a contractor as whoever undertakes, for a price, to carry out or have carried out works for a principal, and every subcontractor towards the subcontractors after it; a subcontractor as whoever undertakes, directly or indirectly, at any stage, for a price, to carry out or have carried out the work entrusted to the contractor or part of it, or to make workers available for it; and social debts as due contributions in principal with accessories and administrative fines under the decree or its implementing decree, amounts owed as jointly liable under art. 15 § 1, third paragraph, and the annual flat-rate company contribution (art. 91 of the Act of 30 December 1992) with the art. 93 increases and the accessories owed by the company. The same paragraph then excludes certain amounts from social debts (threshold, payment term not expired, respected instalment plan, existing RSZ and tax debt; see lk-581d76b9-3466-41bc-acbe-1a7546151bda).","evidenceIds":["e5","e6","e7","e8","e10","e11","e12"]}],"timing":[{"text":"Art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, in force 1 July 2024 per Justel.","evidenceIds":["e9"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Art. 15/1 § 1 of royal decree no. 38 is now read in royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026). The Programme Act of 30 May 2026, art. 142, amends only §§ 4 to 6, not these definitions. Rate, exceptions and the interaction with RSZ and tax withholding are covered by other propositions.","LR5 improvement 2026-12-11: the definitions are restated in full from art. 15/1 § 1, 3° to 5° (passage p-2568cc1f49a6be9966f4b97e): 'or have carried out' for both contractor and subcontractor, 'for a price' and the limb 'of daartoe werknemers ter beschikking te stellen' for the subcontractor, so a party that only makes workers available for the entrusted work is a subcontractor; e7 now quotes the whole 4°. Social debts now include the art. 93 increases and point to the exclusions that follow (e10 to e12).","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 2, Art. 15/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fe25892b-3aae-4fc1-90a6-3e5c43fa8e8a

- inputSha256: `0b4adbc8b56ed50b7a20eb70435e1416d02d920c02bd5e9b5b1613cc16728410`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-b9d6773462014da9695788aa (context), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (cited), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe25892b-3aae-4fc1-90a6-3e5c43fa8e8a","kind":"obligation","title":"RSVZ notifies a contractor within two months when a withheld amount was not fully used, and refund requests use an RSVZ form","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid."},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen."},{"id":"e3","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut."},{"id":"e4","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en"},{"id":"e5","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had."},{"id":"e6","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"}],"actor":{"text":"RSVZ/INASTI, toward the contractor or subcontractor on whose behalf the withholding was made (art. 53bis/4, § 1).","evidenceIds":["e1"]},"action":{"text":"Notifies that contractor or subcontractor, stating the possibility and modalities of requesting a refund of the surplus; the request is made on a form whose model RSVZ sets.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies when the transferred amount is not, or not fully, used to settle social debts.","evidenceIds":["e1"]}],"timing":[{"text":"Notification within two months of receiving the transferred amount and the information of art. 53bis/2, second paragraph.","evidenceIds":["e1"]}],"quantities":[{"text":"The form states the name, address, enterprise number and account number of the party on whose behalf the withholding was made, and the date, number and amount excluding VAT of the invoice concerned.","evidenceIds":["e4","e5"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","The RSVZ form model itself was not read.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d44b074c-8444-458d-be65-07d7493c2c86

- inputSha256: `9733287cd004b480d5377712646b8129b41487848c511d9319c9fd877f7f0844`
- dependencyDigests: `{}`
- passages: royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (cited), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (context), royal-decree-213-1983/p-ec7a6f5d7af3d6827faa1955 (context), royal-decree-213-1983/p-c94e7c80b503d64e1dd8b522 (cited), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-e6a960a2b8d164dbc8397e32 (context), royal-decree-213-1983/p-e6abca1e49b4b060d49b716c (cited), royal-decree-213-1983/p-011b65d5711e77fdf19fa14b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d44b074c-8444-458d-be65-07d7493c2c86","kind":"obligation","title":"Royal decree no. 213 arts. 1-2: PC 124 manual workers are entitled to six rest days for every year after 2000, on dates set by the King after advice of the joint committee; the rest days count as working days for social security","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comit"},{"id":"e2","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e3","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen."},{"id":"e4","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"na advies van het paritair comit"},{"id":"e5","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.)"},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen."},{"id":"e7","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2"},{"id":"e8","sourceId":"royal-decree-213-1983","passageId":"p-c94e7c80b503d64e1dd8b522","quote":"bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijks forfaitair loon dat gelijk is aan de werkloosheidsuitkering"},{"id":"e9","sourceId":"royal-decree-213-1983","passageId":"p-c94e7c80b503d64e1dd8b522","quote":"Dit loon valt ten laste van het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>"},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"}],"actor":{"text":"Employers under Joint Committee 124 (construction) and the manual workers (werklieden) they employ.","evidenceIds":["e1","e2"]},"action":{"text":"The workers are entitled to six rest days for every year after 2000; the King sets the dates each year after advice of the joint committee.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Context, art. 5 (outside this package): the rest days suspend the employment contract and give a daily flat-rate wage equal to the unemployment benefit plus the Fund for Security of Subsistence supplement, charged to that Fund.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Rule for years after 2000 inserted by the Act of 12 August 2000 (in force 10 September 2000); the decree applies from 1 January 1983.","evidenceIds":["e7","e10"]}],"quantities":[{"text":"Six rest days a year; rest days count as working days for social security.","evidenceIds":["e3","e6"]}],"limitations":["Research package rq-ba5168e6d5805142c9a3254040e6bf23. Passages p-5ba80df940dd8236e42b830c (art. 1) and p-6db6d9cfe8a30502780155aa (art. 2). Passage p-6db6d9cfe8a30502780155aa is also cited as context by lk-392afdcd-1838-4160-a53c-d79728e68e4e (annual-holidays decree art. 68); that proposition does not state the six-day entitlement, so this is not a duplicate. It is also cited as context by lk-691244e4-fd56-445d-93fc-757e6ee5506c (royal decree of 18 May 2022 fixing the 2023-2025 dates, batch P1-042), which covers the yearly dates, not the framework entitlement. Art. 5 (p-c94e7c80b503d64e1dd8b522) is context.","Royal decree no. 213 of 26 September 1983 on working time in companies under the Joint Committee for Construction (Belgian Official Gazette 7 October 1983, in force 1 January 1983), archived Justel consolidated Dutch text with updates to 10 January 2022 (title passage p-e6abca1e49b4b060d49b716c). It is legislation (a special-powers royal decree with force of law); no binding-decree question arises. Amendments after 10 January 2022 were not checked.","The archived HTML renders the paragraph and degree signs and some accented letters (for example 'comité') as U+FFFD; quotes avoid those characters.","The yearly dates come from separate royal decrees and sectoral decisions on the collective rest days (covered by other batches, for example the PC 124 rest-days CAOs and decrees); the earlier yearly figures in art. 2 (four days for 1983, six for 1984-1992) are historical.","For Flie: the six collective rest days are company-wide non-working days for PC 124 manual workers; the calendar must come from the yearly decree or sectoral decision, not from this article.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2000-09-10","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 2, Art. 1, Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-77b1d2b0-fd0b-4430-ad48-62972250ecde

- inputSha256: `fcbd1146c2d02f22b0da9255a0599e98ae705703ca2eaec21b52b76c8ea6dd2b`
- dependencyDigests: `{}`
- passages: royal-decree-213-1983/p-c94e7c80b503d64e1dd8b522 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (cited), royal-decree-213-1983/p-20dca576856104e5d0c74265 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77b1d2b0-fd0b-4430-ad48-62972250ecde","kind":"financial","title":"Royal decree no. 213 art. 6: the pay for the construction rest days is financed by a contribution to the Fund for Security of Subsistence of 2.6% of 108% of declared manual-worker wages (Q4 of the previous year and Q1-Q3 of the year), collected quarterly by RSZ with social security contributions; flat-rate rest-day pay must be declared to RSZ","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-213-1983","passageId":"p-14076ff1293f4eedae72d238","quote":"Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid."},{"id":"e2","sourceId":"royal-decree-213-1983","passageId":"p-14076ff1293f4eedae72d238","quote":"(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar."},{"id":"e3","sourceId":"royal-decree-213-1983","passageId":"p-14076ff1293f4eedae72d238","quote":"Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, ge"},{"id":"e4","sourceId":"royal-decree-213-1983","passageId":"p-14076ff1293f4eedae72d238","quote":"<W 2000-08-12/62, art. 170, 2"},{"id":"e5","sourceId":"royal-decree-213-1983","passageId":"p-14076ff1293f4eedae72d238","quote":"Het bedrag van de ingevolge artikel 5 uitgekeerde forfaitaire lonen moet aangegeven worden bij de Rijksdienst."},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-14076ff1293f4eedae72d238","quote":"Alle wets- en verordeningsbepalingen met betrekking tot de inning, de navordering, de burgerlijke sancties, de verjaring en het voorrecht der sociale zekerheidsbijdragen zijn op bovengenoemde bijdragen toepasselijk."},{"id":"e7","sourceId":"royal-decree-213-1983","passageId":"p-14076ff1293f4eedae72d238","quote":"De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overgemaakt."},{"id":"e8","sourceId":"royal-decree-213-1983","passageId":"p-14076ff1293f4eedae72d238","quote":"<W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>"}],"actor":{"text":"Employers under Joint Committee 124 employing manual workers; RSZ collects.","evidenceIds":["e1","e2"]},"action":{"text":"Pay a contribution to the Fund for Security of Subsistence of construction workers that finances the pay of the rest days; RSZ collects and recovers it quarterly together with social security contributions and transfers the proceeds, less collection costs, to the Fund.","evidenceIds":["e1","e3","e7"]},"conditions":[{"text":"The flat-rate wages paid under art. 5 for the rest days must be declared to RSZ; all rules on collection, recovery, civil sanctions, limitation and privilege of social security contributions apply to the contribution.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Rule for years after 2000 inserted by the Act of 12 August 2000 (in force 10 September 2000); base: Q4 of the previous year and Q1 to Q3 of the year concerned.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"2.6% of the declared manual-worker wages raised to 108%.","evidenceIds":["e2"]}],"limitations":["Research package rq-ba5168e6d5805142c9a3254040e6bf23. Passage p-14076ff1293f4eedae72d238 is art. 6 (the 1983-1992 percentages are historical).","Royal decree no. 213 of 26 September 1983 on working time in companies under the Joint Committee for Construction (Belgian Official Gazette 7 October 1983, in force 1 January 1983), archived Justel consolidated Dutch text with updates to 10 January 2022 (title passage p-e6abca1e49b4b060d49b716c). It is legislation (a special-powers royal decree with force of law); no binding-decree question arises. Amendments after 10 January 2022 were not checked.","The archived HTML renders the paragraph and degree signs and some accented letters (for example 'comité') as U+FFFD; quotes avoid those characters.","Whether the 2.6% rate is still applied as such, or has been integrated into the sectoral contribution rates collected by RSZ for PC 124 (DmfA contribution codes), was not checked against current RSZ instructions; the 108% base reflects the flat 8% holiday-pay addition for manual workers (RD 28 November 1969 art. 19 § 1).","For Flie: no calculation; payroll exports for PC 124 manual workers feed the quarterly RSZ declaration on which this contribution is levied.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2000-09-10","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-77124784-cc81-4f00-9b92-220cc02f7285

- inputSha256: `02300134a7b6f0eae864112adec4258c7d1d3033839292ca138d8a553edf5a71`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (context), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (cited), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77124784-cc81-4f00-9b92-220cc02f7285","kind":"exception","title":"RSZ royal decree 1969 art. 19 para. 2, 10deg, 12deg and 13deg: second-week guaranteed wage and CAO 12bis/13bis supplements, the flat-rate pay for construction rest days (inhaalrust bouwbedrijf, at most 12 days a year) and public-holiday pay during temporary unemployment are not wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"de vergoeding voor de periode van arbeidsongeschiktheid met gewaarborgd loon tweede week"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis of nr. 13bis"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"het forfaitair loon gelijk aan de werkloosheidsuitkering vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor Bestaanszekerheid voor de Arbeiders van de Bouwnijverheid wordt uitbetaald voor de dagen inhaalrust bouwbedrijf, met een maximum van 12 dagen per kalenderjaar;"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"de vergoeding overeenstemmend met het loon voor de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"<KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"Construction employer (PC 124) and any employer paying guaranteed wage or public-holiday pay during temporary unemployment.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Does not count as wage: second-week guaranteed wage and CAO 12bis/13bis supplements, the flat-rate pay for construction rest days paid by the construction subsistence fund, and public-holiday pay during temporary unemployment.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The rest-day pay is the flat-rate wage equal to the unemployment benefit plus the supplement paid by the construction subsistence fund.","evidenceIds":["e3"]}],"timing":[{"text":"Points 10deg, 12deg and 13deg were inserted with effect from 1 January 2003.","evidenceIds":["e5"]}],"quantities":[{"text":"At most 12 construction rest days per calendar year.","evidenceIds":["e3"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-4df1edfe35f129b667a03ebb holds art. 19 para. 2, 10deg-13deg.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","The construction rest-day scheme itself (number of days, Constructiv recovery) is covered by existing PC 124 propositions such as lk-f57c7b27-1a52-407c-95ed-b40401ed2c64 and lk-577ae462-a20c-410c-817e-be20f4f4774e; art. 24 (separate proposition) excludes these rest days from working days.","For Flie: rest days and temporary-unemployment holidays are absence types in the payroll mapping; Flie records days, not contributions.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 19. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f

- inputSha256: `b6d9fe48baa0715120fd214d8b7ec9a841ac400bc22b4e49458583432b010799`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-6af628efe49e0bbd53dfb359 (context), rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (cited), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (cited), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (context), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (cited), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (context), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f","kind":"exception","title":"RSZ royal decree 1969 art. 19 para. 2, 4deg: home-to-work travel reimbursements are not wage; a sector mobility allowance where the workplace is not fixed is treated as reimbursement when set by a generally binding collective agreement and capped at EUR 0.1929 per km of the round-trip distance","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"de bedragen die gelden als terugbetaling van de kosten die de werknemer heeft verricht om zich van zijn woonplaats naar zijn werkplaats te begeven"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"in gebruik in bedrijfstakken waar de werkplaats niet vast bepaald is, in zoverre volgende voorwaarden vervuld zijn :"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"het arrest nr. 103.050, uitgesproken door de Raad van State op 31 januari 2002"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"moeten worden omschreven bij collectieve arbeidsovereenkomsten, gesloten in de schoot van een paritair orgaan en algemeen verbindend verklaard bij koninklijk besluit."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"0,1929 euro]30 per kilometer afstand tussen de woonplaats en de werkplaats, te berekenen op de afstand heen en terug, niet overschrijden"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, "},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Employer that reimburses home-to-work travel or pays a sector mobility allowance (for example in construction, where the workplace is not fixed).","evidenceIds":["e1","e2"]},"action":{"text":"Does not count travel reimbursements as wage for contributions, and treats a sector mobility allowance as a reimbursement within the per-km cap.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The flat-rate scheme and its allowances must be laid down in collective agreements of a joint body made generally binding by royal decree.","evidenceIds":["e4"]},{"text":"Condition a) (scheme in use without interruption since before 1 January 1980) was annulled by the Council of State on 31 January 2002.","evidenceIds":["e3"]}],"exceptions":[{"text":"Travel allowances paid to a worker with a mobility allowance (Act of 30 March 2018) or a mobility budget (Act of 17 March 2019) are wage, except in the cases those Acts provide.","evidenceIds":["e7","e8"]}],"timing":[{"text":"The EUR 0.1929 cap was set by royal decree of 18 May 2024, in force 1 July 2024.","evidenceIds":["e6"]}],"quantities":[{"text":"At most EUR 0.1929 per km of the home-workplace distance, counted there and back.","evidenceIds":["e5"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-52573a8ddf3aefc1ef19bf42 holds art. 19 para. 2, 1deg-4deg; p-4df1edfe35f129b667a03ebb continues 4deg (mobility allowance and budget exceptions); footnote 30 is in p-99e3eef37f1c437e07ceb8fe (outside the package, context).","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Existing propositions on the PC 124 mobility allowance (for example lk-4c0758e1-a6d5-407f-b86e-24cff272902b on the RSZ ceiling for the driver allowance, lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d on rates) set the sector amounts; this proposition gives only the social-security ceiling.","For Flie: relevant to the mobility allowance shown in exports; any check that a sector rate stays under the ceiling would be an office warning, never a block.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 19. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c26bff5b-7b49-4d24-9548-fb84f698308f

- inputSha256: `7b8f46477859b2d1eb4f62edf7658177cda98fa7190bd507033022d0492b9e9b`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (context), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (cited), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (context), rsz-royal-decree-1969/p-e5b4ea8013efe96c543edc68 (context), rsz-royal-decree-1969/p-31eb33aa4714c070f7f2c9a4 (cited), rsz-royal-decree-1969/p-eaa01d816f871706b590a854 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c26bff5b-7b49-4d24-9548-fb84f698308f","kind":"exception","title":"RSZ royal decree 1969 art. 19 para. 2, 5deg and 6deg: work tools and work clothing, and employer payments in lieu of providing them or of board and lodging when the worker works far from home, are not wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding;"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen of om te zorgen voor kost en inwoning, wanneer de werknemer ver van zijn woning tewerkgesteld is;"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-31eb33aa4714c070f7f2c9a4","quote":"Inwerkingtreding : 1 januari 1970"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-31eb33aa4714c070f7f2c9a4","quote":"Inwerkingtreding : 1 januari 1970"}],"actor":{"text":"Employer that provides tools or work clothing, or pays amounts in lieu, or provides board and lodging to a worker working far from home.","evidenceIds":["e1","e2"]},"action":{"text":"Does not count these benefits and amounts as wage for social security contributions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Payments count only where they discharge the employer's obligation to supply tools or clothing or to provide board and lodging when the worker works far from home.","evidenceIds":["e2"]}],"timing":[{"text":"Decree in force since 1 January 1970.","evidenceIds":["e3"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-4df1edfe35f129b667a03ebb holds art. 19 para. 2, 4deg (end) to 15deg.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Whether a given allowance (for example a PC 124 tool or clothing allowance) meets these conditions depends on the sector agreement and was not checked.","For Flie: context for allowance codes in a payroll file; no rule built.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1970-01-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 19."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-efcbca33-67b6-4dd6-be8c-bef67414e55c

- inputSha256: `47e31927ce816a457b10dae0340f0fb98bcb16b319f07ed046b8b200695ed0ce`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (cited), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (cited), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (context), rsz-royal-decree-1969/p-6af628efe49e0bbd53dfb359 (context), rsz-royal-decree-1969/p-507ce632e278c8bd3e3a9d41 (context), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (cited), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (cited), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efcbca33-67b6-4dd6-be8c-bef67414e55c","kind":"threshold","title":"RSZ royal decree 1969 art. 19 para. 2, 14deg: gifts are not wage only if they take a form allowed for the occasion and their total does not exceed its cap: in kind, cash or gift cheques at Saint Nicholas, Christmas or New Year (EUR 40 a year per worker plus EUR 40 per dependent child); only cash or gift cheques for an honorary distinction (EUR 120 a year) or on retirement (EUR 40 per full year of service, total at least EUR 120 and at most EUR 1,000); in kind, cash or payment vouchers on marriage or legal cohabitation (EUR 245)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"EUR per jaar voor elk kind ten laste van deze werknemer niet overschrijden en toegekend worden naar aanleiding van het Sinterklaasfeest, Kerstmis of Nieuwjaar;"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"de geschenken in natura, in speci"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"als ze een totaal bedrag van [9 40]9 EUR per jaar per werknemer en [9 40]9 EUR per jaar voor elk kind"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"wanneer hij een eervolle onderscheiding ontvangt als ze een totaal bedrag van [9 120]9 EUR per jaar per werknemer niet overschrijden;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"ter gelegenheid van zijn pensionering als ze een bedrag van [9 40]9 EUR niet overschrijden per volledig dienstjaar dat de werknemer bij de betrokken werkgever in dienst is en met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR;"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"ter gelegenheid van zijn huwelijk of van het afleggen van een verklaring van wettelijke samenwoning, voor zover het toegekend bedrag geen [9 245]9 EUR per werknemer overschrijdt."},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"moeten een beperkte looptijd hebben en mogen aan de begunstigde niet in speci"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"KB 2007-07-13/58, art. 1, 140; Inwerkingtreding : 01-10-2007"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"worden niet als loon aangemerkt"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-8363fba96cb38cd32bd592c3","quote":"(9)<KB 2018-07-03/02, art. 1, 201; Inwerkingtreding : 01-01-2017>"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"a) de geschenken in natura, in speci"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van betaalbons, geschenkcheques genaamd, als ze een totaal bedrag van"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"b) de geschenken in speci"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van geschenkcheques die aan de werknemer worden overhandigd wanneer hij een eervolle onderscheiding ontvangt"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"c) de geschenken in speci"},{"id":"e16","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van geschenkcheques die aan een werknemer worden overhandigd ter gelegenheid van zijn pensionering"},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"d) de geschenken in natura, in speci"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"in de vorm van betaalbons die aan een werknemer worden overhandigd ter gelegenheid van zijn huwelijk"},{"id":"e19","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR"},{"id":"e20","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>"}],"actor":{"text":"Employer that gives a worker a gift on one of the occasions listed in 14deg, a) to d).","evidenceIds":["e11","e13","e15","e17"]},"action":{"text":"Does not count the gifts of an occasion as wage when they take a form allowed for that occasion and their total does not exceed the cap for that occasion.","evidenceIds":["e1","e3","e4","e5","e6","e9"]},"conditions":[{"text":"Allowed forms per occasion: a) Saint Nicholas, Christmas or New Year: in kind, in cash or as payment vouchers called gift cheques; b) honorary distinction and c) retirement: only in cash or as gift cheques (gifts in kind are not listed); d) marriage or legal cohabitation: in kind, in cash or as payment vouchers.","evidenceIds":["e2","e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"The exclusion is conditional on the cap: a), b) and c) apply 'als ze ... niet overschrijden' (if the gifts do not exceed the amount) and d) 'voor zover het toegekend bedrag geen 245 EUR per werknemer overschrijdt'. The text does not provide that only the part above the cap is wage: gifts whose total exceeds the cap, or that take a form not listed for their occasion, do not meet 14deg and are not excluded by it. Whether any part of them is excluded on another ground is not covered here.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Gift vouchers may be exchanged only at businesses that agreed with the issuer, must have a limited validity and may not be paid out in cash.","evidenceIds":["e7"]}],"timing":[{"text":"Point 14deg as replaced with effect from 1 October 2007; amounts as amended by royal decree of 3 July 2018, in force 1 January 2017 (footnote 9).","evidenceIds":["e8","e10"]}],"quantities":[{"text":"Caps (the total must stay within them; they are not allowances above which only the excess counts): a) EUR 40 per worker per year plus EUR 40 per year per dependent child; b) EUR 120 per worker per year; c) not more than EUR 40 per full year of service with the employer, 'with a total amount of at least EUR 120 and at most EUR 1,000' (the text says no more on how the minimum applies); d) EUR 245 per worker.","evidenceIds":["e1","e3","e4","e5","e6","e19"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-4df1edfe35f129b667a03ebb holds 14deg, including the temporary 2020-2021 extensions of gift-voucher validity (expired, not covered).","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Quotes are cut before U+FFFD characters ('speci[e]n').","For Flie: out of the product's scope; recorded for payroll context only.","LR5 improvement 2026-12-11: footnote 9 of art. 19 (p-8363fba96cb38cd32bd592c3) read: the current amounts apply from 1 January 2017.","LR5 improvement 2026-12-11: title, actor, action, conditions and quantities corrected after re-review: gifts for an honorary distinction or on retirement are covered only in cash or gift cheques, not in kind (14deg, b and c; e13-e16), and each exclusion applies only if the total stays within the cap; the earlier wording ('not wage up to', 'within the per-occasion caps') read as if only the excess were wage.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 19. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-373f9a2c-9771-44ae-ae41-87b60fc6f60c

- inputSha256: `45833ebe17042b5dab1d4286ff9075a5c794f19cf9e2655b355a9ee705c2a2cf`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-97ef76e6d7bee5e8980722f7 (context), rsz-royal-decree-1969/p-086894168c50d100063a6252 (cited), rsz-royal-decree-1969/p-baae330effe622dcc1d59cd0 (cited), rsz-royal-decree-1969/p-2a2eaf8e54e41145fe7ae473 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-373f9a2c-9771-44ae-ae41-87b60fc6f60c","kind":"threshold","title":"RSZ royal decree 1969 art. 19ter: sport/culture cheques are wage; they are not wage only if they do not replace or convert wage and meet all para. 2 conditions (collective or written individual agreement, in the worker's name, valid 15 months and accepted only by recognised cultural operators and sports associations, at most EUR 100 per worker per year, not exchangeable for money) and, for electronic cheques, para. 3","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"Het voordeel toegekend onder de vorm van een sport/cultuurcheque wordt als loon beschouwd."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"in een geschreven individuele overeenkomst voorzover de werkgever de cheques aan het geheel van werknemers of aan een categorie van werknemers toekent."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"de sport/cultuurcheque wordt op naam van de werknemer afgeleverd;"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"is zijn geldigheid eveneens tot 15 maanden beperkt"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"het totale bedrag van de sport/cultuurcheques door de werkgever toegekend mag per werknemer niet groter zijn dan 100 euro per jaar;"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"Ingevoegd bij KB 2006-06-30/30, art. 1; Inwerkingtreding : 01-07-2006"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"Indien een sport/cultuurcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"en dat hij slechts aanvaard mag worden door de culturele operatoren die culturele activiteiten organiseren"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"de sport/cultuurcheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden."},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"dienen de elektronische sport/culturecheques gelijktijdig aan de volgende voorwaarden te voldoen opdat zij niet als loon zouden worden beschouwd"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"beperkt is vanaf de datum van zijn terbeschikkingstelling aan de werknemer"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-baae330effe622dcc1d59cd0","quote":"Alle elektronische sport/cultuurcheques die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden, worden als loon beschouwd."},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-baae330effe622dcc1d59cd0","quote":"(5)<KB 2024-06-02/05, art. 2, 252; Inwerkingtreding : 01-07-2024>"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-086894168c50d100063a6252","quote":"mag hij enkel worden aanvaard door de culturele operatoren en door sportverenigingen bedoeld in het eerste lid."},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-baae330effe622dcc1d59cd0","quote":"<KB 2024-06-02/05, art. 2, 252; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Employer that grants sport/culture cheques.","evidenceIds":["e1"]},"action":{"text":"Treats sport/culture cheques as wage unless they are not granted to replace or convert wage and all art. 19ter para. 2 conditions (and para. 3 for electronic cheques) are met.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Granted by collective agreement or, where none is possible, a written individual agreement, to all workers or a category of workers.","evidenceIds":["e2"]},{"text":"Issued in the worker's name; validity limited to 15 months, counted for paper cheques from the date they are made available to the worker and for electronic cheques from the moment they are placed on the cheque account.","evidenceIds":["e3","e4","e11"]},{"text":"Acceptance limited to recognised, approved or subsidised cultural operators and to sports associations with a recognised or subsidised federation (or belonging to a national sports federation); a paper cheque must state this and its 15-month validity, failing which it is wage.","evidenceIds":["e8","e14"]},{"text":"Total granted by the employer at most EUR 100 per worker per year (4deg).","evidenceIds":["e5"]},{"text":"The cheques cannot be exchanged for money, in whole or in part (5deg).","evidenceIds":["e9"]},{"text":"Electronic cheques must also meet the para. 3 conditions (granted when the cheque account is credited, gross amount on the pay slip, balance and validity check before use, electronic form chosen in the collective or individual agreement, recognised issuer, no cost to the worker save theft or loss); otherwise they are wage.","evidenceIds":["e10","e12"]}],"exceptions":[{"text":"Para. 2 does not apply to a sport/culture cheque granted to replace or convert wage, premiums, benefits in kind or any other advantage or supplement, whether or not subject to contributions: such a cheque is wage even if every para. 2 condition is met.","evidenceIds":["e7"]}],"timing":[{"text":"Article inserted with effect from 1 July 2006.","evidenceIds":["e6"]},{"text":"The para. 2 wording on paper or electronic cheques, the conditions in 3deg and para. 3 were amended or inserted by royal decree of 2 June 2024, in force 1 July 2024.","evidenceIds":["e13"]}],"quantities":[{"text":"At most EUR 100 per worker per year; 15 months validity.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-086894168c50d100063a6252 holds art. 19ter; its continuation p-baae330effe622dcc1d59cd0 (electronic-cheque conditions and footnotes) is context.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: out of scope; payroll context only.","LR5 improvement 2026-12-11: both reviews found the anti-substitution rule of para. 1, second paragraph, missing; it was added as an exception (e7), with the acceptance limit (e8, e14), the start of the 15-month validity (e11), condition 5deg (e9), the para. 3 conditions for electronic cheques (e10, e12) and the 2024 amendment date (e13). The 2020-2022 validity extensions and the reactivation rule in 3deg are not detailed.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 19ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6700902e-a79d-45b2-b2df-d7b454b2a85b

- inputSha256: `870bdf693698fc6b93bd75eb6b18b3f5c90982e25adc5f37c062949da07e7caa`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-b4052f233f16758b1d6c0ecc (context), rsz-royal-decree-1969/p-89ccd63258b6fef933823e7d (cited), rsz-royal-decree-1969/p-34489f698b34797ddbda425a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6700902e-a79d-45b2-b2df-d7b454b2a85b","kind":"definition","title":"RSZ royal decree 1969 art. 24: working days are days of normal actual work, paid days without work subject to contributions, compensatory rest days (inhaalrust) other than construction compensatory rest days, and manual workers' legal holiday days up to the number of days of ordinary activity; full-time day count A/B x C rounded up (not for art. 17bis); the fourth quarter ends on 31 December","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"Voor de toepassing van dit besluit worden als arbeidsdagen in aanmerking genomen :"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"de dagen of uren normale werkelijke arbeid;"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"de dagen of uren waarop geen arbeid wordt verricht maar waarvoor de werknemer zijn recht op loon behoudt en waarop sociale zekerheidsbijdragen worden ingehouden;"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"de dagen inhaalrust, andere dan inhaalrust bouwbedrijf;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"de dagen en uren wettelijke vakantie voor de handarbeiders"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"A/B x C, waarbij"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"Indien het bekomen resultaat een breuk bevat, dan wordt het resultaat naar de hogere eenheid afgerond."},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"eindigt het vierde kwartaal van elk jaar op 31 december van dat jaar en begint het eerste kwartaal van elk jaar op 1 januari van dat jaar."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"<KB 2001-06-10/60, art. 6, 098; Inwerkingtreding : 01-01-2003>"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"B overeenstemt met het aantal dagen van tewerkstelling voorzien in de vaste arbeidsregeling"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"C overeenstemt met het maximaal aantal in aanmerking te nemen dagen voor een tewerkstelling in een vijfdagenweek per kwartaal."},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"die dagen worden in aanmerking genomen ten belope van het aantal dagen van gewone activiteit."},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"(Deze formule is niet van toepassing op artikel 17bis van dit besluit.)"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"<KB 2005-11-10/48, art. 2, 126; Inwerkingtreding : 01-07-2005>"}],"actor":{"text":"Employer declaring working days for social security.","evidenceIds":["e1"]},"action":{"text":"Counts as working days the categories listed in art. 24, 1deg, and converts them for full-time workers with A/B x C, rounding up.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"A is the days under 1deg; B the days of employment in the fixed work schedule (or the reference person's maximum per quarter); C the maximum days for a five-day week per quarter.","evidenceIds":["e6","e10","e11"]}],"exceptions":[{"text":"Construction compensatory rest days (inhaalrust bouwbedrijf) are not counted as working days.","evidenceIds":["e4"]},{"text":"Manual workers' legal holiday days count only up to the number of days of ordinary activity.","evidenceIds":["e5","e12"]},{"text":"The A/B x C formula does not apply to art. 17bis of the decree.","evidenceIds":["e13"]}],"timing":[{"text":"A quarter is the period covered by payments whose closing day falls in the same calendar quarter, but the fourth quarter always ends on 31 December and the first starts on 1 January. Article in force since 1 January 2003.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-89ccd63258b6fef933823e7d is art. 24.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: approved time records and absence types feed the day counts in the payroll file; this definition explains why construction rest days are kept as a separate code. No calculation built from it.","LR5 improvement 2026-12-11: title wording corrected to compensatory rest days (inhaalrust); the holiday-day limit (e12) and the art. 17bis carve-out of the formula (e13) were added.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-07-01","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 24. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-00bdb5bb-4c66-4473-995d-4ae635f6144b

- inputSha256: `b8c304d9678ef0484faf24e128a90276a414d49012df79bd06d3afbe41f8353f`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-0189465e4133c72be59aba2c (context), rsz-royal-decree-1969/p-b92b94c3677ea3007097cfe9 (cited), rsz-royal-decree-1969/p-8f327d75a41e1d939a376f21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00bdb5bb-4c66-4473-995d-4ae635f6144b","kind":"deadline","title":"RSZ royal decree 1969 art. 34: contributions are due on 31 March, 30 June, 30 September and 31 December; an employer with at least EUR 4,000 contributions in quarter K-2 pays monthly advances by the 5th (30/30/25%, Q4 30/35/15% of the same quarter a year before); without a basis EUR 450 a month from the third worker (not for PC 124 workers under Dimona art. 5); balance by the last day of the month after the quarter","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"verschuldigd op de navolgende vier data van elk jaar: 31 maart, 30 juni, 30 september en 31 december."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"De werkgever die voor een welbepaald kwartaal (K-2) bijdragen, gelijk aan of meer dan 4.000 euro, heeft aangegeven, moet voor het kwartaal (K) een voorschot storten, en dit uiterlijk de 5e van de maand volgend op elk van de maanden van dat laatste kwartaal."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"gelijk aan respectievelijk, 30, 30 en 25 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"gelijk aan respectievelijk, 30, 35 en 15 pct."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"is hij gehouden een voorschot te storten van 450 euro, ten laatste de 5e van elke maand, vanaf de derde werknemer die hij tewerkstelt op het einde van de voorlaatste maand."},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"is nochtans niet verschuldigd door de werkgever die ressorteert onder het Paritair Comit"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"voor de werknemers voor wie de inlichtingen bedoeld in artikel 5 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"dienen door de werkgever, uiterlijk de laatste dag van de maand na dit kwartaal, te worden betaald"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld."},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"kan de werkgever het voorschot tot laatstgenoemd bedrag verminderen"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"(4)<KB 2013-12-08/09, art. 1, 165; Inwerkingtreding : 01-01-2014>"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"onverminderd de toepassing van de bij artikel 54bis bepaalde vaste vergoeding wanneer het aldus betaalde voorschot ontoereikend is."},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"[1 [5 4.000,00]5 euro]1"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"(5)<KB 2016-02-22/08, art. 1, 182; Inwerkingtreding : 01-04-2016>"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-b92b94c3677ea3007097cfe9","quote":"<KB 2022-01-26/02, art. 1, 226; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Employer liable for social security contributions.","evidenceIds":["e1"]},"action":{"text":"Pays monthly advances by the 5th of the month following each month of the quarter when its K-2 contributions were at least EUR 4,000, and pays the balance by the last day of the month after the quarter.","evidenceIds":["e2","e8"]},"conditions":[{"text":"Advance percentages: 30, 30 and 25% for quarters 1-3 and 30, 35 and 15% for quarter 4, of the contributions for the same quarter of the previous year; RSZ calculates and communicates the advances.","evidenceIds":["e3","e4","e9"]},{"text":"Without a calculation basis (no contributions in K-4 and/or K-2), EUR 450 per month from the third worker employed at the end of the second-to-last month.","evidenceIds":["e5"]}],"exceptions":[{"text":"The EUR 450 is not due by a PC 124 (construction) employer for workers whose data under art. 5 of the Dimona decree of 5 November 2002 must be reported (art. 34bis applies instead).","evidenceIds":["e6","e7"]},{"text":"The employer may reduce an advance to the percentage of the expected contributions of the current quarter when that is lower, without prejudice to the fixed indemnity of art. 54bis if the advance so paid proves insufficient.","evidenceIds":["e10","e12"]}],"timing":[{"text":"Contributions due on 31 March, 30 June, 30 September and 31 December; advances by the 5th of each following month; current wording of the threshold sentence since 1 January 2014; the amount '4.000,00 euro' in the Minister's adaptation clause and the sentence on RSZ calculation of the advances since 1 April 2016.","evidenceIds":["e1","e2","e11","e13","e14","e9"]}],"quantities":[{"text":"Threshold EUR 4,000 in K-2; advances 30/30/25% (Q1-Q3), 30/35/15% (Q4); EUR 450 per month.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-b92b94c3677ea3007097cfe9 is art. 34.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: financial obligation outside the product; context for the company's payroll calendar only.","LR5 improvement 2026-12-11: the art. 54bis proviso added to the reduction of the advance, and the timing now separates the threshold sentence (KB 2013-12-08, in force 1 January 2014) from the '4.000,00' amount in the adaptation clause and the RSZ-calculation sentence (KB 2016-02-22, in force 1 April 2016).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 34. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d6771400-87e6-4406-bcc4-d9912ae73007

- inputSha256: `3f9f67003520b68f547799aa45c8c3970edd0f9f7e514d95237b574369a3a003`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-105cdcc27d1557d8fa0ea296 (context), rsz-royal-decree-1969/p-a038692009c04d63cc8e40c1 (cited), rsz-royal-decree-1969/p-b82033424c8310bedcc9efd9 (context), social-security-act-1969/p-feac0d03323e0caa0d8c9ae8 (context), social-security-act-1969/p-46dd4b219708563ffe8f0b0e (cited), social-security-act-1969/p-d6bd5e408c81ee62e8c45c35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6771400-87e6-4406-bcc4-d9912ae73007","kind":"obligation","title":"RSZ royal decree 1969 art. 36: when a third party pays part of the wage, it takes the employer's place for contribution duties on that part, unless it gives the employer all data needed for the declaration in time and passes on the deductions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-a038692009c04d63cc8e40c1","quote":"Wanneer een gedeelte van het loon door tussenkomst van een derde aan een werknemer wordt uitbetaald, treedt deze derde in de plaats van de werkgever voor de vervulling van alle verplichtingen betreffende dit loon"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-a038692009c04d63cc8e40c1","quote":"De derde wordt van zijn verplichtingen die uit de voorgaande bepalingen voortvloeien ontlast, op voorwaarde dat hij aan de werkgever alle inlichtingen verschaft, welke vereist zijn om hem deze loonaangifte mogelijk te maken binnen de reglementaire termijn"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-a038692009c04d63cc8e40c1","quote":"Zo de derde geen gebruik maakt van deze mogelijkheid tot ontlasting deelt hij aan de werkgever, onmiddellijk na de uitbetaling, het brutobedrag mee"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-a038692009c04d63cc8e40c1","quote":"Deze bepaling vindt geen toepassing op het gedeelte van het loon dat bestaat uit fooien en bedieningsgeld"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-a038692009c04d63cc8e40c1","quote":"(1)<KB 2014-03-26/14, art. 7, 170; Inwerkingtreding : 01-01-2014>"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-a038692009c04d63cc8e40c1","quote":"is niet van toepassing op de personen bedoeld bij artikel 1bis van de wet van 27 juni 1969"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-46dd4b219708563ffe8f0b0e","quote":"Deze wet vindt eveneens toepassing op de personen die over een kunstwerkattest beschikken of reeds beschikt hebben"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-a038692009c04d63cc8e40c1","quote":"Voor de berekening van de bijdragen, wordt dit loon beperkt overeenkomstig het bepaalde bij het tweede hoofdstuk zonder dat er met het rechtstreeks door de werkgever toegekende loon rekening wordt gehouden."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-46dd4b219708563ffe8f0b0e","quote":"<W 2022-12-16/09, art. 18, 091; Inwerkingtreding : 01-01-2024>"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-a038692009c04d63cc8e40c1","quote":"<KB 2014-03-26/14, art. 7, 170; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Third party (for example a sector fund) that pays part of a worker's wage.","evidenceIds":["e1"]},"action":{"text":"Fulfils the employer's contribution obligations for that part of the wage.","evidenceIds":["e1"]},"conditions":[{"text":"The third party is released if it gives the employer all data needed to declare the wage in time and passes on the deductions as soon as made; otherwise it tells the employer the gross amount immediately after payment.","evidenceIds":["e2","e3"]},{"text":"For the contribution calculation, the wage paid through the third party is capped under chapter II without taking into account the wage the employer pays directly.","evidenceIds":["e8"]}],"exceptions":[{"text":"Not applicable to tips and service charges or to public-holiday pay paid by the diamond-industry holiday fund.","evidenceIds":["e4"]},{"text":"Para. 1 does not apply to the persons covered by art. 1bis of the Act of 27 June 1969 (para. 2, from 1 January 2014); in its archived wording art. 1bis covers persons who hold or held an art-work attestation and work without the element of authority.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Para. 2 added with effect from 1 January 2014.","evidenceIds":["e5"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-a038692009c04d63cc8e40c1 is art. 36.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","In construction, the subsistence fund (Constructiv / FBZ) pays some allowances; whether art. 36 applies to each such payment was not checked.","For Flie: context only.","LR5 improvement 2026-12-11: the para. 2 exclusion of art. 1bis persons (art workers) and the separate ceiling calculation of the second sub-paragraph of para. 1 are added.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1bis, Art. 36. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-09cb3e22-78db-480e-9f33-f036186dc344

- inputSha256: `9d54ac68773b14d2812e9405b73bfe96d3201363f41fbf4115b3eb3c7951ff65`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-a93b8289a9fdd8bd129daeba (context), rsz-royal-decree-1969/p-06b84144933b9151e3ec49ff (cited), rsz-royal-decree-1969/p-f18c1c947fd3f764a3caf647 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09cb3e22-78db-480e-9f33-f036186dc344","kind":"financial","title":"RSZ royal decree 1969 art. 54ter: EUR 50 plus EUR 4 per missing or changed line when RSZ drafts or corrects the declaration ex officio; a late quarterly declaration costs EUR 495.79 plus EUR 247.89 per EUR 24,789.35 of contributions above EUR 49,578.70; incomplete or incorrect means at least 5% missing six months after the quarter; the same late-filing amounts apply, after a registered-letter warning, when RSZ finds that the employer or its agent habitually files incomplete or incorrect declarations and the fault recurs","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"bij gebrek aan aangifte of in geval van onvolledige of onjuiste aangifte een forfaitaire vergoeding van 50 euro verschuldigd voor de ambtshalve opmaak"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"vermeerderd met een vergoeding van 4 euro per ontbrekende tewerkstellingslijn of per tewerkstellingslijn waarvoor het in aanmerking te nemen loon is gewijzigd."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"onvolledige aangifte : een aangifte waarvoor, zes maanden na het einde van het betrokken kwartaal"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"minstens 5 % vertegenwoordigen van de totale loonmassa vermeld in de aangifte;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"is de werkgever [1 of de curator]1 een forfaitaire vergoeding van 495,79 euro verschuldigd, vermeerderd met 247,89 euro per schijf van 24.789,35 euro aan bijdragen boven 49.578,70 euro."},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"Wanneer de kwartaalaangifte en de vereiste bijlagen niet binnen de termijn bedoeld in het artikel 33 of in artikel 35bis worden ingediend"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"Ingevoegd bij KB 2006-06-22/50, art. 1; Inwerkingtreding : 01-01-2006"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"ten minste 5 % vertegenwoordigt van het totaal aantal natuurlijke personen vermeld in de aangifte;"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"Dezelfde bedragen zijn van toepassing als de Rijksdienst voor sociale zekerheid vaststelt dat de werkgever of zijn mandataris"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"gewoonlijk een onvolledige of onjuiste aangifte overmaakt."},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"per aangetekende brief verwittigen en zal vervolgens de forfaitaire vergoeding toepassen voor het of de volgende kwartalen als de werkgever of zijn mandataris"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-06b84144933b9151e3ec49ff","quote":"<KB 2010-02-21/19, art. 1, 147; Inwerkingtreding : 01-04-2010>"}],"actor":{"text":"Employer (or receiver in bankruptcy) liable for the quarterly declaration.","evidenceIds":["e1"]},"action":{"text":"Owes flat-rate indemnities for ex officio drafting or correction of the declaration, for a late declaration and, after a warning, for habitually incomplete or incorrect declarations.","evidenceIds":["e1","e2","e5","e6","e9"]},"conditions":[{"text":"Incomplete: six months after the quarter, employment lines are missing for at least 5% of the persons declared. Incorrect: six months after the quarter, wage elements of at least 5% of the declared wage mass are missing.","evidenceIds":["e3","e4","e8"]},{"text":"The art. 54ter § 2 amounts (EUR 495.79 plus EUR 247.89 per bracket) also apply when RSZ finds that the employer or its agent (or the receiver continuing the business as employer) habitually files an incomplete or incorrect declaration; RSZ warns by registered letter and then applies the indemnity for the following quarter or quarters in which the same fault recurs.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Late means not filed within the art. 33 or 35bis term; article in force since 1 January 2006.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"EUR 50 + EUR 4 per line; EUR 495.79 + EUR 247.89 per EUR 24,789.35 of contributions above EUR 49,578.70; 5% thresholds.","evidenceIds":["e1","e2","e4","e5","e8"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-06b84144933b9151e3ec49ff is art. 54ter. Art. 55 (separate proposition) allows waivers and reductions.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: shows why complete and timely payroll data matter; no rule built.","LR5 improvement 2026-12-11: the second trigger of art. 54ter § 2, last paragraph (habitually incomplete or incorrect declarations, after a registered-letter warning) added to the title, action and conditions.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-04-01","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 54ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8171a223-c06c-4192-8cf7-34dbbc6b11ef

- inputSha256: `9d0111a4428af6af6dda215e41cfdcca2c6117955e997a724f3045840873aa0a`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-c9d26a45a0105674989d6ad4 (context), social-documents-royal-decree-1980/p-89022550d7d80deb978cb892 (cited), social-documents-royal-decree-1980/p-7df673acc769cc725fb83bae (context), social-documents-royal-decree-1980/p-c6bd5646771da688815732d0 (context), social-documents-royal-decree-1980/p-8bd00c99e7c3224928aa26aa (cited), social-documents-royal-decree-1980/p-c0bdcd2d89b2875967968ffe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8171a223-c06c-4192-8cf7-34dbbc6b11ef","kind":"deadline","title":"Royal decree of 8 August 1980, article 17: when data must be entered on the individual account","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-89022550d7d80deb978cb892","quote":"Art. 17. De werkgever vermeldt op de individuele rekening de gegevens opgesomd in:"},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-89022550d7d80deb978cb892","quote":"vooraleer de individuele rekening in gebruik te nemen;"},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-89022550d7d80deb978cb892","quote":"binnen zeven kalenderdagen na de dag van de be"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-89022550d7d80deb978cb892","quote":"a. ofwel uiterlijk op het ogenblik waarop het loon eisbaar is;"},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-89022550d7d80deb978cb892","quote":"b. ofwel op de gewone betaaldag, indien de werknemer voor de afgelopen betaalperiode geen recht heeft op loon;"},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-89022550d7d80deb978cb892","quote":"uiterlijk de tiende dag van de kalendermaand die volgt op de maand waarin die sommen betaald werden;"},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-89022550d7d80deb978cb892","quote":"uiterlijk op de laatste dag waarop hij de aangifte moet bezorgen aan een instelling belast met de inning van de bijdragen voor sociale zekerheid"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-89022550d7d80deb978cb892","quote":"uiterlijk op de laatste dag waarop hij de aangifte voor het vierde kwartaal moet bezorgen"},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-89022550d7d80deb978cb892","quote":"behalve indien hij deze gegevens niet in schriftelijke vorm bewaart; in dit geval moet hij deze gegevens uiterlijk vermelden op de dag bepaald in 6"},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-8bd00c99e7c3224928aa26aa","quote":"Inwerkingtreding : 1 januari 1981"}],"actor":{"text":"The employer keeping individual accounts.","evidenceIds":["e1"]},"action":{"text":"Enters the listed data on the individual account by staged deadlines.","evidenceIds":["e1"]},"exceptions":[{"text":"Quarterly data (article 16, § 2) that the employer does not keep in written form are entered at the latest on the day that applies to the annual data (item 6: the last day for the fourth-quarter declaration).","evidenceIds":["e9","e8"]}],"timing":[{"text":"Data of articles 14 and 15, items 1 to 13 (identification of employer and worker): before the account is taken into use.","evidenceIds":["e2"]},{"text":"Data of article 15, item 14: within seven calendar days after the day the contract ends (the extracted word for \"ending\" is broken by a replacement character).","evidenceIds":["e3"]},{"text":"Data per pay period of article 16, § 1, items 1 to 7: at the latest when the wage is due, or on the usual pay day if the worker is not entitled to wages for the past pay period.","evidenceIds":["e4","e5"]},{"text":"Payments of article 16, § 1, item 8: by the tenth day of the calendar month after the month in which the sums were paid.","evidenceIds":["e6"]},{"text":"Quarterly data of article 16, § 2: by the last day on which the employer must send the declaration to an institution collecting social-security contributions; annual data of article 16, § 3: by the last day for the fourth-quarter declaration.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49 (p-89022550d7d80deb978cb892).","The article and item numbers attached to each deadline are read from the extracted passage, in which the section and degree signs are replacement characters, so the quotes do not contain them; the short labels (identification, pay period, quarterly, annual) summarise articles 14 to 16, which were read in the same source.","Flie relevance: a payroll export from Flie must be available in time for the pay-period deadline set by the company's payroll provider.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1981-01-01","evidenceIds":["e10"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b4552a84-842f-4813-997f-747275b481c4

- inputSha256: `eff85dbed4aa1f062b96bebb378affb2d64ea4c4eca28ced8ad04af1b2eba282`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-89022550d7d80deb978cb892 (context), social-documents-royal-decree-1980/p-7df673acc769cc725fb83bae (cited), social-documents-royal-decree-1980/p-2ec3415978652db79d9a1eee (context), social-documents-royal-decree-1980/p-c6bd5646771da688815732d0 (context), social-documents-royal-decree-1980/p-8bd00c99e7c3224928aa26aa (cited), social-documents-royal-decree-1980/p-c0bdcd2d89b2875967968ffe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4552a84-842f-4813-997f-747275b481c4","kind":"obligation","title":"Royal decree of 8 August 1980, article 18: where individual accounts are kept","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-7df673acc769cc725fb83bae","quote":"Art. 18. De werkgever moet de individuele rekeningen bijhouden ofwel:"},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-7df673acc769cc725fb83bae","quote":"op het adres waaronder hij in Belgi"},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-7df673acc769cc725fb83bae","quote":"op de zetel van het erkend sociaal secretariaat van werkgevers waarbij hij aangesloten is."},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-7df673acc769cc725fb83bae","quote":"van de plaatsen van het werk;"},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-7df673acc769cc725fb83bae","quote":"bedoelde plaatsen zal bijhouden of zal doen bijhouden"},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-7df673acc769cc725fb83bae","quote":"brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de inspectie van de sociale wetten"},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-7df673acc769cc725fb83bae","quote":"ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-7df673acc769cc725fb83bae","quote":"in zijn woonplaats of op de maatschappelijke zetel indien deze in Belgi"},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-7df673acc769cc725fb83bae","quote":"in wiens district de individuele rekeningen zullen bijgehouden worden."},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-8bd00c99e7c3224928aa26aa","quote":"Inwerkingtreding : 1 januari 1981"}],"actor":{"text":"The employer keeping individual accounts.","evidenceIds":["e1"]},"action":{"text":"Keeps the individual accounts at one of four listed places: the address under which it is registered in Belgium with an institution collecting social-security contributions; one of the places of work; its domicile or registered office if these are in Belgium (failing that, the Belgian domicile of a natural person who keeps the accounts as its agent or appointee); or the seat of the approved social secretariat of employers it is affiliated with.","evidenceIds":["e1","e2","e7","e4","e8","e3"]},"conditions":[{"text":"An employer that will keep the accounts, or have them kept, at a place of the second, third or fourth kind notifies this beforehand, by registered letter, to the district head of the social-law inspectorate in whose district the accounts will be kept. The item numbers are read from the passage; the quote stops short of them because of the replacement characters.","evidenceIds":["e5","e6","e9"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49 (p-7df673acc769cc725fb83bae).","The replacement character truncates some words in the quotes. The passage still names the Ministry of Employment and Labour; the present name of the inspectorate and any electronic way of giving the notice were not checked.","Flie relevance: a cloud deployment of Flie is not itself one of the listed places; individual accounts are usually kept by the social secretariat.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1981-01-01","evidenceIds":["e10"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 18."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3

- inputSha256: `f53281515b3fad6c73cba6ecf27206661395e340dd4ac1e9316f03681ff24651`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-7df673acc769cc725fb83bae (context), social-documents-royal-decree-1980/p-2ec3415978652db79d9a1eee (cited), social-documents-royal-decree-1980/p-92b5dde5909ff784005bffa3 (context), social-documents-royal-decree-1980/p-0a08747f84ee8789f06bf1d8 (context), social-documents-royal-decree-1980/p-763ba46b02f559ebb9566c2c (cited), social-documents-royal-decree-1980/p-8180cfd4cdae47961609e242 (context), social-documents-royal-decree-1980/p-c6bd5646771da688815732d0 (context), social-documents-royal-decree-1980/p-8bd00c99e7c3224928aa26aa (cited), social-documents-royal-decree-1980/p-c0bdcd2d89b2875967968ffe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3","kind":"exception","title":"Royal decree of 8 August 1980, article 19: daily table of hours or absence reason instead of individual-account entries","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"De werkgever moet op de individuele rekening de gegevens niet vermelden bedoeld in:"},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"indien zij vermeld zijn in de afrekening bedoeld in artikel 15 van de wet van 12 april 1965"},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"op voorwaarde dat hij, per werknemer, een tabel bijhoudt waarin hij elke dag het aantal arbeidsuren vermeldt of de reden van afwezigheid van de werknemer;"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"op voorwaarde dat hij andere, per uitbetalingsperiode samengevoegde documenten bijhoudt waarin alle gegevens vermeld zijn die voor de berekening van de verhoging van het loon nodig zijn;"},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"bijhoudt en bewaart samen met de individuele rekeningen, overeenkomstig de bepalingen van toepassing op het bijhouden en bewaren van de individuele rekeningen"},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit."},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"wat de werknemers betreft die worden betaald met commissielonen, aandelen in de winst, per stuk of per prestatie"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal dagen waarop werkelijk arbeid verricht werd;"},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die als arbeidsdagen beschouwd of met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;"},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die niet als arbeidsdagen beschouwd noch met arbeidsdagen gelijkgesteld worden"},{"id":"e11","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"d. het aantal arbeidsuren per dag, indien dit aantal nodig is om de verhoging van het loon te berekenen verschuldigd krachtens artikel 29 van de arbeidswet van 16 maart 1971;"},{"id":"e12","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"op voorwaarde dat hij een document bijhoudt waarin alle gegevens voorkomen die voor de berekening van die prestaties nodig zijn"},{"id":"e13","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"deze gegevens overeenstemmen met de vermeldingen die voorkomen op de staten en documenten bedoeld in artikel 97 van voormelde wet van 3 juli 1978."},{"id":"e14","sourceId":"social-documents-royal-decree-1980","passageId":"p-8bd00c99e7c3224928aa26aa","quote":"Inwerkingtreding : 1 januari 1981"}],"actor":{"text":"The employer keeping individual accounts.","evidenceIds":["e1"]},"action":{"text":"Need not enter certain data on the individual account if the conditions of article 19 are met.","evidenceIds":["e1"]},"conditions":[{"text":"Item 1°: the per-pay-period data of article 16, § 1 need not be entered if they appear in the pay statement under article 15 of the Act of 12 April 1965.","evidenceIds":["e2"]},{"text":"Item 3°: the data of article 16, § 1, 2°, 3°, 4° and 5°, d need not be entered if the employer keeps, per worker, a table recording each day the number of hours worked or the reason for absence. Those data are the number of days actually worked, the number of days of ordinary activity not worked that count or are assimilated as working days for the social-security declaration, with the reason, the number of such days that do not count, with the reason, and the number of hours worked per day where needed to calculate the overtime supplement under article 29 of the Labour Act.","evidenceIds":["e3","e8","e9","e10","e11"]},{"text":"Item 2°: the hours per day needed for the overtime supplement (article 16, § 1, 5°, d) need not be entered if other documents grouped per pay period contain all data needed to calculate the increase.","evidenceIds":["e4","e11"]},{"text":"§ 2: the employer may rely on § 1 only if it keeps and retains the copy of the pay statement (item 1°) or the document or table (items 2° to 4°) together with the individual accounts, under the rules for keeping and retaining individual accounts, and holds it available to the supervising officials.","evidenceIds":["e5","e6"]},{"text":"Item 4°: the pay components of article 16, § 1, 5° need not be entered for workers paid by commission, profit share, piece or performance, on condition that the employer keeps a document with all data needed to calculate those performances and, for a commercial representative, that the data match the statements and documents of article 97 of the Act of 3 July 1978.","evidenceIds":["e7","e12","e13"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49 (p-2ec3415978652db79d9a1eee).","9 December 2026 follow-up: the article 16 items each exemption covers are now mapped from the saved text. The item and section signs in article 19 are replacement characters in the extraction, so the quotes omit them; the archived ISO-8859-1 file reads \"artikel 16, § 1, 2°, 3°, 4° en 5°, d\" for the table of item 3°, checked against the saved bytes.","Flie relevance: a per-worker daily table of hours or absence reason resembles Flie's approved time records. The decree sets no form for the table, but it must be kept and retained with the individual accounts (five years under article 25, at a place of article 18 or 22) and a copy goes to the worker before 1 March (article 21). Whether a company uses a Flie export as that table is its own choice with its social secretariat; Flie does not establish that an export qualifies.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1981-01-01","evidenceIds":["e14"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 19, Art. 16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2014-02-11 p-462b5b246adc111b2f362f4f (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e)

```text
Artikel 1.De gegevensbank moet de door de [1 Gegevensbeschermingsautoriteit]1 vastgestelde veiligheidsstandaarden naleven, de veiligheid van de opgeslagen informatie verzekeren en volgens de regels der kunst worden opgezet en beheerd.
De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 31ter, § 1, derde lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet.
----------
(1)<KB 2022-11-22/05, art. 1, 002; Inwerkingtreding : 29-12-2022>
```

### royal-decree-2014-02-11 p-ee15cf39e84629e515719c78 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 2. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Informatie- en Communicatietechnologie.
De elektronische aanwezigheidsregistratie kan worden uitgevoerd via meerdere interactieve elektronische applicaties die door voornoemde Rijksdienst ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van de aanwezigheid van een bepaalde persoon op de arbeidsplaats.
```

### royal-decree-2014-02-11 p-71cb68001458447a03c3279a (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 3. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het kan ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens. Het betreft :
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de Kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door voornoemde Rijksdienst om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem
```

### royal-decree-2014-02-11 p-4e854163fe3416e25ad9ebc5 (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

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
Dossiernummer : 2014021105
Naar boven
Naar boven
```

### royal-decree-2014-02-11 p-e58022b4c58a122767dd15ac (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Titel
2014201196
11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen(NOTA : Raadpleging van vroegere versies vanaf 21-02-2014 en tekstbijwerking tot 19-12-2022)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 februari 2014
Nummer: 2014201196
bladzijde: 14399
Dossiernummer: 2014-02-11/05
Inwerkingtreding : 1 april 2014
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### royal-decree-2014-02-11 p-18f3c1f7dec3f33eac8340dd (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Inhoudstafel
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### royal-decree-2014-02-11 p-83d021b5b8f853768ab857b0 (context by lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 4. De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### royal-decree-2024-07-17 p-b9d6773462014da9695788aa (cited by lk-5605f8f5-3cf1-466e-914c-e56fc2ddb1d7, lk-c0967449-04f6-423b-aa68-e04ebfc27b0a, lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1, lk-fe25892b-3aae-4fc1-90a6-3e5c43fa8e8a)

```text
Art. 2. Hoofdstuk IIbis van hetzelfde besluit, opgeheven bij besluit van 15 december 2019, wordt hersteld als volgt:
"HOOFDSTUK IIbis. Bepalingen omtrent de inhoudingsplicht en de gegevensverwerking in de strijd tegen sociale fraude.
Afdeling 1. - Inleidende bepaling
Art. 53bis/1. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° "de aannemer": de aannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
2° "de onderaannemer": de onderaannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
3° "sociale schulden": de sociale schulden bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38.
Afdeling 2. - Inhoudingsplicht
Onderafdeling 1. - Modaliteiten van de overschrijving
Art. 53bis/2. De betaling van het bedrag dat conform artikel 15/1, § 6, van het koninklijk besluit nr. 38 wordt ingehouden, gebeurt op hetzelfde tijdstip als de betaling aan de aannemer of onderaannemer en uitsluitend door overschrijving op de bankrekening van het Rijksinstituut.
Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:
- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en
- een afschrift van de factuur waarop de inhouding betrekking heeft.
Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit moet blijken dat het bepaalde in artikel 15/1, § 6, van het koninklijk besluit nr. 38 correct werd toegepast.
Onderafdeling 2. - Toewijzing aan en verdeling onder de sociale verzekeringsfondsen van het overgeschreven bedrag
Art. 53bis/3. § 1. Indien het overgeschreven bedrag gelijk is aan of meer bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving naar dat sociaal verzekeringsfonds, ten belope van het bedrag van de sociale schulden.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds ten belope van het bedrag van de sociale schulden bij dat sociaal verzekeringsfonds.
§ 2. Indien het overgeschreven bedrag minder bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
```

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (cited by lk-5605f8f5-3cf1-466e-914c-e56fc2ddb1d7, lk-c0967449-04f6-423b-aa68-e04ebfc27b0a, lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1, lk-fe25892b-3aae-4fc1-90a6-3e5c43fa8e8a)

```text
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving van het ontvangen bedrag naar dat sociaal verzekeringsfonds.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering.
§ 3. De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid. Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt overeenkomstig artikel 53bis/2, derde lid.
Onderafdeling 3. - Teruggave van het overgeschreven bedrag
Art. 53bis/4. § 1. Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid.
Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen.
De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut.
Het formulier vermeldt:
- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had.
§ 2. Het in de eerste paragraaf bedoelde bedrag wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is.
Afdeling 3. - Gegevensverwerking
Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, § § 1ter, 1quater en 1quinquies, 23bis/1, 23bis/2 en 23bis/3, van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679 van het Europees parlement en de raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, § 1, van dezelfde verordening.".
```

### royal-decree-2024-07-17 p-f0991cc899676379ce52ffa8 (context by lk-5605f8f5-3cf1-466e-914c-e56fc2ddb1d7, lk-c0967449-04f6-423b-aa68-e04ebfc27b0a, lk-fe25892b-3aae-4fc1-90a6-3e5c43fa8e8a)

```text
Art. 3. Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023.
```

### royal-decree-2024-07-17 p-766c0766bd9dd4bf0b59f471 (context by lk-5605f8f5-3cf1-466e-914c-e56fc2ddb1d7, lk-c0967449-04f6-423b-aa68-e04ebfc27b0a, lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1, lk-fe25892b-3aae-4fc1-90a6-3e5c43fa8e8a)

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
Dossiernummer : 2024071709
Naar boven
Naar boven
```

### royal-decree-2024-07-17 p-2dd29c1cbcebe8f1d9358d0a (cited by lk-5605f8f5-3cf1-466e-914c-e56fc2ddb1d7, lk-c0967449-04f6-423b-aa68-e04ebfc27b0a, lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1, lk-fe25892b-3aae-4fc1-90a6-3e5c43fa8e8a)

```text
Titel
2024203814
17 JULI 2024. - Koninklijk besluit tot wijziging van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen
Bron: Sociale Zekerheid
Publicatie: 26 juli 2024
Nummer: 2024203814
bladzijde: 88719
Dossiernummer: 2024-07-17/09
Inwerkingtreding : 1 juli 2024
Deze tekst wijzigt de volgende tekst:
1967121910
```

### royal-decree-2024-07-17 p-add1de60db2972367b73b541 (context by lk-5605f8f5-3cf1-466e-914c-e56fc2ddb1d7, lk-c0967449-04f6-423b-aa68-e04ebfc27b0a, lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1, lk-fe25892b-3aae-4fc1-90a6-3e5c43fa8e8a)

```text
Inhoudstafel
```

### royal-decree-2024-07-17 p-2810d4244fa75833f90fb5bd (context by lk-c0967449-04f6-423b-aa68-e04ebfc27b0a, lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1)

```text
Artikel 1. Artikel 42, derde lid, van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen wordt aangevuld met een bepaling, luidende:
"- in geval van de toepassing van de inhoudingsplicht conform artikel 15/1 van het koninklijk besluit nr. 38: de dag waarop het bedrag bedoeld in artikel 15/1, § 6, van het koninklijk besluit nr. 38 op het krediet van de bankrekening van het Rijksinstituut werd gebracht.".
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (context by lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-fb4173c4-70a9-4d37-96b0-5baf78f8b6b1)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### royal-decree-213-1983 p-260db1982738258eb4f75030 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Tekst
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### royal-decree-213-1983 p-ec7a6f5d7af3d6827faa1955 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Art. 4. De werklieden die in toepassing van artikel 3, tweede lid, gedurende de bij artikel 2, tweede lid, bedoelde rustdagen, worden tewerkgesteld, hebben recht op inhaalrust. Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht.
```

### royal-decree-213-1983 p-c94e7c80b503d64e1dd8b522 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86, lk-77b1d2b0-fd0b-4430-ad48-62972250ecde)

```text
Art. 5. De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijks forfaitair loon dat gelijk is aan de werkloosheidsuitkering, vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid wordt toegekend.
Dit loon valt ten laste van het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid en wordt betaald door de instellingen bedoeld in artikel 7 van de statuten van het genoemde Fonds volgens de nadere regels vastgesteld in gemeen overleg tussen deze instellingen en het Fonds.
(Lid 3 opgeheven) <KB 2001-06-10/58, art. 10, 009; Inwerkingtreding : 01-01-2003>
HOOFDSTUK 3. _ Financiering van de arbeidsduurvermindering.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86, lk-77b1d2b0-fd0b-4430-ad48-62972250ecde; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen me
[... 211 characters]
artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overgemaakt.
Het bedrag van de ingevolge artikel 5 uitgekeerde forfaitaire lonen moet aangegeven worden bij de Rijksdienst.
Alle wets- en verordeningsbepalingen met betrekking tot de inning, de navordering, de burgerlijke sancties, de verjaring en het voorrecht der sociale zekerheidsbijdragen zijn op bovengenoemde bijdragen toepasselijk.
HOOFDSTUK 4. _ Maatregelen tot vermindering van de gedeeltelijke werkloosheid.
```

### royal-decree-213-1983 p-e6a960a2b8d164dbc8397e32 (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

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
Dossiernummer : 1983092631
Naar boven
Naar boven
```

### royal-decree-213-1983 p-e6abca1e49b4b060d49b716c (cited by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Titel
1983021152
26 SEPTEMBER 1983. - Koninklijk besluit nr. 213 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren. - (NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 10-01-2022)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 7 oktober 1983
Nummer: 1983021152
bladzijde: 12496
Dossiernummer: 1983-09-26/31
Inwerkingtreding : 1 januari 1983
14 gearchiveerde versies
40 uitvoeringbesluiten
```

### royal-decree-213-1983 p-011b65d5711e77fdf19fa14b (context by lk-d44b074c-8444-458d-be65-07d7493c2c86)

```text
Inhoudstafel
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (context by lk-77b1d2b0-fd0b-4430-ad48-62972250ecde)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### rsz-royal-decree-1969 p-52573a8ddf3aefc1ef19bf42 (cited by lk-77124784-cc81-4f00-9b92-220cc02f7285, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f, lk-c26bff5b-7b49-4d24-9548-fb84f698308f, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c; excerpt; retrieve the complete passage with source.passages)

```text
[... 1848 characters before]
etaalde bedragen, met uitzondering van de aanvullende bedragen die bepaald zijn bij nationale collectieve arbeidsovereenkomsten die voor 31 december 1974 in paritair comité zijn gesloten, en de bedragen die betaald worden aan de begunstigden bedoeld in de collectieve arbeidsovereenkomst van 7 juni 2006, afgesloten in het nationaal paritair comité voor de sport, betreffende het vakantiegeld van de betaalde voetballer, ten belope van het deel van de daarin vermelde vergoeding dat het wettelijk dubbel vakantiegeld overschrijdt.]21
[4 Met afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, wordt als loon beschouwd, de vergoeding die rechtstreeks of onrechtstreeks door de werkgever in deze arbeidsovereenkomst, wordt betaald, aan de werknemer in deze arbeidsovereenkomst, ingevolge een binnen een termijn van 12 maanden na het einde van de arbeidsovereenkomst gesloten overeenkomst op grond waarvan de vroegere werknemer zich ertoe verbindt om geen personeel of zelfstandige medecontractanten af te werven van zijn vroegere werkgever hetzij in eigen naam en voor eigen rekening hetzij in naam en voor rekening van één of meerdere derden, en/of zich ertoe verbindt om geen soortgelijke activiteiten uit te oefenen als dewelke hij uitoefende bij zijn vroegere werkgever, hetzij door zelf een onderneming uit te baten, hetzij door in dienst te treden van een concurrerende werkgever.]4
§ 2. Met afwijking van voornoemd artikel 2, eerste lid, worden niet als loon aangemerkt :
1° [de sluitingsvergoeding ten belope van een bedrag toegekend aan de werknemer per jaar anciënniteit in de onderneming en het totaal bedrag vermeld in artikel 23 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen, die wordt uitgekeerd aan werknemers in geval van sluiting van de onderneming die hen tewerkstelt onder de voorwaarden bedoeld in artikel 3, van voormelde wet van 26 juni 2002 en de sluitingsvergoeding die aan werknemers wordt toegekend in geval van de stopzetting van de activiteiten van de natuurlijke persoon of van de vereniging die hen tewerkstelt, voor zover de natuurlijke persoon of de onderneming aan de voorwaarden voldoet bedoeld in artikel 3 van voornoemde wet van 26 juni 2002, ten belope van dezelfde bedragen als bedoeld in artikel 23 van bovenvermelde wet van 26 juni 2002;] <KB 2007-07-13/34, art. 1, 138; Inwerkingtreding : 01-07-2007>
2° [5 de aan de werknemers verschuldigde vergoedingen, wanneer de werkgever zijn wettelijke, contractuele of statutaire verplichtingen niet nakomt, met uitzondering nochtans van de vergoedingen, verschuldigd naar aanleiding van :
a) de onregelmatige beëindiging van de arbeidsovereenkomst door de werkgever;
b) de eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden;
c) de eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden;
d) de beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord;]5
3° [6 ...]6
4° de bedragen die gelden als terugbetaling van de kosten die de werknemer heeft verricht om zich van zijn woonplaats naar zijn werkplaats te begeven, alsook de kosten die ten laste van zijn werkgever vallen [22 , inclusief de kosten ten laste van de werkgever, zoals bedoeld in de artikelen 32/1, § § 5 en 6, en 32/2, § § 5 en 6, van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992), ingevoegd bij de programmawet van 27 december 2021, zoals die gelden op 1 januari 2022]22;
[Wordt gelijkgesteld met een terugbetaling van de kosten, in de zin van het eerste lid, de mobiliteitsvergoeding die wordt betaald aan de werknemers bij toepassing van een forfaitaire regeling van terugbetaling van verplaatsingskosten, in gebruik in bedrijfstakken waar de werkplaats niet vast bepaald is, in zoverre volgende voorwaarden vervuld zijn :
a) de forfaitaire regeling van terugbetaling moet zijn ingesteld voor 1 januari 1980 zijn toegepast zonder onderbreking;
(NOTA : het arrest nr. 103.050, uitgesproken door de Raad van State op 31 januari 2002 (VIIde Kamer) vernietigt het a) van het onderhavig besluit, zie B.S. 11-04-2002, p. 14916)
b) de forfaitaire regeling van terugbetaling en die vergoedingen die zij vaststelt moeten worden omschreven bij collectieve arbeidsovereenkomsten, gesloten in de schoot van een paritair orgaan en algemeen verbindend verklaard bij koninklijk besluit. [23 Indien de werkgever niet valt onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeids-overeenkomsten, dan moet de toekenning geregeld worden, naargelang het geval, door een protocolakkoord afgesloten op het niveau van het bevoegde Onderhandelingscomité of door de regeling vastgesteld door het paritair comité bedoeld hetzij in arti-kel 30 hetzij in artikel 31 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven]23;
c) het bedrag van de vergoeding mag de som van [30 0,1929 euro]30 per kilometer afstand tussen de woonplaats en de werkplaats, te berekenen op de afstand heen en terug, niet overschrijden;] <KB 1995-07-19/32, art. 1, 063; Inwerkingtreding : 01-07-1992> <KB 2000-07-20/68, art. 1, 095; Inwerkingtreding : 01-01-2002> <KB 2006-09-27/34, art. 1, 132; Inwerkingtreding : 01-01-2004>
```

### rsz-royal-decree-1969 p-4df1edfe35f129b667a03ebb (cited by lk-77124784-cc81-4f00-9b92-220cc02f7285, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f, lk-c26bff5b-7b49-4d24-9548-fb84f698308f, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
[10 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
5° de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding;
6° de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen of om te zorgen voor kost en inwoning, wanneer de werknemer ver van zijn woning tewerkgesteld is;
7° de bedragen die aan de werknemers worden toegekend wegens hun aansluiting bij een vakorganisatie ten belope van het bedrag door de Minister van Sociale Voorzorg bepaald;
8° [de voordelen die door een Fonds voor bestaanszekerheid aan de werknemers worden toegekend in de vorm van zegels en die bepaald zijn bij regelingen welke vóór 1 januari 1970 werden ingevoerd;] <KB 24-10-1973, art. 1>
[9° de vergoedingen voor het toezicht in het kleuter- en lager onderwijs of voor de begeleiding van leerlingen in het leerlingenvervoer, toegekend aan leden van het onderwijzend of ander personeel die het bedoelde toezicht of de begeleiding bij wijze van bijkomende prestatie verrichten;] <KB 1985-08-12/42, art. 1, 008>
[10° de vergoeding voor de periode van arbeidsongeschiktheid met gewaarborgd loon tweede week, alsook de vergoeding verschuldigd voor de periode van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis of nr. 13bis en de gelijkaardige voordelen betaald door een bestuur aangesloten bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[11° het verschaffen van eetmalen beneden de kostprijs in het bedrijfsrestaurant;] <KB 1987-12-11/49, art. 1, 021; volgens art. 3 : " Dit besluit treedt in werking op 1 januari 1988 behoudens voor de werkgevers en werknemers die gebonden zijn door een collectieve arbeidsovereenkomst waarin een maaltijdcheque ten voordele van de werknemers is voorzien. In dit geval zijn de bepalingen van dit besluit van toepassing bij het verstrijken van bedoelde collectieve arbeidsovereenkomst en uiterlijk op 1 januari 1989. ">
[12° het forfaitair loon gelijk aan de werkloosheidsuitkering vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor Bestaanszekerheid voor de Arbeiders van de Bouwnijverheid wordt uitbetaald voor de dagen inhaalrust bouwbedrijf, met een maximum van 12 dagen per kalenderjaar;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[13° de vergoeding overeenstemmend met het loon voor de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
14° [de volgende geschenken :
a) de geschenken in natura, in speciën of in de vorm van betaalbons, geschenkcheques genaamd, als ze een totaal bedrag van [9 40]9 EUR per jaar per werknemer en [9 40]9 EUR per jaar voor elk kind ten laste van deze werknemer niet overschrijden en toegekend worden naar aanleiding van het Sinterklaasfeest, Kerstmis of Nieuwjaar;
b) de geschenken in speciën of in de vorm van geschenkcheques die aan de werknemer worden overhandigd wanneer hij een eervolle onderscheiding ontvangt als ze een totaal bedrag van [9 120]9 EUR per jaar per werknemer niet overschrijden;
c) de geschenken in speciën of in de vorm van geschenkcheques die aan een werknemer worden overhandigd ter gelegenheid van zijn pensionering als ze een bedrag van [9 40]9 EUR niet overschrijden per volledig dienstjaar dat de werknemer bij de betrokken werkgever in dienst is en met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR;
d) de geschenken in natura, in speciën of in de vorm van betaalbons die aan een werknemer worden overhandigd ter gelegenheid van zijn huwelijk of van het afleggen van een verklaring van wettelijke samenwoning, voor zover het toegekend bedrag geen [9 245]9 EUR per werknemer overschrijdt.
De in voorgaande lid bedoelde geschenkcheques mogen enkel worden ingeruild bij de ondernemingen die vooraf een akkoord hebben gesloten met de emittenten van die betaalbons, moeten een beperkte looptijd hebben en mogen aan de begunstigde niet in speciën worden uitbetaald;] <KB 2007-07-13/58, art. 1, 140; Inwerkingtreding : 01-10-2007>
[14 De geldigheidsduur van de geschenkcheques, die in maart, april, mei en juni 2020 aflopen, wordt met 6 maanden verlengd. De minister bevoegd voor Sociale Zaken kan bij ministerieel besluit, na advies van de Nationale Arbeidsraad, een periode van meer dan 6 maanden vaststellen;]14
[16 De geldigheidsduur van de geschenkcheques, die in de periode van 1 november 2020 tot en met 31 maart 2021 aflopen, wordt met 6 maanden verlengd.]16
[15° het voordeel bedoeld in artikel 38, § 3quater, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;] <KB 1996-12-20/31, art. 1, 067; Inwerkingtreding : 01-01-1997>
```

### rsz-royal-decree-1969 p-7c6c2126877ad1e46e68d0f9 (context by lk-77124784-cc81-4f00-9b92-220cc02f7285, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f, lk-c26bff5b-7b49-4d24-9548-fb84f698308f, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c; excerpt; retrieve the complete passage with source.passages)

```text
[2 16° de kilometervergoeding toegekend door de werkgever aan de werknemer voor verplaatsingen [8 met behulp van een vervoermiddel bedoeld in artikel 38, § 1, eerste lid, 14°, a) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992)]8 tussen de woonplaats en de plaats van tewerkstelling, voor een bedrag van maximaal [28 0,178 euro]28. Dit bedrag wordt aan het indexcijfer van de consumptieprijzen van het Rijk aangepast. De aanpassing gebeurt met behulp van de coëfficiënt [3 vermeld in artikel 178, § 3, [27 eerste lid,]27 2° van het Wetboek van de inkomstenbelastingen 1992]3. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot de hogere of lagere cent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.]2 [27 Het gedeelte van de kilometervergoeding dat het bedrag van [28 1.795 euro]28 per kalenderjaar vanaf 1 januari 2024 overschrijdt, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen. Dit bedrag wordt ook aan het indexcijfer van de consumptieprijzen van het Rijk aangepast met behulp van de coëfficiënt vermeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot het hogere of lagere veelvoud van 10 euro naargelang het cijfer van de eenheden al dan niet 5 bereikt. De kilometervergoeding wordt eveneens als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]27
[10 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van de voormelde wet van 30 maart 2018;]10
[12 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
[17° de bijzondere forfaitaire vergoeding die is vastgelegd bij collectieve arbeidsovereenkomst en bedoeld is voor de werknemers van de inrichtingen en diensten welke ressorteren onder het Paritair Comité voor de opvoedings- en huisvestingsinrichtingen, voorzover zij erkend en gesubsidieerd worden door de Gemeenschap of het Gewest waarvan zij afhangen, bestaande uit de kampvergoeding voor vakantieverblijven die door de genoemde inrichtingen en diensten georganiseerd worden. Die vergoeding wordt gedurende maximaal dertig dagen per jaar toegekend aan het begeleidende personeel tot dekking van hun bijkomende werkelijke lasten of kosten. Ze bedraagt maximaal [28,48 EUR] per dag. <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
Het bedrag waarin dit nummer voorziet, wordt [aan spilindexcijfer 103,14 (basis 1996 = 100)] gekoppeld en varieert zoals bepaald bij de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de algemene schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld;] <KB 1999-10-05/32, art. 1, 088; Inwerkingtreding : 01-07-1998> <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
[18° het voordeel opgeleverd door opties op aandelen, zoals bepaald bij artikel 42 van de wet van 26 maart 1999 betreffende het Belgisch actieplan voor werkgelegenheid 1998 en houdende diverse bepalingen. Indien de prijs van de uitoefening van de optie lager is dan de op het ogenblik van het aanbod geldende waarde van de aandelen waarop de optie betrekking heeft, wordt dat verschil toch als loon aangemerkt voor de berekening van de sociale zekerheidsbijdragen.
Het zeker voordeel bedoeld in artikel 43, § 8, van de voornoemde wet wordt toch als loon aangemerkt voor de berekening van de sociale zekerheidsbijdragen;] <KB 1999-10-05/33, art. 1, 089; Inwerkingtreding : 01-01-1999>
[19° de vermindering, ten laste van de werkgever, van de normale prijs van de gefabriceerde of verkochte producten, of diensten geleverd door de werkgever, op voorwaarde dat de hoeveelheid van de aan elke werknemer verkochte producten of geleverde diensten het normale verbruik van het gezin van de werknemer niet overschrijdt. De werkgever moet kunnen aantonen dat hij zijn werknemers op deze voorwaarde heeft gewezen.
Onder normale prijs wordt de prijs verstaan die de werknemer als particuliere consument had moeten betalen, indien hij niet zou tewerkgesteld zijn door de werkgever die het product fabriceert of verkoopt of de dienst levert.
Levert de werkgever niet rechtstreeks producten of diensten aan de particuliere klant, dan is de normale prijs die welke een particuliere klant met een vergelijkbaar profiel als de werknemer in de detailhandel moet betalen.
De werkgever moet de nodige elementen kunnen voorleggen om de normale prijs te staven.
Is de prijsvermindering groter dan 30 % van het bedrag van de normale prijs, dan wordt het bedrag van de vermindering dat 30 % van de normale prijs overschrijdt, als loon beschouwd.
Is de prijs die de werknemer na aftrek van de prijsvermindering betaalt, lager dan de kostprijs van het product of de dienst, dan wordt het verschil tussen de prijs betaald door de werknemer en de kos
[... 2905 more characters]
```

### rsz-royal-decree-1969 p-6af628efe49e0bbd53dfb359 (context by lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
Art. 18.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
HOOFDSTUK II. - Berekening van de bijdragen.
Afdeling I. - Algemene regeling.
```

### rsz-royal-decree-1969 p-8363fba96cb38cd32bd592c3 (cited by lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
(1)<KB 2009-02-13/35, art. 1, 142; Inwerkingtreding : 01-01-2009>
(2)<KB 2010-02-03/11, art. 1, 146; Inwerkingtreding : 01-01-2010>
(3)<KB 2010-06-17/11, art. 1, 148; Inwerkingtreding : 01-01-2010>
(4)<KB 2013-09-24/02, art. 1, 160; Inwerkingtreding : 01-10-2013>
(5)<KB 2013-12-21/30, art. 1, 167; Inwerkingtreding : 01-10-2013>
(6)<KB 2013-12-21/30, art. 2, 167; Inwerkingtreding : 01-10-2013>
(7)<KB 2018-01-09/11, art. 1, 196; Inwerkingtreding : 01-01-2018>
(8)<KB 2018-02-07/06, art. 1, 197; Inwerkingtreding : 01-01-2017>
(9)<KB 2018-07-03/02, art. 1, 201; Inwerkingtreding : 01-01-2017>
(10)<KB 2018-11-16/04, art. 1, 202; Inwerkingtreding : 01-01-2018>
(11)<KB 2018-12-12/05, art. 1, 203; Inwerkingtreding : 01-01-2019>
(12)<KB 2019-05-02/05, art. 1, 205; Inwerkingtreding : 01-03-2019>
(13)<KB 2020-03-26/12, art. 1, 210; Inwerkingtreding : 01-05-2020>
(14)<KB 2020-05-20/10, art. 1, 211; Inwerkingtreding : 01-03-2020>
(15)<KB 2020-06-05/12, art. 1, 212; Inwerkingtreding : 01-04-2020; Opheffing : 30-06-2020>
(16)<KB 2020-12-22/17, art. 1, 216; Inwerkingtreding : 01-11-2020>
(17)<KB 2020-12-28/04, art. 3, 217; Inwerkingtreding : 01-10-2020; Opheffing : 31-03-2021>
(18)<KB 2021-05-18/06, art. 1, 218; Inwerkingtreding : 01-04-2021; Opheffing : 30-06-2021>
(19)<KB 2021-08-14/11, art. 1, 220; Inwerkingtreding : 01-07-2021; Opheffing : 30-09-2021>
(20)<KB 2022-01-23/01, art. 1, 227; Inwerkingtreding : 01-07-2021>
```

### rsz-royal-decree-1969 p-99e3eef37f1c437e07ceb8fe (cited by lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
(21)<KB 2022-02-14/05, art. 2, 228; Inwerkingtreding : 01-01-2022>
(22)<KB 2022-03-17/08, art. 1, 229; Inwerkingtreding : 01-01-2022>
(23)<W 2022-07-20/13, art. 2, 232; Inwerkingtreding : 18-08-2022>
(24)<KB 2023-04-07/03, art. 1, 238; Inwerkingtreding : 01-01-2023>
(25)<KB 2023-09-15/03, art. 1, 240; Inwerkingtreding : 01-07-2023>
(26)<KB 2023-09-27/02, art. 1, 241; Inwerkingtreding : 01-01-2023>
(27)<KB 2024-01-31/06, art. 1, 246; Inwerkingtreding : 01-01-2024>
(28)<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>
(29)<KB 2024-04-09/10, art. 1, 250; Inwerkingtreding : 29-04-2024>
(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>
(31)<KB 2025-10-19/03, art. 1, 255; Inwerkingtreding : 01-12-2024>
(32)<KB 2026-01-14/07, art. 1, 257; Inwerkingtreding : 01-10-2025>
(33)<KB 2026-07-09/06, art. 1, 260; Inwerkingtreding : 01-04-2026>
```

### rsz-royal-decree-1969 p-d34f6e5d72c90a30c98b5148 (context by lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f, lk-efcbca33-67b6-4dd6-be8c-bef67414e55c; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19bis.[1 § 1. Het voordeel toegekend onder de vorm van een maaltijdcheque wordt als loon beschouwd.
Indien een maaltijdcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet toepasselijk. § 2 is echter wel toepasselijk op maaltijdcheques die worden verleend ter vervanging of ter omzetting van ecocheques die niet bijdrageplichtig voor de sociale zekerheid zijn.
Onverminderd § 2 worden de maaltijdcheques voor dagen waarvoor de werknemer het voordeel van artikel 19, § 2, 11° geniet, als loon beschouwd, tenzij die maaltijdcheques integraal worden aangewend om dat voordeel te verwerven.
Een maaltijdcheque mag niet gecumuleerd worden met een onkostenvergoeding voor een zelfde maaltijd voor dezelfde dag.
§ 2. Opdat zij niet als loon worden beschouwd, moeten elektronische maaltijdcheques terzelfder tijd aan alle volgende voorwaarden voldoen :
1° de toekenning van de maaltijdcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de maaltijdcheque mag niet hoger zijn dan dat toegekend bij collectieve arbeidsovereenkomst in dezelfde onderneming, die de hoogste nominale waarde van de maaltijdcheque bepaalt.
Al de maaltijdcheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° het aantal toegekende maaltijdcheques moet gelijk zijn aan het aantal dagen waarop de werknemer normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust verricht. Ondernemingen waarin gelijktijdig, hetzij voor prestaties van voltijdse werknemers, hetzij voor prestaties van deeltijdse werknemers, hetzij voor beide, verschillende arbeidsregelingen van toepassing zijn en die inzake meerprestaties verplicht zijn om artikel 26bis van de arbeidswet van 16 maart 1971 toe te passen, kunnen dit aantal dagen berekenen door het aantal uren normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust die de werknemer tijdens het kwartaal heeft gepresteerd, te delen door het normale aantal uren per dag van de maatpersoon. Indien deze bewerking een decimaal getal oplevert, wordt het afgerond op de hogere eenheid. Indien het aldus verkregen getal groter is dan het maximum aantal werkbare dagen van de maatpersoon in het kwartaal, wordt het tot dit laatste beperkt. Ondernemingen die deze berekeningswijze willen toepassen moeten dat vaststellen bij collectieve arbeidsovereenkomst of, voor de ondernemingen die noch een ondernemingsraad noch een comité voor preventie en bescherming op het werk noch een syndicale delegatie hebben opgericht, in het arbeidsreglement; deze collectieve arbeidsovereenkomst of dit arbeidsreglement bepaalt tevens het normale aantal uren per dag van de maatpersoon en de wijze waarop het maximum aantal werkbare dagen van de maatpersoon in het kwartaal wordt berekend.
De elektronische maaltijdcheques worden iedere maand, in één of meer keren, gecrediteerd op de maaltijdchequerekening van de werknemer in functie van het aantal dagen van die maand waarop de werknemer vermoedelijk prestaties zal verrichten, zoals bedoeld in het voorgaand lid. De elektronische maaltijdcheques worden geacht te zijn toegekend aan de werknemer op het moment waarop diens maaltijdchequerekening wordt gecrediteerd. Uiterlijk de laatste dag van de eerste maand die volgt op het kwartaal wordt het aantal cheques in overeenstemming gebracht met het aantal dagen waarop de werknemer tijdens het kwartaal prestaties heeft verricht zoals bepaald in het voorgaande lid.
De maaltijdchequerekening is een databank waarop voor een werknemer een aantal elektronische maaltijdcheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [8 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco-, en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]8.
De maaltijdcheques die het aantal dagen normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust van de werknemer overschrijden worden als loon beschouwd; indien de werknemer minder cheques ontvangt dan het totaal van deze dagen, wordt het bedrag van de werkgeverstussenkomst in de te weinig ontvangen cheques als loon beschouwd. De vaststelling van het aantal maaltijdcheques dat te veel of te weinig werd toegekend, gebeurt op basis van de toestand bij het verstrijken van de eerste maand die volgt op het kwartaal waarop de maaltijdcheques betrekking hebben;
3° de maaltijdcheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal maaltijdcheques, brutobedrag van de maaltijdcheques verminderd met het persoonlijk aandeel van de werknemer) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Al de maaltijdcheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouw
[... 2747 more characters]
```

### rsz-royal-decree-1969 p-e5b4ea8013efe96c543edc68 (context by lk-c26bff5b-7b49-4d24-9548-fb84f698308f)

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
Dossiernummer : 1969112801
Naar boven
Naar boven
```

### rsz-royal-decree-1969 p-31eb33aa4714c070f7f2c9a4 (cited by lk-c26bff5b-7b49-4d24-9548-fb84f698308f)

```text
Titel
1969112813
28 NOVEMBER 1969. - Koninklijk besluit tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. (NOTA : Raadpleging van vroegere versies vanaf 27-01-1984 en tekstbijwerking tot 17-07-2026)
Publicatie: 5 december 1969
Nummer: 1969112813
bladzijde: 11753
Dossiernummer: 1969-11-28/01
Inwerkingtreding : 1 januari 1970
Erratum :Publicatie van 22 december 1970, nummer 1969112812, ERRATUM
Deze tekst wijzigt de volgende tekst:
1969112813
259 gearchiveerde versies
268 uitvoeringbesluiten
```

### rsz-royal-decree-1969 p-eaa01d816f871706b590a854 (context by lk-c26bff5b-7b49-4d24-9548-fb84f698308f)

```text
Inhoudstafel
```

### rsz-royal-decree-1969 p-507ce632e278c8bd3e3a9d41 (context by lk-efcbca33-67b6-4dd6-be8c-bef67414e55c)

```text
b) zowel het loon als de vergoeding voor de overdracht of het in licentie geven van de rechten zijn op een marktconforme manier vastgesteld. De werkgever houdt de bewijstukken van de verschillende beoordelingselementen ter beschikking van de Rijksdienst voor sociale zekerheid;
c) het bedrag van de vergoeding wordt vermeld in de kwartaalaangifte aan de Rijksdienst voor Sociale Zekerheid van het kwartaal waarin de vergoeding wordt toegekend.
[26 De aldus toegekende vergoeding wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt]26 verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, [26 ...]26 behalve indien aan volgende voorwaarden cumulatief is voldaan:
- de werkgever heeft voor deze werknemer deze vergoeding als roerende inkomsten, bedoeld in artikel 17, § 1, 5°, van het WIB 92, aangegeven in de personenbelasting voor het belastbaar tijdperk 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie;
- het bedrag van de vergoeding is beperkt tot het kleinste van volgende bedragen voor het jaar 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie:
o het bedrag in de personenbelasting als roerende inkomsten bedoeld in artikel 17, § 1, 5°, WIB 92, aangegeven;
o het verschil tussen de vergoeding die bij de fiscus en de vergoeding die bij de RSZ werd aangegeven als tegenprestatie voor de geleverde arbeid verricht in uitvoering van de arbeidsovereenkomst;
- de werkgever geeft voor eind 2023 het om te zetten bedrag bij de RSZ aan en legt op verzoek het bewijs van het omgezette bedrag voor;]24
[25 27° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024;]25
[29 28° de prijzen toegekend door de organisatoren van sportwedstrijden aan betaalde sportbeoefenaars wegens het behalen van een bepaald individueel resultaat, voor zover volgende voorwaarden vervuld zijn:
a) het recht op de prijzen wordt uitsluitend door de organisator van de sportwedstrijd toegekend;
b) de organisator draagt de volledige financiële last van de prijzen;
c) het bedrag en de verdeling van de prijzen in functie van het resultaat van een individuele prestatie van een sportbeoefenaar worden vóór de aanvang van de wedstrijd door de organisator vastgelegd;
d) de prijs wordt rechtstreeks aan de individuele sportbeoefenaar betaald door de organisator van de sportwedstrijd, hetzij door een vereniging zonder winstuitkeringsdoel die de organisatie, de promotie en/of de verspreiding van sport tot doel heeft en enkel als tussenpersoon optreedt tussen de organisator en de sporter voor het uitkeren van de prijs.
Het vorige lid is eveneens van toepassing indien de individuele sportbeoefenaar de prijzen nadien deelt met ploeggenoten of medewerkers van zijn ploeg.
De prijs wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien hij werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]29
[33 29° de netto-vergoedingen voor de 240 overuren die gepresteerd zijn in toepassing van artikel 25bis van de Arbeidswet van 16 maart 1971 en voor 360 overuren die gepresteerd zijn in toepassing van artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken.
Het aantal overuren bedoeld in artikel 31, eerste lid, van voornoemde wet van 16 november 2015 waarvoor een vrijstelling wordt verleend in toepassing van artikel 14, § 3bis, van voornoemde wet van 27 juni 1969, wordt in mindering gebracht van het aantal overuren waarvoor bij toepassing van het eerste lid een vrijstelling kan worden verleend.
In afwijking van het eerste lid moeten de overuren gepresteerd tussen 1 januari 2026 en 31 maart 2026 in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 in mindering worden gebracht van het aantal in 2026 vrijgestelde overuren bedoeld in het eerste lid.]33
----------
```

### rsz-royal-decree-1969 p-97ef76e6d7bee5e8980722f7 (context by lk-373f9a2c-9771-44ae-ae41-87b60fc6f60c)

```text
6° de tussenkomst van de werknemer bedraagt ten minste het bedrag van de raming van de tweede maaltijd, bedoeld in artikel 20, tweede lid.
Al de maaltijdcheques met een tussenkomst van de werknemer die minder bedraagt dan dit bedrag worden als loon beschouwd.
7° Het aantal elektronische maaltijdcheques en het brutobedrag ervan, verminderd met het persoonlijk aandeel van de werknemer, worden vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
8° Vóór het gebruik van de elektronische maaltijdcheques kan de werknemer het saldo en de geldigheidsduur nagaan van de maaltijdcheques die hem werden toegekend en die nog niet gebruikt werden.
9° De elektronische maaltijdcheques kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend door de Minister bevoegd voor Sociale zaken, de Minister bevoegd voor Werk, de Minister bevoegd voor Zelfstandigen en de Minister bevoegd voor Economische zaken, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010.
10° Het gebruik van de elektronische maaltijdcheques mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer de toekenning van de elektronische maaltijdcheques geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één elektronische maaltijdcheque niet overschrijden.
Elektronische maaltijdcheques, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]1
----------
(1)<KB 2014-06-29/17, art. 1, 178; Inwerkingtreding : 01-01-2016. Zie ook art. 2>
(2)<KB 2015-05-26/07, art. 1, 002; Inwerkingtreding : 01-01-2016>
(3)<KB 2020-05-20/10, art. 2, 211; Inwerkingtreding : 01-03-2020>
(4)<W 2020-12-20/09, art. 55, 215; Inwerkingtreding : 30-12-2020>
(5)<KB 2020-12-22/17, art. 2, 216; Inwerkingtreding : 01-11-2020>
(6)<W 2021-12-27/01, art. 151, 225; Inwerkingtreding : 31-12-2021>
(7)<KB 2022-11-22/01, art. 1, 235; Inwerkingtreding : 01-12-2022>
(8)<KB 2024-06-02/05, art. 1, 252; Inwerkingtreding : 01-07-2024>
(9)<KB 2025-11-10/01, art. 1, 256; Inwerkingtreding : 01-01-2026>
```

### rsz-royal-decree-1969 p-086894168c50d100063a6252 (cited by lk-373f9a2c-9771-44ae-ae41-87b60fc6f60c; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19ter.<Ingevoegd bij KB 2006-06-30/30, art. 1; Inwerkingtreding : 01-07-2006> § 1. Het voordeel toegekend onder de vorm van een sport/cultuurcheque wordt als loon beschouwd.
Indien een sport/cultuurcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing.
§ 2. Opdat zij niet als loon worden beschouwd, moeten sport/cultuurcheques [5 afgeleverd op papieren drager of in een elektronische vorm]5 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° de toekenning van de sport/cultuurcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak of [5 , wanneer het afsluiten van een collectieve overeenkomst niet mogelijk is,]5 in een geschreven individuele overeenkomst voorzover de werkgever de cheques aan het geheel van werknemers of aan een categorie van werknemers toekent. Indien de werkgever niet valt onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten, dan moet de toekenning geregeld worden door, naargelang het geval, een protocolakkoord afgesloten op het niveau van het bevoegde Onderhandelingscomité of door de regeling vastgesteld door het paritair comité bedoeld hetzij in artikel 30 hetzij in artikel 31 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven [1 door de Nationale Paritaire Commissie bedoeld in Art. 115 van de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen,]1 of door schriftelijke individuele overeenkomst.
[5 Alle sport/cultuurcheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform zijn met de voorwaarden vastgesteld bij dit punt, worden als loon beschouwd;]5
2° de sport/cultuurcheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal sport/cultuurcheques, bedrag van de sport/cultuurcheque) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
[5 Alle sport/cultuurcheques toegekend zonder dat deze voorwaarde vervuld is, worden als loon beschouwd;]5
3° [5 op de sport/cultuurcheque op papieren drager staat duidelijk vermeld dat zijn geldigheid tot 15 maanden beperkt is vanaf de datum van zijn terbeschikkingstelling aan de werknemer]5 en dat hij slechts aanvaard mag worden door de culturele operatoren die culturele activiteiten organiseren die behoren tot de in artikel 4 van de bijzondere wet van 8 augustus 1980 bedoelde aangelegenheden en die zijn erkend, goedgekeurd of gesubsidieerd door de bevoegde overheid, of door sportverenigingen voor wie een federatie, erkend of gesubsidieerd door de gemeenschappen, bestaat of behoren tot een van de [5 nationale sportfederaties]5. De bevoegde autoriteiten kunnen een lijst opstellen met de operatoren die onder het toepassingsgebied van dit artikel vallen. Deze lijst wordt overgemaakt aan de uitgevers van de cheque. [5 De terbeschikkingstelling wordt gedefinieerd als het ogenblik waarop de werknemer de cheques met een geldigheid van 15 maanden volgend op het einde van de maand waarin de cheques uitgegeven werden, ontvangt.]5
[5 Indien de sport/cultuurcheque een elektronische vorm heeft, is zijn geldigheid eveneens tot 15 maanden beperkt vanaf het ogenblik dat de elektronische sport/cultuurcheque op de sport/cultuurchequerekening wordt geplaatst en mag hij enkel worden aanvaard door de culturele operatoren en door sportverenigingen bedoeld in het eerste lid.]5
Alle sport/cultuurcheques waar deze informatie niet op voorkomt, worden als loon beschouwd;
[4 In afwijking van het eerste lid wordt de geldigheidsduur van sport- en cultuurcheques, waarvan de vervaldatum 30 september 2020 of 30 september 2021 is, verlengd tot en met 30 september 2022.]4
[5 Binnen de drie maanden na de vervaldatum van de sport/cultuurcheques kan de werknemer bij de uitgever van de sport/cultuurcheques een eenmalige aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis, ongeacht het aantal sport/cultuurcheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen, ongeacht het aantal sport/cultuurcheques waarop de aanvraag betrekking heeft, worden onderworpen aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde sport/cultuurcheques hebben een geldigheidsduur van drie maanden. De uitgevers van de sport/cultuurcheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van de reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010.
De mogelijkheid tot reactivering bedoeld in het voorgaande lid, geldt eveneens voor sport/cultuurcheques die vóór 1 juli 2024 zijn uitgegeven en op die datum nog geldig zijn;]5
4° het totale bedrag van de sport/cultuurcheques door de werkgever toegekend mag per werknemer niet groter zijn dan 100 euro per jaar;
5°de sport/cultuurcheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden.
[5 § 3. Onverminderd de in § 2 opgesomde voorwaarden, dienen de elektronische sport/culturecheques gelijktijdig aan de volgende voorwaarden te voldoen opdat zij niet als loon zouden worden beschouwd:
1° de elektronische sport/cultuurcheques worden geacht te zijn toegekend aan de werknemer op het moment waarop de sport/cultuurchequerekening van de werknemer wordt gecrediteerd. De sport/cultuurchequerekening is een databank waarop voor een werknemer een aantal elektronische sport/cultuurcheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in bovenvermeld koninklijk besluit van 12 oktober 2010;
2° het brutobedrag van de elektronische sport/cultuurcheques wordt vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
3° vóór het gebruik van de elektronische sport/cultuurcheques kan de werknemer het saldo en de geldigheidsduur nagaan van de sport/cultuurcheques die hem werden toegekend en die nog niet gebruikt werden;
4° de keuze voor sport/cultuurcheques in een elektronische vorm wordt geregeld via de collectieve of individuele arbeidsovereenkomst bedoeld in § 2, 1°. Indien de toekenning van de sport/cultuurcheque vervat is in een collectieve arbeidsovereenkomst op sectorieel vlak zonder keuze voor de elektronische vorm, dan kan deze keuze gemaakt worden in een collectieve arbeidsovereenkomst op ondernemingsvlak, eventueel binnen het kader van een sectorale collectieve arbeidsovereenkomst. Als een dergelijke overeenkomst niet kan worden gesloten door de afwezigheid van een vakbondsafvaardiging of als het gaat om een personeelsca
[... 181 characters after]
```

### rsz-royal-decree-1969 p-baae330effe622dcc1d59cd0 (cited by lk-373f9a2c-9771-44ae-ae41-87b60fc6f60c)

```text
5° de elektronische sport/cultuurcheques kunnen enkel ter beschikking gesteld worden door een erkende uitgever, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
6° het gebruik van de elektronische sport/cultuurcheques mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer de toekenning van elektronische sport/cultuurcheques geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische sport/cultuurcheques worden toegekend. Indien in de onderneming echter enkel elektronische sport/cultuurcheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.
Alle elektronische sport/cultuurcheques die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden, worden als loon beschouwd.
Elektronische sport/cultuurcheques, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]5
----------
(1)<KB 2013-12-11/02, art. 63, 164; Inwerkingtreding : 01-01-2014>
(2)<KB 2020-05-20/10, art. 3, 211; Inwerkingtreding : 01-03-2020>
(3)<KB 2020-12-22/17, art. 3, 216; Inwerkingtreding : 01-11-2020>
(4)<KB 2021-11-28/06, art. 1, 222; Inwerkingtreding : 30-09-2021>
(5)<KB 2024-06-02/05, art. 2, 252; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-2a2eaf8e54e41145fe7ae473 (context by lk-373f9a2c-9771-44ae-ae41-87b60fc6f60c)

```text
Art. 19quater.[1 § 1. Het voordeel toegekend onder de vorm van een ecocheque wordt als loon beschouwd.
Indien een ecocheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing. [2 § 2 is echter wel toepasselijk op ecocheques die worden verleend ter vervanging of ter omzetting van maaltijdcheques die niet bijdrageplichtig voor de sociale zekerheid zijn.]2
§ 2. Opdat zij niet als loon worden beschouwd, moeten [8 elektronische ecocheques]8 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de ecocheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de ecocheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming;
Alle ecocheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst bepaalt de hoogste nominale waarde van de echocheque, met een maximum van 10 euro per ecocheque, evenals de frequentie van toekenning ervan gedurende een kalenderjaar;
[3 [8 De elektronische ecocheques]8 worden geacht te zijn toegekend aan de werknemer op het moment waarop diens ecochequerekening wordt gecrediteerd. De ecochequerekening is een databank waarop voor een werknemer een aantal elektronische ecocheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10.]3
3° De ecocheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal ecocheques, bedrag van de ecocheque) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle ecocheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [8 ...]8
[8 ...]8
[3 [8 De elektronische ecocheque heeft een geldigheidsduur beperkt]8 tot 24 maanden te rekenen vanaf het ogenblik dat de elektronische ecocheque op de ecochequerekening wordt geplaatst en mag [8 ...]8 enkel worden gebruikt voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]3
[8 ...]8
[11 ...]11
[8 ...]8
[11 ...]11
[9 Binnen drie maanden na de vervaldatum van de ecocheques kan de werknemer de uitgever van de ecocheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal ecocheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal ecocheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde ecocheques hebben een geldigheidsduur van drie maanden. De uitgevers van de ecocheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van de reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010;]9
5° De ecocheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden;
6° [8 Het totale bedrag van de door de werkgever toegekende ecocheques mag niet meer bedragen dan 250 euro per jaar en per werknemer. De Koning kan het bedrag van 250 euro aanpassen op basis van een unaniem advies van de Nationale Arbeidsraad;]8]1
[8 7° Het brutobedrag van de ecocheques in een elektronische vorm wordt vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
```

### rsz-royal-decree-1969 p-b4052f233f16758b1d6c0ecc (context by lk-6700902e-a79d-45b2-b2df-d7b454b2a85b)

```text
Art. 23. § 1. De bij artikel 15 van de wet vastgestelde maandgrenzen zijn van toepassing wanneer het loon per maand of per periode van verschillende maanden aan de werknemer wordt uitbetaald.
Wanneer het loon aan de werknemer normaal per periode van minder dan één maand wordt uitbetaald, worden die grenzen door kwartaalgrenzen vervangen. De maandgrenzen blijven nochtans van toepassing wanneer de werknemer normaal, in de loop van de maand vooruitbetalingen overeenkomstig artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers ontvangt en dat zijn definitief loon eens per maand wordt vastgesteld.
§ 2. (...) <KB 2001-06-10/60, art. 5, 098; Inwerkingtreding : 01-01-2003>
```

### rsz-royal-decree-1969 p-89ccd63258b6fef933823e7d (cited by lk-6700902e-a79d-45b2-b2df-d7b454b2a85b)

```text
Art. 24. <KB 2001-06-10/60, art. 6, 098; Inwerkingtreding : 01-01-2003> 1° Voor de toepassing van dit besluit worden als arbeidsdagen in aanmerking genomen :
a) de dagen of uren normale werkelijke arbeid;
b) de dagen of uren waarop geen arbeid wordt verricht maar waarvoor de werknemer zijn recht op loon behoudt en waarop sociale zekerheidsbijdragen worden ingehouden;
c) de dagen inhaalrust, andere dan inhaalrust bouwbedrijf;
d) de dagen en uren wettelijke vakantie voor de handarbeiders; die dagen worden in aanmerking genomen ten belope van het aantal dagen van gewone activiteit.
Voor de voltijdse werknemers wordt het aantal in aanmerking te nemen dagen bekomen volgens de volgende formule :
A/B x C, waarbij
* A overeenstemt met het aantal dagen zoals bepaald in 1°;
* B overeenstemt met het aantal dagen van tewerkstelling voorzien in de vaste arbeidsregeling of, indien het geen vast aantal dagen per week betreft, met het maximaal aantal dagen tewerkstelling van de maatpersoon per kwartaal;
* C overeenstemt met het maximaal aantal in aanmerking te nemen dagen voor een tewerkstelling in een vijfdagenweek per kwartaal.
Indien het bekomen resultaat een breuk bevat, dan wordt het resultaat naar de hogere eenheid afgerond.
(Deze formule is niet van toepassing op artikel 17bis van dit besluit.) <KB 2005-11-10/48, art. 2, 126; Inwerkingtreding : 01-07-2005>
2° Voor de toepassing van dit besluit wordt verstaan onder " kwartaal " de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen. Wanneer de laatste dag van deze periode onmiddellijk wordt gevolgd door een of meer normale rustdagen, wordt de rustdag die geen zondag is, mede in aanmerking genomen.
(In afwijking van het voorgaande eindigt het vierde kwartaal van elk jaar op 31 december van dat jaar en begint het eerste kwartaal van elk jaar op 1 januari van dat jaar.) <KB 2001-06-10/61, art. 1, 099; Inwerkingtreding : 01-01-2003>
Afdeling 2. - Bijzondere regelingen voor bepaalde werknemerscategorieën.
```

### rsz-royal-decree-1969 p-34489f698b34797ddbda425a (context by lk-6700902e-a79d-45b2-b2df-d7b454b2a85b)

```text
Art. 25.<KB 2007-04-30/42, art. 1, 135; Inwerkingtreding : 01-04-2007> § 1. Wat de handarbeiders betreft die één van de functies bepaald door de Minister van Sociale Zaken uitoefenen en wier loon geheel of gedeeltelijk uit fooien of bedieningsgeld bestaat, worden de bijdragen, in de gevallen voorzien in lid 2 van deze paragraaf, berekend op grond van een bedrag dat verkregen wordt door de forfaitaire daglonen te vermenigvuldigen met het aantal arbeidsdagen van het kwartaal, opgesomd in artikel 24, 1°, a, b en c.
De Minister van Sociale Zaken bepaalt de paritaire comités en subcomités in welke de forfaitaire daglonen van toepassing zijn evenals de uitgeoefende functies waarop deze forfaitaire daglonen kunnen toegepast worden.
De forfaitaire daglonen worden per functie door de Minister van Sociale Zaken vastgesteld.
Deze forfaitaire daglonen zijn van toepassing wanneer de arbeidsregeling van de werknemer minder dan 6 dagen per week bedraagt in de loop van het kwartaal.
Wanneer de arbeidsregeling van de werknemer zes dagen per week bedraagt in de loop van het kwartaal, worden de forfaitaire daglonen verminderd met 16,7 %.
Wat de werknemers betreft wier loon geheel of gedeeltelijk uit fooien of bedieningsgeld bestaat en die één van de functies bepaald door de Minister van Sociale Zaken niet uitoefenen of die één van de functies bepaald door de Minister van Sociale Zaken uitoefenen bij een werkgever die niet onder een paritair comité of subcomité bepaald door de Minister van Sociale Zaken ressorteert, worden de bijdragen berekend op de werkelijke lonen, zonder dat deze lager mogen zijn dan het gewaarborgd gemiddeld minimum maandinkomen of dan het toepasselijke conventionele sectorloon.
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
§ 5. Wanneer de werknemer gedeeltelijk met fooien en bedieningsgeld wordt betaald en het loon van het kwartaal dat niet uit fooien en bedieningsgeld bestaat, met uitzondering van de eindejaarspremie, meer bedraagt dan het overeenkomstig de eerste paragraaf vastgestelde bedrag, worden de bijdragen uitsluitend berekend op het gedeelte dat niet uit fooien of bedieningsgeld bestaat overeenkomstig het bepaalde in afdeling 1.
De bijdragen worden steeds op de eindejaarspremie berekend, ongeacht of deze rechtstreeks door de werkgever of door een derdebetaler wordt betaald.
----------
(1)<KB 2016-07-15/03, art. 2, 184; Inwerkingtreding : 01-01-2017>
(2)<KB 2018-03-18/08, art. 1, 199; Inwerkingtreding : 01-01-2018>
```

### rsz-royal-decree-1969 p-0189465e4133c72be59aba2c (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 33.(§ 1. De Rijksdienst voor sociale zekerheid kent aan iedere bijdrageplichtige werkgever een inschrijvingsnummer toe dat hem wordt meegedeeld binnen acht dagen volgend op de verzending van de ter post aangetekende aanvraag.) <KB 1990-03-12/32, art. 2, 030; Inwerkingtreding : 01-04-1990>
(§ 2.) De werkgever bezorgt het in artikel 21 van de wet bedoelde aangifteformulier aan de Rijksdienst voor maatschappelijke zekerheid uiterlijk de laatste dag van de maand na elk kalenderkwartaal, waarop de aangifte betrekking heeft. <KB 1990-03-12/32, art. 2, 030; Inwerkingtreding : 01-04-1990>
De erkende sociale secretariaten van werkgevers beschikken over een termijn van [1 veertien]1 werkdagen te rekenen van het verstrijken van de in het eerste lid bepaalde termijn om de Rijksdienst voor maatschappelijke zekerheid de aangiften van hun aangeslotenen te doen geworden. ([2 De Federale Overheidsdienst Beleid en Ondersteuning]2 beschikt over eenzelfde termijn van [1 veertien]1 werkdagen om de Rijksdienst voor maatschappelijke zekerheid de aangifte betreffende het door zijn bemiddeling betaalde overheidspersoneel, te doen geworden.) <KB 5-02-1979, art. 1>
De werkgever moet (vijf jaar) lang een afschrift van zijn aangiften bewaren. <KB 1996-12-20/31, art. 2, 067; Inwerkingtreding : 01-07-1996>
(De werkgever moet de Rijksdienst voor sociale zekerheid inlichten overeenkomstig artikel 21bis van de wet uiterlijk de laatste dag van de maand volgend op het volledig kalenderkwartaal tijdens hetwelk hij geen onderworpen personeel heeft tewerkgesteld.) <KB 2000-07-20/47, art. 1, 093; Inwerkingtreding : 01-10-2000>
----------
(1)<KB 2012-07-02/01, art. 1, 156; Inwerkingtreding : 01-06-2012>
(2)<KB 2026-04-14/05, art. 4, 259; Inwerkingtreding : 02-05-2026>
```

### rsz-royal-decree-1969 p-b92b94c3677ea3007097cfe9 (cited by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 34.Het bedrag van de bijdragen is door de werkgever aan de Rijksdienst voor maatschappelijke zekerheid verschuldigd op de navolgende vier data van elk jaar: 31 maart, 30 juni, 30 september en 31 december.
[1 [4 De werkgever die voor een welbepaald kwartaal (K-2) bijdragen, gelijk aan of meer dan 4.000 euro, heeft aangegeven, moet voor het kwartaal (K) een voorschot storten, en dit uiterlijk de 5e van de maand volgend op elk van de maanden van dat laatste kwartaal.]4 Voor het eerste, tweede en derde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde verschuldigde voorschot gelijk aan respectievelijk, 30, 30 en 25 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. Voor het vierde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde te betalen voorschot gelijk aan respectievelijk, 30, 35 en 15 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. [3 [4 Als de bedoelde werkgever geen bijdragen verschuldigd was voor het kwartaal K-4 en de berekeningsbasis voor de procentuele bijdragen dus niet voorhanden is, of de werkgever geen enkele bijdrage verschuldigd was voor het kwartaal K-2, of de betrokken werkgever geen enkele bijdrage verschuldigd was voor de kwartalen K-2 en K-4,]4 is hij gehouden een voorschot te storten van 450 euro, ten laatste de 5e van elke maand, vanaf de derde werknemer die hij tewerkstelt op het einde van de voorlaatste maand. Deze som van 450 euro]3 is nochtans niet verschuldigd door de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf voor de werknemers voor wie de inlichtingen bedoeld in artikel 5 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels moeten worden meegedeeld. Wanneer het bedrag van de percentages berekend ten aanzien van de verschuldigde bijdrage van het overeenstemmende kwartaal van het vorige kalenderjaar, het bedrag van de percentages van de vermoedelijke bijdragen van het lopende kwartaal overschrijdt, kan de werkgever het voorschot tot laatstgenoemd bedrag verminderen, onverminderd de toepassing van de bij artikel 54bis bepaalde vaste vergoeding wanneer het aldus betaalde voorschot ontoereikend is.]1
(Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken de bedragen van [1 [5 4.000,00]5 euro]1 en [3 450 euro]3, bedoeld bij het vorige lid, aanpassen. De nieuwe, aldus vastgestelde bedragen, worden in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.) [5 Het bedrag van de voorschotten bedoeld in de voorgaande leden wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]5 <KB 1994-07-25/39, art. 1, 056; Inwerkingtreding : 01-10-1994>
(Vierde lid opgeheven) <KB 2005-10-14/39, art. 1, 125; Inwerkingtreding : 01-10-2005>
(lid opgeheven) <KB 1993-01-25/31, art. 1, 048; Inwerkingtreding : 01-01-1993>
De bijdragen die voor het verstreken kwartaal verschuldigd zijn, alsook het saldo van die bijdragen, wanneer het een bij het tweede lid beoogde werkgever betreft, dienen door de werkgever, uiterlijk de laatste dag van de maand na dit kwartaal, te worden betaald [7 , of, als de werkgever een provinciaal of plaatselijk bestuur is, voor wie de betaling van het saldo via automatische inning wordt geregeld, uiterlijk de laatste dag van de tweede maand na dit kwartaal]7.
De erkende sociale secretariaten van werkgevers beschikken over een termijn van zes werkdagen, te rekenen van het verstrijken van de bij het tweede lid beoogde termijnen, en van [2 veertien]2 werkdagen, te rekenen van het verstrijken van [1 de bij het vierde lid beoogde termijnen, om de Rijksdienst]1 voor maatschappelijke zekerheid de bijdragen te doen geworden die zij binnen die termijnen van hun aangeslotenen hebben bekomen.
[6 De erkende sociale secretariaten beschikken over een termijn tot 24 april 2020 om de bijdragen die zij van hun aangeslotenen hebben ontvangen voor het derde voorschot voor het eerste kwartaal 2020 van hun aangeslotenen hebben ontvangen, aan de Rijksdienst voor Sociale Zekerheid door te storten.]6
----------
(1)<KB 2010-01-22/02, art. 1, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2012-07-02/01, art. 2, 156; Inwerkingtreding : 01-06-2012>
(3)<KB 2013-03-20/06, art. 1, 158; Inwerkingtreding : 01-04-2013>
(4)<KB 2013-12-08/09, art. 1, 165; Inwerkingtreding : 01-01-2014>
(5)<KB 2016-02-22/08, art. 1, 182; Inwerkingtreding : 01-04-2016>
(6)<KB 2020-04-09/09, art. 1, 209; Inwerkingtreding : 20-03-2020>
(7)<KB 2022-01-26/02, art. 1, 226; Inwerkingtreding : 01-01-2022>
```

### rsz-royal-decree-1969 p-8f327d75a41e1d939a376f21 (context by lk-00bdb5bb-4c66-4473-995d-4ae635f6144b)

```text
Art. 34bis.[1 § 1. In afwijking van artikel 34, is de werkgever, die ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen bijdragen verschuldigd was voor het kwartaal (K - 4) en/of (K - 2), ertoe gehouden uiterlijk de 5e van iedere maand een voorschot van 700,00 euro te storten, vanaf de derde arbeider die hij tewerkstelt op het einde [2 van de voorlaatste maand en voor dewelke de som van 450 euro]2, bedoeld in artikel 34, tweede lid, niet verschuldigd is.
Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken, na advies van het beheerscomité van de Rijksdienst voor sociale zekerheid, het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan. Het nieuwe, aldus vastgestelde bedrag, wordt in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.
§ 2. De werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf, die procentuele voorschotten verschuldigd is in toepassing van artikel 34, is bovenop deze procentuele voorschotten gehouden een maandelijks forfaitair voorschot te betalen van 700,00 euro per bijkomende arbeider, vanaf de derde arbeider, indien de stijging van het arbeiderspersoneel tussen het kwartaal (K - 4) en het kwartaal K minstens drie arbeiders bedraagt.
Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken, na advies van het beheerscomité van de Rijksdienst voor sociale zekerheid, het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan. Het nieuwe, aldus vastgestelde bedrag, wordt in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.
[3 § 2/1. Het bedrag van de voorschotten bedoeld in de voorgaande paragrafen wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]3
§ 3. Indien betalingen worden ontvangen zowel in het kader van procentuele als van forfaitaire voorschotten, worden deze prioritair toegerekend op de procentuele voorschotten.]1
----------
(1)<KB 2010-01-22/02, art. 2, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2013-03-20/06, art. 2, 158; Inwerkingtreding : 01-04-2013>
(3)<KB 2016-02-22/08, art. 2, 182; Inwerkingtreding : 01-04-2016>
```

### rsz-royal-decree-1969 p-105cdcc27d1557d8fa0ea296 (context by lk-d6771400-87e6-4406-bcc4-d9912ae73007)

```text
Art. 35bis.<KB 15-06-1970, art. 6> § 1. Met afwijking van de [1 artikelen 33, § 2, eerste lid, en 34, eerste en vierde lid]1, moeten de bijdragen die op het bedrag van (de door artikel 19, § 2, 2°, als loon beschouwde vergoedingen) verschuldigd zijn, ten laatste aangegeven en betaald worden, de laatste dag van de maand volgend op het kwartaal gedurende welke deze vergoedingen verschuldigd zijn indien ze op een toekomstige periode betrekking hebben, of in de maand die volgt op deze gedurende welke het recht van de werknemer op deze vergoedingen werd erkend door de werkgever of door een in kracht van gewijsde gegane beslissing , indien ze een periode dekken die geheel of gedeeltelijk voorbij is. <KB 1984-01-20/31, art. 3, 002>
Met afwijking van de [1 artikelen 33, § 2, tweede lid en 34, vijfde lid, nemen de termijnen van veertien en van zes werkdagen]1 waarover de erkende sociale secretariaten van werkgevers beschikken om de [1 bijdragen]1 die op deze vergoedingen verschuldigd zijn, aan te geven en te betalen, een aanvang vanaf het verstrijken van de termijnen vastgesteld in het eerste lid.
De bijdragepercentages en loongrenzen welke op het bedrag van deze vergoedingen toepasselijk zijn, zijn deze in voege op het ogenblik dat de werkgever, een einde stelde aan de dienstbetrekking van de werknemer, schuldeiser van de vergoeding.
(§ 2. Met afwijking van de artikelen 33, § 2, eerste lid, [1 en 34, eerste en vierde lid]1, moeten de bijdragen die op loonachterstallen verschuldigd zijn, ten laatste aangegeven en betaald worden in de maand die volgt op deze gedurende welke het recht van de werknemer op deze achterstallen werd erkend door de werkgever of door een in kracht van gewijsde gegane rechterlijke beslissing.
Met afwijking van de artikelen 33, § 2, tweede lid, [1 en 34, vijfde lid, neemt de termijn van veertien werkdagen]1 waarover de erkende sociale secretariaten van werkgevers beschikken om de bijdragen die op deze achterstallen verschuldigd zijn, aan te geven en te betalen een aanvang vanaf het verstrijken van de termijn vastgesteld in het eerste lid.
Op die achterstallen worden de bijdragepercentages en, in voorkomend geval, de loongrenzen toegepast die golden voor de kwartalen waarop de achterstallen betrekking hebben.) <KB 1991-08-05/59, art. 1, 041; Inwerkingtreding : 05-10-1991>
----------
(1)<KB 2026-04-14/05, art. 5, 259; Inwerkingtreding : 02-05-2026>
Afdeling 2. _ Bijzondere regelingen.
```

### rsz-royal-decree-1969 p-a038692009c04d63cc8e40c1 (cited by lk-d6771400-87e6-4406-bcc4-d9912ae73007)

```text
Art. 36.[1 § 1.]1 Wanneer een gedeelte van het loon door tussenkomst van een derde aan een werknemer wordt uitbetaald, treedt deze derde in de plaats van de werkgever voor de vervulling van alle verplichtingen betreffende dit loon welke op die werkgever rusten in toepassing van dit besluit. Deze bepaling vindt geen toepassing op het gedeelte van het loon dat bestaat uit fooien en bedieningsgeld, en op het loon voor de wettelijke feestdagen dat de Rijksverlofkas voor de diamantnijverheid betaalt aan de werknemers van de ' diamantnijverheid.
Voor de berekening van de bijdragen, wordt dit loon beperkt overeenkomstig het bepaalde bij het tweede hoofdstuk zonder dat er met het rechtstreeks door de werkgever toegekende loon rekening wordt gehouden.
De derde wordt van zijn verplichtingen die uit de voorgaande bepalingen voortvloeien ontlast, op voorwaarde dat hij aan de werkgever alle inlichtingen verschaft, welke vereist zijn om hem deze loonaangifte mogelijk te maken binnen de reglementaire termijn, en dat hij het bedrag v n de op dat loon verrichte inhoudingen doorgeeft, van zodra zij gedaan zijn.
(Zo de derde geen gebruik maakt van deze mogelijkheid tot ontlasting deelt hij aan de werkgever, onmiddellijk na de uitbetaling, het brutobedrag mee van het gedeelte van de lonen die door zijn tussenkomst werden betaald.) <KB 1994-03-31/30, art. 5, 0053; Inwerkingtreding : 01-04-1994>
[1 § 2. § 1 is niet van toepassing op de personen bedoeld bij artikel 1bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]1
----------
(1)<KB 2014-03-26/14, art. 7, 170; Inwerkingtreding : 01-01-2014>
```

### rsz-royal-decree-1969 p-b82033424c8310bedcc9efd9 (context by lk-d6771400-87e6-4406-bcc4-d9912ae73007)

```text
Art. 37. (Opgeheven) <KB 2001-06-10/61, art. 2, 099; Inwerkingtreding : 01-01-2003>
```

### social-security-act-1969 p-feac0d03323e0caa0d8c9ae8 (context by lk-d6771400-87e6-4406-bcc4-d9912ae73007)

```text
(4)<W 2020-12-24/08, art. 45, 078; Inwerkingtreding : 01-01-2021>
(5)<W 2021-12-09/08, art. 1, 079; Inwerkingtreding : 27-12-2021>
```

### social-security-act-1969 p-46dd4b219708563ffe8f0b0e (cited by lk-d6771400-87e6-4406-bcc4-d9912ae73007)

```text
Art. 1bis.[1 § 1. Deze wet vindt eveneens toepassing op de personen die over een kunstwerkattest beschikken of reeds beschikt hebben, en die omdat ze niet door een arbeidsovereenkomst kunnen zijn verbonden omdat het element "gezag" ontbreekt voor het bestaan van de overeenkomst in de zin van de artikelen 2, 3 en 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, tegen betaling van een loon en in opdracht van een natuurlijke persoon of rechtspersoon activiteiten verrichten zoals bedoeld in artikel 7, § 4, van de wet van xxx tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers.
In dat geval wordt de opdrachtgever als de werkgever beschouwd en moet hij de verplichtingen bedoeld in de artikelen 21 en volgende naleven, alsook de verplichting om een vergoeding te voorzien die gelijk is of hoger dan het loon waarop een werknemer voor eenzelfde functie bij dezelfde opdrachtgever recht zou hebben gehad, en in elk geval minstens gelijk aan het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43.
§ 2. De kunstwerker maakt enkel gebruik van deze bepaling indien hij vrijwillig kiest voor de toepassing ervan in zijn professionele relaties met een opdrachtgever.
§ 3. Deze bepaling vindt geen toepassing wanneer de persoon de activiteit verricht ter gelegenheid van gebeurtenissen in zijn familiekring.
§ 4. De eerste paragraaf is niet van toepassing op de personen die de activiteiten verrichten in het kader van de rechtspersoon waarvan ze mandataris zijn, zoals bedoeld in artikel 3, § 1, vierde en vijfde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen.
§ 5. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies van de Nationale Arbeidsraad te hebben ingewonnen, de voorwaarden onder welke § 1 niet van toepassing is op personen die activiteiten verrichten, zoals bedoeld in artikel 7, § 4, van de wet van xxx tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers, met uitsluiting van artistiek-technische en artistiek-ondersteunende activiteiten, waarvoor zij enkel onkostenvergoedingen bepaald in hetzelfde besluit ontvangen.]1
----------
(1)<W 2022-12-16/09, art. 18, 091; Inwerkingtreding : 01-01-2024>
```

### social-security-act-1969 p-d6bd5e408c81ee62e8c45c35 (context by lk-d6771400-87e6-4406-bcc4-d9912ae73007)

```text
Art. 1ter.[1 Deze wet is eveneens van toepassing op de flexi-jobwerknemers en de werkgevers [3 bedoeld in artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken]3 die door een flexi-jobarbeidsovereenkomst verbonden zijn.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 13, 059; Inwerkingtreding : 01-12-2015>
(2)<W 2017-12-25/01, art. 40, 067; Inwerkingtreding : 01-01-2018>
(3)<W 2026-06-28/03, art. 2, 093; Inwerkingtreding : 01-07-2026>
```

### rsz-royal-decree-1969 p-a93b8289a9fdd8bd129daeba (context by lk-09cb3e22-78db-480e-9f33-f036186dc344)

```text
Art. 54bis.<Inséré par KB 2000-07-18/40, art. 2; Inwerkingtreding : 01-10-2000> [1 De werkgever die voor een kwartaal voorschotten in de zin van artikel 34, tweede lid, verschuldigd is en die zijn verplichtingen ter zake niet nakomt, is de Rijksdienst voor Sociale Zekerheid een vaste vergoeding verschuldigd naar verhouding van de "schijf" van aangegeven bijdragen voor het betrokken kwartaal.]1 Deze sanctie wordt als volgt toegepast :
[ Bedrag van de aangegeven bijdragen Sancties
0 tot 18 592,03 EUR 123,95 EUR
18 592,04 tot 24 789,37 EUR 185,92 EUR
24 789,38 tot 37 184,04 EUR 247,89 EUR
37 184,05 tot 49 578,72 EUR 371,84 EUR
49 578,73 tot 61 973,40 EUR 495,79 EUR
61 973,41 tot 74 368,07 EUR 619,73 EUR
74 368,08 ot 99 157,42 EUR 743,68 EUR
99 157,43 tot 123 946,78 EUR 991,57 EUR
123 946,79 tot 198 314,84 EUR 1 239,47 EUR
198 314,85 tot 247 893,54 EUR 1 983,15 EUR
247 893,55 tot 495 787,06 EUR 2 478,94 EUR
495 787,07 tot 743 680,59 EUR 4 957,87 EUR
743 680,60 tot 991 574,11 EUR 7 436,81
991 574,12 tot 1 239 467,62 EUR 9 915,74 EUR
+ de 1 239 467,62 EUR 12 394,68 EUR]
<KB 2001-12-11/44, art. 1, 100; Inwerkingtreding : 01-01-2002>
----------
(1)<KB 2010-01-22/02, art. 3, 145; Inwerkingtreding : 01-01-2010>
```

### rsz-royal-decree-1969 p-06b84144933b9151e3ec49ff (cited by lk-09cb3e22-78db-480e-9f33-f036186dc344)

```text
Art. 54ter.<Ingevoegd bij KB 2006-06-22/50, art. 1; Inwerkingtreding : 01-01-2006> § 1. Onverminderd de burgerlijke sancties bedoeld in de artikelen 54 en 54bis, is de werkgever [1 of de curator]1 bij gebrek aan aangifte of in geval van onvolledige of onjuiste aangifte een forfaitaire vergoeding van 50 euro verschuldigd voor de ambtshalve opmaak door de ambtenaren bedoeld in artikel 31 van de wet of de ambtshalve rechtzetting van de kwartaalaangifte door de ambtenaren bedoeld in artikel 31 van de wet of door de binnendiensten van de Rijksdienst. Deze forfaitaire vergoeding wordt vermeerderd met een vergoeding van 4 euro per ontbrekende tewerkstellingslijn of per tewerkstellingslijn waarvoor het in aanmerking te nemen loon is gewijzigd.
Voor de toepassing van dit artikel en van artikel 55 wordt verstaan onder :
1° onvolledige aangifte : een aangifte waarvoor, zes maanden na het einde van het betrokken kwartaal, één of meerdere tewerkstellingslijnen ontbreken en waarvoor het aantal natuurlijke personen waarvoor deze tewerkstellingslijnen ontbreken ten minste 5 % vertegenwoordigt van het totaal aantal natuurlijke personen vermeld in de aangifte;
2° onjuiste aangifte : een aangifte waarvoor zes maanden na het einde van het betrokken kwartaal elementen ontbreken van het loon dat in aanmerking dient te worden genomen voor de berekening van de socialezekerheidsbijdragen, waarbij deze ontbrekende elementen van het in aanmerking te nemen loon minstens 5 % vertegenwoordigen van de totale loonmassa vermeld in de aangifte;
3° " ambtshalve " : elke opmaak of rechtzetting die niet worden uitgevoerd door, op het initiatief van of op vraag van de werkgever of zijn lasthebber [1 , of, in geval van faillissement, op het initiatief van of op vraag van de curator.]1.
§ 2. Wanneer de kwartaalaangifte en de vereiste bijlagen niet binnen de termijn bedoeld in het artikel 33 of in artikel 35bis worden ingediend bij de Rijksdienst voor sociale zekerheid, is de werkgever [1 of de curator]1 een forfaitaire vergoeding van 495,79 euro verschuldigd, vermeerderd met 247,89 euro per schijf van 24.789,35 euro aan bijdragen boven 49.578,70 euro.
[2 ...]2
Dezelfde bedragen zijn van toepassing als de Rijksdienst voor sociale zekerheid vaststelt dat de werkgever of zijn mandataris [1 of de curator die in de hoedanigheid van werkgever de activiteiten voortzet]1 gewoonlijk een onvolledige of onjuiste aangifte overmaakt. Hij zal de werkgever of zijn mandataris [1 of de curator die in de hoedanigheid van werkgever de activiteiten voortzet]1 per aangetekende brief verwittigen en zal vervolgens de forfaitaire vergoeding toepassen voor het of de volgende kwartalen als de werkgever of zijn mandataris [1 of de curator die in de hoedanigheid van werkgever de activiteiten voortzet]1 in dezelfde fout vervalt.
----------
(1)<KB 2010-02-21/19, art. 1, 147; Inwerkingtreding : 01-04-2010>
(2)<KB 2018-03-18/08, art. 7, 199; Inwerkingtreding : 01-01-2016>
```

### rsz-royal-decree-1969 p-f18c1c947fd3f764a3caf647 (context by lk-09cb3e22-78db-480e-9f33-f036186dc344; excerpt; retrieve the complete passage with source.passages)

```text
Art. 55.§ 1. (De Rijksdienst voor maatschappelijke zekerheid mag, onder de voorwaarden bepaald door zijn beheerscomité, en goedgekeurd door de Minister van Sociale Voorzorg, afzien van de toepassing van de bijdrageopslagen en de verwijlintresten, bedoeld bij artikel 54, eerste lid, wanneer de bijdragen betaald werden vóór het einde van [5 de tweede maand die volgt op het kwartaal waarop ze betrekking hebben]5.
Onder dezelfde voorwaarden kan hij afzien van de toepassing van de vergoeding, bedoeld (bij artikel 54ter, § 2), wanneer de kwartaalaangifte en haar bijlagen ingediend werden vóór het einde van [5 de tweede maand die volgt op het kwartaal waarop ze betrekking hebben]5. (Onder dezelfde voorwaarden kan hij afzien van de vaste vergoeding, bedoeld in artikel 54bis.) <KB 2000-07-18/40, art. 3, 1°, 092; Inwerkingtreding : 01-10-2000> <KB 2006-06-22/50, art. 2, 1°, 129; Inwerkingtreding : 01-01-2006>
(Hij mag afzien van de betaling van de burgerlijke sancties bedoeld bij de voorgaande leden en bij artikel 54, vijfde lid, wanneer de werkgever [2 of de curator]2 aantoont dat hij wegens behoorlijk bewezen overmacht, onmogelijk zijn verplichtingen heeft kunnen nakomen binnen de vastgestelde termijn.)) <KB 23-01-1974, art. 1> <KB 1999-07-01/47, art. 3, 086; Inwerkingtreding : 01-01-2000>
§ 2. Wanneer de werkgever [2 of de curator]2 het bewijs levert dat de niet-betaling van de bijdragen binnen de reglementaire termijnen aan uitzonderlijke omstandigheden is toe te schrijven, kan de Rijksdienst voor maatschappelijke zekerheid het bedrag van de bijdrageopslagen (en/of de vaste vergoeding bedoeld in artikel 54bis) met ten hoogste 50 pct. en het bedrag van de nog verschuldigde verwijlintresten met ten hoogste 25 pct. verminderen. Dit kan hij nochtans enkel nadat de werkgever [2 of de curator]21 alle vervallen sociale zekerheidsbijdragen heeft betaald [1 behalve wanneer de vrij te stellen periode bijdragen betreft die vervallen in de drie eerste kwartalen 2009 en die het voorwerp uitmaken van betalingstermijnen toegestaan bij toepassing van artikel 43octies en volgende van dit besluit.]1 <KB 2000-07-18/40, art. 3, 2°, 092; Inwerkingtreding : 01-10-2000>
(Insgelijks, indien de werkgever [2 of de curator]2 het bewijs levert van uitzonderlijke omstandigheden, dat het laattijdig indienen van de aangifte of het indienen van een onvolledige of onjuiste aangifte rechtvaardigt, kan de Rijksdienst voor sociale zekerheid het bedrag van de forfaitaire vergoedingen bedoeld in artikel 54ter met ten hoogste 50 p.c. verminderen. De uitoefening van deze mogelijkheid is weliswaar onderworpen aan het indienen en voorafgaande betaling door de werkgever [2 of de curator]2 van alle vervallen sociale zekerheidsbijdragen.) <KB 2006-06-22/50, art. 2, 2°, 129; Inwerkingtreding : 01-01-2006>
[3 Insgelijks, indien de werkgever of de curator het bewijs levert van uitzonderlijke omstandigheden die het niet indienen van de aangifte of het indienen van een onvolledige of onjuiste aangifte voor één of meerdere voertuigen onderworpen aan de solidariteitsbijdrage rechtvaardigen, kan de Rijksdienst voor Sociale Zekerheid het bedrag van de forfaitaire vergoeding bedoeld in artikel 38, § 3quater, 10°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers met ten hoogste 50 p.c. verminderen. De Rijksdienst voor Sociale Zekerheid kan van deze mogelijkheid slechts gebruik maken indien de werkgever of de curator vooraf alle vervallen socialezekerheidsbijdragen heeft betaald en een aangifte daartoe heeft ingediend.]3
§ 3. [1 De vermindering met 50 pct. van het bedrag van de bijdrageopslagen en/of de vaste vergoeding bedoeld in artikel 54bis en van het bedrag van de nog verschuldigde verwijlinteresten met 25 pct., voor zover deze betrekking hebben op de bijdragen vervallen tijdens de drie eerste kwartalen 2009, kunnen door de Rijksdienst voor Sociale Zekerheid op respectievelijk 100 pct. en 50 pct. worden gebracht:]1
1° wanneer de werkgever [2 of de curator]2, ter verantwoording, het bewijs levert dat op het ogenblik dat de schuld eisbaar werd, hij een vaste en eisbare schuldvordering bezat ten opzichte van het Rijk, een provincie of provinciale openbare instelling, een gemeente, een vereniging van gemeenten, een gemeentelijke of intercommunale openbare instelling of een instelling van openbaar nut beoogd bij artikel 1 van de wet van 16 maart 1954 betreffende de controle op sommige instellingen van openbaar nut of een maatschappij beoogd bij artikel 24 van dezelfde wet, ingevoegd bij het koninklijk besluit nr. 88 van 11 november 1967;
2° wanneer zijn beheerscomité bij een met eenparigheid van stemmen getroffen gemotiveerde beslissing, aanvaardt dat zulke vermindering, wegens dwingende billijkheidsredenen (of wegens dringende redenen van nationaal of gewestelijk economisch belang) bij wijze van uitzondering, verantwoord is. <KB 5-11-1971, art. 1>
[1 Wanneer de Rijksdienst het bedrag van de verschuldigde verwijlintresten vermindert, wordt rekening gehouden met de Euribor-rentevoet 1 jaar opdat, na toepassing van de vrijstelling, de nog verschuldigde verwijlintresten altijd hoger zouden liggen dan de rentevoet.]1
[5 § 3/1. De vermindering met 50 pct. van het bedrag van de bijdrageopslagen en van de vaste vergoeding bedoeld in artikel 54bis kan door de Rijksdienst voor Sociale Zekerheid op 100 pct. worden gebracht wanneer de werkgever, die zijn bijdragen niet gewoonlijk buiten de termijnen vastgesteld bij de artikelen 34, 35bis, § 1, eerste lid, en 41, § 1, lid 3 van genoemd koninklijk besluit van 28 november 1969 betaald heeft en die door het niet-betalen binnen de vastgestelde termijn van de voor bedoeld kwartaal aangegeven bijdragen de regelmatige financiering van de sociale zekerheidsregeling niet schaadt, voor een gegeven kwartaal (K), de bijdragen die betrekking hebben op dit kwartaal (K) heeft betaald voor het einde van de derde maand die volgt op het kwartaal en die de bijdragen voor het vol
[... 1481 more characters]
```

### social-documents-royal-decree-1980 p-c9d26a45a0105674989d6ad4 (context by lk-8171a223-c06c-4192-8cf7-34dbbc6b11ef)

```text
3° het bedrag van de werknemersbijdragen voor sociale zekerheid;
4° het belastbaar bedrag van het loon en van de andere sommen;
5° het bedrag van de bedrijfsvoorheffing.
```

### social-documents-royal-decree-1980 p-89022550d7d80deb978cb892 (cited by lk-8171a223-c06c-4192-8cf7-34dbbc6b11ef, lk-b4552a84-842f-4813-997f-747275b481c4)

```text
Art. 17. De werkgever vermeldt op de individuele rekening de gegevens opgesomd in:
1° de artikelen 14 en 15, 1° tot 13°: vooraleer de individuele rekening in gebruik te nemen;
2° artikel 15, 14°: binnen zeven kalenderdagen na de dag van de beëindiging van de overeenkomst;
3° artikel 16, § 1, 1° tot 7°:
a. ofwel uiterlijk op het ogenblik waarop het loon eisbaar is;
b. ofwel op de gewone betaaldag, indien de werknemer voor de afgelopen betaalperiode geen recht heeft op loon;
4° artikel 16, § 1, 8°: uiterlijk de tiende dag van de kalendermaand die volgt op de maand waarin die sommen betaald werden;
5° artikel 16, § 2: uiterlijk op de laatste dag waarop hij de aangifte moet bezorgen aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, behalve indien hij deze gegevens niet in schriftelijke vorm bewaart; in dit geval moet hij deze gegevens uiterlijk vermelden op de dag bepaald in 6°;
6° artikel 16, § 3: uiterlijk op de laatste dag waarop hij de aangifte voor het vierde kwartaal moet bezorgen aan een instelling bedoeld in 5°.
```

### social-documents-royal-decree-1980 p-7df673acc769cc725fb83bae (cited by lk-8171a223-c06c-4192-8cf7-34dbbc6b11ef, lk-b4552a84-842f-4813-997f-747275b481c4, lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3)

```text
Art. 18. De werkgever moet de individuele rekeningen bijhouden ofwel:
1° op het adres waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
2° op één van de plaatsen van het werk;
3° in zijn woonplaats of op de maatschappelijke zetel indien deze in België gevestigd zijn; bij gebreke hiervan, in de in België gelegen woonplaats van een natuurlijk persoon die, als lasthebber of aangestelde van de werkgever, de individuele rekeningen bijhoudt;
4° op de zetel van het erkend sociaal secretariaat van werkgevers waarbij hij aangesloten is.
De werkgever die de individuele rekeningen op één van de in het eerste lid, 2°, 3° of 4° bedoelde plaatsen zal bijhouden of zal doen bijhouden, brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de inspectie van de sociale wetten van het Ministerie van Tewerkstelling en Arbeid in wiens district de individuele rekeningen zullen bijgehouden worden.
```

### social-documents-royal-decree-1980 p-c6bd5646771da688815732d0 (context by lk-8171a223-c06c-4192-8cf7-34dbbc6b11ef, lk-b4552a84-842f-4813-997f-747275b481c4, lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3)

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
Dossiernummer : 1980080803
Naar boven
Naar boven
```

### social-documents-royal-decree-1980 p-8bd00c99e7c3224928aa26aa (cited by lk-8171a223-c06c-4192-8cf7-34dbbc6b11ef, lk-b4552a84-842f-4813-997f-747275b481c4, lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3)

```text
Titel
1980080803
8 AUGUSTUS 1980. - Koninklijk besluit betreffende het bijhouden van sociale documenten. (NOTA : Raadpleging van vroegere versies vanaf 11-02-1984 en tekstbijwerking tot 29-07-2019)
Publicatie: 27 augustus 1980
Nummer: 1980080803
bladzijde: 9863
Dossiernummer: 1980-08-08/03
Inwerkingtreding : 1 januari 1981
Erratum :Publicatie van 10 juni 1981, nummer 1981000890, bladzijde 7447
Erratum: Publicatie van 10 juni 1981, nummer 1981000922, bladzijde 7698, ERRATA
10 gearchiveerde versies
7 uitvoeringbesluiten
```

### social-documents-royal-decree-1980 p-c0bdcd2d89b2875967968ffe (context by lk-8171a223-c06c-4192-8cf7-34dbbc6b11ef, lk-b4552a84-842f-4813-997f-747275b481c4, lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3)

```text
Inhoudstafel
HOOFDSTUK I. - INLEIDENDE BEPALINGEN.
```

### social-documents-royal-decree-1980 p-2ec3415978652db79d9a1eee (cited by lk-b4552a84-842f-4813-997f-747275b481c4, lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3)

```text
Art. 19. § 1. De werkgever moet op de individuele rekening de gegevens niet vermelden bedoeld in:
1° artikel 16, § 1, indien zij vermeld zijn in de afrekening bedoeld in artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
2° artikel 16, § 1, 5°, d, op voorwaarde dat hij andere, per uitbetalingsperiode samengevoegde documenten bijhoudt waarin alle gegevens vermeld zijn die voor de berekening van de verhoging van het loon nodig zijn;
3° artikel 16, § 1, 2°, 3°, 4° en 5°, d, op voorwaarde dat hij, per werknemer, een tabel bijhoudt waarin hij elke dag het aantal arbeidsuren vermeldt of de reden van afwezigheid van de werknemer;
4° artikel 16, § 1, 5°, wat de werknemers betreft die worden betaald met commissielonen, aandelen in de winst, per stuk of per prestatie, op voorwaarde dat hij een document bijhoudt waarin alle gegevens voorkomen die voor de berekening van die prestaties nodig zijn, en op voorwaarde dat voor een handelsvertegenwoordiger bedoeld in artikel 4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, deze gegevens overeenstemmen met de vermeldingen die voorkomen op de staten en documenten bedoeld in artikel 97 van voormelde wet van 3 juli 1978.
§ 2. De werkgever kan de bepalingen van § 1 slechts inroepen indien hij een afschrift van het document bedoeld in § 1, 1° of het document bedoeld in § 1, 2°, 3° of 4° bijhoudt en bewaart samen met de individuele rekeningen, overeenkomstig de bepalingen van toepassing op het bijhouden en bewaren van de individuele rekeningen en dat afschrift of dat document ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit.
```

### social-documents-royal-decree-1980 p-92b5dde5909ff784005bffa3 (context by lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3)

```text
Art. 20. § 1. Voor de werknemers die op een door hen gekozen plaats grondstoffen of gedeeltelijk afgewerkte produkten bewerken die één of meerdere handelaars hun hebben toevertrouwd en die alleen werken of gewoonlijk ten hoogste vier werknemers tewerkstellen moet de werkgever de gegevens opgesomd in artikel 16, § 1, 5, a tot e en 6° op de individuele rekening niet inschrijven.
Op het ogenblik dat hij een werkbestelling bij de werknemer doet, moet hij evenwel op de individuele rekening de volgende vermeldingen inschrijven:
1° de datum waarop de grondstoffen of produkten aan de werknemer bezorgd zijn;
2° de hoeveelheid en de aard van de stukken;
3° de prijs overeengekomen per eenheid;
4° de vergoeding overeengekomen voor de goederen die de werknemer moet leveren;
5° de vergoeding overeengekomen voor het gebruik van de werkplaats, van het materieel, of om gelijk welke andere reden.
De werkgever overhandigt bij elke werkbestelling aan de werknemer een afschrift van de in het tweede lid opgesomde vermeldingen.
Op het ogenblik dat hem de afgewerkte stukken bezorgd worden vermeldt de werkgever de datum ervan in de individuele rekening.
§ 2. De werkgever die werknemers tewerkstelt bedoeld in § 1, moet de vermeldingen van het tweede en vierde lid van dezelfde paragraaf niet in de individuele rekening inschrijven, indien hij ze op een afzonderlijke document inschrijft en op voorwaarde dat hij:
1° in het document inschrijft, benevens de vermeldingen opgesomd in § 1, tweede lid en vierde lid:
a. zijn naam, voornaam en woonplaats of de maatschappelijke naam en zetel en, in voorkomend geval, de benaming waaronder hij zich tot het publiek richt;
b. de naam, voornaam en woonplaats van de werknemer;
2° een afschrift van dit document aan de werknemer overhandigt op het ogenblik van elke werkbestelling;
3° het document samen met de individuele rekening bewaart;
4° het document ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit.
```

### social-documents-royal-decree-1980 p-0a08747f84ee8789f06bf1d8 (context by lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3)

```text
Art. 15. (§ 1.) De individuele rekening vermeldt voor de werknemer: <KB 2003-06-26/43, art. 1, 010 ; Inwerkingtreding : 25-10-2002>
1° de naam en voornaam;
2° de geboortedatum;
3° het geslacht;
4° de woonplaats;
5° de burgerlijke staat;
6° het aantal personen die fiscaal ten laste zijn;
7° het nummer van de individuele pensioenrekening bij de Algemene Spaar- en Lijfrentekas (voor de individuele rekeningen die worden opgesteld voor de prestaties van het jaar 2003 en van de daaropvolgende jaren, wordt dit nummer vervangen door het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van het voormeld koninklijk besluit van 18 december 1996;) <KB 2003-02-25/31, art. 7, 009; Inwerkingtreding : 01-01-2003>
8° het nummer van inschrijving in het personeelsregister;
9° de juridische aard van de overeenkomst;
10° het nummer van de leerovereenkomst erkend door de Minister bevoegd voor de voortdurende vorming van de middenstand, of van de leerovereenkomst gesloten onder toezicht van het Paritair Comité voor de diamantnijverheid en -handel;
11° (de functie die hij hoofdzakelijk uitoefent bij de werkgever, evenals de titel, rang, hoedanigheid of categorie van de arbeid van de werknemer, of de beknopte kenmerken of omschrijving van de arbeid;) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
12° de beroepskwalificatie die hem door de werkgever wordt toegekend, overeenkomstig de beschikkingen van de collectieve arbeidsovereenkomsten tot vaststelling van de arbeids- en loonsvoorwaarden, of overeenkomstig de bepalingen van de besluiten waarbij forfaitaire lonen worden bepaald voor de toepassing van de wetgeving op de sociale zekerheid;
13° de aanvangsdatum van de tewerkstelling;
14° de datum van de beëindiging van de overeenkomst.
(15° de plaats van het werk; indien het werk niet op een vaste plaats of hoofdzakelijk op een vaste plaats verricht wordt, de vermelding dat de werknemer zijn arbeid op verschillende plaatsen verricht;) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
(16° het aanvangsbedrag, de overige bestanddelen en de periodiciteit van de betalingen van het loon waarop de werknemer recht heeft.) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
(§ 2. In de uitzendbureaus zijn de werkgevers vrijgesteld, voor het personeel dat ze tewerkstellen in de hoedanigheid van uitzendkracht, van de verplichting tot het vermelden van de gegevens opgesomd in § 1, 11° en 15°.) <KB 2003-06-26/43, art. 1, 010 ; Inwerkingtreding : 25-10-2002>
```

### social-documents-royal-decree-1980 p-763ba46b02f559ebb9566c2c (cited by lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3)

```text
Art. 16. De individuele rekening vermeldt betreffende de sommen betaald of verschuldigd aan de werknemer:
§ 1. per uitbetalingsperiode:
1° de uitbetalingsperiode;
2° het aantal dagen waarop werkelijk arbeid verricht werd;
3° het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die als arbeidsdagen beschouwd of met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;
4° het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die niet als arbeidsdagen beschouwd noch met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;
5° de loonbestanddelen:
a. het bedrag van het basisloon, ongeacht de toegepaste meeteenheid, zoals: uur, dag, week, maand, stuk, prestatie;
b. de toegepaste meeteenheid van het loon en het aantal eenheden;
c. het aantal normale arbeidsuren, namelijk deze waarvoor geen verhoging van het loon verschuldigd is krachtens artikel 29 van de arbeidswet van 16 maart 1971;
d. het aantal arbeidsuren per dag, indien dit aantal nodig is om de verhoging van het loon te berekenen verschuldigd krachtens artikel 29 van de arbeidswet van 16 maart 1971;
e. het aantal uren waarvoor een verhoging van het loon wordt betaald, ingedeeld volgens de toegepaste verhogingspercentages;
(ebis. het aantal uren waarvoor de betaling van het gewone loon uitgesteld wordt krachtens artikel 9bis,§1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.) <KB 1984-01-20/35,art. 1,1°, 002>
f. voor de andere loonbestanddelen, met inbegrip van onder meer voordelen, vergoedingen en premies die als tegenprestaties voor verrichte arbeid verschuldigd zijn: alle elementen die nodig zijn om elk van deze loonbestanddelen te berekenen. Deze bestanddelen moeten vermeld worden ongeacht de reden waarom ze verschuldigd zijn, zoals kort verzuim, feestdagen, gewaarborgd week- en maandloon, jaarlijkse vakantie, of als vergoeding wegens beëindiging van de overeenkomst, dertiende maand, eindejaarspremie, voordelen ter aanvulling van de uitkeringen voor sociale zekerheid en van de vergoedingen inzake arbeidsongevallen en beroepsziekten ,(de sommen betaald op basis van artikel 9bis,§1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers) <KB 1984-01-20/35, art. 1, 2°, 002>;
g. de opsomming van de voordelen in natura die als loon verstrekt worden, alsmede het bedrag waarop ze geraamd worden;
h. de forfaitaire lonen of de dagelijkse minimumlonen die voor de berekening van de bijdragen voor sociale zekerheid in aanmerking genomen zijn;
6° de verschillende sommen die worden verkregen uit elk van de loonbestanddelen of bedragen bedoeld in 5°, met vermelding van de aard ervan;
7° de volgende gegevens voor de berekening van het bedrag van het loon en van elk ander bedrag dat aan de werknemer verschuldigd is:
a. het totaal van de bedragen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
b. het totaal van de forfaitaire lonen of van de minimumlonen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
```

### social-documents-royal-decree-1980 p-8180cfd4cdae47961609e242 (context by lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3)

```text
c. de begrensde bedragen voor de berekening van de bijdragen voor sociale zekerheid;
d. het bedrag van de werknemersbijdrage voor sociale zekerheid;
e. de belastbare bedragen waarop geen bijdragen voor sociale zekerheid moeten berekend worden;
f. het belastbaar bedrag;
g. het bedrag van de bedrijfsvoorheffing;
h. het bedrag van het loon en van elke andere som, na aftrek van de bijdrage voor sociale zekerheid en van de bedrijfsvoorheffing;
i. het bedrag van de raming van de voordelen in natura;
j. de afzonderlijke bedragen van de beslagleggingen, overdrachten en van de andere in mindering gebrachte sommen, alsmede de reden ervan;
k. het bedrag in geld dat aan de werknemer moet betaald worden;
8° de reden en het bedrag van elke betaling die de werkgever aan de werknemer heeft gedaan, hetzij ingevolge zijn dienstbetrekking, zoals de vergoeding voor reis- of verblijfskosten of het sociaal abonnement, hetzij buiten elke wettelijke of contractuele verplichting om, zoals de gratificaties, zelfs indien deze ter gelegenheid van zekere gebeurtenissen verleend werden.
§ 2. per kwartaal:
1° het aantal dagen waarop werkelijk arbeid verricht werd;
2° het aantal dagen van inactiviteit bedoeld in § 1, 3° en 4°, ingedeeld volgens de redenen van de inactiviteit;
3° het totaal van de bedragen en eventueel van de forfaitaire lonen of van de minimumlonen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
4° de begrensde bedragen voor de berekening van de bijdragen voor sociale zekerheid;
5° het bedrag van de werknemersbijdrage voor sociale zekerheid.
Onder kwartaal, wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in éénzelfde kalenderkwartaal is gelegen. Wanneer de laatste dag van deze periode onmiddellijk wordt gevolgd door één of meer normale rustdagen wordt de rustdag die geen zondag is, mede in aanmerking genomen.
§ 3. jaarlijks:
1° het totaal van de bedragen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
2° de begrensde bedragen voor de berekening van de bijdragen van sociale zekerheid;
```


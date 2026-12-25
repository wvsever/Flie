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
  "detail": "run by the remote factory executor at 010a59240a907d50a7af7e4a66282d3980285f7d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.0,
  "detail": "run by the remote factory executor at 010a59240a907d50a7af7e4a66282d3980285f7d"
 }
]
```

## lk-03602093-9e55-432b-bfdd-4915c72ddc66

- inputSha256: `3384b0a8b102976c0137306e1d7b941f906c453972631aed986e8a08942d1c19`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-96a3e864a565cd357fe57997 (context), flemish-accessibility-decree-2009/p-cd89831c7a5d3ec638ce1d2c (cited), flemish-accessibility-decree-2009/p-bec8aba7c02d88314b89a6c2 (context), flemish-accessibility-amendment-decree-2011-02-18/p-45938b6880e000dde2527907 (context), flemish-accessibility-amendment-decree-2011-02-18/p-d67f15a0aea1c61bae839947 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-b3e457850a6ec730829ca7a9 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-d3addee55da6604a26ccab62 (context), flemish-accessibility-decree-2009/p-b702147b31d2a3dcc9d95d9f (cited), flemish-accessibility-decree-2009/p-aefc788aa1169633469b1af4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03602093-9e55-432b-bfdd-4915c72ddc66","kind":"threshold","title":"Flemish accessibility regulation, art. 27 (version from 31 March 2011): a construction with 1 to 100 own parking spaces must have at least 6% and at least one adapted space, which from 5 to 100 spaces must also be reserved; above 100 spaces one more adapted and reserved space per extra band of 50; if fewer than 6% of the spaces are new, the duty is limited to the new spaces; an adapted space lies as close as possible to the accessible entrance or the pedestrian exit, is at least 350 cm wide (perpendicular or angled parking) or 600 cm long (parallel parking) and slopes at most 2%; a reserved space is reserved and signed for persons with a disability under the road traffic code and the 1976 ministerial decree on traffic signs","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cd89831c7a5d3ec638ce1d2c","quote":"Artikel 27. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cd89831c7a5d3ec638ce1d2c","quote":"Als een constructie beschikt over één tot en met honderd eigen parkeerplaatsen, moet minstens zes procent van het totale aantal parkeerplaatsen, en minstens één parkeerplaats, een aangepaste parkeerplaats zijn. Vanaf vijf tot en met honderd eigen parkeerplaatsen, moeten de aangepaste parkeerplaatsen ook voorbehouden parkeerplaatsen zijn.\nAls een constructie beschikt over meer dan honderd eigen parkeerplaatsen, moet bovendien per extra schijf van vijftig parkeerplaatsen, telkens één parkeerplaats een aangepaste en voorbehouden parkeerplaats zijn.\nAls het totale aantal nieuw aan te leggen parkeerplaatsen minder bedraagt dan zes procent van het totale aantal parkeerplaatsen, beperkt de verplichting van het eerste en het tweede lid zich tot de nieuw aan te leggen parkeerplaatsen."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cd89831c7a5d3ec638ce1d2c","quote":"1° ze bevindt zich zo dicht mogelijk bij de toegankelijke ingang van de constructie of bij de voetgangersuitgang van de parkeervoorziening;\n2° bij dwarsparkeren en schuinparkeren bedraagt de breedte van de aangepaste parkeerplaats minstens 350 cm en bij langsparkeren bedraagt de lengte van de aangepaste parkeerplaats minstens 600 cm;\n3° het oppervlak van de aangepaste parkeerplaats helt niet meer dan twee procent."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cd89831c7a5d3ec638ce1d2c","quote":"Om als voorbehouden parkeerplaats in aanmerking te komen, moet een parkeerplaats aan de bepalingen van de derde alinea voldoen en voorbehouden worden voor personen met een handicap, conform het koninklijk besluit houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg van 1 december 1975, en aangegeven volgens de bepalingen van het voormelde koninklijk besluit en het ministerieel besluit van 11 oktober 1976 waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald."},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-d67f15a0aea1c61bae839947","versionId":"1168337","versionStart":"2011-03-31","quote":"In artikel 27 van hetzelfde besluit worden de volgende wijzigingen aangebracht :"},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-b702147b31d2a3dcc9d95d9f","quote":"betreffende toegankelijkheid 21/03/2011 17744"}],"actor":{"text":"Builders of parking facilities of constructions within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Provide the required number of adapted (and, from five spaces, reserved) parking spaces with the minimum dimensions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Reserved space: meets the adapted-space norms and is reserved and signed for persons with a disability under the royal decree of 1 December 1975 and the ministerial decree of 11 October 1976.","evidenceIds":["e4"]}],"exceptions":[{"text":"If fewer than 6% of all spaces are newly laid out, the duty is limited to the new spaces.","evidenceIds":["e2"]}],"quantities":[{"text":"1-100 spaces: at least 6% and at least one adapted; 5-100: adapted spaces also reserved; above 100: one more per extra band of 50.","evidenceIds":["e2"]},{"text":"Adapted space: at least 350 cm wide (perpendicular/angled) or 600 cm long (parallel); slope at most 2%; as close as possible to the accessible entrance.","evidenceIds":["e3"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-cd89831c…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The article says the reserved space must meet 'de derde alinea'; in the extracted text the adapted-space norms follow in the fourth paragraph; read as a reference to those norms. Rounding of 6% is not stated.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e5","e6","e7"],"note":"Art. 27 of the accessibility regulation of 5 June 2009 has this wording through Art. 21 of the decree of 18 February 2011: the limit to new spaces, the 350 cm and 600 cm sizes and the conditions for a reserved space. That decree started on the tenth day after its publication of 21 March 2011 (Art. 33), and the Codex shows 31 March 2011. An earlier wording applied from 1 March 2010. The scope articles, which the record names only in its limitations, have some later versions (Art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1f159ee0-f26e-41c4-b7f9-672e60b9570d

- inputSha256: `00515c3f4d4ca6681fd1e9fc76c631b5ef5c927b6fdeecaaff145d91d7c92d3b`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-1509816b02c0e7639468ea47 (context), brussels-waste-ordinance-2012/p-fd7c30be8f72a9d94e4aa726 (cited), brussels-waste-ordinance-2012/p-08186b5a012c972b2b1c3f04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f159ee0-f26e-41c4-b7f9-672e60b9570d","kind":"threshold","title":"Brussels waste ordinance art. 22, § 2: from 2020, preparation for reuse, recycling and other material recovery, including backfilling, of non-hazardous construction and demolition waste, excluding naturally occurring material of list code 17 05 04, must reach at least 70 % by weight; the Government may take the measures needed to reach it","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd7c30be8f72a9d94e4aa726","quote":"Vanaf 2020 moeten de voorbereiding voor hergebruik, recycling en andere nuttige toepassingen van materiaal, met inbegrip van opvulactiviteiten waarbij afval ter vervanging van ander materiaal gebruikt wordt, van niet-gevaarlijk bouw- en sloopafval met uitzondering van in de natuur voorkomende materialen zoals omschreven in categorie 17 05 04 van de lijst van afvalstoffen zoals bedoeld in artikel 10, een minimum van 70 % in gewicht bereiken."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd7c30be8f72a9d94e4aa726","quote":"De Regering is ertoe gemachtigd de nodige maatregelen te treffen"},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd7c30be8f72a9d94e4aa726","quote":"De voorschriften inzake de berekening van de mate waarin de doelstellingen van de paragrafen 2 en 3 verwezenlijkt zijn, zijn opgenomen in bijlage 6."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd7c30be8f72a9d94e4aa726","quote":"(1)<ORD 2021-05-06/01, art. 13, 008; Inwerkingtreding : 22-05-2021>"}],"actor":{"text":"The Brussels-Capital Region and its Government, as a regional target; not an individual contractor's quota on the face of the text.","evidenceIds":["e1","e2"]},"action":{"text":"Preparation for reuse, recycling and other material recovery of non-hazardous construction and demolition waste must reach a minimum of 70 % by weight.","evidenceIds":["e1"]},"exceptions":[{"text":"Naturally occurring material as defined in category 17 05 04 of the waste list (soil and stones) is excluded from the target.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 2020.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 70 % by weight; the calculation rules are in annex 6, which was not read.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-66c1fdbe306dc206e4b53e2a2ff91a8a (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","This is a regional performance target, not a duty that a single site must prove. Flie may at most show a company's own recovery share from its own records as information, never as compliance with this target.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-05-22","evidenceIds":["e4"],"note":"Start of Art. 22 § 4 of the Brussels waste ordinance of 14 June 2012 (calculation rules in annex 6), the latest part this record quotes, inserted by Art. 13 of the ordinance of 6 May 2021. The 70 % target in § 2 carries no amendment marker and itself says that it applies from 2020, so it applied before this date. The ordinance of 6 May 2021 is not archived; the date is the one in the Justel footnote."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68

- inputSha256: `bed76508246b0387fb091961bb6ce89145a415704d9e4412d7ee27c442739eef`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (context), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (cited), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (context), ghent-lez-regulation-2026/p-899123ec4736f127739e6ec4 (context), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (cited), ghent-lez-regulation-2026/p-acc6e2d6a678bd922c3fa27b (context), ghent-lez-regulation-2026/p-5bb63064e637cce3d78a92bf (cited), ghent-lez-regulation-2026/p-bcac6beacbba1065754c7ee0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 2, c: a LEZ registration becomes definitive on the city's express written approval and is valid until the end date the city grants and as long as the vehicle with that number plate meets the access conditions of arts. 2 and 4 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit); any change to an approved registration is reported in writing (preferably by e-mail) by the plate holder or applicant within 30 calendar days","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"1) De registratie van het motorvoertuig is definitief vanaf de uitdrukkelijke goedkeuring\n(schriftelijk) ervan door de Stad Gent."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"2) De registratie is geldig tot de door Stad Gent toegekende einddatum en zolang het\ngeregistreerde motorvoertuig met de nummerplaat waaronder het geregistreerd werd,\nvoldoet aan de toegangsvoorwaarden zoals vastgelegd in artikel 2 en 4 van het LEZ-besluit."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"3) Elke mogelijke wijziging met betrekking tot een goedgekeurde registratie moet door de\ntitularis van de nummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen\nof wijzigen van de desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via\ne-mail) worden gemeld."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-a9661e9ce4d5372a45f7a01f","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-5bb63064e637cce3d78a92bf","quote":"Bekendgemaakt op 20 december 2023 (treedt in werking 27 april 2024)"}],"actor":{"text":"The holder of the number plate or the applicant of an approved LEZ registration.","evidenceIds":["e3"]},"action":{"text":"Reports in writing (preferably by e-mail) to the City of Ghent every change concerning an approved registration.","evidenceIds":["e3"]},"conditions":[{"text":"The registration is definitive only from the city's express written approval and remains valid until the end date granted by the city, and only while the vehicle with the registered plate meets the access conditions of arts. 2 and 4 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within 30 calendar days after the information concerned lapses or changes.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e4","e5"],"note":"Latest amendment marked at the head of Art. 4 of the Ghent LEZ regulation. § 2, c, has no marker of its own, so the rule may be older, up to 1 January 2020. The council change from 1 January 2026 is marked only at § 3 and Art. 6. Arts. 2 and 4 of the LEZ-besluit, to which the rule refers, have later versions; the regulation refers to that decree with its later changes and the record does not state their content."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f

- inputSha256: `2b8e2d64a59c01f2e2a2657965f8902a359e7e2d43e756f70c9c019a3e92f5e1`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context), ghent-lez-regulation-2026/p-ceecd8acae1980b3ce55af06 (cited), ghent-lez-regulation-2026/p-66dcca1b39b6625165058dc0 (context), ghent-lez-regulation-2026/p-899123ec4736f127739e6ec4 (context), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (cited), ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (context), ghent-lez-regulation-2026/p-1ce130ffeb94d659eb42916d (context), ghent-lez-regulation-2026/p-fd080e9fa467cbcbbe8da822 (cited), ghent-lez-regulation-2026/p-af5d8bf570f91c4e82604648 (context), ghent-lez-regulation-2026/p-acc6e2d6a678bd922c3fa27b (context), ghent-lez-regulation-2026/p-5bb63064e637cce3d78a92bf (cited), ghent-lez-regulation-2026/p-bcac6beacbba1065754c7ee0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f","kind":"prohibition","title":"Ghent LEZ regulation art. 4, § 5 and art. 6 (version from 1 January 2026): motor vehicles not covered by art. 4, §§ 1-4 (admitted without formalities, with registration, LEZ permit or day pass) are not admitted to the zone; an offence carries an administrative fine of €185 or immediate collection, charged to the offender; no fine for non-admitted vehicles that only follow a diversion through the zone ordered by the police or city after a calamity outside it","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-ceecd8acae1980b3ce55af06","quote":"De motorvoertuigen die niet onder het toepassingsgebied van artikel 4, § 1-4 vallen, zijn niet\ntoegelaten tot de lage-emisiezone. Ingeval van overtreding zijn deze motorvoertuigen\nonderworpen aan de sancties zoals bepaald in artikel 6 van dit reglement."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-a9661e9ce4d5372a45f7a01f","quote":"De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel\n2 van het LEZ-besluit zijn zonder bijkomende formaliteiten toegelaten tot de LEZ, op voorwaarde\ndat zij niet onderworpen zijn aan de registratieplicht zoals bedoeld in artikel 4 van het LEZ-\nbesluit."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-fd080e9fa467cbcbbe8da822","quote":"Een overtreding wordt gesanctioneerd met een administratieve geldboete of onmiddellijke\ninning zoals bedoeld in artikel 10 van het LEZ-decreet die ten laste wordt gelegd van de\novertreder.\nDe administratieve geldboete bedraagt 185,00 euro per overtreding."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-fd080e9fa467cbcbbe8da822","quote":"Indien er zich calamiteiten of bijzondere omstandigheden voordoen op de openbare weg\nbuiten de lage-emissiezone en er ten gevolge van deze calamiteiten of bijzondere\nomstandigheden door de politie of door de stad Gent beslist wordt om het doorgaand\nverkeer (verplicht) af te leiden via de lage-emissiezone, zullen de niet-toegelaten\nmotorvoertuigen - voor zover zij enkel de aangeduide weg volgen en zich niet verder in de\nlage-emissiezone begeven - geen administratieve geldboete verschuldigd zijn. De\nbeboetingsambtenaar zal concreet beoordelen of gebeurtenissen op de openbare weg als\ncalamiteiten of bijzondere omstandigheden kunnen worden beschouwd in de zin van dit\nartikel."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-fd080e9fa467cbcbbe8da822","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]"},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-5bb63064e637cce3d78a92bf","quote":"Bekendgemaakt op 18 december 2025 (treedt in werking op 1 januari 2026)"}],"actor":{"text":"Drivers/offenders with motor vehicles not covered by art. 4, §§ 1-4.","evidenceIds":["e1"]},"action":{"text":"May not enter the low-emission zone; an offence is sanctioned with an administrative fine or immediate collection charged to the offender.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Vehicles of a category of art. 2 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit) are admitted without further formalities provided they are not subject to the registration duty of its art. 4.","evidenceIds":["e2"]}],"exceptions":[{"text":"No fine for non-admitted vehicles that only follow a route through the zone onto which through traffic was (compulsorily) diverted by the police or the city because of a calamity or special circumstance outside the zone; the fining officer assesses whether the event qualifies.","evidenceIds":["e4"]}],"timing":[{"text":"Art. 6 is marked as amended with effect from 1 January 2026.","evidenceIds":["e5"]}],"quantities":[{"text":"Administrative fine of €185.00 per offence.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","The day-pass rules (art. 4, § 4, 12 day passes per calendar year per plate) are in a passage outside this batch and only cited as context.","Whether the €185 amount is current after 1 January 2026 and how immediate collection works under art. 10 of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 were not verified.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5","e6"],"note":"Latest start among the parts this record states: Art. 6 of the Ghent LEZ regulation (fine), changed by the council in December 2025. § 3 of Art. 4, which helps to decide which vehicles are not admitted, was changed from the same day. The prohibition of Art. 4, § 5, is older (marked 1 July 2022). An earlier wording of Art. 6 applied before; it is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-43390603-4cae-409c-8101-fc0e1ebbfbeb

- inputSha256: `cca09c333e489009c6c0bcf4624ab96c59387d48c045b7e4b0c7639758efb97c`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context), ghent-lez-regulation-2026/p-ceecd8acae1980b3ce55af06 (cited), ghent-lez-regulation-2026/p-66dcca1b39b6625165058dc0 (cited), ghent-lez-regulation-2026/p-1ce130ffeb94d659eb42916d (context), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (context), ghent-lez-regulation-2026/p-29d300aa4e02604a7fa5b310 (cited), ghent-lez-regulation-2026/p-add39ae0d4a652f71496b682 (context), ghent-lez-regulation-2026/p-acc6e2d6a678bd922c3fa27b (context), ghent-lez-regulation-2026/p-5bb63064e637cce3d78a92bf (cited), ghent-lez-regulation-2026/p-bcac6beacbba1065754c7ee0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43390603-4cae-409c-8101-fc0e1ebbfbeb","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 6 (version from 27 April 2024): if a vehicle's emission norm is unknown it is set from the date of first registration; where the EEC certificate of conformity or another accepted document shows a different emission norm, category or fuel type (Euro-norm verification on the COC code or a test report), the plate holder may ask the city to adjust the LEZ database by registration, at the latest the calendar day after entering the zone, supplying the EEC certificate or other evidence; incomplete applications are refused and on refusal the database norm stays","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-ceecd8acae1980b3ce55af06","quote":"Voor de voertuigen, vermeld in artikel 2, §3 van het LEZ-besluit, geldt dat, als de emissienorm\nvan het voertuig niet bekend is, deze emissienorm wordt bepaald aan de hand van de datum\nvan eerste inschrijving van het voertuig. Als, aan de hand van het EEG-certificaat van\novereenstemming of een ander in de toepasselijke regelgeving inzake lage-emissiezones\naanvaard document, een andere emissienorm, categorie of brandstoftype voor het voertuig\nkan worden afgeleid (i.e. euronormverificatie) dan kan de titularis van het voertuig een\naanpassing hiervan vragen in de LEZ-databank via registratie bij de stad overeenkomstig artikel\n2, §5 van het LEZ-besluit."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-ceecd8acae1980b3ce55af06","quote":"a. De registratieaanvraag moet ten laatste de kalenderdag na het betreden van de lage-\nemissiezone uitgevoerd zijn."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-66dcca1b39b6625165058dc0","quote":"onder artikel 4, §2, b, 3. In het geval de registratieaanvraag werd afgekeurd, zal de\nemissienorm zoals opgenomen in de LEZ-databank (op basis van de datum van eerste\ninschrijving) behouden blijven."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-66dcca1b39b6625165058dc0","quote":"b. De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een\nmotorvoertuig geldig te kunnen registreren, moet de titularis van de nummerplaat het EEG-\ncertificaat of andere relevante bewijsstukken bezorgen. Onvolledige aanvragen worden\nafgewezen."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-29d300aa4e02604a7fa5b310","quote":"Euronormverificatie: De controle van de euronorm van een voertuig op basis van de COC-code die\nterug te vinden is op het conformiteitsattest van het motorvoertuig, of op basis van een testverslag\nzoals door de regelgeving inzake lage-emissiezones bepaald."},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-ceecd8acae1980b3ce55af06","quote":"Bij laattijdige registratie gelden de bepalingen zoals beschreven"},{"id":"e7","sourceId":"ghent-lez-regulation-2026","passageId":"p-ceecd8acae1980b3ce55af06","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"},{"id":"e8","sourceId":"ghent-lez-regulation-2026","passageId":"p-5bb63064e637cce3d78a92bf","quote":"Bekendgemaakt op 20 december 2023 (treedt in werking 27 april 2024)"}],"actor":{"text":"The holder (titularis) of the vehicle's number plate.","evidenceIds":["e1","e4"]},"action":{"text":"May request, by registration with the city through its website or counter, an adjustment of the emission norm, category or fuel type in the LEZ database, supplying the EEC certificate or other relevant evidence.","evidenceIds":["e1","e4"]},"conditions":[{"text":"For vehicles of art. 2, § 3 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit) whose emission norm is unknown, the norm is set from the date of first registration; an adjustment requires that the EEC certificate of conformity or another accepted document shows a different norm, category or fuel type (Euro-norm verification on the COC code of the conformity certificate or on a test report).","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"Incomplete applications are refused; if the registration application is refused, the emission norm in the database (based on first registration) is kept.","evidenceIds":["e3","e4"]}],"timing":[{"text":"At the latest the calendar day after entering the zone; late registration under art. 4, § 2, b, 3.","evidenceIds":["e2","e6","e3"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e7","e8"],"note":"Latest amendment marked at Art. 4, § 6 of the Ghent LEZ regulation. The definition in Art. 2 and the rule on late registration in Art. 4, § 2, b, have the same latest marker. An earlier wording applied before. Art. 2, §§ 3 and 5 of the LEZ-besluit, to which the rule refers, is archived only in its version from 15 December 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9

- inputSha256: `7e11820edcdba2b7b78c91b19b5355b5d769bf91486316c1e23ebf582cc47f8e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (context), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5967124b1d41b550b774c5f4 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-dce52fb2da8241181835cde1 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","kind":"threshold","title":"VLAREM II annex 1, subrubric 53.2 with the rubric 53 exception d (version from 3 November 2026 to 25 September 2027): dewatering technically necessary for works or for laying utilities, including returning the water to the ground and useful use up to 5000 m³ a year, is class 3 up to a net pumped volume of 30,000 m³ per classified installation or activity; above 30,000 m³ up to 180,000 m³ it is class 3 if the lowering stays within four metres below ground level and at most 1000 m³ a day is pumped, and class 2 if more than 1000 m³ a day is pumped or the lowering exceeds four metres for at least part of the dewatering; above 180,000 m³ it is class 1; outside protection zone type III a dewatering for works, utilities or an archaeological preliminary investigation of less than 1000 m³ a day and less than 10,000 m³ a year, with a lowering of at most four metres for at most fourteen days after start-up, is not classified","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist"},{"id":"e14","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist"},{"id":"e15","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-29bbad36c11baa6c20d044f3","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e16","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-2668b2eb6182126b0dd95070","quote":"8° indelingsrubriek 53.2 wordt vervangen door wat volgt:"},{"id":"e17","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"8 april 2025"}],"actor":{"text":"The operator of a dewatering technically necessary for carrying out works or laying utilities (who that is on a site, the contractor, a dewatering company or the client, depends on the facts and on the permit or notification).","evidenceIds":["e4"]},"action":{"text":"Must notify (class 3) or obtain an environmental permit (classes 2 and 1) for such dewatering according to its net pumped volume and the lowering of the groundwater level, unless exception d applies.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e13","e14"]},"conditions":[{"text":"Subrubric 53.2 includes returning dewatering water to the ground and useful use of up to 5000 m³ of dewatering water a year.","evidenceIds":["e4"]},{"text":"The flows in rubric 53 are the total capacity of all groundwater extractions that, with other installations, form one environmental-technical unit (art. 1.1.2), not the flow of a single pump or well.","evidenceIds":["e12"]}],"exceptions":[{"text":"Outside protection zone type III, a dewatering technically necessary for the complete realisation of works or the laying of utilities, or carried out in an archaeological preliminary investigation under the Immovable Heritage Decree of 12 July 2013, including returning the water to the ground, with a pumped flow of less than 1000 m³ a day and less than 10,000 m³ a year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up, is not classified (exception d); useful use of up to 5000 m³ of dewatering water a year is included in the exception.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Net pumped volume per classified installation or activity of at most 30,000 m³: class 3.","evidenceIds":["e5"]},{"text":"More than 30,000 m³ and at most 180,000 m³: class 3 where the lowering is limited to at most four metres below ground level and the net pumped volume is at most 1000 m³ a day; class 2 where the lowering is so limited but more than 1000 m³ a day is pumped; class 2 where the lowering is more than four metres below ground level for at least part of the dewatering.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"More than 180,000 m³: class 1.","evidenceIds":["e11"]}],"limitations":["Rubric 53 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, annex 1 'Rubriek 46 tot 56.2', from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319). The following version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex article version 1517813, passage p-2401220003f4a1da2fe91e35), contains every quotation of this record unchanged, so the subrubric 53.2 classes and exception d read the same from 26 September 2027 unless a later amendment changes them; amendments after that version and the authentic Belgian Official Gazette text were not verified.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit under DABM art. 5.2.1, § 6) are read from each row; the further columns (codes such as W, T, N) were not interpreted.","Whether a site lies in protection zone type III, the net pumped volume and the lowering of the groundwater level are facts of the dewatering and the permit or notification; Flie must not decide classification. Distinct from subrubric 53.5 (dewatering to make or keep constructions or grounds usable, lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6) and subrubric 53.1 (test dewatering, lk-c47525bf-329a-4925-ab9c-4a8bdcc775ca); exceptions a and b are in lk-fbaf7e1e-1c84-4de9-84ac-ad86d9875abe.","The sectoral conditions of subsection 5.53.6.1 for subrubric 53.2 (the cascade of art. 5.53.6.1.3 and the measuring, observation-well and pump-control duties of art. 5.53.6.1.2) are stated in other records, among them lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c (cascade order).","LR5 improvement 2026-12-24: split from the compound record lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined the subrubric 53.2 classes with the cascade of art. 5.53.6.1.3; this record states the classification of subrubric 53.2 and the rubric 53 exception d, now quoted in full, including the archaeological preliminary investigation and the useful use of up to 5000 m³ a year (claude-w25-rev-a, MINOR). Quotations re-checked against the archived Codex texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d","evidenceIds":["e4"],"note":"Atomic successor: the classification of subrubric 53.2 with rubric 53 exception d."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e4","e12","e15","e16","e17"],"note":"Annex 1 VLAREM II, rubric 53, version from 3 November 2026. The classes of rubric 53.2 and exception d already read the same from 8 April 2025 (art. 55, 6° and 8° of the Flemish decree of 21 June 2024). The introductory sentence on the total capacity of all extractions, which the record also states, is only proven in the archive from 3 November 2026, so that later date is used. This Codex version runs to 25 September 2027; the archived next version repeats every quotation, so the rule does not end then."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-53edb712-3923-438c-8897-21e24a70d8cd

- inputSha256: `76ae478bdb3a9ab85cc2657a9c63006fb85e9d3f4980c10707cd1b573a2371dc`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-20df597c9967c3d0f0efb60d (context), brussels-waste-ordinance-2012/p-c869eb75ea46edb00c53c57e (cited), brussels-waste-ordinance-2012/p-ddb1cfa08e2c7ed08832096c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-53edb712-3923-438c-8897-21e24a70d8cd","kind":"definition","title":"Brussels waste ordinance art. 8, § 1: a substance or object resulting from a production process whose primary aim is not its production may be treated as a by-product and not as waste only if its further use is certain, it can be used directly without processing beyond normal industrial practice, it is produced as an integral part of a production process and its further use is lawful","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"kan een stof die of een voorwerp dat het resultaat is van een productieproces dat niet in de eerste plaats bedoeld is voor de productie van die stof of dat voorwerp, alleen als een bijproduct en niet als een afvalstof worden aangemerkt, indien wordt voldaan aan de volgende voorwaarden :"},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"het is zeker dat de stof of het voorwerp zal worden gebruikt ;"},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"de stof of het voorwerp kan onmiddellijk worden gebruikt zonder verdere andere behandeling dan die welke bij de normale productie gangbaar is ;"},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"de stof of het voorwerp wordt geproduceerd als een integraal onderdeel van een productieproces ; en"},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"verder gebruik is rechtmatig, m.a.w. de stof of het voorwerp voldoet aan alle voorschriften inzake producten, milieu en gezondheidsbescherming voor het specifieke gebruik en zal niet leiden tot over het geheel genomen ongunstige effecten op het milieu of de menselijke gezondheid."},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"Indien geen criteria op het niveau van de Unie zijn vastgesteld, kan de Regering gedetailleerde criteria vaststellen voor de toepassing van de in paragraaf 1 vastgelegde voorwaarden op specifieke stoffen of voorwerpen."},{"id":"e7","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c869eb75ea46edb00c53c57e","quote":"(1)<ORD 2021-05-06/01, art. 6, 008; Inwerkingtreding : 22-05-2021>"}],"actor":{"text":"Whoever produces a substance or object as a side result of a production process and wants it treated as a by-product rather than waste.","evidenceIds":["e1"]},"action":{"text":"Such a substance or object may be classified as a by-product, not waste, only if all four conditions of § 1 are met.","evidenceIds":["e1"]},"conditions":[{"text":"Further use is certain.","evidenceIds":["e2"]},{"text":"It can be used directly without further processing other than normal production practice.","evidenceIds":["e3"]},{"text":"It is produced as an integral part of a production process.","evidenceIds":["e4"]},{"text":"Further use is lawful: it meets all product, environmental and health-protection requirements for the specific use and will not lead to overall adverse effects on the environment or human health.","evidenceIds":["e5"]}],"exceptions":[{"text":"Where no EU criteria exist, the Government may set detailed criteria for specific substances or objects; such implementing criteria were not read.","evidenceIds":["e6"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","§ 1 was replaced by the ordinance of 6 May 2021 (in force 22 May 2021 per the footnote). Whether construction or demolition work is a 'production process' in this sense, and whether surplus excavated soil or reusable materials from a site can be by-products in Brussels, was not verified; Brudalex (brussels-brudalex-2016) and the soil ordinance (brussels-soil-ordinance-2009) were searched for the follow-up of 10 December 2026: no by-product procedure under art. 8 was found (searching for 'bijproduct' and for references to art. 8; an empty search does not prove absence). For soils and recycled aggregates Brudalex instead sets conditions of use and traceability (chapters 8 and 9 of title IV) and an end-of-waste route (art. 3.6.3, marked as future law with entry into force 13 August 2027 in the copy), and soil ordinance art. 72 leaves the conditions for excavated soil to the Government. Flie must not classify a material as a by-product on its own.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-05-22","evidenceIds":["e7"],"note":"Start of the present wording of Art. 8 §§ 1 and 3 of the Brussels waste ordinance of 14 June 2012, set by Art. 6 of the ordinance of 6 May 2021. An earlier wording of the by-product conditions may have applied before this date. The ordinance of 6 May 2021 is not archived; the date is the one in the Justel footnote."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-92e88f14-941a-4514-87c5-d19bbf6f3e76

- inputSha256: `15504d249193afecba108be4dcc37ba6fe6efd91d847ddb00867d8499f9a1762`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-37eed3bb264da00dfff1e590 (context), flemish-vlarem-ii-1995/p-f983229eba08444a4a6e629f (cited), flemish-vlarem-ii-1995/p-1309ce0598ea5f664496fa23 (context), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-8650d85109c6ddb841583765 (context), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (cited), flemish-vlarem-ii-1995/p-0b005421b0bf524ab8e5bcd0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-5c9ab9a343ee69149caf1361 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-71c7e6f1f0a8c4bb357bf164 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-5994f2310cd0cd07977debff (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c6b77611c9c1c61a287a7beb (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7e14369cc7bc93d5aa8a9f22 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-c2484522f6c12f1560a8a565 (context), flemish-permit-government-decree-2015/p-0dcc826691a7cf1bbfb13c9e (context), flemish-permit-government-decree-2015/p-5a7940466f58594169c549cc (cited), flemish-permit-government-decree-2015/p-b9baf9979fff845ff76d7256 (context), flemish-permit-government-decree-2015/p-4c98356f99a2da63cb233fcc (context), flemish-permit-government-decree-2015/p-77474c0f6836562cba0875e5 (cited), flemish-permit-government-decree-2015/p-6ed65f47c9222171d32afcdb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92e88f14-941a-4514-87c5-d19bbf6f3e76","kind":"prohibition","title":"VLAREM II art. 5.17.3.3.9 § 5 (stores of dangerous gases in fixed tanks, version from 23 February 2017): it is prohibited to fill a fixed tank that shows visible defects that may harm safety, or that is not covered by a report of an approved body or an environmental expert in the discipline of containers for gases or dangerous substances showing that the store meets the regulatory rules and the imposed conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f983229eba08444a4a6e629f","versionStart":"2017-02-23","quote":"§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1c7d90d00c103fc8f7291b2","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.9. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-71c7e6f1f0a8c4bb357bf164","quote":"§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7e14369cc7bc93d5aa8a9f22","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e12","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5a7940466f58594169c549cc","versionId":"1284032","versionStart":"2017-02-23","quote":"In artikel 5.17.3.3.9, § 4, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-77474c0f6836562cba0875e5","versionId":"1284036","versionStart":"2017-02-23","quote":"In artikel 5.17.3.3.17, 2°, a), van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2) and whoever fills it.","evidenceIds":["e1","e5"]},"action":{"text":"Does not fill a fixed tank that shows visible defects that may harm safety or that is not covered by a compliance report.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to stores of dangerous gases in fixed tanks of rubric 17.1.2.2 in the scope of subsection 5.17.3.3 and, through art. 5.17.3.3.17, also to stores existing on 1 May 1999.","evidenceIds":["e1","e6","e7"]}],"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e8"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.9 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.3.9 and art. 5.17.3.3.17 in its table of contents only with the version '23/02/2017 - ...' and art. 5.17.3.3.1 with the version '04/10/2014 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The federal royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, which art. 5.17.3.3.1 § 1 preserves, is archived as a Justel copy (propane-butane-stores-royal-decree-1968, text updated to 28 July 2005). Its publisher note says that it was repealed for the Flemish Community by a Flemish executive decree of 7 January 1992 (art. 813, 5°, from 1 January 1993) and that this decree was annulled by Council of State judgment no. 52.260 of 16 March 1995, not published in the Official Gazette. Its art. 15 has parallel filling rules (15.1 written instructions and an appointee who stays near the tank lorries and keeps attentive supervision; 15.4 hoses only in the open air; 15.5 no filling of a tank with visible safety defects; 15.6 no filling without a report of an approved body). Its current force in the Flemish Region and how it relates to art. 5.17.3.3.9 are not settled here.","LR5 improvement 2026-12-24 (split from lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a): this record states § 5 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a","evidenceIds":["e5"],"note":"Atomic successor: art. 5.17.3.3.9 § 5 (no filling of a defective tank or one without a compliance report)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e9","e10","e11","e12","e13"],"note":"Art. 5.17.3.3.9, § 5 VLAREM II: the filling ban stands in the present wording in section 5.17.3 as replaced from 1 June 2015 by art. 265 of the Flemish decree of 16 May 2014. The version from 23 February 2017 changed only the permit name in § 4; in art. 5.17.3.3.17 only point 2°, a) changed. For storage that already existed, stricter CLP-related rules applied only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-93afb03b-d702-4a86-925f-1ab497e9aa96

- inputSha256: `e8f6a5d719d770b360dda67e9809dd550d7cf63f5794cb1ab523afcbf2ec4e37`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-dc0b611b524ef2543f994176 (context), flemish-permit-free-acts-decree-2010-07-16/p-832f8972fd17603d4384827f (cited), flemish-permit-free-acts-decree-2010-07-16/p-b3a030b9950e11441a623c65 (cited), flemish-permit-free-acts-decree-2010-07-16/p-605c949c5f9e5c928b77d09d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93afb03b-d702-4a86-925f-1ab497e9aa96","kind":"exception","title":"Permit-free acts decree arts. 11.8 and 11.9 (Justel text updated to 26 November 2026): no urban-development permit is needed for soil-remediation acts included in a soil remediation project declared conform, if no pavements are laid: placing, changing or removing underground constructions or installations, removing and refilling soil up to the original ground level, and placing above-ground constructions or installations for less than six months; this applies only insofar as the acts are not listed in annex 1 of the EIA decree of 24 October 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-832f8972fd17603d4384827f","quote":"is niet nodig voor de volgende handelingen die betrekking hebben op de bodemsanering, als ze opgenomen zijn in een conform verklaard bodemsaneringsproject en als er geen verhardingen worden aangelegd :\n1° het plaatsen, veranderen of verwijderen van ondergrondse constructies of installaties;\n2° het verwijderen en aanvullen van grond tot op de hoogte van het oorspronkelijke maaiveld;\n3° het gedurende een periode van minder dan 6 maanden plaatsen van bovengrondse constructies of installaties."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b3a030b9950e11441a623c65","quote":"Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b3a030b9950e11441a623c65","quote":"(2)<BVR 2025-10-24/24, art. 84, 022; Inwerkingtreding : 01-12-2025>"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-832f8972fd17603d4384827f","quote":"(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>"}],"actor":{"text":"Remediation contractor and the party responsible for a soil remediation project declared conform.","evidenceIds":["e1"]},"action":{"text":"May carry out the listed soil-remediation acts without an environmental permit for urban-development acts.","evidenceIds":["e1"]},"conditions":[{"text":"The acts are included in a soil remediation project declared conform (conform verklaard bodemsaneringsproject) and no pavements are laid.","evidenceIds":["e1"]},{"text":"The acts are not listed in annex 1 of the EIA decree of 24 October 2025.","evidenceIds":["e2"]}],"timing":[{"text":"Above-ground constructions or installations only for less than six months.","evidenceIds":["e1"]}],"quantities":[{"text":"Soil refilled up to the original ground level; above-ground installations for less than six months.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. Whether the quoted text is the one in force on 9 December 2026 was not verified.","The Soil Decree and VLAREBO rules on remediation projects, soil movement (grondverzet) and any environmental permit for the remediation installation itself (for example groundwater pumping) were not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e2","e3","e4"],"note":"Latest start among the parts this record states: the reference in Art. 11.9 of the Flemish Government Decree of 16 July 2010 on acts that need no permit to the Decree of 24 October 2025 on environmental impact assessment. The exemption of Art. 11.8 has its present wording since 23 February 2017; before 1 December 2025 it applied with another reference in Art. 11.9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9a38ce33-3804-474f-846a-c886e15eaa5b

- inputSha256: `547796955afc0f7744f561eab53afeedcae98c884f513591d0ff961a3befadc9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-2bebc1da23844a1b6dccd45b (context), flemish-vlarem-ii-1995/p-37eed3bb264da00dfff1e590 (cited), flemish-vlarem-ii-1995/p-f983229eba08444a4a6e629f (context), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-8650d85109c6ddb841583765 (context), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (cited), flemish-vlarem-ii-1995/p-0b005421b0bf524ab8e5bcd0 (context), flemish-permit-government-decree-2015/p-0dcc826691a7cf1bbfb13c9e (context), flemish-permit-government-decree-2015/p-5a7940466f58594169c549cc (cited), flemish-permit-government-decree-2015/p-b9baf9979fff845ff76d7256 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7559f586822d0cc2c63d98d9 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-5c9ab9a343ee69149caf1361 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-71c7e6f1f0a8c4bb357bf164 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a38ce33-3804-474f-846a-c886e15eaa5b","kind":"obligation","title":"VLAREM II art. 5.17.3.3.9 § 4 (stores of dangerous gases in fixed tanks, version from 23 February 2017): unless the environmental permit says otherwise, filling hoses are used only in the open air; for class 3 stores the approved environmental expert may allow part of the hose not to be used in the open air, if stated expressly in the examination report of the store","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37eed3bb264da00dfff1e590","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37eed3bb264da00dfff1e590","versionStart":"2017-02-23","quote":"Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1c7d90d00c103fc8f7291b2","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.9. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5a7940466f58594169c549cc","versionId":"1284032","versionStart":"2017-02-23","quote":"In artikel 5.17.3.3.9, § 4, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-5c9ab9a343ee69149caf1361","quote":"§4. Tenzij anders vermeld in de milieuvergunning, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden."},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2) and whoever fills it.","evidenceIds":["e1","e3"]},"action":{"text":"Uses the hoses for filling only in the open air.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to stores of dangerous gases in fixed tanks of rubric 17.1.2.2 in the scope of subsection 5.17.3.3 and, through art. 5.17.3.3.17, also to stores existing on 1 May 1999.","evidenceIds":["e1","e6","e7"]},{"text":"The hose rule applies unless the environmental permit provides otherwise.","evidenceIds":["e3"]}],"exceptions":[{"text":"For class 3 stores an approved environmental expert may allow part of the hose not to be in the open air, if stated expressly in the examination report.","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e8"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.9 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.3.9 and art. 5.17.3.3.17 in its table of contents only with the version '23/02/2017 - ...' and art. 5.17.3.3.1 with the version '04/10/2014 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The federal royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, which art. 5.17.3.3.1 § 1 preserves, is archived as a Justel copy (propane-butane-stores-royal-decree-1968, text updated to 28 July 2005). Its publisher note says that it was repealed for the Flemish Community by a Flemish executive decree of 7 January 1992 (art. 813, 5°, from 1 January 1993) and that this decree was annulled by Council of State judgment no. 52.260 of 16 March 1995, not published in the Official Gazette. Its art. 15 has parallel filling rules (15.1 written instructions and an appointee who stays near the tank lorries and keeps attentive supervision; 15.4 hoses only in the open air; 15.5 no filling of a tank with visible safety defects; 15.6 no filling without a report of an approved body). Its current force in the Flemish Region and how it relates to art. 5.17.3.3.9 are not settled here.","LR5 improvement 2026-12-24 (split from lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a): this record states § 4 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a","evidenceIds":["e3","e4"],"note":"Atomic successor: art. 5.17.3.3.9 § 4 (filling hoses only in the open air, with the class 3 exception)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e8","e9","e10","e11"],"note":"Art. 5.17.3.3.9, § 4 VLAREM II, version from 23 February 2017, when the environmental permit replaced the \"milieuvergunning\" in the exception (Flemish decree of 27 November 2015). The same hose rule with the old permit name, and the class 3 exception, applied from 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9c6ff593-9532-43fa-ae55-42384157b4a2

- inputSha256: `ce69c14a0f1e210fe80ee43c8e7ea4f41578e6a1b65cc0e159beffd873dafe5f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1bcdcfa8f9540ed1c51d8c0a (context), flemish-vlarem-ii-1995/p-ffb9c4dff1b9b58a38210178 (cited), flemish-vlarem-ii-1995/p-19f2b75eebb667781f6db77d (cited), flemish-vlarem-ii-1995/p-4df192fcf982a0c8c4cd7631 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-d3232a84e527591c4ab1d78b (cited), flemish-vlarem-ii-1995/p-a66fb3d4a3f3b8bf0590a346 (context), flemish-environment-amendment-decree-2016-03-18/p-1ef79f6c9b3522fabe8939ed (context), flemish-environment-amendment-decree-2016-03-18/p-89634693287acee61990fa0a (cited), flemish-environment-amendment-decree-2016-03-18/p-695a8fa35ad6712273a94d45 (context), flemish-environment-technical-update-decree-2011-12-23/p-63d802308ba6aa1ca02164c0 (context), flemish-environment-technical-update-decree-2011-12-23/p-8627180e80639afc69013f0b (cited), flemish-environment-technical-update-decree-2011-12-23/p-2edcb2979df473ce6be775f1 (context), flemish-permit-government-decree-2015/p-aa09fc1bed053fab62a94828 (context), flemish-permit-government-decree-2015/p-c0d792aed2f8ae97b4e3a7f0 (cited), flemish-permit-government-decree-2015/p-d6c690687a46f2b2ca4440b3 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-f428c98be8254050dde66400 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-ee615401bf31af1028eec8f2 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-56d3a3a5c3f218d026cd2aa9 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-f99ab8067d7389c7298c3baa (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-eebae1cf307e83e6960b63f6 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-f848dec6e6e32b5f0dcb1826 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c6ff593-9532-43fa-ae55-42384157b4a2","kind":"obligation","title":"VLAREM II art. 4.2.8.1.1 §§ 1, 2 and 4 (version from 1 October 2019): in a municipality with a definitively adopted zoning plan, domestic wastewater discharged by a classified installation in an outlying area to be optimised individually or collectively (individueel or collectief te optimaliseren buitengebied) meets the general discharge conditions: disinfection where pathogens could dangerously contaminate the receiving water; pH 6.5-9; BOD5 at 20 °C at most 25 mg O2/l; suspended solids at most 60 mg/l; no annex 2C substances above ten times the GS classification criterion, nor any other substance at a level that could directly or indirectly harm human health, flora or fauna; no unambiguous floating layer; a leak-tight, structurally stable, durable and corrosion-resistant installation. In the area to be optimised individually an individual treatment plant (IBA) sized to the connected population equivalents with at least 90% BOD and 70% suspended-solids removal is deemed compliant; in the area to be optimised collectively an individual pre-treatment installation built and run under the code of good practice is deemed compliant, but wastewater from more than ten temporary sanitary installations placed in the open air at a publicly accessible facility is treated at least by an IBA sized to the load to be connected","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffb9c4dff1b9b58a38210178","versionStart":"2019-10-01","quote":"§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, luiden de algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied als volgt :\n1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;\n2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;\n3° het biochemisch zuurstofverbruik in vijf dagen bij 20 °C van het geloosde water mag volgende waarde niet overschrijden :\n25 milligram zuurstofverbruik per liter\n4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :\n60 milligram per liter voor de zwevende stoffen;\n5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;\n6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een schei-trechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffb9c4dff1b9b58a38210178","versionStart":"2019-10-01","quote":"7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-19f2b75eebb667781f6db77d","versionStart":"2019-10-01","quote":"§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3232a84e527591c4ab1d78b","versionStart":"2019-10-01","quote":"§ 4. Voor lozingen in het collectief te optimaliseren buitengebied wordt geacht aan de voorwaarden, vermeld in paragraaf 1, te zijn voldaan, als het afvalwater minstens gezuiverd wordt met een individuele voorbehandelingsinstallatie, die conform de code van goede praktijk gebouwd en uitgebaat is."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3232a84e527591c4ab1d78b","versionStart":"2019-10-01","quote":"Voor het lozen van huishoudelijk afvalwater afkomstig van meer dan tien tijdelijke sanitaire installaties die geplaatst worden in openlucht bij een publiek toegankelijke inrichting, wordt het afvalwater minstens gezuiverd met een individuele behandelingsinstallatie waarvan de capaciteit is afgestemd op de aan te sluiten vuilvracht."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."},{"id":"e10","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-89634693287acee61990fa0a","versionStart":"2016-09-05","quote":"ART 12. (vanaf 2016-09-05)"},{"id":"e11","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-89634693287acee61990fa0a","versionStart":"2016-09-05","quote":"\" § 4. Voor lozingen in het collectief te optimaliseren buitengebied wordt geacht aan de voorwaarden, vermeld in paragraaf 1, te zijn voldaan, als het afvalwater minstens gezuiverd wordt met een individuele voorbehandelingsinstallatie, die conform de code van goede praktijk gebouwd en uitgebaat is."},{"id":"e12","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-8627180e80639afc69013f0b","versionStart":"2012-03-31","quote":"ART. 49. (vanaf 2012-03-31)"},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0d792aed2f8ae97b4e3a7f0","versionId":"1283840","versionStart":"2017-02-23","quote":"In artikel 4.2.8.1.1, § 3, tweede lid, van hetzelfde besluit"},{"id":"e14","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-ee615401bf31af1028eec8f2","versionStart":"2019-10-01","quote":"wordt paragraaf 3 vervangen door wat volgt:"},{"id":"e15","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-eebae1cf307e83e6960b63f6","versionStart":"2025-04-08","quote":"In artikel 4.2.1.1, eerste lid, van hetzelfde besluit"}],"actor":{"text":"Operator of a classified installation or activity that discharges domestic wastewater (rubric 3.2) in an outlying area to be optimised individually or collectively; relevant to contractors who install individual treatment plants (IBA) or pre-treatment installations.","evidenceIds":["e1","e6"]},"action":{"text":"Meet the general conditions for the discharge of domestic wastewater, or treat the wastewater in a way that is deemed to meet them.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"The municipal zoning plan (zoneringsplan) is definitively adopted.","evidenceIds":["e1"]},{"text":"Part 4 does not hold the conditions for discharging domestic wastewater from dwellings, nor for other domestic wastewater of at most 600 m3 per year; those, with any associated treatment installation, are in part 6 (art. 4.2.1.1).","evidenceIds":["e6","e9"]},{"text":"Wastewater holding so many pathogens that it can dangerously contaminate the receiving water is disinfected.","evidenceIds":["e1"]},{"text":"The discharged wastewater contains no annex 2C substances in concentrations above ten times the classification criteria of the column 'indelingscriterium GS (gevaarlijke stoffen)' of art. 3 of annex 2.3.1, nor any other substance at a level that could directly or indirectly be harmful to human health, flora or fauna.","evidenceIds":["e1"]},{"text":"A representative sample contains no oils, fats or other floating substances in such quantities that a floating layer can be established unambiguously.","evidenceIds":["e1"]},{"text":"The installation is leak-tight, structurally stable, durable and corrosion-resistant.","evidenceIds":["e2"]}],"exceptions":[{"text":"In the area to be optimised individually the § 1 conditions are deemed met if the water is at least treated by an IBA whose capacity matches the connected population equivalents, with a removal rate of at least 90% for BOD and 70% for suspended solids (§ 2).","evidenceIds":["e3"]},{"text":"In the area to be optimised collectively the § 1 conditions are deemed met when the wastewater is at least treated in an individual pre-treatment installation built and operated under the code of good practice (§ 4, first paragraph).","evidenceIds":["e7"]},{"text":"Domestic wastewater from more than ten temporary sanitary installations placed in the open air at a publicly accessible facility is treated at least by an IBA whose capacity matches the load to be connected (§ 4, second paragraph); the text places this paragraph in § 4 (area to be optimised collectively) without saying whether it also applies elsewhere.","evidenceIds":["e8"]}],"quantities":[{"text":"pH between 6.5 and 9; BOD5 at 20 °C at most 25 mg O2/l; suspended solids at most 60 mg/l; annex 2C substances not above ten times the GS classification criterion of annex 2.3.1 art. 3; IBA removal at least 90% BOD and 70% suspended solids; more than ten temporary sanitary installations.","evidenceIds":["e1","e3","e8"]}],"limitations":["The hazardous-substance criterion refers to annex 2.3.1, art. 3 (surface-water quality standards), not proposed here. Product certification rules for IBAs and the municipal zoning plans themselves were not read.","The municipal zoning plans, the area-wide implementation plans and the boundaries of the outlying areas were not read; whether a site lies in an area to be optimised individually or collectively is not concluded here.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.2.8.1.1 in its table of contents only with the version '01/10/2019 - ...' and art. 4.2.1.1 with the version '08/04/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The timing of § 3 (installations permitted before the definitive zoning plan) is stated in lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22 and the § 6 disconnection duty in lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf.","LR5 improvement 2026-12-24 (split from lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e): this record states §§ 1, 2 and 4; it now states the § 1, 5° prohibition of any other harmful substance, the § 4 second-paragraph rule for more than ten temporary outdoor sanitary installations (e8) and the part 6 carve-out of art. 4.2.1.1 as a condition (e9).","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e","evidenceIds":["e1","e3","e7"],"note":"Atomic successor: art. 4.2.8.1.1 § 1 general discharge conditions with the § 2 and § 4 deemed-compliance rules."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e10","e11","e12","e13","e14","e15"],"note":"Art. 4.2.8.1.1 VLAREM II: § 4 has its present wording since 5 September 2016 (art. 12 of the Flemish decree of 18 March 2016) and § 1, 5° since 31 March 2012. The amendments of 2017 and of 1 October 2019 changed only § 3, which is a separate record. The scope rule of art. 4.2.1.1 with the limit of 600 m3 a year is also older; its 2025 change concerned only the first paragraph (dewatering water). The full text of §§ 1 and 2 from 2009 is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c

- inputSha256: `aae3d0ec4883c9e090b2a2b8bcb4d932bed5432a2bba52e237a4c20cf081277a`
- dependencyDigests: `{"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9": "7e11820edcdba2b7b78c91b19b5355b5d769bf91486316c1e23ebf582cc47f8e"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (cited), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-94e8e348bad6d85577a83d8b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-10361296d71c4248d336d390 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-cbf02fd1940ababf20d76b1f (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c00852eac63ef2dc62405329 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-74b99b8f8db05b4d46d67a22 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-3e857962f3142980f4ed4818 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5967124b1d41b550b774c5f4 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3, § 1 (dewatering technically necessary for works or utilities, subrubric 53.2, version from 8 April 2025): to limit the effect of the dewatering on the groundwater reserve as far as possible, a dewatering cascade is applied with the following steps in order of priority: 1 limiting the extracted volume of dewatering water (§ 2), 2 useful use of dewatering water (§ 3), 3 discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer (§ 4), 4 discharge into the public sewer (§ 5)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e9","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-10361296d71c4248d336d390","versionStart":"2025-04-08","quote":"ART 24. (vanaf 2025-04-08)"},{"id":"e10","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-74b99b8f8db05b4d46d67a22","versionStart":"2025-04-08","quote":"Art. 5.53.6.1.3. §1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:"},{"id":"e11","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-29bbad36c11baa6c20d044f3","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e12","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33"},{"id":"e13","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"8 april 2025"}],"actor":{"text":"The operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for works or for laying utilities); who that is on a site (the contractor, a dewatering company or the client) depends on the permit or notification. The paragraph is worded in the passive and names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Applies the dewatering cascade, taking the steps in order of priority: first limiting the extracted volume of dewatering water, then useful use, then discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, and only as step 4 discharge into the public sewer.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the classes of subrubric 53.2 are stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9.","evidenceIds":["e1"]},{"text":"Each step is worked out in its own paragraph: step 1 in § 2, step 2 in § 3, step 3 in § 4 and step 4 in § 5.","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Outside protection zone type III, rubric 53 exception d does not classify a dewatering technically necessary for the complete realisation of works or the laying of utilities, or carried out in an archaeological preliminary investigation under the Immovable Heritage Decree of 12 July 2013, including returning the water to the ground, with a pumped flow of less than 1000 m³ a day and less than 10,000 m³ a year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up; such a dewatering is not an activity of subrubric 53.2, so this subsection does not reach it through art. 5.53.6.1.1.","evidenceIds":["e7","e8","e1"]}],"limitations":["Atomic statement of the order of the cascade only. The steps are stated in their own records: § 2 (limiting the extracted volume and returning water to the ground) in lk-f8974110-ec62-46e8-80b9-dbe599716ce6 and lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434, § 3 (useful use) in lk-98170aa2-3ec1-4caa-988e-5c9479d78173, and §§ 4 and 5 (discharge into surface water or a rainwater drain, and the conditions for the public sewer: last resort, the 200 m pipe rule unless the permit says otherwise, the plant operator's express consent above 10 m³ an hour, no flooding for third parties) in lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd. Art. 6.2.2.1.2 § 5 makes the discharge of dewatering water depend on this cascade (lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac). The sanitation contract of art. 2.6.2.1 of the integral water policy decree for discharges onto a public sewage treatment plant is stated in lk-84133a1c-d40c-4a0c-886d-54385754537d.","Force: the later archived Codex consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.53.6.1.1 and art. 5.53.6.1.3 as (08/04/2025 - ...) in its table of contents, with no later or future version, and contains the quoted text unchanged. The decree that produced the version from 8 April 2025 is not named in the archived copy and is not saved; none of the three amending decrees saved on main (industrial emissions and air quality, both 1 October 2026; chemical waste gas, 12 September 2025) amends these articles. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Rubric 53 exception d is quoted from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); the quoted wording occurs unchanged in the following version from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, passage p-2401220003f4a1da2fe91e35). Whether a site lies in protection zone type III was not consulted; Flie must not infer it.","The subsection on dewatering of constructions and grounds (subrubric 53.5, art. 5.53.6.1/1.3) has a similar cascade; it is not claimed here. The older hierarchy of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 differs from this cascade and is repealed (see lk-a0aeede0-3e44-43cd-99b8-f90a41631124).","For Flie: a site with dewatering could carry company-entered data on the cascade step used; Flie must not decide that a step of the cascade was impossible or that the cascade was followed.","LR5 improvement 2026-12-24: split from the compound record lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined the cascade order of § 1, the discharge rules of §§ 4 and 5 (already stated in lk-a1f28b26), the subrubric 53.2 classes and the art. 2.6.2.1 water-decree context; this record states the cascade order of § 1 with the scope of art. 5.53.6.1.1 and rubric 53 exception d, now quoted in full (archaeological preliminary investigation included). Quotations re-checked against the archived Codex texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d","evidenceIds":["e2"],"note":"Atomic successor: the order of the dewatering cascade (art. 5.53.6.1.3, § 1)."},{"type":"DEPENDS_ON","target":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","evidenceIds":["e1"],"note":"Art. 5.53.6.1.1 limits the subsection to activities of subrubric 53.2, whose classification and exception d are stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e9","e10","e11","e12","e13"],"note":"Art. 5.53.6.1.3, § 1 VLAREM II is new from 8 April 2025: art. 24 of the Flemish decree of 21 June 2024, with the start set by the ministerial decree of 30 September 2024. Rubric 53, exception d comes from art. 55, 6° of the same decree, with the same start. Permit applications and notifications filed before that date are decided under the old classification list (art. 68)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a4126cc8-1428-492d-b00c-1b809be83e19

- inputSha256: `0af14eae68486eee12cd05a8d73771ca5e5bbca4607cc476bd0052c42bc324b6`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-c358db3611002261480a0313 (cited), brussels-waste-ordinance-2012/p-fd271a235cb26e82f58a86a8 (cited), brussels-waste-ordinance-2012/p-aca1393f2d7c7b10b479c5bb (context), brussels-waste-ordinance-2012/p-5c1a46ecb80cbec6a735a44f (context), brussels-waste-ordinance-2012/p-cb346d00e59f519d6c0ea120 (context), brussels-waste-ordinance-2012/p-fd0784c097c61df916454ce6 (cited), brussels-waste-ordinance-2012/p-d371caaf54272236c597901f (context), brussels-waste-ordinance-2012/p-9ead338e0c2de934430ec9c7 (context), brussels-waste-ordinance-2012/p-7f4feebc73872198b2ef29b8 (cited), brussels-waste-ordinance-2012/p-fff314201902f5ca5aaae45f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4126cc8-1428-492d-b00c-1b809be83e19","kind":"prohibition","title":"Brussels waste ordinance art. 18: abandoning waste in a public or private place outside places provided by the competent administrative authority, or without complying with the waste-management provisions, is prohibited; the Agency manages abandoned waste ex officio","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd271a235cb26e82f58a86a8","quote":"Het is verboden om afvalstoffen achter te laten op een openbare of privéplaats buiten de plaatsen die hiertoe door de bevoegde administratieve overheid voorzien zijn of zonder de bepalingen betreffende het beheer van afvalstoffen na te leven."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd271a235cb26e82f58a86a8","quote":"zorgt het Agentschap ambtshalve voor het beheer van achtergelaten afvalstoffen of laat daarvoor zorgen."},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c358db3611002261480a0313","quote":"Er moet voor gezorgd worden dat het afvalstoffenbeheer geen gevaar oplevert voor de gezondheid van de mens en geen nadelige gevolgen heeft voor het milieu"},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd0784c097c61df916454ce6","quote":"Art. 48.Wordt gestraft [1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die afvalstoffen achterlaat, in overtreding van artikel 18, § 1."},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd0784c097c61df916454ce6","quote":"(1)<ORD 2014-05-08/54, art. 142, 003; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>"},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-7f4feebc73872198b2ef29b8","quote":"Inwerkingtreding : 7 juli 2012"}],"actor":{"text":"Anyone who leaves waste behind, including a contractor leaving site waste.","evidenceIds":["e1"]},"action":{"text":"Must not abandon waste in a public or private place outside the places provided for it by the competent administrative authority, or without complying with the waste-management provisions.","evidenceIds":["e1"]},"conditions":[{"text":"Waste management in general must not endanger human health or harm the environment (art. 17).","evidenceIds":["e3"]},{"text":"Art. 48 punishes whoever abandons waste in breach of art. 18, § 1 with the penalty of art. 31, § 1 of the Code of inspection, prevention, finding and punishment of environmental offences; the amount of that penalty is not in this ordinance.","evidenceIds":["e4"]}],"exceptions":[{"text":"Without prejudice to the ordinance of 25 March 1999, the regional Agency manages abandoned waste ex officio or has it managed.","evidenceIds":["e2"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","The criminal sanction is art. 48 (chapter 9), which refers to art. 31, § 1 of the Code of inspection, prevention, finding and punishment of environmental offences; that Code and the ordinance of 25 March 1999 were not read. Art. 25 (not quoted) charges the Agency's costs to whoever abandoned the waste unlawfully, otherwise to the occupier or owner of the place. Whether skips or containers on the public road need a municipal permit is a separate question not covered here.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-waste-ordinance-2012 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e5","e6"],"note":"Start of the present penalty in Art. 48 of the Brussels waste ordinance of 14 June 2012, the latest part this record states. The prohibition in Art. 18 and the principle in Art. 17 carry no amendment marker; the Justel header gives 7 July 2012 for the ordinance, so they applied earlier. The footnote also points to Art. 159 of the ordinance of 8 May 2014, which is not archived, so any transitional rule in it was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cbf53107-b4ef-4191-9720-3f804cecbe3a

- inputSha256: `93340ee82d3f50aebd3471581720b8a20a29f1d484aac61e04f00dc75e583540`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-d613bd655a356f87a7effdec (context), brussels-brudalex-2016/p-894a6a635a0a14272fb854e2 (cited), brussels-brudalex-2016/p-672298096b2c5ae3b0be74e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbf53107-b4ef-4191-9720-3f804cecbe3a","kind":"obligation","title":"Brudalex art. 4.9.14 (soil management report, in force from 1 August 2025): on the basis of the use declaration or receipt declaration, the registered soil management organisation issues a soil management report to the waste producer and the end user, or the contractor or subcontractor it engaged, confirming the intended use in or on the soil and its compliance with the approved technical report and transport authorisation; no report is issued for soils used in a soil treatment authorised by Bruxelles Environnement, where the final declaration confirms compliance","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-894a6a635a0a14272fb854e2","quote":"§ 1. Op basis van de aangifte tot gebruik of de ontvangstverklaring levert de geregistreerde grondbeheerorganisatie een grondbeheerrapport af aan de afvalstoffenproducent en de eindgebruiker, of de door hem gelaste aannemer of onderaannemer.\nHet grondbeheerrapport bevestigt het beoogde gebruik van de gronden of gerecycleerde granulaten in of op de bodem, en bevestigt dat dit gebruik voldoet aan de voorwaarden vermeld in de goedkeuring van het technisch verslag en de vervoerstoelating."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-894a6a635a0a14272fb854e2","quote":"§ 2. In afwijking van paragraaf 1 wordt geen grondbeheerrapport over gemaakt indien de gronden gebruikt werden in het kader van een door Leefmilieu Brussel toegelaten bodembehandeling.\nIn dit geval bevestigt de slotverklaring dat dit gebruik voldoet aan de voorwaarden van dit hoofdstuk.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-894a6a635a0a14272fb854e2","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Registered soil management organisation; recipients: the waste producer and the end user or the contractor or subcontractor it engaged.","evidenceIds":["e1"]},"action":{"text":"Issues a soil management report confirming the intended use and its compliance with the approved technical report and transport authorisation.","evidenceIds":["e1"]},"exceptions":[{"text":"No soil management report for soils used in a soil treatment authorised by Bruxelles Environnement; the final declaration confirms compliance instead.","evidenceIds":["e2"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Under art. 3.6.3 (future law from 13 August 2027) soils not used in accordance with the management report lose end-of-waste status (separate proposition). A contractor would typically keep this report in the site file; that is a product inference, not in the text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e3"],"note":"Start of Art. 4.9.14 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted whole by Art. 3 of the Decree of 24 October 2024. The date is the one in the Justel footnote to the article itself. That amending decree, with its own entry-into-force clause and any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a

- inputSha256: `955bef1ef618e352bbc45fe37290b94e5109d8fce00eb2ce4897950df9686ae0`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-3336bf12d6708f70779b5713 (context), ghent-lez-price-regulation-2025-12-17/p-e199ba0cca80be565c94a34a (cited), ghent-lez-price-regulation-2025-12-17/p-cc6d8401fffea3a3e8403ecf (context), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context), ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a","kind":"financial","title":"Ghent LEZ fee regulation, art. 5 (in force from 27 April 2024): an ordinary, reduced or higher-tariff LEZ admission with an original validity of one year or four months may be refunded for the remaining months if, at the time of the request, it is still valid for at least one month counted from the day after the request; admissions valid for less than one month are not refunded; the refund is paid to the account number given in the request","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-e199ba0cca80be565c94a34a","quote":"De LEZ-toelatingen met een oorspronkelijke geldigheidsduur van een jaar of 4 maanden komen\nin aanmerking voor een terugbetaling van het aantal resterende maanden van de betaalde\nretributie zoals bepaald in Artikel 4.a – c van dit reglement, wanneer op het moment van de\naanvraag de toelating nog minstens 1 maand geldig is, te rekenen vanaf de dag na de aanvraag."},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-e199ba0cca80be565c94a34a","quote":"De terugbetaling gebeurt op het bij de aanvraag opgegeven rekeningnummer."},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-e199ba0cca80be565c94a34a","quote":"LEZ-toelatingen met een geldigheidsduur korter dan 1 maand komen niet in aanmerking voor\nterugbetaling."},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-e199ba0cca80be565c94a34a","quote":"Artikel 5. Terugbetaling LEZ-toelating [gewijzigd gemeenteraad december 2023; treedt in werking\n27/04/2024]"},{"id":"e5","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"}],"actor":{"text":"Holder of a paid Ghent LEZ admission (for example a company that sells or replaces a vehicle).","evidenceIds":["e1"]},"action":{"text":"May request a refund of the remaining months of the fee paid under art. 4 a-c for an admission originally valid for one year or four months.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The admission must still be valid for at least one month at the time of the request, counted from the day after the request.","evidenceIds":["e1"]},{"text":"The refund is paid to the account number given in the request.","evidenceIds":["e2"]}],"exceptions":[{"text":"Admissions with a validity of less than one month are not refunded.","evidenceIds":["e3"]}],"timing":[{"text":"This version of art. 5 applies from 27 April 2024.","evidenceIds":["e4"]}],"quantities":[{"text":"Refund: the number of remaining months of the paid fee.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Whether art. 5 is unchanged on 9 December 2026 was not verified.","How the remaining months are counted (whole months, rounding) and whether the day pass is refundable are not stated in the quoted text; the day pass is not among art. 4 a-c.","Applicability of the refund to one-week and one-month admissions: the text speaks of 'a year or 4 months' for eligibility and separately excludes admissions shorter than one month; a one-month admission therefore appears not eligible, but this was not verified.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e5"],"note":"Latest start among the parts this record states: Art. 4 of the Ghent LEZ fee regulation, which sets the ordinary, reduced and higher tariffs that Art. 5 refers to, was changed from 1 January 2026. Art. 5, which holds the refund rule, has its present wording since 27 April 2024, so the refund rule very probably applied from that day; the text of Art. 4 before 2026 is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22

- inputSha256: `771a06ff2740f82b564ff56db6b12d7f5b60feba3eac6a9f21c133655259b379`
- dependencyDigests: `{"lk-9c6ff593-9532-43fa-ae55-42384157b4a2": "ce69c14a0f1e210fe80ee43c8e7ea4f41578e6a1b65cc0e159beffd873dafe5f"}`
- passages: flemish-vlarem-ii-1995/p-19f2b75eebb667781f6db77d (context), flemish-vlarem-ii-1995/p-4df192fcf982a0c8c4cd7631 (cited), flemish-vlarem-ii-1995/p-d3232a84e527591c4ab1d78b (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-5758d1a10d88dcf16114c05a (context), flemish-vlarem-ii-1995/p-1bcdcfa8f9540ed1c51d8c0a (cited), flemish-vlarem-ii-1995/p-ffb9c4dff1b9b58a38210178 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-f428c98be8254050dde66400 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-ee615401bf31af1028eec8f2 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-56d3a3a5c3f218d026cd2aa9 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-f99ab8067d7389c7298c3baa (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-eebae1cf307e83e6960b63f6 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-f848dec6e6e32b5f0dcb1826 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22","kind":"deadline","title":"VLAREM II art. 4.2.8.1.1 § 3 (version from 1 October 2019): installations in the outlying area to be optimised individually for which an environmental permit for urban-planning acts was granted before the definitive zoning plan was adopted must meet the conditions of §§ 1 and 2 immediately, unless the area-wide implementation plan provides otherwise; where an existing individual treatment plant was provided before the definitive zoning plan was adopted, the § 1 conditions are deemed met","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4df192fcf982a0c8c4cd7631","versionStart":"2019-10-01","quote":"§ 3. De inrichtingen in het individueel te optimaliseren buitengebied waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen is verleend voor de vaststelling van het definitieve zoneringsplan, moeten onmiddellijk aan de voorwaarden, vermeld in paragraaf 1 en 2, voldoen, tenzij het anders vermeld is in het gebiedsdekkend uitvoeringsplan. Als er voorzien is in een bestaande individuele behandelingsinstallatie vóór het definitieve zoneringsplan is vastgesteld, wordt er geacht voldaan te zijn aan de voorwaarden, vermeld in paragraaf 1."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bcdcfa8f9540ed1c51d8c0a","versionStart":"2019-10-01","quote":"ART. 4.2.8.1.1. (vanaf 2019-10-01)"},{"id":"e11","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-ee615401bf31af1028eec8f2","versionStart":"2019-10-01","quote":"In artikel 4.2.8.1.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt paragraaf 3 vervangen door wat volgt:"},{"id":"e12","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-ee615401bf31af1028eec8f2","versionStart":"2019-10-01","quote":"\" § 3. De inrichtingen in het individueel te optimaliseren buitengebied waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen is verleend voor de vaststelling van het definitieve zoneringsplan, moeten onmiddellijk aan de voorwaarden, vermeld in paragraaf 1 en 2, voldoen"},{"id":"e13","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-eebae1cf307e83e6960b63f6","versionStart":"2025-04-08","quote":"In artikel 4.2.1.1, eerste lid, van hetzelfde besluit"}],"actor":{"text":"Operator of a classified installation discharging domestic wastewater in the outlying area to be optimised individually, for which an environmental permit for urban-planning acts was granted before the definitive zoning plan was adopted.","evidenceIds":["e4","e6"]},"action":{"text":"Meets the conditions of §§ 1 and 2 immediately.","evidenceIds":["e4"]},"conditions":[{"text":"The installation lies in the outlying area to be optimised individually and its environmental permit for urban-planning acts was granted before the definitive zoning plan was adopted.","evidenceIds":["e4"]},{"text":"Part 4 does not hold the conditions for discharging domestic wastewater from dwellings, nor for other domestic wastewater of at most 600 m3 per year; those, with any associated treatment installation, are in part 6 (art. 4.2.1.1).","evidenceIds":["e6","e9"]}],"exceptions":[{"text":"The area-wide implementation plan (gebiedsdekkend uitvoeringsplan) may provide otherwise.","evidenceIds":["e4"]},{"text":"Where an existing individual treatment plant was provided before the definitive zoning plan was adopted, the § 1 conditions are deemed met.","evidenceIds":["e4"]}],"timing":[{"text":"Immediately.","evidenceIds":["e4"]}],"limitations":["The municipal zoning plans, the area-wide implementation plans and the boundaries of the outlying areas were not read; whether a site lies in an area to be optimised individually or collectively is not concluded here.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.2.8.1.1 in its table of contents only with the version '01/10/2019 - ...' and art. 4.2.1.1 with the version '08/04/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The conditions of §§ 1 and 2 are stated in lk-9c6ff593-9532-43fa-ae55-42384157b4a2.","LR5 improvement 2026-12-24 (split from lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e): this record states § 3 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e","evidenceIds":["e4"],"note":"Atomic successor: art. 4.2.8.1.1 § 3 (installations permitted before the definitive zoning plan)."},{"type":"DEPENDS_ON","target":"lk-9c6ff593-9532-43fa-ae55-42384157b4a2","evidenceIds":["e4"],"note":"§ 3 requires compliance with the conditions of §§ 1 and 2, stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e10","e11","e12","e13"],"note":"Art. 4.2.8.1.1, § 3 VLAREM II was replaced in its present wording from 1 October 2019 by art. 21 of the Flemish decree of 3 May 2019. The version of art. 4.2.1.1 from 8 April 2025 changed only its first paragraph (dewatering water), not the 600 m3 limit that the record uses."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d4cfe5c0-bf72-402c-90e4-facda31f0350

- inputSha256: `c8f2414315c1590b9fbac9ca0e78a073001910e40d4b50306ef8f18d9cbeab0c`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (cited), ghent-lez-price-regulation-2025-12-17/p-63f3dd8d771ec335c9babee2 (context), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4cfe5c0-bf72-402c-90e4-facda31f0350","kind":"financial","title":"Ghent LEZ fee regulation, art. 4 § 1, first part (in force from 1 January 2026): all fees except the late-registration fee are indexed every year: new tariff = base tariff (the 2026 tariff) × health index of October before the calendar year ÷ health index of October 2025, rounded to 5 euro","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-efce293da44c093a358a71ea","quote":"§1 De tarieven in dit reglement, met uitzondering van het tarief laattijdige registratie, worden\njaarlijks geïndexeerd aan de hand van deze formule:"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-efce293da44c093a358a71ea","quote":"Basistarief: het tarief in dit reglement (het tarief van 2026)\nBasisindex: de gezondheidsindex van oktober 2025\nNieuwe index: de gezondheidsindex van oktober voorafgaand aan het kalenderjaar waarin het\ntarief geldt\nHet nieuwe tarief wordt telkens afgerond tot op 5 euro."},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"}],"actor":{"text":"The City of Ghent, setting the LEZ admission fees for each calendar year.","evidenceIds":["e1"]},"action":{"text":"Indexes the fees in the regulation every year with the health index, rounding each new tariff to 5 euro.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The late-registration fee is not indexed.","evidenceIds":["e1"]}],"timing":[{"text":"The indexed tariff applies for a calendar year, using the health index of the October before that year; base index October 2025; this version of art. 4 applies from 1 January 2026.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"New tariff = base tariff (2026) × new index ÷ base index, rounded to 5 euro.","evidenceIds":["e2"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 4 is marked as amended by the council in December 2025 with effect from 1 January 2026; the amounts are 2026 base tariffs. Whether this version is still in force on 9 December 2026, and any later amendment, was not verified.","The 2027 amounts depend on the October 2026 health index, which is not in the source; Flie cannot state 2027 amounts from this text.","The formula is printed as a fraction over two lines; the reading 'base tariff × new index / base index' rests on the layout of the extracted lines.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2","e3"],"note":"Start of the present Art. 4 of the Ghent LEZ fee regulation, changed by the council in December 2025. The formula takes the 2026 tariff as its base, so it first gives new amounts for the calendar year 2027. An earlier indexation rule may have applied before; it is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the formula returns every calendar year. Later amendments not checked, including any council decision for 2027."},"verifiedOn":"2026-12-25"}}
```

## lk-d910e98c-efb7-4ce3-bc5a-3b709689d032

- inputSha256: `43a36ba9077deb3ccdd3508c7d558e8654117bdf9e7c8654cb9e51faa885c453`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-e4ebcf4fde990015ae578473 (context), brussels-brudalex-2016/p-ab2132c9a6196180a0d2af90 (cited), brussels-brudalex-2016/p-7bac1a1bcb0ae9756961a79f (cited), brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d910e98c-efb7-4ce3-bc5a-3b709689d032","kind":"definition","title":"Brudalex art. 4.9.1 (soils and recycled aggregates in or on the soil, in force from 1 August 2025): 'soil' (grond) is excavated or treated solid soil material with at most 25% by mass stony foreign matter and at most 1% by mass and volume other foreign matter; 'use in or on the soil' is filling, levelling, stabilising or raising ground in contact with the soil, outside a construction; 'existing fill' is a man-made layer placed before 20 January 2005; for chapter 9 the 'waste holder' is, in this order, the client of the earthworks at the excavation site (developer, owner of real rights), the contractor responsible for the earthworks, the collector, dealer or broker, or the permitted collection or treatment facility; the chapter covers soils and recycled aggregates used in or on the soil","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"1° \"grond\": vaste bestanddelen van de bodem, die vrij komen naar aanleiding van ontgravingen of bodembehandeling en waarvan het gehalte aan steenachtige bodemvreemde stoffen niet hoger is dan vijfentwintig massaprocent en waarvan het gehalte aan andere bodemvreemde stoffen niet hoger is dan één massa- en volumeprocent.\nDitzelfde type materiaal dat afkomstig is van een vergund grondbehandelingscentrum, een tijdelijke opslagplaats of een ontginning is inbegrepen in deze definitie;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"2° \"gebruik in of op de bodem\": een toepassing in contact met de bodem, met als doel het opvullen van ontgravingen, het nivelleren, het stabiliseren of het ophogen van terreinen en waarbij de toepassing geen deel uitmaakt van een constructie;"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"4° \"reeds bestaande ophoging\": bodemlaag die vóór 20 januari 2005 door de mens werd aangebracht om de topografie aan te passen naar zijn behoeften en die wordt gekenmerkt door een heterogene samenstelling (slib, zand, klei, bakstenen, beton, puin van metselwerk) die soms verontreinigd is door zware metalen en/of polycyclische aromatische koolwaterstoffen (PAK);"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"§ 2. Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder \"afvalstoffenhouder\", in de aangegeven volgorde:\n1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;\n2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;\n3. de inzamelaar, handelaar of makelaar van afvalstoffen, of;\n4. de hiervoor vergunde inzamel- of verwerkingsinrichting van afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"§ 3. Dit hoofdstuk is van toepassing op het gebruik van:\n1. gronden;\n2. gerecycleerde granulaten die in of op de bodem gebruikt worden, in tegenstelling tot gerecycleerde granulaten behandeld in hoofdstuk 8."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-7bac1a1bcb0ae9756961a79f","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Clients, earthworks contractors, waste collectors and treatment facilities dealing with excavated soil or recycled aggregates used in or on the soil in the Brussels-Capital Region.","evidenceIds":["e4"]},"action":{"text":"Apply the chapter 9 definitions, including the ranked designation of the 'waste holder' (client first, then the contractor responsible for the earthworks).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The ranking applies 'in the given order' at the excavation site; it is without prejudice to the general definition in art. 3, 8° of the waste ordinance.","evidenceIds":["e4"]}],"timing":[{"text":"'Existing fill' covers layers placed by man before 20 January 2005.","evidenceIds":["e3"]},{"text":"Art. 4.9.1 was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025.","evidenceIds":["e6"]}],"quantities":[{"text":"Soil: stony foreign matter at most 25% by mass, other foreign matter at most 1% by mass and volume.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Point 3° (list of foreign matter) and 5° ('work zone') are summarised only in part; the ranking of the waste holder decides who bears duties such as the technical report (art. 4.9.11 § 2) but the passage does not say how the ranking works when the client is absent.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e6"],"note":"Start of Art. 4.9.1 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted whole by Art. 3 of the Decree of 24 October 2024. The date is the one in the Justel footnote to the article itself. That amending decree, with its own entry-into-force clause and any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-da63e59a-f230-4c7e-8498-164657e5e625

- inputSha256: `3c0503fb6f3038fad18b9c485aa7dfede134e9bed59e1622b2bd4f6567889155`
- dependencyDigests: `{"lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5": "91dab0153d9e23cf0e65789db555453851166273d9e15872f4b53d4e5e0f1c58", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-17ee056513ada598990056a9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-fc76ea0e8a62b1feb2ad5083 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-46b5c172e1d82971fde71f49 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da63e59a-f230-4c7e-8498-164657e5e625","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 20 (version from 1 April 2026): the transferor of land (or the mandatary) who, before an agreement on the transfer of land is concluded, does not request a soil certificate from OVAM and communicate its content to the acquirer (Soil Decree art. 101 § 1) commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1afd1036620cb13d9ec93f34","versionStart":"2026-04-01","quote":"101, §1 | Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"ART 20. (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18"}],"actor":{"text":"The transferor (overdrager) of land or, where applicable, the mandatary (gemandateerde).","evidenceIds":["e1"]},"action":{"text":"Not requesting a soil certificate from OVAM and not communicating its content to the acquirer before the transfer agreement is concluded is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"An agreement on the transfer of land (overdracht van gronden) is to be concluded.","evidenceIds":["e1"]}],"timing":[{"text":"Before the transfer agreement is concluded.","evidenceIds":["e1"]},{"text":"Annex 1, art. 20 in the version from 1 April 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","The substantive duty of Soil Decree art. 101 § 1 is in lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5; the definition of transfer of land and any transfers excluded from the duty were not restated here. A construction company is concerned when it sells or otherwise transfers land it owns.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 20, in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-895cf5b9-aba4-40c2-8637-0856bfe8e188, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; Soil Decree art. 101 § 1 soil certificate before a land-transfer agreement. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-895cf5b9-aba4-40c2-8637-0856bfe8e188","evidenceIds":["e1"],"note":"Atomic successor: Soil Decree art. 101 § 1 soil certificate before a land-transfer agreement."},{"type":"DEPENDS_ON","target":"lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5","evidenceIds":["e1"],"note":"Substantive soil-certificate duty of Soil Decree art. 101 § 1 that the annex row lists."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e2","e4","e5","e6","e7"],"note":"The Omgevingshandhavingsbesluit of 23 May 2025, with Annex 1, Art. 20, entered into force on 1 April 2026 (its Art. 25, 3°). The quoted fine in DABM Art. 16.6.6, § 2, has its archived version from the same day. The duty of Soil Decree Art. 101, § 1, itself is older, and an earlier enforcement rule may have applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e

- inputSha256: `fd7693f5b98cea1be6d006c38581abf992c25e46f7ef4a9e8e02aa223f624196`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fc76ea0e8a62b1feb2ad5083 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-869b79abc305ef90f49c8317 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarebo-2007/p-679858637a527aedaefbd1fa (context), flemish-vlarebo-2007/p-31fd4f99d7f488c72d355ecb (cited), flemish-vlarebo-2007/p-d90202769edaa939dbd1c1a3 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 21 (version from 1 April 2026): the client (opdrachtgever) of soil remediation works who does not notify in time the owners and users of the land where the works take place and of land that may be adversely affected of the start of the works (VLAREBO art. 103, first paragraph) commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"103, eerste lid | De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken: 1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren; 2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"ART 21. (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-31fd4f99d7f488c72d355ecb","versionId":"1106160","versionStart":"2008-06-01","quote":"De kennisgeving vermeldt in het kort de doelstelling van de bodemsaneringswerken en bevat een uitnodiging voor de plaatsbeschrijving."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18"}],"actor":{"text":"The client (opdrachtgever) of soil remediation works.","evidenceIds":["e1"]},"action":{"text":"Not notifying in time (1) the owners and users of the land where works necessary for the soil remediation will take place and (2) the owners and users of land on which the works may have an adverse effect of the start of the remediation works is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Soil remediation works (bodemsaneringswerken) are to be carried out.","evidenceIds":["e1"]}],"timing":[{"text":"In time (tijdig) before the start of the works; the text sets no number of days.","evidenceIds":["e1"]},{"text":"The binding VLAREBO art. 103, second paragraph, adds that the notice briefly states the purpose of the works and invites to the site description of art. 104; that paragraph is not itself a listed row.","evidenceIds":["e6"]},{"text":"Annex 1, art. 21 in the version from 1 April 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","VLAREBO art. 103 (Codex version 1106160, from 1 June 2008, the only archived version) adds in its second paragraph that the notice briefly states the purpose of the works and invites to the site description (plaatsbeschrijving, art. 104); the annex row lists only the first paragraph. The scope of the VLAREBO chapter containing art. 103 was not separately cited.","A construction company is usually the remediation contractor, not the client (opdrachtgever); whether it is the client in a design-and-build or own-project setting was not examined.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 21, in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-895cf5b9-aba4-40c2-8637-0856bfe8e188, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREBO art. 103, first paragraph, notice of the start of soil remediation works by the client. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-895cf5b9-aba4-40c2-8637-0856bfe8e188","evidenceIds":["e1"],"note":"Atomic successor: VLAREBO art. 103, first paragraph, notice of the start of soil remediation works by the client."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e2","e4","e5","e7","e8"],"note":"The Omgevingshandhavingsbesluit of 23 May 2025, with Annex 1, Art. 21, entered into force on 1 April 2026 (its Art. 25, 3°). The quoted fine in DABM Art. 16.6.6, § 2, has its archived version from the same day. The duty of VLAREBO Art. 103 itself is older (version from 1 June 2008), and an earlier enforcement rule may have applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04

- inputSha256: `01c51cf17c852a7c9c33f10e8c495f89bd12c8fb36110aea2a3d7b3f74eafc33`
- dependencyDigests: `{"lk-00da8b81-5828-41d2-98c8-86870c5d83a1": "7c3d971393e40d99c01c187327779bb084a11da420163d8a687089b4b2a95f3b", "lk-4926dc1c-3bdd-4522-be54-adc1f86d9737": "453c5c41207dfd3c461fd660a29530b572a26d56e2c7e5befaa52f081fe2af79", "lk-70462f28-ab91-41af-a1cb-c044a60bae0c": "9d3ddb48cea45ab956025ed3b09e540da7b3497639a1f3343af186852c13eb0b", "lk-95b1a331-8136-49c8-bca6-7b067a928bc8": "d40e71ccb6b7e19009924bd4008d89d3e41b28e69f0ee5a2cfd314b2e7236d09", "lk-a3bae6f3-d246-46a5-873f-639baf252f37": "55ea5ff1c384cb286101fdda9bd11ff40efe7c1518174adc1e3acbd049557609", "lk-f4973d45-4205-449f-89b7-24f68ba81717": "3cf3ad5643e5f99cf64261f513aa63a46c392aa2a2b220cac2a26e79c528cb5c"}`
- passages: flemish-energy-decree-2010/p-35a41aeef010376e9193425a (context), flemish-energy-decree-2010/p-08a8560d341315166bbe3d52 (cited), flemish-energy-decree-2010/p-6dacdbcb13c083f40cd39c3c (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (cited), flemish-energy-decree-2009/p-da7b2b1d538e7eaf6bd0d364 (context), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (cited), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (context), flemish-energy-decree-2010/p-83c75f079f03716c34475963 (cited), flemish-energy-decree-2010/p-ad17608588f98200dec12b48 (cited), flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (cited), flemish-energy-decree-2010/p-55c8933a5bc2911c750ed602 (cited), flemish-energy-decree-2010/p-057c0ef4ec012298d977a8dd (cited), flemish-energy-decree-2010/p-22820a3f3b1e94d20399225b (context), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-decree-2010/p-b6cd7c0ea2d36f673e89d5a2 (context), flemish-energy-decree-2010/p-ff24193cf788fabd82865975 (cited), flemish-energy-decree-2010/p-08476a34aa176a35857a5ab4 (context), flemish-energy-decree-2010/p-23c7b2d77e1ac0110ea41e08 (context), flemish-energy-decree-2010/p-cf2765246bd3fb9c534af65d (cited), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (cited), flemish-energy-decree-2010/p-577bf33b0b25028b2d020d23 (context), flemish-energy-decree-2010/p-5a74dbea2a485eff94d32ab1 (cited), flemish-energy-decree-2010/p-12aec8aba4894187a72b6cd8 (context), flemish-energy-decree-2010/p-a608cd1935b58eeecdf85ab5 (context), flemish-energy-decree-2010/p-4d2b8480199f8060be72c62f (cited), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context), flemish-energy-decree-2010/p-999927bcc6a1f7ec77eedff8 (context), flemish-energy-decree-2010/p-7896c212c9d2a41d7f633c65 (context), flemish-energy-decree-2010/p-395066559418d9b096c27d53 (cited), flemish-energy-decree-2010/p-152f4671f4746db56f0da591 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04","kind":"threshold","title":"Energiebesluit art. 9.1.17, § 1 (version from 20 July 2026): in a major energy renovation of an EPW (residential) unit, the E-level is at most E90 for files from 1 January 2015, E70 from 1 January 2020 and E60 from 1 January 2022","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"§1. Bij de ingrijpende energetische renovatie van een EPW-eenheid gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"a) het E-peil is niet hoger dan E90;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"a) het E-peil is niet hoger dan E70;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"a) het E-peil is niet hoger dan E60;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend. Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-13a618f326bae84e2b8c23e0","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"1° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015:"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"2° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020:"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"3° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022:"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-ad17608588f98200dec12b48","versionId":"1545995","versionStart":"2026-07-20","quote":"§6. Bij de ingrijpende energetische renovatie wordt het peil van primair energieverbruik berekend overeenkomstig de bepalingen van artikel 9.1.8 en artikel 9.1.9."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-057c0ef4ec012298d977a8dd","versionId":"1545995","versionStart":"2026-07-20","quote":"§4. Indien de karakteristieken van bestaande constructies of installaties, nodig voor het bepalen van het E-peil, niet gekend zijn of niet kunnen worden vastgesteld, dan wordt gerekend met een waarde bij ontstentenis bepaald volgens nadere specificaties van de minister."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-55c8933a5bc2911c750ed602","versionId":"1545995","versionStart":"2026-07-20","quote":"§3. In afwijking van § 1 wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3, en dat in totaal slechts 1 wooneenheid bevat, het E-peil berekend voor de volledige wooneenheid. In dat geval dient het gezamenlijk E-peil te voldoen aan de eis die in § 1 wordt opgelegd."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1fd55609c7df725d968b04","versionId":"1545996","versionStart":"2026-07-20","quote":"Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing."},{"id":"e20","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-50f1d13f5c564a434a8186e8","quote":"Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven."},{"id":"e21","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e24","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk."},{"id":"e27","sourceId":"flemish-energy-decree-2010","passageId":"p-cf2765246bd3fb9c534af65d","versionId":"1162354","versionStart":"2011-01-01","quote":"Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk."},{"id":"e28","sourceId":"flemish-energy-decree-2010","passageId":"p-5a74dbea2a485eff94d32ab1","versionId":"1308750","versionStart":"2017-03-01","quote":"§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw."},{"id":"e29","sourceId":"flemish-energy-decree-2010","passageId":"p-4d2b8480199f8060be72c62f","versionId":"1546001","versionStart":"2026-07-20","quote":"§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd."},{"id":"e30","sourceId":"flemish-energy-decree-2010","passageId":"p-80ccc87e7e40d5bfe47131c8","versionId":"1162357","versionStart":"2011-01-01","quote":"Voor gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën waarop de berekeningswijzen, vermeld in de bijlagen bij dit hoofdstuk, niet kunnen worden toegepast, kan een afwijking aangevraagd worden om te worden beoordeeld door middel van een alternatieve berekeningswijze, voor zover aangetoond kan worden dat de prestatieniveaus van het gebouw minstens gelijkwaardig zijn aan de eisen, vermeld in dit hoofdstuk."},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing."},{"id":"e32","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat."},{"id":"e33","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden."},{"id":"e34","sourceId":"flemish-energy-decree-2010","passageId":"p-83c75f079f03716c34475963","versionId":"1545995","versionStart":"2026-07-20","quote":"Als niet voldaan wordt aan de verplichtingen, vermeld in het eerste lid, wordt voor EPW- en EPN-eenheden die ingrijpend energetisch worden gerenoveerd en waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, het E-peil, vermeld in paragraaf 1 en 2/1, verstrengd met 10 percent. Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid."},{"id":"e35","sourceId":"flemish-energy-decree-2010","passageId":"p-395066559418d9b096c27d53","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"113° functiewijziging: de wijziging van de functie van een bestaand gebouw of een deel ervan, waarbij na de functiewijziging, in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen of de wijziging van industrie naar residentieel of niet-residentieel gebouw, als het geen ontmanteling betreft."},{"id":"e36","sourceId":"flemish-energy-decree-2010","passageId":"p-395066559418d9b096c27d53","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"111° ontmantelen : het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werken, groter is dan 3 000 m3, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving worden vervangen;"},{"id":"e37","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;"},{"id":"e38","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;"}],"actor":{"text":"The provision is impersonal: its object is the E-level of an EPW unit undergoing a major energy renovation. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification. In an agreement with a developer-client (promotor-bouwheer) to sell, build or convert a building, the promotor-bouwheer is always the declarant unless three conditions are met (§ 2; the conditions are not restated). A contractor or installer carries out the works, but neither provision names it as addressee unless it is itself the permit holder, notifier or promotor-bouwheer.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Renovate the EPW unit so that its E-level does not exceed the limit for the date of the file, in derogation from art. 9.1.15.","evidenceIds":["e1","e4","e5","e6"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first, fifth and sixth paragraphs): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification. A building in which people live, work, stay, are cared for and so on is always considered climate-conditioned, unless it is an industrial building or a non-residential farm building; a building for which it is not yet known at the notification or application whether it will be conditioned is also considered conditioned.","evidenceIds":["e7","e8","e9","e10"]},{"text":"An EPW unit: a unit of adjoining rooms in one building, subject to works of the same nature, designed or adapted for separate use, with a residential use and containing only one dwelling unit (art. 1.1.1, § 2, 40/2°).","evidenceIds":["e11"]},{"text":"A major energy renovation (ingrijpende energetische renovatie, art. 1.1.1, § 2, 50°): a change of use (functiewijziging, itself a defined term, see the next condition) with a protected volume over 800 m3, or a renovation in which at least the generators for a specific indoor climate are fully replaced and at least 75% of the existing and new separating structures that enclose the protected volume and border the outside are insulated, unless it is dismantling, partial rebuilding or rebuilding.","evidenceIds":["e12","e35"]},{"text":"Change of use (functiewijziging, art. 1.1.1, § 2, 113°) means only: changing the function of an existing building or part of it so that afterwards, unlike before, energy is used to obtain a specific indoor temperature; or changing from industry to a residential or non-residential building; provided it is not dismantling. Converting a non-industrial building in which energy was already used for a specific indoor temperature, for example heated offices into dwellings, is not a change of use in this sense, whatever its volume. Such works are a major energy renovation only if they meet the second limb (generators fully replaced and at least 75% of the separating structures insulated).","evidenceIds":["e35","e12"]},{"text":"The excluded works are defined terms too. Dismantling (ontmantelen, 111°): converting a building with a protected volume over 3,000 m3 before the works, keeping the load-bearing structure but replacing the indoor-climate installations and at least 75% of the separating structures that border the outside. Partial rebuilding (gedeeltelijke herbouw, 46/2°): a new building after demolition of part of an existing one, with a new part of more than 800 m3 protected volume or at least one dwelling unit, or a renovation in which at least 75% of the separating structures that enclose the total protected volume after the works and border the outside are new. Rebuilding (herbouw, 47/2°): a new building after complete demolition of an existing one.","evidenceIds":["e36","e37","e38"]},{"text":"The limit depends on the date of the notification or permit application: from 1 January 2015, from 1 January 2020 or from 1 January 2022.","evidenceIds":["e13","e14","e15"]},{"text":"The E-level is calculated under arts. 9.1.8 and 9.1.9 (art. 9.1.17, § 6). Where characteristics of existing constructions or installations needed for it are not known or cannot be established, a default value determined under specifications of the minister is used (§ 4).","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"Building that contains only one dwelling unit in total and is also extended, whether or not after demolition, by an additional protected volume over 800 m3: in derogation from § 1 the E-level is calculated for the whole dwelling unit, and that joint E-level must meet the § 1 limit (art. 9.1.17, § 3).","evidenceIds":["e18"]},{"text":"The EPB requirements of the chapter do not apply where, for a building with a protected volume under 3,000 m3, the involvement of an architect is not required at the permit application (art. 9.1.20, archived version from 20 July 2026). The repeal of its second paragraph by art. 36 of the Flemish government decree of 29 May 2026 applies only to files notified or applied for from 1 January 2027 (art. 68 of that decree); for earlier files the second paragraph still applies and its wording is not archived and is unknown.","evidenceIds":["e19","e20","e21"]},{"text":"They do not apply to buildings with a fixed-term environmental permit under art. 68, second paragraph, of the decree of 25 April 2014 whose total duration does not exceed two years (art. 9.1.21).","evidenceIds":["e22"]},{"text":"They do not apply to stand-alone buildings with a total useful floor area under 50 m2 (art. 9.1.22, archived version from 20 July 2026). For files before 1 January 2027 this sentence still carries the proviso ', tenzij het gebouw een zorgwoning bevat' (unless the building contains a care dwelling), so a small stand-alone building with a care dwelling is not excluded; art. 37 of the decree of 29 May 2026 removed the proviso only for later files.","evidenceIds":["e23","e24","e21"]},{"text":"No exemption under art. 9.1.27, § 1 for technical, functional or economic reasons is possible from an E-level requirement for new buildings or major energy renovations (second paragraph). On application by the EPB declarant to VEKA before the works start and within nine months after the permit or notification (art. 9.1.30, § 2), buildings for worship may be exempted from EPB requirements (art. 9.1.26) and a derogation may be asked for certain building parts (art. 9.1.28, § 1); whether the latter can affect an E-level limit is not stated.","evidenceIds":["e25","e26","e27","e28","e29"]},{"text":"On application, a building that uses innovative building concepts or technologies to which the calculation methods in the annexes cannot be applied may be assessed by an alternative calculation, if its performance is shown to be at least equivalent to the requirements of the chapter (art. 9.1.29).","evidenceIds":["e30"]}],"timing":[{"text":"The trigger is the date of the notification or of the permit application, not the date of the permit decision or of the works.","evidenceIds":["e13","e14","e15"]},{"text":"Permit modification (art. 9.1.1, second and third paragraphs): if a modification of an existing permit, requested before or during the works, extends the building with one or more EPB units, those units follow the EPB requirements in force at the modifying application; if a completely new permit is granted for the whole building, those in force at that last application apply; if the modification adds no EPB unit, those in force at the original application apply.","evidenceIds":["e31","e32"]},{"text":"Regularisation (art. 9.1.1, fourth paragraph): where the application regularises a building offence, the requirements that applied when the works concerned started apply.","evidenceIds":["e33"]}],"quantities":[{"text":"Maximum E-level: E90 for files from 1 January 2015; E70 for files from 1 January 2020; E60 for files from 1 January 2022.","evidenceIds":["e13","e4","e14","e5","e15","e6"]},{"text":"The limit is tightened by 10% and rounded up to the unit where the renewable-energy obligations of art. 9.1.17, § 5, first paragraph are not met, for files from 1 March 2017.","evidenceIds":["e34"]}],"limitations":["§ 1 gives only start dates. The three limits are read as successive: E90 for files from 1 January 2015 to 31 December 2019, E70 for files from 1 January 2020 to 31 December 2021, E60 for files from 1 January 2022; the text does not say this expressly.","The renewable-energy obligation whose breach tightens the limit is lk-70462f28-ab91-41af-a1cb-c044a60bae0c; the minimum generator efficiency for files from 1 January 2025 (§ 5/1) is lk-e2622962-72e8-4da8-9921-2a4aee713a81. The ventilation and U-value requirements of the same paragraph are separate records. The non-residential limits are in lk-0518e1b2-6775-45ab-9074-a2addf7558c1, which also states the joint E-level rule for a small non-residential unit in a residential building.","The calculation method (Annex V) and the minister's specifications for default values were not read for this record.","Art. 9.1.17 is archived only in its version from 20 July 2026. The decree of 29 May 2026 changes only § 6 of this article (its art. 35), so the wording quoted here does not come from that decree; earlier wordings were not read. The VEKA administrator-general may, on a reasoned request, also make art. 9.1.17 applicable to certain renovations that do not meet the definition (art. 9.1.15, stated in lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461).","The definitions of art. 1.1.1, § 2 are cited from the archived version of 20 July 2026, which ends on 31 December 2026; the archived version from 1 January 2027 repeats the definitions quoted here. Files with a trigger date before 20 July 2026 may fall under earlier definitions, which were not read.","Version dates are publisher metadata, not verified legal applicability. The authentic Belgian Official Gazette text and any amendment after the archive date were not read. The chapter exclusions are read as reaching this requirement because it is an EPB requirement of the same chapter; the articles do not list it expressly.","Sanctions, the EPB declaration procedure and general ministerial exemptions or derogations under art. 9.1.30, § 4 were not checked against this requirement and are not restated.","Not settled by the text: how \"unlike before\" (in tegenstelling tot voordien) in the definition of change of use applies to a building that had heating but was not heated for some time, or that art. 9.1.1 only deems to be climate-conditioned. How the 75% shares are measured is not stated either.","LR5 improvement 2026-12-24: added the defined meaning of change of use (art. 1.1.1, § 2, 113°) and of the excluded works dismantling (111°), partial rebuilding (46/2°) and rebuilding (47/2°), with links to their records.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e2"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."},{"type":"DEPENDS_ON","target":"lk-70462f28-ab91-41af-a1cb-c044a60bae0c","evidenceIds":["e34"],"note":"The 10% tightening applies when the renewable-energy obligation of art. 9.1.17, § 5, stated in the target, is not met."},{"type":"DEPENDS_ON","target":"lk-4926dc1c-3bdd-4522-be54-adc1f86d9737","evidenceIds":["e35"],"note":"The first limb of the definition of major energy renovation uses the defined term functiewijziging (113°), stated in the target."},{"type":"DEPENDS_ON","target":"lk-95b1a331-8136-49c8-bca6-7b067a928bc8","evidenceIds":["e36"],"note":"Dismantling (111°), stated in the target, is excluded from major energy renovation."},{"type":"DEPENDS_ON","target":"lk-00da8b81-5828-41d2-98c8-86870c5d83a1","evidenceIds":["e37"],"note":"Partial rebuilding (46/2°), stated in the target, is excluded from major energy renovation."},{"type":"DEPENDS_ON","target":"lk-a3bae6f3-d246-46a5-873f-639baf252f37","evidenceIds":["e38"],"note":"Rebuilding (47/2°), stated in the target, is excluded from major energy renovation."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-20","evidenceIds":["e1","e4","e5","e6","e11","e12","e13","e14","e15","e16","e17","e18","e19","e23","e29","e34","e35","e36","e37","e38"],"note":"Start of the archived Codex Vlaanderen versions of Energiebesluit arts. 9.1.17, 1.1.1, 9.1.20, 9.1.22 and 9.1.30, the latest version start among the quoted passages. The date is the one the Codex shows. The limits themselves name files from 1 January 2015, 2020 and 2022. Earlier versions, not archived, probably held the same rule, because the decree of 29 May 2026 changed only § 6 of art. 9.1.17. Which requirement applies to a building follows from the date of its notification or permit application, as the record says, not from this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. The archived version of Energiebesluit art. 1.1.1 ends on 31 December 2026 and the version from 1 January 2027 repeats the quoted definitions. Later amendments not checked. From 1 January 2027 the decree of 29 May 2026 changes details of the exclusions in arts. 9.1.20 and 9.1.22 for new files only (art. 68); the record already states this."},"verifiedOn":"2026-12-25"}}
```

## lk-f24dde27-b2f3-485e-b04c-d259ba9330a4

- inputSha256: `5dbbed5ff95453d3b5af5f06c353ce9f8bc5e323e462282c61d207b3d01b0c79`
- dependencyDigests: `{"lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8": "4603b51e84291c975c7e4053c7131d53a023b01c1572aae572efd6ba457a7589", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-ffbbea7a86eed6579fcb7ceb (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-8f669aa46c59c63588c9369e (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3ccc12d753f14c7c432aef10 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fbd49334d5f470d2e608348d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ebe74952adfbc4561d38629c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c1992596fd3afdf4ef136c4a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarem-ii-1995/p-c4c3a4e6ec867ac8165b6d9a (context), flemish-vlarem-ii-1995/p-f55d437c2e7c034ca9618721 (cited), flemish-vlarem-ii-1995/p-85f270c0bb172700c3389b8d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-e086ad7d2f50875e58b1e001 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-54afdf6cbd31b078ab35fcdd (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-761598e32351dbbea9415fbd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-117f60cb3c54c6c7fd4f83a3 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-e622d3a2a0cc2d4154132f49 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-0f9bf9d65cd5b346d3c802b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f24dde27-b2f3-485e-b04c-d259ba9330a4","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 12 (version from 3 November 2026): an operator of a rubric 61 installation for excavated soil (VLAREM II chapter 5.61) who does not keep the register of VLAREM II art. 5.61.2 § 4 (supply, storage place and removal of excavated soil), unless the permit provides otherwise, commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-8f669aa46c59c63588c9369e","versionStart":"2026-11-03","quote":"5.61.2, § 4 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd: 1° voor wat betreft de aanvoer: a) het volgnummer, de datum en het uur van de aanvoer van de uitgegraven bodem; b) de herkomst en oorsprong van de uitgegraven bodem; c) de vervoerder van de uitgegraven bodem; d) de hoeveelheid aangevoerde uitgegraven bodem; e) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aangevoerde uitgegraven bodem. 2° voor wat betreft de opslag: de plaats waar de geleverde partij opgeslagen ligt. 3° voor wat betreft de afvoer: a) de bestemming van de uitgegraven bodem; b) de vervoerder van de uitgegraven bodem; c) de hoeveelheid aangevoerde uitgegraven bodem;"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"ART 12. (vanaf 2026-11-03)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f55d437c2e7c034ca9618721","versionStart":"2019-04-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-54afdf6cbd31b078ab35fcdd","versionStart":"2026-11-03","quote":"In artikel 12 van bijlage 1 bij hetzelfde besluit worden in de tabel de volgende wijzigingen aangebracht:"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-e622d3a2a0cc2d4154132f49","versionStart":"2026-04-01","quote":"5.61.2, § 4 | Tenzij anders vermeld in de omgevingsvergunning"}],"actor":{"text":"The operator (exploitant) of an installation classified under rubric 61 of the classification list (VLAREM II chapter 5.61, art. 5.61.1 § 1).","evidenceIds":["e1","e6"]},"action":{"text":"Not keeping a register that records at least: for each supply, sequence number, date and hour, provenance and origin, carrier, quantity and remarks including refused soil; for storage, the place where the batch lies; for removal, destination, carrier and the quantity item c), is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The installation is classified under rubric 61 (scope of chapter 5.61, art. 5.61.1 § 1).","evidenceIds":["e6"]}],"exceptions":[{"text":"The register duty applies unless the environmental permit for the classified installation states otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Annex 1, art. 12 in the version from 3 November 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","Item 3° c) under 'afvoer' (removal) reads literally 'de hoeveelheid aangevoerde uitgegraven bodem' (quantity of supplied excavated soil), in the annex row and in VLAREM II art. 5.61.2 § 4 as archived; reading it as the quantity removed is an interpretation of an apparent drafting error, not the text. The substantive register duty and its version history are in lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8.","VLAREM II art. 5.61.1 § 2: chapter 5.61 applies without prejudice to the Soil Decree of 27 October 2006. A construction company is concerned only if it operates such an installation; a company that only sends soil to one is not the register keeper. Ordinary site soil movement (technical report, soil management report, traceability) falls under Soil Decree chapter XIII and VLAREBO, not under this row.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 12, in the version headed '(vanaf 2026-11-03)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified. The rows quoted are identical in the earlier version headed '(vanaf 2026-04-01)' of the same annex article.","LR5 improvement 2026-12-16: split from the compound record lk-68532ae2-f87b-4772-83f3-af4d88051f39, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREM II art. 5.61.2 § 4 register of an intermediate storage installation for excavated soil (rubric 61). Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-68532ae2-f87b-4772-83f3-af4d88051f39","evidenceIds":["e1"],"note":"Atomic successor: VLAREM II art. 5.61.2 § 4 register of an intermediate storage installation for excavated soil (rubric 61)."},{"type":"DEPENDS_ON","target":"lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8","evidenceIds":["e1"],"note":"Substantive register duty of VLAREM II art. 5.61.2 § 4 that the annex row lists."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e7","e8","e9","e10"],"note":"Start of the version of Annex 1, Art. 12 that this record quotes: Arts. 49 and 76, 2° of the decree of 1 October 2026 changed that article from 3 November 2026. The change did not touch the row on VLAREM II Art. 5.61.2, § 4. The archive shows the same row in the version from 1 April 2026, the day on which the enforcement decree and the quoted fine started, so the infringement most likely applied in the same words from that day. The register duty itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f970e550-2c07-4677-98cf-aec49f1adb0b

- inputSha256: `b2ec99bfd9552b9b31475f03eeb0765e1149b4c8fe0681bbab0c427456ef2e3e`
- dependencyDigests: `{"lk-00da8b81-5828-41d2-98c8-86870c5d83a1": "7c3d971393e40d99c01c187327779bb084a11da420163d8a687089b4b2a95f3b", "lk-4926dc1c-3bdd-4522-be54-adc1f86d9737": "453c5c41207dfd3c461fd660a29530b572a26d56e2c7e5befaa52f081fe2af79", "lk-95b1a331-8136-49c8-bca6-7b067a928bc8": "d40e71ccb6b7e19009924bd4008d89d3e41b28e69f0ee5a2cfd314b2e7236d09", "lk-a3bae6f3-d246-46a5-873f-639baf252f37": "55ea5ff1c384cb286101fdda9bd11ff40efe7c1518174adc1e3acbd049557609", "lk-f4973d45-4205-449f-89b7-24f68ba81717": "3cf3ad5643e5f99cf64261f513aa63a46c392aa2a2b220cac2a26e79c528cb5c"}`
- passages: flemish-energy-decree-2010/p-35a41aeef010376e9193425a (context), flemish-energy-decree-2010/p-08a8560d341315166bbe3d52 (cited), flemish-energy-decree-2010/p-6dacdbcb13c083f40cd39c3c (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (cited), flemish-energy-decree-2009/p-da7b2b1d538e7eaf6bd0d364 (context), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (cited), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (context), flemish-energy-decree-2010/p-ad17608588f98200dec12b48 (context), flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (cited), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-decree-2010/p-b6cd7c0ea2d36f673e89d5a2 (context), flemish-energy-decree-2010/p-ff24193cf788fabd82865975 (cited), flemish-energy-decree-2010/p-08476a34aa176a35857a5ab4 (context), flemish-energy-decree-2010/p-577bf33b0b25028b2d020d23 (context), flemish-energy-decree-2010/p-5a74dbea2a485eff94d32ab1 (cited), flemish-energy-decree-2010/p-12aec8aba4894187a72b6cd8 (context), flemish-energy-decree-2010/p-23c7b2d77e1ac0110ea41e08 (context), flemish-energy-decree-2010/p-cf2765246bd3fb9c534af65d (cited), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (context), flemish-energy-decree-2010/p-a608cd1935b58eeecdf85ab5 (context), flemish-energy-decree-2010/p-4d2b8480199f8060be72c62f (cited), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context), flemish-energy-decree-2010/p-7896c212c9d2a41d7f633c65 (cited), flemish-energy-decree-2010/p-395066559418d9b096c27d53 (cited), flemish-energy-decree-2010/p-152f4671f4746db56f0da591 (context), flemish-energy-decree-2010/p-2ef28a7bf54b006eec38006f (context), flemish-energy-decree-2010/p-529d425bbe28251596643a74 (cited), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context), flemish-energy-decree-2009/p-b0446014140a71b8450e00f3 (context), flemish-energy-decree-2009/p-b711e41ae1517a940d4c4f17 (cited), flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f970e550-2c07-4677-98cf-aec49f1adb0b","kind":"obligation","title":"Energiebesluit art. 9.1.17, § 1, c) (version from 20 July 2026): in a major energy renovation of an EPW (residential) unit in a file from 1 January 2015, new, renewed and post-insulated building components meet the maximum thermal transmittance of Annex VII","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"§1. Bij de ingrijpende energetische renovatie van een EPW-eenheid gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend. Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-13a618f326bae84e2b8c23e0","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"1° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015:"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"2° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020:"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"3° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022:"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1fd55609c7df725d968b04","versionId":"1545996","versionStart":"2026-07-20","quote":"Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing."},{"id":"e15","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-50f1d13f5c564a434a8186e8","quote":"Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven."},{"id":"e16","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e19","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-5a74dbea2a485eff94d32ab1","versionId":"1308750","versionStart":"2017-03-01","quote":"§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-cf2765246bd3fb9c534af65d","versionId":"1162354","versionStart":"2011-01-01","quote":"Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-4d2b8480199f8060be72c62f","versionId":"1546001","versionStart":"2026-07-20","quote":"§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat."},{"id":"e27","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden."},{"id":"e28","sourceId":"flemish-energy-decree-2010","passageId":"p-395066559418d9b096c27d53","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"113° functiewijziging: de wijziging van de functie van een bestaand gebouw of een deel ervan, waarbij na de functiewijziging, in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen of de wijziging van industrie naar residentieel of niet-residentieel gebouw, als het geen ontmanteling betreft."},{"id":"e29","sourceId":"flemish-energy-decree-2010","passageId":"p-395066559418d9b096c27d53","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"111° ontmantelen : het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werken, groter is dan 3 000 m3, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving worden vervangen;"},{"id":"e30","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;"},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;"},{"id":"e32","sourceId":"flemish-energy-decree-2010","passageId":"p-7896c212c9d2a41d7f633c65","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"104/1° vernieuwd constructieonderdeel : het constructieonderdeel waarvan de bestaande dragende structuur geheel of gedeeltelijk wordt vervangen;"},{"id":"e33","sourceId":"flemish-energy-decree-2010","passageId":"p-529d425bbe28251596643a74","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"68/1° Na-isoleren : het aanbrengen van isolatiemateriaal aan de buitenzijde van, de binnenzijde van of tussen de bestaande scheidingsconstructie die het beschermd volume omhult;"},{"id":"e34","sourceId":"flemish-energy-decree-2009","passageId":"p-b711e41ae1517a940d4c4f17","versionId":"1312295","versionStart":"2017-03-30","quote":"Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn."}],"actor":{"text":"The provision is impersonal: its object is the new, renewed and post-insulated building components of the renovated EPW unit. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification. In an agreement with a developer-client (promotor-bouwheer) to sell, build or convert a building, the promotor-bouwheer is always the declarant unless three conditions are met (§ 2; the conditions are not restated). A contractor or installer carries out the works, but neither provision names it as addressee unless it is itself the permit holder, notifier or promotor-bouwheer.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Make new, renewed and post-insulated building components meet the maximum thermal transmittance (U-value) in Annex VII.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first, fifth and sixth paragraphs): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification. A building in which people live, work, stay, are cared for and so on is always considered climate-conditioned, unless it is an industrial building or a non-residential farm building; a building for which it is not yet known at the notification or application whether it will be conditioned is also considered conditioned.","evidenceIds":["e5","e6","e7","e8"]},{"text":"An EPW unit: a unit of adjoining rooms in one building, subject to works of the same nature, designed or adapted for separate use, with a residential use and containing only one dwelling unit (art. 1.1.1, § 2, 40/2°).","evidenceIds":["e9"]},{"text":"A major energy renovation (ingrijpende energetische renovatie, art. 1.1.1, § 2, 50°): a change of use (functiewijziging, itself a defined term, see the next condition) with a protected volume over 800 m3, or a renovation in which at least the generators for a specific indoor climate are fully replaced and at least 75% of the existing and new separating structures that enclose the protected volume and border the outside are insulated, unless it is dismantling, partial rebuilding or rebuilding.","evidenceIds":["e10","e28"]},{"text":"Change of use (functiewijziging, art. 1.1.1, § 2, 113°) means only: changing the function of an existing building or part of it so that afterwards, unlike before, energy is used to obtain a specific indoor temperature; or changing from industry to a residential or non-residential building; provided it is not dismantling. Converting a non-industrial building in which energy was already used for a specific indoor temperature, for example heated offices into dwellings, is not a change of use in this sense, whatever its volume. Such works are a major energy renovation only if they meet the second limb (generators fully replaced and at least 75% of the separating structures insulated).","evidenceIds":["e28","e10"]},{"text":"The excluded works are defined terms too. Dismantling (ontmantelen, 111°): converting a building with a protected volume over 3,000 m3 before the works, keeping the load-bearing structure but replacing the indoor-climate installations and at least 75% of the separating structures that border the outside. Partial rebuilding (gedeeltelijke herbouw, 46/2°): a new building after demolition of part of an existing one, with a new part of more than 800 m3 protected volume or at least one dwelling unit, or a renovation in which at least 75% of the separating structures that enclose the total protected volume after the works and border the outside are new. Rebuilding (herbouw, 47/2°): a new building after complete demolition of an existing one.","evidenceIds":["e29","e30","e31"]},{"text":"Two of the component terms are defined. A renewed component (vernieuwd constructieonderdeel, art. 1.1.1, § 2, 104/1°) is one whose existing load-bearing structure is wholly or partly replaced. New tiles on a roof or new cladding on a facade whose load-bearing structure stays untouched therefore do not by themselves make it a renewed component. Post-insulating (na-isoleren, 68/1°) is applying insulation material on the outside of, on the inside of or within the existing separating structure that encloses the protected volume; it needs no change to the load-bearing structure.","evidenceIds":["e32","e33","e2"]},{"text":"Where EPB requirements apply to a building, they apply to all works, acts and changes carried out on it, also those that need no permit themselves (Energy Decree art. 11.1.1, § 1, fourth paragraph).","evidenceIds":["e34"]},{"text":"Notified or applied for from 1 January 2015. The requirement is repeated in the same words for files from 1 January 2020 and from 1 January 2022.","evidenceIds":["e11","e12","e13"]}],"exceptions":[{"text":"The EPB requirements of the chapter do not apply where, for a building with a protected volume under 3,000 m3, the involvement of an architect is not required at the permit application (art. 9.1.20, archived version from 20 July 2026). The repeal of its second paragraph by art. 36 of the Flemish government decree of 29 May 2026 applies only to files notified or applied for from 1 January 2027 (art. 68 of that decree); for earlier files the second paragraph still applies and its wording is not archived and is unknown.","evidenceIds":["e14","e15","e16"]},{"text":"They do not apply to buildings with a fixed-term environmental permit under art. 68, second paragraph, of the decree of 25 April 2014 whose total duration does not exceed two years (art. 9.1.21).","evidenceIds":["e17"]},{"text":"They do not apply to stand-alone buildings with a total useful floor area under 50 m2 (art. 9.1.22, archived version from 20 July 2026). For files before 1 January 2027 this sentence still carries the proviso ', tenzij het gebouw een zorgwoning bevat' (unless the building contains a care dwelling), so a small stand-alone building with a care dwelling is not excluded; art. 37 of the decree of 29 May 2026 removed the proviso only for later files.","evidenceIds":["e18","e19","e16"]},{"text":"On application, not automatically: exemption from one or more EPB requirements that cannot be met for technical, functional or economic reasons (art. 9.1.27, § 1; not from E-level requirements in new buildings or major energy renovations), a derogation for certain building parts (art. 9.1.28, § 1) and an exemption for buildings used for worship and religious activities that do not fall under art. 9.1.23, which covers protected monuments and existing buildings in a protected landscape, townscape or village view (art. 9.1.26). The EPB declarant applies to VEKA before the works start and no later than nine months after the permit is granted or the notification is filed (art. 9.1.30, § 2).","evidenceIds":["e20","e21","e22","e23","e24"]}],"timing":[{"text":"The trigger is the date of the notification or of the permit application, not the date of the permit decision or of the works.","evidenceIds":["e11","e12","e13"]},{"text":"Permit modification (art. 9.1.1, second and third paragraphs): if a modification of an existing permit, requested before or during the works, extends the building with one or more EPB units, those units follow the EPB requirements in force at the modifying application; if a completely new permit is granted for the whole building, those in force at that last application apply; if the modification adds no EPB unit, those in force at the original application apply.","evidenceIds":["e25","e26"]},{"text":"Regularisation (art. 9.1.1, fourth paragraph): where the application regularises a building offence, the requirements that applied when the works concerned started apply.","evidenceIds":["e27"]}],"limitations":["The archived Codex item for Annex VII holds only a link to the Gazette and the text of later amendments; the tables of maximum U-values are not archived, were not read and are unknown here. No U-value is stated. A separate table of maximum U-values applies to files from 1 January 2019 (Flemish government decree of 30 November 2018); that table is not archived either. Footnote 13, added by the same decree, excepts existing walls when a large new part is added to an existing building (protected volume over 800 m3, or at least one dwelling unit) or in a partial rebuilding; it is archived without the table rows it belongs to and was not applied.","Item c) names only the maximum thermal transmittance; the minimum thermal resistance that art. 9.1.15, 1° mentions as an alternative is not named here.","The parallel rule for non-residential units is lk-d182e25c-1905-47a2-a28b-f9b7dea72e5a.","The heritage exemptions of arts. 9.1.23 and 9.1.24 derogate from art. 9.1.15; whether they reach art. 9.1.17 is not stated.","Art. 9.1.17 is archived only in its version from 20 July 2026. The decree of 29 May 2026 changes only § 6 of this article (its art. 35), so the wording quoted here does not come from that decree; earlier wordings were not read. The VEKA administrator-general may, on a reasoned request, also make art. 9.1.17 applicable to certain renovations that do not meet the definition (art. 9.1.15, stated in lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461).","The definitions of art. 1.1.1, § 2 are cited from the archived version of 20 July 2026, which ends on 31 December 2026; the archived version from 1 January 2027 repeats the definitions quoted here. Files with a trigger date before 20 July 2026 may fall under earlier definitions, which were not read.","Version dates are publisher metadata, not verified legal applicability. The authentic Belgian Official Gazette text and any amendment after the archive date were not read. The chapter exclusions are read as reaching this requirement because it is an EPB requirement of the same chapter; the articles do not list it expressly.","Sanctions, the EPB declaration procedure and general ministerial exemptions or derogations under art. 9.1.30, § 4 were not checked against this requirement and are not restated. The derogation for innovative concepts (art. 9.1.29) was not checked either.","Not settled by the text: how \"unlike before\" (in tegenstelling tot voordien) in the definition of change of use applies to a building that had heating but was not heated for some time, or that art. 9.1.1 only deems to be climate-conditioned. How the 75% shares are measured is not stated either.","LR5 improvement 2026-12-24: added the defined meaning of change of use (art. 1.1.1, § 2, 113°) and of the excluded works dismantling (111°), partial rebuilding (46/2°) and rebuilding (47/2°), with links to their records.","No definition of a 'new' component (nieuw constructieonderdeel) was found in art. 1.1.1 of the Energiebesluit or art. 1.1.3 of the Energy Decree. When a replaced part, such as a window, counts as new rather than renewed is not settled by the texts read.","LR5 improvement 2026-12-24 (second): added the defined meaning of renewed component (art. 1.1.1, § 2, 104/1°) and post-insulating (68/1°), the rule that EPB requirements cover all works on the building, the Annex VII table from 1 January 2019 with footnote 13, and the limit on the exemption for worship buildings.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e3"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."},{"type":"DEPENDS_ON","target":"lk-4926dc1c-3bdd-4522-be54-adc1f86d9737","evidenceIds":["e28"],"note":"The first limb of the definition of major energy renovation uses the defined term functiewijziging (113°), stated in the target."},{"type":"DEPENDS_ON","target":"lk-95b1a331-8136-49c8-bca6-7b067a928bc8","evidenceIds":["e29"],"note":"Dismantling (111°), stated in the target, is excluded from major energy renovation."},{"type":"DEPENDS_ON","target":"lk-00da8b81-5828-41d2-98c8-86870c5d83a1","evidenceIds":["e30"],"note":"Partial rebuilding (46/2°), stated in the target, is excluded from major energy renovation."},{"type":"DEPENDS_ON","target":"lk-a3bae6f3-d246-46a5-873f-639baf252f37","evidenceIds":["e31"],"note":"Rebuilding (47/2°), stated in the target, is excluded from major energy renovation."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-20","evidenceIds":["e1","e2","e9","e10","e11","e12","e13","e14","e18","e24","e28","e29","e30","e31","e32","e33"],"note":"Start of the archived Codex Vlaanderen versions of Energiebesluit arts. 9.1.17, 1.1.1, 9.1.20, 9.1.22 and 9.1.30, the latest version start among the quoted passages. The date is the one the Codex shows. The requirement itself names files from 1 January 2015, 2020 and 2022. The tables of Annex VII are not archived, so nothing is said about when their values started. Earlier versions, not archived, probably held the same rule, because the decree of 29 May 2026 changed only § 6 of art. 9.1.17. Which requirement applies to a building follows from the date of its notification or permit application, as the record says, not from this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. The archived version of Energiebesluit art. 1.1.1 ends on 31 December 2026 and the version from 1 January 2027 repeats the quoted definitions. Later amendments not checked. From 1 January 2027 the decree of 29 May 2026 changes details of the exclusions in arts. 9.1.20 and 9.1.22 for new files only (art. 68); the record already states this."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-accessibility-decree-2009 p-96a3e864a565cd357fe57997 (context by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Afdeling V. Bepalingen met betrekking tot parkeerplaatsen (... - ...)
```

### flemish-accessibility-decree-2009 p-cd89831c7a5d3ec638ce1d2c (cited by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Artikel 27. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21.
Inhoud
Als een constructie beschikt over één tot en met honderd eigen parkeerplaatsen, moet minstens zes procent van het totale aantal parkeerplaatsen, en minstens één parkeerplaats, een aangepaste parkeerplaats zijn. Vanaf vijf tot en met honderd eigen parkeerplaatsen, moeten de aangepaste parkeerplaatsen ook voorbehouden parkeerplaatsen zijn.
Als een constructie beschikt over meer dan honderd eigen parkeerplaatsen, moet bovendien per extra schijf van vijftig parkeerplaatsen, telkens één parkeerplaats een aangepaste en voorbehouden parkeerplaats zijn.
Als het totale aantal nieuw aan te leggen parkeerplaatsen minder bedraagt dan zes procent van het totale aantal parkeerplaatsen, beperkt de verplichting van het eerste en het tweede lid zich tot de nieuw aan te leggen parkeerplaatsen.
Een aangepaste parkeerplaats voldoet aan de volgende normen :
1° ze bevindt zich zo dicht mogelijk bij de toegankelijke ingang van de constructie of bij de voetgangersuitgang van de parkeervoorziening;
2° bij dwarsparkeren en schuinparkeren bedraagt de breedte van de aangepaste parkeerplaats minstens 350 cm en bij langsparkeren bedraagt de lengte van de aangepaste parkeerplaats minstens 600 cm;
3° het oppervlak van de aangepaste parkeerplaats helt niet meer dan twee procent.
Om als voorbehouden parkeerplaats in aanmerking te komen, moet een parkeerplaats aan de bepalingen van de derde alinea voldoen en voorbehouden worden voor personen met een handicap, conform het koninklijk besluit houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg van 1 december 1975, en aangegeven volgens de bepalingen van het voormelde koninklijk besluit en het ministerieel besluit van 11 oktober 1976 waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald.
```

### flemish-accessibility-decree-2009 p-bec8aba7c02d88314b89a6c2 (context by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Afdeling VI. Bepalingen met betrekking tot vaste inrichtingselementen (... - ...)
```

### flemish-accessibility-amendment-decree-2011-02-18 p-45938b6880e000dde2527907 (context by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Artikel 25 van hetzelfde besluit wordt vervangen door wat volgt :
Art. 25. Bij een manueel te bedienen deur, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet naast de krukzijde voor een vrije en vlakke wand- en vloerbreedte worden gezorgd, met een ruwbouwmaat van minstens 45 cm, zodat na de afwerking een vrije en vlakke wand- en vloerbreedte van minstens 50 cm gegarandeerd wordt.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-d67f15a0aea1c61bae839947 (cited by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
In artikel 27 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° tussen het tweede en het derde lid wordt een lid ingevoegd, dat luidt als volgt :
« Als het totale aantal nieuw aan te leggen parkeerplaatsen minder bedraagt dan zes procent van het totale aantal parkeerplaatsen, beperkt de verplichting van het eerste en het tweede lid zich tot de nieuw aan te leggen parkeerplaatsen. »;
2° in het bestaande derde lid, dat het vierde lid wordt, wordt punt 2° vervangen door wat volgt :
« 2° bij dwarsparkeren en schuinparkeren bedraagt de breedte van de aangepaste parkeerplaats minstens 350 cm en bij langsparkeren bedraagt de lengte van de aangepaste parkeerplaats minstens 600 cm; »;
3° het bestaande vierde lid, dat het vijfde lid wordt, wordt vervangen door wat volgt :
« Om als voorbehouden parkeerplaats in aanmerking te komen, moet een parkeerplaats aan de bepalingen van de derde alinea voldoen en voorbehouden worden voor personen met een handicap, conform het koninklijk besluit houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg van 1 december 1975, en aangegeven volgens de bepalingen van het voormelde koninklijk besluit en het ministerieel besluit van 11 oktober 1976 waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-b3e457850a6ec730829ca7a9 (context by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
In artikel 28, tweede lid, van hetzelfde besluit worden de woorden « een element » vervangen door de woorden « alle elementen ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-91aeb26acb5764c0bdb2c0e6 (context by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
In hoofdstuk IV van hetzelfde besluit wordt een artikel 37/1 ingevoegd, dat luidt als volgt :
Art. 37/1. De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-61f19299a479d57c05e657b9 (cited by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-31127e0a193f59980d01f5bc (context by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het gelijkekansenbeleid zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-accessibility-decree-2009 p-d3addee55da6604a26ccab62 (context by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Relaties
```

### flemish-accessibility-decree-2009 p-b702147b31d2a3dcc9d95d9f (cited by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Relaties naar documenten
Type Datum Opschrift Datum BS Pagina BS
Gewijzigd bij 04/12/2009 Besluit van de Vlaamse Regering houdende wijziging van de benaming van het agentschap Ruimtelijke Ordening en Onroerend Erfgoed in het agentschap Ruimte en Erfgoed 11/01/2010 833
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744
Gewijzigd bij 10/06/2011 Besluit van de Vlaamse Regering houdende wijziging van diverse besluiten wat betreft de wijziging van de benaming van het Agentschap Ruimte en Erfgoed in het Agentschap Ruimtelijke Ordening en bijkomende taken voor het Vlaams Instituut voor het Onroerend Erfgoed 02/08/2011 44040
Gewijzigd bij 16/05/2014 Besluit van de Vlaamse Regering betreffende de uitvoering van het Onroerenderfgoeddecreet van 12 juli 2013 (citeeropschrift: "het Onroerenderfgoedbesluit van 16 mei 2014") 27/10/2014 82555
Gewijzigd bij 24/02/2017 Besluit van de Vlaamse Regering tot wijziging van diverse besluiten, wat betreft het beleidsdomein Omgeving 28/03/2017 40136
Gewijzigd bij 12/05/2023 Besluit van de Vlaamse Regering tot vaststelling van een gewestelijke stedenbouwkundige verordening voor publiciteitsinrichtingen, tot wijziging van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening inzake toegankelijkheid en het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is en tot opheffing van diverse besluiten (citeeropschrift: "de Publiciteitsverordening van 12 mei 2023") 10/10/2023 85264
Zie ook 15/05/2009 Gecodificeerd Decreet Vlaamse Codex Ruimtelijke Ordening [citeeropschrift: "Vlaamse Codex Ruimtelijke Ordening", afgekort "VCRO"] 20/08/2009 54890
Wijzigt 28/05/2004 Besluit van de Vlaamse Regering betreffende de dossiersamenstelling van de aanvraag voor een stedenbouwkundige vergunning 26/11/2004 78139
Heft op 09/05/1977 Koninklijk Besluit genomen in uitvoering van de wet van 17 juli 1975 betreffende de toegang van gehandicapten tot gebouwen toegankelijk voor het publiek 08/06/1977 7650
```

### flemish-accessibility-decree-2009 p-aefc788aa1169633469b1af4 (context by lk-03602093-9e55-432b-bfdd-4915c72ddc66)

```text
Inhoud
( ... - ... )
VERSLAG AAN DE VLAAMSE REGERING
De viceminister-president van de Vlaamse Regering en Vlaamse minister van Financiën en Begroting en Ruimtelijke Ordening en de Vlaamse minister van Mobiliteit, Sociale Economie en Gelijke Kansen
1. Situering
Voor personen met een beperking - men denke daarbij aan personen met een handicap, maar evengoed aan ouderen, papa's of mama's met een buggy, iemand wiens arm in de gips zit, ... - is het essentieel dat onze bebouwde leefomgeving bereikbaar, betreedbaar en bruikbaar is, of m.a.w. toegankelijk'. Alleen een dergelijke toegankelijke leefomgeving garandeert het recht om autonoom en op een gelijkwaardige manier te kunnen deelnemen aan het maatschappelijke leven, of het nu gaat om werk, onderwijs, culturele activiteiten,...
De architectuur van een gebouw heeft een doorslaggevende impact op de toegankelijkheid ervan. Daarom moet al in het stadium van het ontwerpen van een gebouw rekening gehouden worden met de toegankelijkheidsaspecten.
Vlaanderen is de enige regio in België waar nog gewerkt wordt met de federale wet van 17 juli 1975 betreffende de toegang van gehandicapten tot gebouwen toegankelijk voor het publiek. Vooral bij gebrek aan sanctionering en controle bleef deze wet tot op heden in hoge mate dode letter. Daarenboven dringt een actualisering van de normen uit deze wet zich op, gezien de techniek sindsdien niet heeft stilgestaan zodat bijvoorbeeld de erin gestipuleerde afmetingen niet meer afgestemd zijn op o.a. de nieuwste modellen van rolstoelen.
Met het decreet van 18 mei 1999 houdende de organisatie van de ruimtelijke ordening werd een eerste stap gezet in een betere integratie van de toegankelijkheidsregelgeving in de wetgeving op de ruimtelijke ordening. Artikel 54 van dit decreet voorziet immers dat de toegankelijkheid van publieke gebouwen geregeld kan worden in een stedenbouwkundige verordening, waardoor, in tegenstelling tot de wet van 1975, een betere sanctionering en controle gegarandeerd kan worden. Artikel 100, § 4 bepaalt, naar analogie met de wet van 1975, dat een stedenbouwkundige vergunning geweigerd dient te worden indien niet voldaan is aan de regels inzake toegankelijkheid. Het wijzigingsdecreet ruimtelijke ordening, dat in het Vlaams Parlement behandeld wordt voorziet een gelijkaardige regeling in artikel 123 : « De stedenbouwkundige vergunning voor de handelingen, vermeld in artikel 93, 1°, 6°, 7° en 8°, wordt niet verleend wanneer niet is voldaan aan de bij of krachtens de wet of het decreet gestelde regelen betreffende toegang van personen met een functiebeperking tot openbare wegen en tot voor het publiek toegankelijke onroerende goederen. »
Dit wijzigingsdecreet voorziet ook in de opheffing van de wet van 17 juli 1975, vanaf de inwerkingtreding van deze verordening.
In deze context is het tenslotte niet onbelangrijk dat België op 30 maart 2007 de Conventie van de Verenigde Naties met betrekking tot de rechten van personen met een handicap heeft ondertekend, dat de verdragsluitende staten o.a. verplicht om de nodige maatregelen te nemen om minimale standaardregels en richtlijnen inzake de toegankelijkheid van diensten en voorzieningen, toegankelijk voor het publiek, te ontwikkelen, te promoten en op naleving te controleren.
2. Artikelsgewijze toelichting
```

### brussels-waste-ordinance-2012 p-1509816b02c0e7639468ea47 (context by lk-1f159ee0-f26e-41c4-b7f9-672e60b9570d)

```text
Art. 21.§ 1. De activiteiten ter voorbereiding van hergebruik, de nuttige toepassing van afvalstoffen door recycling en hergebruik worden aangemoedigd.
§ 2. [1 Hiertoe treft de Regering alle nodige maatregelen om met name :]1
1° [1 het opzetten en ondersteunen van netwerken voor voorbereiding voor hergebruik en reparatie aan te moedigen, inclusief voor elektrische en elektronische apparatuur, textiel en meubelen, alsmede verpakkingen, bouwmaterialen en -producten, door met name onder de door haar vastgestelde voorwaarden subsidies toe te kennen aan actoren die in deze sector actief zijn en door het vergemakkelijken, wanneer dat verenigbaar is met correct afvalbeheer, van de toegang van deze netwerken tot door inzamelingsregelingen of -installaties gehouden afval dat kan worden voorbereid voor hergebruik maar niet bestemd is voor voorbereiding voor hergebruik door diezelfde regelingen of installaties ;]1
2° economische instrumenten en aanbestedingscriteria te gebruiken, zoals de opname, in de bestekken van het bestuur, de instellingen van openbaar nut van het Brussels Hoofdstedelijk Gewest en de lokale besturen, van bepalingen [1 ter stimulering]1 om bestanddelen te hergebruiken, bijproducten of stoffen te gebruiken afkomstig van recycling of andere vormen van nuttige toepassing;
[1 3° de uitvoering van de maatregelen inzake hergebruik te monitoren en te evalueren door het hergebruik te meten ;
4° de ontwikkeling van de activiteiten van bedrijven en verenigingen uit de sociale economie die zich bezighouden met het inzamelen, sorteren, hergebruiken, recyclen en nuttig toepassen van afval specifiek te bevorderen.]1
§ 3. De aan de erkende ondernemingen voor hergebruik toevertrouwde opdracht is een opdracht van algemeen nut.
[1 § 4. De Regering neemt maatregelen ter bevordering van selectieve sloop om de verwijdering en veilige verwerking van gevaarlijke stoffen mogelijk te maken en hergebruik, voorbereiding voor hergebruik, en recycling van hoge kwaliteit door middel van selectieve verwijdering van materialen te faciliteren, en ter bevordering van het opzetten van sorteersystemen voor bouw- en sloopafval voor ten minste het volgende : hout, minerale bestanddelen (beton, bakstenen, tegels en keramische producten, stenen), metaal, glas, plastic en pleister.]1
----------
(1)<ORD 2021-05-06/01, art. 12, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-fd7c30be8f72a9d94e4aa726 (cited by lk-1f159ee0-f26e-41c4-b7f9-672e60b9570d)

```text
Art. 22.§ 1. Onverminderd paragraaf 2 bepaalt de Regering de doelstellingen inzake de streefcijfers op het vlak van voorbereiding voor hergebruik, recycling en elke andere vorm van nuttige toepassing. De doelstellingen kunnen voor sommige categorieën van afvalstoffen verduidelijkt worden.
§ 2. Vanaf 2020 moeten de voorbereiding voor hergebruik en recycling van afvalstoffen, zoals ten minste papier, karton, metaal, plastic en glas uit [1 huishoudelijk afval]1, minimum in totaal 50 gewichtsprocent bereiken.
Vanaf 2020 moeten de voorbereiding voor hergebruik, recycling en andere nuttige toepassingen van materiaal, met inbegrip van opvulactiviteiten waarbij afval ter vervanging van ander materiaal gebruikt wordt, van niet-gevaarlijk bouw- en sloopafval met uitzondering van in de natuur voorkomende materialen zoals omschreven in categorie 17 05 04 van de lijst van afvalstoffen zoals bedoeld in artikel 10, een minimum van 70 % in gewicht bereiken.
De Regering is ertoe gemachtigd de nodige maatregelen te treffen om de in alinea's 1 en 2 beschreven doelstellingen te verwezenlijken.
[1 § 3. Vanaf 2025 wordt de voorbereiding voor hergebruik en de recycling van stedelijk afval verhoogd tot minimaal 55 gewichtsprocent.
Vanaf 2030 wordt de voorbereiding voor hergebruik en de recycling van stedelijk afval verhoogd tot minimaal 60 gewichtsprocent.
Vanaf 2035 wordt de voorbereiding voor hergebruik en de recycling van stedelijk afval verhoogd tot minimaal 65 gewichtsprocent.
§ 4. De voorschriften inzake de berekening van de mate waarin de doelstellingen van de paragrafen 2 en 3 verwezenlijkt zijn, zijn opgenomen in bijlage 6.
§ 5. De Regering zet een doeltreffend systeem op voor de kwaliteitscontrole en traceerbaarheid van stedelijk afval om te waarborgen dat aan de voorwaarden van paragraaf 1, punt c), en paragraaf 2 van bijlage 6 wordt voldaan. Om de betrouwbaarheid en nauwkeurigheid van de verzamelde gegevens over gerecycleerd afval te verzekeren, kan het systeem bestaan uit elektronische registers, technische specificaties voor de kwaliteitseisen voor gesorteerd afval of gemiddelde verliespercentages voor gesorteerd afval voor verschillende soorten afval en afvalbeheerpraktijken. Gemiddelde verliespercentages mogen alleen worden gebruikt wanneer er niet op een andere wijze betrouwbare gegevens kunnen worden verkregen.]1
----------
(1)<ORD 2021-05-06/01, art. 13, 008; Inwerkingtreding : 22-05-2021>
HOOFDSTUK 5. - Verantwoordelijkheid voor het beheer van afvalstoffen en uitgebreide producentenverantwoordelijkheid van producten
Afdeling 1. - Materiële verantwoordelijkheid voor het beheer van afvalstoffen
```

### brussels-waste-ordinance-2012 p-08186b5a012c972b2b1c3f04 (context by lk-1f159ee0-f26e-41c4-b7f9-672e60b9570d)

```text
Art. 23.§ 1. Elke eerste afvalproducent of andere houder van afvalstoffen verricht zelf de afvalverwerking of laat die verwerking verrichten door een handelaar, een installatie of een onderneming die afvalverwerkingshandelingen verricht, of laat daartoe regelingen treffen door een inzamelaar van afvalstoffen, met inachtneming van de artikelen 6 en 17.
§ 2. De inzamelaars en vervoerders leveren het ingezamelde en vervoerde afval af bij de vergunde verwerkingsinstallaties, in overeenstemming met de bepalingen van de artikelen 6 en 17.
§ 3. Indien er, voor voorafgaande behandeling, afval van de eerste producent of houder wordt afgegeven aan één van de in paragraaf 1 bedoelde natuurlijke of rechtspersonen, wordt de eerste producent of houder hierdoor niet vrijgesteld van zijn verantwoordelijkheid met betrekking tot de nuttige toepassing of verwijdering van het aldus overgedragen afval in zijn geheel.
Onverminderd Verordening (EG) nr. 1013/2006, kan de Regering de voorwaarden voor de verantwoordelijkheid nader bepalen en besluiten in welke gevallen de eerste producent de verantwoordelijkheid voor de gehele verwerkingsketen behoudt of in welke gevallen de verantwoordelijkheid van de eerste producent en de houder kan worden gedeeld met of overgedragen aan de verschillende actoren van de verwerkingsketen.
§ 4. Elke houder van niet-gevaarlijk afval ander dan huishoudelijk afval moet kunnen aantonen dat hij zelf de afvalstoffen verwerkt of dat laat doen door een handelaar, een installatie of onderneming die afvalverwerkingsoperaties verricht of door een inzamelaar.
Daarbij geldt dat :
1° als hij de afvalstoffen zelf verwerkt in een voor deze verwerking vergunde installatie, hij dit zelf moet kunnen bewijzen aan de hand van het bij artikel 45 beoogde afvalstoffenregister;
2° als hij de afvalstoffen naar een verwerkingsinstallatie of -onderneming brengt of laat brengen, hij dit moet kunnen bewijzen aan de hand van een contract of eender welk door de installatie of onderneming afgeleverd document en, in voorkomend geval, kunnen aantonen dat deze installatie of onderneming de voorschriften van de artikelen 6 en 17 van de ordonnantie naleeft;
3° [1 indien hij het afval toevertrouwt aan een handelaar of een afvalinzamelaar, dient hij dat aan te tonen middels een schriftelijk contract of een geschreven document, afgeleverd door de afvalinzamelaar of de handelaar, dat bevestigt dat het afval regelmatig en systematisch wordt opgehaald, ongeacht de hoeveelheid op te halen afval. [2 ...]2]1
De Regering kan de vorm en de inhoud van het contract of het bewijsdocument bepalen en legt de controleregels vast.
[1 ...]1
----------
(1)<ORD 2015-12-18/36, art. 21, 004; Inwerkingtreding : 01-01-2016>
(2)<ORD 2021-05-06/01, art. 14, 008; Inwerkingtreding : 22-05-2021>
Afdeling 2. - Financiële verantwoordelijkheid voor het beheer van afvalstoffen
```

### ghent-lez-regulation-2026 p-09474fae78369be42f8722ff (context by lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68, lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f)

```text
artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht
moeten registreren. Deze verplichting vervalt indien a.d.h.v. open data, bilaterale
overeenkomsten en/of akkoorden de correcte nodige technische voertuiggegevens en/of
persoonsgegevens beschikbaar zijn.
b. Procedure en voorwaarden
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
1) De registratie moet ten laatste de kalenderdag na het betreden van de lage-emissiezone
uitgevoerd zijn.
2) De registratie kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een
motorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende
motorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van
```

### ghent-lez-regulation-2026 p-3dfc1bb7ebb86b24626f77af (cited by lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68)

```text
artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante
(bewijs)stukken over.
3) Een laattijdige registratie, zoals voorzien in artikel 2, §5 en artikel 4, §2 van het LEZ-
besluit, moet ten laatste binnen de geldende verweertermijn van 30 kalenderdagen na de
kennisgeving van de administratieve geldboete bedoeld in artikel 6, §3 van dit reglement
uitgevoerd zijn. Een laattijdige registratie is onderworpen aan de betaling van een
retributie overeenkomstig de bepalingen van het ‘Retributiereglement voor een lage-
emissiezone’. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket of
het fysieke loket.
c. Geldigheidsduur van de LEZ-registratie
1) De registratie van het motorvoertuig is definitief vanaf de uitdrukkelijke goedkeuring
(schriftelijk) ervan door de Stad Gent.
2) De registratie is geldig tot de door Stad Gent toegekende einddatum en zolang het
geregistreerde motorvoertuig met de nummerplaat waaronder het geregistreerd werd,
voldoet aan de toegangsvoorwaarden zoals vastgelegd in artikel 2 en 4 van het LEZ-besluit.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 5 van 10
3) Elke mogelijke wijziging met betrekking tot een goedgekeurde registratie moet door de
titularis van de nummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen
of wijzigen van de desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via
e-mail) worden gemeld.
```

### ghent-lez-regulation-2026 p-ff75d65b2c46d4343b1809e8 (context by lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68)

```text
d. Vergoeding registratie
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
1) De registratie bedoeld in artikel 4, §2, b, 2) van dit reglement is kosteloos.
2) Het retributietarief voor de laattijdige registratie bedoeld in artikel 4, §2, b, 3) van dit
reglement wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement voor een
lage-emissiezone in Gent’.
Toegelaten motorvoertuigen mits LEZ-toelating
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]
a. Motorvoertuigen die in aanmerking komen voor een LEZ-toelating
1) In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die
niet vallen onder de registratieplicht in aanmerking voor een LEZ-toelating.
2) Volgende motorvoertuigen komen in aanmerking voor een LEZ-toelating:
(a) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV;
(b) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 3 of III, én: (i) die blijkens bouw, uitrusting of andere permanente kenmerken
speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties
van algemeen belang; (ii) die, door of in opdracht van het leger, de politiediensten, de
```

### ghent-lez-regulation-2026 p-899123ec4736f127739e6ec4 (context by lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68, lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f)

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

### ghent-lez-regulation-2026 p-a9661e9ce4d5372a45f7a01f (cited by lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68, lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f)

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

### ghent-lez-regulation-2026 p-acc6e2d6a678bd922c3fa27b (context by lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68, lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f, lk-43390603-4cae-409c-8101-fc0e1ebbfbeb)

```text
Reglement voor een
lage-emissiezone (LEZ) in Gent
Goedgekeurd in de gemeenteraad van 23 april 2019
Bekendgemaakt op 25 april 2019 (treedt in werking op 1 januari 2020)
Gewijzigd in de gemeenteraad van 26 mei 2020
Bekendgemaakt op 28 mei 2020 (treedt in werking 15 juni 2020)
```

### ghent-lez-regulation-2026 p-5bb63064e637cce3d78a92bf (cited by lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68, lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f, lk-43390603-4cae-409c-8101-fc0e1ebbfbeb)

```text
Artikel 4 § 3 a 2) (b) vernietigd door de Raad van State op 1 februari 2022
Gewijzigd in de gemeenteraad van 28 juni 2022
Bekendgemaakt op 29 juni 2022 (treedt in werking 1 juli 2022)
Gewijzigd in de gemeenteraad van 19 december 2023
Bekendgemaakt op 20 december 2023 (treedt in werking 27 april 2024)
Gewijzigd in de gemeenteraad van 26 mei 2025
Bekendgemaakt op 28 mei 2025 (treedt in werking bij ingebruikname van de Verapazbrug zoals
bekendgemaakt op de website van de Stad Gent)
Gewijzigd in de gemeenteraad van 17 december 2025
Bekendgemaakt op 18 december 2025 (treedt in werking op 1 januari 2026)
Inhoudstafel
```

### ghent-lez-regulation-2026 p-bcac6beacbba1065754c7ee0 (context by lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68, lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f, lk-43390603-4cae-409c-8101-fc0e1ebbfbeb)

```text
Artikel 1. Doel ................................................................................................................................................................ 1
```

### ghent-lez-regulation-2026 p-19493dac4206f7a233a5b8ee (context by lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f, lk-43390603-4cae-409c-8101-fc0e1ebbfbeb)

```text
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
a. Motorvoertuigen die in aanmerking komen voor een LEZ-dagpas
Alle motorvoertuigen komen in aanmerking voor 12 LEZ-dagpassen per kalenderjaar voor de
betrokken nummerplaat, zonder bijkomende voorwaarden.
b. Procedure en voorwaarden
1) Ongebruikte dagpassen kunnen niet naar het volgende kalenderjaar overgedragen worden.
2) Bij het aankopen van een LEZ-dagpas worden de nummerplaat, de datum van eerste
inschrijving en het land van inschrijving aan Stad Gent bezorgd.
3) De LEZ-dagpas kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en
uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
4) De aankoop kan gebeuren via de website van Stad Gent of via het fysiek loket.
c. Geldigheidsduur van de LEZ-dagpas
De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’ en geeft het motorvoertuig waarvoor de LEZ-dagpas
aangeschaft werd toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-
dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
d. Vergoeding LEZ-dagpas
1) Het retributietarief wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’. De tenuitvoerlegging, met inbegrip van de oplegging en
de inning, gebeurt door Stad Gent. Deze zal de retributies voor de LEZ-toelatingen in eigen
```

### ghent-lez-regulation-2026 p-ceecd8acae1980b3ce55af06 (cited by lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f, lk-43390603-4cae-409c-8101-fc0e1ebbfbeb)

```text
naam en voor eigen rekening innen.
Niet-toegelaten motorvoertuigen
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 8 van 10
De motorvoertuigen die niet onder het toepassingsgebied van artikel 4, § 1-4 vallen, zijn niet
toegelaten tot de lage-emisiezone. Ingeval van overtreding zijn deze motorvoertuigen
onderworpen aan de sancties zoals bepaald in artikel 6 van dit reglement.
Aanpassing emissienorm, categorie en/of brandstoftype in LEZ-databank
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
Voor de voertuigen, vermeld in artikel 2, §3 van het LEZ-besluit, geldt dat, als de emissienorm
van het voertuig niet bekend is, deze emissienorm wordt bepaald aan de hand van de datum
van eerste inschrijving van het voertuig. Als, aan de hand van het EEG-certificaat van
overeenstemming of een ander in de toepasselijke regelgeving inzake lage-emissiezones
aanvaard document, een andere emissienorm, categorie of brandstoftype voor het voertuig
kan worden afgeleid (i.e. euronormverificatie) dan kan de titularis van het voertuig een
aanpassing hiervan vragen in de LEZ-databank via registratie bij de stad overeenkomstig artikel
2, §5 van het LEZ-besluit.
a. De registratieaanvraag moet ten laatste de kalenderdag na het betreden van de lage-
emissiezone uitgevoerd zijn. Bij laattijdige registratie gelden de bepalingen zoals beschreven
```

### ghent-lez-regulation-2026 p-66dcca1b39b6625165058dc0 (cited by lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f, lk-43390603-4cae-409c-8101-fc0e1ebbfbeb)

```text
onder artikel 4, §2, b, 3. In het geval de registratieaanvraag werd afgekeurd, zal de
emissienorm zoals opgenomen in de LEZ-databank (op basis van de datum van eerste
inschrijving) behouden blijven.
b. De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een
motorvoertuig geldig te kunnen registreren, moet de titularis van de nummerplaat het EEG-
certificaat of andere relevante bewijsstukken bezorgen. Onvolledige aanvragen worden
afgewezen.
Hybride motorvoertuigen
[ingevoegd gemeenteraad december 2023; treedt in werking 27/04/2024]
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-
ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen
toegang op basis van hun verbrandingsmotor.
```

### ghent-lez-regulation-2026 p-1ce130ffeb94d659eb42916d (context by lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f, lk-43390603-4cae-409c-8101-fc0e1ebbfbeb)

```text
Artikel 5. Controle
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
Het toezicht op de LEZ-reglementering, alsook de vaststelling van overtredingen van die
reglementering gebeurt conform artikel 7 en 8 in het LEZ-decreet.
```

### ghent-lez-regulation-2026 p-fd080e9fa467cbcbbe8da822 (cited by lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f)

```text
Artikel 6. Sancties (en strafbepalingen)
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]
Dit artikel is van toepassing op de niet-toegelaten motorvoertuigen zoals bedoeld in artikel
4 van dit reglement.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 9 van 10
Een overtreding wordt gesanctioneerd met een administratieve geldboete of onmiddellijke
inning zoals bedoeld in artikel 10 van het LEZ-decreet die ten laste wordt gelegd van de
overtreder.
De administratieve geldboete bedraagt 185,00 euro per overtreding.
De Stad Gent kan overeenkomstig artikel 10, §9 van het LEZ-decreet en artikel 7 van het
LEZ-besluit toepassing maken van de onmiddellijk inning.
Indien er zich calamiteiten of bijzondere omstandigheden voordoen op de openbare weg
buiten de lage-emissiezone en er ten gevolge van deze calamiteiten of bijzondere
omstandigheden door de politie of door de stad Gent beslist wordt om het doorgaand
verkeer (verplicht) af te leiden via de lage-emissiezone, zullen de niet-toegelaten
motorvoertuigen - voor zover zij enkel de aangeduide weg volgen en zich niet verder in de
lage-emissiezone begeven - geen administratieve geldboete verschuldigd zijn. De
beboetingsambtenaar zal concreet beoordelen of gebeurtenissen op de openbare weg als
calamiteiten of bijzondere omstandigheden kunnen worden beschouwd in de zin van dit
artikel.
```

### ghent-lez-regulation-2026 p-af5d8bf570f91c4e82604648 (context by lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f)

```text
Artikel 7. Overgangsbepalingen
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
De bepalingen omtrent de overdraagbaarheid van de LEZ-toelatingen voorzien in artikel 4, §3, c3
van dit reglement zijn reeds van toepassing op dossiers die werden ingediend voor de
inwerkingtreding van deze bepaling.
```

### ghent-lez-regulation-2026 p-38f3f0581f323f662a4330c8 (context by lk-43390603-4cae-409c-8101-fc0e1ebbfbeb)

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

### ghent-lez-regulation-2026 p-29d300aa4e02604a7fa5b310 (cited by lk-43390603-4cae-409c-8101-fc0e1ebbfbeb)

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

### ghent-lez-regulation-2026 p-add39ae0d4a652f71496b682 (context by lk-43390603-4cae-409c-8101-fc0e1ebbfbeb)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5967124b1d41b550b774c5f4 (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 55. (vanaf )
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 mei 2023, worden de volgende wijzigingen aangebracht:
1° in indelingsrubriek 3 worden de volgende wijzigingen aangebracht:
a) in het opschrift van de rubrieksomschrijving worden de woorden "Afvalwater en koelwater" vervangen door de zinsnede "Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54";
b) aan punt 2 worden een punt h), een punt i) en een punt j) toegevoegd, die luiden als volgt:
"h) de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
i) het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
j) het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.";
2° er wordt een indelingsrubriek 3.8 ingevoegd, die luidt als volgt:
"Rubriek 3.8.
rubriek | omschrijving | klasse | opmer-kingen | coör- dinator | audit | jaar-verslag | VLAREBO
3.8. | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, met een maximaal debiet van 1000 m3 per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m3 per dag a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 3 2 | M,T
| 2° | met een geloosd debiet van meer dan 2500 m3 per dag | 1 | M,T
3° indelingsrubriek 52 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
4° indelingsrubriek 52.1 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-29bbad36c11baa6c20d044f3 (cited by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
52.1.1. | indirecte lozing in grondwater:
| 1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
| 2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | P | | O
5° indelingsrubriek 52.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar-verslag | VLAREBO
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | | O
6° in indelingsrubriek 53 worden de volgende wijzigingen aangebracht:
a) punt b wordt vervangen door wat volgt:
"b. een grondwaterwinning tot maximaal 150 m3 per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt;";
b) er worden een punt c en een punt d toegevoegd, die luiden als volgt:
"c. een bemaling met een netto opgepompt debiet van maximaal 150 m3 per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren:
1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden;
2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst;
d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m3 per dag en minder dan 10.000 m3 per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m3 bemalingswater per jaar is inbegrepen in deze uitzondering.";
c) na het nieuw ingevoegde punt d wordt de volgende zinsnede ingevoegd:
"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer";
7° in indelingsrubriek 53.1 wordt in de tabel de rij:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | boren van grondwaterwinningsputten of grondwaterwinning voor de uitvoering van proefpompingen gedurende minder dan drie maanden | 3
vervangen door de rij
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-2668b2eb6182126b0dd95070 (cited by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m3 grondwater, voor de uitvoering van: 1° proefbemalingen gedurende minder dan één maand; 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3 3
8° indelingsrubriek 53.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m3 bemalingswater per jaar:
| 1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3; | 3
| 2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m3, en
| | a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| | | 1° | het netto opgepompt volume per dag bedraagt maximaal 1000 m3; | 3
| | | 2° | het netto opgepompt volume per dag bedraagt meer dan 1000 m3; | 2 | W,T | N
| | b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m3 | 1 | W, T | N
9° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 3 2 3 | | N
10° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° a) die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van een habitatrichtlijngebied (SBZ-H) ligt b) andere drainering dan de drainering, vermeld in a) 4° andere drainering dan de drainering, vermeld in punt 1°, punt 2° en punt 3°, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 2 3 2 3 | | N N N
11° indelingsrubriek 53.4 wordt opgeheven;
12° indelingsrubriek 53.5 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-dce52fb2da8241181835cde1 (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn. In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m3 per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
| | 1° de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer a) met een netto opgepompt debiet van maximaal 30.000 m3 per jaar b) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar; | 3 2 | W
| | 2° de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) | minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) | minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| | 3° voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) | met een netto opgepompt debiet van meer dan 150 m3 per jaar tot maximaal 5000 m3 per jaar; | 3
| | b) | met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
13° indelingsrubriek 53.6 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
| 1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 3 2 | W | N
| 2° 3° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m3/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; met een opgepompt debiet van meer dan 100.000 m3/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 2 1 | W W | N N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
14° in indelingsrubriek 53.7 wordt de zinsnede "en 53.4" opgeheven;
15° in indelingsrubriek 53.8 wordt in de vierde kolom, onder "opmerkingen" voor de letter "W" telkens de zinsnede "T," ingevoegd;
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### brussels-waste-ordinance-2012 p-20df597c9967c3d0f0efb60d (context by lk-53edb712-3923-438c-8897-21e24a70d8cd)

```text
Art. 7. § 1. De Regering neemt passende maatregelen, in samenwerking met de andere entiteiten die samen de Belgische Staat vormen, en de andere Lidstaten van de Europese Unie, wanneer zulks noodzakelijk of raadzaam is, om een adequaat geïntegreerd netwerk tot stand te brengen van afvalverwijderingsinstallaties en van installaties voor de nuttige toepassing van gemengd gemeentelijk afval, ingezameld van particuliere huishoudens, ook indien die inzameling dergelijk afval van andere producenten omvat, rekening houdend met de beste beschikbare technieken. Dit past in het perspectief om tot een geringere afvalverwijdering te komen en om preventie, voorbereiding tot hergebruik en recycleren te verhogen.
§ 2. Dit netwerk moet het mogelijk maken om afval te verwijderen of afval als bedoeld in paragraaf 1 nuttig toe te passen in een van de meest nabijgelegen daartoe geschikte installaties, met behulp van de geschiktste methoden en technologieën, om een hoog niveau van bescherming van het milieu en de volksgezondheid te waarborgen.
§ 3. Dit netwerk moet zo worden opgezet, rekening houdend met de geografische omstandigheden en de behoefte aan gespecialiseerde installaties voor bepaalde soorten afval, met als doelstelling zelfvoorzienend te worden zowel voor afvalverwijdering als voor nuttige toepassing van afval als bedoeld in paragraaf 1, zonder dat het Gewest hoeft te beschikken over de volledige waaier aan installaties voor een definitieve nuttige toepassing op zijn grondgebied.
Afdeling 4. - Kwalificatiecriteria
Onderafdeling 1. - Bijproducten
```

### brussels-waste-ordinance-2012 p-c869eb75ea46edb00c53c57e (cited by lk-53edb712-3923-438c-8897-21e24a70d8cd)

```text
Art. 8.§ 1. [1 In overeenstemming met eventuele criteria die op het niveau van de Europese Unie bepaald zouden worden, kan een stof die of een voorwerp dat het resultaat is van een productieproces dat niet in de eerste plaats bedoeld is voor de productie van die stof of dat voorwerp, alleen als een bijproduct en niet als een afvalstof worden aangemerkt, indien wordt voldaan aan de volgende voorwaarden :
1° het is zeker dat de stof of het voorwerp zal worden gebruikt ;
2° de stof of het voorwerp kan onmiddellijk worden gebruikt zonder verdere andere behandeling dan die welke bij de normale productie gangbaar is ;
3° de stof of het voorwerp wordt geproduceerd als een integraal onderdeel van een productieproces ; en
4° verder gebruik is rechtmatig, m.a.w. de stof of het voorwerp voldoet aan alle voorschriften inzake producten, milieu en gezondheidsbescherming voor het specifieke gebruik en zal niet leiden tot over het geheel genomen ongunstige effecten op het milieu of de menselijke gezondheid.]1
§ 2. Rekening houdend met paragraaf 1 :
1° kan de Regering de procedures vastleggen volgens welke een stof of een voorwerp beschouwd wordt als een bijproduct en niet als een afvalstof;
2° kan de Regering, overeenkomstig artikel 6 van de ordonnantie van 5 juni 1997, algemene exploitatievoorwaarden vastleggen waarin, voor een ingedeelde inrichting, een stof of een voorwerp als een bijproduct wordt beschouwd;
3° kunnen de bevoegde overheden voor het afleveren van een milieuvergunning en de bevoegde overheden voor het vastleggen van de bijzondere exploitatievoorwaarden voor ingedeelde inrichtingen waarvoor een aangifte moet worden gedaan, exploitatievoorwaarden vastleggen die de omstandigheden preciseren waarin voor een ingedeelde inrichting, een stof of een voorwerp als een bijproduct wordt beschouwd.
[1 § 3. Indien geen criteria op het niveau van de Unie zijn vastgesteld, kan de Regering gedetailleerde criteria vaststellen voor de toepassing van de in paragraaf 1 vastgelegde voorwaarden op specifieke stoffen of voorwerpen.]1
----------
(1)<ORD 2021-05-06/01, art. 6, 008; Inwerkingtreding : 22-05-2021>
Onderafdeling 2. - Einde-afvalfase
```

### brussels-waste-ordinance-2012 p-ddb1cfa08e2c7ed08832096c (context by lk-53edb712-3923-438c-8897-21e24a70d8cd)

```text
Art. 9.§ 1. Sommige specifieke afvalstoffen zijn niet langer afvalstoffen, wanneer zij een recyclingsbehandeling of een andere behandeling voor nuttige toepassing hebben ondergaan en voldoen aan op Europees niveau bepaalde specifieke criteria.
§ 2. [1 Voor de afvalstoffen waarvoor er geen enkel specifiek criterium werd bepaald op het niveau van de Europese Unie, zorgt de Regering ervoor dat afval dat een behandeling voor recycling of andere nuttige toepassing heeft ondergaan, niet langer als afval wordt beschouwd indien het aan de volgende voorwaarden voldoet :
1° de stof of het voorwerp is bestemd om te worden gebruikt voor specifieke doelen ;
2° er is een markt voor of vraag naar de stof of het voorwerp ;
3° de stof of het voorwerp voldoet aan de technische voorschriften voor de specifieke doelen en aan de voor producten geldende wetgeving en normen ; en tevens
4° het gebruik van de stof of het voorwerp heeft over het geheel genomen geen ongunstige effecten voor het milieu of de menselijke gezondheid.]1
§ 3. Rekening houdend met het bepaalde in paragraaf 1 en 2 :
1° kan de Regering procedures vastleggen voor het bepalen van de einde-afvalfase van afval;
2° kan de Regering, in overeenstemming met artikel 6 van de ordonnantie van 5 juni 1997, algemene exploitatievoorwaarden goedkeuren, die de voorwaarden preciseren, waaronder specifieke afvalstoffen, binnen een ingedeelde inrichting, niet langer afvalstoffen zijn;
3° kunnen de bevoegde overheden voor de aflevering van een milieuvergunning en de bevoegde overheden voor de bepaling van bijzondere exploitatievoorwaarden bij ingedeelde inrichtingen onderworpen aan aangifte, exploitatievoorwaarden goedkeuren die de voorwaarden preciseren waaronder specifieke afvalstoffen, binnen een ingedeelde inrichting, niet langer afvalstoffen zijn [1 op grond van de voorwaarden van paragraaf 2 en dit, in voorkomend geval, in lijn met de vereisten van paragraaf 4, onder 1° tot en met 5°, en rekening houdend met grenswaarden voor verontreinigende stoffen en eventuele negatieve gevolgen voor het milieu en de menselijke gezondheid.
Deze overheden kunnen informatie over hun besluiten per geval en het resultaat van de verificatie door bevoegde autoriteiten langs elektronische weg bekendmaken.]1.
§ 4. [1 Indien geen criteria op het niveau van de Unie zijn vastgesteld, kan de Regering gedetailleerde criteria vaststellen voor de toepassing van de in paragraaf 2 vastgelegde voorwaarden op bepaalde soorten afval. Die gedetailleerde criteria houden rekening met eventuele nadelige effecten voor het milieu en de menselijke gezondheid van de stof of het voorwerp en zijn in overeenstemming met de volgende eisen :
1° afvalmateriaal dat als input voor de handeling voor nuttige toepassing mag worden gebruikt ;
2° toegelaten verwerkingsprocessen en -technieken ;
3° kwaliteitscriteria voor eindeafvalmaterialen die het resultaat zijn van de handeling voor nuttige toepassing overeenkomstig de toepasselijke productnormen, waaronder indien nodig grenswaarden voor verontreinigende stoffen ;
4° vereisten waaraan beheerssystemen moeten voldoen om aan te tonen dat de eindeafvalcriteria zijn nageleefd, met inbegrip van kwaliteitscontrole en interne controle en, in voorkomend geval, accreditatie ; en
5° een vereiste inzake een conformiteitsverklaring.]1
[1 § 5. Een natuurlijke of rechtspersoon die :
a) voor de eerste maal een materiaal gebruikt dat niet langer afval is en niet in de handel is gebracht, of
b) een materiaal voor het eerst sinds het niet langer afval is in de handel brengt,
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-37eed3bb264da00dfff1e590 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden.
Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats.
```

### flemish-vlarem-ii-1995 p-f983229eba08444a4a6e629f (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden.
```

### flemish-vlarem-ii-1995 p-1309ce0598ea5f664496fa23 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76)

```text
ART. 5.17.3.3.12. (vanaf 2017-02-23)
Herstelling van de houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8650d85109c6ddb841583765 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§3. Voor opslagplaatsen van gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste, vacuüm-geïsoleerde tanks kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit scheidingsafstanden worden opgelegd die afwijken van deze vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-e1c7d90d00c103fc8f7291b2 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.9. (vanaf 2017-02-23)
Vullen van de houders
```

### flemish-vlarem-ii-1995 p-0b005421b0bf524ab8e5bcd0 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-57aff57559f73a3e2e3e0faf (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 264. (vanaf )
In artikel 5.17.2.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008, 17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. Na een vakkundige herstelling mag de houder pas opnieuw in gebruik worden genomen als die een geslaagde dichtheidsbeproeving als vermeld in artikel 5.17.2.8, heeft ondergaan en er een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of een bevoegd deskundige, of, voor de opslag van P3- of P4-producten die bestemd zijn voor de verwarming van gebouwen door een erkend stookolietechnicus. Daaruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen te worden.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bcd0a58f981c3076044fcd07 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 265. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:
“Afdeling 5.17.3. Opslagplaatsen voor gevaarlijke gassen
Subafdeling 5.17.3.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-be6b66204a952020300ca1ab (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
Art. 5.17.3.1.1. §1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-5c9ab9a343ee69149caf1361 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§4. Tenzij anders vermeld in de milieuvergunning, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden.
Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-71c7e6f1f0a8c4bb357bf164 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-5994f2310cd0cd07977debff (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76)

```text
Art. 5.17.3.3.10. De elektrische installatie
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c6b77611c9c1c61a287a7beb (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76)

```text
Art. 5.17.3.2.11. Verplaatsbare recipiënten
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
Subafdeling 5.17.3.3. Opslagplaatsen voor gevaarlijke gassen in vaste reservoirs
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7e14369cc7bc93d5aa8a9f22 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76)

```text
Art. 5.17.3.3.1. §1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c2484522f6c12f1560a8a565 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-permit-government-decree-2015 p-0dcc826691a7cf1bbfb13c9e (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
In artikel 5.17.3.3.3, § 3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-5a7940466f58594169c549cc (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
In artikel 5.17.3.3.9, § 4, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-b9baf9979fff845ff76d7256 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
In artikel 5.17.3.3.12, § 3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-4c98356f99a2da63cb233fcc (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76)

```text
In artikel 5.17.3.3.16, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-77474c0f6836562cba0875e5 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76)

```text
In artikel 5.17.3.3.17, 2°, a), van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-6ed65f47c9222171d32afcdb (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76)

```text
In artikel 5.17.4.1.3, § 1, § 3 en § 4, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-free-acts-decree-2010-07-16 p-dc0b611b524ef2543f994176 (context by lk-93afb03b-d702-4a86-925f-1ab497e9aa96)

```text
Art. 11.7.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor de aanleg [4 of wijziging]4 van de strikt noodzakelijke toegangen tot en opritten naar installaties van algemeen belang. [3 voor zover het hemelwater dat erop valt, [4 niet wordt afgevoerd van het eigen terrein]4.]3 [2 Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten]2 [4 en waterlopen, behalve de overwelving of inbuizing van een baangracht, [5 , vermeld in artikel 12/1.3]5]4 ;
[5 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het plaatsen van een decentrale afvalwaterzuiveringsinstallatie door of in opdracht van de rioolbeheerder, voor de behandeling van huishoudelijk afvalwater, met een zuiveringscapaciteit tot en met 100 inwonerequivalenten en een maximale oppervlakte van 250 vierkante meter. Deze vrijstelling geldt niet in vastgestelde archeologische zones.]5
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2021-05-07/18, art. 42, 016; Inwerkingtreding : 08-07-2021>
(3)<BVR 2023-02-10/14, art. 18, 019; Inwerkingtreding : 02-10-2023>
(4)<BVR 2024-06-07/26, art. 18, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 22, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-832f8972fd17603d4384827f (cited by lk-93afb03b-d702-4a86-925f-1ab497e9aa96)

```text
Art. 11.8.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor de volgende handelingen die betrekking hebben op de bodemsanering, als ze opgenomen zijn in een conform verklaard bodemsaneringsproject en als er geen verhardingen worden aangelegd :
1° het plaatsen, veranderen of verwijderen van ondergrondse constructies of installaties;
2° het verwijderen en aanvullen van grond tot op de hoogte van het oorspronkelijke maaiveld;
3° het gedurende een periode van minder dan 6 maanden plaatsen van bovengrondse constructies of installaties.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b3a030b9950e11441a623c65 (cited by lk-93afb03b-d702-4a86-925f-1ab497e9aa96)

```text
Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2.
----------
(1)<BVR 2018-09-28/07, art. 23, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2025-10-24/24, art. 84, 022; Inwerkingtreding : 01-12-2025>
HOOFDSTUK 12. - Telecommunicatie
```

### flemish-permit-free-acts-decree-2010-07-16 p-605c949c5f9e5c928b77d09d (context by lk-93afb03b-d702-4a86-925f-1ab497e9aa96)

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

### flemish-vlarem-ii-1995 p-2bebc1da23844a1b6dccd45b (context by lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§3. Het is verboden een niet gekoelde en niet-vacuüm-geïsoleerde houder, zelfs gedeeltelijk, te vullen met een vloeistof waarvan de dampspanning, bij 50 °C voor de houders met een inhoudsvermogen van minder dan 5000 l, en bij 40 °C voor de houders met een inhoudsvermogen van minstens 5000 l, hoger is dan de maximale dienstdruk waarvoor de houder werd afgenomen.
Lpg-systemen mogen slechts met vloeistof worden gevuld nadat ze vooreerst met de gasfase op minimale druk zijn gebracht.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7559f586822d0cc2c63d98d9 (context by lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§3. Het is verboden een niet gekoelde en niet-vacuüm-geïsoleerde houder, zelfs gedeeltelijk, te vullen met een vloeistof waarvan de dampspanning, bij 50 °C voor de houders met een inhoudsvermogen van minder dan 5000 l, en bij 40 °C voor de houders met een inhoudsvermogen van minstens 5000 l, hoger is dan de maximale dienstdruk waarvoor de houder werd afgenomen.
Lpg-systemen mogen slechts met vloeistof worden gevuld nadat ze vooreerst met de gasfase op minimale druk zijn gebracht.
```

### flemish-vlarem-ii-1995 p-1bcdcfa8f9540ed1c51d8c0a (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART. 4.2.8.1.1. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-ffb9c4dff1b9b58a38210178 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, luiden de algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied als volgt :
1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;
2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;
3° het biochemisch zuurstofverbruik in vijf dagen bij 20 °C van het geloosde water mag volgende waarde niet overschrijden :
25 milligram zuurstofverbruik per liter
4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :
60 milligram per liter voor de zwevende stoffen;
5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;
6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een schei-trechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden
7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig.
```

### flemish-vlarem-ii-1995 p-19f2b75eebb667781f6db77d (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen.
```

### flemish-vlarem-ii-1995 p-4df192fcf982a0c8c4cd7631 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§ 3. De inrichtingen in het individueel te optimaliseren buitengebied waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen is verleend voor de vaststelling van het definitieve zoneringsplan, moeten onmiddellijk aan de voorwaarden, vermeld in paragraaf 1 en 2, voldoen, tenzij het anders vermeld is in het gebiedsdekkend uitvoeringsplan. Als er voorzien is in een bestaande individuele behandelingsinstallatie vóór het definitieve zoneringsplan is vastgesteld, wordt er geacht voldaan te zijn aan de voorwaarden, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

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

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-d3232a84e527591c4ab1d78b (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§ 4. Voor lozingen in het collectief te optimaliseren buitengebied wordt geacht aan de voorwaarden, vermeld in paragraaf 1, te zijn voldaan, als het afvalwater minstens gezuiverd wordt met een individuele voorbehandelingsinstallatie, die conform de code van goede praktijk gebouwd en uitgebaat is.
Voor het lozen van huishoudelijk afvalwater afkomstig van meer dan tien tijdelijke sanitaire installaties die geplaatst worden in openlucht bij een publiek toegankelijke inrichting, wordt het afvalwater minstens gezuiverd met een individuele behandelingsinstallatie waarvan de capaciteit is afgestemd op de aan te sluiten vuilvracht.
```

### flemish-vlarem-ii-1995 p-a66fb3d4a3f3b8bf0590a346 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
§ 5. Indien het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied, is de noodzaak tot afkoppeling van de bestaande individuele voorbehandelingsinstallatie in het veranderde gedeelte afhankelijk van de afwateringssituatie en/of de aard van de toegepaste zuiveringstechnologie.
```

### flemish-environment-amendment-decree-2016-03-18 p-1ef79f6c9b3522fabe8939ed (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
ART 11. (vanaf 2016-09-05)
In artikel 4.2.5.1.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt het eerste lid vervangen door wat volgt :
"Koelwater, van de inrichtingen die een maximale hoeveelheid koelwater lozen van meer dan 2 mo per uur, wordt geloosd via een controle-inrichting die alle waarborgen biedt om de kwaliteit van het werkelijk geloosde koelwater te kunnen controleren en die inzonderheid toelaat gemakkelijk monsters van het geloosde water te nemen. Voor inrichtingen tot en met 100 mo per uur wordt aan deze bepaling voldaan tegen 1 september 2018. Voor de inrichtingen die meer dan 100 mo per uur koelwater lozen, wordt daarnaast het debiet continu geregistreerd, waarbij naast het ogenblikkelijke debiet ook het totale debiet per uur, per etmaal en per jaar weergegeven wordt.".
```

### flemish-environment-amendment-decree-2016-03-18 p-89634693287acee61990fa0a (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
ART 12. (vanaf 2016-09-05)
In artikel 4.2.8.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008, vervangen bij het besluit van de Vlaamse Regering van 20 november 2009 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt paragraaf 4 vervangen door wat volgt :
" § 4. Voor lozingen in het collectief te optimaliseren buitengebied wordt geacht aan de voorwaarden, vermeld in paragraaf 1, te zijn voldaan, als het afvalwater minstens gezuiverd wordt met een individuele voorbehandelingsinstallatie, die conform de code van goede praktijk gebouwd en uitgebaat is.
Voor het lozen van huishoudelijk afvalwater afkomstig van meer dan tien tijdelijke sanitaire installaties die geplaatst worden in openlucht bij een publiek toegankelijke inrichting, wordt het afvalwater minstens gezuiverd met een individuele behandelingsinstallatie waarvan de capaciteit is afgestemd op de aan te sluiten vuilvracht.".
```

### flemish-environment-amendment-decree-2016-03-18 p-695a8fa35ad6712273a94d45 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
ART 13. (vanaf 2016-09-05)
Aan subafdeling 4.2.8.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 20 november 2009, wordt een artikel 4.2.8.2.2 toegevoegd, dat luidt als volgt :
"Art. 4.2.8.2.2. Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.".
```

### flemish-environment-technical-update-decree-2011-12-23 p-63d802308ba6aa1ca02164c0 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
ART. 48. (vanaf 2012-03-31)
In hetzelfde besluit wordt afdeling 4.2.7, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999, 28 november 2003, 9 mei 2008 en 21 mei 2010, die bestaat uit artikel 4.2.7.1.1 tot en met artikel 4.2.7.3.1, opgeheven.
```

### flemish-environment-technical-update-decree-2011-12-23 p-8627180e80639afc69013f0b (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
ART. 49. (vanaf 2012-03-31)
In artikel 4.2.8.1.1, § 1, 5°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en vervangen bij het besluit van de Vlaamse Regering van 20 november 2009, worden de woorden « in concentraties die hoger zijn dan 10 keer de milieukwaliteitsnormen van toepassing voor de uiteindelijk ontvangende waterloop » vervangen door de woorden « in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit ».
```

### flemish-environment-technical-update-decree-2011-12-23 p-2edcb2979df473ce6be775f1 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
ART. 50. (vanaf 2012-03-31)
In artikel 4.3.3.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 20 november 2009, worden de volgende wijzigingen aangebracht :
1° in de inleidende zin worden de woorden « normaal huisafvalwater » vervangen door de woorden « huishoudelijk afvalwater »;
2° in punt 5° wordt de zinsnede « afdeling 4.2.7 en » opgeheven.
```

### flemish-permit-government-decree-2015 p-aa09fc1bed053fab62a94828 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
In artikel 4.2.5.4.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999, 20 november 2009 en 23 december 2011, wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-c0d792aed2f8ae97b4e3a7f0 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
In artikel 4.2.8.1.1, § 3, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 november 2009, worden de woorden "stedenbouwkundige vergunning" vervangen door de woorden "omgevingsvergunning voor stedenbouwkundige handelingen".
```

### flemish-permit-government-decree-2015 p-d6c690687a46f2b2ca4440b3 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
In artikel 4.3.2.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 20 november 2009, worden de volgende wijzigingen aangebracht :
1° in de inleidende zin en punt 4° wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit";
2° in punt 5° wordt de zinsnede "van titel I van het VLAREM" opgeheven.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-f428c98be8254050dde66400 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART 20. (vanaf 2019-10-01)
In artikel 4.2.5.3.1, § 3, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt in het tweede lid het woord "gelijkwaardige" opgeheven.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-ee615401bf31af1028eec8f2 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART 21. (vanaf 2019-10-01)
In artikel 4.2.8.1.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt paragraaf 3 vervangen door wat volgt:
" § 3. De inrichtingen in het individueel te optimaliseren buitengebied waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen is verleend voor de vaststelling van het definitieve zoneringsplan, moeten onmiddellijk aan de voorwaarden, vermeld in paragraaf 1 en 2, voldoen, tenzij het anders vermeld is in het gebiedsdekkend uitvoeringsplan. Als er voorzien is in een bestaande individuele behandelingsinstallatie vóór het definitieve zoneringsplan is vastgesteld, wordt er geacht voldaan te zijn aan de voorwaarden, vermeld in paragraaf 1.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-56d3a3a5c3f218d026cd2aa9 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART 22. (vanaf 2019-10-01)
In artikel 4.3.2.3 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 juni 2013, 16 mei 2014 en 27 november 2015, worden paragraaf 2 en paragraaf 3 vervangen door wat volgt:
" § 2. De monsternames, metingen en analyses, vermeld in paragraaf 1, worden uitgevoerd op kosten van de exploitant conform de methode, vermeld in artikel 4 van bijlage 4.2.5.2, die bij dit besluit is gevoegd, hetzij door de exploitant met apparatuur en volgens een methode die goedgekeurd is door een erkend laboratorium in de discipline water, deeldomein afvalwater als vermeld in artikel 6, 5°, a), van het VLAREL, hetzij door het laboratorium zelf. De goedkeuring is maximaal drie jaar geldig en wordt uitgevoerd conform een code van goed praktijk.
In afwijking van de methode, vermeld in bijlage 4.2.5.2, die bij dit besluit is gevoegd, kan een inrichtingsspecifieke methode gebruikt worden nadat de goedkeuring, vermeld in het eerste lid, is verkregen van het referentielaboratorium van het Vlaamse Gewest, vermeld in artikel 4, § 1, 36°, van het VLAREL.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-f99ab8067d7389c7298c3baa (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART 2. (vanaf 2024-10-06)
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 februari 2024, wordt afdeling 2.4.3, die bestaat uit artikel 2.4.3.1 tot en met 2.4.3.5, opgeheven.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-eebae1cf307e83e6960b63f6 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART 3. (vanaf 2025-04-08)
In artikel 4.2.1.1, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 23 december 2011 en 3 mei 2019, wordt de zinsnede “bedrijfsafvalwater en koelwater als vermeld in rubriek 3.4, 3.5 en 3.7;” vervangen door de zinsnede “bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-f848dec6e6e32b5f0dcb1826 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART 4. (vanaf 2025-04-08)
In artikel 4.2.1.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 23 december 2011 en 27 november 2015, worden de volgende wijzigingen aangebracht:
1° de woorden “niet-verontreinigd hemelwater” worden vervangen door de woorden “hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”;
2° de woorden “soorten afvalwater” worden vervangen door het woord “deelstromen”;
3° er wordt een tweede lid toegevoegd, dat luidt als volgt:
“Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.”.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-94e8e348bad6d85577a83d8b (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 23. (vanaf 2024-10-06)
In artikel 5.53.5.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. De exploitant stelt een tijdelijk of definitief verlaten grondwaterwinning buiten dienst conform de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.”;
2° paragraaf 2 wordt opgeheven.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-10361296d71c4248d336d390 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 24. (vanaf 2025-04-08)
In afdeling 5.53.6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, wordt onderafdeling 5.53.6.1, die bestaat uit artikel 5.53.6.1.1 tot en met 5.53.6.1.2, vervangen door wat volgt:
“Onderafdeling 5.53.6.1. Bemalingen die technisch noodzakelijk zijn voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-cbf02fd1940ababf20d76b1f (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
Art. 5.53.6.1.1. De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-c00852eac63ef2dc62405329 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-74b99b8f8db05b4d46d67a22 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
Art. 5.53.6.1.3. §1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-3e857962f3142980f4ed4818 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### brussels-waste-ordinance-2012 p-c358db3611002261480a0313 (cited by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 17. Er moet voor gezorgd worden dat het afvalstoffenbeheer geen gevaar oplevert voor de gezondheid van de mens en geen nadelige gevolgen heeft voor het milieu, met name :
1° zonder risico voor water, lucht, bodem, fauna en flora;
2° zonder geluids- of geurhinder te veroorzaken; en tevens
3° zonder schade te berokkenen aan natuur- en landschapsschoon.
```

### brussels-waste-ordinance-2012 p-fd271a235cb26e82f58a86a8 (cited by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 18. § 1. Het is verboden om afvalstoffen achter te laten op een openbare of privéplaats buiten de plaatsen die hiertoe door de bevoegde administratieve overheid voorzien zijn of zonder de bepalingen betreffende het beheer van afvalstoffen na te leven.
§ 2. Onverminderd de toepassing van de ordonnantie van 25 maart 1999, zorgt het Agentschap ambtshalve voor het beheer van achtergelaten afvalstoffen of laat daarvoor zorgen.
```

### brussels-waste-ordinance-2012 p-aca1393f2d7c7b10b479c5bb (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 19. § 1. [2 Overeenkomstig de artikelen 6 en 17 maken de afvalstoffen het voorwerp uit van een voorbereiding voor hergebruik, hoogwaardige recycling of andere behandelingen voor nuttige toepassing.]2
§ 2. Elke producent of houder van afvalstoffen is verplicht zijn afval te sorteren in overeenstemming met de vigerende reglementering.
§ 3. [2 De afvalstoffen worden gescheiden ingezameld indien dit noodzakelijk is om het afvalbeheer conform te stellen met artikelen 6, 17, 21 of 22 en indien het de voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing vergemakkelijkt of verbetert.
Ze worden niet gemengd met andere afvalstoffen of materialen die andere eigenschappen hebben.]2
§ 4. [2 Onder voorbehoud van paragraaf 3 is de gescheiden inzameling verplicht voor :
1° papier ;
2° karton ;
3° metaal ;
4° plastic ;
5° glas ;
6° gevaarlijke huishoudelijke afvalstoffen ;]2
[3 7° bioafval ;]3
[4 8° textiel.]4
§ 5. De Regering bepaalt de regels voor het afvalbeheer en kan de verplichting inzake gescheiden inzameling uitbreiden naar andere categorieën van afvalstoffen.
[1 § 6. [2 ...]2 onverminderd de paragrafen 3 en 4, kunnen de gemeenten, in voorkomend geval, op hun hele grondgebied of op een deel ervan, de producenten of houders van afvalstoffen verplichten om op het terrein waarvan ze eigenaar zijn, of op de weg, gebruik te maken van individuele harde vuilnisbakken waarin de vuilniszakken bestemd voor de ophaling van [2 bioafval]2 en restafval worden geplaatst rekening houdend met de stedenbouwkundige kenmerken van het grondgebied in kwestie en de mogelijkheden van de producenten of houders van afvalstoffen om die harde vuilnisbakken binnen te zetten.
Het Gewestelijk Agentschap voor Netheid bezorgt de bovenvermelde gemeenten een eensluidend advies over hun reglement ter zake. Indien het Gewestelijk Agentschap voor Netheid geen advies uitbrengt binnen dertig dagen, wordt het advies geacht positief te zijn.
Het Gewestelijk Agentschap voor Netheid stelt een standaardmodel van individuele harde vuilnisbak vast.]1
[2 § 7. De Minister tot wiens bevoegdheid het leefmilieu behoort mag afwijkingen van paragraaf 3 toestaan, mits aan ten minste een van de volgende voorwaarden wordt voldaan :
a) het inzamelen van bepaalde soorten afval is niet van invloed op het potentieel ervan om overeenkomstig artikel 6 voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing te ondergaan en levert een output van die handelingen op waarvan de kwaliteit vergelijkbaar is met die welke door middel van gescheiden inzameling wordt bereikt ;
b) gescheiden inzameling levert niet de beste milieuresultaten op als de algehele milieueffecten van het beheer van de desbetreffende afvalstromen in aanmerking worden genomen ;
```

### brussels-waste-ordinance-2012 p-5c1a46ecb80cbec6a735a44f (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
3° de producten in kaart te brengen die kritieke grondstoffen bevatten om te voorkomen dat die materialen afval worden ;
4° in voorkomend geval en onverminderd de intellectuele-eigendomsrechten, de beschikbaarheid aan te moedigen van losse onderdelen, handleidingen, technische informatie of andere instrumenten, apparatuur of software die de reparatie en het hergebruik van producten mogelijk maken, zonder afbreuk te doen aan de kwaliteit en veiligheid ervan ;
5° de afvalproductie te verminderen in processen in verband met de industriële productie, de winning van mineralen, de verwerkende industrie en bouw- en sloopwerkzaamheden, rekening houdend met de beste beschikbare technieken ;
6° de productie van levensmiddelenafval in de primaire productie, de verwerking en de industrie, in de detailhandel en de overige distributie van levensmiddelen, in restaurants, catering en huishoudens te verminderen als bijdrage aan de doelstelling van de Verenigde Naties inzake duurzame ontwikkeling om tegen 2030 de hoeveelheid levensmiddelenafval per hoofd van de bevolking wereldwijd op het niveau van de detailhandel en de consument te halveren en het levensmiddelenverlies in de gehele productie- en toeleveringsketen terug te dringen ;
7° voedselschenkingen en andere herverdeling voor menselijke consumptie aan te moedigen, waarbij het menselijk gebruik voorrang heeft op diervoeding en herverwerking tot niet voor de voeding bestemde producten ;
8° de productie van afvalstoffen te verminderen, met name afvalstoffen die niet geschikt zijn voor voorbereiding voor hergebruik of recycling ;
9° vast te stellen welke producten de belangrijkste bronnen van zwerfafval vormen, met name in het natuurlijke en mariene milieu, en nemen passende maatregelen om zwerfafval van die producten te voorkomen en te verminderen. Wanneer deze verplichting uitgevoerd wordt door middel van marktbeperkingen, moeten deze beperkingen evenredig en niet-discriminerend zijn ;
10° ernaar te streven de productie van zwerfvuil in zee een halt toe te roepen als bijdrage aan de doelstelling van de Verenigde Naties inzake duurzame ontwikkeling om mariene verontreiniging van elke soort te voorkomen en aanzienlijk te verminderen ;
11° voorlichtingscampagnes te ontwikkelen en te steunen om de bewustwording inzake afvalpreventie en zwerfafval te bevorderen ;
12° de uitvoering van de afvalpreventiemaatregelen te monitoren en te evalueren door gebruik te maken van passende kwalitatieve en kwantitatieve indicatoren en doelstellingen, met name voor de hoeveelheid afval die wordt geproduceerd ;
13° de uitvoering van de maatregelen ter preventie van levensmiddelenafval te monitoren en te evalueren door de hoeveelheden levensmiddelenafval te meten.]1
----------
(1)<ORD 2021-05-06/01, art. 10, 008; Inwerkingtreding : 22-05-2021>
Afdeling 2. - Bepalingen betreffende het beheer
Onderafdeling 1. - Algemene bepalingen betreffende het beheer
```

### brussels-waste-ordinance-2012 p-cb346d00e59f519d6c0ea120 (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 47. § 1. In overeenstemming met de bepalingen van hoofdstuk II van de ordonnantie van 25 maart 1999, worden aan passende periodieke inspecties onderworpen :
1° de producenten van gevaarlijke afvalstoffen en hun inrichtingen;
2° de personen die afvalverwerkingsactiviteiten verrichten en hun inrichtingen;
3° de inzamelaars en hun inrichtingen;
4° de vervoerders en hun inrichtingen;
5° de handelaars en hun inrichtingen;
6° de makelaars en hun inrichtingen;
7° de inrichtingen of de personen die de Regering aanduidt.
§ 2. - De inspecties betreffende inzamelings- en vervoershandelingen hebben met name betrekking op de oorsprong, de aard, de samenstelling, de hoeveelheid en de bestemming van de ingezamelde en vervoerde afvalstoffen.
Afdeling 3. - Strafrechtelijke sancties
```

### brussels-waste-ordinance-2012 p-fd0784c097c61df916454ce6 (cited by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 48.Wordt gestraft [1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die afvalstoffen achterlaat, in overtreding van artikel 18, § 1.
----------
(1)<ORD 2014-05-08/54, art. 142, 003; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
```

### brussels-waste-ordinance-2012 p-d371caaf54272236c597901f (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 49.Wordt gestraft[1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die :
1° de afvalstoffen niet beheert in overeenstemming met de artikelen 17, 19 en 20 en hun uitvoeringsmaatregelen;
2° niet zelf overgaat tot de verwerking van de afvalstoffen of niet laat overgaan tot de verwerking van de afvalstoffen door een handelaar, een installatie of een onderneming die afvalverwerkingshandelingen verricht of door een persoon die afvalstoffen inzamelt, in overeenstemming met artikel 23, § 1;
3° de ingezamelde en vervoerde afvalstoffen niet aflevert in overeenstemming met artikel 23, § 2;
4° afgewerkte olie inzamelt, laat inzamelen, verwerkt of laat verwerken op een manier die indruist tegen artikel 33 en zijn uitvoeringsmaatregelen;
5° overgaat tot een illegale overbrenging van afvalstoffen in de zin van artikel 2, § 35, van Verordening (EG) nr. 1013/2006, buiten de hypothese zoals bedoeld in artikel 51, 2° ;
6° [2 de bepalingen van de door de Regering in uitvoering van de artikelen [3 9/1,]3 16, § 1 en § 3, 21, § 2 en § 4, 22, 26, 26/1, 27, 32, 34, 35 en 56, § 1, tweede lid goedgekeurde besluiten overtreedt ;]2
7° [1 ...]1
8° [1 ...]1
[2 9° niet voldoet aan de vereisten van het artikel 9, § 5.]2
[1 Het minimumbedrag van de geldboete wordt verdubbeld ingeval de afvalstoffen gevaarlijke afvalstoffen zijn.]1
----------
(1)<ORD 2014-05-08/54, art. 143, 003; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
(2)<ORD 2021-05-06/01, art. 26, 008; Inwerkingtreding : 22-05-2021>
(3)<ORD 2025-02-13/04, art. 43, 011; Inwerkingtreding : 18-02-2025>
```

### brussels-waste-ordinance-2012 p-9ead338e0c2de934430ec9c7 (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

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
Dossiernummer : 2012061402
Naar boven
Naar boven
```

### brussels-waste-ordinance-2012 p-7f4feebc73872198b2ef29b8 (cited by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Titel
2012031319
14 JUNI 2012. - Ordonnantie betreffende afvalstoffen(NOTA : Raadpleging van vroegere versies vanaf 27-06-2012 en tekstbijwerking tot 18-02-2025)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 27 juni 2012
Nummer: 2012031319
bladzijde: 35675
Dossiernummer: 2012-06-14/02
Inwerkingtreding : 7 juli 2012
Deze tekst heeft de volgende teksten gewijzigd:
1986027337 1991031256 1994031489 1991031085 1984013301 1990028083 2004031136 1999031155 1992031015 1997031238
10 gearchiveerde versies
32 uitvoeringbesluiten
```

### brussels-waste-ordinance-2012 p-fff314201902f5ca5aaae45f (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepalingen
```

### brussels-brudalex-2016 p-d613bd655a356f87a7effdec (context by lk-cbf53107-b4ef-4191-9720-3f804cecbe3a)

```text
Art. 4.9.13. [1 Ontvangstverklaring
Na de ontvangst van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, maakt de eindgebruiker, of de door hem gelaste aannemer of onderaannemer, binnen een termijn van vijftien dagen, een ontvangstverklaring over aan de grondbeheerorganisatie.
Door middel van deze ontvangstverklaring bevestigt ofwel de eindgebruiker ofwel de aannemer of de door hem gelaste aannemer of onderaannemer, de geleverde hoeveelheden en het beoogde gebruik overeenkomstig de bepalingen van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-894a6a635a0a14272fb854e2 (cited by lk-cbf53107-b4ef-4191-9720-3f804cecbe3a)

```text
Art. 4.9.14. [1 Grondbeheerrapport
§ 1. Op basis van de aangifte tot gebruik of de ontvangstverklaring levert de geregistreerde grondbeheerorganisatie een grondbeheerrapport af aan de afvalstoffenproducent en de eindgebruiker, of de door hem gelaste aannemer of onderaannemer.
Het grondbeheerrapport bevestigt het beoogde gebruik van de gronden of gerecycleerde granulaten in of op de bodem, en bevestigt dat dit gebruik voldoet aan de voorwaarden vermeld in de goedkeuring van het technisch verslag en de vervoerstoelating.
§ 2. In afwijking van paragraaf 1 wordt geen grondbeheerrapport over gemaakt indien de gronden gebruikt werden in het kader van een door Leefmilieu Brussel toegelaten bodembehandeling.
In dit geval bevestigt de slotverklaring dat dit gebruik voldoet aan de voorwaarden van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 4. [1 - Grondbeheerorganisatie]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-672298096b2c5ae3b0be74e2 (context by lk-cbf53107-b4ef-4191-9720-3f804cecbe3a)

```text
Art. 4.9.15. [1 § 1. Om in aanmerking te komen voor een registratie als een geregistreerde grondbeheerorganisatie van gerecycleerde granulaten voor het Brussels Hoofdstedelijk Gewest dient de aanvrager een registratie in te dienen.
§ 2. De registratieaanvraag gebeurt met behulp van het formulier dat Leefmilieu Brussel ter beschikking stelt. De minimale inhoud van dit formulier is vastgesteld in bijlage 21 van huidig besluit.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### ghent-lez-price-regulation-2025-12-17 p-3336bf12d6708f70779b5713 (context by lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a)

```text
bepaald in het LEZ-reglement die behoren tot categorie M of N met een dieselmotor die
voldoet aan Euronorm 2 of II of zonder gekende Euronorm (0), of een benzinemotor die
voldoet aan Euronorm 1 of I of zonder gekende Euronorm (0).
VERHOOGD TARIEF II 1 week 1 maand 4 maand 1 jaar
(basistarief 2026 in euro)
Tariefklasse A 40 85 235 625
Tariefklasse B 55 145 515 1505
Tariefklasse C 75 200 710 2100
d. Tarief LEZ-dagpas
Het basistarief voor de LEZ-dagpas, zoals bedoeld in artikel 4 van het gemeentelijk reglement op de
lage-emissiezone, bedraagt voor alle motorvoertuigen 45 euro per afgeleverde toelating.
e. Tarief laattijdige registratie [gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
De retributie voor de laattijdige registratie bedoeld in artikel 4, §2, b, 3) van het LEZ-reglement van
een voertuig dat na registratie niet onderworpen is aan het tarief voorzien in punt a, b of c van dit
artikel bedraagt 75 euro per registratie.
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 3/4
```

### ghent-lez-price-regulation-2025-12-17 p-e199ba0cca80be565c94a34a (cited by lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a)

```text
Artikel 5. Terugbetaling LEZ-toelating [gewijzigd gemeenteraad december 2023; treedt in werking
27/04/2024]
De LEZ-toelatingen met een oorspronkelijke geldigheidsduur van een jaar of 4 maanden komen
in aanmerking voor een terugbetaling van het aantal resterende maanden van de betaalde
retributie zoals bepaald in Artikel 4.a – c van dit reglement, wanneer op het moment van de
aanvraag de toelating nog minstens 1 maand geldig is, te rekenen vanaf de dag na de aanvraag.
De terugbetaling gebeurt op het bij de aanvraag opgegeven rekeningnummer.
LEZ-toelatingen met een geldigheidsduur korter dan 1 maand komen niet in aanmerking voor
terugbetaling.
```

### ghent-lez-price-regulation-2025-12-17 p-cc6d8401fffea3a3e8403ecf (context by lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a)

```text
Artikel 6. Schuldenaar
De retributies bedoeld in dit reglement zijn verschuldigd door de aanvrager van de toegang tot de
lage-emissiezone. De titularis van de nummerplaat en de bestuurder van het betrokken voertuig
zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### ghent-lez-price-regulation-2025-12-17 p-2497b8ec86feffe2d3560de2 (context by lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a, lk-d4cfe5c0-bf72-402c-90e4-facda31f0350)

```text
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 1/4
```

### ghent-lez-price-regulation-2025-12-17 p-277c3e4ec3dd551f8d059b58 (cited by lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a, lk-d4cfe5c0-bf72-402c-90e4-facda31f0350)

```text
Artikel 4. Tarieven LEZ-toelating [gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]
```

### ghent-lez-price-regulation-2025-12-17 p-efce293da44c093a358a71ea (cited by lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a, lk-d4cfe5c0-bf72-402c-90e4-facda31f0350)

```text
§1 De tarieven in dit reglement, met uitzondering van het tarief laattijdige registratie, worden
jaarlijks geïndexeerd aan de hand van deze formule:
Nieuw Tarief = Basistarief x Nieuwe index
Basisindex
Nieuw tarief: het tarief voor het komende kalenderjaar
Basistarief: het tarief in dit reglement (het tarief van 2026)
Basisindex: de gezondheidsindex van oktober 2025
Nieuwe index: de gezondheidsindex van oktober voorafgaand aan het kalenderjaar waarin het
tarief geldt
Het nieuwe tarief wordt telkens afgerond tot op 5 euro.
a. Gewoon tarief
Voor volgende voertuigen geldt er een gewoon tarief:
- de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die niet onder b. vallen;
- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan
Euronorm 3 of III en die ofwel:
o blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust
voor toezicht, controle en onderhoud van infrastructuur en installaties van
algemeen belang;
o door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele
```

### flemish-vlarem-ii-1995 p-5758d1a10d88dcf16114c05a (context by lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§4. De exploitant meldt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in paragraaf 3 verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
```

### ghent-lez-price-regulation-2025-12-17 p-63f3dd8d771ec335c9babee2 (context by lk-d4cfe5c0-bf72-402c-90e4-facda31f0350)

```text
bescherming of de brandweer, gebruikt worden voor noodsituaties of voor
reddingsoperaties (zie art. 2, Definities);
- de motorvoertuigen die vallen onder categorie M of N en die bedoeld zijn voor ceremonieel
vervoer (zie art. 2, Definities).
GEWOON TARIEF 1 week 1 maand 4 maand 1 jaar
(basistarief 2026 in euro)
Tariefklasse A 30 60 160 420
Tariefklasse B 45 105 350 1010
Tariefklasse C 55 140 475 1405
b. Verlaagd tarief
Voor volgende voertuigen geldt er een verlaagd tarief:
- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan
Euronorm 4 of IV en waarvan de titularis van de nummerplaat recht heeft op een
verhoogde tegemoetkoming;
- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan
Euronorm 4 of IV en die ofwel:
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 2/4
o blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust
voor toezicht, controle en onderhoud van infrastructuur en installaties van
algemeen belang;
```

### brussels-brudalex-2016 p-e4ebcf4fde990015ae578473 (context by lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
Art. 4.8.30. [1 Rapportering aan Leefmilieu Brussel
De geregistreerde beheerorganisatie bezorgt jaarlijks aan Leefmilieu Brussel, vóór 15 maart van het jaar volgend op het boekjaar, een rapport dat minstens volgende gegevens bevat:
1. de hoeveelheid geproduceerde gerecycleerde granulaten voor een gebruik niet in of op de bodem in het Brussels Hoofdstedelijk Gewest, per breker op basis van de conformiteitsverklaringen en plaats van productie;
2. de hoeveelheid gebruikte gerecycleerde granulaten niet in of op de bodem in het Brussels Hoofdstedelijk Gewest op basis van de ontvangstmeldingen en de toepassingen zoals bepaald in artikel 4.8.1;
3. het jaarverslag van de werking van de geregistreerde beheerorganisatie met inbegrip van het aantal periodieke controles per breker.
De vorm en de modaliteiten van deze rapportering worden bepaald door Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 9. [1 - Gronden en gerecycleerde granulaten gebruikt in of op de bodem]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ab2132c9a6196180a0d2af90 (cited by lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
Art. 4.9.1. [1 § 1. In dit hoofdstuk zijn de volgende definities van toepassing:
1° "grond": vaste bestanddelen van de bodem, die vrij komen naar aanleiding van ontgravingen of bodembehandeling en waarvan het gehalte aan steenachtige bodemvreemde stoffen niet hoger is dan vijfentwintig massaprocent en waarvan het gehalte aan andere bodemvreemde stoffen niet hoger is dan één massa- en volumeprocent.
Ditzelfde type materiaal dat afkomstig is van een vergund grondbehandelingscentrum, een tijdelijke opslagplaats of een ontginning is inbegrepen in deze definitie;
2° "gebruik in of op de bodem": een toepassing in contact met de bodem, met als doel het opvullen van ontgravingen, het nivelleren, het stabiliseren of het ophogen van terreinen en waarbij de toepassing geen deel uitmaakt van een constructie;
3° "bodemvreemde stoffen": stoffen of afvalstoffen die niet aanwezig zijn in een natuurlijke onverstoorde bodem, waaronder:
- bodemvreemde stenen zoals metselwerkpuin, betonpuin en steenslag;
- bodemvreemd steenachtig materiaal zoals asfaltpuin, freesasfalt, slakken, assen, sintels, glas, tegels, keramiek, kunstleien, cellenbeton, geëxpandeerde klei;
- bodemvreemd niet-steenachtig materiaal zoals plastic, gips, kalk, roofing, bitumen, rubber, isolatiematerialen (zoals piepschuim), metalen (zoals bouten, moeren, schroot), hout (behandeld of onbehandeld), asbestverdacht materiaal, papier, kurk, textiel;
4° "reeds bestaande ophoging": bodemlaag die vóór 20 januari 2005 door de mens werd aangebracht om de topografie aan te passen naar zijn behoeften en die wordt gekenmerkt door een heterogene samenstelling (slib, zand, klei, bakstenen, beton, puin van metselwerk) die soms verontreinigd is door zware metalen en/of polycyclische aromatische koolwaterstoffen (PAK);
5° "werkzone": de zone die vastgesteld is in het kader van eenzelfde project en die bestaat uit een geheel van aaneensluitende percelen met soortgelijke kenmerken. Het betreft kenmerken die een betekenisvol effect op het milieu hebben of een betekenisvol risico voor de volksgezondheid inhouden.
§ 2. Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder "afvalstoffenhouder", in de aangegeven volgorde:
1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;
2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;
3. de inzamelaar, handelaar of makelaar van afvalstoffen, of;
4. de hiervoor vergunde inzamel- of verwerkingsinrichting van afvalstoffen.
§ 3. Dit hoofdstuk is van toepassing op het gebruik van:
1. gronden;
2. gerecycleerde granulaten die in of op de bodem gebruikt worden, in tegenstelling tot gerecycleerde granulaten behandeld in hoofdstuk 8.
§ 4. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-7bac1a1bcb0ae9756961a79f (cited by lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Voorwaarden voor gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef5ecd1f1d70991cfc21d3e0 (context by lk-d910e98c-efb7-4ce3-bc5a-3b709689d032)

```text
Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan.
§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-17ee056513ada598990056a9 (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625; excerpt; retrieve the complete passage with source.passages)

```text
ART 20. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
27, §1, eerste lid | Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
28, §2, eerste lid | Een oriënterend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Een verslag van het oriënterend bodemonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
29 | Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risicogrond.
30 | In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd: 1° in dat privatieve deel is of was een risico-inrichting gevestigd; 2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel. Het oriënterend bodemonderzoek wordt uitgevoerd o
[... 5893 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1afd1036620cb13d9ec93f34 (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
69, §2 | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat bodemverontreiniging een onmiddellijk gevaar vormt en veiligheidsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
70, §2, eerste volzin | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat voorzorgsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
78, tweede volzin | Het evaluatierapport wordt aan de bevoegde overheid en de OVAM overgemaakt.
96 | “Een erkende bodemsaneringsorganisatie heeft minstens de volgende taken met betrekking tot de activiteit waarvoor ze is opgericht: 1° het opmaken van een algemeen bodempreventieplan; 2° het stimuleren en optimaliseren van onderzoeks- en saneringsconcepten; 3° het verlenen van advies inzake preventie, beheersing, bodemonderzoek en bodemsanering van de bodemverontreiniging, alsook inzake de voorbereiding en opvolging van voorzorgsmaatregelen, aan de personen die met de bodemsaneringsorganisatie een overeenkomst hebben gesloten als vermeld in artikel 97, §1.
97, §2, eerste twee volzinnen | De erkende bodemsaneringsorganisatie voert de beschrijvende bodemonderzoeken en de bodemsaneringen waarvoor ze conform §1 een overeenkomst heeft gesloten uit overeenkomstig de termijnen die opgenomen zijn in het saneringsprogramma dat jaarlijks aan de OVAM ter goedkeuring moet worden voorgelegd. Dat saneringsprogramma omvat minstens de lijst en de prioriteit van alle beschrijvende bodemonderzoeken en bodemsaneringen waartoe de erkende bodemsaneringsorganisatie zich verbonden heeft overeenkomstig §1.
101, §1 | Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver.
101, §2 | De onderhandse akte waarin de overdracht van gronden wordt vastgelegd, bevat de inhoud van het bodemattest.
101, §3, eerste volzin | In alle akten betreffende de overdracht van gronden neemt de instrumenterende ambtenaar de verklaring van de overdrager of desgevallend de gemandateerde op dat de verwerver voor het sluiten van de overeenkomst op de hoogte is gebracht van de inhoud van het bodemattest.
101, §3, tweede volzin | De instrumenterende ambtenaar neemt tevens de inhoud van het bodemattest in de akte op.
102, §1, eerste lid, tweede lid, eerste zin | Risicogronden kunnen slechts overgedragen worden als er vooraf een oriënterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd. In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek.
102, §2 | Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
117 | In de akte houdende overdracht van de gronden vermeldt de instrumenterende ambtenaar dat de bepalingen van afdeling II werden toegepast.
122, §1 | Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
122, §3, eerste volzin | De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in §1.
123, §1 | Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
124, §1 | De Vlaamse Regering wijst de waterbodems aan waar de beheerder binnen een door haar bepaalde termijn op eigen initiatief en op eigen kosten een waterbodemonderzoek moet uitvoeren.
125, §3 | Een waterbodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure vastgesteld door de Vlaamse Regering. Bij ontstentenis van dergelijke standaardprocedure wordt het waterbodemonderzoek uitgevoerd volgens een code van goede praktijk.
142, tweede lid | Een siteonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vermeld in artikel 44, tweede lid, voor de bodem verontreinigende activiteit waarvoor de site is vastgesteld. Bij gebrek aan een dergelijke standaardprocedure wordt het siteonderzoek uitgevoerd volgens een code van goede praktijk. Een verslag van siteonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fc76ea0e8a62b1feb2ad5083 (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e; excerpt; retrieve the complete passage with source.passages)

```text
ART 21. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
5 | De monsternemingen in het kader van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 worden uitgevoerd volgens de methodes die in het CMA zijn vastgesteld.
6, eerste lid | De analyses in het kader van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 worden uitgevoerd volgens de methodes die in het CMA zijn vastgesteld of volgens een methode die door de OVAM gelijkwaardig wordt verklaard.
61 | De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij het VLAREBO-besluit van 14 december 2007, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema : 1° een eerste maal : a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011; b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van het VLAREBO-besluit van 14 december 2007 is aangevat : voor 31 december 2015; c) de risico-inrichtingen waarvan de
[... 2151 characters]
n waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie; 2° vervolgens periodiek om de twintig jaar.
81, derde lid, tweede volzin | De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan.
86, tweede lid, eerste vijf zinnen | Binnen een termijn van tien dagen na ontvangst ervan maakt de burgemeester het bodemsaneringsproject gedurende dertig dagen bekend door aanplakking van een bericht op de plaats waar de bodemsaneringswerken gepland zijn en op de plaatsen die gereserveerd zijn voor de officiële berichten van bekendmaking. Gedurende diezelfde periode van dertig dagen legt hij het bodemsaneringsproject ter inzage bij de diensten van het gemeentebestuur. Tijdens die periode van bekendmaking kan iedereen schriftelijk bezwaren en opmerkingen richten aan het college van burgemeester en schepenen. Na afloop van de periode van bekendmaking maakt de burgemeester een proces-verbaal op over de ingediende bezwaren en opmerkingen. Uiterlijk vijftig dagen na ontvangst van het bodemsaneringsproject wordt het proces-verbaal aan de OVAM bezorgd.
89, §1, tweede lid, eerste zin | Als de OVAM aanvullingen of wijzigingen oplegt, kan ze een termijn bepalen waarbinnen het aangepaste bodemsaneringsproject aan de OVAM moet worden bezorgd.
103, eerste lid | De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken: 1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren; 2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben.
104, eerste zin | Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een beëdigd landmeter, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken.
234 | Met behoud van de toepassing van artikelen 61 en 62 zijn de exploitanten die hun periodieke onderzoeksplicht als bepaald in artikel 2 en 4 van het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering nog niet zijn nagekomen voor de inwerkingtreding van dit besluit, ertoe gehouden om die verplichting alsnog uit te voeren binnen een termijn van twee jaar na de inwerkingtreding van dit besluit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-46b5c172e1d82971fde71f49 (context by lk-da63e59a-f230-4c7e-8498-164657e5e625)

```text
ART 19. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 26 maart 2004 houdende regels tot uitvoering van het oppervlaktedelfstoffendecreet, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
14, § 2, tweede zin | De nieuwe vergunninghouder stelt het departement hiervan per beveiligde zending in kennis.
15, § 3, eerste lid | Indien de vergunninghouder een tijdelijke opslag van de uit zijn onderzoeksareaal gewonnen oppervlaktedelfstoffen voorziet op een perceel dat geen deel uitmaakt van de aanvraag, dient hij het departement daarvan schriftelijk en voorafgaandelijk op de hoogte te brengen, met opgave van de referenties van dit perceel. Dit geldt zowel voor percelen gelegen binnen als buiten het ontginningsgebied.
24 | Uiterlijk op 31 maart na elk volledig kalenderjaar vanaf de start van de vergunningstermijn bezorgt de vergunninghouder aan het departement een voortgangsrapport over de exploitatie en de eindafwerking in het voorbije kalenderjaar, in de vorm van een digitale zending in een geschikt uitwisselingsformaat, vastgesteld door het departement. Bij wijze van uitzondering heeft het eerste basisvoortgangsrapport betrekking op de periode vanaf de aanvang van de ontginning tot en met het einde van het eerste volledige kalenderjaar dat binnen de vergunningstermijn valt. De verplichting om jaarlijks een voortgangsrapport te bezorgen aan het departement, eindigt met een laatste basisvoortgangsrapport wanneer de eindafwerking volledig gerealiseerd is. Na een eerste basisvoortgangsrapport kunnen de daaropvolgende jaarlijkse voortgangsrapporten zich beperken tot het aanleveren van de gegevens die wijzigingen inhouden ten opzichte van de vorige voortgangsrapporten. Ook ingeval er in het voorbije kalenderjaar geen enkele wijziging is opgetreden, wordt dit aan het departement gemeld. In elk geval wordt om de vijf jaar een geactualiseerd basisvoortgangsrapport aan het departement bezorgd. Het basisvoortgangsrapport bevat minstens de volgende gegevens: 1° de stand van zaken betreffende de ontginning die bestaat uit een situeringsplan en een opgave van de ontgonnen hoeveelheden, eventueel opgesplitst in de verschillende soorten delfstoffen, en de gerealiseerde dieptes; 2° een digitaal grafisch opmetingsbestand, gerefereerd in het Lambert BD72-stelsel en de Tweede Algemene Waterpassing (TAW). Daarin zijn de volgende gegevens opgenomen: a) kadastrale gegevens; b) grens van de vergunning; c) situering van alle gebouwen; d) situering van de toegangswegen en uitbatingswegen; e) aanduiding van grachten, beken en andere waterlopen; f) aanduiding van de ontginningsfronten; g) voldoende hoogtepeilen van het maaiveld; h) voldoende hoogtepeilen van het oorspronkelijke reliëf binnen de vergunning, voor het gedeelte van de vergunning waar de ontginning aangevat wordt na 1 januari 2018; i) in geval van droge ontginning: voldoende hoogtepeilen langs taluds en ontginningsfronten; j) in geval van natte ontginning: voldoende peilpunten van de baggerzones; k) voldoende hoogtepeilen of voldoende peilpunten van de gerealiseerde opvullingen en de definitieve eindafwerking; l) aanduiding van waterplassen, slibbekkens en andere bekkens; m) aanduiding, met behulp van inkleuring of arcering, van de delen die niet in ontginning zijn of die onaangeroerd zijn, de delen die in ontginning, inclusief afgedekt, zijn, en de delen die hun eindafwerking gekregen hebben; n) aanduiding van de referentiepunten voor de opeenvolgende metingen; 3° een tabel met een bondige beschrijving van de referentiepunten, onder meer piket, grenspaal, merkteken en hoek van het gebouw, samen met de respectieve coördinaten in Lambert BD72/TAW; 4° de grondbalans met de geraamde hoeveelheden teelaarde en overige dekgronden, de werkelijk gerealiseerde depots, de hergebruikte teelaarde, dekgronden en tussenlagen in het kader van de eindafwerking of de nabestemming en de nog te reserveren teelaarde, dekgronden en tussenlagen; 5° een plan met de zonering en fasering van de ontginning en met vermelding van de oppervlakten van de verschillende zones; 6° de stand van zaken betreffende de realisatie van de eindafwerking, met opgave van de percelen of delen van percelen waarvan de eindafwerking is gerealiseerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (context by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-869b79abc305ef90f49c8317 (context by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
ART 22. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
14 | De houder van een vergunning deelt elke substantiële wijziging in een vergunningscriterium, vermeld in artikelen 9 en 10, onmiddellijk met een aangetekende brief mee aan de Vlaamse Regering.
16 | De houder van een vergunning dient jaarlijks met een aangetekende brief een rapport in bij de Vlaamse Regering met een overzicht van de in het voorbije jaar verrichte activiteiten, en een overzicht van de in het eerstvolgende jaar geplande activiteiten. Als er in het voorbije jaar geen activiteiten verricht zijn, of in het eerstvolgende jaar geen activiteiten gepland zijn, is de vergunninghouder niet ontslagen van zijn verplichting om dat in een jaarlijks rapport aan de Vlaamse Regering te melden. Het jaarlijkse rapport wordt ingediend uiterlijk voor het einde van de derde maand nadat een jaarlijkse periode verstreken is vanaf de datum van het besluit van de Vlaamse Regering waarbij de vergunning verleend is.
20, eerste lid, eerste volzin | Een vergunning kan pas worden overgedragen, inclusief het overdragen dat volgt uit wijzigingen in de vennootschapsstructuur, na de schriftelijke toestemming van de Vlaamse Regering.
45, eerste lid, eerste volzin | De exploitant informeert de Vlaamse Regering over alle geplande wijzigingen in de exploitatie van een opslaglocatie, met inbegrip van wijzigingen in verband met de exploitant.
47, § 2, tweede lid | De exploitant houdt een register bij van de hoeveelheden en kenmerken van de geleverde en geïnjecteerde koolstofdioxidestromen, met inbegrip van hun samenstelling.
49 | Elk jaar, of, als de Vlaamse Regering dat in het kader van een bepaalde opslagvergunning nodig acht, met een hogere frequentie, dient de exploitant de volgende gegevens in bij de minister : 1° alle resultaten van de monitoring overeenkomstig artikel 48 tijdens de verslagperiode, met inbegrip van de informatie over de gebruikte monitoringstechnologie; 2° de hoeveelheden en kenmerken van de tijdens de verslagperiode geleverde en geïnjecteerde koolstofdioxidestromen, met inbegrip van de samenstelling van deze stromen, zoals geregistreerd overeenkomstig artikel 47, § 2, tweede lid; 3° het bewijs dat een financiële zekerheid of een gelijkwaardige voorziening is gesteld en aangehouden wordt overeenkomstig artikel 57 en artikel 43, 9° ; 4° alle andere informatie die de minister als relevant beschouwt om de naleving van de opslagvergunningsvoorwaarden te beoordelen en om de kennis te vergroten over het gedrag van het koolstofdioxide in de opslaglocatie.
51, § 1, eerste lid, eerste deel van de eerste volzin | Bij lekkages of significante onregelmatigheden stelt [...] de exploitant de minister onmiddellijk met een aangetekende brief in kennis (...)
51, § 1, eerste lid, laatste volzin | In geval van lekkages en significante onregelmatigheden die een lekkagerisico inhouden, stelt de exploitant ook de afdeling van het departement Leefmilieu, Natuur en Energie, bevoegd voor luchtverontreiniging, daarvan in kennis.
63/11 | De houder van een vergunning deelt elke wijziging in een vergunningscriterium, vermeld in artikel 63/5 en 63/6, onmiddellijk mee aan de Vlaamse Regering.
63/13 | De houder van een vergunning dient jaarlijks een rapport in bij de Vlaamse Regering met een overzicht van de in het voorbije jaar verrichte activiteiten, en een overzicht van de in het eerstvolgende jaar geplande activiteiten. Als er in het voorbije jaar geen activiteiten verricht zijn, of in het eerstvolgende jaar geen activiteiten gepland zijn, is de vergunninghouder niet ontslagen van zijn verplichting om dat in een jaarlijks rapport aan de Vlaamse Regering te melden. Het jaarlijkse rapport wordt ingediend uiterlijk voor het einde van de derde maand nadat een jaarlijkse periode verstreken is vanaf de datum van het besluit van de Vlaamse Regering waarbij de vergunning verleend is.
63/17, eerste lid, eerste volzin | Een vergunning kan pas worden overgedragen, inclusief het overdragen dat volgt uit wijzigingen in de vennootschapsstructuur, na de schriftelijke toestemming van de Vlaamse Regering.
```

### flemish-vlarebo-2007 p-679858637a527aedaefbd1fa (context by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
De bepalingen van artikelen 97 tot en met 100 zijn van overeenkomstige toepassing.
```

### flemish-vlarebo-2007 p-31fd4f99d7f488c72d355ecb (cited by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken :
1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren;
2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben.
De kennisgeving vermeldt in het kort de doelstelling van de bodemsaneringswerken en bevat een uitnodiging voor de plaatsbeschrijving.
```

### flemish-vlarebo-2007 p-d90202769edaa939dbd1c1a3 (context by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
Een erkende bodemsaneringsorganisatie moet de reglementering inzake overheidsopdrachten naleven voor alle aannemingen van werken, leveringen en diensten die ze in het kader van haar opdracht gunt met betrekking tot het onderzoek en de sanering van bodemverontreiniging die veroorzaakt is door de activiteit waarvoor de bodemsaneringsorganisatie is opgericht.
```

### flemish-energy-decree-2010 p-35a41aeef010376e9193425a (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Voor EPW-eenheden in nieuw op te richten woongebouwen, bedraagt het S-peil, zoals berekend in overeenstemming met de bepalingen van bijlage XIII bij dit besluit, niet meer dan:
1° S31, als de melding gedaan is of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd is vanaf 1 januari 2018;
2° S28, als de melding gedaan is of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd is vanaf 1 januari 2022.
In afwijking van het eerste lid kan voor EPW-eenheden in nieuw op te richten woongebouwen waarvan het S-peil S29, S30 of S31 bedraagt, ook voldaan worden aan het S-peil als het E-peil niet meer bedraagt dan:
1° E25, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022 tot en met 31 december 2022;
2° E20, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023.
In beide gevallen, vermeld in het tweede lid, moeten de voorwaarden, vermeld in artikel 9.1.12/2, ook vervuld zijn. In het geval, vermeld in het tweede lid, 2°, moeten de voorwaarden, vermeld in artikel 9.1.12/4, tweede lid, ook vervuld zijn.
```

### flemish-energy-decree-2010 p-08a8560d341315166bbe3d52 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§1. Bij de ingrijpende energetische renovatie van een EPW-eenheid gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen:
1° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015:
a) het E-peil is niet hoger dan E90;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
2° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020:
a) het E-peil is niet hoger dan E70;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
3° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022:
a) het E-peil is niet hoger dan E60;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-6dacdbcb13c083f40cd39c3c (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§2. Bij de ingrijpende energetische renovatie van kantoor- en schoolgebouwen gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015 :
1° het E-peil is niet hoger dan E90;
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
§2/1. Bij de ingrijpende energetische renovatie van EPN-eenheden gelden in afwijking van artikel 9.1.15, de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
1° het E-peil van EPN-eenheden met slechts één functioneel deel is niet hoger dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
Eeis, fct 2017 2018 2021 2022
Logeerfunctie 130 110 85 80
Kantoor 90 90 90 70
Onderwijs 90 90 90 65
Gezondheidszorg met verblijf 130 105 75 70
Gezondheidszorg zonder verblijf 130 110 90 75
Gezondheidszorg operatiezalen 105 80 60 60
Bijeenkomst hoge bezetting 130 100 75 75
Bijeenkomst lage bezetting 130 100 75 65
Bijeenkomst cafetaria/refter 120 100 75 65
Keuken 120 95 70 70
Handel 120 100 75 60
Sport: sporthal, sportzaal 115 85 60 60
Sport: fitness, dans 115 85 60 60
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-da7b2b1d538e7eaf6bd0d364 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 1. De Vlaamse Regering kan de de personen, vermeld in artikel 11.2.1, § 1, eerste lid, verplichten om bij de notariële overdracht in volle eigendom van het gebouw een geldig energieprestatiecertificaat aan de nieuwe eigenaar over te dragen.
```

### flemish-energy-decree-2010 p-82fbaa70c051f493d2013bc0 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
3) nieuwe installaties met een maximaal AC-vermogen van de omvormer(s) groter dan 250 kW tot en met 750 kW;
is de maximaal toegelaten bandingfactor: 0,870;
b) voor installaties met betrekking tot windenergie op land, met een maximaal vermogen per turbine tot en met 4 MWe is de maximaal toegelaten bandingfactor: 0,857;
c) voor groenestroominstallaties, voor zover ze niet tot 1° en 2° of tot de vastgelegde representatieve projectcategorieën, vermeld in artikel 6.2/1.2, behoren en een minimaal vermogen hebben van meer dan 20 MWe is de maximaal toegelaten bandingfactor: 0,940.
```

### flemish-energy-decree-2010 p-16488804c1df152158ee3dab (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend. Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding.
Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing.
In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat.
In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden.
Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd.
Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw.
```

### flemish-energy-decree-2010 p-c3c4d3cf7f8877ba29ba2831 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt.
```

### flemish-energy-decree-2010 p-44bdbc86c199ac6dd5693ae1 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
27° energieaudit onderneming: een systematische procedure met de volgende doelstellingen:
a) toereikende informatie verzamelen over het huidige energiegebruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie, of van private of publieke diensten,
b) mogelijkheden voor kosteneffectieve energiebesparing signaleren en kwantificeren
c) verslag uitbrengen van de resultaten;
27° /1 energiebalans onderneming: een systematische procedure met als doel alle energiestromen in een bepaald jaar in een bepaald gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten te inventariseren, en een overzicht van het energiegebruiksprofiel te geven;
28° energieconsulentenproject : een samenhangend geheel van activiteiten voor een specifieke doelgroep die gericht zijn op de bevordering van rationeel energiegebruik en -beheer via het voeren van campagnes en acties of informatieverzameling en -verstrekking inzake rationeel energiegebruik of de organisatie van vorming over rationeel energiegebruik;
29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;
30°...;
31° ...;
32° energiedeskundige type D : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor niet-residentiële gebouwen opmaakt;
32° /1 energie-efficiënte stadsverwarming of -koeling: de leidingen van een stadsverwarmings- en stadskoelingssysteem die een van de volgende energiebronnen of technologieën gebruikt:
a) ten minste 50% warmte uit hernieuwbare energiebronnen als vermeld in artikel 7.4.1, § 7, vierde lid;
b) ten minste 50% restwarmte, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, tweede lid, 1°, a), 2°, a), en 3° ;
c) ten minste 50% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a) of b);
d) ten minste 75% warmte uit kwalitatieve warmte-krachtkoppeling, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, vijfde lid;
e) ten minste 75% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a), b) of d);
33° energiegebruik : het elektriciteitsgebruik en het energetische gebruik van energiedragers en niet het non-energetische gebruik van energiedragers in de vorm van als grondstof ingezette energiedragers;
33° /0 energiegemeenschap: een energiegemeenschap van burgers of een hernieuwbare-energiegemeenschap;
33/1 energiehuis: lokale entiteit, zoals vermeld in titel VIII van het Energiedecreet van 8 mei 2009, en instantie die op het niveau van één of meerdere gemeenten hetzij als kredietbemiddelaar, hetzij als kredietgever diensten gericht op energiebesparende investeringen en investeringen voor de woningkwaliteit aanbiedt aan de klant, en die in hoedanigheid van kredietgever en kredietbemiddelaar aan de volgende voorwaarden voldoet:
a) over rechtspersoonlijkheid beschikken;
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b; excerpt; retrieve the complete passage with source.passages)

```text
[... 2628 characters before]
f een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het ve
[... 165 characters after]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
```

### flemish-energy-decree-2010 p-00fe90f3698c193dcca0fcde (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
67° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
```

### flemish-energy-decree-2010 p-83c75f079f03716c34475963 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04)

```text
§5 Bij de ingrijpende energetische renovatie van EPW- en EPN-eenheden wordt door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, minimaal:
1° 10 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen gehaald, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;
2° hetzij de volledige bruto energiebehoefte voor ruimteverwarming van de EPB-eenheid gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte minstens voor 100% uit hernieuwbare energiebronnen wordt geproduceerd, hetzij minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPB-eenheid uit hernieuwbare energiebronnen gehaald wanneer het volledige energieverbruik hoger is, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018.
3° hetzij de volledige bruto energiebehoefte voor ruimteverwarming en warm tapwater voor baden en douches van de EPB-eenheid gedekt door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, eerste lid, 3° en 4° of een energie-efficiënte stadsverwarming als vermeld in artikel 1.1.1, § 2, 32° /1, a), b) of c), hetzij minimaal 20 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPB-eenheid uit hernieuwbare energiebronnen gehaald als het volledige energieverbruik hoger is, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023.
Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden, vermeld in artikel 9.1.12/2, eerste lid, 1°, b, 2°, b, 3°, a en 4°, a. Het energieverbruik uit hernieuwbare energiebronnen wordt in dit geval berekend overeenkomstig de bepalingen van bijlage V, die bij dit besluit is gevoegd. Het aandeel van de productie uit hernieuwbare bronnen of restwarmte voor een systeem van externe warmtelevering kan in detail bepaald worden volgens door de minister bepaalde regels en is bij ontstentenis gelijk aan 0%. Het energieverbruik uit hernieuwbare energiebronnen door middel van participatie, vermeld in het artikel 9.1.12/2, eerste lid, 6°, wordt berekend door het participatiebedrag te delen door de bruto vloeroppervlakte.
In afwijking van het eerste lid, 3° voldoet een participant, vermeld in artikel 9.1.12/2, eerste lid, 6°, aan de voorwaarden als hij door middel van een of meer van de systemen, vermeld in het eerste lid, minimaal 30 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPB-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023.
Als niet voldaan wordt aan de verplichtingen, vermeld in het eerste lid, wordt voor EPW- en EPN-eenheden die ingrijpend energetisch worden gerenoveerd en waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, het E-peil, vermeld in paragraaf 1 en 2/1, verstrengd met 10 percent. Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
§5/1. Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in EPW- en EPN-eenheden die ingrijpend energetisch worden gerenoveerd en waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%. Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
```

### flemish-energy-decree-2010 p-ad17608588f98200dec12b48 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§6. Bij de ingrijpende energetische renovatie wordt het peil van primair energieverbruik berekend overeenkomstig de bepalingen van artikel 9.1.8 en artikel 9.1.9.
```

### flemish-energy-decree-2010 p-2a1fd55609c7df725d968b04 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing.
```

### flemish-energy-decree-2010 p-55c8933a5bc2911c750ed602 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04)

```text
§3. In afwijking van § 1 wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3, en dat in totaal slechts 1 wooneenheid bevat, het E-peil berekend voor de volledige wooneenheid. In dat geval dient het gezamenlijk E-peil te voldoen aan de eis die in § 1 wordt opgelegd.
```

### flemish-energy-decree-2010 p-057c0ef4ec012298d977a8dd (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04)

```text
§4. Indien de karakteristieken van bestaande constructies of installaties, nodig voor het bepalen van het E-peil, niet gekend zijn of niet kunnen worden vastgesteld, dan wordt gerekend met een waarde bij ontstentenis bepaald volgens nadere specificaties van de minister.
De minister kan nadere specificaties vastleggen voor de wijze waarop de karakteristieken van bestaande constructiedelen worden gestaafd.
```

### flemish-energy-decree-2010 p-22820a3f3b1e94d20399225b (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04)

```text
Sport: sauna, zwembad 115 95 75 60
Technische ruimten 90 70 50 45
Gemeenschappelijk 90 90 90 60
Andere 130 120 110 80
Onbekend 130 110 90 80
Voor EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 en die verschillende functionele delen bevatten, wordt de eis voor de EPN-eenheid bepaald als weging van de bruikbare vloeroppervlakte en de eis van elk functioneel deel ten opzichte van de volledige bruikbare vloeroppervlakte van de EPN-eenheid, conform de volgende formule, :
Eeis =
∑
Agross, fct f . Eeis, fcf f
f
Agross
waarin :
Eeis de E-peil eis voor de EPN-eenheid, (-);
Agross, fct f de bruikbare vloeroppervlakte van het functionele deel f, in m²;
Eeis, fcf f de E-peil eis voor het functionele deel f, zoals in onderstaande tabel weergegeven, (-);
Agross de totale bruikbare vloeroppervlakte van de EPN-eenheid, in m².
Er moet gesommeerd worden over alle functionele delen f van de EPN-eenheid.
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-0a1ee4ad800e1e551cfa4c48 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2.
De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0b9a46dacf78450af1bf749a (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Art. 35. In artikel 9.1.17, § 6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 13 januari 2017, wordt de zinsnede ", met uitzondering van het laatste lid van paragraaf 12.1.1 van bijlage V" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-50f1d13f5c564a434a8186e8 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-2c69bcfac4e2ce5aec1af5dc (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede ", tenzij het gebouw een zorgwoning bevat" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-219aadcb147b3ad7a79603f3 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-decree-2010 p-e771738d0b44dd7e21f5c1ff (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
In afwijking van artikel 3/1.2.1, § 1, van dit besluit wordt in bestaande gebouwen waar uiterlijk op 31 december 2016 al individuele meters voor het warmte-, koelings- of warmwaterverbruik zijn geplaatst die, bij de plaatsing, voldeden aan de op dat moment geldende vereisten van het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten, alleen overgegaan tot vervanging als de verbruiksmeters niet meer voldoen aan de vereiste nauwkeurigheidsklasse, vermeld in respectievelijk het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten. In dat geval is artikel 3/1.2.1, § 1, van overeenkomstige toepassing op de vervanging van de verbruiksmeters.
```

### flemish-energy-decree-2010 p-d6b6c7e2cea067d78e571d59 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :
1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII.
2° in de bestaande ruimten waar vensters worden vervangen, gelden geen ventilatie-eisen.
In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-a724682977772969e0e18a10 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Art. 38. Aan artikel 9.1.23 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 mei 2011, 29 november 2013 en 16 mei 2014 en 13 januari 2017, wordt een derde lid toegevoegd, dat luidt als volgt:
"In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.".
```

### flemish-energy-decree-2010 p-b6cd7c0ea2d36f673e89d5a2 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
...
```

### flemish-energy-decree-2010 p-ff24193cf788fabd82865975 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-08476a34aa176a35857a5ab4 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 2. Industriële gebouwen waarin industriële processen plaatsvinden die zelf warmte produceren en waarvoor om die reden in koeling of in een geforceerde ventilatie moet worden voorzien om een aanvaardbaar binnenklimaat te creëren, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-23c7b2d77e1ac0110ea41e08 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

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

### flemish-energy-decree-2010 p-cf2765246bd3fb9c534af65d (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk.
```

### flemish-energy-decree-2010 p-80ccc87e7e40d5bfe47131c8 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Voor gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën waarop de berekeningswijzen, vermeld in de bijlagen bij dit hoofdstuk, niet kunnen worden toegepast, kan een afwijking aangevraagd worden om te worden beoordeeld door middel van een alternatieve berekeningswijze, voor zover aangetoond kan worden dat de prestatieniveaus van het gebouw minstens gelijkwaardig zijn aan de eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-577bf33b0b25028b2d020d23 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 3. Beschermde monumenten, die worden herbouwd naar origineel model met hergebruik van de bestaande materialen en die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-5a74dbea2a485eff94d32ab1 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw.
```

### flemish-energy-decree-2010 p-12aec8aba4894187a72b6cd8 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 2. Voor industriële gebouwen waarin industriële processen plaatsvinden die zelf warmte produceren en waarvoor om die reden in koeling of in een geforceerde ventilatie moet worden voorzien om een aanvaardbaar binnenklimaat te creëren, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw.
```

### flemish-energy-decree-2010 p-a608cd1935b58eeecdf85ab5 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 1. De vrijstellingen, vermeld in artikel 9.1.23, eerste lid en artikel 9.1.24, worden voor het aanvatten van de werken en de handelingen gemeld aan het VEKA.
```

### flemish-energy-decree-2010 p-4d2b8480199f8060be72c62f (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd.
De aanvraag van een afwijking, vermeld in artikel 9.1.29/1, tweede lid, wordt ingediend namens de aangifteplichtige en kan alleen worden aangevraagd zolang een van de volgende voorwaarden niet is vervuld:
1° de EPB-eenheid is in gebruik genomen, waarbij bij nieuwbouw dit moment steeds ten laatste de eerste domiciliering van een natuurlijke persoon is;
2° de termijn van zes jaar, vermeld in artikel 11.1.8, § 1, tweede lid van het Energiedecreet van 8 mei 2009, is verstreken zonder dat een EPB-aangifte is ingediend.
Het aanvraagdossier moet minstens de plannen, de ligging, de gegevens van de bouwheer en een bewijsstuk van de aanvraagdatum van de vergunning bevatten.
Het aanvraagdossier bevat een onderbouwing van de technische, functionele of economische onhaalbaarheid van de EPB-eisen waarvoor een vrijstelling of afwijking aangevraagd wordt. De minister kan nadere regels bepalen voor de situaties die worden beschouwd als technisch, functioneel of economisch niet haalbaar.
```

### flemish-energy-decree-2010 p-5c337a17ec2744acc2a870ba (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 3. De administrateur-generaal van het VEKA kan de individuele vrijstellingen, vermeld in artikel 9.1.26 en 9.1.27, en de individuele afwijkingen, vermeld in artikel 9.1.23, tweede lid, en artikel 9.1.28, toestaan.
```

### flemish-energy-decree-2010 p-999927bcc6a1f7ec77eedff8 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04)

```text
De minister bepaalt de sectorbenaming en -indeling, de eenheden, de vorm en de structuur waaronder de gegevens, vermeld in artikel 10.1.1 tot en met 10.1.5, ter beschikking gesteld moeten worden.
```

### flemish-energy-decree-2010 p-7896c212c9d2a41d7f633c65 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
101° unieke code : een code die op een unieke wijze het energieprestatiecertificaat residentiële gebouwen of niet-residentiële gebouwen identificeert en onder andere een unieke identificatie van de ligging van het gebouw en van de energiedeskundige respectievelijk type A of type D bevat;
101° /1 uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
102° utiliteitsvoorzieningen : voorzieningen die nodig zijn voor de goede werking van de warmtekrachtinstallatie of de installatie voor productie van energie uit hernieuwbare energiebronnen, of die nodig zijn om de gebruikte energiebron voor de opwekking van elektriciteit of mechanische energie geschikt te maken;
102/1° van landbouw, aquacultuur, visserij of bosbouw afkomstige residuen: de residuen die rechtstreeks afkomstig zijn uit de landbouw, de aquacultuur, de visserij of de bosbouw, met uitsluiting van residuen van aanverwante bedrijfstakken of van verwerking;
102/2° vaste biomassa: vaste brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
102° /3 verbouwlening: de lening, vermeld in artikel 7.9.2/0/8;
102°/4 vereniging van mede-eigenaars: wat titel VII, hoofdstuk IX, afdeling II, onderafdeling I/2 betreft: de vereniging van mede-eigenaars zoals vermeld in artikel 3.86 van het Burgerlijk Wetboek, of, indien van toepassing, de deelvereniging of hoofdvereniging zoals vermeld in artikel 3.84, vierde lid, van het Burgerlijk Wetboek, elk voor de gemeenschappelijke delen waarvoor deze bevoegd zijn zoals bepaald in de basisakte;
103° verhuur :
a) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de onroerende leasing en de woninghuur van residentiële gebouwen of residentiële gebouweenheden;
b) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de handelshuur, de onroerende leasing en de concessies van niet-residentiële gebouwen of niet-residentiële gebouweenheden;
103° /1 verificatiebureau: de onafhankelijke en neutrale organisatie opgericht bij artikel 4 van de Energiebeleidsovereenkomst voor de verankering van en voor blijvende energie-efficiëntie in de Vlaamse energie-intensieve industrie;
104° ...;
104/1° vernieuwd constructieonderdeel : het constructieonderdeel waarvan de bestaande dragende structuur geheel of gedeeltelijk wordt vervangen;
104°/2 verordening (EU) 2023/2831: verordening (EU) 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun;
104° /3 verwarmingssysteem: een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling, waardoor de temperatuur wordt verhoogd;
105° vestigingseenheid : een plaats die geografisch gezien geïdentificeerd kan worden door een adres, waar ten minste een activiteit van de onderneming, de niet-commerciële instelling of de publiekrechtelijke rechtspersoon wordt uitgeoefend of vanwaaruit de activiteit wordt uitgeoefend, als vermeld in artikel I.2, 16° van het Wetboek van economisch recht;
105/1° VLAREL : het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
105° /1/1. Voertuigdelen: het systematisch en beurtelings door vooraf bepaalde personen gebruiken van één of meerdere voertuigen tegen betaling via een vereniging voor voertuigdelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
105/2° warmtekostenverdeler: een instrument om het energieverbruik van verwarmingsradiatoren onderling te verdelen;
105° /2/1 warmteopwekker: het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen:
```

### flemish-energy-decree-2010 p-395066559418d9b096c27d53 (cited by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron met behulp van een warmtepomp.
105/3° waterrijke gebieden: de gebieden met moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater, waarvan de diepte bij eb niet meer dan zes meter bedraagt;
106° welzijnsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
107° werkdag : elke dag van de week, met uitzondering van zaterdag, zondag en de wettelijke feestdagen;
107° /1 wettelijke rentevoet: wat hoofdstuk IX van titel VII betreft: de rentevoet zoals bepaald in artikel 2, § 1, van de wet van 5 mei 1865 betreffende de lening tegen interest;
108° Wonen-Vlaanderen : het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen, opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen;
108° /1° woning: wat hoofdstuk IX van titel VII betreft: elk onroerend goed of het deel ervan dat ontworpen of aangepast is om afzonderlijk te worden gebruikt, dat hoofdzakelijk bestemd is voor de huisvesting, dat gelegen is in het Vlaamse Gewest, dat dient als hoofdverblijfplaats van een gezin of alleenstaande en waarvan één of meer uitsluitend natuurlijke personen eigenaar zijn;
108° /2° woongebouw: wat afdeling I, hoofdstuk IV van titel VI en hoofdstuk XI van titel VII betreft: een gebouw met minstens twee wooneenheden of een wooneenheid en minstens een niet-residentiële eenheid;
108° /3 Woonmaatschappij: de vennootschap zoals vermeld in artikel 4.36, § 1 van de Vlaamse Codex wonen van 2021
109° zelfopwekkingsinstallatie : een elektriciteitsopwekkingsinstallatie, zonder warmtebenuttiging, waarmee een natuurlijke of rechtspersoon elektriciteit produceert die hoofdzakelijk bestemd is voor eigen gebruik;
109/1° zero-emissie voertuig : een batterij elektrisch voertuig of een voertuig uitsluitend aangedreven door een elektrische motor gevoed door een brandstofcel;
110° nieuwbouw : het optrekken van een nieuw gebouw of het optrekken van een groot nieuw deel aan een bestaand gebouw met een beschermd volume dat groter is dan 800 m3, of met minstens een wooneenheid, al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw;
111° ontmantelen : het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werken, groter is dan 3 000 m3, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving worden vervangen;
112° renovatie: voor zover het geen ontmanteling, gedeeltelijke herbouw, herbouw of ingrijpende energetisch renovatie betreft:
a) het uitvoeren van aanpassingswerkzaamheden aan een bestaand gebouw, met inbegrip van het bouwen van een klein nieuw deel aan een bestaand gebouw, waarbij het nieuwe deel een beschermd volume heeft dat kleiner is dan of gelijk is aan 800 m® en geen extra wooneenheden bevat, al dan niet voorafgegaan door sloopwerken;
b) een functiewijziging met een beschermd volume kleiner dan of gelijk aan 800m3;
113° functiewijziging: de wijziging van de functie van een bestaand gebouw of een deel ervan, waarbij na de functiewijziging, in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen of de wijziging van industrie naar residentieel of niet-residentieel gebouw, als het geen ontmanteling betreft.
```

### flemish-energy-decree-2010 p-152f4671f4746db56f0da591 (context by lk-e4b5e814-a666-47cb-b1b4-16cd0cd5eb04, lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
Als gereserveerde technische flexibiliteit wordt toegepast, ontvangen de netgebruiker en de gebruiker die aangesloten is op het plaatselijk vervoernet van elektriciteit een kostenreflectieve en transparante compensatie, die respectievelijk de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit berekent aan de hand van ten minste de volgende elementen:
1° het flexibiliteitsvolume dat is berekend volgens de specificaties die de netbeheerder bepaald heeft conform artikel 4.1.6, § 1, 15°, van het Energiedecreet van 8 mei 2009. Het flexibiliteitsvolume, waaronder het referentieprofiel dat gebruikt wordt om het flexibiliteitsvolume van de productie-installatie te bepalen, wordt op kwartierbasis bepaald en benadert de werkelijk gemoduleerde energie zo goed mogelijk;
2° een compensatie voor de gemoduleerde energie die enkel negatief kan zijn wanneer de onbalansimpact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke, op basis van:
a) de waarde van de gederfde groenestroomcertificaten in geval van productie-installaties op basis van hernieuwbare bronnen die groenestroomcertificaten ontvangen;
b) de waarde van de gederfde warmte-krachtcertificaten in geval van warmte-krachtinstallaties die warmte-krachtcertificaten ontvangen;
c) de marktprijs voor de gederfde garanties van oorsprong;
d) een financiële neutralisatie van de modulatie, tenzij de impact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke;
e) de exploitatiekosten, zoals de brandstofkosten of de kosten voor het opladen van een elektriciteitsopslagfaciliteit, die door de producent of de elektriciteitsopslagfaciliteit werden opgelopen of vermeden door de modulatie, worden in rekening gebracht bij de compensatie voor de gemoduleerde energie;
3° in geval van warmte-krachtinstallaties, de door de exploitant aangetoonde aanvullende exploitatiekosten ten gevolge van back-upwarmtevoorziening en bijkomende afname;
4° in geval van productie-installaties of elektriciteitsopslagfaciliteiten die ondersteunende diensten of flexibiliteitsdiensten leveren aan een markpartij, een aanvullende compensatie voor de door de producent of de exploitant van de elektriciteitsopslagfaciliteit aangetoonde aanvullende kosten die rechtstreeks verbonden zijn aan de modulatie.
Met behoud van toepassing van het eerste lid, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit bij de berekening van de compensatie, vermeld in het eerste lid, bijkomende elementen hanteren, op voorwaarde dat deze elementen betrekking hebben op aanvullende exploitatiekosten en dat die de waarde van de compensatie verhogen. De aanvullende exploitatiekosten komen slechts in aanmerking wanneer ze aantoonbaar zijn, rechtstreeks het gevolg zijn van de modulatie en niet op een andere manier worden vergoed.
In afwijking van het eerste lid ontvangen de netgebruikers aangesloten op laagspanning, vermeld in artikel 3.1.34/1, eerste lid, 3°, in geval van toepassing van gereserveerde technische flexibiliteit ten minste een compensatie waarvan de elektriciteitsdistributienetbeheerder de hoogte jaarlijks tegen 31 oktober bepaalt, rekening houdend met de volgende elementen:
1° de gemiddelde prijs van elektriciteit voor afname en injectie en een productieverlies van 34 kWh/kVA van het gekende omvormervermogen:
a) er wordt uitgegaan van een verlies aan zelfverbruik van 12 kWh/kVA met een afnameprijs die wordt bepaald op basis van de gemiddelde afnameprijs van de afgelopen twaalf maanden, gerekend vanaf oktober van het voorgaande jaar tot en met september van het jaar van de uitbetaling van de compensatie, hierbij wordt uitgegaan van de gemiddelde afnameprijs voor die periode van een gezin met een verbruik van 3500 kWh zoals gepubliceerd door de Vlaamse Nutsregulator;
b) er wordt uitgegaan aan een verlies aan injectie van 22 kWh/kVA met een terugleververgoeding die wordt bepaald op basis van de gemiddelde terugleververgoeding van de afgelopen twaalf maanden, gerekend vanaf oktober van het voorgaande jaar tot en met september van het jaar van de uitbetaling van de compensatie, hierbij wordt uitgegaan van de terugleververgoeding voor die periode van een woning met een enkelvoudige meter zoals gepubliceerd door de Vlaamse Nutsregulator;
2° de waarde van de gederfde groenestroomcertificaten, er wordt uitgegaan van een productieverlies van 34 kWh/kVA en dit volgens de waarde van groenestroomcertificaten als vermeld in artikel 7.1.6 van het Energiedecreet van 8 mei 2009;
3° het vermogen van de decentrale productie-installatie.
De elektriciteitsdistributienetbeheerder publiceert de berekeningswijze en het bedrag van die compensatie jaarlijks op zijn website en betaalt die compensatie jaarlijks tegen 30 november. Het recht op compensatie begint vanaf de melding, vermeld in artikel 3.1.34/1, eerste lid, 3°, en loopt zolang de netgebruiker aangesloten op laagspanning door een lokale congestie wordt getroffen
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ffbbea7a86eed6579fcb7ceb (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
5.43.2.36, 1° | de toezichthouder wordt vooraf op de hoogte gebracht van de datum en de uitvoerder van periodieke metingen. Als de meting niet uitgevoerd kan worden op het doorgegeven tijdstip, brengt de exploitant de toezichthouder daarvan uiterlijk 24 uren op voorhand op de hoogte;
5.43.2.36, 2° | voor continue metingen bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder. De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.30, §2 | De exploitant brengt de afdeling, bevoegd voor milieuhandhaving, op de hoogte van de resultaten van de controle van de geautomatiseerde meetsystemen.
5.43.3.31, eerste lid | De meet- of berekeningsresultaten worden ter inzage van de toezichthouder gehouden.
5.43.3.31, tweede lid | De exploitant registreert, verwerkt en presenteert die resultaten op zodanige wijze dat de toezichthouder kan controleren of de exploitatievoorwaarden en de emissiegrenswaarden die zijn opgenomen in de vergunning worden nageleefd.
5.43.3.31, derde lid | Voor continue metingen, uitgevoerd op stookinstallaties waarin biomassa wordt verbrand, bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder.
5.43.3.31, laatste lid | De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.32 | Voor stookinstallaties waarin biomassa wordt verbrand, wordt de toezichthouder vooraf op de hoogte gebracht van de datum en de uitvoerder van de periodieke metingen.
5.43.4.2, eerste lid | Iedere verandering van brandstof, van het zwavelgehalte van de vloeibare brandstof en van de uren van buitengebruikstelling, alsook iedere andere verandering die de toepasselijke emissiegrenswaarden beïnvloedt, wordt ingeschreven in een register, dat de exploitant ter beschikking houdt van de toezichthoudende overheid.
5.51.4.1 | De gebruiker houdt het verslag van de risicoanalyse en een register met GGO's en pathogene organismen, aangewend in het kader van ingeperkt gebruik, ter beschikking van de toezichthouders en de bevoegde instantie.
5.51.4.2, § 2, tweede lid, laatste zin | Dat controleprogramma moet ter beschikking gehouden worden van de toezichthoudende overheid.
5.53.3.2, § 1 | De meetinrichting is ofwel: 1° een vleugelradmeter of meter met schroef van het Woltman type; 2° een dynamische turbinemeter; 3° een elektromagnetische meter; 4° een ultrasone meter; 5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
5.53.3.2, § 2 | Een andere meter of meetmethode dan deze vermeld in § 1 is toegelaten mits gemotiveerde aanvraag door de exploitant en uitdrukkelijke toestemming van de vergunningverlenende overheid.
5.53.3.3, § 4 | Op elke meter staan volgende aanduidingen: 1° de naam van de fabricant of het merk van de meter; 2° het bouwjaar en het fabricagenummer; 3° de vermelding van de stroomrichting; 4° de maximale bedrijfsdruk indien deze hoger kan zijn dan 10 bar. Op koudwatermeters, zoals gedefinieerd in het koninklijk besluit van 18 februari 1977 betreffende de koudwatermeters, moeten bovendien ook volgende gegevens vermeld staan: 1° de metrologische klasse en het nominaal meetvermogen; 2° het modelgoedkeuringsteken; 3° het ijkmerkteken.
5.53.3.3, §5, derde zin | (...) een attest (...) dat op eenvoudig verzoek aan de met toezicht belaste ambtenaren wordt voorgelegd. (...)
5.53.3.3, §6, derde zin | (...) De stand van de meter wordt bij het wegnemen en het terugplaatsen genoteerd in een register. (...)
5.53.3.3, § 9 | De stand van iedere debietmeter wordt genoteerd in een register op de laatste kalenderdag van elk jaar waarin grondwater werd opgepompt en telkens wanneer, om welke reden ook, de debietmeter verwijderd of herplaatst wordt.
5.53.4.6, § 2. | De gegevens, bedoeld in artikel 5.53.4.5 en § 1, worden door de exploitant bijgehouden in een register, dat ter plaatse of in een gecentraliseerde databank van het bedrijf ter inzage wordt gehouden van de toezichthouders.
5.53.4.7 | De exploitant van een grondwaterwinning, waarvan het vergunde volume meer dan 30 000 m3 per jaar bedraagt, deelt elk jaar de resultaten van het voorgaande kalenderjaar mee van de gewonnen volumes grondwater per watervoerende laag, de analyses van het grondwater en de peilmetingen. Hij doet dit overeenkomstig de artikelen 2 en 3 van het besluit van de Vlaamse Regering tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van de deel IA en IV van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 7 januari 2005 tot wijziging van de besluiten van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, 18 maart 1997 houdende vaststelling van de modaliteiten voor aangifte van de opgepompte of gewonnen hoeveelheden grondwater door de maatschappijen die instaan voor de openbare drinkwatervoorziening ten behoeve van de bepaling van de heffing, 28 juni 2002 tot uitvoering van het Hoofdstuk IIIbis van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging en Hoofdstuk IVbis van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, 5 december 2003 tot vaststelling van het Vlaams reglement inzake afvalvoorkoming en -beheer, en 2 april 2004 tot invoering van het integrale milieujaarverslag.
5.53.4.8 | Ten laatste negentig dagen na het boren respectievelijk het herboren of de aanleg, wijziging of verbouwing van een grondwaterwinning of grondwaterwinningseenheid, waarvan het vergunde volume meer dan 30.000 m3 per jaar bedraagt, bezorgt de exploitant de volgende gegevens aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater : 7° de kwaliteit van het opgepompte grondwater
[... 180 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-8f669aa46c59c63588c9369e (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
[... 6099 characters before]
doeld in artikel 5.57.1.2, § 5, uiterlijk tegen 30 april van het jaar dat volgt op het jaar waarover de berekening gaat, bezorgd aan de in § 2 vermelde instanties.
5.60.3, § 1, laatste zin | De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
5.60.3, § 4 | Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin tenminste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen: 1° | | het volgnummer, de datum en het uur van de aanvoer; 2° | | de herkomst en de oorsprong; 3° | | de vervoerder; 4° | | de aangevoerde hoeveelheid; 5° | | opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is.
5.60.6 | De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen. De exploitant meldt elke effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
5.61.2, § 4 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd: 1° voor wat betreft de aanvoer: a) het volgnummer, de datum en het uur van de aanvoer van de uitgegraven bodem; b) de herkomst en oorsprong van de uitgegraven bodem; c) de vervoerder van de uitgegraven bodem; d) de hoeveelheid aangevoerde uitgegraven bodem; e) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aangevoerde uitgegraven bodem. 2° voor wat betreft de opslag: de plaats waar de geleverde partij opgeslagen ligt. 3° voor wat betreft de afvoer: a) de bestemming van de uitgegraven bodem; b) de vervoerder van de uitgegraven bodem; c) de hoeveelheid aangevoerde uitgegraven bodem;
6.3.0.3 | Klemtoonverlichting mag uitsluitend gericht zijn op de inrichting of onderdelen ervan.
6.3.0.4 | Lichtreclame mag de normale intensiteit van de openbare verlichting niet overtreffen.
6.5.3.1, § 1, 5° | (...) dit attest wordt ter inzage gehouden van de toezichthouder.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3ccc12d753f14c7c432aef10 (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
6.5.4.1, eerste zin | Opslaginstallaties dienen geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.1, tweede en derde zin | Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een certificaat op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit certificaat vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.2 | Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk. Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het certificaat op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype.
6.5.4.3, eerste lid | Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht : - zijn erkenningsnummer; - de datum van de plaatsing van de opslaginstallatie; - de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
6.5.4.4, eerste volzin | Bij de oplevering van de opslaginstallatie bezorgt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aan de eigenaar het certificaat van de installatie samen met de certificaten of de beproevingsverslagen van de onderdelen ervan.
6.5.4.4, tweede volzin | De eigenaar van de opslaginstallatie draagt er zorg voor dat de exploitant(en) in het bezit is (zijn) van een kopie van het certificaat van de installatie.
6.5.5.2, § 2 | Van de termijn, vermeld in § 1, kan worden afgeweken bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur van de ondergrondse houder in te schatten, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders en/of het classificeren van houders naargelang de kwaliteitstoestand. De aanvaarding van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu bevoegd voor de omgevingsvergunning en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
6.10.2.2, § 1, eerste volzin | De exploitatie van een vast opgestelde zendantenne of de verandering van een vast opgestelde zendantenne is verboden zonder conformiteitsattest, met uitzondering van straalverbindingen.
6.10.2.2, § 2, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven zoals vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 2, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 3, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 3, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 5, laatste zin | Voor die antennes dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 6 | Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2bis, §1, eerste lid | Voor de vast opgestelde zendantennes, vermeld in artikel 6.10.2.2. en waarvoor een kennisgeving geldt, wordt voorafgaand aan de exploitatie een kennisgeving ingediend via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven.
6.10.2.2bis, §1, tweede lid | Deze kennisgeving bevat volgende elementen: 1° de gegevens van de aanvrager: naam van de aanvrager, naam van de operator, namelijk een rechtspersoon of een natuurlijke persoon, in voorkomend geval, de roepnaam, telefoonnummer van de aanvrager, e-mailadres van de aanvrager, volledig adres van de aanvrager en site met vast opgestelde zendantennes; 2° de gebruikte frequentie (MHz); 3° in voorkomend geval, de gebruikte technologie en of het gaat om een actief antennesysteem; 4° vermogen, geleverd aan de antenne (dBm); 5° hoogte (centerlijn) ten opzichte van het maaiveld (m); 6° in voorkomend geval, de aanduiding binnen- of buitenantenne; 7° in voorkomend geval, afmetingen van de antenne; 8° in voorkomend geval, de visuele impact; 9° de winst (dBi); 10° in voorkomend geval, azimut (° ), het noorden is nul, het oosten 90 enzovoort (stralingsrichting); 11° antennetype: fabrikant en referentie (indien van toepassing); 12° de coördinaten van de vast opgestelde zendantenne: de coördinaten worden in Lambert72 opgegeven.
6.10.2.8, § 1 | Elke operator die een conformiteitsattest aanvraagt, is een retributie verschuldigd.
6.10.2.8, § 4 | Een bewijs van betaling van de retributi
[... 60 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fbd49334d5f470d2e608348d (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 10. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1, §4, tweede lid | Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ebe74952adfbc4561d38629c (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
ART 12. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
1.5.2.1, vierde lid, eerste zin | Bij elk volgend ingeperkt gebruik van risiconiveau 1 stuurt de gebruiker de risicoanalyse aan de technisch deskundige.
1.5.2.1, vierde lid, tweede zin | De technisch deskundige brengt de bevoegde instantie op de hoogte van de ontvangst van de risicoanalyse van het volgende gebruik van risiconiveau 1.
1.5.2.1, vierde lid, derde zin | De gebruiker kan de activiteit van risiconiveau 1 aanvangen de dag na de verzending van de risicoanalyse.
1.5.2.1, vierde lid, vierde zin | Zodra de technisch deskundige een probleem vaststelt met betrekking tot de risicoanalyse, informeert hij de bevoegde instantie daarover.
4.1.4.2 | De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
4.1.5.2 | Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherm
[... 5198 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c1992596fd3afdf4ef136c4a (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
4.1.9.2.3, §3, eerste en laatste lid | De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging. Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven. (…) Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder.
4.1.9.2.3, §3, tweede lid | De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan (…) het comité voor preventie en bescherming op het werk,(…)
4.1.9.2.4, §1 | De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging.
4.1.9.2.4, §2, eerste lid | De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder.
4.1.9.2.4, §2, tweede lid | Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt.
4.1.9.5.1, §1, 1° en 2° | De exploitant heeft ten aanzien van het comité voor preventie en bescherming op het werk de volgende verplichtingen: 1° de volgende documenten bezorgen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, een afschrift van het milieujaarverslag, vermeld in artikel 4.1.8.2; b) in voorkomend geval, een afschrift van de gevalideerde milieuverklaring; c) alle relevante documenten die verband houden met het milieu of de externe veiligheid en die door de milieureglementering opgelegd zijn; 2° de volgende documenten ter beschikking stellen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag, vermeld in artikel 4.1.8.2; b) alle al dan niet door de milieureglementering opgelegde relevante documenten die verband houden met het milieu en/of de externe veiligheid; inzonderheid de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming met toepassing van de milieureglementering aan de overheid moet verschaffen of ter inzage moet houden;
4.2.5.2.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.3.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.4.2, § 2 | De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthouders ligt.
4.3.2.2, § 3, derde lid, eerste zin | De afdeling, bevoegd voor milieuhandhaving dient tenminste 10 dagen vóór de aanvang van de werken in kennis gesteld van de aanleg van de in het eerste lid bedoelde meetputten.
4.3.2.2, § 3, derde lid, laatste zin | De exploitant moet een technische steekkaart, opgemaakt of geattesteerd door de aannemer die de meetputten heeft aangelegd, en die alle technische gegevens in verband met de constructie en de uitgevoerde testpomping bevat, ter beschikking houden van de toezichthouder.
4.3.2.3, § 3 | In het geval, vermeld in paragraaf 1, meldt de exploitant aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in paragraaf 2, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.
4.4.2.4, eerste volzin | De exploitant houdt de schoorsteenhoogteberekening, vermeld in artikel 4.4.2.3, ter beschikking van de toezichthouder.
4.4.5.3, § 1 | De in artikel 4.4.5.2. bedoelde exploitant dient zich in staat van paraatheid te houden voor het treffen van de in artikel 4.4.5.2. bedoelde maatregelen zodra: 1° ofwel het gemeten glijdend 24-uurgemiddelde (over een periode van 24 opeenvolgende uren) van zwaveldioxyde in de omgevingslucht hoger is dan 190 μg/m3; 2° ofwel gedurende drie opeenvolgende uren het gemeten uurgemiddelde van stikstofdioxide in de omgevingslucht hoger is dan 150 μg/m3.
4.4.6.2.1, § 4 | Het programma, vermeld in paragraaf 1, bestaat uit de volgende onderdelen : 1° een opdeling van de inrichting in productie-eenheden, als dat van toepassing is; 2° een inventaris van alle apparaten die het registratiecriterium overschrijden; 3° een meet- en herstelprogramma; 4° een berekening van de emissies; 5° een rapportering.
4.4.6.2.2,§ 2 | Als de meetwaarde van een gemeten apparaat het registratiecriterium overschrijdt, of als er bij een apparaat met een IR-camera een lek gedetecteerd wordt, worden binnen een termijn van twee maanden na de meting de volgende gegevens in een inventaris opgenomen of geactualiseerd: 1° identificatie van het apparaat : type, locatie, identificatienummer; 2° naam product; 3° beschrijving van de productstroom : a) gas of vloeibaar; b) gew% organische stoffen (exclusief methaan; vol% bij gassen), met een dampdruk groter dan 0,3 kPa bij 20 °C; 4° datum en resultaten van de uitgevoerde metingen; 5° de uitgevoerde herstelling en de datum van 
[... 1688 more characters]
```

### flemish-vlarem-ii-1995 p-c4c3a4e6ec867ac8165b6d9a (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART. 5.61.1. (vanaf 2019-04-01)
```

### flemish-vlarem-ii-1995 p-f55d437c2e7c034ca9618721 (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-85f270c0bb172700c3389b8d (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het Bodemdecreet van 27 oktober 2006.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-e086ad7d2f50875e58b1e001 (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 48. (vanaf 2026-11-03)
In artikel 10 van bijlage 1 bij hetzelfde besluit worden in de tabel de volgende wijzigingen aangebracht:
1° de rij
“
3.2.1, § 4, tweede lid | Wanneer dit geen afbreuk doet aan een goede taakvervulling kan, met instemming van de door de Vlaamse Regering aangewezen afdeling, voor twee of meer inrichtingen gezamenlijk een milieucoördinator worden aangesteld of kan een beroep worden gedaan op de diensten van een persoon die geen werknemer is van de exploitant.
”
wordt vervangen door de rij
“
3.2.1, §4, tweede lid | Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
”;
2° de volgende rijen worden opgeheven:
“
3.2.2, § 2 | De milieucoördinator geeft zijn advies over elke voorgenomen investering die vanuit milieu-oogpunt relevant kan zijn. Zijn advies wordt tijdig ingewonnen en het wordt voorgelegd aan het orgaan dat de beslissing neemt. Op zijn verzoek wordt hij gehoord.
3.2.2, § 3 | De milieucoördinator stelt ten behoeve van de bedrijfsleiding en, in voorkomend geval, ten behoeve van de ondernemingsraad en het comité voor veiligheid, gezondheid en verfraaiing der werkplaatsen, of bij ontstentenis van deze organen, van de vakbondsafvaardiging jaarlijks een verslag op over de wijze waarop hij zijn opdracht heeft vervuld. Dit verslag bevat onder meer een overzicht van de door hem uitgebrachte adviezen en het gevolg dat eraan werd gegeven.
3.2.3, § 3, eerste zin | De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de bevoegde afdeling.
3.2.5, tweede lid | De aanwijzing en de vervanging van een milieucoördinator-werknemer, de verwijdering uit zijn functie en de aanstelling van een tijdelijke plaatsvervanger, worden door de exploitant, onverminderd het bepaalde in artikel 3.2.3, § 3, uitgevoerd na voorafgaand akkoord van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen of, bij ontstentenis ervan, van de vakbondsafvaardiging. In geval van blijvende onenigheid in de schoot van het comité of met de vakbondsafvaardiging, wordt het advies ingewonnen van de door de Vlaamse Regering aangewezen afdeling.
”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-54afdf6cbd31b078ab35fcdd (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 49. (vanaf 2026-11-03)
In artikel 12 van bijlage 1 bij hetzelfde besluit worden in de tabel de volgende wijzigingen aangebracht:
1° de rijen
“
4.1.9.1.1, § 4 | Een milieucoördinator kan voor twee of meer inrichtingen samen worden aangesteld. Voor tot de gezamenlijke aanstelling wordt overgegaan, moet de afdeling Milieu, bevoegd voor de omgevingsvergunning, haar instemming daarmee verlenen aan de exploitant. Die instemming is echter niet vereist als: 1° het een gezamenlijke aanstelling van een erkende milieucoördinator betreft; 2° het een gezamenlijke aanstelling betreft voor verschillende inrichtingen, die samen een bedrijfslocatie vormen en onder controle staan van een natuurlijke persoon of rechtspersoon.
4.1.9.1.3, § 2 | De milieucoördinator geeft zijn advies over elke voorgenomen investering die vanuit milieuoogpunt relevant kan zijn. Zijn advies wordt tijdig ingewonnen en het wordt voorgelegd aan het orgaan dat de beslissing neemt. Op zijn verzoek wordt hij gehoord.
4.1.9.1.3, § 3, eerste en laatste lid | De milieucoördinator stelt ten behoeve van de bedrijfsleiding en, in voorkomend geval, ten behoeve van de ondernemingsraad en het comité voor preventie en bescherming op het werk, of bij ontstentenis van deze organen, van de vakbondsafvaardiging jaarlijks een verslag op over de wijze waarop hij zijn opdracht heeft vervuld. Dit verslag bevat onder meer een overzicht van de door hem uitgebrachte adviezen en het gevolg dat eraan werd gegeven. Het verslag wordt ten minste gedurende vijf kalenderjaren volgend op het kalenderjaar waarop de gegevens betrekking hebben ter inzage gehouden van de afdeling Milieu, bevoegd voor de omgevingsvergunning alsook van de toezichthoudende overheid.
4.1.9.1.4, § 1 | De aanwijzing en de vervanging van een milieucoördinator-werknemer, de verwijdering uit zijn functie en de aanstelling van een tijdelijke plaatsvervanger, worden door de exploitant, onverminderd het bepaalde in § 2, uitgevoerd na voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij ontstentenis ervan, van de vakbondsafvaardiging. In geval van blijvende onenigheid in de schoot van het comité of met de vakbondsafvaardiging, wordt het advies ingewonnen van de afdeling Milieu, bevoegd voor de omgevingsvergunning.
4.1.9.1.4, § 2, eerste lid | De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving.
4.1.9.1.4, § 2, tweede lid | Wanneer de milieucoördinator niet voldoet aan de in artikel 4.1.9.2.2 bedoelde voorwaarden of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de afdeling Milieu, bevoegd voor de omgevingsvergunning eisen dat de exploitant binnen een termijn die deze afdeling bepaalt, een andere persoon aanstelt.
4.1.9.2.6, § 1 | De volgende elementen van de in artikel 4.1.9.2.4. bedoelde milieuaudit moeten, binnen een termijn van 30 kalenderdagen na de validatie van de milieuaudit, worden meegedeeld: 1° aan de afdeling Milieu, bevoegd voor de omgevingsvergunning: de elementen bedoeld sub 1° tot en met sub 8° van artikel 4.1.9.2.5, § 2; 2° aan de Vlaamse Milieumaatschappij: de elementen bedoeld sub 1° tot en met sub 4° van artikel 4.1.9.2.5, § 2.
4.1.9.2.6, § 2 | De gevalideerde milieuaudit moet door de exploitant gedurende ten minste 5 jaar bewaard worden en ter beschikking gehouden van de toezichthouder.
4.1.9.3.1, § 1, 1° en 2° | De exploitant moet inzonderheid: 1° aan de leden van het comité voor preventie en bescherming op het werk bezorgen: a) vóór 1 april van het jaar volgend op het kalenderjaar waarop het betrekking heeft, afschrift van het milieujaarverslag bedoeld in artikel 4.1.8.2 van dit reglement; b) in voorkomend geval, een afschrift van de gevalideerde milieuverklaring als bedoeld in artikel 4.1.9.2.3 van dit reglement; c) in voorkomend geval, een afschrift van de gevalideerde milieuaudit als bedoeld in artikel 4.1.9.2.5 van dit reglement; 2° ter beschikking stellen van het comité voor preventie en bescherming op het werk: a) vóór 1 april van het jaar volgend op het kalenderjaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag bedoeld in artikel 4.1.8.2 van dit reglement; b) alle al dan niet door de milieureglementering opgelegde inlichtingen, verslagen, adviezen en documenten die verband houden met het milieu en/of de externe veiligheid; inzonderheid geldt dit voor de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming met toepassing van de milieureglementering aan de overheid dient te verschaffen of ter inzage dient te houden;
4.1.9.3.1, § 2 | De milieucoördinator bezorgt aan het comité voor preventie en bescherming op het werk: 1° vóór 1 april van het jaar volgend op het kalenderjaar waarop het betrekking heeft, het jaarverslag over de wijze waarop hij zijn opdracht heeft vervuld, dit overeenkomstig artikel 4.1.9.1.3, § 3 van dit reglement; 2° een afschrift van zijn adviezen bedoeld in § 2 van artikel 4.1.9.1.3 van dit reglement.
”
worden vervangen door de rijen
“
4.1.9.2.2, §4, eerste lid | De milieucoördinator schoolt zich permanent bij inzake mi­lieu­we­ten­schappen, inclusief milieutech­nolo­gie en -recht door relevante bijscholingen te volgen.
4.1.9.2.2, §4, tweede lid, eerste zin | De bijscholing van de milieucoördi­nator be­draagt ten minste dertig uur per kalender­jaar (…)
4.1.9.2.3, §2 | De milieucoördinator geeft advies over elke voorgenomen investering die vanuit milieuoogpunt relevant kan zijn. Dat advies wordt tijdig ingewonnen en het wordt voorgelegd aan het orgaan dat de beslissing neemt. Op verzoek van de milieucoördinator wordt die gehoord.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-761598e32351dbbea9415fbd (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
4.1.9.2.3, §3, eerste en laatste lid | De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging. Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven. (…) Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder.
4.1.9.2.3, §3, tweede lid | De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan (…) het comité voor preventie en bescherming op het werk,(…)
4.1.9.2.4, §1 | De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging.
4.1.9.2.4, §2, eerste lid | De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder.
4.1.9.2.4, §2, tweede lid | Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt.
4.1.9.5.1, §1, 1° en 2° | De exploitant heeft ten aanzien van het comité voor preventie en bescherming op het werk de volgende verplichtingen: 1° de volgende documenten bezorgen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, een afschrift van het milieujaarverslag, vermeld in artikel 4.1.8.2; b) in voorkomend geval, een afschrift van de gevalideerde milieuverklaring; c) alle relevante documenten die verband houden met het milieu of de externe veiligheid en die door de milieureglementering opgelegd zijn; 2° de volgende documenten ter beschikking stellen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag, vermeld in artikel 4.1.8.2; b) alle al dan niet door de milieureglementering opgelegde relevante documenten die verband houden met het milieu en/of de externe veiligheid; inzonderheid de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming met toepassing van de milieureglementering aan de overheid moet verschaffen of ter inzage moet houden;
”;
2° de rijen
“
4.4.7.2.10, § 2, eerste zin | Bij een toename van de opslagcapaciteit of de overslaghoeveelheden met 50 % of meer ten opzichte van de toestand in het meest recente stofrapport of addendum, stelt de exploitant een addendum bij het bestaande stofrapport, als vermeld in addendum E4, 10, van de addenda-bibliotheek die is opgenomen in bijlage 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning op.
4.4.7.2.10, § 2, tweede zin | (…)of wordt per aangetekende brief bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
”
worden vervangen door de rijen
“
4.4.7.2.10, §2, eerste zin | Bij een toename van de opslagcapaciteit of de overslaghoeveelheden met 50% of meer ten opzichte van de toestand in het meest recente stofrapport of in de update van het stofrapport stelt de exploitant een aangepast stofrapport op.
4.4.7.2.10, §2, tweede zin | Dat aangepaste stofrapport wordt toegevoegd aan addendum E4, 10, van de addendabibliotheek die is opgenomen in bijlage 2 bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning bij de eerstvolgende aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-117f60cb3c54c6c7fd4f83a3 (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
5.43.2.36, 1° | de toezichthouder wordt vooraf op de hoogte gebracht van de datum en de uitvoerder van periodieke metingen. Als de meting niet uitgevoerd kan worden op het doorgegeven tijdstip, brengt de exploitant de toezichthouder daarvan uiterlijk 24 uren op voorhand op de hoogte;
5.43.2.36, 2° | voor continue metingen bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder. De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.30, §2 | De exploitant brengt de afdeling, bevoegd voor milieuhandhaving, op de hoogte van de resultaten van de controle van de geautomatiseerde meetsystemen.
5.43.3.31, eerste lid | De meet- of berekeningsresultaten worden ter inzage van de toezichthouder gehouden.
5.43.3.31, tweede lid | De exploitant registreert, verwerkt en presenteert die resultaten op zodanige wijze dat de toezichthouder kan controleren of de exploitatievoorwaarden en de emissiegrenswaarden die zijn opgenomen in de vergunning worden nageleefd.
5.43.3.31, derde lid | Voor continue metingen, uitgevoerd op stookinstallaties waarin biomassa wordt verbrand, bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder.
5.43.3.31, laatste lid | De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.32 | Voor stookinstallaties waarin biomassa wordt verbrand, wordt de toezichthouder vooraf op de hoogte gebracht van de datum en de uitvoerder van de periodieke metingen.
5.43.4.2, eerste lid | Iedere verandering van brandstof, van het zwavelgehalte van de vloeibare brandstof en van de uren van buitengebruikstelling, alsook iedere andere verandering die de toepasselijke emissiegrenswaarden beïnvloedt, wordt ingeschreven in een register, dat de exploitant ter beschikking houdt van de toezichthoudende overheid.
5.51.4.1 | De gebruiker houdt het verslag van de risicoanalyse en een register met GGO's en pathogene organismen, aangewend in het kader van ingeperkt gebruik, ter beschikking van de toezichthouders en de bevoegde instantie.
5.51.4.2, § 2, tweede lid, laatste zin | Dat controleprogramma moet ter beschikking gehouden worden van de toezichthoudende overheid.
5.53.3.2, § 1 | De meetinrichting is ofwel: 1° een vleugelradmeter of meter met schroef van het Woltman type; 2° een dynamische turbinemeter; 3° een elektromagnetische meter; 4° een ultrasone meter; 5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
5.53.3.2, § 2 | Een andere meter of meetmethode dan deze vermeld in § 1 is toegelaten mits gemotiveerde aanvraag door de exploitant en uitdrukkelijke toestemming van de vergunningverlenende overheid.
5.53.3.3, § 4 | Op elke meter staan volgende aanduidingen: 1° de naam van de fabricant of het merk van de meter; 2° het bouwjaar en het fabricagenummer; 3° de vermelding van de stroomrichting; 4° de maximale bedrijfsdruk indien deze hoger kan zijn dan 10 bar. Op koudwatermeters, zoals gedefinieerd in het koninklijk besluit van 18 februari 1977 betreffende de koudwatermeters, moeten bovendien ook volgende gegevens vermeld staan: 1° de metrologische klasse en het nominaal meetvermogen; 2° het modelgoedkeuringsteken; 3° het ijkmerkteken.
5.53.3.3, §5, derde zin | (...) een attest (...) dat op eenvoudig verzoek aan de met toezicht belaste ambtenaren wordt voorgelegd. (...)
5.53.3.3, §6, derde zin | (...) De stand van de meter wordt bij het wegnemen en het terugplaatsen genoteerd in een register. (...)
5.53.3.3, § 9 | De stand van iedere debietmeter wordt genoteerd in een register op de laatste kalenderdag van elk jaar waarin grondwater werd opgepompt en telkens wanneer, om welke reden ook, de debietmeter verwijderd of herplaatst wordt.
5.53.4.6, § 2. | De gegevens, bedoeld in artikel 5.53.4.5 en § 1, worden door de exploitant bijgehouden in een register, dat ter plaatse of in een gecentraliseerde databank van het bedrijf ter inzage wordt gehouden van de toezichthouders.
5.53.4.7 | De exploitant van een grondwaterwinning, waarvan het vergunde volume meer dan 30 000 m3 per jaar bedraagt, deelt elk jaar de resultaten van het voorgaande kalenderjaar mee van de gewonnen volumes grondwater per watervoerende laag, de analyses van het grondwater en de peilmetingen. Hij doet dit overeenkomstig de artikelen 2 en 3 van het besluit van de Vlaamse Regering tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van de deel IA en IV van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 7 januari 2005 tot wijziging van de besluiten van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, 18 maart 1997 houdende vaststelling van de modaliteiten voor aangifte van de opgepompte of gewonnen hoeveelheden grondwater door de maatschappijen die instaan voor de openbare drinkwatervoorziening ten behoeve van de bepaling van de heffing, 28 juni 2002 tot uitvoering van het Hoofdstuk IIIbis van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging en Hoofdstuk IVbis van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, 5 december 2003 tot vaststelling van het Vlaams reglement inzake afvalvoorkoming en -beheer, en 2 april 2004 tot invoering van het integrale milieujaarverslag.
5.53.4.8 | Ten laatste negentig dagen na het boren respectievelijk het herboren of de aanleg, wijziging of verbouwing van een grondwaterwinning of grondwaterwinningseenheid, waarvan het vergunde volume meer dan 30.000 m3 per jaar bedraagt, bezorgt de exploitant de volgende gegevens aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater : 7° de kwaliteit van het opgepompte grondwater
[... 180 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-e622d3a2a0cc2d4154132f49 (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
[... 6139 characters before]
doeld in artikel 5.57.1.2, § 5, uiterlijk tegen 30 april van het jaar dat volgt op het jaar waarover de berekening gaat, bezorgd aan de in § 2 vermelde instanties.
5.60.3, § 1, laatste zin | De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
5.60.3, § 4 | Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin tenminste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen: 1° | | het volgnummer, de datum en het uur van de aanvoer; 2° | | de herkomst en de oorsprong; 3° | | de vervoerder; 4° | | de aangevoerde hoeveelheid; 5° | | opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is.
5.60.6 | De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen. De exploitant meldt elke effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
5.61.2, § 4 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd: 1° voor wat betreft de aanvoer: a) het volgnummer, de datum en het uur van de aanvoer van de uitgegraven bodem; b) de herkomst en oorsprong van de uitgegraven bodem; c) de vervoerder van de uitgegraven bodem; d) de hoeveelheid aangevoerde uitgegraven bodem; e) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aangevoerde uitgegraven bodem. 2° voor wat betreft de opslag: de plaats waar de geleverde partij opgeslagen ligt. 3° voor wat betreft de afvoer: a) de bestemming van de uitgegraven bodem; b) de vervoerder van de uitgegraven bodem; c) de hoeveelheid aangevoerde uitgegraven bodem;
6.3.0.3 | Klemtoonverlichting mag uitsluitend gericht zijn op de inrichting of onderdelen ervan.
6.3.0.4 | Lichtreclame mag de normale intensiteit van de openbare verlichting niet overtreffen.
6.5.3.1, § 1, 5° | (...) dit attest wordt ter inzage gehouden van de toezichthouder.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-0f9bf9d65cd5b346d3c802b5 (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
6.5.4.1, eerste zin | Opslaginstallaties dienen geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.1, tweede en derde zin | Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een certificaat op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit certificaat vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.2 | Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk. Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het certificaat op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype.
6.5.4.3, eerste lid | Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht : - zijn erkenningsnummer; - de datum van de plaatsing van de opslaginstallatie; - de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
6.5.4.4, eerste volzin | Bij de oplevering van de opslaginstallatie bezorgt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aan de eigenaar het certificaat van de installatie samen met de certificaten of de beproevingsverslagen van de onderdelen ervan.
6.5.4.4, tweede volzin | De eigenaar van de opslaginstallatie draagt er zorg voor dat de exploitant(en) in het bezit is (zijn) van een kopie van het certificaat van de installatie.
6.5.5.2, § 2 | Van de termijn, vermeld in § 1, kan worden afgeweken bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur van de ondergrondse houder in te schatten, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders en/of het classificeren van houders naargelang de kwaliteitstoestand. De aanvaarding van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu bevoegd voor de omgevingsvergunning en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
6.10.2.2, § 1, eerste volzin | De exploitatie van een vast opgestelde zendantenne of de verandering van een vast opgestelde zendantenne is verboden zonder conformiteitsattest, met uitzondering van straalverbindingen.
6.10.2.2, § 2, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven zoals vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 2, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 3, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 3, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 5, laatste zin | Voor die antennes dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 6 | Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2bis, §1, eerste lid | Voor de vast opgestelde zendantennes, vermeld in artikel 6.10.2.2. en waarvoor een kennisgeving geldt, wordt voorafgaand aan de exploitatie een kennisgeving ingediend via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven.
6.10.2.2bis, §1, tweede lid | Deze kennisgeving bevat volgende elementen: 1° de gegevens van de aanvrager: naam van de aanvrager, naam van de operator, namelijk een rechtspersoon of een natuurlijke persoon, in voorkomend geval, de roepnaam, telefoonnummer van de aanvrager, e-mailadres van de aanvrager, volledig adres van de aanvrager en site met vast opgestelde zendantennes; 2° de gebruikte frequentie (MHz); 3° in voorkomend geval, de gebruikte technologie en of het gaat om een actief antennesysteem; 4° vermogen, geleverd aan de antenne (dBm); 5° hoogte (centerlijn) ten opzichte van het maaiveld (m); 6° in voorkomend geval, de aanduiding binnen- of buitenantenne; 7° in voorkomend geval, afmetingen van de antenne; 8° in voorkomend geval, de visuele impact; 9° de winst (dBi); 10° in voorkomend geval, azimut (° ), het noorden is nul, het oosten 90 enzovoort (stralingsrichting); 11° antennetype: fabrikant en referentie (indien van toepassing); 12° de coördinaten van de vast opgestelde zendantenne: de coördinaten worden in Lambert72 opgegeven.
6.10.2.8, § 1 | Elke operator die een conformiteitsattest aanvraagt, is een retributie verschuldigd.
6.10.2.8, § 4 | Een bewijs van betaling van de retributi
[... 60 more characters]
```

### flemish-energy-decree-2010 p-2ef28a7bf54b006eec38006f (context by lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
97° specifiek energiegebruik : het energiegebruik per eenheid van product van een bepaalde kwaliteit;
97°/0 stadsverwarmings- en stadskoelingssystemen: installaties voor warmte- of koudeopwekking en het netwerk voor de opslag en distributie van warmte of koude, bestaande uit zowel primaire transmissienetwerken als secundaire pijpleidingnetwerken voor de levering van warmte of koude aan consumenten. Wanneer hier sprake is van “stadsverwarming”, moet dit worden begrepen als stadsverwarmings- en/of stadskoelingssystemen, al naar gelang de netwerken samen of apart warmte of koude leveren;
97/1° standaarddossier: dossier inzake de aanvraag tot toekenning van groenestroomcertificaten en garanties van oorsprong aan een installatie die elektriciteit produceert uit zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
97/3° standaardwaarde : een waarde die is afgeleid van een typische waarde middels toepassing van tevoren vastgestelde factoren en die, onder welomschreven voorwaarden, gebruikt mag worden in plaats van een feitelijke waarde;
98° stedenbouwkundige vergunning : de stedenbouwkundige vergunning, vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
98°/0 stekkerzonnepaneel: een mobiel decentraal elektriciteitsproductie-toestel voor zonne-energie dat zonder vaste verbinding wordt gekoppeld aan de elektrische binneninstallatie via een stopcontact;
98°/0/1 steunregeling voor hernieuwbare energie: een instrument, regeling of mechanisme, toegepast door een lidstaat of een groep lidstaten, die het gebruik van energie uit hernieuwbare bronnen bevordert door de kosten van deze energievorm te verlagen, de verkoopprijs te verhogen of het volume aangekochte energie te vergroten door een verplichting tot het gebruik van energie uit hernieuwbare bronnen of op een andere wijze; dit omvat, maar blijft niet beperkt tot, investeringssteun, belastingvrijstelling of -verlaging, terugbetaling van belasting, steunregelingen voor verplichting tot het gebruik van energie uit hernieuwbare bronnen, met inbegrip van regelingen betreffende groenestroomcertificaten, en rechtstreekse prijssteunregelingen, met inbegrip van feed-in-tarieven en degressieve of vaste premiebetalingen;
98/1° stronk: het gedeelte van een boom dat aan de wortel blijft vastzitten nadat de stam is geveld;
99° ...
99/1° tak: een uitspruitsel uit een stam of stengel of een secundaire stam of stengel die uit de hoofdstam of -stengel van een plant voortkomt;
99/1/1° taxidiensten: de taxidiensten vermeld in artikel 2, 4°, van het decreet van 20 april 2001 betreffende de organisatie van het personenvervoer over de weg;
99° /2 tariefperiode: een weerkerende periode in de tijd waarover meetgegevens gecumuleerd worden en waarop een overeenkomstig nettarief toegepast kan worden;
99° /2/1 telecontrole: een centraal besturingssysteem dat de netbeheerder de mogelijkheid geeft om beperkingen op te leggen overeenkomstig de regels van het toepasselijke technisch reglement;
99° /3 terugleveringscontract: contract dat de relatie regelt tussen de netgebruiker en de koper van de elektriciteit die de netgebruiker injecteert in het net;
99°/4 thermisch net: een warmte- of koudenet inclusief productie- en backup-infrastructuur en de bijhorende ondersteunende diensten;
100° thermisch rendement : nuttige warmte, gedeeld door het totale brandstofverbruik, uitgedrukt op de onderste verbrandingswaarde;
100°/0 thuisbatterij: voor de toepassing van titel VIII, hoofdstuk V, een stationaire installatie voor elektrochemische opslag van elektriciteit met een nominale capaciteit van meer dan 2 kWh, die geschikt is voor installatie en gebruik in een huishoudelijke omgeving;
100°/0/1 toegang weigeren tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld: de situatie waarin, nadat door de netbeheerder een aangetekende ingebrekestelling verstuurd werd, geen toegang verleend werd tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld binnen de door de netbeheerder vooropgestelde termijn;
100/1° typische waarde : een raming van de broeikasgasemissie en broeikasgasemissiereductie voor een bepaalde productieketen van vloeibare biomassa of biomassabrandstoffen, die representatief is voor het verbruik in de Unie;
100/2° uitkapbos: ongelijkjarig en meestal meersoortig bos waaruit periodiek bomen worden geoogst terwijl het bos tot in lengte van jaren in stand blijft. Hier vindt dus geen vlaktegewijze eindkap plaats;
```

### flemish-energy-decree-2010 p-529d425bbe28251596643a74 (cited by lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
67° /1 naastgelegen parkeerterrein: een parkeerterrein bij een gebouw dat wordt gebruikt door de gebruikers van het gebouw en dat op de eigen site ligt;
68° nachtmeter : elektriciteitsmeter waarmee het verbruik wordt gemeten tijdens de stille uren, zoals vastgelegd door de netbeheerder;
68/1° Na-isoleren : het aanbrengen van isolatiemateriaal aan de buitenzijde van, de binnenzijde van of tussen de bestaande scheidingsconstructie die het beschermd volume omhult;
68/2° natuurlijk bos: bos dat van nature is ontstaan en zich langs natuurlijke weg heeft ontwikkeld;
69° nettoafname : de afgenomen brutohoeveelheid elektriciteit, verminderd met de geïnjecteerde hoeveelheid elektriciteit op hetzelfde aansluitingspunt;
70° netto-elektriciteitsproductie :
a) voor de toepassing van titel VI, de geproduceerde elektriciteit, verminderd met de gemeten elektriciteitsafname of de equivalente elektriciteitsafname van de utiliteitsvoorzieningen die horen bij de productie-installatie. Als die utiliteitsvoorzieningen andere energiebronnen dan elektriciteit, mechanische energie of thermische energie gebruiken, wordt de equivalente elektriciteitsafname berekend als de elektriciteit die in een referentie-installatie met dezelfde hoeveelheid energie kan worden opgewekt. Voorzieningen die nodig zijn om de brandstof voor de productie-installatie te produceren, uitgaande van dierlijke mest, afvalwater of organisch-biologische afvalstoffen, worden niet als utiliteitsvoorzieningen beschouwd op voorwaarde dat wordt aangetoond dat het energieverbruik van die voorzieningen ook noodzakelijk is als ze niet zouden worden aangewend voor energierecuperatie;
b) voor de toepassing van titel X, de brutogeproduceerde elektriciteit, verminderd met de elektriciteitsafname van de utiliteitsvoorzieningen die bij de productie-installatie horen;
70° /1 niet-energiezuinige woning of appartement: een woning of collectief woongebouw met een energielabel E of F dat in het Vlaamse Gewest ligt en een appartement met een energielabel E of F dat in het Vlaamse Gewest ligt, en waarbij dat energielabel blijkt uit een energieprestatiecertificaat dat niet ouder is dan 2019;
71° niet-huishoudelijke eindafnemer : elke eindafnemer die niet voldoet aan de definitie van huishoudelijke eindafnemer;
72° ...;
72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :
a) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;
b) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;
c) werkplaatsen;
d) industriële gebouweenheden;
e) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;
f) elektriciteitscabines;
72° /1 ...;
72° /1/1 ...;
```

### flemish-energy-decree-2010 p-0b569ef6c80341f0b276a9de (context by lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
72° /1/1/1 no-regret maatregelen: "maatregelen met een terugverdientijd van minder dan drie jaar;
72°/1/2 nuttige groene warmte : groene warmte die voor ruimteverwarming of -koeling, sanitair warm water of als proceswarmte wordt aangewend, en die wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
72°/2 nuttige-groenewarmte-installatie : een installatie, gelegen in het Vlaamse Gewest die nuttige groene warmte opwekt en waarbij het geheel of een gedeelte van de in de installatie opgewekte warmte niet wordt gebruikt in een kwalitatieve warmtekrachtkoppelingsinstallatie of waarbij het geheel of een gedeelte van de in de installatie gebruikte warmte niet afkomstig is van een kwalitatieve warmtekrachtkoppelingsinstallatie;
73° nuttige warmte : warmte die in een warmtekrachtinstallatie wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
73°/0 omgevingsenergie: van nature voorkomende thermische energie en geaccumuleerde energie in het milieu met afgebakende grenzen, die in de omgevingslucht, met uitzondering van afvoerlucht, of in oppervlakte- of rioolwater kan worden opgeslagen;
73/1° omgevingsvergunning voor stedenbouwkundige handelingen : de omgevingsvergunning voor stedenbouwkundige handelingen als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening en artikel 2, eerste lid, 7°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
73° /2 Omgevingsvergunningenbesluit: het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
74° onafhankelijke bestuurder : elke bestuurder die een natuurlijke persoon of een eenpersoonsvennootschap met een natuurlijke persoon als aandeelhouder is en die :
a) geen goederen of diensten levert aan en geen significant vermogensbelang heeft in een vennootschap of vereniging die goederen of diensten levert aan de netbeheerder, zijn werkmaatschappij of aan met de netbeheerder verbonden of geassocieerde ondernemingen;
b) geen lid is van het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en die geen familiebanden tot en met de derde graad heeft met een lid van dat orgaan;
c) geen enkele functie of activiteit uitoefent, al dan niet bezoldigd, voor een producent, een invoerder van buitenlands aardgas, een houder van een leveringsvergunning, een tussenpersoon, een aanbieder van energiediensten, een ESCO, een aggregator of een dominerende aandeelhouder, en die zo'n functie of activiteit niet heeft uitgeoefend tijdens de twaalf maanden voor zijn benoeming als bestuurder van de netbeheerder;
d) geen enkele andere, directe of indirecte, relatie onderhoudt met een van de personen, vermeld in punt c), of met daarmee verbonden of geassocieerde ondernemingen die, volgens de Vlaamse Nutsregulator, zijn oordeel kunnen beïnvloeden;
75° onderste verbrandingswaarde : de hoeveelheid warmte die vrijkomt bij de volledige verbranding van een brandstof, zonder condensatie van de waterdamp in de verbrandingsgassen;
76° onderwijsinstelling : alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
77° ...;
77°/0 oorsprongsgebied: het geografisch omschreven gebied waar de grondstof voor bosbiomassa vandaan komt, waarvan betrouwbare en onafhankelijke informatie beschikbaar is en waar de omstandigheden voldoende homogeen zijn om het risico inzake de duurzaamheids- en rechtmatigheidskenmerken van de bosbiomassa te beoordelen;
77/1° Oplaadpunt voor hoog vermogen: een oplaadpunt met een vermogen boven 22 kW waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig; oplaadpunten voor hoog vermogen met wisselstroom (AC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het type 2, zoals nader omschreven in norm EN62196-2; oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het gecombineerde AC/DC laadsysteem van het type "Combo 2", zoals nader omschreven in norm EN62196-3;
77/2° oplaadpunt voor normaal vermogen: een oplaadpunt met een vermogen van hoogstens 22 kW, waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig, met uitzondering van voorzieningen met een vermogen van hoogstens 3,7 kW, die in particuliere huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling er niet in bestaat elektrische voertuigen op te laden, die niet publiek toegankelijk zijn en die uitgerust zijn met contactdozen of voertuigconnectoren van het type 2, zoals nader omschreven in norm EN62196-2;
78° organisch-biologische stoffen of afvalstoffen : organische stoffen van biologische oorsprong of afvalstoffen van biologische oorsprong, meer bepaald stoffen die via natuurlijke biologische processen in een korte tijdspanne kunnen worden omgezet in elementaire chemische bouwstenen;
78° /1 parkeergebouw: een bouwwerk dat een voor mensen toegankelijk overdekt geheel vormt en dat commercieel wordt uitgebaat om auto's te laten parkeren;
```

### flemish-energy-decree-2009 p-b0446014140a71b8450e00f3 (context by lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
De Vlaamse Regering zorgt voor een certificatieregeling voor aannemers van hernieuwbare energiesystemen en energie-efficientiesystemen, in ieder geval voor kleinschalige warmwaterketels en verwarmingsketels op biomassa, fotovoltaïsche en thermische systemen op zonne-energie, ondiepe geothermische systemen en warmtepompen en aannemers van daarmee verband houdende energiediensten.
De Vlaamse Regering legt de procedure voor de certificering en de procedure en voorwaarden voor de schorsing en intrekking van die certificering vast. De Vlaamse Regering legt ook de kwaliteitseisen vast en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering erkent certificaten als gelijkwaardig die door andere lidstaten of andere gewesten overeenkomstig de criteria van de richtlijn 2009/28/EG zijn afgegeven.
```

### flemish-energy-decree-2009 p-b711e41ae1517a940d4c4f17 (cited by lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 1. De Vlaamse Regering bepaalt de EPB-eisen waaraan gebouwen moeten voldoen waarvoor een aanvraag tot het verkrijgen van een de omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt ingediend.
De invoering van de meldingsplicht, vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 laat voor de gebouwen, vermeld in het eerste lid, de door de Vlaamse Regering op grond van het eerste lid vastgestelde EPB-eisen onverminderd van toepassing.
Bij het vaststellen van de eisen wordt een onderscheid gemaakt tussen nieuwe en bestaande gebouwen. Er kan ook een onderscheid gemaakt worden tussen verschillende categorieën gebouwen. De Vlaamse Regering bepaalt welke EPB-eisen overeenkomen met een bijna-energieneutraal gebouw. De Vlaamse Regering zorgt er in dat kader voor dat :
1° uiterlijk op 1 januari 2021 de EPB-eisen voor alle nieuwe gebouwen overeenkomen met de EPB-eisen voor bijna-energieneutrale gebouwen;
2° na 31 december 2018 nieuwe gebouwen waarin overheidsinstanties zijn gehuisvest die eigenaar zijn van deze gebouwen, bijna-energieneutrale gebouwen zijn.
Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn.
Indien een gebouw waarvoor geen energie wordt verbruikt om een specifieke binnentemperatuur te verkrijgen, binnen de twaalf maanden na de ingebruikname van de werken waarvoor conform artikel 4.2.1, 1°, 6° en 7°, en artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 een omgevingsvergunning werd aangevraagd of een melding werd gedaan, wordt aangepast om alsnog energie te verbruiken om een specifiek binnenklimaat te creëren, dan moet alsnog worden voldaan aan de EPB-eisen die van toepassing zouden zijn geweest mocht in het gebouw vanaf het begin energie zijn verbruikt om een specifiek binnenklimaat te creëren.
In afwijking van het vijfde lid kan de Vlaamse Regering een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (context by lk-f970e550-2c07-4677-98cf-aec49f1adb0b)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```


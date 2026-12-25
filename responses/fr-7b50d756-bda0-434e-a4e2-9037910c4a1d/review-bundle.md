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
  "seconds": 11.3,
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

## lk-168338db-2e35-43b1-8915-bcb7091fa213

- inputSha256: `d36d93f3a2a988ff732bca56b8415dad4e18b45d006b5c9245c8b0a6c583c3f5`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (context), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (cited), ghent-lez-price-regulation-2025-12-17/p-63f3dd8d771ec335c9babee2 (cited), ghent-lez-price-regulation-2025-12-17/p-d86e2155567e28ac703e97e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-168338db-2e35-43b1-8915-bcb7091fa213","kind":"financial","title":"Ghent LEZ fee regulation, art. 4 § 1 a (base tariffs 2026): the ordinary admission fee applies to M or N diesel vehicles of Euro 4/IV not eligible for the reduced tariff, and to M or N diesel vehicles of Euro 3/III that are specially equipped (by construction, equipment or other permanent features) for supervision, inspection and maintenance of infrastructure and installations of general interest, or are used by or for the army, police, road manager, civil protection or fire brigade for emergencies or rescue, and to ceremonial vehicles; per 1 week / 1 month / 4 months / 1 year: class A EUR 30/60/160/420, class B EUR 45/105/350/1,010, class C EUR 55/140/475/1,405","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-efce293da44c093a358a71ea","quote":"Voor volgende voertuigen geldt er een gewoon tarief:\n- de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV en die niet onder b. vallen;\n- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan\nEuronorm 3 of III en die ofwel:\no blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust\nvoor toezicht, controle en onderhoud van infrastructuur en installaties van\nalgemeen belang;\no door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-63f3dd8d771ec335c9babee2","quote":"bescherming of de brandweer, gebruikt worden voor noodsituaties of voor\nreddingsoperaties (zie art. 2, Definities);\n- de motorvoertuigen die vallen onder categorie M of N en die bedoeld zijn voor ceremonieel\nvervoer (zie art. 2, Definities)."},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-63f3dd8d771ec335c9babee2","quote":"GEWOON TARIEF 1 week 1 maand 4 maand 1 jaar\n(basistarief 2026 in euro)\nTariefklasse A 30 60 160 420\nTariefklasse B 45 105 350 1010\nTariefklasse C 55 140 475 1405"}],"actor":{"text":"Applicant for a paid LEZ admission for a vehicle in the ordinary-tariff group (for example a contractor's Euro 4 diesel van, or a Euro 3 diesel vehicle specially equipped for infrastructure maintenance).","evidenceIds":["e1"]},"action":{"text":"Pays the ordinary tariff for the chosen admission period and tariff class.","evidenceIds":["e1","e3"]},"conditions":[{"text":"M or N diesel vehicles meeting Euro 4/IV that do not fall under the reduced tariff (b).","evidenceIds":["e1"]},{"text":"M or N diesel vehicles meeting Euro 3/III that are, by construction, equipment or other permanent features, specially equipped for supervision, inspection and maintenance of infrastructure and installations of general interest.","evidenceIds":["e1"]},{"text":"M or N diesel vehicles meeting Euro 3/III used by or for the army, police, road manager, civil protection or fire brigade for emergencies or rescue operations, and M or N vehicles intended for ceremonial transport.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Base tariffs 2026 in euro for 1 week / 1 month / 4 months / 1 year: class A 30 / 60 / 160 / 420; class B 45 / 105 / 350 / 1,010; class C 55 / 140 / 475 / 1,405.","evidenceIds":["e3"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 4 is marked as amended by the council in December 2025 with effect from 1 January 2026; the amounts are 2026 base tariffs. Whether this version is still in force on 9 December 2026, and any later amendment, was not verified.","Which vehicles need a paid admission at all, and the definitions (Euro norms, emergency use, ceremonial transport, ambulant trade) follow the Ghent LEZ regulation and the Flemish LEZ decree (other sources such as ghent-lez-regulation-2026), which were not re-read here; the fee regulation does not itself grant access.","Amounts are 2026 base tariffs and are indexed yearly (see the indexation proposition of this batch); the regulation does not say whether amounts include VAT. The higher tariffs I and II for ambulant trade (art. 4 § 1 c), the LEZ day pass (EUR 45) and the late-registration fee (EUR 75) in p-d86e2155567e28ac703e97e2 and p-3336bf12d6708f70779b5713 were read and not claimed.","Whether a given construction vehicle is 'specially equipped for supervision, inspection and maintenance of infrastructure' is a matter for the LEZ regulation and the city; Flie must not decide it.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1e98d88f-b74e-497c-a2d4-5de98253f3db

- inputSha256: `fd14cfa0b450519d508564d5ea8b1913c9f6381c79d17a6fbfac2dcb2da3e6af`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (context), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (cited), ghent-lez-price-regulation-2025-12-17/p-cc341a0968a19f16c0cd37dd (cited), ghent-lez-price-regulation-2025-12-17/p-f8716e1bc5fade973442e0b4 (cited), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e98d88f-b74e-497c-a2d4-5de98253f3db","kind":"definition","title":"Ghent LEZ fee regulation, arts. 1-3 (consolidated to 17 December 2025): since 1 January 2020 Ghent levies a fee for granting access to the Ghent low-emission zone to certain vehicles that under the Flemish Government decision on low-emission zones (besluit van de Vlaamse Regering) have no access; terms follow the Ghent LEZ regulation; there are three tariff classes: A (M1), B (M2 up to 5 t and N1 up to 3.5 t) and C (M3 above 5 t, N2, N3 and wheeled agricultural or forestry tractors T)","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-242f7729396231c7282e26a4","quote":"Vanaf 1 januari 2020 wordt een retributie geheven op de diensten verleend aan bepaalde\nvoertuigen die overeenkomstig het besluit van de Vlaamse Regering betreffende lage-emissiezones\nvanaf 1 januari 2020 geen toegang hebben tot de lage-emissiezone Gent"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-242f7729396231c7282e26a4","quote":"De diensten bestaan uit\nhet verlenen van de toegang tot de lage-emissiezone"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-cc341a0968a19f16c0cd37dd","quote":"De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens de\ndefinities van bovenvermeld LEZ-reglement"},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:"},{"id":"e5","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"A M1 Motorvoertuig voor het vervoer van passagiers ontworpen en\ngebouwd met ten hoogste acht zitplaatsen"},{"id":"e6","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"B M2, N1 Motorvoertuig voor het vervoer van passagiers ontworpen en"},{"id":"e7","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Motorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van ten hoogste 3,5 ton."},{"id":"e8","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"C M3, N2, N3, T Motorvoertuig voor het vervoer van passagiers ontworpen en"},{"id":"e9","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Land- en bosbouwtrekkers op wielen."},{"id":"e10","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"gebouwd met meer dan acht zitplaatsen, die van de bestuurder\nniet meegerekend, en met een maximale massa van ten hoogste 5\nton"},{"id":"e11","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"niet meegerekend, en met een maximale massa van meer dan 5\nton; Motorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van meer dan 3,5 ton, doch niet\nmeer dan 12 ton;\nMotorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van meer dan 12 ton;"}],"actor":{"text":"The City of Ghent, levying the fee on applicants for LEZ access (for example a contractor whose van or truck does not meet the LEZ access criteria).","evidenceIds":["e1"]},"action":{"text":"Charges a fee for granting access to the Ghent LEZ to certain vehicles that have no access under the Flemish Government decision on low-emission zones, by tariff class.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Terms are understood as defined in the Ghent LEZ regulation and its later amendments.","evidenceIds":["e3"]}],"timing":[{"text":"The fee applies from 1 January 2020.","evidenceIds":["e1"]}],"quantities":[{"text":"Class A: category M1 (passenger vehicles with at most eight seats besides the driver).","evidenceIds":["e5"]},{"text":"Class B: categories M2 (more than eight seats, at most 5 t) and N1 (goods vehicles of at most 3.5 t).","evidenceIds":["e6","e10","e7"]},{"text":"Class C: categories M3 (more than eight seats, more than 5 t), N2 (goods vehicles above 3.5 t up to 12 t), N3 (goods vehicles above 12 t) and T (wheeled agricultural and forestry tractors).","evidenceIds":["e8","e11","e9"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 4 is marked as amended by the council in December 2025 with effect from 1 January 2026; the amounts are 2026 base tariffs. Whether this version is still in force on 9 December 2026, and any later amendment, was not verified.","Which vehicles need a paid admission at all, and the definitions (Euro norms, emergency use, ceremonial transport, ambulant trade) follow the Ghent LEZ regulation and the Flemish LEZ decree (other sources such as ghent-lez-regulation-2026), which were not re-read here; the fee regulation does not itself grant access.","Construction machinery that is not an M, N or T vehicle is not listed in the tariff classes; whether it is subject to the LEZ was not determined.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68

- inputSha256: `f5f98b2a1719d5d08d45db6d90020336fdde228d3cf8e58aa02d05b5f7fb72f2`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (context), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (cited), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-22e229e0-a914-4d9b-bbe0-05c9d5f92b68","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 2, c: a LEZ registration becomes definitive on the city's express written approval and is valid until the end date the city grants and as long as the vehicle with that number plate meets the access conditions of arts. 2 and 4 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit); any change to an approved registration is reported in writing (preferably by e-mail) by the plate holder or applicant within 30 calendar days","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"1) De registratie van het motorvoertuig is definitief vanaf de uitdrukkelijke goedkeuring\n(schriftelijk) ervan door de Stad Gent."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"2) De registratie is geldig tot de door Stad Gent toegekende einddatum en zolang het\ngeregistreerde motorvoertuig met de nummerplaat waaronder het geregistreerd werd,\nvoldoet aan de toegangsvoorwaarden zoals vastgelegd in artikel 2 en 4 van het LEZ-besluit."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"3) Elke mogelijke wijziging met betrekking tot een goedgekeurde registratie moet door de\ntitularis van de nummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen\nof wijzigen van de desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via\ne-mail) worden gemeld."}],"actor":{"text":"The holder of the number plate or the applicant of an approved LEZ registration.","evidenceIds":["e3"]},"action":{"text":"Reports in writing (preferably by e-mail) to the City of Ghent every change concerning an approved registration.","evidenceIds":["e3"]},"conditions":[{"text":"The registration is definitive only from the city's express written approval and remains valid until the end date granted by the city, and only while the vehicle with the registered plate meets the access conditions of arts. 2 and 4 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within 30 calendar days after the information concerned lapses or changes.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."]}
```

## lk-2584fe2e-9903-42fb-af36-060dfa8471bd

- inputSha256: `45e3fead67c37f250fe64902a6292fe272af1e7ec71c79b7738d85283ce9e702`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-e199ba0cca80be565c94a34a (context), ghent-lez-price-regulation-2025-12-17/p-cc6d8401fffea3a3e8403ecf (cited), ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (cited), ghent-lez-price-regulation-2025-12-17/p-ad8fdc20788c08cbbaef6367 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","kind":"obligation","title":"Ghent LEZ fee regulation, arts. 6-8: the fee is owed by the applicant for LEZ access, with the registration-plate holder and the driver jointly and severally liable; it is paid when the admission is requested; where a reminder is needed it is sent by registered letter with EUR 20 administrative costs, and the full amount is recovered by a writ of execution under art. 177 of the Local Government Decree or through the courts","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-cc6d8401fffea3a3e8403ecf","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de aanvrager van de toegang tot de\nlage-emissiezone. De titularis van de nummerplaat en de bestuurder van het betrokken voertuig\nzijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d8234eed821a693d85d069db","quote":"De betaling van de verschuldigde retributie dient te gebeuren bij aanvraag."},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-ad8fdc20788c08cbbaef6367","quote":"Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden 20 euro\nadministratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via\ndwangbevel overeenkomstig artikel 177, tweede lid van het Decreet Lokaal Bestuur van 22\ndecember 2017, of in voorkomend geval langs gerechtelijke weg"}],"actor":{"text":"The applicant for access to the Ghent LEZ; the registration-plate holder and the driver of the vehicle are jointly and severally liable (for a company vehicle: the company as holder and the employee driving).","evidenceIds":["e1"]},"action":{"text":"Pays the fee at the time of the request.","evidenceIds":["e2"]},"conditions":[{"text":"Where a reminder is needed it is sent by registered post and EUR 20 administrative costs are charged; the full amount is then recovered by writ of execution (art. 177, second paragraph, Local Government Decree of 22 December 2017) or through the courts.","evidenceIds":["e3"]}],"timing":[{"text":"Payment is due when the admission is requested.","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 20 administrative costs for a registered reminder.","evidenceIds":["e3"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 6 (p-cc6d8401fffea3a3e8403ecf) and art. 8 (p-ad8fdc20788c08cbbaef6367, amended with effect from 1 October 2023) are context passages next to the assigned art. 7; whether they are unchanged on 9 December 2026 was not verified.","Joint and several liability of the driver concerns the LEZ fee only; fines for entering the LEZ without access are governed by the LEZ regulation and the Flemish decree, not by this fee regulation.","For Flie: a vehicle or trip record could hold the admission period and payment reference as company data; Flie must not state that a vehicle has access.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f

- inputSha256: `766d1de9e0a039da8d9f83301812d30a8931742093cfbb2632157842e4d5317e`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context), ghent-lez-regulation-2026/p-ceecd8acae1980b3ce55af06 (cited), ghent-lez-regulation-2026/p-66dcca1b39b6625165058dc0 (context), ghent-lez-regulation-2026/p-899123ec4736f127739e6ec4 (context), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (cited), ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (context), ghent-lez-regulation-2026/p-1ce130ffeb94d659eb42916d (context), ghent-lez-regulation-2026/p-fd080e9fa467cbcbbe8da822 (cited), ghent-lez-regulation-2026/p-af5d8bf570f91c4e82604648 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f","kind":"prohibition","title":"Ghent LEZ regulation art. 4, § 5 and art. 6 (version from 1 January 2026): motor vehicles not covered by art. 4, §§ 1-4 (admitted without formalities, with registration, LEZ permit or day pass) are not admitted to the zone; an offence carries an administrative fine of €185 or immediate collection, charged to the offender; no fine for non-admitted vehicles that only follow a diversion through the zone ordered by the police or city after a calamity outside it","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-ceecd8acae1980b3ce55af06","quote":"De motorvoertuigen die niet onder het toepassingsgebied van artikel 4, § 1-4 vallen, zijn niet\ntoegelaten tot de lage-emisiezone. Ingeval van overtreding zijn deze motorvoertuigen\nonderworpen aan de sancties zoals bepaald in artikel 6 van dit reglement."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-a9661e9ce4d5372a45f7a01f","quote":"De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel\n2 van het LEZ-besluit zijn zonder bijkomende formaliteiten toegelaten tot de LEZ, op voorwaarde\ndat zij niet onderworpen zijn aan de registratieplicht zoals bedoeld in artikel 4 van het LEZ-\nbesluit."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-fd080e9fa467cbcbbe8da822","quote":"Een overtreding wordt gesanctioneerd met een administratieve geldboete of onmiddellijke\ninning zoals bedoeld in artikel 10 van het LEZ-decreet die ten laste wordt gelegd van de\novertreder.\nDe administratieve geldboete bedraagt 185,00 euro per overtreding."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-fd080e9fa467cbcbbe8da822","quote":"Indien er zich calamiteiten of bijzondere omstandigheden voordoen op de openbare weg\nbuiten de lage-emissiezone en er ten gevolge van deze calamiteiten of bijzondere\nomstandigheden door de politie of door de stad Gent beslist wordt om het doorgaand\nverkeer (verplicht) af te leiden via de lage-emissiezone, zullen de niet-toegelaten\nmotorvoertuigen - voor zover zij enkel de aangeduide weg volgen en zich niet verder in de\nlage-emissiezone begeven - geen administratieve geldboete verschuldigd zijn. De\nbeboetingsambtenaar zal concreet beoordelen of gebeurtenissen op de openbare weg als\ncalamiteiten of bijzondere omstandigheden kunnen worden beschouwd in de zin van dit\nartikel."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-fd080e9fa467cbcbbe8da822","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]"}],"actor":{"text":"Drivers/offenders with motor vehicles not covered by art. 4, §§ 1-4.","evidenceIds":["e1"]},"action":{"text":"May not enter the low-emission zone; an offence is sanctioned with an administrative fine or immediate collection charged to the offender.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Vehicles of a category of art. 2 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit) are admitted without further formalities provided they are not subject to the registration duty of its art. 4.","evidenceIds":["e2"]}],"exceptions":[{"text":"No fine for non-admitted vehicles that only follow a route through the zone onto which through traffic was (compulsorily) diverted by the police or the city because of a calamity or special circumstance outside the zone; the fining officer assesses whether the event qualifies.","evidenceIds":["e4"]}],"timing":[{"text":"Art. 6 is marked as amended with effect from 1 January 2026.","evidenceIds":["e5"]}],"quantities":[{"text":"Administrative fine of €185.00 per offence.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","The day-pass rules (art. 4, § 4, 12 day passes per calendar year per plate) are in a passage outside this batch and only cited as context.","Whether the €185 amount is current after 1 January 2026 and how immediate collection works under art. 10 of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 were not verified.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."]}
```

## lk-43390603-4cae-409c-8101-fc0e1ebbfbeb

- inputSha256: `b4d4c857879f4e769c19a024a5ce42d180483e12620bca9a4689e3a503edd158`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context), ghent-lez-regulation-2026/p-ceecd8acae1980b3ce55af06 (cited), ghent-lez-regulation-2026/p-66dcca1b39b6625165058dc0 (cited), ghent-lez-regulation-2026/p-1ce130ffeb94d659eb42916d (context), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (context), ghent-lez-regulation-2026/p-29d300aa4e02604a7fa5b310 (cited), ghent-lez-regulation-2026/p-add39ae0d4a652f71496b682 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-43390603-4cae-409c-8101-fc0e1ebbfbeb","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 6 (version from 27 April 2024): if a vehicle's emission norm is unknown it is set from the date of first registration; where the EEC certificate of conformity or another accepted document shows a different emission norm, category or fuel type (Euro-norm verification on the COC code or a test report), the plate holder may ask the city to adjust the LEZ database by registration, at the latest the calendar day after entering the zone, supplying the EEC certificate or other evidence; incomplete applications are refused and on refusal the database norm stays","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-ceecd8acae1980b3ce55af06","quote":"Voor de voertuigen, vermeld in artikel 2, §3 van het LEZ-besluit, geldt dat, als de emissienorm\nvan het voertuig niet bekend is, deze emissienorm wordt bepaald aan de hand van de datum\nvan eerste inschrijving van het voertuig. Als, aan de hand van het EEG-certificaat van\novereenstemming of een ander in de toepasselijke regelgeving inzake lage-emissiezones\naanvaard document, een andere emissienorm, categorie of brandstoftype voor het voertuig\nkan worden afgeleid (i.e. euronormverificatie) dan kan de titularis van het voertuig een\naanpassing hiervan vragen in de LEZ-databank via registratie bij de stad overeenkomstig artikel\n2, §5 van het LEZ-besluit."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-ceecd8acae1980b3ce55af06","quote":"a. De registratieaanvraag moet ten laatste de kalenderdag na het betreden van de lage-\nemissiezone uitgevoerd zijn."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-66dcca1b39b6625165058dc0","quote":"onder artikel 4, §2, b, 3. In het geval de registratieaanvraag werd afgekeurd, zal de\nemissienorm zoals opgenomen in de LEZ-databank (op basis van de datum van eerste\ninschrijving) behouden blijven."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-66dcca1b39b6625165058dc0","quote":"b. De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een\nmotorvoertuig geldig te kunnen registreren, moet de titularis van de nummerplaat het EEG-\ncertificaat of andere relevante bewijsstukken bezorgen. Onvolledige aanvragen worden\nafgewezen."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-29d300aa4e02604a7fa5b310","quote":"Euronormverificatie: De controle van de euronorm van een voertuig op basis van de COC-code die\nterug te vinden is op het conformiteitsattest van het motorvoertuig, of op basis van een testverslag\nzoals door de regelgeving inzake lage-emissiezones bepaald."},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-ceecd8acae1980b3ce55af06","quote":"Bij laattijdige registratie gelden de bepalingen zoals beschreven"}],"actor":{"text":"The holder (titularis) of the vehicle's number plate.","evidenceIds":["e1","e4"]},"action":{"text":"May request, by registration with the city through its website or counter, an adjustment of the emission norm, category or fuel type in the LEZ database, supplying the EEC certificate or other relevant evidence.","evidenceIds":["e1","e4"]},"conditions":[{"text":"For vehicles of art. 2, § 3 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit) whose emission norm is unknown, the norm is set from the date of first registration; an adjustment requires that the EEC certificate of conformity or another accepted document shows a different norm, category or fuel type (Euro-norm verification on the COC code of the conformity certificate or on a test report).","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"Incomplete applications are refused; if the registration application is refused, the emission norm in the database (based on first registration) is kept.","evidenceIds":["e3","e4"]}],"timing":[{"text":"At the latest the calendar day after entering the zone; late registration under art. 4, § 2, b, 3.","evidenceIds":["e2","e6","e3"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."]}
```

## lk-71b9bfc5-791d-4171-8dd6-1290f4adb885

- inputSha256: `66c76685c0ec260b76073146c5849652a9bcb64a24202c0643ea4bdff2102908`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (context), ghent-lez-price-regulation-2025-12-17/p-63f3dd8d771ec335c9babee2 (cited), ghent-lez-price-regulation-2025-12-17/p-d86e2155567e28ac703e97e2 (cited), ghent-lez-price-regulation-2025-12-17/p-3336bf12d6708f70779b5713 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71b9bfc5-791d-4171-8dd6-1290f4adb885","kind":"financial","title":"Ghent LEZ fee regulation, art. 4 § 1 b (base tariffs 2026): the reduced admission fee applies to M or N diesel vehicles of Euro 4/IV whose registration holder is entitled to increased health-insurance reimbursement, or that are specially equipped for supervision, inspection and maintenance of infrastructure and installations of general interest, or used by or for the army, police, road manager, civil protection or fire brigade for emergencies or rescue; per 1 week / 1 month / 4 months / 1 year: class A EUR 15/25/65/170, class B EUR 20/45/140/405, class C EUR 25/60/195/560","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-63f3dd8d771ec335c9babee2","quote":"Voor volgende voertuigen geldt er een verlaagd tarief:\n- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan\nEuronorm 4 of IV en waarvan de titularis van de nummerplaat recht heeft op een\nverhoogde tegemoetkoming;\n- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan\nEuronorm 4 of IV en die ofwel:"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-63f3dd8d771ec335c9babee2","quote":"o blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust\nvoor toezicht, controle en onderhoud van infrastructuur en installaties van\nalgemeen belang;"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d86e2155567e28ac703e97e2","quote":"o door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele\nbescherming of de brandweer, gebruikt worden voor noodsituaties of voor\nreddingsoperaties (zie art. 2, Definities)."},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d86e2155567e28ac703e97e2","quote":"VERLAAGD TARIEF 1 week 1 maand 4 maand 1 jaar\n(basistarief 2026 in euro)\nTariefklasse A 15 25 65 170\nTariefklasse B 20 45 140 405\nTariefklasse C 25 60 195 560"}],"actor":{"text":"Applicant for a paid LEZ admission for a vehicle in the reduced-tariff group (for a construction or utility company: a Euro 4 diesel vehicle specially equipped for infrastructure maintenance).","evidenceIds":["e1","e2"]},"action":{"text":"Pays the reduced tariff for the chosen admission period and tariff class.","evidenceIds":["e1","e4"]},"conditions":[{"text":"M or N diesel vehicles meeting Euro 4/IV whose registration-plate holder is entitled to increased reimbursement (verhoogde tegemoetkoming).","evidenceIds":["e1"]},{"text":"M or N diesel vehicles meeting Euro 4/IV that are, by construction, equipment or other permanent features, specially equipped for supervision, inspection and maintenance of infrastructure and installations of general interest.","evidenceIds":["e1","e2"]},{"text":"M or N diesel vehicles meeting Euro 4/IV used by or for the army, police, road manager, civil protection or fire brigade for emergencies or rescue operations.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Base tariffs 2026 in euro for 1 week / 1 month / 4 months / 1 year: class A 15 / 25 / 65 / 170; class B 20 / 45 / 140 / 405; class C 25 / 60 / 195 / 560.","evidenceIds":["e4"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 4 is marked as amended by the council in December 2025 with effect from 1 January 2026; the amounts are 2026 base tariffs. Whether this version is still in force on 9 December 2026, and any later amendment, was not verified.","Which vehicles need a paid admission at all, and the definitions (Euro norms, emergency use, ceremonial transport, ambulant trade) follow the Ghent LEZ regulation and the Flemish LEZ decree (other sources such as ghent-lez-regulation-2026), which were not re-read here; the fee regulation does not itself grant access.","The reduced-tariff table and the end of the list are in p-d86e2155567e28ac703e97e2, a context passage next to the assigned p-63f3dd8d771ec335c9babee2.","Amounts are 2026 base tariffs, indexed yearly. Entitlement to increased reimbursement is a personal social status of the plate holder; Flie should not collect or infer it for company vehicles.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a183f1f8-5ddc-438b-b7f0-3628cbf7afde

- inputSha256: `75085163d63e004cad2697b99e175ea8542fbbdc6020dcc12c96e882d1386ec5`
- dependencyDigests: `{}`
- passages: ghent-lez-annex-2-evidence/p-c1034b54b8700a727acb2bc3 (context), ghent-lez-annex-2-evidence/p-2c7614d1049755ac744cb5af (cited), ghent-lez-annex-2-evidence/p-e7b78063e5d503c1a0cf5b6c (cited), ghent-lez-annex-2-evidence/p-2bbdec957f8abd874c875e0d (context), ghent-lez-annex-2-evidence/p-d34b39df45f6c865891bbe91 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-a183f1f8-5ddc-438b-b7f0-3628cbf7afde","kind":"obligation","title":"Ghent LEZ annex 2: for a LEZ permit (LEZ-toelating) the city may require a copy of the registration certificate and the EEC certificate of conformity for a Euro 4/IV diesel M or N vehicle, and for a Euro 3/III or 4/IV diesel M or N vehicle specially equipped for supervision, control and maintenance of infrastructure and installations of general interest, a copy of the registration certificate and photos clearly showing the number plate and the vehicle's features for that purpose","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-annex-2-evidence","passageId":"p-2c7614d1049755ac744cb5af","quote":"De toegelaten motorvoertuigen mits LEZ-toelating"},{"id":"e2","sourceId":"ghent-lez-annex-2-evidence","passageId":"p-2c7614d1049755ac744cb5af","quote":"de motorvoertuigen die vallen onder de categorie Kopie van het inschrijvingsbewijs, kopie van het EEG-\nM of N met een dieselmotor die voldoet aan certificaat van overeenstemming\nEuronorm 4 of IV"},{"id":"e3","sourceId":"ghent-lez-annex-2-evidence","passageId":"p-2c7614d1049755ac744cb5af","quote":"de motorvoertuigen die vallen onder categorie M of Kopie inschrijvingsbewijs, foto’s waarop de nummerplaat"},{"id":"e4","sourceId":"ghent-lez-annex-2-evidence","passageId":"p-e7b78063e5d503c1a0cf5b6c","quote":"N met een dieselmotor die voldoet aan Euronorm en de kenmerken van het voertuig voor toezicht,\n3/III of 4/IV en die blijkens bouw, uitrusting of controle en onderhoud van infrastructuur en installaties\nandere permanente kenmerken speciaal zijn van algemeen belang duidelijk zichtbaar zijn\nuitgerust voor toezicht, controle en onderhoud van\ninfrastructuur en installaties van algemeen belang"},{"id":"e5","sourceId":"ghent-lez-annex-2-evidence","passageId":"p-d34b39df45f6c865891bbe91","quote":"Volgende bewijsstukken kunen verplicht opgevraagd\nworden om zodoende voldoende gegevens te\nverzamelen ten einde controle van een aanvraag\nmogelijk te maken."}],"actor":{"text":"The applicant for a LEZ permit for a category M or N diesel vehicle of Euro 4/IV, or of Euro 3/III or 4/IV specially equipped for supervision, control and maintenance of infrastructure and installations of general interest.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Can be required to supply a copy of the registration certificate and of the EEC certificate of conformity (Euro 4/IV diesel), or a copy of the registration certificate and photos clearly showing the number plate and the vehicle's features for supervision, control and maintenance of infrastructure (specially equipped vehicles).","evidenceIds":["e2","e3","e4","e5"]},"limitations":["Source: City of Ghent, 'Bijlage 2: Lage-emissiezone - Niet-limitatieve lijst van bewijsstukken' (annex 2 to the LEZ regulation), PDF archived with SHA-256 a39f4b33…77bee; the copy carries no adoption or effective date. The PDF has a two-column table (vehicle type | documents) that the extraction interleaves line by line; quotes are taken line by line and the reading of which document belongs to which row was checked against the column order, not visually against the PDF. The annex's LEZ-permit rows do not match art. 4, § 3, a of the regulation as it reads from 1 January 2026: the annex still lists Euro 4/IV diesels of plate holders domiciled in the zone with an increased allowance and vehicles older than 40 years, which that article no longer names, and has no row for ceremonial transport, which it does name. The annex may therefore belong to an earlier version of the regulation; which version it accompanies is not established.","The annex row for infrastructure vehicles mentions Euro 3/III or 4/IV, while the regulation's art. 4, § 3, a, (b) lists that purpose only for Euro 3/III (Euro 4/IV diesels qualify under (a) regardless of purpose). Follow-up 10 December 2026: not a conflict between legal sources: eligibility follows from art. 4, § 3, a of the regulation, under which every Euro 4/IV diesel M or N vehicle qualifies under (a), and the annex is a non-exhaustive list of documents the city may ask for, so the row only names the evidence for such a vehicle when it is specially equipped. No value Flie depends on differs (Flie classifies no vehicle, ADR 0035), so it is documentation only. Whether the fee or permit duration differs by category is in the LEZ retribution regulation, not read here.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."]}
```

## lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a

- inputSha256: `34ed3c9dd3a0dc1259cf5d0d67ca802bdd1e8ee552e0cb7b82900e16a1c18f0e`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-3336bf12d6708f70779b5713 (context), ghent-lez-price-regulation-2025-12-17/p-e199ba0cca80be565c94a34a (cited), ghent-lez-price-regulation-2025-12-17/p-cc6d8401fffea3a3e8403ecf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a","kind":"financial","title":"Ghent LEZ fee regulation, art. 5 (in force from 27 April 2024): an ordinary, reduced or higher-tariff LEZ admission with an original validity of one year or four months may be refunded for the remaining months if, at the time of the request, it is still valid for at least one month counted from the day after the request; admissions valid for less than one month are not refunded; the refund is paid to the account number given in the request","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-e199ba0cca80be565c94a34a","quote":"De LEZ-toelatingen met een oorspronkelijke geldigheidsduur van een jaar of 4 maanden komen\nin aanmerking voor een terugbetaling van het aantal resterende maanden van de betaalde\nretributie zoals bepaald in Artikel 4.a – c van dit reglement, wanneer op het moment van de\naanvraag de toelating nog minstens 1 maand geldig is, te rekenen vanaf de dag na de aanvraag."},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-e199ba0cca80be565c94a34a","quote":"De terugbetaling gebeurt op het bij de aanvraag opgegeven rekeningnummer."},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-e199ba0cca80be565c94a34a","quote":"LEZ-toelatingen met een geldigheidsduur korter dan 1 maand komen niet in aanmerking voor\nterugbetaling."},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-e199ba0cca80be565c94a34a","quote":"Artikel 5. Terugbetaling LEZ-toelating [gewijzigd gemeenteraad december 2023; treedt in werking\n27/04/2024]"}],"actor":{"text":"Holder of a paid Ghent LEZ admission (for example a company that sells or replaces a vehicle).","evidenceIds":["e1"]},"action":{"text":"May request a refund of the remaining months of the fee paid under art. 4 a-c for an admission originally valid for one year or four months.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The admission must still be valid for at least one month at the time of the request, counted from the day after the request.","evidenceIds":["e1"]},{"text":"The refund is paid to the account number given in the request.","evidenceIds":["e2"]}],"exceptions":[{"text":"Admissions with a validity of less than one month are not refunded.","evidenceIds":["e3"]}],"timing":[{"text":"This version of art. 5 applies from 27 April 2024.","evidenceIds":["e4"]}],"quantities":[{"text":"Refund: the number of remaining months of the paid fee.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Whether art. 5 is unchanged on 9 December 2026 was not verified.","How the remaining months are counted (whole months, rounding) and whether the day pass is refundable are not stated in the quoted text; the day pass is not among art. 4 a-c.","Applicability of the refund to one-week and one-month admissions: the text speaks of 'a year or 4 months' for eligibility and separately excludes admissions shorter than one month; a one-month admission therefore appears not eligible, but this was not verified.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d4cfe5c0-bf72-402c-90e4-facda31f0350

- inputSha256: `4d2d222f3f13acc5a9530f0ec2541332b2ca82bf4f62dc87458a764837cbfd36`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (cited), ghent-lez-price-regulation-2025-12-17/p-63f3dd8d771ec335c9babee2 (context), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d4cfe5c0-bf72-402c-90e4-facda31f0350","kind":"financial","title":"Ghent LEZ fee regulation, art. 4 § 1, first part (in force from 1 January 2026): all fees except the late-registration fee are indexed every year: new tariff = base tariff (the 2026 tariff) × health index of October before the calendar year ÷ health index of October 2025, rounded to 5 euro","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-efce293da44c093a358a71ea","quote":"§1 De tarieven in dit reglement, met uitzondering van het tarief laattijdige registratie, worden\njaarlijks geïndexeerd aan de hand van deze formule:"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-efce293da44c093a358a71ea","quote":"Basistarief: het tarief in dit reglement (het tarief van 2026)\nBasisindex: de gezondheidsindex van oktober 2025\nNieuwe index: de gezondheidsindex van oktober voorafgaand aan het kalenderjaar waarin het\ntarief geldt\nHet nieuwe tarief wordt telkens afgerond tot op 5 euro."},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"}],"actor":{"text":"The City of Ghent, setting the LEZ admission fees for each calendar year.","evidenceIds":["e1"]},"action":{"text":"Indexes the fees in the regulation every year with the health index, rounding each new tariff to 5 euro.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The late-registration fee is not indexed.","evidenceIds":["e1"]}],"timing":[{"text":"The indexed tariff applies for a calendar year, using the health index of the October before that year; base index October 2025; this version of art. 4 applies from 1 January 2026.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"New tariff = base tariff (2026) × new index ÷ base index, rounded to 5 euro.","evidenceIds":["e2"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 4 is marked as amended by the council in December 2025 with effect from 1 January 2026; the amounts are 2026 base tariffs. Whether this version is still in force on 9 December 2026, and any later amendment, was not verified.","The 2027 amounts depend on the October 2026 health index, which is not in the source; Flie cannot state 2027 amounts from this text.","The formula is printed as a fraction over two lines; the reading 'base tariff × new index / base index' rests on the layout of the extracted lines.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-lez-price-regulation-2025-12-17 p-277c3e4ec3dd551f8d059b58 (cited by lk-168338db-2e35-43b1-8915-bcb7091fa213, lk-d4cfe5c0-bf72-402c-90e4-facda31f0350)

```text
Artikel 4. Tarieven LEZ-toelating [gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]
```

### ghent-lez-price-regulation-2025-12-17 p-efce293da44c093a358a71ea (cited by lk-168338db-2e35-43b1-8915-bcb7091fa213, lk-71b9bfc5-791d-4171-8dd6-1290f4adb885, lk-d4cfe5c0-bf72-402c-90e4-facda31f0350)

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

### ghent-lez-price-regulation-2025-12-17 p-63f3dd8d771ec335c9babee2 (cited by lk-168338db-2e35-43b1-8915-bcb7091fa213, lk-71b9bfc5-791d-4171-8dd6-1290f4adb885, lk-d4cfe5c0-bf72-402c-90e4-facda31f0350)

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

### ghent-lez-price-regulation-2025-12-17 p-d86e2155567e28ac703e97e2 (cited by lk-168338db-2e35-43b1-8915-bcb7091fa213, lk-71b9bfc5-791d-4171-8dd6-1290f4adb885)

```text
o door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele
bescherming of de brandweer, gebruikt worden voor noodsituaties of voor
reddingsoperaties (zie art. 2, Definities).
VERLAAGD TARIEF 1 week 1 maand 4 maand 1 jaar
(basistarief 2026 in euro)
Tariefklasse A 15 25 65 170
Tariefklasse B 20 45 140 405
Tariefklasse C 25 60 195 560
c. Verhoogd tarief I en II
Voor volgende voertuigen geldt er een verhoogd tarief I:
- de voertuigen voor ambulante handel en markten en voertuigen voor foren zoals
bepaald in het LEZ-reglement die behoren tot categorie M of N met een dieselmotor die
voldoet aan Euronorm 3 of III.
VERHOOGD TARIEF I 1 week 1 maand 4 maand 1 jaar
(basistarief 2026 in euro)
Tariefklasse A 40 75 195 525
Tariefklasse B 50 130 435 1260
Tariefklasse C 60 165 595 1755
Voor volgende voertuigen geldt er een verhoogd tarief II:
- de voertuigen voor ambulante handel en markten en voertuigen voor foren zoals
```

### ghent-lez-price-regulation-2025-12-17 p-d5ec1036420c5933f74d0e71 (context by lk-1e98d88f-b74e-497c-a2d4-5de98253f3db)

```text
Retributiereglement voor een lage-
emissiezone (LEZ) in Gent
Goedgekeurd in de gemeenteraad van 23 april 2019 (treedt in werking op 1 januari 2020)
Gewijzigd in de gemeenteraad van 26 mei 2020, 28 juni 2022, 25 september 2023, 19 december
2023, 17 december 2025
Bekendgemaakt op 25 april 2019, 28 mei 2020, 29 juni 2022, 27 september 2023, 20 december
2023, 18 december 2025
```

### ghent-lez-price-regulation-2025-12-17 p-242f7729396231c7282e26a4 (cited by lk-1e98d88f-b74e-497c-a2d4-5de98253f3db)

```text
Artikel 1. Doel en Inwerkingtreding
Vanaf 1 januari 2020 wordt een retributie geheven op de diensten verleend aan bepaalde
voertuigen die overeenkomstig het besluit van de Vlaamse Regering betreffende lage-emissiezones
vanaf 1 januari 2020 geen toegang hebben tot de lage-emissiezone Gent, zoals ingevoerd bij
gemeenteraadsbesluit van 23 april 2019 (hierna genoemd ‘LEZ-reglement’). De diensten bestaan uit
het verlenen van de toegang tot de lage-emissiezone, inclusief het faciliteren en organiseren van
die toegang en het waarborgen van een efficiënte en veilige ontsluiting van de lage-emissiezone
waarin milieuhinder wordt beperkt en een verbeterde luchtkwaliteit wordt beoogd.
```

### ghent-lez-price-regulation-2025-12-17 p-cc341a0968a19f16c0cd37dd (cited by lk-1e98d88f-b74e-497c-a2d4-5de98253f3db)

```text
Artikel 2. Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens de
definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### ghent-lez-price-regulation-2025-12-17 p-f8716e1bc5fade973442e0b4 (cited by lk-1e98d88f-b74e-497c-a2d4-5de98253f3db)

```text
Artikel 3. Tariefklassen
Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:
Tariefklasse Voertuigcategorie Omschrijving
A M1 Motorvoertuig voor het vervoer van passagiers ontworpen en
gebouwd met ten hoogste acht zitplaatsen, die van de bestuurder
niet meegerekend.
B M2, N1 Motorvoertuig voor het vervoer van passagiers ontworpen en
gebouwd met meer dan acht zitplaatsen, die van de bestuurder
niet meegerekend, en met een maximale massa van ten hoogste 5
ton; Motorvoertuig voor het vervoer van goederen ontworpen en
gebouwd met een maximummassa van ten hoogste 3,5 ton.
C M3, N2, N3, T Motorvoertuig voor het vervoer van passagiers ontworpen en
gebouwd met meer dan acht zitplaatsen, die van de bestuurder
niet meegerekend, en met een maximale massa van meer dan 5
ton; Motorvoertuig voor het vervoer van goederen ontworpen en
gebouwd met een maximummassa van meer dan 3,5 ton, doch niet
meer dan 12 ton;
Motorvoertuig voor het vervoer van goederen ontworpen en
gebouwd met een maximummassa van meer dan 12 ton;
Land- en bosbouwtrekkers op wielen.
```

### ghent-lez-price-regulation-2025-12-17 p-2497b8ec86feffe2d3560de2 (context by lk-1e98d88f-b74e-497c-a2d4-5de98253f3db, lk-d4cfe5c0-bf72-402c-90e4-facda31f0350)

```text
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 1/4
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

### ghent-lez-price-regulation-2025-12-17 p-e199ba0cca80be565c94a34a (cited by lk-2584fe2e-9903-42fb-af36-060dfa8471bd, lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a)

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

### ghent-lez-price-regulation-2025-12-17 p-cc6d8401fffea3a3e8403ecf (cited by lk-2584fe2e-9903-42fb-af36-060dfa8471bd, lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a)

```text
Artikel 6. Schuldenaar
De retributies bedoeld in dit reglement zijn verschuldigd door de aanvrager van de toegang tot de
lage-emissiezone. De titularis van de nummerplaat en de bestuurder van het betrokken voertuig
zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### ghent-lez-price-regulation-2025-12-17 p-d8234eed821a693d85d069db (cited by lk-2584fe2e-9903-42fb-af36-060dfa8471bd)

```text
Artikel 7. Betalingswijze
De betaling van de verschuldigde retributie dient te gebeuren bij aanvraag.
```

### ghent-lez-price-regulation-2025-12-17 p-ad8fdc20788c08cbbaef6367 (cited by lk-2584fe2e-9903-42fb-af36-060dfa8471bd)

```text
Artikel 8. Inning [gewijzigd gemeenteraad september 2023; treedt in werking 01/10/2023]
Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden 20 euro
administratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via
dwangbevel overeenkomstig artikel 177, tweede lid van het Decreet Lokaal Bestuur van 22
december 2017, of in voorkomend geval langs gerechtelijke weg
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 4/4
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

### ghent-lez-regulation-2026 p-899123ec4736f127739e6ec4 (context by lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f)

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

### ghent-lez-regulation-2026 p-a9661e9ce4d5372a45f7a01f (cited by lk-299dbaa4-dc6f-44f0-80f1-371349f9bf6f)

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

### ghent-lez-price-regulation-2025-12-17 p-3336bf12d6708f70779b5713 (context by lk-71b9bfc5-791d-4171-8dd6-1290f4adb885, lk-cfa32eaf-2511-43b5-b83c-86c293fa6c8a)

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

### ghent-lez-annex-2-evidence p-c1034b54b8700a727acb2bc3 (context by lk-a183f1f8-5ddc-438b-b7f0-3628cbf7afde)

```text
de titularis van de nummerplaat, kopie bewijs domicilie
van de persoon met een handicap, kopie van het EEG-
certificaat van overeenstemming
Registratie van voertuig met rolstoellift Kopie van het inschrijvingsbewijs, Kopie van de
goedkeuring van de aanpassing van het voertuig
afgeleverd door de bevoegde overheidsinstantie, kopie
van het EEG-certificaat van overeenstemming, foto’s
waarop de nummerplaat van het voertuig zichtbaar is en
waarop de geïnstalleerde rolstoellift zichtbaar is
Registratie van voertuig voor aangepast vervoer
(Decreet 21/12/2012)
Registratie van een Euronorm-verificatie Kopie inschrijvingsbewijs, EEG certificaat van
overeenstemming (gelijkvormigheidsattest), kopie van
het officieel bewijs van een andere emissienorm
uitgereikt door een overheidsinstantie zoals in de
toepasselijke regelgeving inzake lage-emissiezones
aanvaard
Registratie van prioritair voertuig Kopie van het inschrijvingsbewijs, kopie van het EEG-
certificaat van overeenstemming, foto’s waarop de
nummerplaat en de kenmerken van het prioritair
```

### ghent-lez-annex-2-evidence p-2c7614d1049755ac744cb5af (cited by lk-a183f1f8-5ddc-438b-b7f0-3628cbf7afde)

```text
voertuig duidelijk zichtbaar zijn
Registratie van voertuig voor de krijgsmacht Kopie van het inschrijvingsbewijs, kopie van het EEG-
certificaat van overeenstemming, foto’s waarop de
nummerplaat en de kenmerken van het prioritair
voertuig duidelijk zichtbaar zijn
Registratie van voertuig voor uitzonderlijk vervoer Kopie van het inschrijvingsbewijs, kopie van het EEG-
certificaat van overeenstemming, foto’s waarop de
nummerplaat en de kenmerken van het voertuig voor
Reglement voor/over… - pag 1 van 2
uitzonderlijk transport duidelijk zichtbaar zijn, kopie van
de geldige vergunning voor uitzonderlijk transport
Registratie van mobiele kraan Kopie van het inschrijvingsbewijs, kopie van het EEG-
certificaat van overeenstemming, foto’s waarop de
nummerplaat en de kenmerken van het voertuig als
mobiele kraan duidelijk zichtbaar zijn
De toegelaten motorvoertuigen mits LEZ-toelating
de motorvoertuigen die vallen onder de categorie Kopie van het inschrijvingsbewijs, kopie van het EEG-
M of N met een dieselmotor die voldoet aan certificaat van overeenstemming
Euronorm 4 of IV
de motorvoertuigen die vallen onder categorie M of Kopie inschrijvingsbewijs, foto’s waarop de nummerplaat
```

### ghent-lez-annex-2-evidence p-e7b78063e5d503c1a0cf5b6c (cited by lk-a183f1f8-5ddc-438b-b7f0-3628cbf7afde)

```text
N met een dieselmotor die voldoet aan Euronorm en de kenmerken van het voertuig voor toezicht,
3/III of 4/IV en die blijkens bouw, uitrusting of controle en onderhoud van infrastructuur en installaties
andere permanente kenmerken speciaal zijn van algemeen belang duidelijk zichtbaar zijn
uitgerust voor toezicht, controle en onderhoud van
infrastructuur en installaties van algemeen belang
de motorvoertuigen die vallen onder categorie M of Kopie inschrijvingsbewijs, foto’s waarop de nummerplaat
N met een dieselmotor die voldoet aan Euronorm en de kenmerken van het voertuig voor noodsituaties of
3/III of 4/IV en die, door of in opdracht van het voor reddingsoperaties duidelijk zichtbaar zijn
leger, de politiediensten, de wegbeheerder, de
civiele bescherming of de brandweer, gebruikt
worden voor noodsituaties of voor
reddingsoperaties
de motorvoertuigen die vallen onder categorie M of Kopie inschrijvingsbewijs, Kopie bewijs verhoogde
N met een dieselmotor die voldoet aan Euronorm tegemoetkoming, kopie bewijs domicilie van de titularis
4/IV en waarvan de titularis van de nummerplaat van de nummerplaat
gedomicilieerd is in de LEZ en recht heeft op een
verhoogde tegemoetkoming
de motorvoertuigen die vallen onder categorie M, Kopie van het (buitenlands) inschrijvingsbewijs
N of T en die op de ingangsdatum van de LEZ-
toelating ouder zijn dan 40 jaar blijkens de datum
```

### ghent-lez-annex-2-evidence p-2bbdec957f8abd874c875e0d (context by lk-a183f1f8-5ddc-438b-b7f0-3628cbf7afde)

```text
van eerste inschrijving
de voertuigen die behoren tot categorie M of N met Kopie van het inschrijvingsbewijs, foto’s waarop de
een dieselmotor die voldoet aan Euronorm 3 of III nummerplaat en de kenmerken van het voertuig
die gebruikt worden voor activiteiten die vallen duidelijk zichtbaar zijn, abonnement vaste standplaats,
onder de definitie van ambulante handel en machtiging tot het uitoefenen van ambulante activiteiten
markten
de voertuigen die behoren tot categorie M of N, Kopie van het inschrijvingsbewijs, foto’s waarop de
met een motor die voldoet aan Euronorm 2 of II, 1 nummerplaat en de kenmerken van het voertuig
of I, of zonder gekende Euronorm (0) die gebruikt duidelijk zichtbaar zijn, abonnement vaste standplaats,
worden voor activiteiten die vallen onder de machtiging tot het uitoefenen van ambulante
definitie van ambulante handel en markten activiteiten
De toegelaten motorvoertuigen mits LEZ-dagpas
de motorvoertuigen voor foren Kopie van het inschrijvingsbewijs, foto’s waarop de
nummerplaat en de kenmerken van het voertuig
duidelijk zichtbaar zijn en waaruit duidelijk blijkt dat het
voertuig als voertuig voor foren bedoeld is, abonnement
vaste standplaats.
alle overige motorvoertuigen /
Reglement voor/over… - pag 2 van 2
```

### ghent-lez-annex-2-evidence p-d34b39df45f6c865891bbe91 (cited by lk-a183f1f8-5ddc-438b-b7f0-3628cbf7afde)

```text
Bijlage 2: Lage-emissiezone - Niet-limitatieve lijst van
bewijsstukken
Volgende bewijsstukken kunen verplicht opgevraagd
worden om zodoende voldoende gegevens te
verzamelen ten einde controle van een aanvraag
mogelijk te maken.
De toegelaten motorvoertuigen mits LEZ-
registratie incl. laattijdige LEZ-registratie
Registratie van voertuig met niet-Belgische Kopie van het (buitenlands) inschrijvingsbewijs, kopie van
nummerplaat conform de toegangsvoorwaarden het EEG-certificaat van overeenstemming
Registratie van voertuig voor personen met Kopie inschrijvingsbewijs, kopie parkeerkaart voor
parkeerkaart en verhoogde tegemoetkoming personen met een handicap, kopie bewijs verhoogde
tegemoetkoming, kopie bewijs domicilie van de titularis
van de nummerplaat, kopie bewijs domicilie van de
persoon met een handicap, kopie van het EEG-certificaat
van overeenstemming
Registratie van aangepast voertuig voor personen Kopie inschrijvingsbewijs, kopie parkeerkaart voor
met parkeerkaart personen met een handicap, kopie van de goedkeuring
van de aanpassing van het voertuig afgeleverd door de
bevoegde overheidsinstanties, kopie bewijs domicilie van
```


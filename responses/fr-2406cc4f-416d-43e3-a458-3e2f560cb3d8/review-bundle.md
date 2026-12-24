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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 }
]
```

## lk-22a57fec-210c-4297-9046-baacddd48022

- inputSha256: `3993069493f8cdca74840028d8e0958e6f3e14af0029bbf23093d854bd6c3e04`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-solar-water-heater/p-ac4e416bf384d9dcf3425014 (cited), mvp-contractor-certificate-solar-water-heater/p-2db07e3931e6ad7dee495a0c (cited), mvp-contractor-certificate-solar-water-heater/p-8117ac544c5f65003cb42028 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-22a57fec-210c-4297-9046-baacddd48022","kind":"threshold","title":"Mijn VerbouwPremie contractor certificate for a solar water heater (form MVP-01-221219): the contractor records the works address with the EAN code, the installation date, the final invoice date, invoice number and amount including VAT, and the collector data; for solar water heaters in houses, flats or apartment buildings the storage tank volume per aperture area is at least 40 l/m² for a flat-plate collector and at least 55 l/m² for a tube collector, the ratio of the technical rules for premium applications made before 1 July 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-ac4e416bf384d9dcf3425014","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e2","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-2db07e3931e6ad7dee495a0c","quote":"EAN-code"},{"id":"e3","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-2db07e3931e6ad7dee495a0c","quote":"plaatsingsdatum"},{"id":"e4","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-2db07e3931e6ad7dee495a0c","quote":"datum eindfactuur"},{"id":"e5","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-2db07e3931e6ad7dee495a0c","quote":"factuurnummer"},{"id":"e6","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-2db07e3931e6ad7dee495a0c","quote":"bedrag euro (incl. btw)"},{"id":"e7","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-2db07e3931e6ad7dee495a0c","quote":"Type collector: voor zonneboilers geplaatst in woningen, appartementen of appartementsgebouwen."},{"id":"e8","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-2db07e3931e6ad7dee495a0c","quote":"Bij een vlakke plaatcollector is de verhouding van de inhoud van het boilervat ten opzichte van de apertuuroppervlakte"},{"id":"e9","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-2db07e3931e6ad7dee495a0c","quote":"minstens 40 l/m². Bij een buiscollector is dat minstens 55 l/m²."},{"id":"e10","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-2db07e3931e6ad7dee495a0c","quote":"totale collectoroppervlakte m²"}],"actor":{"text":"The contractor filling in the solar water heater certificate.","evidenceIds":["e1"]},"action":{"text":"Enters the works address, the EAN code from the electricity invoice, the placement and final-invoice data and the collector data (brand, total collector area, collector type).","evidenceIds":["e1","e2","e3","e4","e5","e6","e10"]},"conditions":[{"text":"The tank-to-aperture ratio applies to solar water heaters placed in houses, flats or apartment buildings.","evidenceIds":["e7"]}],"quantities":[{"text":"Storage tank volume per collector aperture area: at least 40 l/m² for a flat-plate collector, at least 55 l/m² for a tube (vacuum) collector.","evidenceIds":["e8","e9"]}],"limitations":["Source: Flemish 'Mijn VerbouwPremie' contractor certificate (attest van de aannemer) for a solar water heater, form code MVP-01-221219, as archived (SHA-256 38594bc9…49ae2c8). It is an official form, not law: the binding premium conditions are in the Energiebesluit of 19 November 2010 and the ministerial decrees on the technical requirements, which this proposition does not read for solar water heaters. Whether this form version is still the one the agency accepts on 9 December 2026 was not verified.","The ratio is stated on the form. Follow-up 10 December 2026: the ratio and the validator requirement match art. 3, 1°, e) and f) of the ministerial decree of 20 May 2022 (flemish-energy-premiums-ministerial-decree-2022-05-20-last-version, p-cc2326afa63b911a5eee9200: a validator with a certificate of competence under art. 8.5.1, § 1, 2° or 3° of the Energiebesluit; at least 40 litres per m² of aperture area for flat-plate and 55 litres for tube collectors). Art. 6 of the ministerial decree of 26 June 2025 repealed that decree from 1 July 2025 and its art. 7 kept it for applications made before that date; neither the decree of 26 June 2025 nor that of 25 February 2026 has a solar collector rule, and art. 6.4.1/1/1 of the Energiebesluit (version from 1 January 2026) grants the solar collector premium only for applications made before 1 July 2025. The form therefore matches the rules for applications before 1 July 2025; whether a premium for a solar water heater can still be applied for was not established, no legal text archived names RESCERT, and no agency page on solar water heaters is archived.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-8d665199-220d-43fd-bb11-31e554e87cd8

- inputSha256: `f216dab0bd2ec7bceb3a6cd18538749c96ef7e552e2179d109f60e9c6a8b1106`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-asbestos-roof-removal/p-137b6716a2c4b691c50b33d8 (cited), mvp-contractor-certificate-asbestos-roof-removal/p-b300ee527a0f6db5ae8b17b9 (cited), mvp-contractor-certificate-asbestos-roof-removal/p-17fb2c74c2ca80954a66d410 (context), mvp-contractor-certificate-floor-insulation/p-68a0f0c9ad02c6908f877225 (cited), mvp-contractor-certificate-floor-insulation/p-93a40dcfd65f01503833296d (cited), mvp-contractor-certificate-floor-insulation/p-b20f385ec81284552fafe779 (context), mvp-contractor-certificate-heat-pump-boiler/p-68d48797b95bb3763f9e7aef (cited), mvp-contractor-certificate-heat-pump-boiler/p-3d3c499c64e49a15a3e8d0d0 (cited), mvp-contractor-certificate-heat-pump-boiler/p-67bcee9e967de2cb27fbc23b (context), mvp-contractor-certificate-heat-pump-non-residential/p-b6fdb0fddb664ee916406da7 (cited), mvp-contractor-certificate-heat-pump-non-residential/p-87a40191172b92bfbd487d15 (cited), mvp-contractor-certificate-heat-pump-non-residential/p-b092572db96f23784b2c0091 (context), mvp-contractor-certificate-heat-pump-residential/p-e5fa3f6a417e2bcaadb01998 (cited), mvp-contractor-certificate-heat-pump-residential/p-542f259396ebc80ab4022127 (cited), mvp-contractor-certificate-heat-pump-residential/p-090ed91dbb140ed9acb081a2 (context), mvp-contractor-certificate-outer-wall-insulation/p-e9e5e2becee7b8e4c9a432c6 (cited), mvp-contractor-certificate-outer-wall-insulation/p-fec7157511f2ca759a3d25ba (cited), mvp-contractor-certificate-outer-wall-insulation/p-9222545c952f7227151e35b2 (context), mvp-contractor-certificate-roof-insulation/p-0ced43d9ce297f92c3da6053 (cited), mvp-contractor-certificate-roof-insulation/p-4cff94df0f62584029a25609 (cited), mvp-contractor-certificate-roof-insulation/p-2b5aad74b4d1c7bb198e3617 (context), mvp-guidance-floor/p-c7c5407e7a0b4f80769f3843 (context), mvp-guidance-floor/p-781e64e75e9b60e55f455f5c (cited), mvp-guidance-floor/p-a6a9aa1e1c7f9a95ad00a089 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8d665199-220d-43fd-bb11-31e554e87cd8","kind":"obligation","title":"Seven Mijn VerbouwPremie contractor certificate forms (asbestos roof removal, cellar or floor insulation, heat pump boiler, heat pump in a non-residential or residential building, outer wall insulation, roof or attic insulation; official forms, not law): the certificate is attached to the customer's premium application, the contractor who carries out the works fills it in and must sign it, and it asks for the company and KBO number, the works address, the placement date, the date and number of the final invoice and the amount including VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"Attest van de aannemer over asbestverwijdering"},{"id":"e2","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor asbestverwijdering in combinatie met\nde gelijktijdige isolatie van dak. Dit attest geldt voor woningen, appartementen en appartementsgebouwen."},{"id":"e3","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e4","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"De aannemer is verplicht het attest te\nondertekenen."},{"id":"e5","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"KBO-nummer BE - -"},{"id":"e6","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e7","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-b300ee527a0f6db5ae8b17b9","quote":"plaatsingsdatum dag maand jaar\ndatum eindfactuur dag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e8","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"Attest van de aannemer over kelder- of vloerisolatie"},{"id":"e9","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt\nvoor zowel woningen, appartementen, appartementsgebouwen en niet-woongebouwen."},{"id":"e10","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e11","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"De aannemer is verplicht het attest te\nondertekenen."},{"id":"e12","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"KBO-nummer BE - -"},{"id":"e13","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e14","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-93a40dcfd65f01503833296d","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e15","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"Attest van de aannemer over een\nwarmtepompboiler in een woongebouw"},{"id":"e16","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de\nwarmtepompboiler. Dit attest geldt voor woningen, appartementen en appartementsgebouwen."},{"id":"e17","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e18","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e19","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"KBO-nummer BE - -"},{"id":"e20","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e21","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-3d3c499c64e49a15a3e8d0d0","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e22","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"Attest van de aannemer over een warmtepomp in\neen niet-woongebouw"},{"id":"e23","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van een warmtepomp in\neen niet-woongebouw."},{"id":"e24","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e25","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e26","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"KBO-nummer BE - -"},{"id":"e27","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e28","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-87a40191172b92bfbd487d15","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e29","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"Attest van de aannemer over een warmtepomp"},{"id":"e30","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de warmtepomp. Dit\nattest geldt voor woningen, appartementen en appartementsgebouwen."},{"id":"e31","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e32","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e33","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"KBO-nummer BE - -"},{"id":"e34","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e35","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-542f259396ebc80ab4022127","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e36","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Attest van de aannemer over buitenmuurisolatie"},{"id":"e37","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt\nvoor woningen, appartementen en appartementsgebouwen."},{"id":"e38","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e39","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e40","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"KBO-nummer BE - -"},{"id":"e41","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e42","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-fec7157511f2ca759a3d25ba","quote":"plaatsingsdatum dag maand jaar\ndatum eindfactuur dag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e43","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"Attest van de aannemer over dak- of zolderisolatie"},{"id":"e44","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor dak- of zolderisolatie."},{"id":"e45","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e46","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"De aannemer is verplicht het attest te\nondertekenen."},{"id":"e47","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"KBO-nummer BE - -"},{"id":"e48","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e49","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-4cff94df0f62584029a25609","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e50","sourceId":"mvp-guidance-floor","passageId":"p-781e64e75e9b60e55f455f5c","quote":"Het attest van de aannemer moet altijd ingevuld worden door de aannemer die de werken uitvoert."},{"id":"e51","sourceId":"mvp-guidance-floor","passageId":"p-781e64e75e9b60e55f455f5c","quote":"Als er meerdere aannemers isolatiewerken uitvoerden, dan moet elk van die aannemers een attest opmaken dat u dan toevoegt aan uw aanvraag Mijn VerbouwPremie."}],"actor":{"text":"The contractor who carries out the works (de aannemer die de werken uitvoert). According to the category pages, where several contractors carried out insulation works each of them makes a certificate.","evidenceIds":["e3","e10","e17","e24","e31","e38","e45","e50","e51"]},"action":{"text":"Fills in and signs the contractor certificate for the category of works, which must be attached to the Mijn VerbouwPremie application.","evidenceIds":["e1","e8","e15","e22","e29","e36","e43","e2","e9","e16","e23","e30","e37","e44","e4","e11","e18","e25","e32","e39","e46"]},"conditions":[{"text":"The forms ask for the company's KBO number and the address where the works were carried out.","evidenceIds":["e5","e12","e19","e26","e33","e40","e47","e6","e13","e20","e27","e34","e41","e48"]},{"text":"The forms ask for the placement date, the date of the final invoice (eindfactuur), the invoice number and the amount in euro including VAT.","evidenceIds":["e7","e14","e21","e28","e35","e42","e49"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-03-150926, MVP-01-220523, MVP-03-260301, MVP-01-220630, MVP-03-260501, MVP-03-010326 (outer wall) and MVP-03-010326 (roof) ('Attest van de aannemer ...'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The legal basis (the single-desk decree of 4 February 2022, art. 3, and the technical ministerial decrees of 26 June 2025 and 25 February 2026) is not read in this proposition. The extracted text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.","The forms are completed for the customer's (owner's or investor's) application; the duty to sign is the form's own statement, and what follows from an unsigned certificate is not stated in the forms. The register (REG-4a1509f9) notes that an information sheet allows the subcontractor who did the work to sign; that sheet is not cited here.","The outer wall insulation form (MVP-03-010326) says it is attached to the application 'voor kelder- of vloerisolatie' although its title and content concern outer wall insulation; this looks like a drafting error in the form and is quoted as it stands. Three archived forms share the code MVP-03-010326 (outer wall, roof, and windows and doors, the last outside this batch).","The scope lines differ: the floor insulation form covers houses, apartments, apartment buildings and non-residential buildings; the heat pump form MVP-01-220630 covers non-residential buildings; the others name houses, apartments and apartment buildings. The roof insulation scope line is quoted only in part.","The forms also ask for the owner's or investor's contact details and an EAN code; those fields are not part of this claim. Flie must not fill in, tick or sign an official form on a contractor's behalf.","Follow-up 10 December 2026: the Mijn VerbouwPremie category pages are now archived (mvp-guidance-roof, mvp-guidance-outer-wall, mvp-guidance-floor, mvp-guidance-heat-pump, mvp-guidance-heat-pump-boiler; guidance, not law, no version date). They confirm that the contractor who carries out the works fills in the certificate and add that each of several insulation contractors makes one; the same answer appears on each page, quoted here from the floor page. They also say that non-residential buildings no longer qualify for applications from 1 March 2026, so the non-residential scope lines of the floor form and of form MVP-01-220630 concern earlier applications.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-8e084d3a-a58f-4474-af32-7be4e493aa65

- inputSha256: `7c3626facdd4efe0dc84e8547e3e4351b89916fa41cd4fd7c24dfe2b5a7b205f`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-solar-water-heater/p-ac4e416bf384d9dcf3425014 (cited), mvp-contractor-certificate-solar-water-heater/p-2db07e3931e6ad7dee495a0c (context), mvp-contractor-certificate-solar-water-heater/p-8117ac544c5f65003cb42028 (context), mvp-contractor-certificate-solar-water-heater/p-d052d167f57f788fc0a128ed (cited), mvp-contractor-certificate-solar-water-heater/p-792bb6402300f12f272a423c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e084d3a-a58f-4474-af32-7be4e493aa65","kind":"obligation","title":"Mijn VerbouwPremie contractor certificate for a solar water heater (form MVP-01-221219): the contractor who carries out the works fills in and must sign the certificate that the applicant attaches to the premium application; the solar water heater must be installed or validated by a RESCERT-certified installer whose certification number is entered, and the contractor declares that it installed the heater at the stated address, that the heater meets the standards on the premium website, that it was checked on site by a certified installer, and that it, not the checking installer, keeps responsibility and liability for the quality of its work","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-ac4e416bf384d9dcf3425014","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van een zonneboiler."},{"id":"e2","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-ac4e416bf384d9dcf3425014","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e3","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-ac4e416bf384d9dcf3425014","quote":"aannemer is verplicht het attest te ondertekenen."},{"id":"e4","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-d052d167f57f788fc0a128ed","quote":"De zonneboiler moet geplaatst of gevalideerd worden door een RESCERT-installateur."},{"id":"e5","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-d052d167f57f788fc0a128ed","quote":"Ik verklaar dat ik de zonneboiler heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres."},{"id":"e6","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-d052d167f57f788fc0a128ed","quote":"Ik verklaar dat de zonneboiler na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al dan"},{"id":"e7","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-d052d167f57f788fc0a128ed","quote":"aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de regels van de kunst uitgevoerde werken."},{"id":"e8","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-d052d167f57f788fc0a128ed","quote":"Ik verklaar dat de geïnstalleerde boiler voldoet aan de normen en eisen die vermeld zijn op"},{"id":"e9","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-ac4e416bf384d9dcf3425014","quote":"Gegevens van de aannemer"},{"id":"e10","sourceId":"mvp-contractor-certificate-solar-water-heater","passageId":"p-ac4e416bf384d9dcf3425014","quote":"KBO-nummer BE - -"}],"actor":{"text":"The contractor (aannemer) who carries out the solar water heater works.","evidenceIds":["e2","e3"]},"action":{"text":"Fills in and signs the contractor certificate, with its company name and KBO number, the RESCERT certification number (its own or that of the installer who validated the installation) and the closing declarations; the applicant attaches the certificate to the Mijn VerbouwPremie application.","evidenceIds":["e1","e2","e3","e4","e9","e10"]},"conditions":[{"text":"The solar water heater is installed or validated by a RESCERT-certified installer (RESCERT-installateur).","evidenceIds":["e4"]},{"text":"Declarations signed by the contractor: installation at the stated works address; compliance with the standards and requirements published on the premium website; on-site check after installation by a certified installer, possibly the contractor itself; the contractor keeps responsibility and liability for the quality of its own work.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Source: Flemish 'Mijn VerbouwPremie' contractor certificate (attest van de aannemer) for a solar water heater, form code MVP-01-221219, as archived (SHA-256 38594bc9…49ae2c8). It is an official form, not law: the binding premium conditions are in the Energiebesluit of 19 November 2010 and the ministerial decrees on the technical requirements, which this proposition does not read for solar water heaters. Whether this form version is still the one the agency accepts on 9 December 2026 was not verified.","Follow-up 10 December 2026: the ratio and the validator requirement match art. 3, 1°, e) and f) of the ministerial decree of 20 May 2022 (flemish-energy-premiums-ministerial-decree-2022-05-20-last-version, p-cc2326afa63b911a5eee9200: a validator with a certificate of competence under art. 8.5.1, § 1, 2° or 3° of the Energiebesluit; at least 40 litres per m² of aperture area for flat-plate and 55 litres for tube collectors). Art. 6 of the ministerial decree of 26 June 2025 repealed that decree from 1 July 2025 and its art. 7 kept it for applications made before that date; neither the decree of 26 June 2025 nor that of 25 February 2026 has a solar collector rule, and art. 6.4.1/1/1 of the Energiebesluit (version from 1 January 2026) grants the solar collector premium only for applications made before 1 July 2025. The form therefore matches the rules for applications before 1 July 2025; whether a premium for a solar water heater can still be applied for was not established, no legal text archived names RESCERT, and no agency page on solar water heaters is archived.","The form says the certificate 'must' be attached and 'must' be signed; this is a condition of the premium procedure, not a statutory duty owed by the contractor to the authority. What RESCERT certification covers and who issues it was not read here.","The form's later pages (other technical fields) outside the assigned passages were not read.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-acb16a1c-fda4-42a9-82a9-3c17df591dc5

- inputSha256: `0137ba3854f1f641f9f675aab0ee752b725d537a796483f2bee8abb6cff8d5be`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-floor-insulation/p-68a0f0c9ad02c6908f877225 (context), mvp-contractor-certificate-floor-insulation/p-93a40dcfd65f01503833296d (cited), mvp-contractor-certificate-floor-insulation/p-b20f385ec81284552fafe779 (cited), mvp-contractor-certificate-floor-insulation/p-a036445ffee946cadd2507e3 (cited), mvp-guidance-floor/p-ea8a47e9bfa7b5c31b0f0cbc (cited), mvp-guidance-floor/p-ee0484c0498aadce75e02a4a (cited), mvp-guidance-floor/p-6b427b217d5c6782f3c38112 (context), mvp-guidance-floor/p-33e0bb33e65eb12bc75b0a95 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-acb16a1c-fda4-42a9-82a9-3c17df591dc5","kind":"threshold","title":"Mijn VerbouwPremie cellar or floor insulation certificate MVP-01-220523 (official form, not law): the floor or cellar ceiling must be insulated with an Rd value of at least 2 m²K/W, not counting existing insulation or finishing layers; where parts were insulated differently the lowest Rd value with its material and thickness is entered with the total insulated area; the contractor declares lambda values per NBN B 62-002, ETA or CE marking with DoP and that the invoices cover only directly or indirectly heated spaces","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-93a40dcfd65f01503833296d","quote":"De Rd-waarde geeft aan hoe goed het materiaal isoleert. De vloer of het kelderplafond moet geïsoleerd worden met"},{"id":"e2","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-93a40dcfd65f01503833296d","quote":"een Rd-waarde van minstens 2 m²K/W. De Rd-waarde van een bestaande isolatielaag of afwerkingslaag telt niet mee."},{"id":"e3","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-93a40dcfd65f01503833296d","quote":"Als de totale vloer in verschillende delen (met verschillende materialen en diktes) werd geïsoleerd, moet de laagste Rd-"},{"id":"e4","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-93a40dcfd65f01503833296d","quote":"waarde en het daarbij horende materiaal en dikte van het materiaal ingevuld worden met de totale vloeroppervlakte"},{"id":"e5","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-b20f385ec81284552fafe779","quote":"Kelderplafondisolatie is de isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte."},{"id":"e6","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-b20f385ec81284552fafe779","quote":"Vloerisolatie is de isolatie op volle grond."},{"id":"e7","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-b20f385ec81284552fafe779","quote":"merk isolatie\ntype isolatie\ntotale dikte materiaal , cm , cm , cm , cm\naantal geïsoleerde m² , m² , m² , m² , m²"},{"id":"e8","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-a036445ffee946cadd2507e3","quote":"Ik verklaar dat de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde, zijn bepaald volgens"},{"id":"e9","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-a036445ffee946cadd2507e3","quote":"de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de"},{"id":"e10","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-a036445ffee946cadd2507e3","quote":"Ik verklaar dat de Rd-waarde van bestaande isolatielagen of afwerkingslagen niet mee zijn verrekend."},{"id":"e11","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-a036445ffee946cadd2507e3","quote":"Ik verklaar dat de isolatiefacturen alleen betrekking hebben op isolatie van direct of indirect verwarmde ruimtes."},{"id":"e12","sourceId":"mvp-guidance-floor","passageId":"p-ee0484c0498aadce75e02a4a","quote":"De vloer of het kelderplafond moeten geïsoleerd worden/zijn met een Rd-waarde (open definitie) van minstens 2 m²K/W."},{"id":"e13","sourceId":"mvp-guidance-floor","passageId":"p-ea8a47e9bfa7b5c31b0f0cbc","quote":"Vanaf 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking."}],"actor":{"text":"The contractor completing the cellar or floor insulation certificate.","evidenceIds":["e8"]},"action":{"text":"Records, per insulated part, the brand, type, total thickness, insulated m² and Rd value, and declares how the lambda values were determined.","evidenceIds":["e7","e8","e9"]},"conditions":[{"text":"Floor insulation is insulation on solid ground; cellar ceiling insulation is insulation on the ceiling of a cellar or ventilated space below a heated space.","evidenceIds":["e5","e6"]},{"text":"Where the floor was insulated in parts with different materials and thicknesses, the lowest Rd value and its material and thickness are entered with the total insulated floor area.","evidenceIds":["e3","e4"]},{"text":"The insulation invoices relate only to insulation of directly or indirectly heated spaces.","evidenceIds":["e11"]}],"exceptions":[{"text":"The Rd value of an existing insulation layer or finishing layer does not count.","evidenceIds":["e2","e10"]}],"timing":[{"text":"According to the category page, a non-residential building no longer qualifies from 1 March 2026, although the form still names non-residential buildings in its scope.","evidenceIds":["e13"]}],"quantities":[{"text":"Rd value of at least 2 m²K/W (form and category page agree).","evidenceIds":["e1","e2","e12"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-01-220523 ('Attest van de aannemer over kelder- of vloerisolatie'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The legal basis (the single-desk decree of 4 February 2022, art. 3, and the technical ministerial decrees of 26 June 2025 and 25 February 2026) is not read in this proposition. The extracted text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.","Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-floor (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It states the same Rd value of at least 2 m²K/W and the same lowest-Rd rule for floors insulated in parts.","The Rd threshold is the form's and the category page's statement; the technical ministerial decrees that set the premium conditions (flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 is archived) were not read for this proposition and may set other or dated values. NBN B 62-002 is not archived (paid standard).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-bd49e6fc-5dfe-4bc5-8163-97f4ebc352bd

- inputSha256: `d713eb075a1fe7ce517081c44876b2b869713705fdba3ca18cfaba37a66c7db8`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-heat-pump-boiler/p-68d48797b95bb3763f9e7aef (context), mvp-contractor-certificate-heat-pump-boiler/p-3d3c499c64e49a15a3e8d0d0 (cited), mvp-contractor-certificate-heat-pump-boiler/p-67bcee9e967de2cb27fbc23b (cited), mvp-guidance-heat-pump-boiler/p-13fc7bd05dac70c3086a316a (context), mvp-guidance-heat-pump-boiler/p-dab1488cfc9e37ef43e08e84 (cited), mvp-guidance-heat-pump-boiler/p-ff4fad16479b226312a92408 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd49e6fc-5dfe-4bc5-8163-97f4ebc352bd","kind":"obligation","title":"Mijn VerbouwPremie heat pump boiler certificate MVP-03-260301 (official form, not law): the contractor records brand, type, thermal output, compressor power and the European product label (A+, A++ or A+++) and declares that it installed the boiler at the works address, that it meets the published standards, that it keeps responsibility and liability for the quality of its work, that the boiler is used only for domestic hot water and, for investments with a final invoice from 2021, that it has a control to raise the hot water temperature on an external signal for thermal storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-3d3c499c64e49a15a3e8d0d0","quote":"merk warmtepompboiler\ntype warmtepompboiler\nthermisch vermogen , kW\nelektrisch compressorvermogen pomp (kW) , kW"},{"id":"e2","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-67bcee9e967de2cb27fbc23b","quote":"Europees productlabel A+ A++ A+++"},{"id":"e3","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-67bcee9e967de2cb27fbc23b","quote":"- ik de warmtepompboiler heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres;"},{"id":"e4","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-67bcee9e967de2cb27fbc23b","quote":"- de geïnstalleerde boiler voldoet aan de normen en eisen vermeld op"},{"id":"e5","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-67bcee9e967de2cb27fbc23b","quote":"- ik de verantwoordelijkheid en de aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de"},{"id":"e6","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-67bcee9e967de2cb27fbc23b","quote":"- de warmtepompboiler alleen gebruikt wordt voor sanitair warm water;"},{"id":"e7","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-67bcee9e967de2cb27fbc23b","quote":"- de warmtepompboiler beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern"},{"id":"e8","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-67bcee9e967de2cb27fbc23b","quote":"signaal om zo aan thermische opslag te kunnen doen (alleen voor investeringen met eindfactuur vanaf 2021)."},{"id":"e9","sourceId":"mvp-guidance-heat-pump-boiler","passageId":"p-dab1488cfc9e37ef43e08e84","quote":"De warmtepompboiler heeft een Europees productlabel (open definitie) A+ of beter."},{"id":"e10","sourceId":"mvp-guidance-heat-pump-boiler","passageId":"p-dab1488cfc9e37ef43e08e84","quote":"De warmtepompboiler beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen."}],"actor":{"text":"The contractor who installed the heat pump boiler and signs the certificate.","evidenceIds":["e3"]},"action":{"text":"Records the boiler's brand, type, thermal output, electric compressor power and European product label, and signs the declarations.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The installed boiler meets the standards and requirements published for Mijn VerbouwPremie, and the contractor keeps responsibility and liability for the quality of its work.","evidenceIds":["e4","e5"]},{"text":"The heat pump boiler is used only for domestic hot water.","evidenceIds":["e6"]},{"text":"According to the category page, the heat pump boiler has a European product label A+ or better, and the external-signal control for thermal storage is a technical condition without the form's 'final invoice from 2021' qualifier.","evidenceIds":["e9","e10"]}],"timing":[{"text":"The external-signal control for thermal storage is declared only for investments with a final invoice from 2021.","evidenceIds":["e7","e8"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-03-260301 ('Attest van de aannemer over een warmtepompboiler in een woongebouw'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The legal basis (the single-desk decree of 4 February 2022, art. 3, and the technical ministerial decrees of 26 June 2025 and 25 February 2026) is not read in this proposition. The extracted text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.","Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-heat-pump-boiler (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It also says non-residential buildings no longer qualify for applications from 1 March 2026.","The form offers the label classes A+, A++ and A+++ as choices; the category page settles that A+ or better is a premium condition. The label of a heat pump boiler is not a label under Regulation (EU) No 811/2013, archived 10 December 2026, which does not apply to heaters that only produce domestic hot water (art. 1(2)(d), passage p-4ae78f30e0408e3636616760); the water heater label regulation (Delegated Regulation (EU) No 812/2013) is not archived. The page footer of this form reads 'warmtepomp in een woongebouw', not 'warmtepompboiler'; quoted text is from the form body.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-c8998190-acc5-4661-b8b3-2aec8c54432b

- inputSha256: `4b21d628cf89d871db32f64f0d823cd394c111c3a91716c29ce7f5284be08565`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-e4d86e37b7d97d1567f5533e (cited), flemish-housing-code-government-decree-2021/p-a123eb0f3464e53b694472de (cited), flemish-housing-code-government-decree-2021/p-a47cd623258fffe94d045b07 (cited), flemish-housing-code-government-decree-2021/p-c55b9d9fcc004167f51b3c87 (context), flemish-housing-code-government-decree-2021/p-1dead1df2975673193cba4d0 (cited), flemish-housing-code-government-decree-2021/p-ea8475f82e7225f793621610 (context), flemish-housing-code-government-decree-2021/p-7a108166025a0c99da4f5f90 (context), flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8998190-acc5-4661-b8b3-2aec8c54432b","kind":"obligation","title":"Besluit Vlaamse Codex Wonen arts. 5.187, 5.188 and 5.190 (versions from 1 July 2025): the renovation allowance (tegemoetkoming) of this chapter is applied for at the single window (uniek loket) after the works of art. 5.189 § 2, 1° to 6° have been carried out, all categories in one application; only occupants in income categories 3 and 4 qualify (category 3: at most 42,340 euro for a single person, 59,270 euro otherwise plus 4,320 euro per dependant; category 4: 24,230 and 36,340 euro), the occupant may own no other full dwelling or building plot, and an allowance to a landlord who lets to a housing company is de minimis aid","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-a123eb0f3464e53b694472de","versionId":"1527421","versionStart":"2025-07-01","quote":"§ 1. De aanvraag van de tegemoetkoming wordt ingediend na de uitvoering van de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, bij het unieke loket.\nPer aanvraag kunnen alle categorieën, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, worden aangevraagd."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"3° inkomenscategorie 3: het inkomen bedraagt niet meer dan:\na) 42.340 euro voor een alleenstaande;\nb) 59.270 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;\nc) 59.270 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;\n4° inkomenscategorie 4: het inkomen bedraagt niet meer dan:\na) 24.230 euro voor een alleenstaande;\nb) 36.340 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;\nc) 36.340 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"De bewoner die niet voldoet aan de voorwaarden, vermeld in artikel 5.188, wordt ingedeeld in inkomenscategorie 1 als vermeld in het tweede lid."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-e4d86e37b7d97d1567f5533e","versionId":"1527419","versionStart":"2025-07-01","quote":"1° de bewoner heeft naast de premiewoning geen andere woning volledig in volle eigendom, tenzij het gaat om een ongeschikte verklaarde woning;\n2° de bewoner heeft naast de premiewoning geen perceel bestemd voor woningbouw, volledig in volle eigendom."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-a47cd623258fffe94d045b07","versionId":"1527421","versionStart":"2025-07-01","quote":"§ 2. De tegemoetkoming die met toepassing van dit hoofdstuk wordt toegekend aan de verhuurder, vermeld in artikel 5.186, eerste lid, 8°, wordt verleend met inachtneming van de voorwaarden, vermeld in de verordening (EU) nr. 2023/2832"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan."}],"actor":{"text":"Applicant: the occupant holding the real right in the premium dwelling, or a landlord letting it for at least nine years to a housing company; the contractor is not the applicant.","evidenceIds":["e1","e7"]},"action":{"text":"The application is filed at the single window only after the works are carried out, and only applicants in income categories 3 and 4 qualify.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Income ceilings per category, indexed (category 3 and 4 amounts as quoted).","evidenceIds":["e3"]},{"text":"On the application date the occupant owns no other full dwelling (unless declared unfit) and no full building plot besides the premium dwelling; otherwise the occupant is placed in income category 1 and does not qualify.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"An allowance to a landlord who lets to a housing company is granted within the de minimis rules of Regulation (EU) 2023/2832.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Application after the works of categories 1° to 6° are carried out.","evidenceIds":["e1"]}],"quantities":[{"text":"Category 3: 42,340 euro single, 59,270 euro otherwise; category 4: 24,230 euro single, 36,340 euro otherwise; plus 4,320 euro per dependant as specified.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); arts. 5.187, 5.188 and 5.190 are shown in their versions from 1 July 2025 (version IDs 1527418, 1527419 and 1527421); the indexation paragraph of art. 5.187 (passage p-ea8475f82e7225f793621610, health index of October 2024) was read as context, so later indexed amounts may differ. Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Art. 5.186 (definitions, version from 1 July 2022, passage p-0022a405b68319ea46e11655) belongs to batch P1-107 and is cited only as context for the landlord definition.","The register entry REG-4a1509f9 says Flie shows the office what the customer will need and never applies for a premium, computes an amount or tells a customer that works qualify; the income test is the customer's business and must not be collected by Flie.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-cf2200f6-7d31-48af-87e6-c4712ff8743b

- inputSha256: `f17eb4e0beac4b467d859e04bcde09f2aa49d4ea82932f21ff154d6e0db8e3d6`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-outer-wall-insulation/p-e9e5e2becee7b8e4c9a432c6 (context), mvp-contractor-certificate-outer-wall-insulation/p-fec7157511f2ca759a3d25ba (cited), mvp-contractor-certificate-outer-wall-insulation/p-9222545c952f7227151e35b2 (cited), mvp-contractor-certificate-outer-wall-insulation/p-263017744f54f92e05f93cdc (context), mvp-guidance-outer-wall/p-0c842d6a6c51a5f0ac6a079c (context), mvp-guidance-outer-wall/p-1c2c820fd42a39a1fa200122 (cited), mvp-guidance-outer-wall/p-1f320fce421604eae23ac2fc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cf2200f6-7d31-48af-87e6-c4712ff8743b","kind":"threshold","title":"Mijn VerbouwPremie outer wall insulation certificate MVP-03-010326, cavity wall part (official form, not law): cavity wall insulation is insulation of an existing cavity by blowing or injecting insulation material; the cavity is at least 50 mm wide and fully filled, the material's lambda value is at most 0.065 W/m.K and no insulation may be present in the cavity beforehand; materials, techniques and installers must meet STS 71-1, whose number is entered, and the insulated facades are ticked","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-fec7157511f2ca759a3d25ba","quote":"Spouwmuurisolatie is de isolatie van een bestaande spouw door het inblazen of injecteren van isolatiemateriaal. De"},{"id":"e2","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-fec7157511f2ca759a3d25ba","quote":"spouw heeft een minimale breedte van 50 mm en moet volledig opgevuld worden met isolatiemateriaal. De"},{"id":"e3","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-fec7157511f2ca759a3d25ba","quote":"lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065W/m.K bedragen. Voorafgaand aan het"},{"id":"e4","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-fec7157511f2ca759a3d25ba","quote":"isoleren mag er nog geen isolatiemateriaal aanwezig zijn in de spouw."},{"id":"e5","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-9222545c952f7227151e35b2","quote":"De gebruikte materialen, plaatsingstechnieken en plaatsers moeten voldoen aan STS 71-1. Vul het STS-nummer in."},{"id":"e6","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-9222545c952f7227151e35b2","quote":"STS-nummer 71 . 1 - -"},{"id":"e7","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-9222545c952f7227151e35b2","quote":"Kruis aan welke gevel(s) u hebt geïsoleerd.\nvoorgevel achtergevel linkergevel rechtergevel"},{"id":"e8","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-9222545c952f7227151e35b2","quote":"lambdawaarde (W/mK) , , , ,\ntotale dikte (cm) cm cm cm cm\ngeïsoleerde m² m² m² m² m²"},{"id":"e9","sourceId":"mvp-guidance-outer-wall","passageId":"p-1c2c820fd42a39a1fa200122","quote":"De maximale lambdawaarde van het gebruikte materiaal is 0,065W/m.K."},{"id":"e10","sourceId":"mvp-guidance-outer-wall","passageId":"p-1c2c820fd42a39a1fa200122","quote":"De spouw is volledig opgevuld en heeft een minimale breedte van 50 mm."},{"id":"e11","sourceId":"mvp-guidance-outer-wall","passageId":"p-1c2c820fd42a39a1fa200122","quote":"De na-isolatie van spouwmuren die al gedeeltelijk voorzien zijn van spouwmuurisolatie, komt niet in aanmerking."},{"id":"e12","sourceId":"mvp-guidance-outer-wall","passageId":"p-1c2c820fd42a39a1fa200122","quote":"De spouwmuurisolatie moet geplaatst worden door een STS 71-1 erkende aannemer die een Verklaring van Overeenkomstigheid met STS 71-1 toevoegt. Punt 5.5 van de STS71-1 is daarbij niet van toepassing."}],"actor":{"text":"The contractor who insulated an existing cavity wall and completes the certificate.","evidenceIds":["e1","e5"]},"action":{"text":"Records brand, type, lambda value, total thickness and insulated m², the STS 71-1 number and the insulated facades.","evidenceIds":["e5","e6","e7","e8"]},"conditions":[{"text":"The cavity is an existing cavity, at least 50 mm wide, fully filled by blowing or injecting insulation, with no insulation present before. The category page adds that post-insulating a cavity already partly insulated does not qualify.","evidenceIds":["e1","e2","e4","e10","e11"]},{"text":"Materials, installation techniques and installers meet STS 71-1; according to the category page the cavity insulation is placed by an STS 71-1 recognised contractor who adds a declaration of conformity with STS 71-1, point 5.5 of STS 71-1 not applying.","evidenceIds":["e5","e12"]}],"quantities":[{"text":"Cavity width at least 50 mm; lambda at most 0.065 W/m.K (form and category page agree).","evidenceIds":["e2","e3","e9","e10"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-03-010326 ('Attest van de aannemer over buitenmuurisolatie'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The legal basis (the single-desk decree of 4 February 2022, art. 3, and the technical ministerial decrees of 26 June 2025 and 25 February 2026) is not read in this proposition. The extracted text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.","Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-outer-wall (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. The page also says a revised STS 71-1 was submitted to the FPS Economy (publication October 2025) with stricter admission requirements for the insulation product.","STS 71-1 (technical specification for post-insulation of cavity walls, in its 2025 revision or earlier) and the royal decree of 1 February 2018 on technical specifications cited in the form's declaration are still not archived: on 10 December 2026 economie.fgov.be answered with a JavaScript bot check, left for a person in a browser. What point 5.5 of STS 71-1 requires is therefore not known, and the format of the STS number is not established beyond the form's field.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-d006e1f0-21d3-4a9e-bbf7-74e72565deb3

- inputSha256: `88b215a77736d86bcc54c717e1bff1b435dd13c7a68e9e12d6c84da0fb57097e`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-0f3a6052d2fa7de8b3f4ac99 (context), flemish-housing-code-government-decree-2021/p-50586b24aecd4a95a3122414 (cited), flemish-housing-code-government-decree-2021/p-89594eb7f6b7aa1a980a9fe8 (cited), flemish-housing-code-government-decree-2021/p-1141bf3c0f7f27933d212429 (cited), flemish-housing-code-government-decree-2021/p-1c8d2cb15caeacab7a30df5c (cited), flemish-housing-code-government-decree-2021/p-9d2ae7fe732847dfac63479e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d006e1f0-21d3-4a9e-bbf7-74e72565deb3","kind":"deadline","title":"Besluit Vlaamse Codex Wonen van 2021 art. 5.53 (version from 10 October 2026): the social housing company applies for the VMSW premium after the opening of bids and before ordering the works, on the VMSW form; the works may not be ordered before the approval is notified; 80% is paid as an advance after the works start, on receipt of the first progress statement (vorderingsstaat), and the balance after final settlement; if 'the documents of art. 5.54, first paragraph' are not submitted within 12 months after provisional acceptance (that paragraph lists the application documents, the completion documents are in its third paragraph, so which documents are meant is not settled by the text), or the works do not meet the conditions, the right lapses and the advance is reclaimed; the § 1 premium can be requested once per dwelling, and a new premium for the same dwelling is excluded for five years (§ 2, 1°-8°) or ten years (§ 2, 9°-27°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-50586b24aecd4a95a3122414","versionId":"1550868","versionStart":"2026-10-10","quote":"§1. De woonmaatschappij vraagt de premie, vermeld in artikel 5.51, aan vóór de bestelling van de werkzaamheden en na de opening van de bieding met het typeformulier dat de VMSW ter beschikking stelt."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-50586b24aecd4a95a3122414","versionId":"1550868","versionStart":"2026-10-10","quote":"De VMSW bezorgt een ontvangstbevestiging binnen een maand na de ontvangst van de aanvraag en controleert of de aanvraag volledig is."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-50586b24aecd4a95a3122414","versionId":"1550868","versionStart":"2026-10-10","quote":"De VMSW rangschikt de premieaanvragen in volgorde van indiening. Aan de eerst gerangschikte aanvragen die volledig zijn, wordt een premie verstrekt."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-50586b24aecd4a95a3122414","versionId":"1550868","versionStart":"2026-10-10","quote":"Om de premie te kunnen verkrijgen, mogen de werkzaamheden niet worden besteld vóór de betekening van de goedkeuring van het aanvraagdossier."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-89594eb7f6b7aa1a980a9fe8","versionId":"1550868","versionStart":"2026-10-10","quote":"§2. De eerste schijf van 80% van het premiebedrag wordt als voorschot uitbetaald na de start van de werken, bij de ontvangst van de eerste vorderingsstaat."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-89594eb7f6b7aa1a980a9fe8","versionId":"1550868","versionStart":"2026-10-10","quote":"Na voltooiing van de werkzaamheden waarvoor een premie aangevraagd is, controleert de VMSW of de premieaanvraag voldoet aan de bij of krachtens dit besluit gestelde voorwaarden. De VMSW kan daarvoor alle nuttig geachte documenten en bewijzen opvragen en een controle ter plaatse verrichten."},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-89594eb7f6b7aa1a980a9fe8","versionId":"1550868","versionStart":"2026-10-10","quote":"De VMSW betaalt het saldo van het premiebedrag uit na de eindafrekening."},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1141bf3c0f7f27933d212429","versionId":"1550868","versionStart":"2026-10-10","quote":"§3. Als de documenten, vermeld in artikel 5.54, eerste lid, niet zijn ingediend uiterlijk 12 maanden na de voorlopige oplevering van de werkzaamheden, of als de werkzaamheden niet voldoen aan de bij of krachtens dit besluit gestelde voorwaarden, vervalt het recht op een premie en vordert de VMSW het voorschot terug."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1c8d2cb15caeacab7a30df5c","versionId":"1550868","versionStart":"2026-10-10","quote":"§4. De woonmaatschappij kan de premie, vermeld in artikel 5.51, §1, per woning of kamer- of basiskotenwoning maar één keer aanvragen. Nadat ze de premie heeft verkregen, kan ze geen andere premies als vermeld in artikel 5.51, §2, aanvragen."},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1c8d2cb15caeacab7a30df5c","versionId":"1550868","versionStart":"2026-10-10","quote":"Als de VMSW een premie als vermeld in artikel 5.51, §2, eerste lid, 1° tot en met 8°, verstrekt, kan de VMSW gedurende vijf jaar vanaf de aanvraagdatum van de verstrekte premie, geen nieuwe premie voor dezelfde woning of kamer- of basiskotenwoning verstrekken."},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1c8d2cb15caeacab7a30df5c","versionId":"1550868","versionStart":"2026-10-10","quote":"Als de VMSW een premie als vermeld in artikel 5.51, §2, eerste lid, 9° tot en met 27° verstrekt, kan ze gedurende tien jaar vanaf de aanvraagdatum van de verstrekte premie, geen nieuwe premie verstrekken voor dezelfde woning of kamer- of basiskotenwoning."}],"actor":{"text":"A social housing company applying for the art. 5.51 premium, and the VMSW.","evidenceIds":["e1","e2"]},"action":{"text":"Apply between the opening of bids and the order of the works; do not order the works before the approval is notified; submit the documents referred to in § 3 in time.","evidenceIds":["e1","e4","e8"]},"conditions":[{"text":"Complete applications are ranked in order of submission and the first-ranked complete ones receive a premium.","evidenceIds":["e3"]},{"text":"After completion the VMSW checks the conditions and may request any documents and evidence and inspect on site.","evidenceIds":["e6"]},{"text":"The § 1 premium may be requested only once per dwelling; after receiving it, no § 2 premiums may be requested.","evidenceIds":["e9"]}],"exceptions":[{"text":"No new premium for the same dwelling for five years from the application date after a § 2, 1°-8° premium, and for ten years after a § 2, 9°-27° premium.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Acknowledgement of receipt within one month of the application.","evidenceIds":["e2"]},{"text":"Works not ordered before notification of approval.","evidenceIds":["e4"]},{"text":"80% advance after the start of the works, on receipt of the first progress statement; balance after the final settlement.","evidenceIds":["e5","e7"]},{"text":"The documents 'vermeld in artikel 5.54, eerste lid' are due no later than 12 months after provisional acceptance (voorlopige oplevering), otherwise the right lapses and the advance is reclaimed. Art. 5.54, first paragraph, lists the documents attached to the application; the completion documents are in its third paragraph. The deadline probably concerns the completion documents, but the text does not settle it.","evidenceIds":["e8"]}],"quantities":[{"text":"80% advance; 12 months; five and ten years.","evidenceIds":["e5","e8","e10","e11"]}],"limitations":["Besluit Vlaamse Codex Wonen van 2021 (Flemish government decree of 16 July 2021), Codex Vlaanderen consolidation archived with SHA-256 01d95548…; art. 5.53 is quoted in its version from 10 October 2026 (version ID 1550868). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The premium is granted by the VMSW to social housing companies (woonmaatschappijen) for social rental dwellings and student-room units (basiskoten) they own; it is not a premium for private customers. A contractor is concerned only as the party that carries out, invoices and documents the works. Flie never applies for this premium, computes its amount or tells anyone that works qualify.","§ 3 refers to 'the documents of art. 5.54, first paragraph', which are the documents attached to the application; the completion documents are in art. 5.54, third paragraph (version from 10 October 2026). Reading the 12-month deadline as applying to the completion documents is plausible, because the application documents are due before the works are ordered, but the saved text does not settle it; it needs a human reader or the VMSW's own guidance. Flie must not present the deadline as applying to one particular set of documents.","Relevance for Flie: the order date, first progress statement and provisional acceptance date of a social-housing renovation job drive the housing company's premium deadlines. Flie could show these dates from the company's own job records; it must not warn the customer about its premium as if Flie knew the application status.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e5e9f1d8-48ca-4197-8a46-9dc4526d9a77

- inputSha256: `35922da66b086666cc5daf6c7b85c3b118de8efdaaafaadd319ada15a1763eaa`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-windows-doors/p-866c9b1bb23f9bb972f64283 (cited), mvp-contractor-certificate-windows-doors/p-4f456d41d76673748bd4bd5c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e5e9f1d8-48ca-4197-8a46-9dc4526d9a77","kind":"obligation","title":"Mijn VerbouwPremie contractor certificate for windows and doors (form MVP-03-010326): the certificate must be attached to the premium application for windows and doors in houses, flats and apartment buildings; the contractor who carries out the works fills it in (up to two decimals where a field shows a comma) and must sign it, with its company name, KBO number and the works address","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-windows-doors","passageId":"p-866c9b1bb23f9bb972f64283","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor ramen en deuren. Dit attest geldt voor"},{"id":"e2","sourceId":"mvp-contractor-certificate-windows-doors","passageId":"p-866c9b1bb23f9bb972f64283","quote":"woningen, appartementen en appartementsgebouwen."},{"id":"e3","sourceId":"mvp-contractor-certificate-windows-doors","passageId":"p-866c9b1bb23f9bb972f64283","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e4","sourceId":"mvp-contractor-certificate-windows-doors","passageId":"p-866c9b1bb23f9bb972f64283","quote":"een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te"},{"id":"e5","sourceId":"mvp-contractor-certificate-windows-doors","passageId":"p-866c9b1bb23f9bb972f64283","quote":"KBO-nummer BE - -"},{"id":"e6","sourceId":"mvp-contractor-certificate-windows-doors","passageId":"p-866c9b1bb23f9bb972f64283","quote":"Vul het adres in waar de werken zijn uitgevoerd."}],"actor":{"text":"The contractor who carries out the window or door works.","evidenceIds":["e3"]},"action":{"text":"Fills in and signs the contractor certificate, which the applicant attaches to the Mijn VerbouwPremie application for windows and doors.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Applies to houses, flats and apartment buildings (the solar water heater form also names non-residential buildings; this form does not).","evidenceIds":["e1","e2"]},{"text":"The contractor's company name and KBO number and the address where the works were carried out are entered; numeric fields with a comma take up to two decimals.","evidenceIds":["e4","e5","e6"]}],"limitations":["Source: Flemish 'Mijn VerbouwPremie' contractor certificate for windows and doors, form code MVP-03-010326, as archived (SHA-256 d181dcc0…b05f45). Only the first passage of the form (purpose, who fills it in, contractor and owner identity fields) was assigned; the technical fields and declarations on later pages were not read. It is an official form, not law; whether this version is still current was not verified.","The duty to sign is a condition of the premium procedure stated on the form, not a statutory duty of the contractor.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-f10a29b6-c08b-4181-be61-1133674a9dc4

- inputSha256: `1e15e4f70b9ce0f2d312e3f3b28cf04cec1c0717c8b48256bbdc802ca7ef0ecb`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-2e21a7090a65871754578c71 (context), flemish-single-desk-premiums-decree-2022-02-04/p-888bab9fd733ad4cd2047e3a (cited), flemish-single-desk-premiums-decree-2022-02-04/p-4b34a0ed3698534a585b1cfa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f10a29b6-c08b-4181-be61-1133674a9dc4","kind":"definition","title":"Flemish single-desk premiums decree of 4 February 2022, art. 6: the Energy Decision defines 'eindfactuur' as the definitive and last invoice drawn up after delivery and installation of material or installations, 'investeerder' as the natural or legal person who finances the works and to whom the invoices are addressed, and 'uniek loket' as the single desk set up by this decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-888bab9fd733ad4cd2047e3a","quote":"eindfactuur: de definitieve en laatste factuur, die is opgemaakt na de levering en plaatsing van materiaal of installaties;"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-888bab9fd733ad4cd2047e3a","quote":"investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn;"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-888bab9fd733ad4cd2047e3a","quote":"uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022"}],"actor":{"text":"Applicants for Flemish energy premiums and contractors issuing their invoices.","evidenceIds":["e2"]},"action":{"text":"Use these definitions when reading the Energy Decision premium rules; the final invoice must be the last invoice issued after delivery and installation.","evidenceIds":["e1","e2","e3"]},"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read, so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","Relevant to invoicing: premiums can only be requested after the final invoice (art. 23) and the invoices must be addressed to the investor.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### mvp-contractor-certificate-solar-water-heater p-ac4e416bf384d9dcf3425014 (cited by lk-22a57fec-210c-4297-9046-baacddd48022, lk-8e084d3a-a58f-4474-af32-7be4e493aa65)

```text
MVP-01-221219
Attest van de aannemer over een zonneboiler
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van een zonneboiler. Dit
attest geldt voor zowel woningen, appartementen, appartementsgebouwen en niet-woongebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. De
aannemer is verplicht het attest te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
straat en nummer
```

### mvp-contractor-certificate-solar-water-heater p-2db07e3931e6ad7dee495a0c (cited by lk-22a57fec-210c-4297-9046-baacddd48022, lk-8e084d3a-a58f-4474-af32-7be4e493aa65)

```text
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
Type collector: voor zonneboilers geplaatst in woningen, appartementen of appartementsgebouwen.
Bij een vlakke plaatcollector is de verhouding van de inhoud van het boilervat ten opzichte van de apertuuroppervlakte
minstens 40 l/m². Bij een buiscollector is dat minstens 55 l/m².
merk collector(en)
totale collectoroppervlakte m²
type collectoren buis
```

### mvp-contractor-certificate-solar-water-heater p-8117ac544c5f65003cb42028 (context by lk-22a57fec-210c-4297-9046-baacddd48022, lk-8e084d3a-a58f-4474-af32-7be4e493aa65)

```text
aantal collectoren
aantal buizen collector 1
aantal buizen collector 2
vlakke plaat
aantal collectoren
inhoud opslagvat zonneboiler liter
gebruik sanitair warm water sanitair warm water en sanitair warm water,
ruimteverwarming ruimteverwarming en
zwembadverwarming
Solar Keymark
(indien beschikbaar)
Naverwarming
Gebeurt de naverwarming op basis van elektrische weerstandsverwarming?
ja nee
Productie warm water
Gebeurt de naverwarming op basis van elektrische weerstandsverwarming?
ja nee
Kruis aan hoe de productie van warm water gebeurde voor de plaatsing van de zonneboiler.
Enkel als u vroeger warm water produceerde door middel van een elektrische boiler of boiler elektrische doorstromer,
wordt, na het plaatsen van de zonneboiler, de naverwarming van het warm water uitsluitend op basis van elektrische
```

### mvp-contractor-certificate-asbestos-roof-removal p-137b6716a2c4b691c50b33d8 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-03-150926
Attest van de aannemer over asbestverwijdering
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor asbestverwijdering in combinatie met
de gelijktijdige isolatie van dak. Dit attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. Als u
een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te
ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
```

### mvp-contractor-certificate-asbestos-roof-removal p-b300ee527a0f6db5ae8b17b9 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum dag maand jaar
datum eindfactuur dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
Het aangiftenummer1 van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken
correct zijn gemeld, is verplicht bij de premieaanvraag. Enkel wanneer de werken niet aangifteplichtig zijn volgens 30bis,
volstaat de datum van de melding bij de FOD Waso. 2
type asbest datum aangifte/melding FOD Waso aangiftenummer aantal verwijderde
aangifte werken 30bis m² asbest
onderdak dag maand jaar
(vezelcementplaten) , m²
```

### mvp-contractor-certificate-asbestos-roof-removal p-17fb2c74c2ca80954a66d410 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
dakbekleding dag maand jaar
(dakleien) , m²
dakbekleding dag maand jaar
(golfplaten) , m²
Ik, … ……………………………….., van de onderneming … …………………, verklaar hierbij dat de uitgevoerde
werken op hogergenoemd uitvoeringsadres niet onder de aangifteplicht 30bis bij de Rijksdienst Sociale
Zekerheid vallen. Ik verklaar hierbij dat de werken correct gemeld werden bij de FOD Waso en vermeld de datum
van deze melding.
1 Het aangiftenummer staat op de PDF die bij elke aangifte van werken30bis wordt gegenereerd. Zowel de hoofd- als onderaannemer
kunnen deze PDF raadplegen via de onlinetoepassing van de aangifte van werken.
2 Uitzondering vanaf 1 januari 2014: werkzaamheden in onroerende staat hoeven niet te worden aangegeven als:
• de aannemer geen gebruik maakt van onderaannemers en
• het totaalbedrag (uitgezonderd BTW) lager is dan €30 000,00
OF
• de aannemer een beroep doet op een enkele onderaannemer en
• het totaalbedrag (uitgezonderd BTW) lager is dan €5 000,00.
Als tijdens de uitvoering van de werken aan één van de uitzonderingsvoorwaarden niet meer voldaan wordt, moet de aannemer de
RSZ hiervan onmiddellijk op de hoogte brengen en alsnog de werken melden. Bij het inbrengen van een elektronische aangifte kan
aangevinkt worden dat bij de aanvang van de werken het totaalbedrag, BTW niet inbegrepen, lager was dan 30.000 EUR en er geen
beroep op onderaanneming was voorzien.
```

### mvp-contractor-certificate-floor-insulation p-68a0f0c9ad02c6908f877225 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-acb16a1c-fda4-42a9-82a9-3c17df591dc5)

```text
MVP-01-220523
Attest van de aannemer over kelder- of vloerisolatie
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt
voor zowel woningen, appartementen, appartementsgebouwen en niet-woongebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. Als u
een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te
ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
```

### mvp-contractor-certificate-floor-insulation p-93a40dcfd65f01503833296d (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-acb16a1c-fda4-42a9-82a9-3c17df591dc5)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. De vloer of het kelderplafond moet geïsoleerd worden met
een Rd-waarde van minstens 2 m²K/W. De Rd-waarde van een bestaande isolatielaag of afwerkingslaag telt niet mee.
Als de totale vloer in verschillende delen (met verschillende materialen en diktes) werd geïsoleerd, moet de laagste Rd-
waarde en het daarbij horende materiaal en dikte van het materiaal ingevuld worden met de totale vloeroppervlakte
van de geïsoleerde delen
```

### mvp-contractor-certificate-floor-insulation p-b20f385ec81284552fafe779 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-acb16a1c-fda4-42a9-82a9-3c17df591dc5)

```text
Kelderplafondisolatie is de isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte.
Vloerisolatie is de isolatie op volle grond.
vloerisolatie
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyurethaan)
merk isolatie
type isolatie
totale dikte materiaal , cm , cm , cm , cm
aantal geïsoleerde m² , m² , m² , m² , m²
Rd-waarde (m²K/W) , , , ,
totaal geïsoleerde vloeroppervlakte m²
kelderisolatie
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyurethaan)
merk isolatie
type isolatie
totale dikte materiaal , cm , cm , cm , cm
aantal geïsoleerde m² , m² , m² , m² , m²
Rd-waarde (m²K/W) , , , ,
totaal geïsoleerde kelderoppervlakte m²
```

### mvp-contractor-certificate-heat-pump-boiler p-68d48797b95bb3763f9e7aef (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-bd49e6fc-5dfe-4bc5-8163-97f4ebc352bd)

```text
MVP-03-260301
Attest van de aannemer over een
warmtepompboiler in een woongebouw
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de
warmtepompboiler. Dit attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-heat-pump-boiler p-3d3c499c64e49a15a3e8d0d0 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-bd49e6fc-5dfe-4bc5-8163-97f4ebc352bd)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
merk warmtepompboiler
type warmtepompboiler
thermisch vermogen , kW
elektrisch compressorvermogen pomp (kW) , kW
```

### mvp-contractor-certificate-heat-pump-boiler p-67bcee9e967de2cb27fbc23b (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-bd49e6fc-5dfe-4bc5-8163-97f4ebc352bd)

```text
Europees productlabel A+ A++ A+++
Ondertekening door de aannemer
Ik verklaar dat
- ik de warmtepompboiler heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres;
- de geïnstalleerde boiler voldoet aan de normen en eisen vermeld op
www.vlaanderen.be/mijnverbouwpremie;
- ik de verantwoordelijkheid en de aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de
regels van de kunst uitgevoerde werken;
- de warmtepompboiler alleen gebruikt wordt voor sanitair warm water;
- de warmtepompboiler beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern
signaal om zo aan thermische opslag te kunnen doen (alleen voor investeringen met eindfactuur vanaf 2021).
datum dag maand jaar
handtekening
Attest van de aannemer over een warmtepomp in een woongebouw - pagina 2 van 2
```

### mvp-contractor-certificate-heat-pump-non-residential p-b6fdb0fddb664ee916406da7 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-01-220630
Attest van de aannemer over een warmtepomp in
een niet-woongebouw
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van een warmtepomp in
een niet-woongebouw.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-heat-pump-non-residential p-87a40191172b92bfbd487d15 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
geothermische warmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
```

### mvp-contractor-certificate-heat-pump-non-residential p-b092572db96f23784b2c0091 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
lucht-waterwarmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
lucht-luchtwarmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
hybride lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees pakketlabel voor de combinatie van de warmtepomp, %
```

### mvp-contractor-certificate-heat-pump-residential p-e5fa3f6a417e2bcaadb01998 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-03-260501
Attest van de aannemer over een warmtepomp
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de warmtepomp. Dit
attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
```

### mvp-contractor-certificate-heat-pump-residential p-542f259396ebc80ab4022127 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
geothermische warmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
```

### mvp-contractor-certificate-heat-pump-residential p-090ed91dbb140ed9acb081a2 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen) , %
lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) kW
,
gaswarmtepomp: geïnstalleerd gasvermogen (kW) kW
,
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen)
lucht-luchtwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns)
```

### mvp-contractor-certificate-outer-wall-insulation p-e9e5e2becee7b8e4c9a432c6 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-cf2200f6-7d31-48af-87e6-c4712ff8743b)

```text
MVP-03-010326
Attest van de aannemer over buitenmuurisolatie
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt
voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Bij plaatsing van de isolatie aan de binnenkant van de
buitenmuur, vult ook de begeleidende architect dit attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-outer-wall-insulation p-fec7157511f2ca759a3d25ba (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-cf2200f6-7d31-48af-87e6-c4712ff8743b)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum dag maand jaar
datum eindfactuur dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Spouwmuurisolatie
Technische gegevens
Spouwmuurisolatie is de isolatie van een bestaande spouw door het inblazen of injecteren van isolatiemateriaal. De
spouw heeft een minimale breedte van 50 mm en moet volledig opgevuld worden met isolatiemateriaal. De
lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065W/m.K bedragen. Voorafgaand aan het
isoleren mag er nog geen isolatiemateriaal aanwezig zijn in de spouw.
bio-ecologisch minerale wol EPS andere isolatie
```

### mvp-contractor-certificate-outer-wall-insulation p-9222545c952f7227151e35b2 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-cf2200f6-7d31-48af-87e6-c4712ff8743b)

```text
(thermparels)
merk isolatie
type isolatie
lambdawaarde (W/mK) , , , ,
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
De gebruikte materialen, plaatsingstechnieken en plaatsers moeten voldoen aan STS 71-1. Vul het STS-nummer in.
STS-nummer
STS-nummer 71 . 1 - -
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. De buitenmuur moet aan de binnenkant geïsoleerd worden
met een Rd-waarde van minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een
bestaande isolatielaag of van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
```

### mvp-contractor-certificate-roof-insulation p-0ced43d9ce297f92c3da6053 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Attest van de aannemer over dak- of zolderisolatie
MVP-03-010326
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor dak- of zolderisolatie. Als u asbest
verwijdert, moet u ook het attest ‘Attest van de aannemer over asbestverwijdering’ laten invullen en toevoegen. Dit
attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. Als u
een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te
ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-roof-insulation p-4cff94df0f62584029a25609 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
Gegevens dak- of zolderisolatie per dakdeel
Bij ‘isolatiemateriaal’ vult u een van de volgende materialen in: ‘bio-ecologisch materiaal’, ‘minerale wol’, ‘PIR/PUR
(polyurethaan)’ of ‘andere isolatie’. De Rd-waarde geeft aan hoe goed het materiaal isoleert en staat op de verpakking of
op het materiaal zelf. Het dak of de zoldervloer moet geïsoleerd worden met een Rd-waarde van minstens 4,5 m²K/W.
```

### mvp-contractor-certificate-roof-insulation p-2b5aad74b4d1c7bb198e3617 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde van een bestaande isolatielaag of van
een afwerkingslaag telt niet mee. Bij het isoleren van een hellend dak moet een dampscherm geplaatst worden aan de
binnenkant van het gebouw.
dakdeel 1 hellend dak plat dak zoldervloer
het isolatie- merk type totaal aantal Rd-
materiaal isolatie isolatie dikte geïsoleerde waarde
bestaat uit materiaal dakoppervlakte
laag 1 , cm , m² ,
laag 2 , cm , m² ,
laag 3 , cm , m² ,
dakdeel 2 hellend dak plat dak zoldervloer
het isolatie- merk type totaal aantal Rd-
materiaal isolatie isolatie dikte geïsoleerde waarde
bestaat uit materiaal dakoppervlakte
laag 1 , cm , m² ,
laag 2 , cm , m² ,
laag 3 , cm , m² ,
dakdeel 3 hellend dak plat dak zoldervloer
het isolatie- merk type totaal aantal Rd-
materiaal isolatie isolatie dikte geïsoleerde waarde
```

### mvp-guidance-floor p-c7c5407e7a0b4f80769f3843 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Meer informatie over de aangifte
Raadpleeg voor meer informatie over het kadaster en de aangifte van wijzigingen aan de woning de webpagina ‘Een nieuwbouw of wijziging aan mijn onroerend goed aangeven’.
Komt Mijn Verbouwpremie in aanmerking voor de BENO-pass?
De premie voor het plaatsen van:
nieuwe hoogrendementsbeglazing;
dakisolatie;
buitenmuurisolatie
vloerisolatie;
warmtepomp;
zonneboiler
komt in aanmerking voor de BENO-pass als er voor de woning of het appartement reeds een BENO-pass werd geactiveerd. Indien voor de woning of het appartement voor 1 juli 2022 geen premie werd aangevraagd en goedgekeurd bij Fluvius voor een eerste investering waarvan de laatste factuur dateert van 2021, kan de BENO-pass niet meer geactiveerd worden.
Kom ik in aanmerking voor de premie als ik het materiaal zelf aankocht maar laat plaatsen door een aannemer?
Als de plaatsing van het zelf aangekochte materiaal (bv. isolatie) door een aannemer gebeurt, is dit geen doe-het-zelf. Zowel de facturen voor de plaatsing van de aannemer als de facturen van het materiaal komen dan in aanmerking voor Mijn VerbouwPremie. De facturen mogen weliswaar niet ouder zijn dan 2 jaar op de datum van de premieaanvraag.
De facturen voor de aankoop van het materiaal moeten op naam van de aanvrager en het domicilieadres van de aanvrager staan (of op naam van de inwonende partner bij aanvraag als eigenaar-bewoner). Het materiaal mag ook aangekocht zijn in het buitenland (Belgische BTW hoeft niet toegepast te zijn voor materiaalfacturen). De factuur moet wel in het Nederlands (of het Frans) zijn.
Kom ik in aanmerking voor renovatiewerken aan dak, vloer of buitenmuur als mijn woning al voldoende isolatie heeft?
Voor aanvragen van Mijn VerbouwPremie vanaf 1 juli 2025, kan een aanvrager uit categorie 3 of 4 (laagste inkomenscategorieën en verhuurders aan woonmaatschappij) enkel een premie krijgen voor renovatiewerken aan dak, buitenmuur of vloer als er ook voldoende nieuwe isolatie werd geplaatst.
Wat aanvaarden we dan als nieuwe isolatie?
U heeft voor de isolatie een geldige factuur voor het plaatsen van isolatie (geen doe-het-zelf). De eindfactuur voor het isoleren is niet ouder dan 2 jaar op de datum van de premieaanvraag. De isolatiewerken moeten dus ook in aanmerking komen voor de premie.
Het volstaat dus niet dat de woning al voldoende isolatie heeft, die bijvoorbeeld 4 jaar geleden werd geplaatst.
De isolatie wordt uiteraard geplaatst op hetzelfde dak/buitenmuur of vloer als de renovatiewerken.
```

### mvp-guidance-floor p-781e64e75e9b60e55f455f5c (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Wie vult het attest in als meerdere aannemers de werken in één categorie uitvoerden?
Het attest van de aannemer moet altijd ingevuld worden door de aannemer die de werken uitvoert. Bijvoorbeeld in de categorie dak is dit de aannemer die de dakisolatie plaatste. Als er meerdere aannemers isolatiewerken uitvoerden, dan moet elk van die aannemers een attest opmaken dat u dan toevoegt aan uw aanvraag Mijn VerbouwPremie.
Stel uw woning heeft een zadeldak en een plat dak. U laat beide daken isoleren en renoveren door een verschillende aannemer. En u vraagt voor beide daken Mijn VerbouwPremie aan. Zowel de aannemer die de isolatie van het hellend dak plaatste als de aannemer die het plat dak isoleerde vullen elk een aannemersattest in.
Waar kan ik terecht voor ondersteuning en hulp bij het indienen van een aanvraag Mijn VerbouwPremie of Mijn VerbouwLening?
Heeft u hulp of ondersteuning nodig om een aanvraag Mijn VerbouwPremie of Mijn VerbouwLening in te dienen? Dan kunt u hiervoor terecht bij uw Energiehuis of het woonloket van uw gemeente. Het adres van de te verbouwen woning is daarbij bepalend voor het energiehuis dat bevoegd is.
Het Energiehuis neemt vooral de aanvragen Mijn VerbouwLening op, maar kan u ook begeleiden bij uw aanvraag van de premie. Het woonloket van uw gemeente biedt hulp bij het aanvragen van Mijn VerbouwPremie.
U kunt via de postcodezoeker nagaan bij welk Energiehuis u voor uw woning terecht kan. Voor de contactgegevens van het gemeentelijk woonloket, neemt u best een kijkje op de website van de gemeente.
Hoe toon ik aan dat een gebouw direct/indirect verwarmd is?
Bij Mijn VerbouwPremie komen enkel ruimten die direct of indirect verwarmd worden in aanmerking voor een premie in de categorie dak, ramen en deuren, vloer en buitenmuur.
Vraagt u een premie aan voor een niet woongebouw (vb. loods, garage,...) of een vrijstaand bijgebouw van uw woning? Dan krijgt u mogelijk de vraag om een bewijs van gebouwgebonden verwarming aan te leveren.
Een gebouwgebonden verwarming is verwarming via een vast toestel dat u niet kunt verplaatsen (vb. centrale verwarming, een gas- of houtkachel,...). De regel is: als je het kan verplaatsen of wegrollen is het niet toegestaan. Het moet permanent geïnstalleerd zijn.
De aanwezigheid van dergelijke gebouwgebonden verwarming kunt u aantonen via foto’s en/of een factuur van de installatie van de verwarming.
```

### mvp-guidance-floor p-a6a9aa1e1c7f9a95ad00a089 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Ook interessant
Mijn VerbouwLening
Mijn VerbouwLening Mijn VerbouwLening
Premies voor renovatie
Premies voor renovatiePremies voor renovatie
Huis verbouwen
Huis verbouwenHuis verbouwen
Privacyverklaring Mijn VerbouwPremie
Privacyverklaring Mijn VerbouwPremiePrivacyverklaring Mijn VerbouwPremie
Attesten voor de aannemer
Attesten voor de aannemerAttesten voor de aannemer
Sluit definitie
Zoekterm
Zoeken
ZOEKEN OP DE OFFICIËLE WEBSITE VAN VLAANDEREN
Er zijn geen resultaten gevonden voor uw zoekopdracht
Controleer de schrijfwijze van uw zoekopdracht
Probeer uw zoekopdracht anders te verwoorden
Sluiten
```

### mvp-contractor-certificate-solar-water-heater p-d052d167f57f788fc0a128ed (cited by lk-8e084d3a-a58f-4474-af32-7be4e493aa65)

```text
weerstandsverwarming aanvaard.
boiler op CV-ketel gasdoorstromer of elektrische boiler boiler elektrische andere
gasgeiser doorstromer
RESCERT-certificeringsnummer
De zonneboiler moet geplaatst of gevalideerd worden door een RESCERT-installateur. Vul hieronder uw eigen RESCERT-
certificeringsnummer in of het RESCERT-certificeringsnummer en de naam van de installateur die de controle heeft
uitgevoerd.
RESCERT-certificeringsnummer 0
Attest van de aannemer over een zonneboiler - pagina 2 van 3
voor- en achternaam
aannemer validatie
(indien van toepassing)
Ondertekening door de aannemer
Ik verklaar dat ik de zonneboiler heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres.
Ik verklaar dat de geïnstalleerde boiler voldoet aan de normen en eisen die vermeld zijn op
www.vlaanderen.be/mijnverbouwpremie.
Ik verklaar dat de zonneboiler na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al dan
niet ikzelf.
Ik verklaar dat ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de
aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de regels van de kunst uitgevoerde werken.
```

### mvp-contractor-certificate-solar-water-heater p-792bb6402300f12f272a423c (context by lk-8e084d3a-a58f-4474-af32-7be4e493aa65)

```text
Ik verklaar dat de collectoren een systeemtest volgens EN 12976 of volgens EN.TS 12977 hebben ondergaan, het
fabrieksmatig geproduceerde systeem een systeemtest heeft ondergaan conform EN 12976-1, of dat het systeem een
Solar Keymark bezit.
Ik verklaar dat de apertuuroppervlakte is berekend volgens NEN-EN12975.
datum
dag maand jaar
handtekening
Attest van de aannemer over een zonneboiler - pagina 3 van 3
```

### mvp-contractor-certificate-floor-insulation p-a036445ffee946cadd2507e3 (cited by lk-acb16a1c-fda4-42a9-82a9-3c17df591dc5)

```text
Ondertekening door de aannemer
Ik verklaar dat ik isolatie heb geplaatst op het hierboven opgegeven uitvoeringsadres.
Ik verklaar dat de geplaatste isolatie voldoet aan de normen en eisen die vermeld zijn op
www.vlaanderen.be/mijnverbouwpremie.
Ik verklaar dat de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde, zijn bepaald volgens
de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de
bijbehorende DOP (Verklaring van Prestatie) van het product.
Ik verklaar dat de Rd-waarde van bestaande isolatielagen of afwerkingslagen niet mee zijn verrekend.
Ik verklaar dat de isolatiefacturen alleen betrekking hebben op isolatie van direct of indirect verwarmde ruimtes.
datum
dag maand jaar
handtekening
Attest van de aannemer over kelder- of vloerisolatie - pagina 2 van 2
```

### mvp-guidance-floor p-ea8a47e9bfa7b5c31b0f0cbc (cited by lk-acb16a1c-fda4-42a9-82a9-3c17df591dc5)

```text
Gebouwen waarvoor u een premie kunt krijgen
De woning, appartement of gebouw moet:
in het Vlaams Gewest liggen;
voor 1 januari 2006 aangesloten zijn op het elektriciteitsdistributienet
of de eerste ingebruikname volgens de meest recente gegevens van de FOD Financiën dateert van voor 1 januari 2006.
Volledige nieuwbouw, al dan niet na sloop komt niet in aanmerking.
Vanaf 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking.
```

### mvp-guidance-floor p-ee0484c0498aadce75e02a4a (cited by lk-acb16a1c-fda4-42a9-82a9-3c17df591dc5)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
Enkel werken uitgevoerd door een aannemer komen in aanmerking.
U kunt slechts om de 5 jaar (na aanvraagdatum (open definitie) van een eerdere goedgekeurde Mijn VerbouwPremie voor deze categorie) een premie krijgen voor de categorie vloer. Eerdere aanvragen bij Fluvius en de renovatiepremie bij Wonen-Vlaanderen tellen niet mee. Deze voorwaarde is woning- en persoonsgebonden (dus dezelfde eigenaar(s) en voor dezelfde woning):
Bij verandering van eigenaar kan de nieuwe eigenaar wel opnieuw een aanvraag doen, ook al zijn de 5 jaren nog niet verstreken.
U kunt wel voor een andere woning of gebouw een aanvraag doen binnen de 5 jaar.
Behoort u als eigenaar-bewoner tot de inkomenscategorie 3 of 4 of verhuurt u aan een woonmaatschappij? Dan kunt u een premie krijgen voor renovatiewerken aan de vloer, maar enkel als u ook een premie aanvraagt voor de plaatsing van nieuwe voldoende vloerisolatie (zie technische voorwaarden). De eindfactuur van geplaatste isolatie mag dus niet ouder zijn dan 2 jaar.
Alleen werken in direct (open definitie) of indirect verwarmd (open definitie) e ruimtes komen in aanmerking.
Technische voorwaarden isolatie
De vloer of het kelderplafond moeten geïsoleerd worden/zijn met een Rd-waarde (open definitie) van minstens 2 m²K/W. Als de totale vloer in verschillende delen (met verschillende materialen of verschillende diktes) werd geïsoleerd, moet de laagste Rd-waarde (open definitie) en het daarbij horende materiaal ingevuld worden met de totale vloeroppervlakte van alle geïsoleerde delen.
Voorwaarden voor facturen
U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur. De eindfactuur voegt u altijd aan uw aanvraag toe. Heeft u voorschotten betaald, dan voegt u deze tussentijdse facturen ook toe.
De facturen van isolatie en renovatie mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden). Is de eindfactuur voor isolatie ouder dan 2 jaar, dan worden ook de renovatiewerken niet aanvaard. Is enkel een tussentijdse factuur ouder dan 2 jaar, maar niet de eindfactuur, dan telt deze tussentijdse factuur niet mee voor de premieberekening.
Het totale factuurbedrag (van de uitgevoerde werken per categorie) moet minimaal 1000 euro (exclusief btw) zijn om in aanmerking te komen voor de premie.
Facturen zijn in het Nederlands, maar mogen ook in het Frans zijn.
Facturen mogen van een buitenlandse aannemer zijn als de Belgische btw op de factuur toegepast wordt.
```

### mvp-guidance-floor p-6b427b217d5c6782f3c38112 (context by lk-acb16a1c-fda4-42a9-82a9-3c17df591dc5)

```text
Premiebedrag
Benieuwd welke premies u in 2026/2027 kunt aanvragen en op welk premiebedrag u recht hebt? Raadpleeg de simulator.
De aanvraagdatum van Mijn VerbouwPremie bepaalt tot welke doelgroep (inkomenscategorie) u behoort en voor welk premiebedrag u in aanmerking komt.
Ga naar de simulator 2026 opent in nieuw venster
Ga naar de simulator 2027 opent in nieuw venster
1. Woningen en privatieve delen appartementen
Eigenaar-bewoner uit inkomenscategorie 4 of verhuurder aan een woonmaatschappij
U kunt een premie krijgen tot 50% van de investering zonder btw voor de categorie vloer. De maximale premie bedraagt 1.500 euro.
Het totale factuurbedrag van de categorie vloer dat in aanmerking komt is minimaal 1.000 en maximaal 3.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 3.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 3.000 euro.
Eigenaar-bewoner uit inkomenscategorie 3
U kunt een premie krijgen tot 35% van de investering zonder btw voor de categorie vloer. De maximale premie bedraagt 1.050 euro.
Het totale factuurbedrag van de categorie vloer dat in aanmerking komt is minimaal 1.000 en maximaal 3.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 3.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 3.000 euro.
Eigenaar-bewoner uit inkomenscategorie 2
Voor aanvragen tot en met 28 februari 2026
U kunt een premie krijgen van 9 euro per m² vloerisolatie. Het aantal m² vloerisolatie dat in aanmerking komt is begrensd op 75m². De premie bedraagt maximum 675 euro en niet meer dan 25% van het netto factuurbedrag..
Het totale factuurbedrag van de categorie vloer moet minimaal 1.000 euro (exclusief btw) zijn.
Voor aanvragen vanaf 1 maart 2026
Er is geen premie meer mogelijk voor de categorie vloer.
Totaalrenovatiebonus (BENO-pass)
Activeerde u voor 30 juni 2022 de BENO-pass bij Fluvius voor de totaalrenovatiebonus? Dan moet u wel Mijn VerbouwPremie aanvragen. Via Mijn VerbouwPremie zullen deze werken immers automatisch worden toegevoegd aan uw een bestaande BENO-pass. Op Mijn Fluvius kunt u nagaan of u een BENO-pass heeft.
```

### mvp-guidance-floor p-33e0bb33e65eb12bc75b0a95 (context by lk-acb16a1c-fda4-42a9-82a9-3c17df591dc5)

```text
Wie de premie kan krijgen
U bent eigenaar-bewoner (open definitie) uit de inkomenscategorie 3 of 4 of een verhuurder aan een woonmaatschappij? Dan kunt u een premie krijgen voor het plaatsen van vloerisolatie op volle grond en kelderplafondisolatie en voor bepaalde renovatiewerken als u ook isoleert (zie rubriek ‘Welke werken’).
U bent eigenaar-bewoner (open definitie) uit de inkomenscategorie 3 of 4 of een investeerder (open definitie) in de woning/appartement? Dan kon u tot en met 28 februari 2026 een premie aanvragen voor vloerisolatie op volle grond en kelderplafondisolatie. Na deze datum is een premie voor u niet meer mogelijk.
Bij werken aan de gemeenschappelijke delen (open definitie) van het appartementsgebouw (open definitie) is er een basispremie voor vloerisolatie voor de investeerder van het volledige appartementsgebouw. Is er een vereniging van mede-eigenaars (VME) (open definitie) opgericht? dan krijgt die de premie. Bent u Eigenaar-bewoner uit inkomenscategorie 3 of 4 of verhuurder aan een woonmaatschappij? Dan kunt u een aanvullende Mijn VerbouwPremie aanvragen de renovatiewerken aan de vloer (zie rubriek ‘Welke werken’).
Niet-commerciële instellingen (open definitie) (zoals vzw’s) en coöperatieve vennootschappen konden tot en met 28 februari 2026 een premieaanvraag indienen voor buitenmuurisolatie van niet-woongebouwen. Sinds 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking voor een premie.
```

### mvp-guidance-heat-pump-boiler p-13fc7bd05dac70c3086a316a (context by lk-bd49e6fc-5dfe-4bc5-8163-97f4ebc352bd)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw moet aan een van deze voorwaarden voldoen:
Het gebouw was vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet.
De omgevingsvergunning voor stedenbouwkundige handelingen werd meer dan 5 jaar vóór de datum van de eindfactuur verleend. Het gebouw moet ook voldoen aan de geldende EPB-eisen en de EPB-aangifte moet op tijd zijn ingediend. Is de EPB-aangifte niet tijdig ingediend, dan mag de administratieve geldboete voor het niet naleven van de EPB-eisen niet meer dan 250 euro bedragen. Daarnaast moet:
het gebouw voldoen aan de EPB-eisen die erop van toepassing zijn;
de EPB-aangifte tijdig zijn ingediend. Is dat niet gebeurd, dan moet de administratieve geldboete voor het niet naleven van de EPB-eisen minder dan 250 euro bedragen.
Niet-woongebouwen komen voor aanvragen vanaf 1 maart 2026 niet meer in aanmerking voor Mijn VerbouwPremie.
```

### mvp-guidance-heat-pump-boiler p-dab1488cfc9e37ef43e08e84 (cited by lk-bd49e6fc-5dfe-4bc5-8163-97f4ebc352bd)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
U kunt voor dezelfde woning maar één keer om de 10 jaar een premie voor een warmtepompboiler krijgen. Premies die u eerder van Fluvius kreeg, tellen ook mee.
De termijn van 10 jaar geldt voor dezelfde aanvrager en dezelfde woning. Dat betekent:
Heeft de woning een nieuwe eigenaar of investeerder? Dan kan die een premie aanvragen, ook als de termijn van 10 jaar nog niet voorbij is.
Wilt u als eigenaar of investeerder een warmtepomp plaatsen in een andere woning of een ander gebouw? Dan kunt u daarvoor ook binnen die termijn een premie aanvragen.
Ontving u de afgelopen 10 jaar al een premie voor:
een warmtepomp, met uitzondering van een lucht-luchtwarmtepomp, dan heeft u geen recht op een premie voor een warmtepompboiler.
een zonneboiler, dan heeft u geen recht op een premie voor een warmtepompboiler.
U laat de plaatsing uitvoeren door een aannemer. Eventueel kunt u bepaalde werken zelf uitvoeren onder begeleiding van een aannemer die voor de uiteindelijke plaatsing instaat.
In appartementsgebouwen (open definitie) en niet-woongebouwen (open definitie) mogen tegelijkertijd meerdere warmtepompboilers worden geplaatst.
Technische voorwaarden
De warmtepompboiler staat enkel in voor de productie van sanitair warm water.
De warmtepompboiler beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen. Een (niet-limitatieve) lijst van warmtepompboilers die de mogelijkheid hebben tot thermische opslag via een extern signaal, vindt u op de website van ODE-Vlaanderen.
De warmtepompboiler heeft een Europees productlabel (open definitie) A+ of beter.
Voorwaarden voor facturen
U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur. De eindfactuur voegt u altijd aan uw aanvraag toe. Heeft u voorschotten betaald, dan voegt u deze tussentijdse facturen ook toe.
De facturen die u bij de aanvraag moet bijvoegen mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden). Dit geldt zowel voor tussentijdse facturen als voor de eindfactuur.
Het totale factuurbedrag van de categorie warmtepompboiler moet minimaal 1.000 euro exclusief btw zijn om in aanmerking te komen voor de premie.
```

### mvp-guidance-heat-pump-boiler p-ff4fad16479b226312a92408 (context by lk-bd49e6fc-5dfe-4bc5-8163-97f4ebc352bd)

```text
Facturen zijn in het Nederlands, maar mogen ook in het Frans zijn.
Facturen mogen van een buitenlandse aannemer zijn als de Belgische btw op de factuur toegepast wordt.
Cumulverbod warmtepompboiler - zonneboiler - warmtepomp
U kunt de premie voor een warmtepompboiler niet combineren met de premie voor een zonneboiler voor hetzelfde gebouw gedurende een periode van 10 jaar. Kreeg u eerder al Mijn VerbouwPremie voor een zonneboiler, dan kunt u geen premie voor een warmtepompboiler krijgen.
Bij plaatsing van zowel een warmtepomp als een warmtepompboiler kunt u enkel Mijn VerbouwPremie voor beiden krijgen als:
de plaatsing van de warmtepompboiler voorafgaat aan de plaatsing van de warmtepomp en
de factuurdatum van de warmtepompboiler voor de factuurdatum van de warmtepomp valt.
Gebeurde de plaatsing van de warmtepomp en warmtepompboiler tegelijkertijd, dan kunt u enkel een premie voor de warmtepomp krijgen.
Een warmtepomp type lucht-lucht is hierop een uitzondering. Hier kunt u wel altijd voor zowel de lucht-luchtwarmtepomp als de warmtepompboiler een premie krijgen, ook als warmtepomp en warmtepompboiler geïntegreerd zijn in één systeem.
```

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

### flemish-housing-code-government-decree-2021 p-ea8475f82e7225f793621610 (context by lk-c8998190-acc5-4661-b8b3-2aec8c54432b)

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

### mvp-contractor-certificate-outer-wall-insulation p-263017744f54f92e05f93cdc (context by lk-cf2200f6-7d31-48af-87e6-c4712ff8743b)

```text
merk isolatie
type isolatie
Rd-waarde (m²K/W) , , , ,
aantal isolatielagen
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
Attest van de aannemer over buitenmuurisolatie - pagina 2 van 4
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de binnenkant van de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. Bij isolatie aan de binnenkant van de buitenmuur is de Rd-
waarde minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een bestaande isolatielaag of
van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
merk isolatie
type isolatie
```

### mvp-guidance-outer-wall p-0c842d6a6c51a5f0ac6a079c (context by lk-cf2200f6-7d31-48af-87e6-c4712ff8743b)

```text
Gebouwen waarvoor u een premie kunt krijgen
De woning, appartement of gebouw moet:
in het Vlaams Gewest liggen;
voor 1 januari 2006 aangesloten zijn op het elektriciteitsdistributienet
of de eerste ingebruikname volgens de meest recente gegevens van de FOD Financiën dateert van voor 1 januari 2006.
Volledige nieuwbouw, al dan niet na sloop komt niet in aanmerking.
Vanaf 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking.
```

### mvp-guidance-outer-wall p-1c2c820fd42a39a1fa200122 (cited by lk-cf2200f6-7d31-48af-87e6-c4712ff8743b)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
Enkel werken uitgevoerd door een aannemer komen in aanmerking.
U kunt slechts om de 5 jaar (na aanvraagdatum (open definitie) van een eerdere goedgekeurde Mijn VerbouwPremie voor deze categorie) een premie krijgen voor de categorie buitenmuur. Eerdere aanvragen bij Fluvius en de renovatiepremie bij Wonen-Vlaanderen tellen niet mee. Deze voorwaarde is woning- en persoonsgebonden (dus dezelfde eigenaar(s) en voor dezelfde woning):
Bij verandering van eigenaar kan de nieuwe eigenaar wel opnieuw een aanvraag doen, ook al zijn de 5 jaren nog niet verstreken.
U kunt wel voor een andere woning of gebouw een aanvraag doen binnen de 5 jaar.
U kunt een premie aanvragen voor het isoleren van een ruimte die verwarmd wordt of voor een ruimte die hieraan grenst ( beschermd volume (open definitie) ).
Behoort u als eigenaar-bewoner tot de inkomenscategorie 3 of 4 of verhuurt u aan een woonmaatschappij? Dan kunt u een premie krijgen voor renovatiewerken aan de buitenmuur, maar enkel als u ook een premie aanvraagt voor de plaatsing van nieuwe voldoende buitenmuurisolatie (zie technische voorwaarden). De eindfactuur van de geplaatste isolatie mag dus niet ouder zijn dan 2 jaar.
Voorwaarden na-isolatie van de spouwmuur
De maximale lambdawaarde van het gebruikte materiaal is 0,065W/m.K.
De lambdawaarden (open definitie) die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
De spouw is volledig opgevuld en heeft een minimale breedte van 50 mm.
De na-isolatie van spouwmuren die al gedeeltelijk voorzien zijn van spouwmuurisolatie, komt niet in aanmerking.
De afwerking van buitenmuren met gevelsteen, gevelbekleding of -bepleistering in speciaal daartoe bestemde materialen telt alleen mee in combinatie met het aanbrengen van buitenmuurisolatie langs de binnen- of buitenkant van de buitengevel.
De spouwmuurisolatie moet geplaatst worden door een STS 71-1 erkende aannemer die een Verklaring van Overeenkomstigheid met STS 71-1 toevoegt. Punt 5.5 van de STS71-1 is daarbij niet van toepassing.
Waarschuwing - Na-isolatie van spouwmuren.
Deze waarschuwing heeft betrekking op het na-isoleren van bestaande spouwmuren, ongeacht het toegepaste isolatiemateriaal. Om deze risico’s zoveel mogelijk uit te sluiten en de toepassing van correcte uitvoering te voorzien is er een technische specificatie de STS 71-1 “Na-isolatie van spouwmuren door in-situ vullen van de luchtspouw met een nominale breedte van ten minste 50 mm”
Indien er ondanks de zorgvuldige richtlijnen, omschreven in de STS 71-1, onverhoopt toch schade optreedt, kunt u hiervoor het best contact opnemen met de uitvoerende aannemer.
Wanneer de schade van een dusdanige aard is, is het vaak mogelijk om het isolatiemateriaal terug uit de gevel te laten zuigen door een gespecialiseerde firma.
```

### mvp-guidance-outer-wall p-1f320fce421604eae23ac2fc (context by lk-cf2200f6-7d31-48af-87e6-c4712ff8743b)

```text
Specifiek voor het na-isoleren van bestaande spouwmuren met minerale wol heeft het BCCA/Buildwise de afgelopen periode (2024-2025) aanvullende onderzoeken uitgevoerd. Waar nodig is de STS-71-1 aangescherpt. De herziene versie van de STS 71-1 is voorgelegd aan de FOD (publicatie oktober 2025). Voortaan zal rekening gehouden worden met de gewijzigde voorwaarden en de aangescherpte toelatingseisen waaraan het isolatieproduct moet voldoen. Dit moet ervoor zorgen dat na-isolatie van spouwmuren met minerale wol veilig en correct kan worden uitgevoerd onder de herziene STS 71-1.
Meer informatie over deze waarschuwing, vindt u terug op de website van de BCCA. U kunt er ook vochtproblemen of klachten melden.
Voorwaarden isolatie van de muur langs de buitengevel
De Rd-waarde (open definitie) bedraagt minstens 3 m² K/W. Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde (open definitie) van een bestaande isolatielaag of afwerkingslaag mag niet worden meegerekend. Indien de totale muur in verschillende delen (met verschillende materialen of verschillende diktes) werd geïsoleerd, moet de laagste Rd-waarde (open definitie) en het daarbij horende materiaal ingevuld worden met de totale muuroppervlakte van alle geïsoleerde delen.
De lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
Voorwaarden isolatie van de muur langs de binnenkant van de buitengevel
De Rd-waarde (open definitie) bedraagt minstens 2 m² K/W. Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde (open definitie) van een bestaande isolatielaag of afwerkingslaag mag niet worden meegerekend.
De lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
De isolatie moet geplaatst worden door:
een aannemer met certificaat van bekwaamheid (zie energiekaart) (of aspirant) zoals opgenomen in artikel 8.5.1, §1, 8° van het Energiebesluit van 19 november 2010
of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd.
Voorwaarden voor facturen
U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur. De eindfactuur voegt u altijd aan uw aanvraag toe. Heeft u voorschotten betaald, dan voegt u deze tussentijdse facturen ook toe.
De facturen van isolatie en renovatie mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden). Is de eindfactuur voor isolatie ouder dan 2 jaar, dan worden ook de renovatiewerken niet aanvaard. Is enkel een tussentijdse factuur ouder dan 2 jaar, maar niet de eindfactuur, dan telt deze tussentijdse factuur niet mee voor de premieberekening.
Het totale factuurbedrag moet minimaal 1.000 euro (exclusief btw) zijn om in aanmerking te komen voor de premie.
Facturen zijn in het Nederlands, maar mogen ook in het Frans zijn.
Facturen mogen van een buitenlandse aannemer zijn als de Belgische btw op de factuur toegepast wordt.
```

### flemish-housing-code-government-decree-2021 p-0f3a6052d2fa7de8b3f4ac99 (context by lk-d006e1f0-21d3-4a9e-bbf7-74e72565deb3)

```text
De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als voldaan is aan de stedenbouwkundige voorschriften en de EPB-eisen, vermeld in het Energiebesluit van 19 november 2010, en de voorwaarden, vermeld in het tweede lid, 7° tot en met 14°, als het gaat om vergunningsplichtige renovatiewerkzaamheden, ontmanteling en herbouw.
De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als, in geval van niet-vergunningsplichtige werkzaamheden, al de volgende voorwaarden vervuld zijn:
1° de nieuw toegevoegde dak- of zolderisolatie heeft een Rd-waarde van minstens 4,5 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 1°, van het ministerieel besluit van 20 mei 2022;
2° de na-isolatie van de spouw voldoet minstens aan de criteria, vermeld in artikel 2, 2°, van het ministerieel besluit van 20 mei 2022;
3° de nieuw toegevoegde gevelisolatie aan de buitenkant van de buitenmuur heeft een Rd-waarde van minstens 3 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 3°, van het ministerieel besluit van 20 mei 2022;
4° de nieuw toegevoegde isolatie aan de binnenkant van een buitenmuur heeft een warmteweerstand van minimaal 2 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 4°, van het ministerieel besluit van 20 mei 2022;
5° de nieuw toegevoegde vloerisolatie op volle grond of de nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft een Rd-waarde van minstens 2 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 5°, van het ministerieel besluit van 20 mei 2022;
6° de nieuw geplaatste raamsystemen hebben een maximale gemiddelde Uw-waarde 1,5 W/m²K, berekend als een oppervlaktegewogen gemiddelde van alle transparante scheidingsconstructies per woning, met uitzondering van deuren en poorten, lichte gevels, glasbouwstenen en andere scheidingsconstructies dan glas. Voor opake deuren bedraagt de maximale UD-waarde 2,0 W/m²K. Het glas heeft een maximale Ug-waarde van 1,0 W/m²K. De maximale Up-waarde van het ondoorschijnende vulpaneel bedraagt 1,1 W/m²K. In elk woonlokaal bevindt zich minstens één raamrooster of een gelijkwaardige ventilatievoorziening, conform de ventilatienorm NBN D50-001, tenzij in dat lokaal een andere ventilatievoorziening aanwezig is conform dezelfde norm. Na uitvoering van de werkzaamheden mag in geen van de lokalen van het beschermde volume nog enkele beglazing voorkomen. Ze voldoen minstens aan de criteria, vermeld in artikel 2, 6°, van het ministerieel besluit van 20 mei 2022;
7° de warmtepomp voldoet minstens aan de criteria, vermeld in artikel 3, 2°, van het ministerieel besluit van 20 mei 2022;
8° de warmteverdeelleidingen van het systeem, alsook kleppen, pompen, bochten en alle toebehoren worden geïsoleerd volgens de specificaties van de EPB-regelgeving, vermeld in hoofdstuk 3.3.11 van bijlage 18 bij het ministerieel besluit van 28 december 2018, en hoofdstuk 7.1.2 van bijlage XII bij het Energiebesluit van 19 november 2010;
9° de radiatoren en de vloerverwarming zijn geschikt voor gebruik bij lage temperaturen. De verwarmingsemissies van de radiator worden berekend volgens de norm EN 442, bij een temperatuur van 55°/45° C (kamertemperatuur 20°C). De radiator is voorzien van het CE-merkteken. Voor een vloerverwarming bedraagt de ontwerpvertrektemperatuur maximaal 45°C. Een dimensioneringsnota toont aan dat bij het gekozen temperatuurregime de afgifte-elementen in staat zijn om het berekende warmteverlies te compenseren;
10° de warmtepompboiler voldoet minstens aan de criteria, vermeld in artikel 3, 3°, van het ministerieel besluit van 20 mei 2022;
11° de zonneboiler voldoet minstens aan de criteria, vermeld in artikel 3, 1°, van het ministerieel besluit van 20 mei 2022;
12° het ventilatiesysteem voldoet minstens aan de criteria, vermeld in artikel 3 van het ministerieel besluit van 23 mei 2022;
13° de beoogde sturings- en meetapparatuur biedt minstens de volgende functionaliteiten: energiebesparende vermogensbegrenzing rekening houdend met het tijdstip en de nood aan warmtevraag van het toestel, de verlaging van het piekverbruik, het inspelen op variabele elektriciteitsprijzen, de verhoging van zelfconsumptie van lokale zonne-energie waar beschikbaar en een tool voor het predictieve onderhoud van de toestellen. Het systeem voldoet minstens aan de criteria, vermeld in artikel 4 van het ministerieel besluit van 23 mei 2022;
14° de werkzaamheden voor de verwijdering van asbest voldoen aan de criteria, vermeld in artikel 2, 7°, van het ministerieel besluit van 20 mei 2022.
```

### flemish-housing-code-government-decree-2021 p-50586b24aecd4a95a3122414 (cited by lk-d006e1f0-21d3-4a9e-bbf7-74e72565deb3)

```text
§1. De woonmaatschappij vraagt de premie, vermeld in artikel 5.51, aan vóór de bestelling van de werkzaamheden en na de opening van de bieding met het typeformulier dat de VMSW ter beschikking stelt.
De VMSW bezorgt een ontvangstbevestiging binnen een maand na de ontvangst van de aanvraag en controleert of de aanvraag volledig is.
De VMSW rangschikt de premieaanvragen in volgorde van indiening. Aan de eerst gerangschikte aanvragen die volledig zijn, wordt een premie verstrekt.
De VMSW betekent de goedkeuring van het aanvraagdossier aan de woonmaatschappij. Die betekening geldt als belofte voor het verstrekken van de premie. Om de premie te kunnen verkrijgen, mogen de werkzaamheden niet worden besteld vóór de betekening van de goedkeuring van het aanvraagdossier.
```

### flemish-housing-code-government-decree-2021 p-89594eb7f6b7aa1a980a9fe8 (cited by lk-d006e1f0-21d3-4a9e-bbf7-74e72565deb3)

```text
§2. De eerste schijf van 80% van het premiebedrag wordt als voorschot uitbetaald na de start van de werken, bij de ontvangst van de eerste vorderingsstaat.
Na voltooiing van de werkzaamheden waarvoor een premie aangevraagd is, controleert de VMSW of de premieaanvraag voldoet aan de bij of krachtens dit besluit gestelde voorwaarden. De VMSW kan daarvoor alle nuttig geachte documenten en bewijzen opvragen en een controle ter plaatse verrichten.
De VMSW maakt de afrekening van het premiebedrag op basis van de documenten die de woonmaatschappij heeft bezorgd, vermeld in artikel 5.54.
De VMSW betaalt het saldo van het premiebedrag uit na de eindafrekening.
```

### flemish-housing-code-government-decree-2021 p-1141bf3c0f7f27933d212429 (cited by lk-d006e1f0-21d3-4a9e-bbf7-74e72565deb3)

```text
§3. Als de documenten, vermeld in artikel 5.54, eerste lid, niet zijn ingediend uiterlijk 12 maanden na de voorlopige oplevering van de werkzaamheden, of als de werkzaamheden niet voldoen aan de bij of krachtens dit besluit gestelde voorwaarden, vervalt het recht op een premie en vordert de VMSW het voorschot terug.
```

### flemish-housing-code-government-decree-2021 p-1c8d2cb15caeacab7a30df5c (cited by lk-d006e1f0-21d3-4a9e-bbf7-74e72565deb3)

```text
§4. De woonmaatschappij kan de premie, vermeld in artikel 5.51, §1, per woning of kamer- of basiskotenwoning maar één keer aanvragen. Nadat ze de premie heeft verkregen, kan ze geen andere premies als vermeld in artikel 5.51, §2, aanvragen.
Als de VMSW een premie als vermeld in artikel 5.51, §2, eerste lid, 1° tot en met 8°, verstrekt, kan de VMSW gedurende vijf jaar vanaf de aanvraagdatum van de verstrekte premie, geen nieuwe premie voor dezelfde woning of kamer- of basiskotenwoning verstrekken.
Als de VMSW een premie als vermeld in artikel 5.51, §2, eerste lid, 9° tot en met 27° verstrekt, kan ze gedurende tien jaar vanaf de aanvraagdatum van de verstrekte premie, geen nieuwe premie verstrekken voor dezelfde woning of kamer- of basiskotenwoning.
```

### flemish-housing-code-government-decree-2021 p-9d2ae7fe732847dfac63479e (context by lk-d006e1f0-21d3-4a9e-bbf7-74e72565deb3)

```text
De woonmaatschappij voegt de volgende documenten bij de premieaanvraag:
1° het digitaal ondertekende en volledig ingevulde typeformulier dat de VMSW ter beschikking stelt;
2° het gunningsdossier;
3° in voorkomend geval een kopie van de goedgekeurde plannen en de omgevingsvergunning;
4° in voorkomend geval het EPC van de toestand vóór de aanvang van de werkzaamheden;
5° in voorkomend geval, de verklaring van de woonmaatschappij dat een sloopopvolgingsplan als vermeld in artikel 5.49, vierde lid, 1°, is opgemaakt;
6° in voorkomend geval, de verklaring van de woonmaatschappij dat het project buiten overstromingsgevoelig gebied ligt, of dat voldoende maatregelen zijn genomen om overstromingsveilig te bouwen;
7° in voorkomend geval, de verklaring van de woonmaatschappij dat de oververhittingsindicator, vermeld in artikel 9.1.12 van het Energiebesluit van 19 november 2010, de grens, vermeld in datzelfde artikel, niet wordt overschreden als de uitgevoerde werken betrekking hebben op herbouw, ontmanteling of ingrijpende energetische renovaties;
8° in voorkomend geval, de verklaring van de woonmaatschappij, volgens het sjabloon dat de VMSW ter beschikking stelt, dat er maatregelen zijn genomen zodat de oververhittingsindicator, vermeld in punt 7°, de grens, vermeld in punt 7°, niet overschrijdt, als de uitgevoerde werken betrekking hebben op renovaties en niet-vergunningsplichtige werken, andere dan de werken, vermeld in punt 7°.
Op het moment dat de woonmaatschappij de eerste vorderingsstaat ontvangt, bezorgt ze de volgende documenten aan de VMSW:
1° de bestelbrief;
2° de vorderingsstaat in kwestie;
3° een foto van het werfbord dat beantwoordt aan de communicatierichtlijnen voor steun vanuit Europese middelen.
Na de voltooiing van de werkzaamheden bezorgt de woonmaatschappij de volgende documenten aan de VMSW:
1° een kopie van de vorderingsstaten over de investeringskosten die in aanmerking worden genomen;
2° het EPC of EPC bouw na de uitvoering van de werkzaamheden;
3° de EPB-aangifte met ventilatieprestatieverslag in geval van vergunningsplichtige werkzaamheden;
4° het merk, het type en de nodige technische specificaties van de systemen die toegepast worden in geval van niet-vergunningsplichtige werkzaamheden;
5° de verklaring van de woonmaatschappij dat ze voor de subsidiabele werkzaamheden al dan niet een subsidie van een andere overheid of instantie heeft aangevraagd, heeft ontvangen of zal aanvragen met, in voorkomend geval, de vermelding van het bedrag;
6° het ingevulde sjabloon van een dimensioneringsnota, dat door de VMSW ter beschikking stelt, als de premie, vermeld in artikel 5.52, tweede lid, 9°, wordt aangevraagd.
```

### mvp-contractor-certificate-windows-doors p-866c9b1bb23f9bb972f64283 (cited by lk-e5e9f1d8-48ca-4197-8a46-9dc4526d9a77)

```text
Attest van de aannemer over ramen of deuren
MVP-03-010326
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor ramen en deuren. Dit attest geldt voor
woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. Als u
een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te
ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
```

### mvp-contractor-certificate-windows-doors p-4f456d41d76673748bd4bd5c (context by lk-e5e9f1d8-48ca-4197-8a46-9dc4526d9a77)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum dag maand jaar
datum eindfactuur dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
Ventilatievereisten
Is er een ventilatiesysteem aanwezig in de woning?
ja. Ga naar de volgende rubriek ‘beglazing’.
nee. Ga naar de volgende vraag.
Zijn er nieuwe ramen of buitendeuren geplaatst in droge ruimtes* in de woning?
ja. Ga naar de volgende vraag.
nee. Ga naar de volgende rubriek ‘beglazing’.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-2e21a7090a65871754578c71 (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
Art. 5/1. [1 § 1. Aan de werkmaatschappij, vermeld in artikel 2, kan een vergoeding worden gegeven voor de kost van de personeelsinzet bij de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket. De in aanmerking komende kost is beperkt tot het brutoloon van de personeelsleden, vermeld in het tweede lid, in fine, en de bijhorende werkgeversbijdrage.
De vergoeding wordt verstrekt binnen de perken van de daarvoor op de algemene uitgavenbegroting en het Energiefonds beschikbare middelen. De Vlaamse minister, bevoegd voor de energie, bepaalt jaarlijks het bedrag van de maximale vergoeding voor de werkmaatschappij op basis van de middelen die daarvoor beschikbaar gesteld zijn, alsook respectievelijk het aantal personeelsleden en hun niveau die worden vergoed.
De vergoedingen, vermeld in het eerste lid, worden vanaf kalenderjaar 2024 en maximaal tot in het kalenderjaar 2034 toegekend. De totaliteit van de gecumuleerde vergoedingen kunnen voor de werkmaatschappij met toepassing van besluit 2012/21/EU echter nooit meer bedragen dan 15 miljoen euro per jaar.
§ 2. Het VEKA is belast met de uitbetaling van de vergoedingen, vermeld in paragraaf 1. De minister kan nadere regels vastleggen voor de uitbetalingsprocedure.
Het VEKA houdt tot tien jaar na afloop van de verplichting, vermeld in dit besluit, alle gegevens bij die noodzakelijk zijn om vast te stellen of de verleende vergoeding verenigbaar is met het besluit 2012/21/EU en houdt die gegevens ter beschikking van de Europese Commissie.]1
----------
(1)<Ingevoegd bij BVR 2024-05-03/42, art. 105, 008; Inwerkingtreding : 05-07-2024>
Hoofdstuk 2. - Wijzigingen van het Energiebesluit van 19 november 2010
```

### flemish-single-desk-premiums-decree-2022-02-04 p-888bab9fd733ad4cd2047e3a (cited by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
Art. 6. In artikel 1.1.1, § 2, van het Energiebesluit van 19 november 2010, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, worden de volgende wijzigingen aangebracht:
1° er wordt een punt 23° /1 ingevoegd, dat luidt als volgt:
"23° /1 eindfactuur: de definitieve en laatste factuur, die is opgemaakt na de levering en plaatsing van materiaal of installaties;";
2° punt 44° wordt vervangen door wat volgt:
"44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;";
3° er wordt een punt 55° /1 ingevoegd, dat luidt als volgt:
"55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn;";
4° er wordt een punt 101° /1 ingevoegd, dat luidt als volgt:
"101° /1 uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;";
5° punt 108° /2° wordt vervangen door wat volgt:
"108° /2° woongebouw: wat afdeling I, hoofdstuk IV van titel VI betreft: een gebouw met minstens twee wooneenheden of een wooneenheid en minstens een niet-residentiële eenheid;".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4b34a0ed3698534a585b1cfa (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
Art. 7. In artikel 4.1.2, § 5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 januari 2018, wordt de zinsnede "artikel 6.4.1/1 tot en met 6.4.1/5" vervangen door de zinsnede "artikel 6.4.1/1 tot en met 6.4.1/5/2 van dit besluit, en de tegemoetkomingen die worden berekend volgens artikel 5.191 voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7° van het Besluit Vlaamse Codex Wonen van 2021".
```


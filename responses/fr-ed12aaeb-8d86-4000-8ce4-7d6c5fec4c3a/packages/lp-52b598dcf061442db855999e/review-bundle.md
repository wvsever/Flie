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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 3e1cdcc14b2ea566a6dc81f6a6a054b3481ae2dd"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 3e1cdcc14b2ea566a6dc81f6a6a054b3481ae2dd"
 }
]
```

## lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08

- inputSha256: `88673cf8e649a3dceea7eb265ed8bcd8821be3188fb7bafdff5178b65a68a601`
- dependencyDigests: `{"lk-773117be-ca88-4b57-ad4a-62d99e3176d3": "5d0c6b64425d6edb83851b9b5cc06852e5c1a9574a72bcc059fa830ef5ca8e72"}`
- passages: flemish-energy-decree-2010/p-2ddadf108deda7b2858a53bc (context), flemish-energy-decree-2010/p-8b53d2f7144bbcfe25bae337 (cited), flemish-energy-decree-2010/p-06bea0a8f66a814a1746ab89 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (context), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (cited), flemish-energy-decree-2010/p-2ef28a7bf54b006eec38006f (context), flemish-energy-decree-2010/p-9fad2bcd2557c23363bdab83 (context), flemish-energy-decree-2010/p-78f15f2546ac59df51dfad05 (cited), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (context), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (cited), flemish-energy-decree-2010/p-044a547907683760a9018bb8 (context), flemish-energy-decree-2010/p-a78b5c92fc2a8af3d3a43746 (context), flemish-energy-decree-2010/p-7b3b07ee10fd47e0df4cb899 (cited), flemish-energy-decree-2010/p-c62e28dd6bb17c1b256a90fc (cited), flemish-energy-decree-2010/p-9b1fc6fddc2aa0530e597afb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.3, § 1, third paragraph (version from 8 January 2026): the transferor of a residential building shows a valid EPC to a candidate buyer on simple request and hands it over at the transfer","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-8b53d2f7144bbcfe25bae337","versionId":"1536411","versionStart":"2026-01-08","quote":"§ 1. Een natuurlijke persoon of rechtspersoon die een residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-8b53d2f7144bbcfe25bae337","versionId":"1536411","versionStart":"2026-01-08","quote":"De overdrager legt op eenvoudig verzoek van een kandidaat-tegenpartij bij de overdracht in volle eigendom aan de kandidaat-tegenpartij een geldig energieprestatiecertificaat residentiële gebouwen voor. Bij de notariële overdracht in volle eigendom van een residentieel gebouw draagt de eigenaar of de houder van een zakelijk recht een geldig energieprestatiecertificaat residentiële gebouwen over aan diegene aan wie het residentiële gebouw wordt overgedragen."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-f50004e7d9f57bc9a33c9785","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-78f15f2546ac59df51dfad05","versionId":"1536410","versionStart":"2026-01-08","quote":"§ 5. Het energieprestatiecertificaat residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat residentiële gebouwen komt te vervallen."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-fa106950edd35e135b228501","versionId":"1483149","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-7b3b07ee10fd47e0df4cb899","versionId":"1536411","versionStart":"2026-01-08","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3 hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat residentiële gebouwen beschikbaar te zijn."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-c62e28dd6bb17c1b256a90fc","versionId":"1536412","versionStart":"2026-01-08","quote":"In afwijking van artikel 9.2.3, § 1, eerste lid, artikel 9.2.3/1, §1, eerste lid, en artikel 9.2.4, eerste lid, kan de eigenaar van een residentieel gebouw of residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.3, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.3/1, §1, tweede en derde lid, §2 en §3, en artikel 9.2.4, tweede en derde lid. De minister bepaalt welke delen van het energieprestatiecertificaat bij de bouw minstens gebruikt moeten worden om te voldoen aan deze verplichtingen."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-c62e28dd6bb17c1b256a90fc","versionId":"1536412","versionStart":"2026-01-08","quote":"In afwijking van artikel 9.2.3, §1, eerste lid, artikel 9.2.3/1, §1, eerste lid, en artikel 9.2.4, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een residentiële gebouweenheid die al over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat niet-residentiële gebouwen beschikt, dat slaat op de hele residentiële gebouweenheid, het energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.3, §1, tweede en derde lid, §2 en §3, artikel 9.2.3/1, §1, tweede en derde lid, §2 en §3, en artikel 9.2.4, tweede en derde lid, op voorwaarde dat er zich op de eigen site minstens een eenheid met niet-residentiële bestemming bevindt. De minister bepaalt welke delen van het energieprestatiecertificaat kleine niet-residentiële gebouwen of niet-residentiële gebouwen minstens gebruikt moeten worden om te voldoen aan die verplichtingen."}],"actor":{"text":"The transferor of a residential building in full ownership; for the handover at the notarial transfer, the owner or the holder of a real right.","evidenceIds":["e1","e2"]},"action":{"text":"Shows a valid EPC for residential buildings to a candidate buyer who simply asks for it, and hands a valid EPC over to the person to whom the building is transferred.","evidenceIds":["e2"]},"conditions":[{"text":"The object is a residential building within the meaning of the order.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Expropriation handled by the federal acquisition committee and the competent service of the Flemish Tax Administration: no certificate needs to be available.","evidenceIds":["e7"]},{"text":"An owner with a valid certificate at construction (EPC bij de bouw) for the whole building may use it instead. Under a condition on the site, a valid EPC for (small) non-residential buildings may be used for a residential unit.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Showing: on simple request of a candidate counterparty. Handover: at the notarial transfer in full ownership.","evidenceIds":["e2"]},{"text":"The certificate is valid for ten years from the date it was drawn up. The remaining validity lapses when a new certificate is drawn up for the same building or unit or when its function changes. From 1 January 2022 only certificates drawn up from 1 January 2019 count for this obligation.","evidenceIds":["e5","e6"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","The transfer of real rights other than full ownership (art. 9.2.3/1) and letting (art. 9.2.4) are not covered. The statement in a private or authentic deed (§§ 2 and 3) is not in this record.","The definitions are cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text for these definitions.","Art. 9.2.5/0 lifts the obligation of the first paragraph of § 1 for certain family, declaratory and company transfers. It does not name the third paragraph, so its effect on showing and handing over is not settled here."],"relationships":[{"type":"DEPENDS_ON","target":"lk-773117be-ca88-4b57-ad4a-62d99e3176d3","evidenceIds":["e1"],"note":"The certificate shown and handed over is the one the transferor must have under the first paragraph."}]}
```

## lk-0c20e0ad-679e-442b-87b7-92691ccc6686

- inputSha256: `ae6e7f1c11a61c408a924c6fd530a145d75e4041d5e1150b8249222cb0885c6b`
- dependencyDigests: `{"lk-637f6531-3db2-4662-a090-058cef92fee8": "5bf28477219081edfcec39620fbc038001755e2d6748ae56c39c99c637a7a1dd"}`
- passages: flemish-energy-decree-2010/p-c62e28dd6bb17c1b256a90fc (context), flemish-energy-decree-2010/p-9b1fc6fddc2aa0530e597afb (cited), flemish-energy-decree-2010/p-2461dca1437a821735bc9bd8 (context), flemish-energy-decree-2010/p-b4bf76a57e81b9c240a924a7 (context), flemish-energy-decree-2010/p-35f9ecbc0403e1a34e309b8e (cited), flemish-energy-decree-2010/p-cc93016c9753ef9f645d5b30 (context), flemish-energy-decree-2010/p-ab2b0e34da3ebb44e6484acf (context), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (cited), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c20e0ad-679e-442b-87b7-92691ccc6686","kind":"deadline","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.5/1, § 5 (version from 8 January 2026): new EPC for the common parts within six months after major works or within one month after ordinary expiry","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-9b1fc6fddc2aa0530e597afb","versionId":"1536413","versionStart":"2026-01-08","quote":"§ 1. Een eigenaar van een appartementsgebouw dat bestaat uit minstens twee residentiële gebouweenheden die zelf geen gemeenschappelijke delen zijn, beschikt vanaf 1 januari 2024 voor de gemeenschappelijke delen over een energieprestatiecertificaat gemeenschappelijke delen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-9b1fc6fddc2aa0530e597afb","versionId":"1536413","versionStart":"2026-01-08","quote":"Als het gebouw onder het toepassingsgebied van artikel 577-3 van het Burgerlijk Wetboek valt, is de vereniging van mede-eigenaars verplicht om over het energieprestatiecertificaat gemeenschappelijke delen te beschikken."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-9b1fc6fddc2aa0530e597afb","versionId":"1536413","versionStart":"2026-01-08","quote":"In afwijking van het eerste lid is de verplichting voor een nieuwbouwappartementsgebouw pas van toepassing tien jaar nadat de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen verkregen is."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"§ 5. Het energieprestatiecertificaat gemeenschappelijke delen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat gemeenschappelijke delen."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"In afwijking van het eerste lid vervalt het energieprestatiecertificaat gemeenschappelijke delen als een appartementsgebouw waarvoor een nog geldig energieprestatiecertificaat gemeenschappelijke delen bestaat een van de hierna volgende ingrepen ondergaat:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"1° minstens 15 procent van de schildelen van het gebouw worden vervangen, bij- of nageïsoleerd;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"2° de technische installaties van het gebouw worden vervangen."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"Als de geldigheidsduur van het energieprestatiecertificaat gemeenschappelijke delen vervalt, zorgt de eigenaar of de vereniging van mede-eigenaars van het appartementsgebouw ervoor dat een nieuw energieprestatiecertificaat gemeenschappelijke delen door een energiedeskundige type A is opgemaakt:"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"1° binnen zes maanden na het einde van de werken of de ingebruikname van een installatie, als vermeld in het tweede lid;"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"2° binnen één maand na het verstrijken van de geldigheidsduur, vermeld in het eerste lid;"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"3° bij nieuwbouw binnen één maand na het verstrijken van een periode tien jaar die volgt op het verkrijgen van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-44bdbc86c199ac6dd5693ae1","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;"}],"actor":{"text":"The owner or the association of co-owners of the apartment building.","evidenceIds":["e8","e2"]},"action":{"text":"Makes sure that an energy expert of type A has drawn up a new EPC for the common parts when the validity of the previous one ends.","evidenceIds":["e8","e12"]},"conditions":[{"text":"The apartment building has at least two residential units that are not common parts themselves and falls under the obligation to have a certificate for the common parts.","evidenceIds":["e1"]},{"text":"Six-month period: the certificate lapsed because at least 15% of the envelope parts were replaced or insulated or the technical installations were replaced.","evidenceIds":["e5","e6","e7","e9"]}],"timing":[{"text":"After such works: within six months after the end of the works or the putting into service of an installation.","evidenceIds":["e9"]},{"text":"After ordinary expiry of the ten years: within one month after expiry.","evidenceIds":["e10","e4"]},{"text":"New build: within one month after ten years have passed since the planning permit or environmental permit was obtained.","evidenceIds":["e11","e3"]}],"quantities":[{"text":"Six months; one month; ten years.","evidenceIds":["e9","e10","e11"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","The text does not define the end of the works, nor which event counts when works and installation finish on different dates.","The start dates of the basic obligation by building size are in § 1 and are not repeated here. Penalties are outside this record."],"relationships":[{"type":"DEPENDS_ON","target":"lk-637f6531-3db2-4662-a090-058cef92fee8","evidenceIds":["e5"],"note":"The six-month period follows the early lapse described in the related record."}]}
```

## lk-2575867d-1a19-478e-a4af-c872752342d7

- inputSha256: `a25fef4fcb1167313f2e41525e5677552e55d966b7b113bf9dabe5960866d045`
- dependencyDigests: `{"lk-3ed6e565-9afb-42a1-b521-72f1701a990e": "8293ecb58a2d856783e535a16fd5fd66d382dd2d258a59b68bb1515a29c63c32"}`
- passages: flemish-energy-decree-2010/p-2d066eba178678d86229a934 (context), flemish-energy-decree-2010/p-9029adc7906211d792be0e1e (cited), flemish-energy-decree-2010/p-94d196b9d5115e006507d200 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-3c636bd69313a48fb0b287d8 (context), flemish-energy-decree-2010/p-974cd1eed331f1ce55f05175 (cited), flemish-energy-decree-2010/p-efafa341c8d85e5db9aa8242 (context), flemish-energy-decree-2010/p-3b89e931db7eb76daf2c2318 (context), flemish-energy-decree-2010/p-dcd8987b16a1590b828e8b33 (cited), flemish-energy-decree-2010/p-59037c7db77b41b2e0fd59ba (context), flemish-energy-decree-2010/p-e487a1c26dd98bcd437093f4 (context), flemish-energy-decree-2010/p-8cff50bdb412c4ab927f21eb (cited), flemish-energy-decree-2010/p-d5bc6ad3123fe3a756ad22d2 (context), flemish-energy-decree-2010/p-8912245f8ce6335fba4996ca (context), flemish-energy-decree-2010/p-3c52a5fee879fb6b434a3fe6 (cited), flemish-energy-decree-2010/p-4c757b3f86943f6a9ba04474 (context), flemish-energy-decree-2010/p-89b731b7f5ceb674cb2e6088 (context), flemish-energy-decree-2010/p-e172165596d972044ecf078b (cited), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2575867d-1a19-478e-a4af-c872752342d7","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.8, § 1, third paragraph (version from 8 January 2026): the transferor of a non-residential building shows a valid EPC to a candidate buyer on simple request and hands it over at the transfer","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 1. Een natuurlijke persoon of rechtspersoon die een niet-residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, moet over een energieprestatiecertificaat niet-residentiële gebouwen beschikken."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"De overdrager legt op eenvoudig verzoek van een kandidaat-tegenpartij bij de overdracht in volle eigendom aan de kandidaat-tegenpartij een geldig energieprestatiecertificaat niet- residentiële gebouwen voor. Bij de notariële overdracht in volle eigendom van een niet-residentieel gebouw draagt de eigenaar of de houder van een zakelijk recht een geldig energieprestatiecertificaat niet-residentiële gebouwen over aan de partij aan wie het niet-residentiële gebouw wordt overgedragen."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-974cd1eed331f1ce55f05175","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-dcd8987b16a1590b828e8b33","versionId":"1454294","versionStart":"2022-09-10","quote":"De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-8cff50bdb412c4ab927f21eb","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-3c52a5fee879fb6b434a3fe6","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3, hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-e172165596d972044ecf078b","versionId":"1483087","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid."}],"actor":{"text":"The transferor of a non-residential building in full ownership; for the handover at the notarial transfer, the owner or the holder of a real right.","evidenceIds":["e1","e2"]},"action":{"text":"Shows a valid EPC for non-residential buildings to a candidate buyer who simply asks for it, and hands a valid EPC over to the party to whom the building is transferred.","evidenceIds":["e2"]},"conditions":[{"text":"The object is a non-residential building within the meaning of the order.","evidenceIds":["e1","e3"]},{"text":"The minister sets, per type of non-residential building and unit, the date from which a certificate must be available for arts. 9.2.8 and 9.2.9.","evidenceIds":["e5"]},{"text":"For a small non-residential unit, an EPC for small non-residential buildings can be drawn up instead of the ordinary one.","evidenceIds":["e6"]}],"exceptions":[{"text":"Expropriation handled by the federal acquisition committee and the competent service of the Flemish Tax Administration: no certificate needs to be available.","evidenceIds":["e7"]},{"text":"An owner or holder of a real right with a valid certificate at construction (EPC bij de bouw) for the whole building or unit may use it instead.","evidenceIds":["e8"]}],"timing":[{"text":"Showing: on simple request of a candidate counterparty. Handover: at the notarial transfer in full ownership.","evidenceIds":["e2"]},{"text":"The certificate is valid for five years from the date it was drawn up. The remaining validity lapses when a new certificate is drawn up for the same building or unit or when its function changes.","evidenceIds":["e4"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","UNKNOWN: the ministerial decision that sets the start date per building type (art. 9.2.10/1) was not found in the archived ministerial decision on the EPC. Do not treat the obligation as in force for every building type without that date.","Flemish guidance names a date for letting and notarial transfers (lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32); guidance does not replace the ministerial date.","The creation or transfer of a building right or long lease (art. 9.2.8/1) and letting (art. 9.2.9) are not covered.","The definition of a building is cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text.","Art. 9.2.10/0 lifts the obligation of the first paragraph of § 1 for declaratory deeds and company restructurings. It does not name the third paragraph, so its effect on showing and handing over is not settled here."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3ed6e565-9afb-42a1-b521-72f1701a990e","evidenceIds":["e1"],"note":"The certificate shown and handed over is the one the transferor must have under the first paragraph."}]}
```

## lk-3ed6e565-9afb-42a1-b521-72f1701a990e

- inputSha256: `8293ecb58a2d856783e535a16fd5fd66d382dd2d258a59b68bb1515a29c63c32`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-2d066eba178678d86229a934 (context), flemish-energy-decree-2010/p-9029adc7906211d792be0e1e (cited), flemish-energy-decree-2010/p-94d196b9d5115e006507d200 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-3c636bd69313a48fb0b287d8 (context), flemish-energy-decree-2010/p-974cd1eed331f1ce55f05175 (cited), flemish-energy-decree-2010/p-efafa341c8d85e5db9aa8242 (context), flemish-energy-decree-2010/p-3b89e931db7eb76daf2c2318 (context), flemish-energy-decree-2010/p-dcd8987b16a1590b828e8b33 (cited), flemish-energy-decree-2010/p-59037c7db77b41b2e0fd59ba (context), flemish-energy-decree-2010/p-e487a1c26dd98bcd437093f4 (context), flemish-energy-decree-2010/p-8cff50bdb412c4ab927f21eb (cited), flemish-energy-decree-2010/p-d5bc6ad3123fe3a756ad22d2 (context), flemish-energy-decree-2010/p-8912245f8ce6335fba4996ca (context), flemish-energy-decree-2010/p-3c52a5fee879fb6b434a3fe6 (cited), flemish-energy-decree-2010/p-4c757b3f86943f6a9ba04474 (context), flemish-energy-decree-2010/p-89b731b7f5ceb674cb2e6088 (context), flemish-energy-decree-2010/p-e172165596d972044ecf078b (cited), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (cited), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ed6e565-9afb-42a1-b521-72f1701a990e","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.8, § 1 (version from 8 January 2026): whoever sells or otherwise transfers a non-residential building in full ownership by notarial transfer must have an EPC, at the latest at the first advertising","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 1. Een natuurlijke persoon of rechtspersoon die een niet-residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, moet over een energieprestatiecertificaat niet-residentiële gebouwen beschikken."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-974cd1eed331f1ce55f05175","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-dcd8987b16a1590b828e8b33","versionId":"1454294","versionStart":"2022-09-10","quote":"De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-8cff50bdb412c4ab927f21eb","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-3c52a5fee879fb6b434a3fe6","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3, hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-e172165596d972044ecf078b","versionId":"1483087","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid."}],"actor":{"text":"A natural or legal person who transfers a non-residential building in full ownership by a notarial transfer. A contractor or developer is bound only when it is itself the transferor.","evidenceIds":["e1"]},"action":{"text":"Has an energy performance certificate for non-residential buildings (EPC NR) and makes sure it is available in time.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The object is a non-residential building: a building, or a part designed or adapted for separate use, that uses energy to reach a specific indoor temperature.","evidenceIds":["e1","e5"]},{"text":"The minister sets, per type of non-residential building and unit, the date from which a certificate must be available for arts. 9.2.8 and 9.2.9.","evidenceIds":["e7"]},{"text":"For a small non-residential unit, an EPC for small non-residential buildings can be drawn up instead of the ordinary one.","evidenceIds":["e8"]}],"exceptions":[{"text":"Expropriation handled by the federal acquisition committee and the competent service of the Flemish Tax Administration: no certificate needs to be available.","evidenceIds":["e9"]},{"text":"An owner or holder of a real right with a valid certificate at construction (EPC bij de bouw) for the whole building or unit may use it instead.","evidenceIds":["e10"]},{"text":"No obligation for authentic deeds with a declaratory effect, nor because a legal person is split, merged or taken over.","evidenceIds":["e11","e12"]}],"timing":[{"text":"If the transfer is advertised: at the latest at the first publication of the advertising.","evidenceIds":["e3"]},{"text":"If it is not advertised: at the latest before the private deed is concluded or, if there is none, before the authentic deed is executed.","evidenceIds":["e4"]},{"text":"The certificate is valid for five years from the date it was drawn up. The remaining validity lapses when a new certificate is drawn up for the same building or unit or when its function changes.","evidenceIds":["e6"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","UNKNOWN: the ministerial decision that sets the start date per building type (art. 9.2.10/1) was not found in the archived ministerial decision on the EPC. Do not treat the obligation as in force for every building type without that date.","Flemish guidance names a date for letting and notarial transfers (lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32); guidance does not replace the ministerial date.","The creation or transfer of a building right or long lease (art. 9.2.8/1) and letting (art. 9.2.9) are not covered.","The definition of a building is cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text.","Showing and handing over the certificate, and the statement in a private deed, are separate records."]}
```

## lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a

- inputSha256: `2950535eefa6afd48e8e629dd0d4a5959ec521fc1541467e3bde40c4b867b606`
- dependencyDigests: `{"lk-706711d3-e828-4e53-9730-a88642876483": "d5cb6285cc0717fbcad35f6cebfdbcba8ce14ac004e5164fea1cf093f4c22c70", "lk-8a600daa-36c3-4f97-9be4-e180f6b4565d": "acc397d6a34efe554d88eda84192c27c4c8632ee3c8189b1dd88c46254080073"}`
- passages: flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (context), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (cited), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (context), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-b8f6596f4517a004d3865321 (cited), flemish-vlarebo-2007/p-bf45410f94ed1d44358ad3be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a","kind":"exception","title":"VLAREBO art. 173/1, § 2: no transport notification under § 1 for vehicles below 3.5 tonnes maximum authorised mass","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b8f6596f4517a004d3865321","versionId":"1356547","versionStart":"2019-04-01","quote":"Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden."}],"actor":{"text":"Works contractor (uitvoerder van de werken) whose soil-material transport would otherwise have to be notified under art. 173/1, § 1 (art. 173/1 is impersonal; art. 200 names the works contractor as the notifier for the § 1, second paragraph route).","evidenceIds":["e1","e4"]},"action":{"text":"By derogation from art. 173/1, § 1, transport with vehicles or vehicle combinations with a maximum authorised mass of less than 3.5 tonnes need not be notified to the recognised soil management organisation.","evidenceIds":["e1"]},"conditions":[{"text":"The derogated duty is the § 1 transport notification in its two situations: works for which a technical report is required but drawn up only after the works at an intermediate storage site, soil-cleaning centre or installation for dredged and cleared material (procedure of art. 190, § 2, first paragraph), and works for which no technical report is required (procedure of art. 200).","evidenceIds":["e1","e2","e3"]},{"text":"The threshold is the maximum authorised mass of the vehicle or vehicle combination (strictly less than 3.5 tonnes), not the actual load.","evidenceIds":["e1"]},{"text":"Scope of the derogation: Section 2 lifts only the § 1 transport notification. It does not lift the registration of the works contractor and the carrier with a recognised soil management organisation (art. 174/1), the technical-report regime or the building owner's declaration that no technical report is needed (art. 173/1, § 1, second paragraph). Whether it also covers the report of the quantity of soil materials delivered after the works (art. 200, second paragraph, version from 23 January 2025) is not settled by the archived text and stays unknown.","evidenceIds":["e1","e6","e7","e5"]}],"quantities":[{"text":"Maximum authorised mass less than 3.5 tonnes.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidated text (open data, not the authentic Belgian Official Gazette publication); art. 173/1 is archived only in version 1356545 from 1 April 2019 with no end date, art. 200 in version 1520657 from 23 January 2025. Later amendments not in the archive stay unknown. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-23: named the works contractor as actor, stated the two § 1 situations and the maximum-authorised-mass test, delimited the derogation against art. 174/1 registration, the building owner's declaration and the open art. 200 quantity report, and added EXCEPTION_TO links to the two § 1 records."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-8a600daa-36c3-4f97-9be4-e180f6b4565d","evidenceIds":["e1","e2"],"note":"§ 2 ('In afwijking van paragraaf 1') lifts the § 1, first paragraph transport notification under art. 190, § 2 for vehicles below 3.5 tonnes."},{"type":"EXCEPTION_TO","target":"lk-706711d3-e828-4e53-9730-a88642876483","evidenceIds":["e1","e3","e4"],"note":"§ 2 ('In afwijking van paragraaf 1') lifts the § 1, second paragraph transport notification under art. 200 for vehicles below 3.5 tonnes."}]}
```

## lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6

- inputSha256: `8c1aed5d5945e26fb070feb71661beb20f6664df736c711cc19ac8316424685a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-529d425bbe28251596643a74 (context), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (cited), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (context), flemish-energy-decree-2010/p-1a8b2c57a3c1e353525051f7 (context), flemish-energy-decree-2010/p-4e7f5b10ad282798cba2110a (cited), flemish-energy-decree-2010/p-073daf7decccfdac2a851688 (context), flemish-energy-decree-2010/p-9a6a65494f40c0537e8cfd34 (context), flemish-energy-decree-2010/p-75ce0cfb6ec839f869712e6f (cited), flemish-energy-decree-2010/p-844cba53dbdea133390f02c0 (cited), flemish-energy-decree-2010/p-03f4a9f8c00bf95de2f8629b (cited), flemish-energy-decree-2010/p-e1ad48bc3d9da1195f452151 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6","kind":"definition","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 1.1.1, § 2, 77/1° and 77/2° (version 20 July to 31 December 2026): high-power and normal-power charging points for electric vehicles and their type 2 and Combo 2 connectors","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-0b569ef6c80341f0b276a9de","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"77/1° Oplaadpunt voor hoog vermogen: een oplaadpunt met een vermogen boven 22 kW waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig; oplaadpunten voor hoog vermogen met wisselstroom (AC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het type 2, zoals nader omschreven in norm EN62196-2; oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het gecombineerde AC/DC laadsysteem van het type \"Combo 2\", zoals nader omschreven in norm EN62196-3;"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-0b569ef6c80341f0b276a9de","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"77/2° oplaadpunt voor normaal vermogen: een oplaadpunt met een vermogen van hoogstens 22 kW, waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig, met uitzondering van voorzieningen met een vermogen van hoogstens 3,7 kW, die in particuliere huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling er niet in bestaat elektrische voertuigen op te laden, die niet publiek toegankelijk zijn en die uitgerust zijn met contactdozen of voertuigconnectoren van het type 2, zoals nader omschreven in norm EN62196-2;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-4e7f5b10ad282798cba2110a","versionId":"1552302","versionStart":"2027-01-01","quote":"77/1° Oplaadpunt voor hoog vermogen: een oplaadpunt met een vermogen boven 22 kW waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig; oplaadpunten voor hoog vermogen met wisselstroom (AC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het type 2, zoals nader omschreven in norm EN62196-2; oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het gecombineerde AC/DC laadsysteem van het type \"Combo 2\", zoals nader omschreven in norm EN62196-3;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-4e7f5b10ad282798cba2110a","versionId":"1552302","versionStart":"2027-01-01","quote":"77/2° oplaadpunt voor normaal vermogen: een oplaadpunt met een vermogen van hoogstens 22 kW, waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig, met uitzondering van voorzieningen met een vermogen van hoogstens 3,7 kW, die in particuliere huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling er niet in bestaat elektrische voertuigen op te laden, die niet publiek toegankelijk zijn en die uitgerust zijn met contactdozen of voertuigconnectoren van het type 2, zoals nader omschreven in norm EN62196-2;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-75ce0cfb6ec839f869712e6f","versionId":"1417387","versionStart":"2021-01-09","quote":"Nieuwe, niet voor bewoning bestemde gebouwen of parkeergebouwen en bestaande, niet voor bewoning bestemde gebouwen of parkeergebouwen die een ingrijpende renovatie ondergaan, met een parkeerterrein met meer dan tien parkeerplaatsen worden cumulatief voorzien van:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-75ce0cfb6ec839f869712e6f","versionId":"1417387","versionStart":"2021-01-09","quote":"1° minstens twee oplaadpunten voor normaal of hoog vermogen voor een elektrisch voertuig;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-844cba53dbdea133390f02c0","versionId":"1417388","versionStart":"2021-01-09","quote":"Alle niet voor bewoning bestemde gebouwen met meer dan twintig parkeerplaatsen worden uiterlijk op 1 januari 2025 uitgerust met minstens twee oplaadpunten voor normaal of hoog vermogen voor een elektrisch voertuig."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-03f4a9f8c00bf95de2f8629b","versionId":"1417389","versionStart":"2021-01-09","quote":"Nieuwe voor bewoning bestemde gebouwen met een parkeerterrein met twee of meer parkeerplaatsen worden voorzien van infrastructuur voor leidingen, of minstens goten voor elektrische kabels, om de installatie van oplaadpunten voor normaal of hoog vermogen voor elektrische voertuigen op elke parkeerplaats in een later stadium mogelijk te maken."}],"actor":{"text":"No person is named. The definitions describe charging points and are used by arts. 9/1.1.1 to 9/1.1.3 on charging points and cable infrastructure at buildings with car parks.","evidenceIds":["e1","e2","e5","e6","e7","e8"]},"action":{"text":"Defines a high-power charging point as one above 22 kW and a normal-power charging point as one of at most 22 kW, with which electricity can be transferred to an electric vehicle.","evidenceIds":["e1","e2"]},"conditions":[{"text":"High power with alternating current (AC): for interoperability equipped with at least type 2 connectors as described in standard EN62196-2.","evidenceIds":["e1"]},{"text":"High power with direct current (DC): for interoperability equipped with at least connectors of the combined charging system Combo 2 as described in standard EN62196-3.","evidenceIds":["e1"]},{"text":"Normal power: the definition mentions socket outlets or vehicle connectors of type 2 as described in standard EN62196-2.","evidenceIds":["e2"]}],"exceptions":[{"text":"Devices of at most 3.7 kW that are installed in private households, or whose main purpose is not to charge electric vehicles, and that are not publicly accessible, are outside the definition of a normal-power charging point.","evidenceIds":["e2"]}],"timing":[{"text":"The cited version ends on 31 December 2026. The archived version from 1 January 2027 contains the same two definitions.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Limit between normal and high power: 22 kW; excluded small devices: at most 3.7 kW.","evidenceIds":["e1","e2"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","The definition alone does not oblige anyone to install a charging point. Numbers and dates are in arts. 9/1.1.1 to 9/1.1.3.","In 77/2° it is unclear from the sentence whether the type 2 words describe the charging point or the excluded devices. For high power, 77/1° uses the word \"dienen\" (must).","UNKNOWN: whether a directly applicable EU regulation on alternative fuels infrastructure, with its delegated acts, prevails over or replaces these connector requirements. Its text is not in the archive; only a reference to it in Directive (EU) 2024/1275 was seen.","The EN standards were not read, and a later edition is not mentioned in the definition."]}
```

## lk-637f6531-3db2-4662-a090-058cef92fee8

- inputSha256: `5bf28477219081edfcec39620fbc038001755e2d6748ae56c39c99c637a7a1dd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c62e28dd6bb17c1b256a90fc (context), flemish-energy-decree-2010/p-9b1fc6fddc2aa0530e597afb (cited), flemish-energy-decree-2010/p-2461dca1437a821735bc9bd8 (context), flemish-energy-decree-2010/p-b4bf76a57e81b9c240a924a7 (context), flemish-energy-decree-2010/p-35f9ecbc0403e1a34e309b8e (cited), flemish-energy-decree-2010/p-cc93016c9753ef9f645d5b30 (context), flemish-energy-ministerial-decision/p-754f4bdbf750c839d3a72d54 (context), flemish-energy-ministerial-decision/p-79abd2351bbf64c014721e92 (cited), flemish-energy-ministerial-decision/p-e936582aa231a310c6d86991 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-637f6531-3db2-4662-a090-058cef92fee8","kind":"deadline","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.5/1, § 5 (version from 8 January 2026): the EPC for the common parts of an apartment building lapses early when at least 15% of the envelope parts or the technical installations are replaced","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-9b1fc6fddc2aa0530e597afb","versionId":"1536413","versionStart":"2026-01-08","quote":"§ 1. Een eigenaar van een appartementsgebouw dat bestaat uit minstens twee residentiële gebouweenheden die zelf geen gemeenschappelijke delen zijn, beschikt vanaf 1 januari 2024 voor de gemeenschappelijke delen over een energieprestatiecertificaat gemeenschappelijke delen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-9b1fc6fddc2aa0530e597afb","versionId":"1536413","versionStart":"2026-01-08","quote":"Als het gebouw onder het toepassingsgebied van artikel 577-3 van het Burgerlijk Wetboek valt, is de vereniging van mede-eigenaars verplicht om over het energieprestatiecertificaat gemeenschappelijke delen te beschikken."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"§ 5. Het energieprestatiecertificaat gemeenschappelijke delen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat gemeenschappelijke delen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat gemeenschappelijke delen echter een nieuw energieprestatiecertificaat gemeenschappelijke delen wordt opgemaakt, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat gemeenschappelijke delen komt te vervallen."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"In afwijking van het eerste lid vervalt het energieprestatiecertificaat gemeenschappelijke delen als een appartementsgebouw waarvoor een nog geldig energieprestatiecertificaat gemeenschappelijke delen bestaat een van de hierna volgende ingrepen ondergaat:"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"1° minstens 15 procent van de schildelen van het gebouw worden vervangen, bij- of nageïsoleerd;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"2° de technische installaties van het gebouw worden vervangen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-35f9ecbc0403e1a34e309b8e","versionId":"1536413","versionStart":"2026-01-08","quote":"De minister kan nadere regels bepalen en kan technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het tweede lid, moeten voldoen om aanleiding te geven tot het vervallen van het energieprestatiecertificaat gemeenschappelijke delen."},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-79abd2351bbf64c014721e92","quote":"Het vervangen, bij- of naïsoleren van vensters, deuren en panelen van de privatieve kavels vallen niet onder de ingrepen, vermeld in artikel 9.2.5/1. § 5, 2e lid, 1° van het Energiebesluit van 19 november 2010."},{"id":"e9","sourceId":"flemish-energy-ministerial-decision","passageId":"p-79abd2351bbf64c014721e92","quote":"Het EPC gemeenschappelijke delen vervalt ook als volgende technische installaties van het gebouw vervangen of nieuw geplaatst worden:"},{"id":"e10","sourceId":"flemish-energy-ministerial-decision","passageId":"p-79abd2351bbf64c014721e92","quote":"1° collectieve installaties voor ruimteverwarming;"},{"id":"e11","sourceId":"flemish-energy-ministerial-decision","passageId":"p-79abd2351bbf64c014721e92","quote":"2° collectieve installaties voor sanitair warm water;"},{"id":"e12","sourceId":"flemish-energy-ministerial-decision","passageId":"p-79abd2351bbf64c014721e92","quote":"3° collectieve installaties voor koeling;"},{"id":"e13","sourceId":"flemish-energy-ministerial-decision","passageId":"p-79abd2351bbf64c014721e92","quote":"4° collectieve installaties voor ventilatie;"},{"id":"e14","sourceId":"flemish-energy-ministerial-decision","passageId":"p-79abd2351bbf64c014721e92","quote":"5° alle fotovoltaïsche panelen en zonnecollectoren."},{"id":"e15","sourceId":"flemish-energy-ministerial-decision","passageId":"p-79abd2351bbf64c014721e92","quote":"Dit omvat niet de verlichtingsinstallaties."}],"actor":{"text":"The owner of an apartment building or, where the co-ownership rules apply, the association of co-owners that holds the certificate. The contractor who carries out the works is not the addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Loses the validity of a still valid EPC for the common parts when the building undergoes one of the listed works.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"At least 15% of the envelope parts of the building are replaced or are given additional or later insulation. The minister may set further rules and technical requirements that such works must meet to make the certificate lapse.","evidenceIds":["e5","e7"]},{"text":"Or the technical installations of the building are replaced. The ministerial decision lists the replacement or new installation of collective space heating, collective hot water, collective cooling, collective ventilation, or all photovoltaic panels and solar collectors.","evidenceIds":["e6","e9","e10","e11","e12","e13","e14"]}],"exceptions":[{"text":"Replacing or insulating windows, doors and panels of the private lots does not count as works under 1°.","evidenceIds":["e8"]},{"text":"Lighting installations are not included.","evidenceIds":["e15"]}],"timing":[{"text":"Without such works the certificate is valid for ten years from the date it was drawn up, or until a new one is drawn up.","evidenceIds":["e3"]}],"quantities":[{"text":"15% of the envelope parts.","evidenceIds":["e5"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","The text does not say how the 15% is measured (area, number of parts, or over which period) nor on which exact day the certificate lapses.","The order speaks of replacing the installations; the ministerial decision (art. 74/3) also names new installations.","The archived ministerial decision shows 1 January 2020 as the start of art. 74/3 and no end date; its consolidated text was not checked against the Official Gazette."]}
```

## lk-773117be-ca88-4b57-ad4a-62d99e3176d3

- inputSha256: `5d0c6b64425d6edb83851b9b5cc06852e5c1a9574a72bcc059fa830ef5ca8e72`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-2ddadf108deda7b2858a53bc (context), flemish-energy-decree-2010/p-8b53d2f7144bbcfe25bae337 (cited), flemish-energy-decree-2010/p-06bea0a8f66a814a1746ab89 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (context), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (cited), flemish-energy-decree-2010/p-2ef28a7bf54b006eec38006f (context), flemish-energy-decree-2010/p-9fad2bcd2557c23363bdab83 (context), flemish-energy-decree-2010/p-78f15f2546ac59df51dfad05 (cited), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (context), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (cited), flemish-energy-decree-2010/p-044a547907683760a9018bb8 (context), flemish-energy-decree-2010/p-a78b5c92fc2a8af3d3a43746 (context), flemish-energy-decree-2010/p-7b3b07ee10fd47e0df4cb899 (cited), flemish-energy-decree-2010/p-c62e28dd6bb17c1b256a90fc (cited), flemish-energy-decree-2010/p-9b1fc6fddc2aa0530e597afb (context), flemish-energy-decree-2010/p-9cd02c0b41add9a15bfb83fd (context), flemish-energy-decree-2010/p-b6093259f681a8528336ec55 (cited), flemish-energy-decree-2010/p-f336fbbfbc91a41880442467 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-773117be-ca88-4b57-ad4a-62d99e3176d3","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.3, § 1 (version from 8 January 2026): whoever sells or otherwise transfers a residential building in full ownership by notarial transfer must have an EPC, at the latest at the first advertising","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-8b53d2f7144bbcfe25bae337","versionId":"1536411","versionStart":"2026-01-08","quote":"§ 1. Een natuurlijke persoon of rechtspersoon die een residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-8b53d2f7144bbcfe25bae337","versionId":"1536411","versionStart":"2026-01-08","quote":"Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-8b53d2f7144bbcfe25bae337","versionId":"1536411","versionStart":"2026-01-08","quote":"1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-8b53d2f7144bbcfe25bae337","versionId":"1536411","versionStart":"2026-01-08","quote":"2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-f50004e7d9f57bc9a33c9785","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-78f15f2546ac59df51dfad05","versionId":"1536410","versionStart":"2026-01-08","quote":"§ 5. Het energieprestatiecertificaat residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat residentiële gebouwen komt te vervallen."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-fa106950edd35e135b228501","versionId":"1483149","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-7b3b07ee10fd47e0df4cb899","versionId":"1536411","versionStart":"2026-01-08","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3 hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat residentiële gebouwen beschikbaar te zijn."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-c62e28dd6bb17c1b256a90fc","versionId":"1536412","versionStart":"2026-01-08","quote":"In afwijking van artikel 9.2.3, § 1, eerste lid, artikel 9.2.3/1, §1, eerste lid, en artikel 9.2.4, eerste lid, kan de eigenaar van een residentieel gebouw of residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.3, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.3/1, §1, tweede en derde lid, §2 en §3, en artikel 9.2.4, tweede en derde lid. De minister bepaalt welke delen van het energieprestatiecertificaat bij de bouw minstens gebruikt moeten worden om te voldoen aan deze verplichtingen."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-c62e28dd6bb17c1b256a90fc","versionId":"1536412","versionStart":"2026-01-08","quote":"In afwijking van artikel 9.2.3, §1, eerste lid, artikel 9.2.3/1, §1, eerste lid, en artikel 9.2.4, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een residentiële gebouweenheid die al over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat niet-residentiële gebouwen beschikt, dat slaat op de hele residentiële gebouweenheid, het energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.3, §1, tweede en derde lid, §2 en §3, artikel 9.2.3/1, §1, tweede en derde lid, §2 en §3, en artikel 9.2.4, tweede en derde lid, op voorwaarde dat er zich op de eigen site minstens een eenheid met niet-residentiële bestemming bevindt. De minister bepaalt welke delen van het energieprestatiecertificaat kleine niet-residentiële gebouwen of niet-residentiële gebouwen minstens gebruikt moeten worden om te voldoen aan die verplichtingen."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-b6093259f681a8528336ec55","versionId":"1483075","versionStart":"2023-09-07","quote":"Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een notariële overdracht in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan geldt de verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, niet."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-b6093259f681a8528336ec55","versionId":"1483075","versionStart":"2023-09-07","quote":"Als een notariële overdracht in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan geldt de verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, niet."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-b6093259f681a8528336ec55","versionId":"1483075","versionStart":"2023-09-07","quote":"De verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-b6093259f681a8528336ec55","versionId":"1483075","versionStart":"2023-09-07","quote":"In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, als vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid."}],"actor":{"text":"A natural or legal person who transfers a residential building in full ownership by a notarial transfer. A contractor or developer is bound only when it is itself the transferor.","evidenceIds":["e1"]},"action":{"text":"Has an energy performance certificate for residential buildings (EPC) and makes sure it is available in time.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The object is a residential building: a building, or a part designed or adapted for separate use, that uses energy to reach a specific indoor temperature and is meant for individual or collective housing.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Expropriation handled by the federal acquisition committee and the competent service of the Flemish Tax Administration: no certificate needs to be available.","evidenceIds":["e9"]},{"text":"An owner with a valid certificate at construction (EPC bij de bouw) for the whole building may use it instead. Under a condition on the site, a valid EPC for (small) non-residential buildings may be used for a residential unit.","evidenceIds":["e10","e11"]},{"text":"No obligation for certain transfers between natural persons who already co-own the building, in a divorce, at the end of a cohabitation or otherwise, where at least one of them has the main residence there and keeps it in the case described.","evidenceIds":["e12","e13"]},{"text":"No obligation for authentic deeds with a declaratory effect, nor because a legal person is split, merged or taken over.","evidenceIds":["e14","e15"]}],"timing":[{"text":"If the transfer is advertised: at the latest at the first publication of the advertising.","evidenceIds":["e3"]},{"text":"If it is not advertised: at the latest before the private deed is concluded or, if there is none, before the authentic deed is executed.","evidenceIds":["e4"]},{"text":"The certificate is valid for ten years from the date it was drawn up. The remaining validity lapses when a new certificate is drawn up for the same building or unit or when its function changes. From 1 January 2022 only certificates drawn up from 1 January 2019 count for this obligation.","evidenceIds":["e7","e8"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","The transfer of real rights other than full ownership (art. 9.2.3/1) and letting (art. 9.2.4) are not covered. The statement in a private or authentic deed (§§ 2 and 3) is not in this record.","The definitions are cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text for these definitions.","Showing and handing over the certificate is a separate record. Penalties and the renovation duty after a purchase are outside this record."]}
```

## lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0

- inputSha256: `6ce96a687cd7b8ac3bdea51400b3a6e909d5cd7aeb2017b83a493ea524a58087`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (cited), flemish-vlarebo-2007/p-c738070ec088542e20539abf (cited), flemish-vlarebo-2007/p-33fe09129896e671a9323da2 (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 17.3.3, storage of oxidising, harmful, corrosive and irritating substances, categories A and B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-7b077a657b0a9a711f186c18","versionId":"1356683","versionStart":"2019-04-01","quote":"17.3.3."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-7b077a657b0a9a711f186c18","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-7b077a657b0a9a711f186c18","versionId":"1356683","versionStart":"2019-04-01","quote":"2°"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 10.000 kg tot en met 50.000 kg wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 kg tot en met 50.000 kg, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"3°"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 50.000 kg"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-c738070ec088542e20539abf","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"Voor de toepassing van deze rubriek worden als \"gevaarlijke producten\" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 17.3.3. The table classifies installations; it does not name a contractor.","evidenceIds":["e1","e2","e12"]},"action":{"text":"The archived table lists category A for the two bands of 2° and category B for 3°.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e12","e19","e20"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e15","e16","e17","e18"]},{"text":"The row is part of rubric 17.3: installations or storage places for dangerous products that do not fall under 17.2 or 17.4. Dangerous products are the substances of annex 7 to title I of VLAREM.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e21","e22","e23","e24","e25"]},{"text":"Storage places covered by rubric 48 are excluded from the row.","evidenceIds":["e2"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"More than 10,000 kg up to and including 50,000 kg, installation entirely in an industrial area: category A.","evidenceIds":["e3","e4","e6"]},{"text":"More than 1,000 kg up to and including 50,000 kg, installation wholly or partly outside an industrial area: category A.","evidenceIds":["e3","e5","e6"]},{"text":"More than 50,000 kg: category B.","evidenceIds":["e7","e8","e9"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 351 to 354).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","Annex 7 to title I of VLAREM as in force on 31 May 2015 is not in the archive, so which products fall in the listed hazard classes is not settled here. A current CLP label does not by itself decide it.","The same row appears in another archived version of the annex for rubric 17 (from 4 October 2014).","No band 1° is listed in the archived table, so smaller stores are not classified by this row."]}
```

## lk-ad7ce7d2-7917-446a-af04-29b8708e2d53

- inputSha256: `6919aa91b7cffcfe36fa4be53a27d44aa38a132ee2dcdd0e96f5dd52af649fbf`
- dependencyDigests: `{"lk-3ed6e565-9afb-42a1-b521-72f1701a990e": "8293ecb58a2d856783e535a16fd5fd66d382dd2d258a59b68bb1515a29c63c32"}`
- passages: flemish-energy-decree-2010/p-9029adc7906211d792be0e1e (cited), flemish-energy-decree-2010/p-94d196b9d5115e006507d200 (cited), flemish-energy-decree-2010/p-8912245f8ce6335fba4996ca (context), flemish-energy-decree-2010/p-2d066eba178678d86229a934 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-3b89e931db7eb76daf2c2318 (context), flemish-energy-decree-2010/p-dcd8987b16a1590b828e8b33 (cited), flemish-energy-decree-2010/p-59037c7db77b41b2e0fd59ba (context), flemish-energy-decree-2010/p-3c52a5fee879fb6b434a3fe6 (cited), flemish-energy-decree-2010/p-4c757b3f86943f6a9ba04474 (context), flemish-energy-decree-2010/p-89b731b7f5ceb674cb2e6088 (context), flemish-energy-decree-2010/p-e172165596d972044ecf078b (cited), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad7ce7d2-7917-446a-af04-29b8708e2d53","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.8, § 2 (version from 8 January 2026): whoever draws up a private deed for the transfer in full ownership of a non-residential building states whether a valid EPC exists and was made known","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-94d196b9d5115e006507d200","versionId":"1536418","versionStart":"2026-01-08","quote":"§2. Iedereen die, in voorkomend geval, een onderhandse akte voor de overdracht in volle eigendom van een niet-residentieel gebouw opmaakt, moet vermelden of er voor het gebouw een geldig energieprestatiecertificaat niet-residentiële gebouwen bestaat en of het ter kennis werd gebracht van de tegenpartij."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 1. Een natuurlijke persoon of rechtspersoon die een niet-residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, moet over een energieprestatiecertificaat niet-residentiële gebouwen beschikken."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-dcd8987b16a1590b828e8b33","versionId":"1454294","versionStart":"2022-09-10","quote":"De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-3c52a5fee879fb6b434a3fe6","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3, hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-e172165596d972044ecf078b","versionId":"1483087","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid."}],"actor":{"text":"Anyone who draws up a private deed (onderhandse akte) for the transfer in full ownership of a non-residential building. This can be the seller, an estate agent or an adviser; the text names no profession.","evidenceIds":["e1"]},"action":{"text":"States in the deed whether a valid EPC for non-residential buildings exists for the building, and whether it was made known to the other party.","evidenceIds":["e1"]},"conditions":[{"text":"A private deed is drawn up; the paragraph does not require one.","evidenceIds":["e1"]},{"text":"The object is a non-residential building within the meaning of the order.","evidenceIds":["e2","e3"]},{"text":"The minister sets, per type of non-residential building and unit, the date from which a certificate must be available for arts. 9.2.8 and 9.2.9.","evidenceIds":["e4"]}],"exceptions":[{"text":"Expropriation handled by the federal acquisition committee and the competent service of the Flemish Tax Administration: no certificate needs to be available.","evidenceIds":["e5"]},{"text":"An owner or holder of a real right with a valid certificate at construction (EPC bij de bouw) for the whole building or unit may use it instead.","evidenceIds":["e6"]}],"timing":[{"text":"At the time the private deed is drawn up.","evidenceIds":["e1"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","UNKNOWN: the ministerial decision that sets the start date per building type (art. 9.2.10/1) was not found in the archived ministerial decision on the EPC. Do not treat the obligation as in force for every building type without that date.","Flemish guidance names a date for letting and notarial transfers (lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32); guidance does not replace the ministerial date.","The creation or transfer of a building right or long lease (art. 9.2.8/1) and letting (art. 9.2.9) are not covered.","The definition of a building is cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text.","Authentic deeds fall under § 3, which is not in this record. The parallel rule for building rights and long leases is lk-846bf55e-1991-4447-a182-a66c401ab638.","Whether the statement is also due before the minister's start date for the building type is not settled: art. 9.2.10/1 refers to the obligations of the whole of art. 9.2.8."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3ed6e565-9afb-42a1-b521-72f1701a990e","evidenceIds":["e1","e2"],"note":"The statement concerns the certificate that the transferor must have under § 1."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-2ddadf108deda7b2858a53bc (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
§ 6. Het energieprestatiecertificaat residentiële gebouwen kan alleen opgemaakt worden op verzoek van de eigenaar of de houder van een zakelijk recht en hun opdrachthouder, lasthebber of gevolmachtigde.
```

### flemish-energy-decree-2010 p-8b53d2f7144bbcfe25bae337 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
§ 1. Een natuurlijke persoon of rechtspersoon die een residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De overdrager legt op eenvoudig verzoek van een kandidaat-tegenpartij bij de overdracht in volle eigendom aan de kandidaat-tegenpartij een geldig energieprestatiecertificaat residentiële gebouwen voor. Bij de notariële overdracht in volle eigendom van een residentieel gebouw draagt de eigenaar of de houder van een zakelijk recht een geldig energieprestatiecertificaat residentiële gebouwen over aan diegene aan wie het residentiële gebouw wordt overgedragen.
```

### flemish-energy-decree-2010 p-06bea0a8f66a814a1746ab89 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
§ 2. Iedereen die, in voorkomend geval, een onderhandse akte voor de overdracht in volle eigendom van een residentieel gebouw opmaakt, vermeldt of er voor het gebouw een geldig energieprestatiecertificaat residentiële gebouwen bestaat en of de tegenpartij ervan op de hoogte wordt gebracht.
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-0c20e0ad-679e-442b-87b7-92691ccc6686, lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-773117be-ca88-4b57-ad4a-62d99e3176d3, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53; excerpt; retrieve the complete passage with source.passages)

```text
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het verwarmen van ruimten of processen;
40° /6 factureringsinformatie: de informatie die word
[... 78 more characters]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-773117be-ca88-4b57-ad4a-62d99e3176d3, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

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

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-773117be-ca88-4b57-ad4a-62d99e3176d3, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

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

### flemish-energy-decree-2010 p-1a55164cf8b94935d4cb9031 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
79° personen die in onderling overleg optreden : alle natuurlijke of rechtspersonen waartussen een akkoord bestaat met als doel of gevolg dat ze een parallelle gedragslijn volgen voor de uitoefening van hun stemrechten binnen de netbeheerder;
80° petroleumproducten : lpg, benzine, kerosine, lamppetroleum, gas- en dieselolie, zware stookolie, propaan en butaan;
81° primaire energiebesparing : relatieve besparing ten opzichte van het normale verloop van het primaire energieverbruik als geen REG-actieplan wordt uitgevoerd;
81° /1° prioritaire doelgroep van de energieleningen : de groep van :
a) beschermde afnemers;
b) de natuurlijke personen die aan de voorwaarden voldoen om een verwarmingstoelage te ontvangen, die wordt toegekend door de openbare centra voor maatschappelijk welzijn vermeld in titel 10, hoofdstuk 3 van de programmawet van 22 december 2008;
c) personen waarvan het aan de personenbelasting onderworpen inkomen van het derde jaar dat aan de aanvraagdatum voorafgaat, in voorkomend geval verhoogd met het inkomen van de persoon met wie hij wettelijk of feitelijk samenwoont, en verminderd met 1.300 euro per persoon ten laste, niet meer bedraagt dan 25.000 euro. Dit bedrag wordt jaarlijks met ingang van 1 januari 2018 aangepast aan de ontwikkeling van de gezondheidsindex. De basisindex is die van de maand oktober 2006. De nieuwe index is die van de maand oktober van het jaar dat voorafgaat aan het jaar waarin de index aangepast wordt. Alle bedragen worden afgerond naar het hogere tiental;
81° /1/0 prioritaire doelgroep van de verbouwlening: de doelgroep van particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 en die de woning, waarvoor ze de verbouwlening aanvragen en waarvan ze eigenaar zijn, uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend zelf bewonen als hoofdverblijfplaats;
81° /1/1 privaat huishouden: een persoon die gewoonlijk alleen leeft, of twee of meer personen die, al dan niet door familiebanden verbonden, gewoonlijk dezelfde woning betrekken en er samen leven, uitgezonderd de personen die in een collectief huishouden verblijven zoals kloostergemeenschappen, rusthuizen, weeshuizen, studenten- of arbeidershuizen;
81/2° proceswarmte: de warmte of de koude die voor een bepaald proces wordt opgewekt, behalve voor de opwekking van elektriciteit;
81/2/1° productiebos: bosgebied dat primair bestemd is voor de productie van hout, vezels, bio-energie of andere bosproducten dan hout;
81/3 productiecoördinator: de instantie die het overzicht bewaart op de hoeveelheid energie die recht geeft op de toekenning van garanties van oorsprong en die de consistentie en kwaliteit bewaakt van de activiteiten van de productieregistratoren;
81/4 productieregistrator: de instantie die de aanvraag tot toekenning van garanties van oorsprong behandelt en de hoeveelheid elektriciteit, gas, warmte of koude die in de installatie wordt geproduceerd, registreert en controleert;
81/5° projectdossier: bevat alle stavingsstukken die gebruikt worden voor de invoer en opmaak van een energieprestatiecertificaat, inclusief foto's en schetsen van vaststellingen ter plaatse;
82° promotor : een niet-commerciële instelling die een projectvoorstel indient, die het project coördineert en die de eindverantwoordelijkheid draagt van het project;
83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;
84° ...;
84/1° Publiek toegankelijk oplaadpunt voor een elektrisch voertuig: een oplaadpunt voor een elektrisch voertuig dat op niet-discriminerende basis gedurende elke dag van de week en vierentwintig uur per dag toegang verleent aan gebruikers in de hele Europese Unie. Publiek toegankelijke oplaadpunten kunnen oplaadpunten zijn in particulier bezit; of voorzieningen die voor het publiek toegankelijk zijn via registratiekaarten of tegen betaling; of oplaadpunten van autodeelconcepten, waartoe derden toegang krijgen via een abonnement; of oplaadpunten op openbare parkeerterreinen. De toegang op niet-discriminerende basis kan verschillende vormen van authenticatie, gebruik en betaling inhouden. Alle publiek toegankelijke oplaadpunten moeten gebruikers van elektrische voertuigen ook een ad-hoc oplaadmogelijkheid bieden zonder dat een contract moet worden gesloten met de betrokken elektriciteitsleverancier of exploitant;
84° /2 raamovereenkomst: een raamovereenkomst, zoals deze in titel VII, Hoofdstuk XV van dit besluit wordt vermeld, in toepassing waarvan een hypothecair krediet wordt toegekend;
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
```

### flemish-energy-decree-2010 p-f50004e7d9f57bc9a33c9785 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
86° relatieve primaire energiebesparing : verhouding tussen enerzijds de warmtekrachtbesparing, en anderzijds het energieverbruik van de referentie-installatie of de best beschikbare aandrijftechnologie om dezelfde hoeveelheid elektriciteit, mechanische energie of nuttige warmte op te wekken;
86° /1 renovatiekrediet: een hypothecair krediet dat, of een schijf bij een hoofdkrediet die samen en gelijktijdig met een hoofdkrediet, i) wordt toegestaan met aflossing van het kapitaal als vermeld in artikel I.9, 61°, van het Wetboek van economisch recht middels periodieke terugbetalingen en ii) uitsluitend betrekking heeft op de financiering van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen;
86°/2 repowering: het vernieuwen van hernieuwbare energie producerende elektriciteitscentrales, met inbegrip van de volledige of gedeeltelijke vervanging van installaties of exploitatiesystemen en apparatuur, teneinde de capaciteit te vervangen of de efficiëntie of capaciteit van de installatie te verhogen;
87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;
87° /1 residu: een stof die niet het rechtstreekse doel van een productieproces zijnde eindproduct is en geen hoofddoel van het productieproces vormt en het proces is niet opzettelijk gewijzigd voor het produceren ervan;
87° /2 residuele mix: de totale jaarlijkse energiemix van de elektriciteitsleveringen in het Vlaamse Gewest, met uitzondering van het aandeel dat gestaafd is met de inlevering van garanties van oorsprong;
88° restafval : de fractie van huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die bij de producent niet-selectief is ingezameld en waarop, met uitzondering van het vervoeren, de opslag en/of de overslag, geen enkele be- of verwerking is uitgevoerd;
88/1° rondhout: onbewerkt hout van de stam van een boom; niet van de takken, stronk of wortel;
88/2° rotatieperiode: in geval van vlaktegewijze kap, de periode tussen aanleg en eindkap. In geval van een uitkapbos, de periode tussen twee oogsten. Deze laatste wordt ook kapcyclus genoemd;
89° R-waarde : warmteweerstand van een constructieonderdeel;
90° sanering: werkzaamheden die voorafgaan aan de plaatsing van de digitale meter, die niet het gevolg zijn van esthetische keuzes of andere wensen van de netgebruiker, en die noodzakelijk zijn voor:
a) een veilige plaatsing van de digitale meter, zoals asbestsverwijdering;
b) een goede werking van de digitale meter, zoals de aanpassing van kabels;
91° schoolgebouw : gebouw dat bestemd is voor een onderwijsfunctie;
92° schrijfrecht : recht op toegang tot de centrale databank, vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren en die gegevens aan te passen;
92/1° semi natuurlijk bos: bos waarbij de natuurlijke processen een belangrijke invloed hebben op de ontwikkeling;
93° sensibilisering en algemene informatieverspreiding : actie die gericht is op de verspreiding van informatie over rationeel energiegebruik en de promotie ervan, door middel van onder meer brochures, publicaties en uitzendingen in de geschreven en audiovisuele pers, deelname aan beurzen en andere evenementen;
94° site : voor de toepassing van titel VI, hoofdstuk I tot en met II/1, de locatie van een kwalitatieve warmtekrachtinstallatie of een verzameling kwalitatieve warmtekrachtinstallaties voor de productie van mechanische energie of elektriciteit, dan wel een installatie of verzameling installaties voor de productie van elektriciteit op basis van dezelfde hernieuwbare energiebron en dezelfde productiemethode, waarbij de geproduceerde elektriciteit ter plaatse verbruikt of geleverd wordt aan het distributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet of aan directe lijnen via één aansluitingspunt en waarvoor de overeenstemmende warmtekrachtcertificaten of groenestroomcertificaten toekomen aan één certificaatgerechtigde;
95° sociale maximumprijs voor aardgas : de aardgasprijs, vermeld in artikel 15/10, § 2 en § 3, 4° en 5°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen;
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
```

### flemish-energy-decree-2010 p-2ef28a7bf54b006eec38006f (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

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

### flemish-energy-decree-2010 p-9fad2bcd2557c23363bdab83 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
§ 4. Voor de opmaak van het energieprestatiecertificaat residentiële gebouwen gebruikt de energiedeskundige type A de certificatiesoftware residentieel. Voor energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen.
Bij de verzameling van de nodige gegevens en de invoering van die gegevens in de certificatiesoftware residentieel volgt de energiedeskundige type A het inspectieprotocol residentieel. Als voor een gebouw een geldig energieprestatiecertificaat gemeenschappelijke delen beschikbaar is, maakt de energiedeskundige type A verplicht gebruik van de gegevens uit dat certificaat voor de opmaak van het energieprestatiecertificaat residentiële gebouwen.
De minister kan de wijze bepalen waarop de energiedeskundige type A in het kader van de opmaak het energieprestatiecertificaat residentiële gebouwen aan de aanvrager van het energieprestatiecertificaat bezorgt, en kan hierbij bepalen dat delen of bijlagen bij het energieprestatiecertificaat residentiële gebouwen door de energiedeskundige type A enkel op elektronisch wijze aan die aanvrager ter beschikking wordt gesteld.
De minister kan de berekeningsmethode bepalen voor de opmaak van het energieprestatiecertificaat voor residentiële gebouwen.
```

### flemish-energy-decree-2010 p-78f15f2546ac59df51dfad05 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
§ 5. Het energieprestatiecertificaat residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat residentiële gebouwen komt te vervallen.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
```

### flemish-energy-decree-2010 p-044a547907683760a9018bb8 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
In afwijking van artikel 3.1.52, §1, vijfde lid, worden bij aanmelding van nieuwe decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA vanaf 1 juli 2022 tot en met 31 januari 2024 de digitale meters geplaatst binnen de 180 dagen na de aanmelding van de nieuwe installatie.
```

### flemish-energy-decree-2010 p-a78b5c92fc2a8af3d3a43746 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
§ 3. In alle authentieke akten voor de notariële overdracht in volle eigendom van residentiële gebouwen neemt de instrumenterende ambtenaar in de verklaring van de eigenaar of de houder van een zakelijk recht en de tegenpartij of hun gemandateerden op of de tegenpartij voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldige energieprestatiecertificaat residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het energieprestatiecertificaat residentiële gebouwen aan de tegenpartij ter beschikking is gesteld en neemt de datum en de unieke code van het geldige energieprestatiecertificaat residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de notariële overdracht in volle eigendom van residentiële gebouwen en residentiële gebouweenheden heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste residentiële gebouw of de bewuste residentiële gebouweenheid geen geldig energieprestatiecertificaat residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

### flemish-energy-decree-2010 p-7b3b07ee10fd47e0df4cb899 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
§ 4. In afwijking van paragraaf 1 tot en met 3 hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat residentiële gebouwen beschikbaar te zijn.
```

### flemish-energy-decree-2010 p-c62e28dd6bb17c1b256a90fc (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-0c20e0ad-679e-442b-87b7-92691ccc6686, lk-637f6531-3db2-4662-a090-058cef92fee8, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
In afwijking van artikel 9.2.3, § 1, eerste lid, artikel 9.2.3/1, §1, eerste lid, en artikel 9.2.4, eerste lid, kan de eigenaar van een residentieel gebouw of residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.3, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.3/1, §1, tweede en derde lid, §2 en §3, en artikel 9.2.4, tweede en derde lid. De minister bepaalt welke delen van het energieprestatiecertificaat bij de bouw minstens gebruikt moeten worden om te voldoen aan deze verplichtingen.
In afwijking van artikel 9.2.3, §1, eerste lid, artikel 9.2.3/1, §1, eerste lid, en artikel 9.2.4, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een residentiële gebouweenheid die al over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat niet-residentiële gebouwen beschikt, dat slaat op de hele residentiële gebouweenheid, het energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.3, §1, tweede en derde lid, §2 en §3, artikel 9.2.3/1, §1, tweede en derde lid, §2 en §3, en artikel 9.2.4, tweede en derde lid, op voorwaarde dat er zich op de eigen site minstens een eenheid met niet-residentiële bestemming bevindt. De minister bepaalt welke delen van het energieprestatiecertificaat kleine niet-residentiële gebouwen of niet-residentiële gebouwen minstens gebruikt moeten worden om te voldoen aan die verplichtingen.
```

### flemish-energy-decree-2010 p-9b1fc6fddc2aa0530e597afb (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-0c20e0ad-679e-442b-87b7-92691ccc6686, lk-637f6531-3db2-4662-a090-058cef92fee8, lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
§ 1. Een eigenaar van een appartementsgebouw dat bestaat uit minstens twee residentiële gebouweenheden die zelf geen gemeenschappelijke delen zijn, beschikt vanaf 1 januari 2024 voor de gemeenschappelijke delen over een energieprestatiecertificaat gemeenschappelijke delen.
Als het gebouw onder het toepassingsgebied van artikel 577-3 van het Burgerlijk Wetboek valt, is de vereniging van mede-eigenaars verplicht om over het energieprestatiecertificaat gemeenschappelijke delen te beschikken.
In afwijking van het eerste lid beschikken appartementsgebouwen met minstens vijf gebouweenheden, waarvan minstens twee residentiële gebouweenheden die zelf geen gemeenschappelijke delen zijn, vanaf 1 januari 2023 over een energieprestatiecertificaat gemeenschappelijke delen.
In afwijking van het eerste lid is de verplichting voor een nieuwbouwappartementsgebouw pas van toepassing tien jaar nadat de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen verkregen is.
In afwijking van het eerste en het derde lid beschikken appartementsgebouwen met minstens vijftien gebouweenheden, waarvan minstens twee residentiële gebouweenheden die zelf geen gemeenschappelijke delen zijn, vanaf 1 januari 2022 over een energieprestatiecertificaat gemeenschappelijke delen..
```

### flemish-energy-decree-2010 p-2461dca1437a821735bc9bd8 (context by lk-0c20e0ad-679e-442b-87b7-92691ccc6686, lk-637f6531-3db2-4662-a090-058cef92fee8)

```text
§ 2. Het energieprestatiecertificaat gemeenschappelijke delen wordt opgemaakt door een energiedeskundige type A en bevat minstens de volgende gegevens:
1° de datum van opmaak van het energieprestatiecertificaat;
2° de identificatie van de energiedeskundige;
3° de gebouwspecifieke gegevens, zoals het adres;
4° de uitdrukking van de energieprestatie van het gebouw aan de hand van een beoordeling van de karakteristieken van de schildelen en de installaties;
5° de unieke code;
6° de aanbevelingen voor de kosteneffectieve verbetering van de energieprestatie van het gebouw.
De minister bepaalt nadere regels voor de vorm en de inhoud van het energieprestatiecertificaat gemeenschappelijke delen.
```

### flemish-energy-decree-2010 p-b4bf76a57e81b9c240a924a7 (context by lk-0c20e0ad-679e-442b-87b7-92691ccc6686, lk-637f6531-3db2-4662-a090-058cef92fee8)

```text
§ 4. Voor de opmaak van het energieprestatiecertificaat gemeenschappelijke delen gebruikt de energiedeskundige type A de certificatiesoftware residentieel. De energiedeskundige type A drukt het energieprestatiecertificaat af, ondertekent het en bezorgt het aan respectievelijk de eigenaar of aan de vereniging van mede-eigenaars van het appartementsgebouw.
Bij de verzameling van de nodige gegevens en de invoering van die gegevens in de certificatiesoftware residentieel volgt de energiedeskundige het inspectieprotocol residentieel.
De eigenaar van het appartementsgebouw of de vereniging van mede-eigenaars van het appartementsgebouw stellen alle gegevens die nodig zijn om het energieprestatiecertificaat gemeenschappelijke delen op te stellen, ter beschikking van de energiedeskundige.
```

### flemish-energy-decree-2010 p-35f9ecbc0403e1a34e309b8e (cited by lk-0c20e0ad-679e-442b-87b7-92691ccc6686, lk-637f6531-3db2-4662-a090-058cef92fee8)

```text
§ 5. Het energieprestatiecertificaat gemeenschappelijke delen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat gemeenschappelijke delen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat gemeenschappelijke delen echter een nieuw energieprestatiecertificaat gemeenschappelijke delen wordt opgemaakt, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat gemeenschappelijke delen komt te vervallen.
In afwijking van het eerste lid vervalt het energieprestatiecertificaat gemeenschappelijke delen als een appartementsgebouw waarvoor een nog geldig energieprestatiecertificaat gemeenschappelijke delen bestaat een van de hierna volgende ingrepen ondergaat:
1° minstens 15 procent van de schildelen van het gebouw worden vervangen, bij- of nageïsoleerd;
2° de technische installaties van het gebouw worden vervangen.
De minister kan nadere regels bepalen en kan technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het tweede lid, moeten voldoen om aanleiding te geven tot het vervallen van het energieprestatiecertificaat gemeenschappelijke delen.
Als de geldigheidsduur van het energieprestatiecertificaat gemeenschappelijke delen vervalt, zorgt de eigenaar of de vereniging van mede-eigenaars van het appartementsgebouw ervoor dat een nieuw energieprestatiecertificaat gemeenschappelijke delen door een energiedeskundige type A is opgemaakt:
1° binnen zes maanden na het einde van de werken of de ingebruikname van een installatie, als vermeld in het tweede lid;
2° binnen één maand na het verstrijken van de geldigheidsduur, vermeld in het eerste lid;
3° bij nieuwbouw binnen één maand na het verstrijken van een periode tien jaar die volgt op het verkrijgen van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen.
```

### flemish-energy-decree-2010 p-cc93016c9753ef9f645d5b30 (context by lk-0c20e0ad-679e-442b-87b7-92691ccc6686, lk-637f6531-3db2-4662-a090-058cef92fee8)

```text
§ 6. Het energieprestatiecertificaat gemeenschappelijke delen, dat uit de energieprestatiecertificatendatabank kan worden afgedrukt, wordt door de energiedeskundige type A ter beschikking gesteld van de aanvrager van het energieprestatiecertificaat gemeenschappelijke delen.
De minister kan de wijze bepalen waarop de energiedeskundige type A in het kader van de opmaak het energieprestatiecertificaat gemeenschappelijke delen aan de aanvrager van het energieprestatiecertificaat bezorgt, en kan hierbij bepalen dat delen of bijlagen bij het energieprestatiecertificaat gemeenschappelijke delen door de energiedeskundige type A enkel op elektronische wijze aan die aanvrager ter beschikking wordt gesteld. De minister kan bepalen dat het projectdossier, zoals beschreven in het inspectieprotocol residentieel, aan de aanvrager overhandigd wordt, en op welke wijze dat moet gebeuren.
```

### flemish-energy-decree-2010 p-ab2b0e34da3ebb44e6484acf (context by lk-0c20e0ad-679e-442b-87b7-92691ccc6686)

```text
18° ...
18/1° de afdeling, bevoegd voor milieu-inspectie: de subentiteit van het Departement Omgeving, bevoegd voor de uitvoering van de milieuhandhaving;
18° /2 ...;
19° ...
20° ...
21° dominerende aandeelhouder : elke natuurlijke of rechtspersoon die geen gemeente of provincie is en elke groep van personen die in onderling overleg optreden, die, rechtstreeks of onrechtstreeks, ten minste 10 procent bezitten van het kapitaal van de netbeheerder of van de stemrechten, verbonden aan de effecten die door hem zijn uitgegeven;
21/1° dunningen: het selectief of systematisch verwijderen van bomen uit een min of meer gelijkjarig bos met het doel de (dikte)groei en gezondheid van de resterende bomen te bevorderen;
21/2° dunningshout: hout dat afkomstig is van de bomen die bij de uitvoering van een dunning zijn geveld;
21/3° ...;
22° EAN-code : code die bestaat uit 18 cijfers voor de unieke identificatie van een toegangspunt op het elektriciteits- of aardgasnet (European Article Numbering);
23° economisch aantoonbare vraag : de vraag die de behoefte aan warmte of koeling niet overstijgt en waaraan anders onder marktvoorwaarden zou worden voldaan door andere processen van energieopwekking;
23° /1 eindfactuur: de definitieve en laatste factuur, die is opgemaakt na de levering en plaatsing van materiaal of installaties;
24° ..;
25° elektrisch rendement : netto-elektriciteitsproductie, gedeeld door het totale brandstofverbruik, uitgedrukt op de onderste verbrandingswaarde;
25/1° Elektrisch voertuig: een motorvoertuig, uitgerust met een aandrijving die bestaat uit ten minste één niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
26° energieaudit : doorlichting van een gebouw, domein of infrastructuur, waarbij het besparingspotentieel wordt onderzocht. Een energieaudit gaat gepaard met een uitgebreid rapport met gedetailleerde gegevens over economisch verantwoorde maatregelen om geld en energie te besparen door efficiënter met energie om te gaan, zonder het comfortniveau te verlagen. Het rapport omvat :
a) de huidige toestand van het gebouw en de installaties;
b) het energieverbruik (elektriciteit en brandstof), uitgezet tegen algemene referentiewaarden;
c) het huidige comfort van de gebruikers, uitgezet tegen het gewenste comfortniveau;
d) concrete energiebesparende maatregelen;
```

### flemish-energy-decree-2010 p-44bdbc86c199ac6dd5693ae1 (cited by lk-0c20e0ad-679e-442b-87b7-92691ccc6686)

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

### flemish-energy-decree-2010 p-2d066eba178678d86229a934 (context by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
Als de eigenaar over een energieprestatiecertificaat kleine niet-residentiële gebouwen beschikt, conform artikel 9.2.7/1, paragraaf 2, tweede lid, gelden voor de gebouwen en gebouweenheden de verplichtingen als vermeld in artikel 9.2.7/3.
```

### flemish-energy-decree-2010 p-9029adc7906211d792be0e1e (cited by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
§ 1. Een natuurlijke persoon of rechtspersoon die een niet-residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, moet over een energieprestatiecertificaat niet-residentiële gebouwen beschikken.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De overdrager legt op eenvoudig verzoek van een kandidaat-tegenpartij bij de overdracht in volle eigendom aan de kandidaat-tegenpartij een geldig energieprestatiecertificaat niet- residentiële gebouwen voor. Bij de notariële overdracht in volle eigendom van een niet-residentieel gebouw draagt de eigenaar of de houder van een zakelijk recht een geldig energieprestatiecertificaat niet-residentiële gebouwen over aan de partij aan wie het niet-residentiële gebouw wordt overgedragen.
```

### flemish-energy-decree-2010 p-94d196b9d5115e006507d200 (cited by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
§2. Iedereen die, in voorkomend geval, een onderhandse akte voor de overdracht in volle eigendom van een niet-residentieel gebouw opmaakt, moet vermelden of er voor het gebouw een geldig energieprestatiecertificaat niet-residentiële gebouwen bestaat en of het ter kennis werd gebracht van de tegenpartij.
```

### flemish-energy-decree-2010 p-3c636bd69313a48fb0b287d8 (context by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e)

```text
§ 3. De energiedeskundige type D maakt het energieprestatiecertificaat niet-residentiële gebouwen op met de certificatiesoftware niet-residentieel. Voor energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen.
Om de nodige gegevens te verzamelen per type niet-residentieel gebouw en om die gegevens in te voeren in de certificatiesoftware niet-residentieel, volgt de energiedeskundige type D het inspectieprotocol niet-residentieel.
Als de berekening aantoont dat de gebouweenheid niet zal voldoen aan de eerstvolgende labeleis, vermeld in de artikelen 9.2.6/3 en 9.2.7/3 geeft de energiedeskundige aan de aanvrager van het energieprestatiecertificaat advies over hoe de aanvrager kan voldoen aan die labeleis. De minister kan nadere regels bepalen over de wijze waarop het advies verstrekt kan worden.
De minister bepaalt voor welk type van niet-residentiële gebouwen de certificatiesoftware niet-residentieel kan worden gebruikt.
De minister kan de wijze bepalen waarop de energiedeskundige type D in het kader van de opmaak het energieprestatiecertificaat niet-residentiële gebouwen aan de aanvrager van het energieprestatiecertificaat bezorgt, en kan hierbij bepalen dat delen of bijlagen bij het energieprestatiecertificaat niet-residentiële gebouwen door de energiedeskundige type D enkel op elektronische wijze aan die aanvrager ter beschikking wordt gesteld. De minister kan bepalen dat het projectdossier, zoals beschreven in het inspectieprotocol niet-residentieel, aan de aanvrager overhandigd wordt, en op welke wijze dat moet gebeuren.
De minister kan verschillende berekeningsmethoden bepalen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen. Die berekeningsmethoden zijn gebaseerd op een berekend verbruik en op een gemeten energieverbruik.
```

### flemish-energy-decree-2010 p-974cd1eed331f1ce55f05175 (cited by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e)

```text
§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen.
```

### flemish-energy-decree-2010 p-efafa341c8d85e5db9aa8242 (context by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e)

```text
§ 5. Het energieprestatiecertificaat niet-residentiële gebouwen kan alleen opgemaakt worden op verzoek van de eigenaar of de houder van een zakelijk recht en hun opdrachthouder, lasthebber of gevolmachtigde.
```

### flemish-energy-decree-2010 p-3b89e931db7eb76daf2c2318 (context by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
Een energiedeskundige type A heeft alleen toegang tot de energieprestatiecertificatendatabank voor de gebouwen en niet-residentiële gebouweenheden die hij zelf heeft gecertificeerd. Als de energiedeskundige type A een werknemer is van een rechtspersoon, heeft hij toegang tot alle gebouwen en niet-residentiële gebouweenheden waarvoor de rechtspersoon als energiedeskundige optreedt. De minister kan nadere regels vaststellen voor die toegang.
In afwijking van het eerste lid heeft elke energiedeskundige type A toegang tot de energieprestatiecertificatendatabank voor de gegevens van het energieprestatiecertificaat gemeenschappelijke delen, vermeld in artikel 9.2.5/1.
Het energieprestatiecertificaat kleine niet-residentiële gebouwen, dat uit de energieprestatiecertificatendatabank kan worden afgedrukt, wordt door de energiedeskundige type A ondertekend en ter beschikking gesteld van de aanvrager van het energieprestatiecertificaat kleine niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-dcd8987b16a1590b828e8b33 (cited by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9.
```

### flemish-energy-decree-2010 p-59037c7db77b41b2e0fd59ba (context by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
De verplichtingen, vermeld in artikel 9.3.4, worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Als er verschillende eigenaars, opstalhouders of erfpachters zijn, rust de voormelde verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-e487a1c26dd98bcd437093f4 (context by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e)

```text
Als de eigenaar over een energieprestatiecertificaat niet-residentiële gebouwen beschikt, conform artikel 9.2.6, paragraaf 2, tweede lid, gelden voor de gebouwen en gebouweenheden de verplichtingen als vermeld in artikel 9.2.6/3.
```

### flemish-energy-decree-2010 p-8cff50bdb412c4ab927f21eb (cited by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e)

```text
§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden.
§ 1/1. Het energieprestatiecertificaat kleine niet-residentiële gebouwen wordt opgemaakt door een energiedeskundige type A en bevat minstens de volgende gegevens:
1° de datum van opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen;
2° de identificatie van de energiedeskundige;
3° de gebouwspecifieke gegevens, zoals het adres en de bestemming;
4° de uitdrukking van de energieprestatie van het gebouw aan de hand van een of meer kengetallen niet-residentieel met vermelding van referentiewaarden;
5° een of meer unieke codes;
6° de aanbevelingen voor de kosteneffectieve verbetering van de energieprestatie van het gebouw.
De minister bepaalt nadere regels voor de vorm en de inhoud van het energieprestatiecertificaat kleine niet-residentiële gebouwen.
De minister kan verschillende berekeningsmethoden bepalen voor de opmaak van het energieprestatiecertificaat voor kleine niet-residentiële gebouwen. Die berekeningsmethoden kunnen gebaseerd zijn op een berekend verbruik of op een gemeten verbruik.
```

### flemish-energy-decree-2010 p-d5bc6ad3123fe3a756ad22d2 (context by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e)

```text
§ 2. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft betrekking op één kleine niet-residentiële eenheid.
In afwijking van het eerste lid, kan er een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden voor een residentiële gebouweenheid wanneer er zich op eenzelfde eigen site van de eigenaar of de houder van het zakelijk recht minstens een eenheid met niet-residentiële bestemming bevindt.
Elke kleine niet-residentiële eenheid wordt altijd beschouwd als geklimatiseerd.
```

### flemish-energy-decree-2010 p-8912245f8ce6335fba4996ca (context by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
§ 3. In alle authentieke akten voor de notariële overdracht in volle eigendom van niet-residentiële gebouwen neemt de instrumenterende ambtenaar in de verklaring van de eigenaar of de houder van een zakelijk recht en de tegenpartij of hun gemandateerden op of de tegenpartij voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldige energieprestatiecertificaat niet-residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het energieprestatiecertificaat niet-residentiële gebouwen aan de tegenpartij ter beschikking is gesteld en neemt de datum en de unieke code van het geldige energieprestatiecertificaat niet-residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de notariële overdracht in volle eigendom van niet-residentiële gebouwen heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste niet-residentiële gebouw of de bewuste niet-residentiële gebouweenheid geen geldig energieprestatiecertificaat niet-residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

### flemish-energy-decree-2010 p-3c52a5fee879fb6b434a3fe6 (cited by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
§ 4. In afwijking van paragraaf 1 tot en met 3, hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn.
```

### flemish-energy-decree-2010 p-4c757b3f86943f6a9ba04474 (context by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
§ 1. Elke beheerder van een aardgasdistributienet stelt jaarlijks voor 1 mei de sectoriële afnamegegevens tijdens het voorgaande kalenderjaar van alle eindafnemers die op zijn net zijn aangesloten, ter beschikking van het VEKA, alsook het aantal eindafnemers per 31 december van het voorgaande kalenderjaar.
```

### flemish-energy-decree-2010 p-89b731b7f5ceb674cb2e6088 (context by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
Een eigenaar of de houder van een zakelijk recht die een niet-residentieel gebouw of een niet-residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de nieuwe huurovereenkomst.
De eigenaar of de houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-huurder hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij het aangaan van een nieuwe huurovereenkomst verstrekt de eigenaar of de houder van een zakelijk recht van het gebouw de huurder een kopie van een geldig energieprestatiecertificaat niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-e172165596d972044ecf078b (cited by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (cited by lk-2575867d-1a19-478e-a4af-c872752342d7, lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-b7b5d8f93331c28ffc46611f (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
De initiatiefnemer van de werken neemt de nodige maatregelen opdat het technisch verslag en de conformverklaring ervan deel uitmaken van de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten.
```

### flemish-vlarebo-2007 p-b8f6596f4517a004d3865321 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie.
Voor de opslag en de behandeling van bodemmaterialen is de tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie aangemeld bij een erkende bodembeheerorganisatie.
De aanmelding bij een erkende bodembeheerorganisatie wordt gedaan met de volgende administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer.
```

### flemish-vlarebo-2007 p-bf45410f94ed1d44358ad3be (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
De verplichting om het technisch verslag op te maken berust bij de initiatiefnemer van de werken.
De verplichting om het technisch verslag op te maken kan door de volgende inrichtingen worden overgenomen :
1° een vergunde inrichting als vermeld in subrubriek 20.3.5 of rubriek 30 van bijlage 1 van VLAREM II, voor de bodemmaterialen die die inrichting aanvaard heeft met het oog op de verwerking ervan;
2° een grondreinigingscentrum, vergund conform de bepalingen van de bevoegde overheid, voor de bodemmaterialen die dat centrum aanvaard heeft met het oog op de reiniging ervan;
3° een tussentijdse opslagplaats, waarbij aan de vergunnings- of meldingsplicht voldaan is, voor bodemmaterialen die die opslagplaats aanvaard heeft;
4° een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, vergund conform de bepalingen van de bevoegde overheid, voor de bagger- en ruimingsspecie die die inrichting aanvaard heeft.
```

### flemish-energy-decree-2010 p-529d425bbe28251596643a74 (context by lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6)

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

### flemish-energy-decree-2010 p-0b569ef6c80341f0b276a9de (cited by lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6)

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

### flemish-energy-decree-2010 p-1a8b2c57a3c1e353525051f7 (context by lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6)

```text
67° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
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
```

### flemish-energy-decree-2010 p-4e7f5b10ad282798cba2110a (cited by lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6)

```text
72° /1/1 ...;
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
```

### flemish-energy-decree-2010 p-073daf7decccfdac2a851688 (context by lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6)

```text
78° /1 parkeergebouw: een bouwwerk dat een voor mensen toegankelijk overdekt geheel vormt en dat commercieel wordt uitgebaat om auto's te laten parkeren;
79° personen die in onderling overleg optreden : alle natuurlijke of rechtspersonen waartussen een akkoord bestaat met als doel of gevolg dat ze een parallelle gedragslijn volgen voor de uitoefening van hun stemrechten binnen de netbeheerder;
80° petroleumproducten : lpg, benzine, kerosine, lamppetroleum, gas- en dieselolie, zware stookolie, propaan en butaan;
81° primaire energiebesparing : relatieve besparing ten opzichte van het normale verloop van het primaire energieverbruik als geen REG-actieplan wordt uitgevoerd;
81° /1° prioritaire doelgroep van de energieleningen : de groep van :
a) beschermde afnemers;
b) de natuurlijke personen die aan de voorwaarden voldoen om een verwarmingstoelage te ontvangen, die wordt toegekend door de openbare centra voor maatschappelijk welzijn vermeld in titel 10, hoofdstuk 3 van de programmawet van 22 december 2008;
c) personen waarvan het aan de personenbelasting onderworpen inkomen van het derde jaar dat aan de aanvraagdatum voorafgaat, in voorkomend geval verhoogd met het inkomen van de persoon met wie hij wettelijk of feitelijk samenwoont, en verminderd met 1.300 euro per persoon ten laste, niet meer bedraagt dan 25.000 euro. Dit bedrag wordt jaarlijks met ingang van 1 januari 2018 aangepast aan de ontwikkeling van de gezondheidsindex. De basisindex is die van de maand oktober 2006. De nieuwe index is die van de maand oktober van het jaar dat voorafgaat aan het jaar waarin de index aangepast wordt. Alle bedragen worden afgerond naar het hogere tiental;
81° /1/0 prioritaire doelgroep van de verbouwlening: de doelgroep van particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 en die de woning, waarvoor ze de verbouwlening aanvragen en waarvan ze eigenaar zijn, uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend zelf bewonen als hoofdverblijfplaats;
81° /1/1 privaat huishouden: een persoon die gewoonlijk alleen leeft, of twee of meer personen die, al dan niet door familiebanden verbonden, gewoonlijk dezelfde woning betrekken en er samen leven, uitgezonderd de personen die in een collectief huishouden verblijven zoals kloostergemeenschappen, rusthuizen, weeshuizen, studenten- of arbeidershuizen;
81/2° proceswarmte: de warmte of de koude die voor een bepaald proces wordt opgewekt, behalve voor de opwekking van elektriciteit;
81/2/1° productiebos: bosgebied dat primair bestemd is voor de productie van hout, vezels, bio-energie of andere bosproducten dan hout;
81/3 productiecoördinator: de instantie die het overzicht bewaart op de hoeveelheid energie die recht geeft op de toekenning van garanties van oorsprong en die de consistentie en kwaliteit bewaakt van de activiteiten van de productieregistratoren;
81/4 productieregistrator: de instantie die de aanvraag tot toekenning van garanties van oorsprong behandelt en de hoeveelheid elektriciteit, gas, warmte of koude die in de installatie wordt geproduceerd, registreert en controleert;
81/5° projectdossier: bevat alle stavingsstukken die gebruikt worden voor de invoer en opmaak van een energieprestatiecertificaat, inclusief foto's en schetsen van vaststellingen ter plaatse;
82° promotor : een niet-commerciële instelling die een projectvoorstel indient, die het project coördineert en die de eindverantwoordelijkheid draagt van het project;
83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;
84° ...;
84/1° Publiek toegankelijk oplaadpunt voor een elektrisch voertuig: een oplaadpunt voor een elektrisch voertuig dat op niet-discriminerende basis gedurende elke dag van de week en vierentwintig uur per dag toegang verleent aan gebruikers in de hele Europese Unie. Publiek toegankelijke oplaadpunten kunnen oplaadpunten zijn in particulier bezit; of voorzieningen die voor het publiek toegankelijk zijn via registratiekaarten of tegen betaling; of oplaadpunten van autodeelconcepten, waartoe derden toegang krijgen via een abonnement; of oplaadpunten op openbare parkeerterreinen. De toegang op niet-discriminerende basis kan verschillende vormen van authenticatie, gebruik en betaling inhouden. Alle publiek toegankelijke oplaadpunten moeten gebruikers van elektrische voertuigen ook een ad-hoc oplaadmogelijkheid bieden zonder dat een contract moet worden gesloten met de betrokken elektriciteitsleverancier of exploitant;
84° /2 raamovereenkomst: een raamovereenkomst, zoals deze in titel VII, Hoofdstuk XV van dit besluit wordt vermeld, in toepassing waarvan een hypothecair krediet wordt toegekend;
```

### flemish-energy-decree-2010 p-9a6a65494f40c0537e8cfd34 (context by lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6)

```text
§ 2. De kredietgever gaat na, voorafgaand aan het afsluiten van de in § 1 vermelde kredietovereenkomst, of het door de aanvrager gevraagde renovatiekrediet in overeenstemming is met de in artikel 7.15.2 vervatte voorwaarden.
```

### flemish-energy-decree-2010 p-75ce0cfb6ec839f869712e6f (cited by lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6)

```text
Nieuwe, niet voor bewoning bestemde gebouwen of parkeergebouwen en bestaande, niet voor bewoning bestemde gebouwen of parkeergebouwen die een ingrijpende renovatie ondergaan, met een parkeerterrein met meer dan tien parkeerplaatsen worden cumulatief voorzien van:
1° minstens twee oplaadpunten voor normaal of hoog vermogen voor een elektrisch voertuig;
2° infrastructuur voor leidingen, of minstens goten voor elektrische kabels, voor minstens één op vier parkeerplaatsen, om de installatie van oplaadpunten voor normaal of hoog vermogen voor elektrische voertuigen in een later stadium mogelijk te maken.
De verplichtingen, vermeld in het eerste lid, gelden als het parkeerterrein zich binnen het gebouw of parkeergebouw bevindt en, in geval van ingrijpende renovaties, de renovatiemaatregelen ook betrekking hebben op het parkeerterrein of de elektrische infrastructuur van het gebouw of parkeergebouw.
De verplichtingen, vermeld in het eerste lid, gelden ook als het een naastgelegen parkeerterrein betreft, en, in het geval van ingrijpende renovaties, renovatiemaatregelen ook betrekking hebben op het parkeerterrein of de elektrische infrastructuur van het parkeerterrein.
```

### flemish-energy-decree-2010 p-844cba53dbdea133390f02c0 (cited by lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6)

```text
Alle niet voor bewoning bestemde gebouwen met meer dan twintig parkeerplaatsen worden uiterlijk op 1 januari 2025 uitgerust met minstens twee oplaadpunten voor normaal of hoog vermogen voor een elektrisch voertuig.
```

### flemish-energy-decree-2010 p-03f4a9f8c00bf95de2f8629b (cited by lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6)

```text
Nieuwe voor bewoning bestemde gebouwen met een parkeerterrein met twee of meer parkeerplaatsen worden voorzien van infrastructuur voor leidingen, of minstens goten voor elektrische kabels, om de installatie van oplaadpunten voor normaal of hoog vermogen voor elektrische voertuigen op elke parkeerplaats in een later stadium mogelijk te maken.
Bestaande, voor bewoning bestemde gebouwen die een ingrijpende renovatie ondergaan, met een parkeerterrein met meer dan tien parkeerplaatsen worden voorzien van infrastructuur voor leidingen, of minstens goten voor elektrische kabels, om de installatie van oplaadpunten voor normaal of hoog vermogen voor elektrische voertuigen op elke parkeerplaats in een later stadium mogelijk te maken.
De verplichting, vermeld in het eerste en tweede lid, geldt als het parkeerterrein zich binnen het gebouw bevindt en, in geval van ingrijpende renovaties, de renovatiemaatregelen betrekking hebben op het parkeerterrein of de elektrische infrastructuur van het gebouw.
De verplichting, vermeld in het eerste en tweede lid, geldt ook als het een naastgelegen parkeerterrein betreft en, in geval van ingrijpende renovaties, de renovatiemaatregelen betrekking hebben op het parkeerterrein of de elektrische infrastructuur van het parkeerterrein.
```

### flemish-energy-decree-2010 p-e1ad48bc3d9da1195f452151 (context by lk-5a3c3dec-2e8e-4137-96a2-5fe6a265caf6)

```text
De verplichtingen, vermeld in artikel 9/1.1.1 en 9/1.1.3, zijn niet van toepassing op gebouwen of parkeergebouwen waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning als vermeld in artikel 4.2.1, 1°, 5° en 6° van de Vlaamse Codex Ruimtelijke ordening van 15 mei 2009, is ingediend voor 11 maart 2021.
```

### flemish-energy-ministerial-decision p-754f4bdbf750c839d3a72d54 (context by lk-637f6531-3db2-4662-a090-058cef92fee8)

```text
[Titel 4/1. Geldigheid van het EPC gemeenschappelijke delen (ing. MB 5 december 2019, art. 10, I: 1 januari 2020)] (... - ...)
```

### flemish-energy-ministerial-decision p-79abd2351bbf64c014721e92 (cited by lk-637f6531-3db2-4662-a090-058cef92fee8)

```text
Artikel 74/3. ( 01/01/2020 - ... )
Het vervangen, bij- of naïsoleren van vensters, deuren en panelen van de privatieve kavels vallen niet onder de ingrepen, vermeld in artikel 9.2.5/1. § 5, 2e lid, 1° van het Energiebesluit van 19 november 2010.
Het EPC gemeenschappelijke delen vervalt ook als volgende technische installaties van het gebouw vervangen of nieuw geplaatst worden:
1° collectieve installaties voor ruimteverwarming;
2° collectieve installaties voor sanitair warm water;
3° collectieve installaties voor koeling;
4° collectieve installaties voor ventilatie;
5° alle fotovoltaïsche panelen en zonnecollectoren.
Dit omvat niet de verlichtingsinstallaties.
```

### flemish-energy-ministerial-decision p-e936582aa231a310c6d86991 (context by lk-637f6531-3db2-4662-a090-058cef92fee8)

```text
Titel 5. Verklaring op erewoord voor verslaggevers, energiedeskundigen type A en [type D (verv. MB 18 juli 2022, art. 3, I: 6 augustus 2022)] (... - ...)
```

### flemish-energy-decree-2010 p-9cd02c0b41add9a15bfb83fd (context by lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
Een eigenaar of de houder van een zakelijk recht die een residentieel gebouw of een residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de nieuwe huurovereenkomst.
De eigenaar of de houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-huurder een geldig energieprestatiecertificaat residentiële gebouwen kunnen voorleggen. Bij het aangaan van een nieuwe huurovereenkomst verstrekt de eigenaar van het gebouw of de gebouweenheid de huurder een kopie van een geldig energieprestatiecertificaat residentiële gebouwen.
```

### flemish-energy-decree-2010 p-b6093259f681a8528336ec55 (cited by lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een notariële overdracht in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan geldt de verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, niet.
Als een notariële overdracht in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan geldt de verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, niet.
De verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, als vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-f336fbbfbc91a41880442467 (context by lk-773117be-ca88-4b57-ad4a-62d99e3176d3)

```text
In de gevallen vermeld in artikel 9.2.3, § 1, derde lid, artikel 9.2.3/1, § 1, derde lid, artikel 9.2.4, derde lid, artikel 9.2.8, § 1, derde lid, artikel 9.2.8/1, § 1, derde lid en artikel 9.2.9, derde lid, bezorgt de eigenaar van een gebouweenheid binnen het appartementsgebouw ook een kopie van het energieprestatiecertificaat gemeenschappelijke delen aan de kandidaat-koper of de kandidaat-huurder.
```

### flemish-vlarebo-2007 p-667a627ee408a6e85ee980a6 (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
Rubriek 16. GASSEN
16.1.
De productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
b)
Overige (dan gasrafinaderijen), met een productiecapaciteit van:
3°
meer dan 100 Nm³/h
B,I
Rubriek 17. GEVAARLIJKE PRODUCTEN
17.2.
Industriële activiteiten en opslagplaatsen met risico's van zware ongevallen (EU-richtlijn 96/82/EG van 9 december 1996 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken) :
17.2.1.
inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]
B
17.2.2.
VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]
B
17.3.
Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten.
Voor de toepassing van deze rubriek worden als "gevaarlijke producten" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM
```

### flemish-vlarebo-2007 p-7b077a657b0a9a711f186c18 (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
17.3.1.
Inrichtingen voor de industriële productie van zeer giftige, giftige, zeer licht ontvlambare, licht ontvlambare, ontplofbare of milieugevaarlijke stoffen met een jaarcapaciteit:
1°
tot en met 10 ton
A
2°
van meer dan 10 ton
B
17.3.2.
Inrichtingen voor de opslag voor zeer giftige, giftige en ontplofbare stoffen met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2°
meer dan 100 kg tot en met 1 ton
A
3°
meer dan 1 ton
B
17.3.3.
Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2°
a)
```

### flemish-vlarebo-2007 p-c738070ec088542e20539abf (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
meer dan 10.000 kg tot en met 50.000 kg wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 1.000 kg tot en met 50.000 kg, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
meer dan 50.000 kg
B
17.3.4.
Opslagplaatsen voor zeer licht ontvlambare en licht ontvlambare vloeistoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2°
a)
bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag
1)
meer dan 1 000 l tot en met 30 000 l wanneer de inrichting volledig is gelegen in een industriegebied
A
2)
meer dan 500 l tot en met 30 000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3)
```

### flemish-vlarebo-2007 p-33fe09129896e671a9323da2 (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
meer dan 30 000 l
B
b)
bij uitsluitend bovengrondse opslag
1)
meer dan 1 000 l tot en met 30 000 l wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 500 l tot en met 30 000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
3)
meer dan 30 000 l
A
17.3.5.
Opslagplaatsen voor ontvlambare vloeistoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2°
a)
meer dan 5 000 l tot en met 100 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag
A
b)
```

### flemish-vlarebo-2007 p-73f4066aabe0c68c1915ab42 (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
A
15.3.
Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.5, met gebruik van meer dan:
1°
10 schouwputten of hefbruggen, wanneer de inrichting volledig is gelegen in een industriegebied
A
2°
4 schouwputten of hefbruggen, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub 1° vermelde industriegebied
A
15.5.
STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN
A
15.6.
Het al dan niet overdekt stallen van geaccidenteerde voertuigen van:
1°
maximaal 25 geaccidenteerde voertuigen
A
2°
meer dan 25 geaccidenteerde voertuigen
B
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-93d6699c-aee8-4ae7-842a-cbe73005e3b0)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```


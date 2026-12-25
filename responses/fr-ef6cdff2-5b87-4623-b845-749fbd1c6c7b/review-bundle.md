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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988

- inputSha256: `c7aacd86dd8b1280f0aeff25ed332a07ae168d403a54e7f8a6816d72819a24ed`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-d625ce3f9b0ea9628688c485 (context), flemish-enforcement-framework-decree-2023/p-85fe6779ec4eab71a7ce8efb (cited), flemish-enforcement-framework-decree-2023/p-a836f2c096ebf9638cc463da (context), flemish-enforcement-framework-decree-2023/p-fa7723ef1ea9db8565432c76 (context), flemish-enforcement-framework-decree-2023/p-1417ddfc7bfa27768abb48a8 (cited), flemish-enforcement-framework-decree-2023/p-bf42ff51af49705fb805ac38 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988","kind":"prohibition","title":"Flemish enforcement decree arts. 65 § 4 and 104, third paragraph: disregarding an administrative security decision of general scope is punished with an administrative fine of EUR 100 to 10,000","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-85fe6779ec4eab71a7ce8efb","quote":"De miskenning van een bestuurlijke beveiligingsbeslissing met algemene strekking wordt ten aanzien van personen die niet in die beveiligingsbeslissing worden geïdentificeerd, gesanctioneerd met de sanctie, vermeld in artikel 104, derde lid, onverminderd de mogelijkheid tot toepassing van bestuursdwang, maar met uitsluiting van de dwangsom."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-85fe6779ec4eab71a7ce8efb","quote":"Hetzelfde geldt voor de in de beveiligingsbeslissing individueel geïdentificeerde adressanten, wanneer hen geen dwangsom werd opgelegd of zolang de hen opgelegde dwangsom niet kan verbeuren met toepassing van artikel 70, § 4."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"}],"actor":{"text":"Persons who are not identified in the security decision; also individually identified addressees on whom no penalty payment was imposed, or as long as the penalty payment imposed on them cannot be forfeited (art. 65 § 4, second paragraph).","evidenceIds":["e1","e2"]},"action":{"text":"Disregarding an administrative security decision of general scope is sanctioned with the administrative fine of art. 104, third paragraph.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e4"]}],"exceptions":[{"text":"For these persons a penalty payment (dwangsom) is excluded; administrative coercion remains possible.","evidenceIds":["e1"]}],"quantities":[{"text":"Administrative fine of EUR 100 to 10,000.","evidenceIds":["e3"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The third paragraph reads the same in the versions before and from 8 September 2026.","Split on 23 December 2026 from lk-346b55f3-7e10-4449-9834-6ef55c25bb11; this record states only disregarding a general security decision (art. 104, third paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-346b55f3-7e10-4449-9834-6ef55c25bb11","evidenceIds":["e1"],"note":"Atomic successor: disregarding a general security decision (art. 104, third paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e5","e4"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of arts. 65 § 4 and 104 stated here. The amendment of art. 104 of 8 September 2026 changes its first paragraph, not the paragraph on art. 65 § 4 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c665e799-5a6b-4af5-bf73-86690e1351ed

- inputSha256: `d95d98307ae1e74d9fde63f60cfcadaf46f2cd25002f4650bd6e358fafa8a263`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-0402eee0215c1255f73822b1 (context), flemish-enforcement-framework-decree-2023/p-feaccd121728408e497a0aa1 (cited), flemish-enforcement-framework-decree-2023/p-f76f722d82328fadfe2d6ec6 (context), flemish-enforcement-framework-decree-2023/p-102835a1671ad89d47152c52 (context), flemish-enforcement-framework-decree-2023/p-26dc31b0dcc1587180bb8435 (cited), flemish-enforcement-framework-decree-2023/p-b2a3c0846e6503b062bcea6b (context), flemish-enforcement-framework-decree-2023-codex/p-d29eca11293b0216de3af282 (context), flemish-enforcement-framework-decree-2023-codex/p-df17013bb5ee4a63d419809e (cited), flemish-enforcement-framework-decree-2023-codex/p-d43417cc12ec4583f9473e5d (context), flemish-enforcement-framework-decree-2023-codex/p-6365e4912d82da346fa2a49d (context), flemish-enforcement-framework-decree-2023-codex/p-6007c346e21592784aaa9ed7 (cited), flemish-enforcement-framework-decree-2023-codex/p-2397bff5169689f7acb93518 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c665e799-5a6b-4af5-bf73-86690e1351ed","kind":"deadline","title":"Fining authority decides within 180 days of notifying prosecution; payment term in the sanction decision between one and twelve months","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-feaccd121728408e497a0aa1","quote":"De beboetingsinstantie beslist binnen honderdtachtig dagen na de kennisgeving, vermeld in artikel 40, § 1"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-feaccd121728408e497a0aa1","quote":"De sanctiebeslissing vermeldt de motieven waarop ze gegrond is, en in voorkomend geval de sancties die worden opgelegd, en de manier waarop verschuldigde bedragen moeten worden voldaan."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-26dc31b0dcc1587180bb8435","quote":"Die termijn mag niet korter zijn dan een maand en niet langer dan twaalf maanden."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-df17013bb5ee4a63d419809e","versionId":"1483321","versionStart":"2023-09-08","quote":"In de sanctiebeslissing wordt een termijn bepaald waarin geldelijke bestuurlijke sancties betaald moeten worden."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-6007c346e21592784aaa9ed7","versionId":"1483330","versionStart":"2023-09-08","quote":"De beboetingsinstantie beslist binnen honderdtachtig dagen na de kennisgeving"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Fining authority.","evidenceIds":["e1"]},"action":{"text":"Decides on the sanction and notifies the prosecuted person (and the undertaking of art. 27 § 3), stating reasons, sanctions and how to pay.","evidenceIds":["e1","e2","e5"]},"timing":[{"text":"Decision within 180 days of the notification of prosecution (art. 40 § 1).","evidenceIds":["e1","e5"]},{"text":"Payment term set in the decision: at least one month, at most twelve months.","evidenceIds":["e3","e4"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-80340dbdbdf3f6437f19e1dce05c8d66. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 32 and 41. Consequence of exceeding 180 days not stated in these passages.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e4","e5","e6","e7"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of arts. 32 and 41 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b

- inputSha256: `ed0c83201da93fb4c65768da6599b8bcb744f10c490724069080d1da166d04ac`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-892428a01b6d0f81f41718f5 (context), flemish-enforcement-framework-decree-2023/p-9ca34ffa82693ec86ad62f08 (cited), flemish-enforcement-framework-decree-2023/p-a8822be21cc6903229e7902d (context), flemish-enforcement-framework-decree-2023-codex/p-e9054c7ab7af7f995a84694d (context), flemish-enforcement-framework-decree-2023-codex/p-ac8a6ee7eda9417c0f118f4d (cited), flemish-enforcement-framework-decree-2023-codex/p-5231b2bf803b03b7369d53c6 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b","kind":"obligation","title":"Supervisors may demand immediate production of documents and data without warning, take free copies, and keep media up to fourteen days","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9ca34ffa82693ec86ad62f08","quote":"Toezichthouders hebben het recht om zonder voorafgaande waarschuwing de onmiddellijke voorlegging te vorderen van alle informatie, documenten en informatiedragers in geschreven, digitale of analoge vorm"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9ca34ffa82693ec86ad62f08","quote":"De voorlegging, vermeld in het eerste lid, gebeurt in een verstaanbare, leesbare en kopieerbare vorm."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9ca34ffa82693ec86ad62f08","quote":"als de bij het toezicht betrokken persoon redelijkerwijze aanvaardbaar maakt dat een voorlegging op het kantoor of op de aangewezen plaats als vermeld in het derde lid, 1° en 2°, niet mogelijk is."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9ca34ffa82693ec86ad62f08","quote":"Toezichthouders kunnen zich kosteloos een kopie laten bezorgen in de vorm die ze vragen of er zelf een kopie van maken."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-ac8a6ee7eda9417c0f118f4d","versionId":"1483303","versionStart":"2023-09-08","quote":"De voormelde periode mag niet langer duren dan veertien dagen, tenzij de toezichthouder voordat die periode is verstreken aan de betrokkenen de bijzondere redenen meedeelt die een langere duur verantwoorden."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9ca34ffa82693ec86ad62f08","quote":"met betrekking tot gereglementeerde, gesubsidieerde of van overheidswege gefinancierde activiteiten of verplichtingen."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Person or company subject to supervision.","evidenceIds":["e1"]},"action":{"text":"Must produce on demand, without prior warning, all information, documents and data carriers on regulated, subsidised or publicly funded activities or obligations, in an intelligible, legible and copyable form.","evidenceIds":["e1","e6","e2"]},"conditions":[{"text":"Production at the supervisor's office, a designated place, or on site; on site if the person shows the other places are not possible.","evidenceIds":["e3"]}],"quantities":[{"text":"Copies free of charge; media kept against receipt for at most 14 days unless special reasons are communicated before expiry.","evidenceIds":["e4","e5"]}],"limitations":["Research package(s) rq-c46ab11bdf880ca1659216c9c4b75a47, rq-80340dbdbdf3f6437f19e1dce05c8d66. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 14 (current Justel; Codex § 3 version 1483303). Flie exports (time records, site registers) should be producible in a legible, copyable form; this does not create a retention duty by itself.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e5","e7","e8"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 14 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb

- inputSha256: `012445cbcff6282dcf872e69f933498201c1e313a717e4b6e1771da886800a23`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-c8035c7a0c613d43de474c11 (context), flemish-enforcement-framework-decree-2023/p-e570d89e0b52a657cfb5da18 (cited), flemish-enforcement-framework-decree-2023/p-cdbf79913782c39f7e1094a7 (context), flemish-enforcement-framework-decree-2023-codex/p-ec2ea3f18b82c5c9a77a8b6f (context), flemish-enforcement-framework-decree-2023-codex/p-aef19cb93ed13c9aaaf0c6ca (cited), flemish-enforcement-framework-decree-2023-codex/p-8faf9a244f5f9b047d9995b7 (cited), flemish-enforcement-framework-decree-2023-codex/p-0d75e7f12248c0f907b02a19 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb","kind":"deadline","title":"Right to impose public restoration measures prescribes five years after the authority learns of the damage and offender, at most twenty years after the facts","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e570d89e0b52a657cfb5da18","quote":"verjaart het recht om publieke herstelmaatregelen op te leggen of te doen leggen na vijf jaar vanaf de dag waarop de herstelinstantie via een proces-verbaal of verslag van vaststelling kennis heeft gekregen van de publieke schade"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e570d89e0b52a657cfb5da18","quote":"Het recht, vermeld in het eerste lid, verjaart in ieder geval twintig jaar nadat het misdrijf, de inbreuk of de normschending is gepleegd."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e570d89e0b52a657cfb5da18","quote":"3° gedurende de termijn, verleend voor de vrijwillige uitvoering van publieke herstelmaatregelen;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-aef19cb93ed13c9aaaf0c6ca","versionId":"1483339","versionStart":"2023-09-08","quote":"kan het recht om publieke herstelmaatregelen op te leggen nooit verjaren voor het verval van de strafvordering of de mogelijkheid om een bestuurlijke sanctie op te leggen."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-8faf9a244f5f9b047d9995b7","versionId":"1483339","versionStart":"2023-09-08","quote":"De overschrijding van de redelijke termijn wordt in de beslissing van de rechter of de bestuurlijke herstelbeslissing vastgesteld."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e570d89e0b52a657cfb5da18","quote":"Behalve als de Vlaamse regelgeving zelf verjaringstermijnen bepaalt"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Restoration authority (herstelinstantie).","evidenceIds":["e1"]},"action":{"text":"Loses the right to impose or claim public restoration measures on prescription.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Sectoral regulation may set its own periods.","evidenceIds":["e6"]},{"text":"Never prescribes before criminal prosecution or the possibility of an administrative sanction lapses.","evidenceIds":["e4"]}],"timing":[{"text":"Five years from knowledge via official report of the damage and the offender's identity; absolute limit twenty years after the facts; suspended during court proceedings, appeals, the voluntary-execution term and the summons term.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Exceeding a reasonable time is recorded in the decision and may lead to cost sharing or a reduced payment.","evidenceIds":["e5"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 50. Transitional application in art. 105 § 3 (separate proposition).","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e4","e5","e7","e8"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 50 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8904653-f842-4890-8fd9-1abacd135f94

- inputSha256: `ff9b879f99356e9778925e30b6633d6cd4b33c98d5773c217d4b9a35b1d1c6e8`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-02aec9e7e2ea257c2fdd7422 (context), flemish-enforcement-framework-decree-2023/p-ac48b72c1e4f465ab5f1dd4d (cited), flemish-enforcement-framework-decree-2023/p-7b62e1bf8a44159b9c5936a4 (cited), flemish-enforcement-framework-decree-2023/p-5fa5d28cb73fab6d2b8189da (cited), flemish-enforcement-framework-decree-2023/p-9eac8c9d1cbb7d285ff252fc (cited), flemish-enforcement-framework-decree-2023/p-d625ce3f9b0ea9628688c485 (context), flemish-enforcement-framework-decree-2023-codex/p-08380ff2ac34caa1507df1e4 (context), flemish-enforcement-framework-decree-2023-codex/p-3e6d8566434fd9247527c89d (cited), flemish-enforcement-framework-decree-2023-codex/p-04bd25f2032d877f61b04b31 (context), flemish-enforcement-second-implementation-decree-2026/p-bb2b191c47812d7059e5047f (context), flemish-enforcement-second-implementation-decree-2026/p-75636d087e62fe55d9bdc559 (cited), flemish-enforcement-second-implementation-decree-2026/p-df4e6a0d241bf603e0a566a2 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8904653-f842-4890-8fd9-1abacd135f94","kind":"obligation","title":"Security measures: supervisors and restoration authorities may order acts to stop, ban use, close businesses or seize goods, proportionately; sealing protected by penalties","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-ac48b72c1e4f465ab5f1dd4d","quote":"Voor de volgende doeleinden kunnen toezichthouders en herstelinstanties beveiligingsmaatregelen opleggen aan rechtsonderhorigen:"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-ac48b72c1e4f465ab5f1dd4d","quote":"1° de uitvoering of de staking van handelingen;"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-ac48b72c1e4f465ab5f1dd4d","quote":"4° de volledige of gedeeltelijke sluiting van bedrijven, inrichtingen en instellingen;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-ac48b72c1e4f465ab5f1dd4d","quote":"Een beveiligingsmaatregel mag geen onevenredige schade toebrengen aan de belangen van de overtreder of derden."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-7b62e1bf8a44159b9c5936a4","quote":"kunnen toezichthouders en herstelinstanties de toegang tot gebouwen, lokalen of terreinen, vervoermiddelen, werktuigen of materiaal verzegelen."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-7b62e1bf8a44159b9c5936a4","quote":"Een verzegeling doorbreken of de voorwaarden schenden die verbonden zijn aan de opheffing ervan, wordt gesanctioneerd met de sanctie, vermeld in artikel 104, tweede lid"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-5fa5d28cb73fab6d2b8189da","quote":"Art. 63 TOEKOMSTIG RECHT."},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9eac8c9d1cbb7d285ff252fc","quote":"(1)<DVR 2026-06-05/07, art. 77, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-3e6d8566434fd9247527c89d","versionId":"1544795","versionStart":"2026-09-08","quote":"3° het verbod op of beperkingen aan het gebruik van roerende en onroerende goederen;"},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-ac48b72c1e4f465ab5f1dd4d","quote":"1° misdrijven of inbreuken of het voortzetten ervan voorkomen;"},{"id":"e11","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-75636d087e62fe55d9bdc559","versionId":"1544548","versionStart":"2026-09-08","quote":"Dit decreet treedt in werking op 8 september 2026, met uitzondering van:"},{"id":"e12","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Supervisors and restoration authorities; addressees (rechtsonderhorigen).","evidenceIds":["e1"]},"action":{"text":"May impose security measures to prevent offences or their continuation, prevent norm violations causing public losses, or stop losses growing, such as ordering or stopping acts, banning use of goods, or closing undertakings.","evidenceIds":["e1","e10","e2","e9","e3"]},"conditions":[{"text":"Measures must be proportionate and may not cause disproportionate harm to the offender or third parties.","evidenceIds":["e4"]}],"exceptions":[{"text":"Breaking a seal on buildings, sites, vehicles, tools or material, or breaching conditions of its lifting, is sanctioned under art. 104, second paragraph.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The 2026 amendment of art. 63 (in force 8 September 2026) only changes the release of protected animals (§ 2, 9°).","evidenceIds":["e7","e8"]}],"limitations":["Research package(s) rq-6bbccecc1b253002cb5175f4b72d7b49, rq-58bd8f6fb4582a80ba4490a0b73a7a02. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 63, current and future versions. For a contractor: a supervisor could order works on a site to stop or seal equipment; Flie should record such an order as an external event, not decide it.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e8","e9","e11","e12"],"note":"Latest start of the parts stated: the amended § 2 in art. 63 of the Flemish framework decree on enforcement. Inserted or amended by art. 77 of the decree of 5 June 2026, which art. 87 of that decree starts on 8 September 2026. The other parts may have applied in earlier wording since 8 September 2023. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-db838fb0-2e22-4568-9299-9f87b45c3612

- inputSha256: `2e713f4ba8eb1841d1631529d5ee94f7b8977cea9b7679d601162a6097504eec`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-a52a327e2e055e740903b4bb (context), flemish-enforcement-framework-decree-2023/p-4afd6041582b60248bdea64e (cited), flemish-enforcement-framework-decree-2023/p-f744e31c03d8860b622c3226 (cited), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-50f3a7d49dc7727cdbf7cc31 (context), flemish-enforcement-second-implementation-decree-2026/p-bb2b191c47812d7059e5047f (context), flemish-enforcement-second-implementation-decree-2026/p-75636d087e62fe55d9bdc559 (cited), flemish-enforcement-second-implementation-decree-2026/p-df4e6a0d241bf603e0a566a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db838fb0-2e22-4568-9299-9f87b45c3612","kind":"obligation","title":"Flemish enforcement decree art. 85 § 1: summonses seeking public restoration measures with direct impact on real estate are transcribed on pain of inadmissibility; notifications and settlements within sixty days","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"1° kennisgevingen als vermeld in artikel 53 en 57;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"2° herstelschikkingen."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-f744e31c03d8860b622c3226","quote":"[1 3° leiden tot het gedogen van een aan een onroerend goed verbonden onregelmatigheid in de zin van artikel 70, § 7]1."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-f744e31c03d8860b622c3226","quote":"(1)<DVR 2026-06-05/07, art. 83, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81."},{"id":"e12","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister."},{"id":"e13","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-75636d087e62fe55d9bdc559","versionId":"1544548","versionStart":"2026-09-08","quote":"Dit decreet treedt in werking op 8 september 2026, met uitzondering van:"}],"actor":{"text":"Not named in the text; it concerns whoever brings the claim, and the restoration authority for notifications and settlements.","evidenceIds":["e1","e2"]},"action":{"text":"Summonses and other documents starting proceedings that seek public restoration measures with direct impact on specific real estate, or on real rights in it, are transcribed under art. 84 of the Mortgage Act of 16 December 1851, on pain of inadmissibility. Notifications under arts. 53 and 57 and restoration settlements with such impact are transcribed too.","evidenceIds":["e3","e1","e2","e4","e5"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e6"]},{"text":"Direct impact means that the intended or imposed measures require works that in principle need a permit or authorisation under Flemish regulation, or require stopping or changing an activity tied to the property that in principle needs one; from 8 September 2026 also that they lead to tolerating an irregularity tied to the property within the meaning of art. 70 § 7.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Transcription is not required if the document is already in the register of measures of art. 81. The duty of the notary to draw up a separate deed (§ 4) then remains.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Notifications and settlements: within sixty days of their date.","evidenceIds":["e2"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The actor for the transcription is an inference; the text is passive.","Split on 23 December 2026 from lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f; this record states only transcription in the mortgage register (art. 85 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f","evidenceIds":["e3"],"note":"Atomic successor: transcription in the mortgage register (art. 85 § 1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e10","e13","e6"],"note":"Latest start of the parts stated: item 3° of § 1 in art. 85 of the Flemish framework decree on enforcement. Inserted or amended by art. 83 of the decree of 5 June 2026, which art. 87 of that decree starts on 8 September 2026. The other parts may have applied in earlier wording since 8 September 2023. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dce89627-61e6-4b75-b64c-019aafa4a6df

- inputSha256: `6f259f83c393a324edca74e3019855f9992fcfa8b018dc09dc6a8085f03b3df7`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-9cc9a712f4f16301b1e272c8 (context), flemish-enforcement-framework-decree-2023/p-b6c13d3085cf315cb2af75c2 (cited), flemish-enforcement-framework-decree-2023/p-f9b34f44fb0925d83e8013a0 (cited), flemish-enforcement-framework-decree-2023/p-1a0a766df7575eab3a9f3d99 (cited), flemish-enforcement-framework-decree-2023/p-a52a327e2e055e740903b4bb (context), flemish-enforcement-framework-decree-2023-codex/p-53e45cb423305cf1d3df3359 (context), flemish-enforcement-framework-decree-2023-codex/p-2d27a25587bbb863199c3194 (cited), flemish-enforcement-framework-decree-2023-codex/p-59263dca5ee0826c736c3dd8 (context), flemish-enforcement-framework-decree-2023-codex/p-698ebd4718994de732972228 (context), flemish-enforcement-framework-decree-2023-codex/p-249c9a38e80f9c6ad10931bc (cited), flemish-enforcement-framework-decree-2023-codex/p-73c6c9550759491491afee16 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dce89627-61e6-4b75-b64c-019aafa4a6df","kind":"reference","title":"Register of restoration and security measures: who may consult it, and notaries and estate agents must check it before property transfers","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-b6c13d3085cf315cb2af75c2","quote":"houdt een register bij over de gerechtelijke en de bestuurlijke publieke herstel- en beveiligingsmaatregelen."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-b6c13d3085cf315cb2af75c2","quote":"De gegevens, vermeld in het eerste lid, kunnen pas worden verwerkt nadat een gegevensbeschermingseffectbeoordeling"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-f9b34f44fb0925d83e8013a0","quote":"1° de beschrijving in tijd, ruimte en materialiteit van de te voorkomen of te herstellen publieke schade of misdrijven, inbreuken en normschendingen;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1a0a766df7575eab3a9f3d99","quote":"De natuurlijke personen en rechtspersonen, vermeld in artikel 82, eerste lid, 2° en 3°, hebben elektronisch of bij uittreksel toegang tot de gegevens die op hen betrekking hebben."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1a0a766df7575eab3a9f3d99","quote":"De instrumenterende ambtenaar die belast is met de overdracht van een onroerend goed of de zakelijke rechten die daaraan verbonden zijn, raadpleegt het maatregelenregister"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1a0a766df7575eab3a9f3d99","quote":"De vastgoedmakelaar die belast is met de overdracht van een onroerend goed of de zakelijke rechten die daaraan verbonden zijn, raadpleegt het maatregelenregister"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-2d27a25587bbb863199c3194","versionId":"1507242","versionStart":"2024-06-27","quote":"3° om na te gaan of voldaan is aan de voorwaarden voor het toekennen of het behoud van toelatingen, vergunningen, erkenningen, premies en toelagen;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-249c9a38e80f9c6ad10931bc","versionId":"1483371","versionStart":"2023-09-08","quote":"2° de identificatiegegevens, vermeld in artikel 78, §1, 1°, van de personen aan wie publieke herstelmaatregelen en beveiligingsmaatregelen zijn opgelegd;"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1a0a766df7575eab3a9f3d99","quote":"(1)<DVR 2025-12-19/56, art. 71, 005; Inwerkingtreding : 01-01-2026>"},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Justice and Enforcement entity keeping the measures register; notaries and estate agents handling property transfers.","evidenceIds":["e1","e5","e6"]},"action":{"text":"The register combines data from supervisors, restoration authorities and the prosecutor on judicial and administrative restoration and security measures; notaries and estate agents consult it for the property being transferred.","evidenceIds":["e1","e3","e5","e6","e8"]},"conditions":[{"text":"Processing only after a data protection impact assessment; information used among others to check conditions for permits, recognitions, premiums and subsidies.","evidenceIds":["e2","e7"]},{"text":"Persons on whom measures were imposed have electronic or extract access to their own data.","evidenceIds":["e4"]}],"timing":[{"text":"Paragraph 6 amendments (fee for notaries and agents) in force 1 January 2026 per footnote.","evidenceIds":["e9"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f, rq-bd59536a23915fc452b179c4719fec67, rq-58bd8f6fb4582a80ba4490a0b73a7a02. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 81-83 (Codex art. 81 version 1507242 from 27 June 2024). Relevant to construction companies because recorded measures can affect permits and premiums (art. 81, 3°). Applies where the Government declared arts. 77-83 applicable.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e9","e10"],"note":"Latest start of the parts stated: art. 83 of the Flemish framework decree on enforcement as amended with effect from 1 January 2026 (Justel note 1). Art. 81 dates from 27 June 2024 and art. 82 from 8 September 2023. A later addition to art. 83 § 6 (12 June 2026) is not stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8

- inputSha256: `bb3a1b904b391a2f51b0bc99bec6644e15f0dcea95dc8ae0c0454534a9508869`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-153dc4a2bf5bd97d17eff0ad (context), flemish-enforcement-framework-decree-2023/p-c409109f89f873365f370b4f (cited), flemish-enforcement-framework-decree-2023/p-b8efa176eae430aed70b1162 (context), flemish-enforcement-framework-decree-2023-codex/p-db5637a64377a605421303c0 (context), flemish-enforcement-framework-decree-2023-codex/p-04499be702ffb974fdab8be9 (cited), flemish-enforcement-framework-decree-2023-codex/p-7b18a39424bc4de9d048f808 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8","kind":"deadline","title":"Administrative sanction register holds identity and decision data, deleted after ten years (offences) or six years (infringements)","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c409109f89f873365f370b4f","quote":"1° het rijksregisternummer, BIS-nummer, ondernemingsnummer of buitenlands btw-nummer van de natuurlijke personen en rechtspersonen die het voorwerp uitmaken van de bestuurlijke sanctie"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c409109f89f873365f370b4f","quote":"De gegevens, vermeld in paragraaf 1, worden na respectievelijk tien of zes jaar geschrapt uit het sanctieregister, al naargelang ze betrekking hebben op misdrijven of inbreuken."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c409109f89f873365f370b4f","quote":"2° de datum waarop de bestuurlijke sancties of de beslissing om geen bestuurlijke sancties op te leggen definitief zijn geworden;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-04499be702ffb974fdab8be9","versionId":"1483367","versionStart":"2023-09-08","quote":"6° de definitieve bestuurlijke sancties of de definitieve beslissing om geen bestuurlijke sancties op te leggen"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Entity keeping the administrative sanction register (art. 77).","evidenceIds":["e1"]},"action":{"text":"Records identification data (national register, BIS or enterprise number), facts, decisions, paid settlements and final sanctions of sanctioned persons and companies.","evidenceIds":["e1","e4"]},"timing":[{"text":"Deleted after ten years (offences) or six years (infringements), counted from timely full payment, the sanction becoming final, or the decision date.","evidenceIds":["e2","e3"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 78. Applies only where the Government has declared arts. 77-83 applicable (art. 3). Flie should not mirror this register.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e4","e5","e6"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 78 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e20dc300-d250-4af5-a823-ba43df539275

- inputSha256: `974152ab6f80c3d6891eeb2bea19675afef7bea9c6426b573066af5200071881`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-1fae33ab16f12c10bd0a8cea (context), flemish-enforcement-framework-decree-2023/p-0268b2570f9996d0d2bef281 (cited), flemish-enforcement-framework-decree-2023/p-8e419c3fb1e80c89859504f9 (context), flemish-enforcement-framework-decree-2023-codex/p-70cc502af207922e2076ae7a (context), flemish-enforcement-framework-decree-2023-codex/p-53ccec6cd3371ef3712fcc15 (cited), flemish-enforcement-framework-decree-2023-codex/p-30da241a574e62106a7018b5 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e20dc300-d250-4af5-a823-ba43df539275","kind":"financial","title":"Enforcement proceeds go to the collecting authority and are earmarked for enforcement or the protected public interest","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0268b2570f9996d0d2bef281","quote":"komen toe aan de overheid namens wie ze worden geïnd, en zijn voorbestemd voor de financiering van handhavingsopdrachten"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-53ccec6cd3371ef3712fcc15","versionId":"1483362","versionStart":"2023-09-08","quote":"kan de Vlaamse Regering bepalen dat de opbrengsten worden verdeeld tussen de Vlaamse overheid en de gemeenten"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Authority on whose behalf proceeds are collected; Flemish Government.","evidenceIds":["e1"]},"action":{"text":"Receives enforcement proceeds earmarked for enforcement or actions supporting the protected public interest; the Government may divide them between the Flemish authorities and municipalities.","evidenceIds":["e1","e2"]},"limitations":["Research package(s) rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 73. No direct duty for companies.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e2","e3","e4"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 73 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3

- inputSha256: `a960ebb8eeb5bb840b0996571b7e185c6cf511172c8e834f291310d8e4a4772c`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-1d5a1edd30f4ecaeb5dc2623 (context), flemish-enforcement-framework-decree-2023/p-7f0a619bb50f8dcda2028885 (cited), flemish-enforcement-framework-decree-2023/p-9409be76f8dfa264042c345e (context), flemish-enforcement-framework-decree-2023-codex/p-81bd63bc53a95883300d20fa (context), flemish-enforcement-framework-decree-2023-codex/p-3e2d541b09682c2b3711e269 (cited), flemish-enforcement-framework-decree-2023-codex/p-3944bde137eb7ebce3d050bb (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3","kind":"obligation","title":"Offender without Belgian residence or seat must consign the administrative fine or have goods retained","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-7f0a619bb50f8dcda2028885","quote":"Als noch de overtreder, noch de onderneming, vermeld in artikel 27, § 3, een woonplaats, vaste verblijfplaats of maatschappelijke zetel heeft in België en als ze niet instemmen met de onmiddellijke inning van de bestuurlijke geldboete, wordt het bedrag van de bestuurlijke geldboete verplicht in consignatie gegeven."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-7f0a619bb50f8dcda2028885","quote":"op kosten en risico van de overtreder worden ingehouden tot het bedrag van de bestuurlijke geldboete in consignatie is gegeven"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-3e2d541b09682c2b3711e269","versionId":"1483377","versionStart":"2023-09-08","quote":"Tot teruggave wordt ook overgegaan als binnen het jaar na de consignatie of de inhouding geen vervolging is ingesteld."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-7f0a619bb50f8dcda2028885","quote":"kunnen de ingehouden zaken worden verkocht tot voldoening van de openstaande schuld."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Offender and undertaking (art. 27 § 3) without residence or registered seat in Belgium, e.g. a foreign subcontractor.","evidenceIds":["e1"]},"action":{"text":"Must consign the amount of the administrative fine if they do not agree to immediate collection; otherwise goods used in or resulting from the violation may be retained at their cost and risk.","evidenceIds":["e1","e2"]},"timing":[{"text":"Returned after the final decision once all sums are paid, or if no prosecution is started within one year; retained goods may be sold if sums are unpaid within the payment term.","evidenceIds":["e3","e4"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 88. Relevant to foreign posted-worker employers on Flemish sites under regulation brought under the decree.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e3","e5","e6"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 88 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c05c33b8-a757-44e0-9943-e71a29498783

- inputSha256: `7ea635dd99e249d327ce23359581fea307c7e1009768da850990690ca9223009`
- dependencyDigests: `{}`
- passages: flemish-foreign-workers-government-decree-2018/p-4e568b408c48fab39d8b1c2f (context), flemish-foreign-workers-government-decree-2018/p-8e90c180a004a4840f519b10 (cited), flemish-foreign-workers-government-decree-2018/p-69318745dae7d7d0fe90343d (context), foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (context), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (cited), foreign-workers-act-1999-recopy-2026-12/p-43e9714899f677a406998571 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c05c33b8-a757-44e0-9943-e71a29498783","kind":"exception","title":"Work authorisation may be granted although the worker entered Belgium before the employer obtained it, for listed categories meeting residence conditions","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-8e90c180a004a4840f519b10","versionId":"1499762","versionStart":"2024-05-01","quote":"kan de toelating tot arbeid van bepaalde duur in de volgende gevallen worden toegekend als de werknemer in België is binnengekomen voor de werkgever de toelating tot arbeid heeft verkregen en als de werknemer voldoet aan de verblijfsvoorwaarden, vermeld in artikel 61/25-2, §2, van de wet van 15 december 1980:"},{"id":"e2","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-8e90c180a004a4840f519b10","versionId":"1499762","versionStart":"2024-05-01","quote":"1° voor de tewerkstelling van de buitenlandse onderdanen, vermeld in artikel 17, met uitzondering van de personen, vermeld in punt 7°"},{"id":"e3","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-8e90c180a004a4840f519b10","versionId":"1499762","versionStart":"2024-05-01","quote":"2° voor de tewerkstelling van de buitenlandse onderdanen die het statuut van langdurig ingezeten onderdanen in een andere lidstaat van de Europese Unie hebben verkregen"},{"id":"e4","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-8e90c180a004a4840f519b10","versionId":"1499762","versionStart":"2024-05-01","quote":"3° voor de tewerkstelling van de buitenlandse onderdanen, vermeld in artikel 18, §2."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen."}],"actor":{"text":"Employer applying for a fixed-duration work authorisation for a third-country national already in Belgium.","evidenceIds":["e1"]},"action":{"text":"May obtain the authorisation despite the general rule that it is refused when the worker entered Belgium before the permit, for: art. 17 categories (except intra-corporate transferees of 7°), EU long-term residents of another member state, and art. 18, §2 workers.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The worker meets the residence conditions of art. 61/25-2, §2 of the Act of 15 December 1980 (or the specific conditions listed for Blue Card, researchers, trainees and volunteers).","evidenceIds":["e1"]}],"limitations":["Research package rq-a222e851e38b9ee0c3ab1e38a87cf88b; Flemish government decree of 7 December 2018 implementing the Act of 30 April 1999 on the employment of foreign workers (Codex Vlaanderen consolidated), art. 7 (version 1499762 from 1 May 2024), applying Act of 30 April 1999, art. 4, §2, second paragraph.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","Residence conditions under the Act of 15 December 1980 were not read. What art. 18, §2 covers after the November 2025 reform was not checked.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the version of art. 7 of the Flemish Government decree of 7 December 2018 in the Flemish Codex: 1 May 2024. Arts. 17 and 18 to which it refers have later versions, so the groups covered may have changed since. Art. 4 § 2 of the Act of 30 April 1999 is older. The amending decree was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e1dea417-f7eb-4511-8966-3bda6eb29531

- inputSha256: `23bf1ee4efd0da375e8cedb827b1527e38ae89c45a624fd920aad6d07c18d898`
- dependencyDigests: `{}`
- passages: flemish-social-supervision-amendment-decree-2023-10-27/p-34b79d2606ed83d6a7980276 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-89e1152178f729ecb31a4f58 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-de38a4d0d3533de2f8b82aef (context), flemish-social-supervision-amendment-decree-2023-10-27/p-5d47db544ebe04a847de76b4 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-324d13e7703b5f0db58a4c7b (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-a590e0d7f906c0b1f3c9b8d8 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-fa1d542ac38580a180ce8b8c (context), flemish-social-supervision-amendment-decree-2023-10-27/p-c607e6fe65e626959511db39 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-9f4c27cd412b82bfefc07df0 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-8095ef04504b79054e1ff000 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-4850a00d0dfa9caa77eaaab2 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-386eb0535ffd1a70e846ea91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1dea417-f7eb-4511-8966-3bda6eb29531","kind":"obligation","title":"Decree of 27 October 2023, arts. 9 to 12: personal data processed and exchanged for the Flemish transition premium for job seekers becoming self-employed","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-89e1152178f729ecb31a4f58","quote":"Art. 9. In het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren wordt een hoofdstuk 3/1 ingevoegd, dat luidt als volgt:"},{"id":"e2","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-5d47db544ebe04a847de76b4","quote":"\"Art. 6/2. De volgende categorieën van persoonsgegevens worden in het kader van de toekenning van de transitiepremie verwerkt:"},{"id":"e3","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-5d47db544ebe04a847de76b4","quote":"In het kader van rapportering worden de persoonlijke kenmerken van de zelfstandige in hoofdberoep verwerkt.\"."},{"id":"e4","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-324d13e7703b5f0db58a4c7b","quote":"De persoonsgegevens, vermeld in het eerste lid, worden uitgewisseld met tussenkomst van de bevoegde dienstenintegrator als dat van toepassing is."},{"id":"e5","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-324d13e7703b5f0db58a4c7b","quote":"wisselt de verwerkingsverantwoordelijke, vermeld in artikel 6/1 van dit decreet, de volgende persoonsgegevens uit met de volgende instanties:"},{"id":"e6","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-c607e6fe65e626959511db39","quote":"Inwerkingtreding : 10 december 2023"},{"id":"e7","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-4850a00d0dfa9caa77eaaab2","quote":"Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt."}],"actor":{"text":"The controller of the transition premium under the decree of 22 December 2017 (art. 6/1).","evidenceIds":["e5"]},"action":{"text":"Processes listed categories of personal data (identification, KBO data, start date, VDAB registration, benefit entitlement, pre-starter certificate, social insurance fund affiliation, account number, job bonus, de minimis statement, tax sheet) and exchanges data with the National Register, RSVZ, KBO and FPS Finance, through the service integrator where applicable.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Research package rq-38bd92f62c2853583c78ea399cb65086; Flemish decree of 27 October 2023 amending the Act of 30 April 1999, the social supervision decree of 30 April 2004 and other decrees (Vlaamse Codex HTML of the published text, Belgisch Staatsblad 30 November 2023), arts. 9, 11 and 12 (arts. 10 and 13 not read).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","Not construction-relevant; recorded for completeness of the package.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-social-supervision-amendment-decree-2023-10-27 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-10","evidenceIds":["e6","e7"],"note":"General start of the Flemish decree of 27 October 2023 (Justel header). Its art. 15 postpones only arts. 6, 8, 2° and 14, not the articles stated here, which amend the decree of 22 December 2017 on the transition premium."},"applicationUntil":{"status":"UNKNOWN","note":"The current text of the decree of 22 December 2017 on the premium is not archived, so a later change or repeal was not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-62202648-cc2e-4024-94cc-35450cd1fa71

- inputSha256: `2289d17a24c1020f0ca2fc84bd38dd403e19fe4af6cb53c50f2b3dbc1bf731a5`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-dc104e71360a1e7ffa923aad (context), flemish-traffic-regulation-government-decree-2024-07-19/p-360967cf9e5ae311a35c9a7a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-1657207a17d5bc7540b1eeff (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-f0f2cf87c1dd2beaea7b65b8 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62202648-cc2e-4024-94cc-35450cd1fa71","kind":"obligation","title":"Flemish traffic regulation arts. 36-37 (from 1 June 2027): a load projecting more than one metre behind the vehicle is signalled by a 0.50 m square board with red and white stripes; when the vehicle must be lit, the board is completed with a rear-facing red light and an orange reflector on each side, between 0.40 m and 1.60 m above the ground; on a vehicle that must have side reflectors under the 1968 technical decree, extra orange side reflectors are fitted on the load where the distance to the rearmost vehicle reflector exceeds three metres (never more than three metres between reflectors), and loads projecting sideways more than 0.40 m beyond the outer edge of the position lamp are marked with white (front) and red (rear) outline lamps and reflectors","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-360967cf9e5ae311a35c9a7a","quote":"Als de voertuigen niet verlicht hoeven te zijn, worden de ladingen die meer dan één meter buiten de achterkant van het voertuig uitsteken, gesignaleerd door een vierkant bord."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-360967cf9e5ae311a35c9a7a","quote":"Het bord, vermeld in het eerste lid, heeft een zijde van 0,50 meter en is in afwisselende rode en witte strepen van ongeveer 75 mm breed geschilderd."},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-1657207a17d5bc7540b1eeff","quote":"uitsteken, gesignaleerd door het bord, vermeld in artikel 36, dat is aangevuld met een naar achteren gericht rood licht en een oranje reflector aan elke zijkant."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-1657207a17d5bc7540b1eeff","quote":"Het hoogste punt van het lichtdoorlatende of lichtweerkaatsende gedeelte van de middelen die wordt gebruikt om het achtereinde van een lading te signaleren, bevindt zich op maximaal 1,60 meter boven de grond. Het laagste punt ervan bevindt zich op minstens 0,40 meter boven de grond."},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-1657207a17d5bc7540b1eeff","quote":"In geen geval is de afstand tussen de buitenranden van twee opeenvolgende reflectoren groter dan drie meter."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-1657207a17d5bc7540b1eeff","quote":"De omtreklichten en reflectoren, vermeld in het eerste lid, die aan de voorzijde zichtbaar zijn, zijn wit. De omtreklichten en reflectoren, vermeld in het eerste lid, die aan de achterzijde zichtbaar zijn, zijn rood."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-1657207a17d5bc7540b1eeff","quote":"Bij een voertuig dat krachtens het koninklijk besluit van 15 maart 1968 zijreflectoren moet hebben, worden naast die zijreflectoren bijkomend een of meer oranje zijreflectoren op de lading aangebracht, als de afstand tussen de buitenrand van de reflector die de grootste uitsteek van de lading signaleert en de buitenrand van de achterste reflector van het voertuig, groter is dan drie meter."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-1657207a17d5bc7540b1eeff","quote":"Als het voertuig verlicht moet zijn, worden de ladingen die zodanig buiten de zijkant van het voertuig komen dat hun uiterste zijkant zich op meer dan 0,40 meter van de buitenrand van het lichtdoorlatende gedeelte van het standlicht bevindt, door omtreklichten en reflectoren gesignaleerd."},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Drivers of vehicles carrying loads that project behind or beside the vehicle (for example ladders, beams or pipes).","evidenceIds":["e1","e3"]},"action":{"text":"Signal the projecting load with the striped board and, when lights are required, with a red light, orange reflectors and outline lamps as prescribed.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"The rear marking is needed when the load projects more than one metre behind the vehicle.","evidenceIds":["e1","e3"]},{"text":"The extra orange side reflectors on the load are compulsory only for a vehicle that must have side reflectors under the royal decree of 15 March 1968, where the reflector marking the greatest projection is more than three metres from the vehicle's rearmost reflector; on other vehicles they are allowed (art. 37 § 3).","evidenceIds":["e7"]},{"text":"Outline lamps and reflectors are needed when the vehicle must be lit and the load's outer side lies more than 0.40 m beyond the outer edge of the light-emitting part of the position lamp.","evidenceIds":["e8"]}],"quantities":[{"text":"Board 0.50 m square, stripes about 75 mm; light-emitting or reflecting parts between 0.40 m and 1.60 m above the ground; at most three metres between reflectors.","evidenceIds":["e2","e4","e5"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Art. 36 (not in the assigned batch) was read for the board's description. The side-projection threshold (more than 0.40 m from the outer edge of the position lamp) is in art. 37 § 4, first sentence, now quoted.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-traffic-regulation-government-decree-2024-07-19 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e9"],"note":"Future rule: art. 62 of the Flemish Government decree of 19 July 2024 starts the decree on 1 June 2027, as changed by art. 1 of the decree of 26 June 2026. The federal traffic rules that apply until then are not covered by this record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73cc1887-2b36-4aa1-83f7-616937fe4513

- inputSha256: `22f917d93029a7ccec69eae4cf205aab60f416dd24e78b0ee24c9f7146606e3c`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-ec423a4ba8dc35193e783f2f (context), flemish-traffic-regulation-government-decree-2024-07-19/p-5d7ccbbff038e5d5eb07968c (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-865c310471f0c3e17b9c9491 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-b690267f015722dd8a3ea2db (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-dc104e71360a1e7ffa923aad (context), flemish-traffic-regulation-government-decree-2024-07-19/p-dea17de37332e2a51b18339c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73cc1887-2b36-4aa1-83f7-616937fe4513","kind":"threshold","title":"Flemish traffic regulation arts. 32-34 (from 1 June 2027): with the load centred, its width may not exceed 2.55 m for a car or its trailer (2.6 m where the vehicle is 2.6 m wide under the 1968 technical decree); load height is at most 4 m from the ground; the load never projects in front of the vehicle (with narrow exceptions), and projects at most 1 m behind it, or 0.40 m from the rear protection device for containers, skips and swap bodies on N and O vehicles, 3 m for long indivisible pieces and 1.50 m for a truck-mounted forklift meeting the stated conditions; road-network maintenance vehicles may be exempt (art. 47)","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-5d7ccbbff038e5d5eb07968c","quote":"auto, bespannen voertuig of hun aanhangwagen: 2,55 meter of 2,6 meter, als het voertuig conform het koninklijk besluit van 15 maart 1968 een breedte heeft van 2,6 meter;"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-865c310471f0c3e17b9c9491","quote":"De hoogte van de lading van een voertuig, gemeten vanaf de grond, bedraagt maximaal 4 meter."},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b690267f015722dd8a3ea2db","quote":"In geen geval steekt de lading vooraan uit buiten de voorkant van het voertuig, of als het een bespannen voertuig is, buiten de kop van het gespan."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b690267f015722dd8a3ea2db","quote":"De horizontale afstand tussen het achterste gedeelte van de uitstekende lading en de achterkant van het voertuig bedraagt maximaal 1 meter."},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b690267f015722dd8a3ea2db","quote":"maximaal 0,40 meter, als de lading bij voertuigen van categorie N en O bestaat uit een container, afzetcontainer of wissellaadbak;"},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b690267f015722dd8a3ea2db","quote":"tussen het achterste gedeelte van de uitstekende lading en de achterkant van het voertuig maximaal 3 meter, als het voertuig geladen is met lange ondeelbare stukken;"},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b690267f015722dd8a3ea2db","quote":"maximaal 1,50 meter, als de lading bestaat uit een meeneemheftruck die is bevestigd aan de achterkant van een voertuig van categorie N of O, op voorwaarde dat de afstand tussen de onderkant van de achterste rand van de meeneemheftruck en het wegdek niet meer dan 65 cm bedraagt en die achterste rand voldoende stevigheid biedt om te fungeren als stootbalk."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b690267f015722dd8a3ea2db","quote":"In het tweede lid, 2°, wordt verstaan onder lange ondeelbare stukken: een lading die, om ze over de weg te vervoeren, niet kan worden opgedeeld in meerdere ladingen zonder belangrijke kosten of schaderisico's en die ten gevolge haar lengte niet vervoerd kan worden met een voertuig dat op het vlak van lengte voldoet aan het technisch reglement."},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b690267f015722dd8a3ea2db","quote":"De horizontale afstand wordt gemeten zonder rekening te houden met het gedeelte van de uitstekende lading dat zich op minder dan 0,55 meter en meer dan 2 meter van de grond bevindt."},{"id":"e10","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b690267f015722dd8a3ea2db","quote":"De afwijkingen, vermeld in het tweede lid, doen geen afbreuk aan de verplichtingen uit andere regelgeving, namelijk op het vlak van het respecteren van de aslasten en de verdeling van de massa over het voertuig."},{"id":"e11","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-0b92dc41e6055b2e204862a2","quote":"Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig."},{"id":"e12","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Drivers of cars, vans, trucks and trailers carrying construction materials, containers or long pieces.","evidenceIds":["e1","e2"]},"action":{"text":"Keep the load within the maximum width, height and front and rear projection.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Long indivisible pieces: a load that cannot be split without significant cost or risk of damage and, because of its length, cannot be carried on a vehicle that meets the length rules.","evidenceIds":["e8"]},{"text":"The rear distance is measured ignoring the part of the projecting load less than 0.55 m or more than 2 m above the ground.","evidenceIds":["e9"]}],"exceptions":[{"text":"Containers, skips and swap bodies on N and O vehicles: 0.40 m; long indivisible pieces: 3 m; truck-mounted forklift on N or O vehicles: 1.50 m if its lower rear edge is at most 65 cm above the road and strong enough to act as a bumper.","evidenceIds":["e5","e6","e7"]},{"text":"The derogations do not affect axle-load and mass-distribution rules.","evidenceIds":["e10"]},{"text":"Road-network supervision, inspection and maintenance vehicles may be exempt where incompatible with their nature or use.","evidenceIds":["e11"]}],"quantities":[{"text":"Width 2.55 m (2.6 m for vehicles 2.6 m wide); height 4 m; rear projection 1 m by default.","evidenceIds":["e1","e2","e4"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Width rules for other vehicle types, agricultural loads and the 0.50 m front projection for car transporters and motorised devices were read and are not claimed; art. 35 exempts folkloric vehicles. Exceptional transport needs its own authorisation under other rules, not read.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-traffic-regulation-government-decree-2024-07-19 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e12"],"note":"Future rule: art. 62 of the Flemish Government decree of 19 July 2024 starts the decree on 1 June 2027, as changed by art. 1 of the decree of 26 June 2026. The federal traffic rules that apply until then are not covered by this record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d01c22e0-9a41-4d4f-bfb4-11ae09c7d777

- inputSha256: `2d85108ed6b0bc4402073a0fa7fd039a7138dc39c04bd14c90b619dedaea95c1`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-9ba32058bcccd687d87b4572 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-9b0ccb62d83030daf97f63e3 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-43a4cc8debde5071700aefd4 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-620a91b8a870e2da896bd3db (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d01c22e0-9a41-4d4f-bfb4-11ae09c7d777","kind":"prohibition","title":"Flemish traffic regulation art. 42 (from 1 June 2027): tyres have a tread without hollows or projections that can damage the public road; snow chains may only be used in snow or black ice; studded tyres and metal tracks are prohibited, although the Flemish minister may exceptionally allow studded tyres when the weather justifies it","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9b0ccb62d83030daf97f63e3","quote":"Art. 42. Banden hebben een loopvlak zonder holten of uitsprongen die de openbare weg kunnen beschadigen.\nAlleen bij sneeuw of ijzel mogen sneeuwkettingen worden gebruikt.\nSpijkerbanden en metalen rupsbanden zijn verboden."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9b0ccb62d83030daf97f63e3","quote":"Als de weersgesteldheid het rechtvaardigt, kan de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, bij uitzondering en onder de voorwaarden die de minister bepaalt, het gebruik van spijkerbanden toelaten."},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9ba32058bcccd687d87b4572","quote":"Om de staat van de weg niet nadelig te beïnvloeden:"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Drivers and operators of vehicles on the public road, including tracked construction machines moved on the road.","evidenceIds":["e1"]},"action":{"text":"Do not use metal tracks or studded tyres on the public road, use snow chains only in snow or black ice, and use tyres whose tread cannot damage the road.","evidenceIds":["e1"]},"conditions":[{"text":"The rule is one of the measures laid down so as not to harm the state of the road (chapter 5, art. 41).","evidenceIds":["e3"]}],"exceptions":[{"text":"The minister may exceptionally allow studded tyres when the weather justifies it, under conditions the minister sets.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Art. 42 sits in the chapter protecting road infrastructure (art. 41). Whether rubber tracks or track mats on a machine moved over the road are allowed is not addressed by this article and was not examined; moving a machine may also need exceptional-transport authorisation, not read.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-traffic-regulation-government-decree-2024-07-19 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e4"],"note":"Future rule: art. 62 of the Flemish Government decree of 19 July 2024 starts the decree on 1 June 2027, as changed by art. 1 of the decree of 26 June 2026. The federal traffic rules that apply until then are not covered by this record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-enforcement-framework-decree-2023 p-d625ce3f9b0ea9628688c485 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-d8904653-f842-4890-8fd9-1abacd135f94)

```text
Art. 64. Een bestuurlijk opgelegde publieke beveiligingsmaatregel kan op elk moment worden opgeheven of gewijzigd door een bevoegde toezichthouder of herstelinstantie van hetzelfde bestuursniveau als de toezichthouder of herstelinstantie die ze heeft opgelegd of bekrachtigd. Een bestuurlijk opgelegde publieke beveiligingsmaatregel wordt onmiddellijk opgeheven of gewijzigd als ze niet langer noodzakelijk of actueel is, of niet langer beantwoordt aan de vereisten, vermeld in artikel 63.
Publieke herstelbeslissingen die regelmatig zijn opgelegd na de tussenkomst van een bestuurlijk beveiligingsbevel, heffen dat bevel op in de mate waarin ze er strijdig mee zijn.
Afdeling 2. - Bestuurlijke beveiligingsprocedure
```

### flemish-enforcement-framework-decree-2023 p-85fe6779ec4eab71a7ce8efb (cited by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 65. § 1. Een beveiligingsmaatregel wordt opgelegd in een bestuurlijke beveiligingsbeslissing, in de vorm van bestuursdwang of een bestuurlijk beveiligingsbevel.
§ 2. Bestuursdwang laat de toezichthouder of de herstelinstantie toe om onmiddellijk tot de uitvoering van de beveiligingsmaatregel over te gaan.
§ 3. In een bestuurlijk beveiligingsbevel wordt aan de adressant van de bestuurlijke beveiligingsbeslissing een termijn toegekend om de opgelegde beveiligingsmaatregel zelf uit te voeren. De overschrijding van die termijn geeft in hoofde van de adressant aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
In afwijking van het eerste lid, moeten bestuurlijke beveiligingsbevelen die een verbod inhouden tot handelen, niet voorzien in een termijn wanneer de spoedeisendheid van de situatie dat vereist. De miskenning van het verbod geeft in hoofde van de adressant aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
Een bestuurlijk beveiligingsbevel waarin tot een dwangsom wordt beslist als vermeld in het eerste lid, vermeldt het bedrag van de dwangsom, en of ze hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding wordt vastgesteld. De dwangsom kan worden verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat ze betrekking kan hebben op de betaling van geldsommen.
§ 4. Dwangsommen kunnen alleen worden opgelegd aan een in de beveiligingsbeslissing individueel geïdentificeerde adressant.
De miskenning van een bestuurlijke beveiligingsbeslissing met algemene strekking wordt ten aanzien van personen die niet in die beveiligingsbeslissing worden geïdentificeerd, gesanctioneerd met de sanctie, vermeld in artikel 104, derde lid, onverminderd de mogelijkheid tot toepassing van bestuursdwang, maar met uitsluiting van de dwangsom. Hetzelfde geldt voor de in de beveiligingsbeslissing individueel geïdentificeerde adressanten, wanneer hen geen dwangsom werd opgelegd of zolang de hen opgelegde dwangsom niet kan verbeuren met toepassing van artikel 70, § 4.
§ 5. Kosten van bestuursdwang worden hoofdelijk verhaald op de in de beveiligingsbeslissing individueel geïdentificeerde adressanten, of, als er geen individueel geïdentificeerde adressanten zijn, op de personen aan wie de noodzaak tot toepassing van bestuursdwang toerekenbaar is.
```

### flemish-enforcement-framework-decree-2023 p-a836f2c096ebf9638cc463da (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 66. Vooraleer beveiligingsmaatregelen op te leggen, kunnen toezichthouders en herstelinstanties raadgevingen en waarschuwingen geven als vermeld in artikel 10, of raadgevingen geven om de dreigende publieke schade te vermijden.
```

### flemish-enforcement-framework-decree-2023 p-fa7723ef1ea9db8565432c76 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 104. Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een geldboete van 250 tot 250.000 euro.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld in artikel 284 tot en met 288 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
```

### flemish-enforcement-framework-decree-2023 p-1417ddfc7bfa27768abb48a8 (cited by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 104 TOEKOMSTIG RECHT.
Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een [1 straf van niveau 1. In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek bedraagt de maximale geldboete 2.000.000 euro]1.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld [1 artikel 666 en 667]1 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
----------
(1)<DVR 2026-06-05/07, art. 86, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 12. - Slotbepalingen
```

### flemish-enforcement-framework-decree-2023 p-bf42ff51af49705fb805ac38 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 105. § 1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
§ 2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
§ 3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
§ 4. Publieke herstelvorderingen die bij het parket regelmatig zijn ingeleid of bij de rechter aanhangig zijn gemaakt voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden beoordeeld volgens de regels van dit decreet, zonder dat de herstelvordering moet worden hernomen of de motivering ervan moet worden aangepast.
Jurisdictionele beroepen in procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, en die al formeel waren ingesteld voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
§ 5. Voor de toepassing van artikel 9, § 3, sturen toezichthouders die kennis krijgen van een schending van Vlaamse regelgeving waarop dit decreet niet toepassing is, hun administratief verslag naar de Vlaamse inspectiedienst die belast is met de handhaving van de geschonden Vlaamse regelgeving.
```

### flemish-enforcement-framework-decree-2023 p-3ef2416e7e6f31b79f75d3f7 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-c665e799-5a6b-4af5-bf73-86690e1351ed, lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b, lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb, lk-d8904653-f842-4890-8fd9-1abacd135f94, lk-db838fb0-2e22-4568-9299-9f87b45c3612, lk-dce89627-61e6-4b75-b64c-019aafa4a6df, lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8, lk-e20dc300-d250-4af5-a823-ba43df539275, lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
----------
(1)<DVR 2026-06-05/07, art. 68, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-0684d32fe3afaa69f10edd69 (cited by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-c665e799-5a6b-4af5-bf73-86690e1351ed, lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b, lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb, lk-d8904653-f842-4890-8fd9-1abacd135f94, lk-db838fb0-2e22-4568-9299-9f87b45c3612, lk-dce89627-61e6-4b75-b64c-019aafa4a6df, lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8, lk-e20dc300-d250-4af5-a823-ba43df539275, lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
Art. 3. Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet.
In afwijking van het eerste lid zijn artikel 25, 26 en 84 van toepassing op alle Vlaamse regelgeving.
In afwijking van het eerste lid zijn artikel 4, 6 en 77 tot en met 83 van toepassing op Vlaamse regelgeving als de Vlaamse Regering dat bepaalt conform de voorwaarden die de Vlaamse Regering bepaalt.
Dit decreet is niet van toepassing bij de uitoefening van het administratief toezicht, vermeld in artikel 7 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-enforcement-framework-decree-2023 p-c1c60852399454e8235df631 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-c665e799-5a6b-4af5-bf73-86690e1351ed, lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b, lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb, lk-d8904653-f842-4890-8fd9-1abacd135f94, lk-db838fb0-2e22-4568-9299-9f87b45c3612, lk-dce89627-61e6-4b75-b64c-019aafa4a6df, lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8, lk-e20dc300-d250-4af5-a823-ba43df539275, lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
Art. 4. § 1. Met behoud van de mogelijkheid om afschriften op analoge informatiedragers af te leveren, en behoudens technische onmogelijkheid, worden de volgende bestuursdocumenten, die worden opgesteld door de Vlaamse overheid, uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening als vermeld in artikel 3, punt 12, van de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG:
1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;
2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen, vermeld in artikel 9, § 2, van dit decreet, en de administratieve verslagen, vermeld in artikel 9, § 3, van dit decreet;
3° de beslissingen en de kennisgevingen van de beboetingsinstanties, vermeld in artikel 38, § 2, eerste lid, artikel 39 tot en met 41, en artikel 44, 89 en 90 van dit decreet;
4° de geïntegreerde beslissingen, vermeld in artikel 57 van dit decreet, als de beboetingsinstantie en de herstelinstantie die de voormelde beslissingen hebben genomen, tot de Vlaamse overheid behoren;
5° de bestuursdocumenten, vermeld in artikel 82, eerste lid, 4°, van dit decreet, met uitzondering van herstelschikkingen die in een authentieke akte zijn opgenomen.
De Vlaamse Regering kan bijkomende voorwaarden opleggen voor de bestuursdocumenten, vermeld in het eerste lid, en categorieën van bestuursdocumenten uitsluiten voor bepaalde Vlaamse regelgeving. Zij bepaalt welke bestuursdocumenten, opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën.
De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld. Het digitaal klassement wordt beheerd door de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
Het digitaal klassement garandeert gedurende de volledige levenscyclus van de bestuursdocumenten dat:
1° er geen informatieverlies optreedt;
2° de leesbaarheid op lange termijn gegarandeerd blijft;
3° er geen wijzigingen doorgevoerd kunnen worden;
4° de vertrouwelijkheid van de persoonsgegevens gegarandeerd blijft;
5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd, met inbegrip van de gegevens die het mogelijk maken de identiteit van de dader of daders vast te stellen.
§ 2. De volgende bestuursdocumenten worden ook opgenomen in het digitaal klassement, vermeld in paragraaf 1, derde lid:
1° andere bestuursdocumenten dan de bestuursdocumenten, vermeld in paragraaf 1, die door de beboetingsinstantie of de herstelinstantie worden toegevoegd aan respectievelijk het bestuurlijk sanctiedossier of het hersteldossier;
2° de beslissingen die genomen zijn naar aanleiding van een administratief of jurisdictioneel beroep tegen de beslissingen, vermeld in paragraaf 1, eerste lid.
§ 3. Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal.
In de mate waarin deze registers toegang verlenen tot de bestuursdocumenten, vermeld in paragraaf 1 en 2, worden ook het bestuurlijk sanctieregister, vermeld in artikel 77, en het maatregelenregister, vermeld in artikel 81, beschouwd als een beveiligd portaal als vermeld in het eerste lid.
De overheidsinstantie die bevoegd is voor de kennisgeving of om de digitale toegang te verlenen, verifieert het recht om de bestuursdocumenten via het beveiligd portaal, vermeld in het eerste lid, te raadplegen. De voormelde verificatie gebeurt met een techniek of procedure die het gebruiksrecht van de persoon waarborgt op een aantoonbare wijze, die aan de omstandigheden is aangepast. De overheidsinstantie stelt die techniek of procedure en de daarbij geraadpleegde informatiebronnen vast.
```

### flemish-enforcement-framework-decree-2023 p-9f9fff56f7ca029bfb6bca34 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-c665e799-5a6b-4af5-bf73-86690e1351ed, lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b, lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb, lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8, lk-e20dc300-d250-4af5-a823-ba43df539275, lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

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
Dossiernummer : 2023071422
Naar boven
Naar boven
```

### flemish-enforcement-framework-decree-2023 p-88397e6bff2ecebfddbbea12 (cited by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-c665e799-5a6b-4af5-bf73-86690e1351ed, lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b, lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb, lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8, lk-e20dc300-d250-4af5-a823-ba43df539275, lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
Titel
2023044829
14 JULI 2023. - Kaderdecreet over de handhaving van Vlaamse regelgeving(NOTA : Raadpleging van vroegere versies vanaf 29-08-2023 en tekstbijwerking tot 12-06-2026)
Bron: Vlaamse Overheid
Publicatie: 29 augustus 2023
Nummer: 2023044829
bladzijde: 70650
Dossiernummer: 2023-07-14/22
Inwerkingtreding : 8 september 2023
Deze tekst wijzigt de volgende tekst:
2019040957
5 gearchiveerde versies
9 uitvoeringbesluiten
```

### flemish-enforcement-framework-decree-2023 p-4c38f424da73938e9e06beb6 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-c665e799-5a6b-4af5-bf73-86690e1351ed, lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b, lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb, lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8, lk-e20dc300-d250-4af5-a823-ba43df539275, lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen en definities
```

### flemish-enforcement-framework-decree-2023 p-0402eee0215c1255f73822b1 (context by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
Art. 40. § 1. De beboetingsinstantie brengt de vervolgde persoon en, in voorkomend geval, de onderneming, vermeld in artikel 27, § 3, met een beveiligde zending op de hoogte van de bestuurlijke vervolging.
§ 2. De kennisgeving, vermeld in paragraaf 1, bevat een beknopte beschrijving van de feiten en de juridische grondslag waarop de vervolging gebaseerd is. Naast de voormelde elementen, vermeldt de kennisgeving ook al de volgende informatie:
1° de mogelijkheid om binnen een termijn van dertig dagen na de kennisgeving een schriftelijk verweer mee te delen;
2° de noodzakelijke gegevens voor de digitale toegang tot het bestuurlijk sanctiedossier;
3° de mogelijkheid om het bestuurlijk sanctiedossier in te zien op het adres van de beboetingsinstantie;
4° de mogelijkheid om mondeling te worden gehoord, als dat wordt gevraagd binnen een termijn van dertig dagen na de kennisgeving;
5° de mogelijkheid om zich tijdens de hoorzitting te laten bijstaan door een raadsman naar keuze.
Als de digitale toegang tot het bestuurlijk sanctiedossier niet kan worden verzekerd, wordt een volledige kopie van het bestuurlijk sanctiedossier toegevoegd aan de kennisgeving, vermeld in het eerste lid, behalve als dat binnen de grenzen van het redelijke onmogelijk is. In dat laatste geval bevat de kennisgeving een motivering van de onmogelijkheid.
Aan de vraag om het bestuurlijk sanctiedossier in te zien, vermeld in het eerste lid, 3°, kan de beboetingsinstantie op alternatieve wijze voldoen door een volledige kopie van het bestuurlijk sanctiedossier aan de betrokkene te bezorgen.
§ 3. Het mondeling horen, vermeld in paragraaf 2, eerste lid, 4°, kan plaatsvinden door verschijning in persoon of door middel van een videoconferentie. In hun vraag om mondeling gehoord te worden, drukken de betrokkenen hun voorkeur uit. Er wordt altijd gehoord door verschijning in persoon als de beboetingsinstantie dat noodzakelijk acht.
De videoconferentie, vermeld in het eerste lid, gebeurt door middel van een platform dat voorziet in de nodige technische en organisatorische beveiliging. De hoorzitting wordt enkel opgenomen als de aanwezigen zich hiermee akkoord verklaren. De opname wordt bewaard in het in het digitaal klassement, vermeld in artikel 4 van dit decreet, en daar toegevoegd aan het bestuurlijk sanctiedossier, vermeld in paragraaf 2, eerste lid, 2°.
De beboetingsinstantie kan een vertegenwoordiger aanwijzen om de betrokkenen te horen. In dat geval stelt de vertegenwoordiger voor de beboetingsinstantie een verslag op van de hoorzitting, tenzij de opname ervan conform het tweede lid werd toegevoegd aan het bestuurlijk sanctiedossier.
§ 4. Als de beboetingsinstantie in de loop van de procedure kennis krijgt van feiten die bepalend zijn voor de beoordeling van het bestuurlijk sanctiedossier en die feiten niet zijn opgenomen in het bestuurlijk sanctiedossier of die feiten nader onderzoek behoeven, laat de beboetingsinstantie de nodige opsporingshandelingen stellen om het dossier te vervolledigen. De beboetingsinstantie brengt de vervolgde persoon en, in voorkomend geval, de onderneming, vermeld in artikel 27, § 3, met een beveiligde zending op de hoogte dat stukken zijn toegevoegd aan het bestuurlijk sanctiedossier, en stelt hen in de gelegenheid een schriftelijk verweer te voeren binnen een vervaltermijn van dertig dagen na die kennisgeving.
§ 5. De beboetingsinstantie kan voor dezelfde of samenhangende feiten beslissen tot een gezamenlijke vervolging. Een gezamenlijke vervolging heeft al de volgende gevolgen:
1° het voornemen, vermeld in paragraaf 1, wordt op hetzelfde ogenblik bekendgemaakt aan alle betrokkenen;
2° de hoorzittingen, vermeld in paragraaf 2, eerste lid, 4°, worden waar mogelijk gezamenlijk gehouden;
3° er wordt over alle betrokkenen in één akte beslist.
```

### flemish-enforcement-framework-decree-2023 p-feaccd121728408e497a0aa1 (cited by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
Art. 41. De beboetingsinstantie beslist binnen honderdtachtig dagen na de kennisgeving, vermeld in artikel 40, § 1, en brengt de vervolgde persoon en, in voorkomend geval, de onderneming, vermeld in artikel 27, § 3, op de hoogte van haar sanctiebeslissing.
De sanctiebeslissing vermeldt de motieven waarop ze gegrond is, en in voorkomend geval de sancties die worden opgelegd, en de manier waarop verschuldigde bedragen moeten worden voldaan.
In de mate waarin niet wordt beslist tot verbeurdverklaring, beslist de beboetingsinstantie tot opheffing van het bestuurlijk beslag en wederinbezitstelling.
```

### flemish-enforcement-framework-decree-2023 p-f76f722d82328fadfe2d6ec6 (context by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
Art. 42.[1 De Raad van State oordeelt met volle rechtsmacht over het beroep tegen de administratieve eindbeslissing over de bestuurlijke vervolging. Het beroep schorst de beslissing.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister, vermeld in artikel ]1.
----------
(1)<DVR 2025-12-12/26, art. 6, 004; Inwerkingtreding : 25-01-2026>
Afdeling 4. - De vereenvoudigde bestuurlijke sanctieprocedure
```

### flemish-enforcement-framework-decree-2023 p-102835a1671ad89d47152c52 (context by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
Art. 31. De bestuurlijke sancties, vermeld in artikel 29 en 30, zijn onderling combineerbaar.
De bestuurlijke sanctie of, in voorkomend geval, de combinatie van bestuurlijke sancties, worden afgestemd op de volgende factoren:
1° de ernst van de inbreuk of het misdrijf;
2° de frequentie waarmee en de omstandigheden waarin de inbreuk of het misdrijf is gepleegd.
```

### flemish-enforcement-framework-decree-2023 p-26dc31b0dcc1587180bb8435 (cited by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
Art. 32. In de sanctiebeslissing wordt een termijn bepaald waarin geldelijke bestuurlijke sancties betaald moeten worden. Die termijn mag niet korter zijn dan een maand en niet langer dan twaalf maanden.
Verbeurd verklaarde zaken, andere dan geldmiddelen, worden onmiddellijk overgedragen aan de administratie die de sanctiebeslissing aanwijst.
```

### flemish-enforcement-framework-decree-2023 p-b2a3c0846e6503b062bcea6b (context by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
Art. 33. Bij verzachtende omstandigheden kan de beboetingsinstantie een lagere bestuurlijke geldboete opleggen dan het in de betreffende Vlaamse regelgeving bepaalde minimum. Die mogelijkheid is ook van toepassing bij overschrijding van de redelijke termijn, met dien verstande dat de beboetingsinstantie in dat geval ook kan beslissen om geen bestuurlijke sanctie op te leggen en alleen een eenvoudige schuldigverklaring uit te spreken.
```

### flemish-enforcement-framework-decree-2023-codex p-d29eca11293b0216de3af282 (context by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
De bestuurlijke sancties, vermeld in artikel 29 en 30, zijn onderling combineerbaar.
De bestuurlijke sanctie of, in voorkomend geval, de combinatie van bestuurlijke sancties, worden afgestemd op de volgende factoren:
1° de ernst van de inbreuk of het misdrijf;
2° de frequentie waarmee en de omstandigheden waarin de inbreuk of het misdrijf is gepleegd.
```

### flemish-enforcement-framework-decree-2023-codex p-df17013bb5ee4a63d419809e (cited by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
In de sanctiebeslissing wordt een termijn bepaald waarin geldelijke bestuurlijke sancties betaald moeten worden. Die termijn mag niet korter zijn dan een maand en niet langer dan twaalf maanden.
Verbeurd verklaarde zaken, andere dan geldmiddelen, worden onmiddellijk overgedragen aan de administratie die de sanctiebeslissing aanwijst.
```

### flemish-enforcement-framework-decree-2023-codex p-d43417cc12ec4583f9473e5d (context by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
Bij verzachtende omstandigheden kan de beboetingsinstantie een lagere bestuurlijke geldboete opleggen dan het in de betreffende Vlaamse regelgeving bepaalde minimum. Die mogelijkheid is ook van toepassing bij overschrijding van de redelijke termijn, met dien verstande dat de beboetingsinstantie in dat geval ook kan beslissen om geen bestuurlijke sanctie op te leggen en alleen een eenvoudige schuldigverklaring uit te spreken.
```

### flemish-enforcement-framework-decree-2023-codex p-6365e4912d82da346fa2a49d (context by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
§5. De beboetingsinstantie kan voor dezelfde of samenhangende feiten beslissen tot een gezamenlijke vervolging. Een gezamenlijke vervolging heeft al de volgende gevolgen:
1° het voornemen, vermeld in paragraaf 1, wordt op hetzelfde ogenblik bekendgemaakt aan alle betrokkenen;
2° de hoorzittingen, vermeld in paragraaf 2, eerste lid, 4°, worden waar mogelijk gezamenlijk gehouden;
3° er wordt over alle betrokkenen in één akte beslist.
```

### flemish-enforcement-framework-decree-2023-codex p-6007c346e21592784aaa9ed7 (cited by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
De beboetingsinstantie beslist binnen honderdtachtig dagen na de kennisgeving, vermeld in artikel 40, §1, en brengt de vervolgde persoon en, in voorkomend geval, de onderneming, vermeld in artikel 27, §3, op de hoogte van haar sanctiebeslissing.
De sanctiebeslissing vermeldt de motieven waarop ze gegrond is, en in voorkomend geval de sancties die worden opgelegd, en de manier waarop verschuldigde bedragen moeten worden voldaan.
In de mate waarin niet wordt beslist tot verbeurdverklaring, beslist de beboetingsinstantie tot opheffing van het bestuurlijk beslag en wederinbezitstelling.
```

### flemish-enforcement-framework-decree-2023-codex p-2397bff5169689f7acb93518 (context by lk-c665e799-5a6b-4af5-bf73-86690e1351ed)

```text
De Raad van State oordeelt met volle rechtsmacht over het beroep tegen de administratieve eindbeslissing over de bestuurlijke vervolging. Het beroep schorst de beslissing.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister, vermeld in artikel 77.
```

### flemish-enforcement-framework-decree-2023 p-892428a01b6d0f81f41718f5 (context by lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b)

```text
Art. 13. Toezichthouders hebben het recht:
1° de identiteit op te nemen en de te identificeren personen daarvoor staande te houden;
2° de voorlegging van officiële identiteitsdocumenten te vorderen;
3° als de identiteit niet kan worden vastgesteld conform punt 1° of 2°, de identiteit te achterhalen met de hulp van niet-officiële documenten die hen vrijwillig worden voorgelegd als de te identificeren personen geen officiële identificatiedocumenten kunnen voorleggen of als aan de authenticiteit ervan of aan de identiteit van die personen wordt getwijfeld. Ze kunnen ook met toepassing van artikel 16 de identiteit van die personen trachten te achterhalen via beeldmateriaal, ongeacht de drager ervan.
De identiteitsdocumenten, vermeld in het eerste lid, 2°, worden onmiddellijk na de verificatie van de identiteit teruggegeven aan de betrokkene.
```

### flemish-enforcement-framework-decree-2023 p-9ca34ffa82693ec86ad62f08 (cited by lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b)

```text
Art. 14. § 1. Toezichthouders hebben het recht om zonder voorafgaande waarschuwing de onmiddellijke voorlegging te vorderen van alle informatie, documenten en informatiedragers in geschreven, digitale of analoge vorm, met betrekking tot gereglementeerde, gesubsidieerde of van overheidswege gefinancierde activiteiten of verplichtingen.
De voorlegging, vermeld in het eerste lid, gebeurt in een verstaanbare, leesbare en kopieerbare vorm.
De voorlegging, vermeld in het eerste lid, kan op al de volgende locaties gebeuren:
1° op het kantoor van de toezichthouder;
2° op de plaats die de toezichthouder aanwijst;
3° ter plaatse.
De voorlegging, vermeld in het eerste lid, gebeurt ter plaatse als vermeld in het derde lid, 3°, als de bij het toezicht betrokken persoon redelijkerwijze aanvaardbaar maakt dat een voorlegging op het kantoor of op de aangewezen plaats als vermeld in het derde lid, 1° en 2°, niet mogelijk is.
§ 2. Toezichthouders hebben het recht om inzage te nemen in de informatie, gegevens, documenten en informatiedragers, vermeld in paragraaf 1.
§ 3. Toezichthouders kunnen zich kosteloos een kopie laten bezorgen in de vorm die ze vragen of er zelf een kopie van maken.
Als kopiëren ter plaatse niet mogelijk is, mogen toezichthouders tegen een schriftelijk bewijs dat ze afgeven, de informatiedrager en documenten bij zich houden of meenemen tijdens een periode die vereist is om ze te kopiëren of te onderzoeken. De voormelde periode mag niet langer duren dan veertien dagen, tenzij de toezichthouder voordat die periode is verstreken aan de betrokkenen de bijzondere redenen meedeelt die een langere duur verantwoorden.
```

### flemish-enforcement-framework-decree-2023 p-a8822be21cc6903229e7902d (context by lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b)

```text
Art. 15. § 1. Toezichthouders hebben het recht om:
1° de aard en de omvang van de goederen of van de verrichte activiteiten, met inbegrip van de productie-, verpakkings- en verzendingssystemen en methoden te controleren en te verifiëren;
2° monsters te nemen of te laten nemen en metingen, proeven en analyses uit te voeren of te laten uitvoeren;
3° de stand van uitvoering van de gefinancierde werkzaamheden en investeringen, en het gebruik en de bestemming van de uitgevoerde investeringen te controleren en te verifiëren;
4° de financiële en technische uitvoering van gesubsidieerde projecten te controleren en te verifiëren;
5° dieren te identificeren en hun fysieke toestand te onderzoeken, en ook de omstandigheden waarin ze worden gehouden, gekweekt, verzorgd, gehuisvest, verhandeld, in- en uitgevoerd, vervoerd, gedood of aan proeven onderworpen.
Als de controles, verificaties of monsternemingen niet ter plaatse kunnen worden uitgevoerd, mogen toezichthouders de zaken en dieren, vermeld in het eerste lid, tegen een door hen af te geven schriftelijk bewijs meenemen tijdens de periode die vereist is om het onderzoek uit te voeren.
Toezichthouders mogen de technische middelen en het personeel om de controle, bemonstering of verificatie uit te voeren kosteloos opvorderen van de houder van de te onderzoeken zaken en dieren.
Toezichthouders hebben het recht gedurende de tijd die noodzakelijk is voor het onderzoek het vervoer, het gebruik, de verhandeling en de verwerking van zaken en dieren te verbieden zonder dat daarvoor kosten kunnen worden aangerekend.
De onderzoeksmaatregelen, vermeld in het tweede tot en met vierde lid, mogen niet langer duren dan drie weken, tenzij de toezichthouder de betrokkenen voor het verstrijken van die termijn de bijzondere redenen meedeelt die een langere duur verantwoorden.
§ 2. Toezichthouders zijn bevoegd om verpakkingen te openen bij de uitoefening van de rechten, vermeld in paragraaf 1.
§ 3. De Vlaamse Regering kan de nadere regels bepalen voor de monsternemingen, metingen, proeven, analyses en verificaties, vermeld in paragraaf 1, met inbegrip van het recht van de gecontroleerde om de afname van een tegenstaal te eisen. De Vlaamse Regering kan regels bepalen voor de erkenning van laboratoria en deskundigen.
```

### flemish-enforcement-framework-decree-2023-codex p-e9054c7ab7af7f995a84694d (context by lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b)

```text
§2. Toezichthouders hebben het recht om inzage te nemen in de informatie, gegevens, documenten en informatiedragers, vermeld in paragraaf 1.
```

### flemish-enforcement-framework-decree-2023-codex p-ac8a6ee7eda9417c0f118f4d (cited by lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b)

```text
§3. Toezichthouders kunnen zich kosteloos een kopie laten bezorgen in de vorm die ze vragen of er zelf een kopie van maken.
Als kopiëren ter plaatse niet mogelijk is, mogen toezichthouders tegen een schriftelijk bewijs dat ze afgeven, de informatiedrager en documenten bij zich houden of meenemen tijdens een periode die vereist is om ze te kopiëren of te onderzoeken. De voormelde periode mag niet langer duren dan veertien dagen, tenzij de toezichthouder voordat die periode is verstreken aan de betrokkenen de bijzondere redenen meedeelt die een langere duur verantwoorden.
```

### flemish-enforcement-framework-decree-2023-codex p-5231b2bf803b03b7369d53c6 (context by lk-c6d7afb8-e732-4c0c-88b3-7192ef0f294b)

```text
§1. Toezichthouders hebben het recht om:
1° de aard en de omvang van de goederen of van de verrichte activiteiten, met inbegrip van de productie-, verpakkings- en verzendingssystemen en methoden te controleren en te verifiëren;
2° monsters te nemen of te laten nemen en metingen, proeven en analyses uit te voeren of te laten uitvoeren;
3° de stand van uitvoering van de gefinancierde werkzaamheden en investeringen, en het gebruik en de bestemming van de uitgevoerde investeringen te controleren en te verifiëren;
4° de financiële en technische uitvoering van gesubsidieerde projecten te controleren en te verifiëren;
5° dieren te identificeren en hun fysieke toestand te onderzoeken, en ook de omstandigheden waarin ze worden gehouden, gekweekt, verzorgd, gehuisvest, verhandeld, in- en uitgevoerd, vervoerd, gedood of aan proeven onderworpen.
Als de controles, verificaties of monsternemingen niet ter plaatse kunnen worden uitgevoerd, mogen toezichthouders de zaken en dieren, vermeld in het eerste lid, tegen een door hen af te geven schriftelijk bewijs meenemen tijdens de periode die vereist is om het onderzoek uit te voeren.
Toezichthouders mogen de technische middelen en het personeel om de controle, bemonstering of verificatie uit te voeren kosteloos opvorderen van de houder van de te onderzoeken zaken en dieren.
Toezichthouders hebben het recht gedurende de tijd die noodzakelijk is voor het onderzoek het vervoer, het gebruik, de verhandeling en de verwerking van zaken en dieren te verbieden zonder dat daarvoor kosten kunnen worden aangerekend.
De onderzoeksmaatregelen, vermeld in het tweede tot en met vierde lid, mogen niet langer duren dan drie weken, tenzij de toezichthouder de betrokkenen voor het verstrijken van die termijn de bijzondere redenen meedeelt die een langere duur verantwoorden.
```

### flemish-enforcement-framework-decree-2023 p-c8035c7a0c613d43de474c11 (context by lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb)

```text
Art. 49. De herstelinstantie kan een overtreder met herstelplicht aanmanen tot administratieve regularisatie, de uitvoering van maatregelen gericht op feitelijk herstel en de uitvoering van inperkende maatregelen. De aanmaning vermeldt de termijn waarin dat moet gebeuren en de administratieve formaliteiten die daarvoor moeten worden vervuld.
Gedurende de termijn, vermeld in het eerste lid, kan de herstelinstantie, vermeld in het eerste lid, geen herstel vorderen als vermeld in artikel 56, of een beslissing nemen als vermeld in artikel 52.
De aangemaande overtreder is verplicht de administratieve regularisatie of de uitvoering van de maatregelen die in de aanmaning zijn beschreven, te melden, en daarvan de nodige bewijzen te leveren. Artikel 72 is van toepassing op die melding.
```

### flemish-enforcement-framework-decree-2023 p-e570d89e0b52a657cfb5da18 (cited by lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb)

```text
Art. 50. § 1. Behalve als de Vlaamse regelgeving zelf verjaringstermijnen bepaalt, verjaart het recht om publieke herstelmaatregelen op te leggen of te doen leggen na vijf jaar vanaf de dag waarop de herstelinstantie via een proces-verbaal of verslag van vaststelling kennis heeft gekregen van de publieke schade of van de verzwaring ervan en de identiteit van de overtreder, vermeld in artikel 47.
Het recht, vermeld in het eerste lid, verjaart in ieder geval twintig jaar nadat het misdrijf, de inbreuk of de normschending is gepleegd.
De gemeenrechtelijke schorsings- en stuitingsgronden van burgerlijke rechtsvorderingen uit onrechtmatige daad zijn van toepassing op de verjaringstermijnen, vermeld in het eerste en tweede lid.
De verjaring van het recht om publieke herstelmaatregelen op te leggen of te doen opleggen blijft geschorst:
1° voor de publieke herstelvordering: zodra ze tijdig en regelmatig aanhangig is gemaakt bij de rechter totdat een in kracht van gewijsde gegane beslissing het geding heeft beëindigd;
2° voor bestuurlijke publieke herstelmaatregelen: gedurende de termijn waarin de bestuurlijke maatregelen het voorwerp uitmaken van een administratief of jurisdictioneel beroep;
3° gedurende de termijn, verleend voor de vrijwillige uitvoering van publieke herstelmaatregelen;
4° gedurende de termijn, bedoeld in artikel 49, tweede lid.
§ 2. In afwijking van paragraaf 1 kan het recht om publieke herstelmaatregelen op te leggen nooit verjaren voor het verval van de strafvordering of de mogelijkheid om een bestuurlijke sanctie op te leggen.
§ 3. De overschrijding van de redelijke termijn wordt in de beslissing van de rechter of de bestuurlijke herstelbeslissing vastgesteld. Waar dat nodig is, kan rechtsherstel als vermeld in artikel 41 van het Europees Verdrag tot Bescherming van de Rechten van de Mens en de Fundamentele Vrijheden geboden worden door in de beslissing te voorzien in een evenredige tussenkomst van de overheid waartoe de herstelinstantie behoort, in de kosten die verbonden zijn aan het bepalen en de uitvoering van de publieke herstelmaatregel, of door een vermindering van het te betalen bedrag, vermeld in artikel 48, § 3, van dit decreet. Hierbij wordt rekening gehouden met het rechtsherstel dat in relatie tot de vastgestelde overschrijding eventueel al is verleend door de rechter of door de beboetingsinstantie, met toepassing van artikel 33 van dit decreet of artikel 21ter van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

### flemish-enforcement-framework-decree-2023 p-cdbf79913782c39f7e1094a7 (context by lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb)

```text
Art. 51. Bestuurlijk opgelegde publieke herstelmaatregelen kunnen worden opgeheven of gewijzigd door een bevoegde herstelinstantie van hetzelfde bestuursniveau als de herstelinstantie die de maatregel heeft opgelegd.
Wanneer de maatregelen, vermeld in het eerste lid, zijn opgenomen in een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep, kunnen de maatregelen enkel nog worden opgeheven of gewijzigd in een van de volgende omstandigheden:
1° de maatregel blijkt niet werkzaam;
2° de maatregel is niet langer actueel;
3° de maatregel moet worden aangepast aan gewijzigde omstandigheden.
Afdeling 2. - Bestuurlijke herstelprocedure
```

### flemish-enforcement-framework-decree-2023-codex p-ec2ea3f18b82c5c9a77a8b6f (context by lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb)

```text
§1. Behalve als de Vlaamse regelgeving zelf verjaringstermijnen bepaalt, verjaart het recht om publieke herstelmaatregelen op te leggen of te doen leggen na vijf jaar vanaf de dag waarop de herstelinstantie via een proces-verbaal of verslag van vaststelling kennis heeft gekregen van de publieke schade of van de verzwaring ervan en de identiteit van de overtreder, vermeld in artikel 47.
Het recht, vermeld in het eerste lid, verjaart in ieder geval twintig jaar nadat het misdrijf, de inbreuk of de normschending is gepleegd.
De gemeenrechtelijke schorsings- en stuitingsgronden van burgerlijke rechtsvorderingen uit onrechtmatige daad zijn van toepassing op de verjaringstermijnen, vermeld in het eerste en tweede lid.
De verjaring van het recht om publieke herstelmaatregelen op te leggen of te doen opleggen blijft geschorst:
1° voor de publieke herstelvordering: zodra ze tijdig en regelmatig aanhangig is gemaakt bij de rechter totdat een in kracht van gewijsde gegane beslissing het geding heeft beëindigd;
2° voor bestuurlijke publieke herstelmaatregelen: gedurende de termijn waarin de bestuurlijke maatregelen het voorwerp uitmaken van een administratief of jurisdictioneel beroep;
3° gedurende de termijn, verleend voor de vrijwillige uitvoering van publieke herstelmaatregelen;
4° gedurende de termijn, bedoeld in artikel 49, tweede lid.
```

### flemish-enforcement-framework-decree-2023-codex p-aef19cb93ed13c9aaaf0c6ca (cited by lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb)

```text
§2. In afwijking van paragraaf 1 kan het recht om publieke herstelmaatregelen op te leggen nooit verjaren voor het verval van de strafvordering of de mogelijkheid om een bestuurlijke sanctie op te leggen.
```

### flemish-enforcement-framework-decree-2023-codex p-8faf9a244f5f9b047d9995b7 (cited by lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb)

```text
§3. De overschrijding van de redelijke termijn wordt in de beslissing van de rechter of de bestuurlijke herstelbeslissing vastgesteld. Waar dat nodig is, kan rechtsherstel als vermeld in artikel 41 van het Europees Verdrag tot Bescherming van de Rechten van de Mens en de Fundamentele Vrijheden geboden worden door in de beslissing te voorzien in een evenredige tussenkomst van de overheid waartoe de herstelinstantie behoort, in de kosten die verbonden zijn aan het bepalen en de uitvoering van de publieke herstelmaatregel, of door een vermindering van het te betalen bedrag, vermeld in artikel 48, §3, van dit decreet. Hierbij wordt rekening gehouden met het rechtsherstel dat in relatie tot de vastgestelde overschrijding eventueel al is verleend door de rechter of door de beboetingsinstantie, met toepassing van artikel 33 van dit decreet of artikel 21ter van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

### flemish-enforcement-framework-decree-2023-codex p-0d75e7f12248c0f907b02a19 (context by lk-d08d8035-8b0d-407c-83f9-fdc3155c5ddb)

```text
Bestuurlijk opgelegde publieke herstelmaatregelen kunnen worden opgeheven of gewijzigd door een bevoegde herstelinstantie van hetzelfde bestuursniveau als de herstelinstantie die de maatregel heeft opgelegd.
Wanneer de maatregelen, vermeld in het eerste lid, zijn opgenomen in een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep, kunnen de maatregelen enkel nog worden opgeheven of gewijzigd in een van de volgende omstandigheden:
1° de maatregel blijkt niet werkzaam;
2° de maatregel is niet langer actueel;
3° de maatregel moet worden aangepast aan gewijzigde omstandigheden.
```

### flemish-enforcement-framework-decree-2023 p-02aec9e7e2ea257c2fdd7422 (context by lk-d8904653-f842-4890-8fd9-1abacd135f94)

```text
Art. 62. § 1. De herstelschikkingen die gesloten zijn met herstelinstanties die tot de Vlaamse overheid behoren, hebben pas rechtsgevolgen:
1° nadat ze zijn bekrachtigd door het personeelslid of de instantie van de Vlaamse overheid die de Vlaamse Regering aanwijst;
2° nadat ze zijn opgenomen in een akte die voldoet aan de vereisten van de wet van 25 Ventôse jaar XI op het notarisambt, en op dezelfde wijze uitvoerbaar is. De voormelde akte kan pas worden verleden als de instrumenterende ambtenaar daarvoor de toestemming heeft verkregen van het personeelslid of de instantie, vermeld in punt 1°.
Als de herstelschikking voorziet in de voordelen, vermeld in artikel 61, eerste lid, 3° en 4°, verzoekt het personeelslid of de instantie, vermeld in het eerste lid, 1°, de leidend ambtenaar van de entiteit die instaat voor de uitbetaling van de premie of subsidie om goedkeuring.
Deze paragraaf is niet van toepassing als de herstelschikking wordt gesloten met een lid van de Vlaamse Regering die optreedt in de hoedanigheid van bevoegde herstelinstantie.
§ 2. De Vlaamse Regering kan onder voorwaarden die ze bepaalt, aan herstelinstanties die niet tot de Vlaamse overheid behoren, de bevoegdheid verlenen om herstelschikkingen te sluiten als vermeld in paragraaf 1.
§ 3. De kosten voor de opmaak, registratie en overschrijving van de authentieke akte of bekrachtigde herstelschikking vallen ten laste van de personen met wie de herstelschikking is aangegaan.
Het herstel dat in de herstelschikking is afgesproken, is hoofdelijk uit te voeren door de personen met wie de herstelschikking wordt aangegaan, behoudens andersluidende afspraken met toepassing van artikel 61, eerste lid, 6°.
HOOFDSTUK 5. - Beveiliging
Afdeling 1. - Algemene bepalingen
```

### flemish-enforcement-framework-decree-2023 p-ac48b72c1e4f465ab5f1dd4d (cited by lk-d8904653-f842-4890-8fd9-1abacd135f94)

```text
Art. 63. § 1. Voor de volgende doeleinden kunnen toezichthouders en herstelinstanties beveiligingsmaatregelen opleggen aan rechtsonderhorigen:
1° misdrijven of inbreuken of het voortzetten ervan voorkomen;
2° normschendingen voorkomen die publieke verliezen veroorzaken of dreigen te veroorzaken;
3° de verdere toename van publieke verliezen vertragen of uitsluiten.
§ 2. Beveiligingsmaatregelen kunnen strekken tot:
1° de uitvoering of de staking van handelingen;
2° het verbod om toegang te nemen tot welbepaalde onroerende goederen;
3° het verbod op of beperkingen aan het gebruik van roerende en onroerende goederen;
4° de volledige of gedeeltelijke sluiting van bedrijven, inrichtingen en instellingen;
5° het meenemen, bewaren of verwijderen van daarvoor vatbare zaken, met inbegrip van afvalstoffen en planten;
6° het elders onderbrengen of euthanaseren van dieren;
7° het ter plaatse of elders vernietigen van zaken waarvan het bezit of het gebruik verboden is;
8° het ter plaatse of elders vernietigen van voor verrotting of bederf vatbaar organisch materiaal, met inbegrip van dode dieren;
9° het ter plaatse vrijlaten van illegaal gehouden inheemse beschermde diersoorten in goede conditie.
§ 3. Een beveiligingsmaatregel is evenredig met de ernst van de misdrijven, inbreuken, normschendingen en publieke verliezen die ze beoogt te voorkomen of uit te sluiten. Een beveiligingsmaatregel mag geen onevenredige schade toebrengen aan de belangen van de overtreder of derden.
Voor de Vlaamse regelgeving die ze aanwijst, kan de Vlaamse Regering:
1° het opleggen van beveiligingsmaatregelen beperken;
2° een maximale geldigheidsduur van een beveiligingsmaatregel opleggen;
3° een beveiligingsmaatregel verbinden aan bijkomende voorwaarden;
4° een beveiligingsmaatregel voorbehouden voor herstelinstanties;
```

### flemish-enforcement-framework-decree-2023 p-7b62e1bf8a44159b9c5936a4 (cited by lk-d8904653-f842-4890-8fd9-1abacd135f94)

```text
5° voorzien in specifieke beveiligingsmaatregelen.
§ 4. Om de naleving van de beveiligingsmaatregel te verzekeren, kunnen toezichthouders en herstelinstanties de toegang tot gebouwen, lokalen of terreinen, vervoermiddelen, werktuigen of materiaal verzegelen. De verzegeling blijft van kracht zolang de beveiligingsbeslissing blijft bestaan, tenzij ze eerder wordt opgeheven door een van de volgende actoren:
1° de toezichthouder of de herstelinstantie die de beveiligingsbeslissing heeft gegeven;
2° de herstelinstantie die de beveiligingsbeslissing heeft bekrachtigd;
3° de rechter.
Een verzegeling doorbreken of de voorwaarden schenden die verbonden zijn aan de opheffing ervan, wordt gesanctioneerd met de sanctie, vermeld in artikel 104, tweede lid, onverminderd de mogelijkheid om opnieuw over te gaan tot verzegeling.
```

### flemish-enforcement-framework-decree-2023 p-5fa5d28cb73fab6d2b8189da (cited by lk-d8904653-f842-4890-8fd9-1abacd135f94)

```text
Art. 63 TOEKOMSTIG RECHT.
§ 1. Voor de volgende doeleinden kunnen toezichthouders en herstelinstanties beveiligingsmaatregelen opleggen aan rechtsonderhorigen:
1° misdrijven of inbreuken of het voortzetten ervan voorkomen;
2° normschendingen voorkomen die publieke verliezen veroorzaken of dreigen te veroorzaken;
3° de verdere toename van publieke verliezen vertragen of uitsluiten.
§ 2. Beveiligingsmaatregelen kunnen strekken tot:
1° de uitvoering of de staking van handelingen;
2° het verbod om toegang te nemen tot welbepaalde onroerende goederen;
3° het verbod op of beperkingen aan het gebruik van roerende en onroerende goederen;
4° de volledige of gedeeltelijke sluiting van bedrijven, inrichtingen en instellingen;
5° het meenemen, bewaren of verwijderen van daarvoor vatbare zaken, met inbegrip van afvalstoffen en planten;
6° het elders onderbrengen of euthanaseren van dieren;
7° het ter plaatse of elders vernietigen van zaken waarvan het bezit of het gebruik verboden is;
8° het ter plaatse of elders vernietigen van voor verrotting of bederf vatbaar organisch materiaal, met inbegrip van dode dieren;
9° het ter plaatse [1 of op een daarvoor geschikte plaats]1 vrijlaten van illegaal gehouden inheemse beschermde diersoorten in goede conditie.
§ 3. Een beveiligingsmaatregel is evenredig met de ernst van de misdrijven, inbreuken, normschendingen en publieke verliezen die ze beoogt te voorkomen of uit te sluiten. Een beveiligingsmaatregel mag geen onevenredige schade toebrengen aan de belangen van de overtreder of derden.
Voor de Vlaamse regelgeving die ze aanwijst, kan de Vlaamse Regering:
1° het opleggen van beveiligingsmaatregelen beperken;
2° een maximale geldigheidsduur van een beveiligingsmaatregel opleggen;
3° een beveiligingsmaatregel verbinden aan bijkomende voorwaarden;
```

### flemish-enforcement-framework-decree-2023 p-9eac8c9d1cbb7d285ff252fc (cited by lk-d8904653-f842-4890-8fd9-1abacd135f94)

```text
4° een beveiligingsmaatregel voorbehouden voor herstelinstanties;
5° voorzien in specifieke beveiligingsmaatregelen.
§ 4. Om de naleving van de beveiligingsmaatregel te verzekeren, kunnen toezichthouders en herstelinstanties de toegang tot gebouwen, lokalen of terreinen, vervoermiddelen, werktuigen of materiaal verzegelen. De verzegeling blijft van kracht zolang de beveiligingsbeslissing blijft bestaan, tenzij ze eerder wordt opgeheven door een van de volgende actoren:
1° de toezichthouder of de herstelinstantie die de beveiligingsbeslissing heeft gegeven;
2° de herstelinstantie die de beveiligingsbeslissing heeft bekrachtigd;
3° de rechter.
Een verzegeling doorbreken of de voorwaarden schenden die verbonden zijn aan de opheffing ervan, wordt gesanctioneerd met de sanctie, vermeld in artikel 104, tweede lid, onverminderd de mogelijkheid om opnieuw over te gaan tot verzegeling.
----------
(1)<DVR 2026-06-05/07, art. 77, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023-codex p-08380ff2ac34caa1507df1e4 (context by lk-d8904653-f842-4890-8fd9-1abacd135f94)

```text
§1. Voor de volgende doeleinden kunnen toezichthouders en herstelinstanties beveiligingsmaatregelen opleggen aan rechtsonderhorigen:
1° misdrijven of inbreuken of het voortzetten ervan voorkomen;
2° normschendingen voorkomen die publieke verliezen veroorzaken of dreigen te veroorzaken;
3° de verdere toename van publieke verliezen vertragen of uitsluiten.
```

### flemish-enforcement-framework-decree-2023-codex p-3e6d8566434fd9247527c89d (cited by lk-d8904653-f842-4890-8fd9-1abacd135f94)

```text
§2. Beveiligingsmaatregelen kunnen strekken tot:
1° de uitvoering of de staking van handelingen;
2° het verbod om toegang te nemen tot welbepaalde onroerende goederen;
3° het verbod op of beperkingen aan het gebruik van roerende en onroerende goederen;
4° de volledige of gedeeltelijke sluiting van bedrijven, inrichtingen en instellingen;
5° het meenemen, bewaren of verwijderen van daarvoor vatbare zaken, met inbegrip van afvalstoffen en planten;
6° het elders onderbrengen of euthanaseren van dieren;
7° het ter plaatse of elders vernietigen van zaken waarvan het bezit of het gebruik verboden is;
8° het ter plaatse of elders vernietigen van voor verrotting of bederf vatbaar organisch materiaal, met inbegrip van dode dieren;
9° het ter plaatse of op een daarvoor geschikte plaats vrijlaten van illegaal gehouden inheemse beschermde diersoorten in goede conditie.
```

### flemish-enforcement-framework-decree-2023-codex p-04bd25f2032d877f61b04b31 (context by lk-d8904653-f842-4890-8fd9-1abacd135f94)

```text
§3. Een beveiligingsmaatregel is evenredig met de ernst van de misdrijven, inbreuken, normschendingen en publieke verliezen die ze beoogt te voorkomen of uit te sluiten. Een beveiligingsmaatregel mag geen onevenredige schade toebrengen aan de belangen van de overtreder of derden.
Voor de Vlaamse regelgeving die ze aanwijst, kan de Vlaamse Regering:
1° het opleggen van beveiligingsmaatregelen beperken;
2° een maximale geldigheidsduur van een beveiligingsmaatregel opleggen;
3° een beveiligingsmaatregel verbinden aan bijkomende voorwaarden;
4° een beveiligingsmaatregel voorbehouden voor herstelinstanties;
5° voorzien in specifieke beveiligingsmaatregelen.
```

### flemish-enforcement-second-implementation-decree-2026 p-bb2b191c47812d7059e5047f (context by lk-d8904653-f842-4890-8fd9-1abacd135f94, lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Dit decreet regelt een gemeenschaps- en gewestaangelegenheid.
```

### flemish-enforcement-second-implementation-decree-2026 p-75636d087e62fe55d9bdc559 (cited by lk-d8904653-f842-4890-8fd9-1abacd135f94, lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Dit decreet treedt in werking op 8 september 2026, met uitzondering van:
1° artikel 2 tot en met 8 en artikel 10 tot en met 13, die in werking treden op 1 januari 2028;
2° artikel 58 en artikel 61, 1°, die in werking treden twee jaar na de bekendmaking van dit decreet in het Belgisch Staatsblad. De Vlaamse Regering kan een datum van inwerkingtreding vaststellen die hieraan voorafgaat;
3° artikel 82, dat in werking treedt op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-enforcement-second-implementation-decree-2026 p-df4e6a0d241bf603e0a566a2 (context by lk-d8904653-f842-4890-8fd9-1abacd135f94, lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
In artikel 24 van hetzelfde decreet, gewijzigd bij het decreet van 25 april 2014, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt de zinsnede “gevangenisstraf van ten minste vier maanden en ten hoogste vijf jaar en een geldboete van 300 euro tot 100.000 euro of met een van deze straffen alleen.” vervangen door de zinsnede “straf van niveau 2.”;
2° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
“In afwijking van artikel 36, negende lid, artikel 38, negende lid, en artikel 52 van het Strafwetboek bedraagt de maximale geldboete altijd 800.000 euro voor het misdrijf, vermeld in het eerste lid.”;
3° in paragraaf 2 wordt de zinsnede “De in § 1 vermelde straffen worden verdubbeld” vervangen door de zinsnede “Het misdrijf, vermeld in para-graaf 1, eerste lid, wordt bestraft met een straf van niveau 3”;
4° in paragraaf 2 worden de woorden “de inbreuk” telkens vervangen door de woorden “het misdrijf”;
5° aan paragraaf 2 wordt een tweede lid toegevoegd, dat luidt als volgt:
“In afwijking van artikel 36, negende lid, artikel 38, negende lid, en artikel 52 van het Strafwetboek bedraagt de maximale geldboete altijd 1.600.000 euro.”;
6° er wordt een paragraaf 3 toegevoegd, die luidt als volgt:
“§3. De poging tot het plegen van de misdrijven, vermeld in paragraaf 1 en 2, wordt bestraft met dezelfde straf als het voltooide misdrijf.”.
```

### flemish-enforcement-framework-decree-2023 p-a52a327e2e055e740903b4bb (context by lk-db838fb0-2e22-4568-9299-9f87b45c3612, lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
Art. 84. § 1. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving neemt alle rechtspraak over de handhaving van Vlaamse regelgeving, met inbegrip van de beslissingen die het met toepassing van paragraaf 2 heeft ontvangen, op in een elektronische databank, die via het internet vrij raadpleegbaar is. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving is voor deze databank de verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming.
De arrestendatabank biedt een inzicht in de rechterlijke beoordeling van concrete acties van toezicht, opsporing, vervolging, sanctionering, beveiliging en herstel op grond van Vlaamse regelgeving, zowel voor het verleden als het heden.
De beslissingen, vermeld in het eerste lid, kunnen persoonsgegevens bevatten met betrekking tot vervolgde personen, getuigen, magistraten, deskundigen, toezichthouders of andere vaststellers, beboetingsinstanties, herstelinstanties, houders van zakelijke rechten en burgerlijke of tussenkomende partijen.
De beslissingen, vermeld in het eerste lid, worden bekendgemaakt volgens de regels die van toepassing zijn op het rechtscollege dat ze heeft gewezen. Als de voormelde regels ontbreken, worden de beslissingen, vermeld in het eerste lid geanonimiseerd, tenzij hierdoor het doel, vermeld in het tweede lid, niet kan worden bereikt. In dat laatste geval worden gepseudonimiseerde gegevens gebruikt, of, wanneer ook dit niet volstaat, niet-gepseudonimiseerde gegevens.
§ 2. De griffies van de hoven en rechtbanken bezorgen alle beslissingen op strafgebied die gegrond zijn op strafbaarstellingen in Vlaamse regelgeving aan de entiteit, vermeld in paragraaf 1.
De entiteit, vermeld in paragraaf 1, bezorgt de ontvangen beslissingen onmiddellijk aan de bevoegde administratie, die oordeelt of er burgerlijke of administratieve gevolgen aan moeten worden verbonden.
De entiteit, vermeld in paragraaf 1, houdt alleen de volgende gegevens bij over de ontvangen beslissingen:
1° de datum van ontvangst;
2° het rolnummer;
3° de datum van de beslissing;
4° de naam van het rechtscollege;
5° de datum waarop de eindbeslissing is bezorgd aan de bevoegde administratie.
Afdeling 4. - Publiciteitsverplichtingen
```

### flemish-enforcement-framework-decree-2023 p-4afd6041582b60248bdea64e (cited by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 85. § 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
```

### flemish-enforcement-framework-decree-2023 p-f744e31c03d8860b622c3226 (cited by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 85 TOEKOMSTIG RECHT.
§ 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen;
[1 3° leiden tot het gedogen van een aan een onroerend goed verbonden onregelmatigheid in de zin van artikel 70, § 7]1.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
----------
(1)<DVR 2026-06-05/07, art. 83, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 10. - Aanvullende bepalingen
```

### flemish-enforcement-framework-decree-2023 p-50f3a7d49dc7727cdbf7cc31 (context by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Afdeling 1. - Algemene bepalingen
```

### flemish-enforcement-framework-decree-2023 p-9cc9a712f4f16301b1e272c8 (context by lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
----------
(1)<DVR 2026-06-05/07, art. 81, 006; Inwerkingtreding : 08-09-2026>
Afdeling 2. - Maatregelenregister
```

### flemish-enforcement-framework-decree-2023 p-b6c13d3085cf315cb2af75c2 (cited by lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
Art. 81.De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving houdt een register bij over de gerechtelijke en de bestuurlijke publieke herstel- en beveiligingsmaatregelen.
De entiteit, vermeld in het eerste lid, is verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor het register, vermeld in het eerste lid. Het register, vermeld in het eerste lid, wordt samengesteld door de gegevens van de toezichthouders, de herstelinstanties en het openbaar ministerie samen te voegen.
De gegevens, vermeld in het eerste lid, kunnen pas worden verwerkt nadat een gegevensbeschermingseffectbeoordeling als vermeld in artikel 35 van de algemene verordening gegevensbescherming, is uitgevoerd.
Het register, vermeld in het eerste lid, is bedoeld om de rechtbanken, het openbaar ministerie, de herstelinstanties,[1 en de adviesinstanties die hen bijstaan, de beroepsinstanties voor bestuurlijke herstelbeslissingen of handhavingsverzoeken]1 de beboetingsinstanties, de burgemeesters, de toezichthouders, de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992, de instrumenterende ambtenaren en de vastgoedmakelaars, belast met de overdracht van zakelijke rechten, en de openbare overheden die moeten oordelen over toelatingen, erkenningen en toelagen of andere vormen van steun, in te lichten over het bestaan en de stand van uitvoering van gerechtelijke en bestuurlijke publieke herstel- en beveiligingsmaatregelen of daaraan voorafgaande formele beslissingen.
De informatie uit het register wordt verstrekt:
1° om de in het vierde lid genoemde overheden toe te laten hun acties op het vlak van herstel en beveiliging op elkaar af te stemmen en de regels van samenloop, vermeld in artikel 59 van dit decreet, na te leven;
2° om de uitvoering van de publieke herstel- en beveiligingsmaatregelen te faciliteren;
3° om na te gaan of voldaan is aan de voorwaarden voor het toekennen of het behoud van toelatingen, vergunningen, erkenningen, premies en toelagen;
4° om de partijen bij de overdracht van zakelijke rechten in te lichten over het bestaan van publieke herstel- en beveiligingsmaatregelen of daaraan voorafgaande formele beslissingen met impact op het betrokken onroerend goed;
5° om de legaliteit van de toestand te determineren, veroorzaakt door de feiten die aanleiding gaven tot de handelingen en beslissingen, vermeld in het maatregelenregister.
----------
(1)<DVR 2024-04-26/52, art. 136, 003; Inwerkingtreding : 27-06-2024>
```

### flemish-enforcement-framework-decree-2023 p-f9b34f44fb0925d83e8013a0 (cited by lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
Art. 82. Het maatregelenregister, vermeld in artikel 81, bevat de volgende persoonsgegevens, informatiegegevens en procedure-akten:
1° de beschrijving in tijd, ruimte en materialiteit van de te voorkomen of te herstellen publieke schade of misdrijven, inbreuken en normschendingen;
2° de identificatiegegevens, vermeld in artikel 78, § 1, 1°, van de personen aan wie publieke herstelmaatregelen en beveiligingsmaatregelen zijn opgelegd;
3° de identificatiegegevens, vermeld in artikel 78, § 1, 1°, van de personen, vermeld in hoofdstuk 10, afdeling 7;
4° een digitale toegang tot de volgende bestuursdocumenten, als ze opgenomen zijn in het digitale klassement, vermeld in artikel 4, § 1, derde lid:
a) de aanmaningen, vermeld in artikel 49;
b) de publieke herstelvorderingen, vermeld in artikel 56;
c) de kennisgevingen, vermeld in artikel 53 en 57, en het bijhorende hersteldossier;
d) de bestuurlijke herstelbeslissingen, vermeld in artikel 52, en de administratieve beroepen en de beroepsbeslissingen, vermeld in artikel 98;
e) de beveiligingsbeslissingen of opschriftstelling ervan, en de bekrachtigingsbeslissingen, vermeld in artikel 65 en 67;
f) de uitvoerbare herstelschikkingen, vermeld in artikel 62;
g) de gedinginleidende akten en de rechterlijke beslissingen over publieke herstelvorderingen, bestuurlijke herstel- en beveiligingsbeslissingen en herstelschikkingen;
h) de gedinginleidende akten en de rechterlijke beslissingen, vermeld in artikel 85;
i) de attesten, vermeld in artikel 72 en 85, § 3;
j) de beslissingen tot opheffing of hervorming, vermeld in artikel 51 en 64;
k) de beslissingen die zijn genomen naar aanleiding van het handhavings-verzoek, vermeld in artikel 96;
l) de afzonderlijke akten, vermeld in artikel 85, § 4 en § 5;
De Vlaamse Regering bepaalt welke persoonsgegevens, informatiegegevens en procedure-akten, verkregen of opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in paragraaf 1 vermelde categorieën en raadpleegbaar worden via het maatregelenregister.
```

### flemish-enforcement-framework-decree-2023 p-1a0a766df7575eab3a9f3d99 (cited by lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
Art. 83.§ 1. Voor de doeleinden, vermeld in artikel 81, vierde lid, hebben de instanties, vermeld in artikel 81, vierde lid, toegang tot het maatregelenregister, vermeld in artikel 81.
§ 2. De entiteit, vermeld in artikel 77 van dit decreet, kan aan universiteiten, hogescholen of erkende onderzoeksinstellingen tijdelijk toegang verlenen tot de strikt noodzakelijke gegevens voor wetenschappelijke doeleinden, conform artikel II.38 van het Bestuursdecreet van 7 december 2018.
§ 3. De natuurlijke personen en rechtspersonen, vermeld in artikel 82, eerste lid, 2° en 3°, hebben elektronisch of bij uittreksel toegang tot de gegevens die op hen betrekking hebben.
§ 4. De instrumenterende ambtenaar die belast is met de overdracht van een onroerend goed of de zakelijke rechten die daaraan verbonden zijn, raadpleegt het maatregelenregister, vermeld in artikel 81, elektronisch of bij uittreksel. De instrumenterende ambtenaar heeft alleen toegang tot de gegevens die gerelateerd zijn aan het onroerend goed dat moet worden overgedragen. De instrumenterende ambtenaar brengt de partijen voor het verlijden van de akte op de hoogte van de gegevens die een impact hebben op het over te dragen goed of de zakelijke rechten die daaraan verbonden zijn. De instrumenterende ambtenaar laat de persoonsgegevens weg bij die kennisgeving maar vermeldt ze in de akte.
§ 5. De vastgoedmakelaar die belast is met de overdracht van een onroerend goed of de zakelijke rechten die daaraan verbonden zijn, raadpleegt het maatregelenregister, vermeld in artikel 81, elektronisch of bij uittreksel. De toegang van de vastgoedmakelaar is beperkt tot volgende gegevens, in zoverre die gerelateerd zijn aan het onroerend goed dat moet worden overgedragen:
1° de gegevens, bedoeld in artikel 82, eerste lid, 1°, van dit decreet;
2° de datum en het type van de bestuursdocumenten, vermeld artikel 82, eerste lid, 4°, van dit decreet, zonder toegang tot de bestuursdocumenten zelf.
De vastgoedmakelaar vermeldt bij het voeren van publiciteit en het opmaken van onderhandse overeenkomsten de gegevens die een impact hebben op het over te dragen goed of de zakelijke rechten die daaraan verbonden zijn, met weglating van eventuele persoonsgegevens.
§ 6. De toegang, vermeld in paragraaf 1 en 2, vereist een voorafgaandelijk protocol als vermeld in artikel 8 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer. Voor de toegang, vermeld in paragraaf 4, en de toegang van vastgoedmakelaars, vermeld in paragraaf 5, volstaat een voorafgaandelijk protocol met respectievelijk de Federatie van Notarissen en het Beroepsinstituut van Vastgoedmakelaars.
[2 De toegang voor notarissen en vastgoedmakelaars, vermeld in paragraaf 4 en 5, wordt verzekerd via het Vastgoedinformatieplatform, vermeld in artikel 2, 20°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform.]2
[1 De Vlaamse Regering kan de consultatie van het maatregelenregister, vermeld in artikel 81, eerste lid, door de instrumenterende ambtenaar, vermeld in paragraaf 4, en de vastgoedmakelaar, vermeld in paragraaf 5, afhankelijk stellen van het betalen van een retributie.]1
Onverminderd de sanctie bepaald in artikel 103 van dit decreet, kan het gebruik van de toegang tot het maatregelenregister voor andere doeleinden dan vermeld in het eerste lid, ertoe leiden dat verdere toegang wordt ontzegd aan de betrokkenen.
----------
(1)<DVR 2025-12-19/56, art. 71, 005; Inwerkingtreding : 01-01-2026>
(2)<DVR 2026-06-05/07, art. 82, 006; Inwerkingtreding : 12-06-2026>
Afdeling 3. - Arrestendatabank
```

### flemish-enforcement-framework-decree-2023-codex p-53e45cb423305cf1d3df3359 (context by lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
§2. In afwijking van paragraaf 1 geldt voor persoonsgegevens, opgenomen in de arrestendatabank, vermeld in artikel 84, een bewaartermijn van onbepaalde duur.
```

### flemish-enforcement-framework-decree-2023-codex p-2d27a25587bbb863199c3194 (cited by lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving houdt een register bij over de gerechtelijke en de bestuurlijke publieke herstel- en beveiligingsmaatregelen.
De entiteit, vermeld in het eerste lid, is verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor het register, vermeld in het eerste lid. Het register, vermeld in het eerste lid, wordt samengesteld door de gegevens van de toezichthouders, de herstelinstanties en het openbaar ministerie samen te voegen.
De gegevens, vermeld in het eerste lid, kunnen pas worden verwerkt nadat een gegevensbeschermingseffectbeoordeling als vermeld in artikel 35 van de algemene verordening gegevensbescherming, is uitgevoerd.
Het register, vermeld in het eerste lid, is bedoeld om de rechtbanken, het openbaar ministerie, de herstelinstanties en de adviesinstanties die hen bijstaan, de beroepsinstanties voor bestuurlijke herstelbeslissingen of handhavingsverzoeken, de beboetingsinstanties, de burgemeesters, de toezichthouders, de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992, de instrumenterende ambtenaren en de vastgoedmakelaars, belast met de overdracht van zakelijke rechten, en de openbare overheden die moeten oordelen over toelatingen, erkenningen en toelagen of andere vormen van steun, in te lichten over het bestaan en de stand van uitvoering van gerechtelijke en bestuurlijke publieke herstel- en beveiligingsmaatregelen of daaraan voorafgaande formele beslissingen.
De informatie uit het register wordt verstrekt:
1° om de in het vierde lid genoemde overheden toe te laten hun acties op het vlak van herstel en beveiliging op elkaar af te stemmen en de regels van samenloop, vermeld in artikel 59 van dit decreet, na te leven;
2° om de uitvoering van de publieke herstel- en beveiligingsmaatregelen te faciliteren;
3° om na te gaan of voldaan is aan de voorwaarden voor het toekennen of het behoud van toelatingen, vergunningen, erkenningen, premies en toelagen;
4° om de partijen bij de overdracht van zakelijke rechten in te lichten over het bestaan van publieke herstel- en beveiligingsmaatregelen of daaraan voorafgaande formele beslissingen met impact op het betrokken onroerend goed;
5° om de legaliteit van de toestand te determineren, veroorzaakt door de feiten die aanleiding gaven tot de handelingen en beslissingen, vermeld in het maatregelenregister.
```

### flemish-enforcement-framework-decree-2023-codex p-59263dca5ee0826c736c3dd8 (context by lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
Derden die rechtstreeks in hun belangen geschaad worden door een misdrijf, inbreuk of normschending, kunnen de bevoegde herstelinstantie verzoeken om publieke herstel- en beveiligingsmaatregelen te nemen of te doen opleggen.
Het verzoek, vermeld in het eerste lid, is alleen ontvankelijk als aan al de volgende voorwaarden is voldaan:
1° in het verzoek wordt aannemelijk gemaakt dat een misdrijf, inbreuk of normschending is gepleegd, met rechtstreekse schade voor de verzoeker tot gevolg;
2° in het verzoek wordt aannemelijk gemaakt dat het opleggen van publieke herstel- en beveiligingsmaatregelen een einde zou kunnen stellen aan de schade, vermeld in punt 1°, of die zou kunnen inperken;
3° in het verzoek wordt een overzicht gegeven van alle eerdere verzoeken die de verzoeker heeft gericht tot herstelinstanties over dezelfde schade;
4° het verzoek is niet strijdig met bestaande rechterlijke uitspraken of bestuurlijke beslissingen met publieke herstel- of beveiligingsmaatregelen in de zin van dit decreet als voorwerp, zelfs al zijn ze nog niet definitief.
Het verzoek, vermeld in het eerste lid, kan ook worden ingesteld door een overheid of een rechtspersoon die voldoet aan de voorwaarden, vermeld in artikel 1 van de wet van 12 januari 1993 betreffende een vorderingsrecht inzake bescherming van het leefmilieu. In dat geval geldt de vereiste van rechtstreekse schade voor de verzoeker niet.
De Vlaamse Regering kan de voorwaarden bepalen voor de indiening en de behandeling van het verzoek, vermeld in het eerste lid, en het beroep tegen de beslissingen over het verzoek.
De inwilliging van het verzoek, vermeld in het eerste lid, verplicht de herstelinstantie om een gerechtelijke of bestuurlijke procedure te initiëren die gericht is op herstel of beveiliging tegen de vermoedelijke overtreders, conform dit decreet.
```

### flemish-enforcement-framework-decree-2023-codex p-698ebd4718994de732972228 (context by lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
§4. De toegang, vermeld in paragraaf 1 en 2, vereist een voorafgaandelijk protocol als vermeld in artikel 8 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
```

### flemish-enforcement-framework-decree-2023-codex p-249c9a38e80f9c6ad10931bc (cited by lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
Het maatregelenregister, vermeld in artikel 81, bevat de volgende persoonsgegevens, informatiegegevens en procedure-akten:
1° de beschrijving in tijd, ruimte en materialiteit van de te voorkomen of te herstellen publieke schade of misdrijven, inbreuken en normschendingen;
2° de identificatiegegevens, vermeld in artikel 78, §1, 1°, van de personen aan wie publieke herstelmaatregelen en beveiligingsmaatregelen zijn opgelegd;
3° de identificatiegegevens, vermeld in artikel 78, §1, 1°, van de personen, vermeld in hoofdstuk 10, afdeling 7;
4° een digitale toegang tot de volgende bestuursdocumenten, als ze opgenomen zijn in het digitale klassement, vermeld in artikel 4, §1, derde lid:
a) de aanmaningen, vermeld in artikel 49;
b) de publieke herstelvorderingen, vermeld in artikel 56;
c) de kennisgevingen, vermeld in artikel 53 en 57, en het bijhorende hersteldossier;
d) de bestuurlijke herstelbeslissingen, vermeld in artikel 52, en de administratieve beroepen en de beroepsbeslissingen, vermeld in artikel 98;
e) de beveiligingsbeslissingen of opschriftstelling ervan, en de bekrachtigingsbeslissingen, vermeld in artikel 65 en 67;
f) de uitvoerbare herstelschikkingen, vermeld in artikel 62;
g) de gedinginleidende akten en de rechterlijke beslissingen over publieke herstelvorderingen, bestuurlijke herstel- en beveiligingsbeslissingen en herstelschikkingen;
h) de gedinginleidende akten en de rechterlijke beslissingen, vermeld in artikel 85;
i) de attesten, vermeld in artikel 72 en 85, §3;
j) de beslissingen tot opheffing of hervorming, vermeld in artikel 51 en 64;
k) de beslissingen die zijn genomen naar aanleiding van het handhavingsverzoek, vermeld in artikel 96;
l) de afzonderlijke akten, vermeld in artikel 85, §4 en §5;
De Vlaamse Regering bepaalt welke persoonsgegevens, informatiegegevens en procedure-akten, verkregen of opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in paragraaf 1 vermelde categorieën en raadpleegbaar worden via het maatregelenregister.
```

### flemish-enforcement-framework-decree-2023-codex p-73c6c9550759491491afee16 (context by lk-dce89627-61e6-4b75-b64c-019aafa4a6df)

```text
§1. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving neemt alle rechtspraak over de handhaving van Vlaamse regelgeving, met inbegrip van de beslissingen die het met toepassing van paragraaf 2 heeft ontvangen, op in een elektronische databank, die via het internet vrij raadpleegbaar is. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving is voor deze databank de verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming.
De arrestendatabank biedt een inzicht in de rechterlijke beoordeling van concrete acties van toezicht, opsporing, vervolging, sanctionering, beveiliging en herstel op grond van Vlaamse regelgeving, zowel voor het verleden als het heden.
De beslissingen, vermeld in het eerste lid, kunnen persoonsgegevens bevatten met betrekking tot vervolgde personen, getuigen, magistraten, deskundigen, toezichthouders of andere vaststellers, beboetingsinstanties, herstelinstanties, houders van zakelijke rechten en burgerlijke of tussenkomende partijen.
De beslissingen, vermeld in het eerste lid, worden bekendgemaakt volgens de regels die van toepassing zijn op het rechtscollege dat ze heeft gewezen. Als de voormelde regels ontbreken, worden de beslissingen, vermeld in het eerste lid geanonimiseerd, tenzij hierdoor het doel, vermeld in het tweede lid, niet kan worden bereikt. In dat laatste geval worden gepseudonimiseerde gegevens gebruikt, of, wanneer ook dit niet volstaat, niet-gepseudonimiseerde gegevens.
```

### flemish-enforcement-framework-decree-2023 p-153dc4a2bf5bd97d17eff0ad (context by lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8)

```text
Art. 77.De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving houdt een register bij van de natuurlijke personen of rechtspersonen die met toepassing van dit decreet het voorwerp hebben uitgemaakt van een beslissing als vermeld in artikel 38, § 2, eerste lid, 3°.
De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving is verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor het register, vermeld in het eerste lid. Het register, vermeld in het eerste lid, wordt samengesteld door de gegevens van de Vlaamse inspectiediensten en de beboetingsinstanties samen te voegen. Die gegevens kunnen pas worden verwerkt nadat een gegevensbeschermingseffectbeoordeling als vermeld in artikel 35 van de algemene verordening gegevensbescherming, is uitgevoerd.
Het register, vermeld in het eerste lid, heeft de volgende doelstellingen:
1° het openbaar ministerie, het Handhavingscollege en de herstelinstanties toelaten om na te gaan of de beboetingsinstantie het bestuurlijk spoor heeft geopend;
2° de uitvoering van de bestuurlijke sancties door de beboetingsinstanties verzekeren;
3° de beboetingsinstanties, het openbaar ministerie en het Handhavingscollege in staat stellen om na te gaan of er al eerder sancties voor dezelfde feiten dan wel voor andere feiten, verbonden door eenheid van opzet met de te vervolgen of vervolgde feiten, zijn opgelegd;
4° de frequentie en de omstandigheden inschatten waarmee en waarin de te vervolgen of vervolgde feiten zijn gepleegd;
5° de legaliteit determineren van de toestand, veroorzaakt door de feiten die aanleiding gaven tot de in het bestuurlijk sanctieregister opgenomen vervolging.
Onverminderd de sanctie bepaald in artikel 103 van dit decreet, kan het gebruik van de toegang tot het bestuurlijk sanctieregister voor andere doeleinden dan vermeld in het derde lid, ertoe leiden dat verdere toegang wordt ontzegd aan de betrokkenen.
(NOTA : bij arrest nr. 23/2025 van 13-02-2025 (2025-02-13/10, B.St. 10-03-2025, p. 33761), heeft het Grondwettelijk Hof de woorden " het Handhavingscollege " in artikel 77, derde lid, 1°, de woorden " en het Handhavingscollege " in artikel 77, derde lid, 3° vernietigd)
```

### flemish-enforcement-framework-decree-2023 p-c409109f89f873365f370b4f (cited by lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8)

```text
Art. 78. § 1. Het bestuurlijk sanctieregister, vermeld in artikel 77, bevat de volgende persoonsgegevens, informatiegegevens en procedure-akten:
1° het rijksregisternummer, BIS-nummer, ondernemingsnummer of buitenlands btw-nummer van de natuurlijke personen en rechtspersonen die het voorwerp uitmaken van de bestuurlijke sanctie, en hun naam, voornamen, geboortedatum en -plaats, datum van overlijden, nationaliteit, verblijfplaats of maatschappelijke zetel;
2° de omschrijving van de gepleegde feiten in tijd, ruimte en materialiteit;
3° de beslissingen van de beboetingsinstanties, vermeld in artikel 38, § 2, eerste lid, 3° ;
4° de voorstellen tot betaling van een geldsom die tijdig en integraal betaald zijn; 5° de onmiddellijke inningen, vermeld in hoofdstuk 10, afdeling 2;
6° de definitieve bestuurlijke sancties of de definitieve beslissing om geen bestuurlijke sancties op te leggen die uitgesproken zijn naar aanleiding van de beslissingen, vermeld in punt 3° ;
7° een toegang tot het bestuurlijk sanctiedossier dat verbonden is aan de beslissingen, vermeld in punt 3° tot en met 6°.
De Vlaamse Regering bepaalt welke persoonsgegevens, informatiegegevens en procedure-akten, verkregen of opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën en raadpleegbaar worden via het sanctieregister.
§ 2. De gegevens, vermeld in paragraaf 1, worden na respectievelijk tien of zes jaar geschrapt uit het sanctieregister, al naargelang ze betrekking hebben op misdrijven of inbreuken.
De termijn, vermeld in het eerste lid, begint vanaf een van de volgende data:
1° de datum van de integrale en tijdige betaling, vermeld in paragraaf 1, 4°, of de onmiddellijke inning, vermeld in paragraaf 1, 5° ;
2° de datum waarop de bestuurlijke sancties of de beslissing om geen bestuurlijke sancties op te leggen definitief zijn geworden;
3° de datum van de beslissing, vermeld in paragraaf 1, 3°, als de gebeurtenissen, vermeld in punt 1° en 2°, zich niet hebben voorgedaan.
```

### flemish-enforcement-framework-decree-2023 p-b8efa176eae430aed70b1162 (context by lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8)

```text
Art. 79.§ 1. Voor de doelstellingen, vermeld in artikel 77, derde lid, hebben de beboetingsinstanties, het openbaar ministerie het Handhavingscollege en de herstelinstanties toegang tot het bestuurlijk sanctieregister, vermeld in artikel 77.
§ 2. De entiteit, vermeld in artikel 77 van dit decreet, kan aan universiteiten, hogescholen of erkende onderzoeksinstellingen tijdelijk toegang verlenen tot de strikt noodzakelijke gegevens voor wetenschappelijke doeleinden, conform artikel II.38 van het Bestuursdecreet van 7 december 2018.
§ 3. De natuurlijke personen en rechtspersonen, vermeld in artikel 78, § 1, 1°, hebben elektronisch of bij uittreksel toegang tot de gegevens die op hen betrekking hebben.
De natuurlijke personen en rechtspersonen, vermeld in artikel 78, § 1, 1°, kunnen verzoeken om een uittreksel waarin uitsluitend gegevens zijn opgenomen over de definitief opgelegde bestuurlijke sancties, vermeld in artikel 78, § 1, 6°.
§ 4. De toegang, vermeld in paragraaf 1 en 2, vereist een voorafgaandelijk protocol als vermeld in artikel 8 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
(NOTA : bij arrest nr. van 13-02-2025 (2025-02-13/10, B.St. 10-03-2025, p. 33761), heeft het Grondwettelijk Hof de woorden " het Handhavingscollege " in artikel 79, § 1 vernietigd)
```

### flemish-enforcement-framework-decree-2023-codex p-db5637a64377a605421303c0 (context by lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8)

```text
De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving houdt een register bij van de natuurlijke personen of rechtspersonen die met toepassing van dit decreet het voorwerp hebben uitgemaakt van een beslissing als vermeld in artikel 38, §2, eerste lid, 3°.
De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving is verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming voor het register, vermeld in het eerste lid. Het register, vermeld in het eerste lid, wordt samengesteld door de gegevens van de Vlaamse inspectiediensten en de beboetingsinstanties samen te voegen. Die gegevens kunnen pas worden verwerkt nadat een gegevensbeschermingseffectbeoordeling als vermeld in artikel 35 van de algemene verordening gegevensbescherming, is uitgevoerd.
Het register, vermeld in het eerste lid, heeft de volgende doelstellingen:
1° het openbaar ministerie, en de herstelinstanties toelaten om na te gaan of de beboetingsinstantie het bestuurlijk spoor heeft geopend;
2° de uitvoering van de bestuurlijke sancties door de beboetingsinstanties verzekeren;
3° de beboetingsinstanties, het openbaar ministerie in staat stellen om na te gaan of er al eerder sancties voor dezelfde feiten dan wel voor andere feiten, verbonden door eenheid van opzet met de te vervolgen of vervolgde feiten, zijn opgelegd;
4° de frequentie en de omstandigheden inschatten waarmee en waarin de te vervolgen of vervolgde feiten zijn gepleegd;
5° de legaliteit determineren van de toestand, veroorzaakt door de feiten die aanleiding gaven tot de in het bestuurlijk sanctieregister opgenomen vervolging.
Onverminderd de sanctie bepaald in artikel 103 van dit decreet, kan het gebruik van de toegang tot het bestuurlijk sanctieregister voor andere doeleinden dan vermeld in het derde lid, ertoe leiden dat verdere toegang wordt ontzegd aan de betrokkenen.
```

### flemish-enforcement-framework-decree-2023-codex p-04499be702ffb974fdab8be9 (cited by lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8)

```text
§1. Het bestuurlijk sanctieregister, vermeld in artikel 77, bevat de volgende persoonsgegevens, informatiegegevens en procedure-akten:
1° het rijksregisternummer, BIS-nummer, ondernemingsnummer of buitenlands btw-nummer van de natuurlijke personen en rechtspersonen die het voorwerp uitmaken van de bestuurlijke sanctie, en hun naam, voornamen, geboortedatum en -plaats, datum van overlijden, nationaliteit, verblijfplaats of maatschappelijke zetel;
2° de omschrijving van de gepleegde feiten in tijd, ruimte en materialiteit;
3° de beslissingen van de beboetingsinstanties, vermeld in artikel 38, §2, eerste lid, 3°;
4° de voorstellen tot betaling van een geldsom die tijdig en integraal betaald zijn;
5° de onmiddellijke inningen, vermeld in hoofdstuk 10, afdeling 2;
6° de definitieve bestuurlijke sancties of de definitieve beslissing om geen bestuurlijke sancties op te leggen die uitgesproken zijn naar aanleiding van de beslissingen, vermeld in punt 3°;
7° een toegang tot het bestuurlijk sanctiedossier dat verbonden is aan de beslissingen, vermeld in punt 3° tot en met 6°.
De Vlaamse Regering bepaalt welke persoonsgegevens, informatiegegevens en procedureakten, verkregen of opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën en raadpleegbaar worden via het sanctieregister.
```

### flemish-enforcement-framework-decree-2023-codex p-7b18a39424bc4de9d048f808 (context by lk-de435268-4c6b-456c-b1cb-b5b45d35e8d8)

```text
§2. De gegevens, vermeld in paragraaf 1, worden na respectievelijk tien of zes jaar geschrapt uit het sanctieregister, al naargelang ze betrekking hebben op misdrijven of inbreuken.
De termijn, vermeld in het eerste lid, begint vanaf een van de volgende data:
1° de datum van de integrale en tijdige betaling, vermeld in paragraaf 1, 4°, of de onmiddellijke inning, vermeld in paragraaf 1, 5°;
2° de datum waarop de bestuurlijke sancties of de beslissing om geen bestuurlijke sancties op te leggen definitief zijn geworden;
3° de datum van de beslissing, vermeld in paragraaf 1, 3°, als de gebeurtenissen, vermeld in punt 1° en 2°, zich niet hebben voorgedaan.
```

### flemish-enforcement-framework-decree-2023 p-1fae33ab16f12c10bd0a8cea (context by lk-e20dc300-d250-4af5-a823-ba43df539275)

```text
Art. 72 TOEKOMSTIG RECHT.
Personen die de aan hen opgelegde publieke herstel- en beveiligingsmaatregelen uitvoeren, melden dat onmiddellijk aan de [1 de toezichthouder of herstelinstantie die ze heeft opgelegd]1. De Vlaamse Regering [1 kan de manier bepalen waarop de melding gebeurt en]1 kan bepalen dat bij de melding stukken en bewijselementen moeten worden gevoegd, die het gemelde herstel aannemelijk maken.
De [1 toezichthouder of herstelinstantie, vermeld in het eerste lid,]1 controleert de melding, en brengt de melder op de hoogte van het resultaat van de controle. Als de volledige uitvoering van de opgegeven maatregelen kan worden vastgesteld, wordt een attest van uitvoering opgemaakt en bezorgd aan de melder en eventuele andere herstelplichtigen.
De Vlaamse Regering kan bepalen dat voor de controle, vermeld in het tweede lid, kosten worden aangerekend die verhaalbaar zijn op de melder en eventuele andere herstelplichtigen.
Behalve in geval van bewijs van het tegendeel, geldt alleen het attest van uitvoering als bewijs van het herstel en van de datum van het herstel.
----------
(1)<DVR 2026-06-05/07, art. 80, 006; Inwerkingtreding : 08-09-2026>
Afdeling 2. - De toebedeling van handhavingsopbrengsten
```

### flemish-enforcement-framework-decree-2023 p-0268b2570f9996d0d2bef281 (cited by lk-e20dc300-d250-4af5-a823-ba43df539275)

```text
Art. 73. Opbrengsten die verkregen zijn uit de toepassing van dit decreet, komen toe aan de overheid namens wie ze worden geïnd, en zijn voorbestemd voor de financiering van handhavingsopdrachten of acties ter ondersteuning van het door de geschonden regelgeving beschermde algemeen belang. De Vlaamse Regering kan nadere regels bepalen met betrekking tot de bestemming van de opbrengsten.
In afwijking van het eerste lid kan de Vlaamse Regering bepalen dat de opbrengsten worden verdeeld tussen de Vlaamse overheid en de gemeenten volgens de criteria die ze bepaalt en rekening houdend met de inspanningen die deze overheden leveren in het handhavingsproces dat de opbrengsten genereert.
Voor de toepassing van het tweede lid, worden de inspanningen van de lokale politie en de intergemeentelijke samenwerkingsverbanden beschouwd als inspanningen, geleverd door de gemeenten.
HOOFDSTUK 7. - Rechtsbescherming van derden
```

### flemish-enforcement-framework-decree-2023 p-8e419c3fb1e80c89859504f9 (context by lk-e20dc300-d250-4af5-a823-ba43df539275)

```text
Art. 74.[1 De Raad van State oordeelt met volle rechtsmacht over het beroep van derden tegen beslissingen of herstelschikkingen die tot stand zijn gekomen, conform dit decreet.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister ]1.
----------
(1)<DVR 2025-12-12/26, art. 10, 004; Inwerkingtreding : 25-01-2026>
```

### flemish-enforcement-framework-decree-2023-codex p-70cc502af207922e2076ae7a (context by lk-e20dc300-d250-4af5-a823-ba43df539275)

```text
De herstelinstantie kan aan de voorzitter van de rechtbank van eerste aanleg verzoeken om beveiligingsmaatregelen te bevelen als ernstige schade aan publieke belangen die door Vlaamse regelgeving is beschermd, imminent is.
```

### flemish-enforcement-framework-decree-2023-codex p-53ccec6cd3371ef3712fcc15 (cited by lk-e20dc300-d250-4af5-a823-ba43df539275)

```text
Opbrengsten die verkregen zijn uit de toepassing van dit decreet, komen toe aan de overheid namens wie ze worden geïnd, en zijn voorbestemd voor de financiering van handhavingsopdrachten of acties ter ondersteuning van het door de geschonden regelgeving beschermde algemeen belang. De Vlaamse Regering kan nadere regels bepalen met betrekking tot de bestemming van de opbrengsten.
In afwijking van het eerste lid kan de Vlaamse Regering bepalen dat de opbrengsten worden verdeeld tussen de Vlaamse overheid en de gemeenten volgens de criteria die ze bepaalt en rekening houdend met de inspanningen die deze overheden leveren in het handhavingsproces dat de opbrengsten genereert.
Voor de toepassing van het tweede lid, worden de inspanningen van de lokale politie en de intergemeentelijke samenwerkingsverbanden beschouwd als inspanningen, geleverd door de gemeenten.
```

### flemish-enforcement-framework-decree-2023-codex p-30da241a574e62106a7018b5 (context by lk-e20dc300-d250-4af5-a823-ba43df539275)

```text
De Raad van State oordeelt met volle rechtsmacht over het beroep van derden tegen beslissingen of herstelschikkingen die tot stand zijn gekomen, conform dit decreet.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister.
```

### flemish-enforcement-framework-decree-2023 p-1d5a1edd30f4ecaeb5dc2623 (context by lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
Art. 87. § 1. Bij de vaststelling van een misdrijf of een inbreuk kunnen de toezichthouders die daarvoor gemachtigd zijn door de Vlaamse Regering, ter plaatse overgaan tot onmiddellijke inning van een bestuurlijke geldboete ten aanzien van de personen, vermeld in artikel 27. De voormelde toezichthouders doen dat in overeenstemming met de algemene beleidslijnen, vermeld in hoofdstuk 8.
§ 2. De bestuurlijke geldboete is in het geval, vermeld in paragraaf 1, gelijk aan het minimumbedrag van de bestuurlijke geldboete die door de beboetingsinstantie voor de inbreuk of het misdrijf kan worden opgelegd.
De bedragen, vermeld in het eerste lid, worden verdubbeld als de nieuwe inbreuk of het nieuwe misdrijf is gepleegd binnen een periode van drie jaar die volgt op de datum waarop aan de te beboeten persoon een definitieve bestuurlijke geldboete of een definitieve strafrechtelijke sanctie is opgelegd voor gelijksoortige inbreuken of misdrijven.
§ 3. De betaling van de bestuurlijke geldboete in het kader van een onmiddellijke inning doet de strafvordering vervallen en maakt een bestuurlijke vervolging onmogelijk.
```

### flemish-enforcement-framework-decree-2023 p-7f0a619bb50f8dcda2028885 (cited by lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
Art. 88. § 1. Als noch de overtreder, noch de onderneming, vermeld in artikel 27, § 3, een woonplaats, vaste verblijfplaats of maatschappelijke zetel heeft in België en als ze niet instemmen met de onmiddellijke inning van de bestuurlijke geldboete, wordt het bedrag van de bestuurlijke geldboete verplicht in consignatie gegeven.
§ 2. Als de verplichte consignatie, vermeld in paragraaf 1, niet mogelijk is, kunnen zaken die gediend hebben of bestemd waren voor het plegen van het misdrijf of de inbreuk, er het voorwerp van hebben uitgemaakt of eruit voortkomen, op kosten en risico van de overtreder worden ingehouden tot het bedrag van de bestuurlijke geldboete in consignatie is gegeven en het bewijs geleverd wordt dat eventuele bewaringskosten voldaan zijn.
§ 3. De toezichthouder brengt de beboetingsinstantie en, in geval van misdrijven, het openbaar ministerie op de hoogte van de consignatie en inhouding. Het openbaar ministerie kan beslissen tot de omzetting van de consignatie en inhouding naar strafrechtelijk beslag, zolang de strafvordering nog niet is vervallen.
§ 4. Na de definitieve beslissing over de strafvordering of de bestuurlijke vervolging worden het geconsigneerde bedrag of de ingehouden zaken teruggegeven als het bewijs wordt geleverd dat aan alle geldelijke verplichtingen is voldaan ingevolge die definitieve beslissing, met inbegrip van eventuele bewaringskosten. Tot teruggave wordt ook overgegaan als binnen het jaar na de consignatie of de inhouding geen vervolging is ingesteld.
In afwijking van het eerste lid verrekent de beboetingsinstantie in haar beslissing over de bestuurlijke vervolging het geconsigneerde bedrag met de bedragen die ze oplegt, en beveelt ze de teruggave van een eventueel batig saldo.
§ 5. Als de bedragen die in de definitieve beslissing worden opgelegd, met inbegrip van eventuele bewaarkosten, niet worden betaald binnen de betalingstermijn die daarvoor bepaald is, kunnen de ingehouden zaken worden verkocht tot voldoening van de openstaande schuld. Onverkoopbare zaken, met inbegrip van zaken waarvan de waarde de verwachte kosten van verkoop niet overstijgt, kunnen worden vernietigd op kosten van de overtreder.
Afdeling 3. - Bestuurlijk beslag
```

### flemish-enforcement-framework-decree-2023 p-9409be76f8dfa264042c345e (context by lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
Art. 89. Op verzoek van de toezichthouder die een maatregel van bewaring als vermeld in artikel 17 heeft genomen, beslist de beboetingsinstantie over de omzetting ervan naar bestuurlijk beslag.
Tot omzetting als vermeld in het eerste lid wordt alleen beslist in een van de volgende gevallen:
1° als de verzekerde bewaring nog altijd noodzakelijk is voor het bewijs van een misdrijf of inbreuk met het oog op een bestuurlijke vervolging;
2° als de in bewaring genomen voorwerpen, dragers van informatie en documenten het voorwerp kunnen uitmaken van de sanctie van verbeurdverklaring, vermeld in artikel 29, 1° en 2°, en het opleggen van die sanctie opportuun lijkt.
De beslissing tot omzetting wordt met een beveiligde zending bezorgd aan de houder, vermeld in artikel 17.
```

### flemish-enforcement-framework-decree-2023-codex p-81bd63bc53a95883300d20fa (context by lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
§3. De toezichthouder brengt de beboetingsinstantie en, in geval van misdrijven, het openbaar ministerie op de hoogte van de consignatie en inhouding. Het openbaar ministerie kan beslissen tot de omzetting van de consignatie en inhouding naar strafrechtelijk beslag, zolang de strafvordering nog niet is vervallen.
```

### flemish-enforcement-framework-decree-2023-codex p-3e2d541b09682c2b3711e269 (cited by lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
§4. Na de definitieve beslissing over de strafvordering of de bestuurlijke vervolging worden het geconsigneerde bedrag of de ingehouden zaken teruggegeven als het bewijs wordt geleverd dat aan alle geldelijke verplichtingen is voldaan ingevolge die definitieve beslissing, met inbegrip van eventuele bewaringskosten. Tot teruggave wordt ook overgegaan als binnen het jaar na de consignatie of de inhouding geen vervolging is ingesteld.
In afwijking van het eerste lid verrekent de beboetingsinstantie in haar beslissing over de bestuurlijke vervolging het geconsigneerde bedrag met de bedragen die ze oplegt, en beveelt ze de teruggave van een eventueel batig saldo.
```

### flemish-enforcement-framework-decree-2023-codex p-3944bde137eb7ebce3d050bb (context by lk-f8a1e099-a184-455e-a6ac-10dcbe2654f3)

```text
§5. Als de bedragen die in de definitieve beslissing worden opgelegd, met inbegrip van eventuele bewaarkosten, niet worden betaald binnen de betalingstermijn die daarvoor bepaald is, kunnen de ingehouden zaken worden verkocht tot voldoening van de openstaande schuld. Onverkoopbare zaken, met inbegrip van zaken waarvan de waarde de verwachte kosten van verkoop niet overstijgt, kunnen worden vernietigd op kosten van de overtreder.
```

### flemish-foreign-workers-government-decree-2018 p-4e568b408c48fab39d8b1c2f (context by lk-c05c33b8-a757-44e0-9943-e71a29498783)

```text
§3. De toelating tot arbeid voor bepaalde duur overeenkomstig hoofdstuk 9 wordt toegekend als de onderdaan van een derde land minimaal 80 procent van een voltijdse tewerkstelling presteert.
De voorwaarde van het presteren van minimaal 80 procent van een voltijdse tewerkstelling als vermeld in het eerste lid, geldt niet voor aanvragen overeenkomstig artikel 17 .
```

### flemish-foreign-workers-government-decree-2018 p-8e90c180a004a4840f519b10 (cited by lk-c05c33b8-a757-44e0-9943-e71a29498783)

```text
Overeenkomstig artikel 4, §2, tweede lid, van de wet van 30 april 1999 kan de toelating tot arbeid van bepaalde duur in de volgende gevallen worden toegekend als de werknemer in België is binnengekomen voor de werkgever de toelating tot arbeid heeft verkregen en als de werknemer voldoet aan de verblijfsvoorwaarden, vermeld in artikel 61/25-2, §2, van de wet van 15 december 1980:
1° voor de tewerkstelling van de buitenlandse onderdanen, vermeld in artikel 17, met uitzondering van de personen, vermeld in punt 7°, voor de aanvragen van toelating tot arbeid in het kader van de vergunning voor een persoon die binnen een onderneming overgeplaatst is;
2° voor de tewerkstelling van de buitenlandse onderdanen die het statuut van langdurig ingezeten onderdanen in een andere lidstaat van de Europese Unie hebben verkregen krachtens wetgeving of reglementering ter omzetting van richtlijn 2003/109/EG van de Raad van 25 november 2003 betreffende de status van langdurig ingezeten onderdanen van derde landen;
3° voor de tewerkstelling van de buitenlandse onderdanen, vermeld in artikel 18, §2.
Met toepassing van het eerste lid gelden voor de aanvraag van bijzondere categorieën van werknemers, vermeld in hoofdstuk 8, de volgende verblijfsvoorwaarden:
1° de voorwaarden, vermeld in artikel 61/27-1, §2, van de wet van 15 december 1980, als het de aanvraag van de blauwe kaart betreft;
2° de voorwaarden, vermeld in artikel 61/12, §3, van de wet van 15 december 1980, als het de aanvraag van een onderzoeker betreft;
3° de voorwaarden, vermeld in artikel 61/13/18, §3, van de wet van 15 december 1980, als het de aanvraag van een stagiair betreft,
4° de voorwaarden, vermeld in artikel 61/13/27, §3, van de wet van 15 december 1980, als het de aanvraag van een vrijwilliger betreft.
```

### flemish-foreign-workers-government-decree-2018 p-69318745dae7d7d0fe90343d (context by lk-c05c33b8-a757-44e0-9943-e71a29498783)

```text
Onverminderd gunstiger bepalingen in internationale akkoorden, worden de volgende personen toegelaten tot arbeid voor onbepaalde duur:
1° de buitenlandse onderdanen die beschikken over een wettig verblijf in België en die bewijzen dat ze er vier jaar arbeid hebben verricht gedurende vijf jaar onmiddellijk voorafgaand aan de aanvraag;
2° de buitenlandse onderdanen die het statuut van langdurig ingezeten onderdanen in een andere lidstaat van de Europese Unie hebben verkregen krachtens wetgeving of reglementering ter omzetting van richtlijn 2003/109/EG van de Raad van 25 november 2003 betreffende de status van langdurig ingezeten onderdanen van derde landen, die beschikken over een wettig verblijf in België en die bewijzen dat ze er twaalf maanden arbeid hebben verricht gedurende maximaal achttien maanden onmiddellijk voorafgaand aan de aanvraag.
Voor de toepassing van het eerste lid worden met arbeidsperioden gelijkgesteld de perioden van algehele arbeidsongeschiktheid als gevolg van een ziekte, beroepsziekte, arbeidsongeval of tijdelijke werkloosheid, die zich voordeden op een moment dat de betrokkene op regelmatige wijze tewerkgesteld was door een in België gevestigde werkgever.
Onder tijdelijke werkloosheid wordt het volgende verstaan: tijdelijke werkloosheid wegens overmacht, slecht weer, collectieve sluiting, staking of lock-out.
De volgende perioden van arbeid komen niet in aanmerking voor de toepassing van het eerste lid:
1° de perioden die gedekt zijn door toelatingen tot arbeid die toegekend zijn op basis van artikel 2, § 1, 2°, of voor prestaties buiten de arbeidsovereenkomst;
2° de perioden die gedekt zijn door toelatingen tot arbeid voor werknemers die door een arbeidsovereenkomst verbonden blijven met een in het buitenland gevestigde werkgever;
3° de perioden die verricht zijn met toepassing van de normen voor de tewerkstelling van buitenlandse werknemers in het kader van de specifieke verblijfssituatie van de betrokken personen.
```

### foreign-workers-act-1999-recopy-2026-12 p-b73cf61f936f7c85e56da364 (context by lk-c05c33b8-a757-44e0-9943-e71a29498783)

```text
Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld :
1° met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
2° met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen.
Voor de toepassing van deze wet worden de schouwspelartiesten vermoed te zijn aangeworven met een arbeidsovereenkomst voor bedienden, tenzij het tegendeel wordt bewezen.
HOOFDSTUK III. - Arbeidsvergunning en arbeidskaart.
```

### foreign-workers-act-1999-recopy-2026-12 p-6046419608ca4a7175ee8239 (cited by lk-c05c33b8-a757-44e0-9943-e71a29498783)

```text
Art. 4. § 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van de bevoegde overheid.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
Art. 4_VLAAMS_GEWEST.
§ 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
----------
(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>
Art. 4_DUITSTALIGE_GEMEENSCHAP.
```

### foreign-workers-act-1999-recopy-2026-12 p-43e9714899f677a406998571 (context by lk-c05c33b8-a757-44e0-9943-e71a29498783)

```text
§ 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van de bevoegde overheid.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
[3 De Regering]3 kan, in de gevallen door [3 haar]3 bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
[3 De Regering]3 kan, in de gevallen door [3 haar]3 bepaald, afwijken van het voorgaande lid.
§ 3. [3 De Regering]3 kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. [1 De Regering kan bepalen]1 op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
----------
(1)<DDG 2016-04-25/10, art. 44,3°, 006; Inwerkingtreding : 01-01-2016>
(3)<DDG 2016-04-25/10, art. 40, 006; Inwerkingtreding : 01-01-2016>
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-34b79d2606ed83d6a7980276 (context by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Art. 8. In artikel 13/6 van hetzelfde decreet, ingevoegd bij het decreet van 23 december 2016, worden de volgende wijzigingen aangebracht:
1° in paragraaf 4 worden de volgende wijzigingen aangebracht:
a) in punt 3° wordt het woord "geëist" vervangen door het woord "gevraagd";
b) punt 4° wordt vervangen door wat volgt:
"4° zijn opgetreden tussen:
a) een buitenlandse onderdaan en een werkgever;
b) een buitenlandse onderdaan en de autoriteiten die zijn belast met de toepassing van deze wet of de uitvoeringsbesluiten ervan of de controle en het toezicht op de wet of de uitvoeringsbesluiten ervan;
c) een werkgever en de vermelde autoriteiten en waarbij daden zijn gesteld die hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de vermelde autoriteiten op een dwaalspoor kunnen brengen.";
2° in paragraaf 5 wordt de zinsnede "artikel 12/2 van de voormelde wet" telkens vervangen door de zinsnede "artikel 12/1, § 1, en 12/2 van de voormelde wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan.".
HOOFDSTUK 4. - Wijzigingen van het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-89e1152178f729ecb31a4f58 (cited by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Art. 9. In het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren wordt een hoofdstuk 3/1 ingevoegd, dat luidt als volgt:
"Hoofdstuk 3/1. Verwerking van persoonsgegevens".
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-de38a4d0d3533de2f8b82aef (context by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Art. 10. In hetzelfde decreet wordt in hoofdstuk 3/1, ingevoegd bij artikel 9, een artikel 6/1 ingevoegd, dat luidt als volgt:
"Art. 6/1. De door de Vlaamse Regering aangewezen dienst treedt op als verwerkingsverantwoordelijke als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens in het kader van de aanvraag en toekenning van de transitiepremie.".
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-5d47db544ebe04a847de76b4 (cited by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Art. 11. In hetzelfde decreet wordt in hetzelfde hoofdstuk 3/1 een artikel 6/2 ingevoegd, dat luidt als volgt:
"Art. 6/2. De volgende categorieën van persoonsgegevens worden in het kader van de toekenning van de transitiepremie verwerkt:
1° de identificatie- en contactgegevens van de ondernemer;
2° de datum van inschrijving in de Kruispuntbank van Ondernemingen en het ondernemingsnummer;
3° de startdatum van een beroepsbezigheid als zelfstandige in hoofdberoep;
4° de vestigingsplaats(en) van de onderneming;
5° het bewijs van VDAB waaruit de inschrijving van de ondernemer als werkzoekende blijkt, vermeld in artikel 2, eerste lid, 3° of 11°, van het besluit van de Vlaamse Regering van 23 februari 2018 tot uitvoering van het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren;
6° het bewijs van het bevoegde uitbetalingsorgaan waaruit blijkt dat de ondernemer uitkeringsgerechtigd was op het ogenblik, vermeld in artikel 2, eerste lid, 3°, van het besluit van de Vlaamse Regering van 23 februari 2018 tot uitvoering van het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren;
7° het attest dat de dienstverlener uitgereikt heeft, waaruit blijkt dat de aanvrager een prestarterstraject met succes heeft doorlopen;
8° het bewijs waaruit blijkt dat de ondernemer is aangesloten bij een sociale verzekeringskas voor zelfstandigen of bij de Nationale Hulpkas voor de Sociale Verzekeringen der Zelfstandigen als zelfstandige in hoofdberoep;
9° het rekeningnummer van de ondernemer;
10° de melding dat de ondernemer een jobbonus plus voor startende zelfstandigen heeft ontvangen conform artikel 4 van het decreet van 15 juli 2022 tot regeling van de toekenning van een jobbonus plus voor startende zelfstandigen;
11° de verklaring op erewoord dat wordt voldaan aan de voorwaarden, vermeld in artikel 3 van verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun;
12° de fiscale fiche van de ondernemer.
In het kader van rapportering worden de persoonlijke kenmerken van de zelfstandige in hoofdberoep verwerkt.".
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-324d13e7703b5f0db58a4c7b (cited by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Art. 12. In hetzelfde decreet wordt in hetzelfde hoofdstuk 3/1 een artikel 6/3 ingevoegd, dat luidt als volgt:
"Art. 6/3. In het kader van de taken, vermeld in artikel 8 van het besluit van de Vlaamse Regering van 23 februari 2018 tot uitvoering van het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren, wisselt de verwerkingsverantwoordelijke, vermeld in artikel 6/1 van dit decreet, de volgende persoonsgegevens uit met de volgende instanties:
1° de identificatie- en contactgegevens met het Rijksregister van de natuurlijke personen;
2° de melding dat de zelfstandige zijn activiteit in hoofdberoep verricht en de startdatum van zijn activiteiten met het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen;
3° het vestigingsadres en het nummer van de Kruispuntbank van Ondernemingen met de Kruispuntbank van Ondernemingen;
4° fiscale gegevens met de Federale Overheidsdienst Financiën.
De persoonsgegevens, vermeld in het eerste lid, worden uitgewisseld met tussenkomst van de bevoegde dienstenintegrator als dat van toepassing is.
In het tweede lid wordt verstaan onder dienstenintegrator: de Vlaamse dienstenintegrator, vermeld in artikel 2, 9°, van het decreet van 13 juli 2012 houdende de oprichting en organisatie van een Vlaamse dienstenintegrator.".
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-a590e0d7f906c0b1f3c9b8d8 (context by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Art. 13. In hetzelfde decreet wordt in hetzelfde hoofdstuk 3/1 een artikel 6/4 ingevoegd, dat luidt als volgt:
"Art. 6/4. Met behoud van de toepassing van de noodzakelijke bewaring ervan voor de latere verwerking met het oog op archivering in het algemeen belang, voor wetenschappelijk of historisch onderzoek of voor statistische doeleinden, vermeld in artikel 89 van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordeninggegevensbescherming), worden de persoonsgegevens, vermeld in artikel 6/2 van dit decreet, bewaard gedurende de noodzakelijke duur voor de doeleinden voor dit decreet met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijke, vermeld in artikel 6/1 van dit decreet, behoren, en, in voorkomend geval, de definitieve beëindiging van de gerechtelijke, administratieve en buitengerechtelijke procedures en beroepen die voortvloeien uit de verwerking van de voormelde persoonsgegevens.".
HOOFDSTUK 5. - Wijzigingen van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-fa1d542ac38580a180ce8b8c (context by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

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
Dossiernummer : 2023102717
Naar boven
Naar boven
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-c607e6fe65e626959511db39 (cited by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Titel
2023047351
27 OKTOBER 2023. - Decreet tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling
Bron: Vlaamse Overheid
Publicatie: 30 november 2023
Nummer: 2023047351
bladzijde: 111569
Dossiernummer: 2023-10-27/17
Inwerkingtreding : 10 december 2023
Deze tekst heeft de volgende teksten gewijzigd:
2018010227 1999012338 2010036022 2004036200
2 uitvoeringbesluiten
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-9f4c27cd412b82bfefc07df0 (context by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-8095ef04504b79054e1ff000 (context by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Art. 14. In artikel 3 van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, gewijzigd bij de decreten van 13 juli 2012 en 29 maart 2019, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
"2° werknemer:
a) de natuurlijke persoon die een beroepsactiviteit uitoefent of wil uitoefenen onder het gezag van een werkgever. Met werknemer worden zowel werkzoekende als zelfstandige gelijkgesteld;
b) de jonge au pair;";
2° er wordt een punt 14° toegevoegd, dat luidt als volgt:
"14° jonge au pair: de Unieburger, vermeld in artikel 2, 5, van verordening (EU) 2016/399 van het Europees Parlement en de Raad van 9 maart 2016 betreffende een Uniecode voor de overschrijding van de grenzen door personen (Schengengrenscode), of de onderdaan van een derde land, vermeld in artikel 2, 6, van de voormelde verordening (EU) 2016/399, die tijdelijk in een gastgezin wordt opgenomen waar hij kost en inwoning geniet in ruil voor lichte dagdagelijkse huishoudelijke taken, om zijn taalkennis te vervolmaken en zijn algemene ontwikkeling te verruimen door een betere kennis van het land door deel te nemen aan het gezinsleven van het gastgezin.".
HOOFDSTUK 6. - Slotbepaling
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-4850a00d0dfa9caa77eaaab2 (cited by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Art. 15. Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-386eb0535ffd1a70e846ea91 (context by lk-e1dea417-f7eb-4511-8966-3bda6eb29531)

```text
Artikel 7 treedt in werking op 1 januari 2024.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-dc104e71360a1e7ffa923aad (context by lk-62202648-cc2e-4024-94cc-35450cd1fa71, lk-73cc1887-2b36-4aa1-83f7-616937fe4513)

```text
Art. 35. Artikel 32 tot en met 34 en artikel 58 zijn niet van toepassing op voertuigen die uitsluitend bestemd zijn voor folkloristische manifestaties en maar uitzonderlijk op de openbare weg komen ter gelegenheid van een toegelaten folkloristische manifestatie, op de weg ernaartoe of voor proefritten met het oog op die manifestatie, en op voorwaarde dat die voertuigen niet meer dan 25 km per uur rijden.
Afdeling 3. - Signalisatie van de lading
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-360967cf9e5ae311a35c9a7a (cited by lk-62202648-cc2e-4024-94cc-35450cd1fa71)

```text
Art. 36. Als de voertuigen niet verlicht hoeven te zijn, worden de ladingen die meer dan één meter buiten de achterkant van het voertuig uitsteken, gesignaleerd door een vierkant bord. Het voormelde bord wordt zo aan de grootste uitsteek van de lading bevestigd dat het zich bestendig in een verticaal vlak loodrecht op het langsvlak door het midden van het voertuig bevindt.
Het bord, vermeld in het eerste lid, heeft een zijde van 0,50 meter en is in afwisselende rode en witte strepen van ongeveer 75 mm breed geschilderd. Een diagonaallijn van het vierkant is rood. De rode strepen zijn voorzien van retroreflecterende producten.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-1657207a17d5bc7540b1eeff (cited by lk-62202648-cc2e-4024-94cc-35450cd1fa71)

```text
Art. 37. § 1. Als de voertuigen verlicht moeten zijn, worden de ladingen die meer dan één meter buiten de achterkant van het voertuig uitsteken, gesignaleerd door het bord, vermeld in artikel 36, dat is aangevuld met een naar achteren gericht rood licht en een oranje reflector aan elke zijkant.
Het hoogste punt van het lichtdoorlatende of lichtweerkaatsende gedeelte van de middelen die wordt gebruikt om het achtereinde van een lading te signaleren, bevindt zich op maximaal 1,60 meter boven de grond. Het laagste punt ervan bevindt zich op minstens 0,40 meter boven de grond.
§ 2. Bij een voertuig dat krachtens het koninklijk besluit van 15 maart 1968 zijreflectoren moet hebben, worden naast die zijreflectoren bijkomend een of meer oranje zijreflectoren op de lading aangebracht, als de afstand tussen de buitenrand van de reflector die de grootste uitsteek van de lading signaleert en de buitenrand van de achterste reflector van het voertuig, groter is dan drie meter.
In geen geval is de afstand tussen de buitenranden van twee opeenvolgende reflectoren groter dan drie meter.
§ 3. Bij een voertuig dat krachtens het koninklijk besluit van 15 maart 1968 geen zijreflectoren moet voeren, kunnen een of meer oranje zijreflectoren op de lading worden aangebracht.
§ 4. Als het voertuig verlicht moet zijn, worden de ladingen die zodanig buiten de zijkant van het voertuig komen dat hun uiterste zijkant zich op meer dan 0,40 meter van de buitenrand van het lichtdoorlatende gedeelte van het standlicht bevindt, door omtreklichten en reflectoren gesignaleerd.
De omtreklichten en reflectoren, vermeld in het eerste lid, die aan de voorzijde zichtbaar zijn, zijn wit. De omtreklichten en reflectoren, vermeld in het eerste lid, die aan de achterzijde zichtbaar zijn, zijn rood.
Het lichtdoorlatende of het lichtweerkaatsende gedeelte van de omtreklichten of reflectoren, vermeld in het eerste lid, bevindt zich op minder dan 0,40 meter van het grootste uitsteek.
Afdeling 4. - Verlies van lading
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-f0f2cf87c1dd2beaea7b65b8 (context by lk-62202648-cc2e-4024-94cc-35450cd1fa71)

```text
Art. 38. In de volgende gevallen kan de bevoegde persoon ambtshalve voor de verplaatsing van het voertuig en de lading zorgen:
1° de bestuurder is afwezig;
2° de bestuurder weigert de bevelen van de voormelde bevoegde personen op te volgen;
3° de bestuurder is niet in staat om de bevelen van de voormelde bevoegde personen op te volgen.
Op autowegen en autosnelwegen zorgt de voormelde bevoegde persoon altijd ambtshalve voor de verplaatsing van het voertuig en de lading.
De verplaatsing, vermeld in het eerste en tweede lid, gebeurt op risico en kosten van de bestuurder en de burgerlijk aansprakelijke personen.
Afdeling 5. - Massa's
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (context by lk-62202648-cc2e-4024-94cc-35450cd1fa71, lk-73cc1887-2b36-4aa1-83f7-616937fe4513, lk-d01c22e0-9a41-4d4f-bfb4-11ae09c7d777)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-62202648-cc2e-4024-94cc-35450cd1fa71, lk-73cc1887-2b36-4aa1-83f7-616937fe4513, lk-d01c22e0-9a41-4d4f-bfb4-11ae09c7d777)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-62202648-cc2e-4024-94cc-35450cd1fa71, lk-73cc1887-2b36-4aa1-83f7-616937fe4513, lk-d01c22e0-9a41-4d4f-bfb4-11ae09c7d777)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ec423a4ba8dc35193e783f2f (context by lk-73cc1887-2b36-4aa1-83f7-616937fe4513)

```text
Art. 31. De ladingen van graangewassen, vlas, stro, paarden- of veevoeder in bulk of in balen, worden overdekt met een dekzeil of met een net.
Zijn vrijgesteld van het gebod, vermeld in het eerste lid:
1° het vervoer binnen een straal van 25 km van de plaats van de lading, als dat vervoer niet langs een autosnelweg geschiedt;
2° het vervoer van ladingen die niet stuiven of waaien.
Afdeling 2. - Afmetingen van de lading
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5d7ccbbff038e5d5eb07968c (cited by lk-73cc1887-2b36-4aa1-83f7-616937fe4513)

```text
Art. 32. § 1. Als de lading zich centraal op het overlangs vlak van symmetrie van het voertuig bevindt, overschrijdt de breedte van de lading de volgende maxima niet:
1° auto, bespannen voertuig of hun aanhangwagen: 2,55 meter of 2,6 meter, als het voertuig conform het koninklijk besluit van 15 maart 1968 een breedte heeft van 2,6 meter;
2° bromfiets met drie of vier wielen, drie- en vierwieler met of zonder motor of hun aanhangwagen: de breedte van de lading mag ten hoogste 0,30 meter meer bedragen dan de breedte van het niet-beladen voertuig, met een volstrekt maximum van 2,50 meter;
3° handkar: 2,50 meter;
4° fiets, tweewielige bromfiets of hun aanhangwagen: 1,00 meter;
5° motorfiets, zonder zijspanwagen of zijn aanhangwagen: 1,25 meter;
6° motorfiets met zijspanwagen: de breedte van de lading mag ten hoogste 0,30 meter meer bedragen dan de breedte van het niet-beladen voertuig;
7° voortbewegingstoestel: 0,30 meter aan elke kant.
§ 2. Als de lading bestaat uit graangewassen, vlas, stro, paarden- of veevoeder in bulk, met uitsluiting van de geperste balen, mag de breedte van de lading 2,75 meter bedragen.
Als de lading bestaat uit graangewassen, vlas, stro, paarden- of veevoeder in bulk, met uitsluiting van de geperste balen, en vervoerd wordt binnen een straal van 25 km van de plaats van lading of binnen een zone van 25 km van de Belgische grens, mag de breedte van de lading 3 meter bedragen.
In de gevallen, vermeld in het eerste en tweede lid, mag geen vaste steun zodanig worden geplaatst dat een deel van die steun zich op meer dan 1,25 meter van het overlangs vlak van symmetrie van het voertuig bevindt.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-865c310471f0c3e17b9c9491 (cited by lk-73cc1887-2b36-4aa1-83f7-616937fe4513)

```text
Art. 33. § 1. De hoogte van de lading van een voertuig, gemeten vanaf de grond, bedraagt maximaal 4 meter.
Als de lading uit geperste balen vlas bestaat, mag de hoogte van de lading, die wordt gemeten vanaf de grond, in afwijking van het eerste lid 4,30 meter bedragen.
§ 2. De hoogte van de lading van een rijwiel zonder motor of van een voortbewegingstoestel die wordt gemeten vanaf de grond, bedraagt maximaal 2,50 meter.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b690267f015722dd8a3ea2db (cited by lk-73cc1887-2b36-4aa1-83f7-616937fe4513)

```text
Art. 34. § 1. In geen geval steekt de lading vooraan uit buiten de voorkant van het voertuig, of als het een bespannen voertuig is, buiten de kop van het gespan.
In afwijking van het eerste lid mag de lading vooraan maximaal 0,50 meter uitsteken bij:
1° slepen die uitsluitend bestemd zijn voor het vervoer van auto's;
2° voortbewegingstoestellen.
§ 2. De horizontale afstand tussen het achterste gedeelte van de uitstekende lading en de achterkant van het voertuig bedraagt maximaal 1 meter.
In afwijking van het eerste lid bedraagt de horizontale afstand:
1° tussen het achterste gedeelte van de uitstekende lading en de inrichting, vermeld in artikel 55, § 1, tweede lid, van het koninklijk besluit van 15 maart 1968, of, bij het ontbreken daarvan, de achterkant van het voertuig maximaal 0,40 meter, als de lading bij voertuigen van categorie N en O bestaat uit een container, afzetcontainer of wissellaadbak;
2° tussen het achterste gedeelte van de uitstekende lading en de achterkant van het voertuig maximaal 3 meter, als het voertuig geladen is met lange ondeelbare stukken;
3° tussen het achterste gedeelte van de uitstekende lading en de achterkant van het voertuig maximaal 1,50 meter bij slepen die uitsluitend bestemd zijn voor het vervoer van auto's;
4° tussen het achterste gedeelte van de uitstekende lading en de achterkant van het voertuig maximaal 1,50 meter, als de lading bestaat uit een meeneemheftruck die is bevestigd aan de achterkant van een voertuig van categorie N of O, op voorwaarde dat de afstand tussen de onderkant van de achterste rand van de meeneemheftruck en het wegdek niet meer dan 65 cm bedraagt en die achterste rand voldoende stevigheid biedt om te fungeren als stootbalk.
In het tweede lid, 2°, wordt verstaan onder lange ondeelbare stukken: een lading die, om ze over de weg te vervoeren, niet kan worden opgedeeld in meerdere ladingen zonder belangrijke kosten of schaderisico's en die ten gevolge haar lengte niet vervoerd kan worden met een voertuig dat op het vlak van lengte voldoet aan het technisch reglement.
De horizontale afstand wordt gemeten zonder rekening te houden met het gedeelte van de uitstekende lading dat zich op minder dan 0,55 meter en meer dan 2 meter van de grond bevindt.
De afwijkingen, vermeld in het tweede lid, doen geen afbreuk aan de verplichtingen uit andere regelgeving, namelijk op het vlak van het respecteren van de aslasten en de verdeling van de massa over het voertuig.
§ 3. De lading van fietsen, voortbewegingstoestellen, bromfietsen, motorfietsen, drie- en vierwielers met of zonder motor en hun aanhangwagens steekt achteraan maximaal 0,50 meter uit buiten de achterkant van het voertuig of de aanhangwagen.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-dea17de37332e2a51b18339c (context by lk-73cc1887-2b36-4aa1-83f7-616937fe4513)

```text
Art. 46. De aanhangwagens die worden getrokken door een fiets en worden gebruikt in het kader van pilootprojecten voor het goederenvervoer, mogen een breedte hebben van maximaal 1,20 meter.
Afdeling 2. - Voertuigen voor toezicht, controle en onderhoud van het wegennet
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-0b92dc41e6055b2e204862a2 (cited by lk-73cc1887-2b36-4aa1-83f7-616937fe4513)

```text
Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Afdeling 3. - Prioritaire voertuigen en voertuigen van bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-65e16fc07833258e45481ac0 (context by lk-73cc1887-2b36-4aa1-83f7-616937fe4513)

```text
Art. 48. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-9ba32058bcccd687d87b4572 (cited by lk-d01c22e0-9a41-4d4f-bfb4-11ae09c7d777)

```text
Art. 41. Om de staat van de weg niet nadelig te beïnvloeden:
1° nemen weggebruikers alle nodige maatregelen;
2° passen bestuurders hun rijgedrag aan;
3° zijn de voertuigen in overeenstemming met de bepalingen, vermeld in artikel 58 en 59.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-9b0ccb62d83030daf97f63e3 (cited by lk-d01c22e0-9a41-4d4f-bfb4-11ae09c7d777)

```text
Art. 42. Banden hebben een loopvlak zonder holten of uitsprongen die de openbare weg kunnen beschadigen.
Alleen bij sneeuw of ijzel mogen sneeuwkettingen worden gebruikt.
Spijkerbanden en metalen rupsbanden zijn verboden.
Als de weersgesteldheid het rechtvaardigt, kan de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, bij uitzondering en onder de voorwaarden die de minister bepaalt, het gebruik van spijkerbanden toelaten.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-43a4cc8debde5071700aefd4 (context by lk-d01c22e0-9a41-4d4f-bfb4-11ae09c7d777)

```text
Art. 43. Een voertuig heeft geen pantsering of enige andere inrichting, versiersel of beschadiging waardoor de openbare weg kan worden beschadigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-620a91b8a870e2da896bd3db (context by lk-d01c22e0-9a41-4d4f-bfb4-11ae09c7d777)

```text
Art. 40. Bij overtreding van de bepalingen, vermeld in artikel 30 tot en met 34 en artikel 39, moet de bestuurder het voertuig afladen, uitspannen of bergen in de dichtstbijzijnde plaats. Als de bestuurder het voormelde gebod niet naleeft, wordt het voertuig opgehouden.
Het eerste lid geldt ook bij overtreding van de bepalingen over het hoogste toegelaten gewicht of het gewicht in beladen toestand van de voertuigen, vermeld in koninklijk besluit van 15 maart 1968.
HOOFDSTUK 5. - Voorschriften ter bescherming van de weginfrastructuur
```


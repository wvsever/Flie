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
  "seconds": 16.5,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 }
]
```

## lk-11bf393c-b725-4c53-b050-41230876b7d1

- inputSha256: `e4dbf20f48b68c7c5753690c7b016180ecc480c34d775e5eb563e92debf9cb60`
- dependencyDigests: `{"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a": "374d42dc55fe900496ef12f1af93aab557c3e6317d600db72e35da5cdaade5a7"}`
- passages: antwerp-lez-regulation-2023-12-18/p-2b0321358c230a427b9b32be (context), antwerp-lez-regulation-2023-12-18/p-f12e59bedd40a21eed29d56d (cited), antwerp-lez-regulation-2023-12-18/p-f451aa8fc7099384b55078d1 (context), antwerp-lez-regulation-2023-12-18/p-a6c922ed41020a8c584fa75d (context), antwerp-lez-regulation-2023-12-18/p-8bac1e2c7da0d0152cb8be41 (cited), antwerp-lez-regulation-2023-12-18/p-1ad9a08bd98f2cbf3bf19d37 (context), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context), flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (context), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (context), antwerp-lez-regulation-2023-12-18/p-0939a7c89af2812a376ea3dd (context), antwerp-lez-regulation-2023-12-18/p-8db8190a6341970ad632f4d4 (cited), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11bf393c-b725-4c53-b050-41230876b7d1","kind":"threshold","title":"Antwerp LEZ regulation art. 4.1 § 4, from 1 January 2026 up to and including 31 December 2027: special Euro 4 diesel vehicles (public-interest infrastructure, emergency or rescue, sales vehicles) can get a paid LEZ permission; the text also names Euro 5 vehicles, but the Flemish order already admits those","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f12e59bedd40a21eed29d56d","quote":"§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8bac1e2c7da0d0152cb8be41","quote":"Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2027 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 5 of V;\n2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV, én:\ndie blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;\ndie, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;\ndie bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:\n1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;\n2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement"}],"actor":{"text":"Applicant for an LEZ permission for a diesel vehicle that is neither admitted without formalities nor subject to registration.","evidenceIds":["e1"]},"action":{"text":"Can get a paid LEZ permission for the Antwerp zone from 1 January 2026 up to and including 31 December 2027.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Category M or N with a diesel engine Euro 4 or IV: only if specially equipped, by construction, equipment or other permanent features, for supervising, inspecting and maintaining infrastructure and installations of public interest; or used by or on behalf of the army, the police, the road manager, civil protection or the fire service for emergencies or rescue operations; or meant for itinerant trade and fairs, with sales part and engine part inseparable.","evidenceIds":["e2"]},{"text":"Category M1, M2 or M3 of class III or B, or N, with a diesel engine Euro 5 or V: named in the text, but without practical effect while the Flemish order admits these vehicles.","evidenceIds":["e2"]},{"text":"The permission is paid and individual, holds for one specific vehicle and at most one year, and can be renewed if the conditions are met.","evidenceIds":["e3"]},{"text":"A permission is only for vehicles that are not already admitted. The Flemish LEZ order admits every category M or N diesel vehicle from Euro 5 or V, from 1 January 2020 and without an end date.","evidenceIds":["e1","e4"]}],"timing":[{"text":"From 1 January 2026 up to and including 31 December 2027.","evidenceIds":["e2"]},{"text":"A permission can never end after the last day of this window (art. 4.3 § 2).","evidenceIds":["e5"]}],"limitations":["This is the only window of § 4 with practical effect in 2026 and 2027. The fee regulation 2026-2027 lists the same special Euro 4 vehicles, and limits sales vehicles to activities under three municipal regulations (lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810; fees in lk-910c345d-ab13-491f-a033-b7c545c75b20).","An ordinary Euro 4 van of a contractor does not qualify because of the work the company does: the permanent features of the vehicle and the documents of annex 3 decide. From 1 January 2028 the special vehicles need Euro 5 (lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187).","Source: archived coordinated text of the Antwerp LEZ regulation with the changes of 18 December 2023, in effect from 1 January 2024. Whether it was changed later was not verified. The text loses list numbers and indents; the three kinds of special vehicle are read as alternatives.","An action for annulment of the Flemish decree of 28 November 2025 was still pending in the archived Codex text (see lk-47e281fc-b2e5-4348-9642-409303d20271). What an annulment would mean for this window was not examined.","Ceremonial vehicles (art. 4.1 § 3) and petrol vehicles (art. 4.1 § 5, lk-b7616abd-bde4-4090-8b31-91a596875963) have separate grounds.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a","evidenceIds":["e4"],"note":"That record holds the Flemish admission rules in the version from 15 December 2025."},{"type":"SPLIT_FROM","target":"lk-8573a605-2360-453e-92a8-30007df87feb","evidenceIds":["e2"],"note":"Successor for this window of art. 4.1 § 4, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"The text gives 1 January 2026 as the first day."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e2"],"note":"Exclusive end: the text gives 31 December 2027 as the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-29bdf983-193c-40df-b0f2-19f0f3b24cde

- inputSha256: `42745fff6f55da6fd9cca1b36beaa75e675e8fe05ee40e5927be7985efede126`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f1f5bee5814e62d1fd64763c (context), brussels-lez-decree-2018-consolidated-2026-11/p-08b48fca1c29a01c1fee4e64 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-7fa82446d7246fa19a251258 (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context), brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-b40343b9edc2fcfa3c93f431 (context), brussels-lez-amendment-2026-09-17/p-12dd24cd3b3d42ecfe0dedd6 (context), brussels-lez-amendment-2026-09-17/p-40345026e13b47144db22bd4 (cited), brussels-lez-amendment-2026-09-17/p-b23871f36bee008d4aa44184 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29bdf983-193c-40df-b0f2-19f0f3b24cde","kind":"deadline","title":"Brussels LEZ decree of 25 January 2018 art. 8, third and fourth paragraphs: the Brussels tax authority (Brussel Fiscaliteit; from 1 January 2027 at the latest the tax department of Atlas.brussels) decides on a derogation request within 62 days counted from the seventh day after receipt; without a decision notified within that period the derogation counts as refused","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar."},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking."},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-08b48fca1c29a01c1fee4e64","quote":"gedaan via de eBox van de geadresseerde wanneer deze heeft ingestemd met de elektronische ontvangst van berichten via de eBox."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-08b48fca1c29a01c1fee4e64","quote":"(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>"},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°."},{"id":"e6","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit."},{"id":"e7","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;"},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-a4a349373cc0624f3992e882","quote":"(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e10","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-40345026e13b47144db22bd4","quote":"Overwegende dat de opdrachten uitgevoerd door de Gewestelijke Overheidsdienst Brussel Fiscaliteit ten laatste vanaf 1 januari 2027, zullen worden uitgevoerd door het departement Fiscale Diensten binnen Atlas.brussels"}],"actor":{"text":"The Brussels tax authority: Brussel Fiscaliteit until the change, the tax department of Atlas.brussels after it (1 January 2027 at the latest).","evidenceIds":["e1","e8","e7","e6"]},"action":{"text":"Decides on the derogation request and notifies the decision within the period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"From 15 July 2026 notifications by the authority go to the eBox of the addressee who has agreed to receive messages electronically through it.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The period does not concern the derogations that the authority grants without a request.","evidenceIds":["e5"]}],"timing":[{"text":"62 days, counted from the seventh day after receipt of the request. No decision notified within that period equals a refusal.","evidenceIds":["e1","e2"]},{"text":"Which authority: art. 8 speaks of 'Brussel Fiscaliteit', and art. 1, 2° says what that means. Until the change it is the regional public service Brussel Fiscaliteit (Gewestelijke Overheidsdienst Brussel Fiscaliteit). After the change it is the tax department of Atlas.brussels (het departement Fiscale Diensten van Atlas.brussels), which takes over the tasks. The change takes place on the date set by the competent minister or, without such a decision, on 1 January 2027, so on 1 January 2027 at the latest.","evidenceIds":["e8","e7","e6","e10","e9"]}],"quantities":[{"text":"62 days, starting from the seventh day after receipt.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the decree of the Brussels Government of 25 January 2018 on the low-emission zone, in Dutch (brussels-lez-decree-2018-consolidated-2026-11), text updated to 9 July 2026. The French text of art. 8 was not compared. No decision of a minister with an earlier date for the change to Atlas.brussels is archived, so before 1 January 2027 check which of the two is in charge. The new address, portal and form were not checked. The change itself is in lk-79580889-f2a1-4f41-9581-ad14854a4f64.","The same effect of silence is set by art. 3.2.23 § 1, second paragraph, of the Brussels Air, Climate and Energy Code (record lk-81aea9df-539a-4573-9f86-473fe6a61a75). This record states the rule of the Government decree, which also sets the period for deciding.","Whether the days are calendar days, and how the seventh day is counted, is not stated in art. 8: UNKNOWN.","The request is in record lk-0e109133-60be-467e-acc4-311aaf612c7a and the appeal against a refusal, also a silent one, in lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd.","Split on 25 December 2026 from lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee; this record states only the decision period and the refusal by silence.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-15","evidenceIds":["e4"],"note":"The eBox rule of art. 14/2, stated as a condition, started on this day; it is the latest start among the parts that apply today. The period of 62 days and the refusal by silence are older: they carry no amendment mark and their first start was not established. The replacement of the authority by the tax department of Atlas.brussels does not apply from this date but later, on 1 January 2027 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule in the archived text. Only the authority changes, on 1 January 2027 at the latest. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee","evidenceIds":["e1"],"note":"Atomic successor: the decision period and the refusal by silence."}]}
```

## lk-5db1e461-55a2-4c75-9a20-827d81df9be9

- inputSha256: `93d454188b357c8d30d650f9f2c1a0022bcb469fa9f3956ed9f675a7edee856b`
- dependencyDigests: `{"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a": "374d42dc55fe900496ef12f1af93aab557c3e6317d600db72e35da5cdaade5a7"}`
- passages: antwerp-lez-regulation-2023-12-18/p-2b0321358c230a427b9b32be (context), antwerp-lez-regulation-2023-12-18/p-f12e59bedd40a21eed29d56d (cited), antwerp-lez-regulation-2023-12-18/p-f451aa8fc7099384b55078d1 (context), antwerp-lez-regulation-2023-12-18/p-a6c922ed41020a8c584fa75d (context), antwerp-lez-regulation-2023-12-18/p-8bac1e2c7da0d0152cb8be41 (cited), antwerp-lez-regulation-2023-12-18/p-1ad9a08bd98f2cbf3bf19d37 (context), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context), flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (context), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (context), antwerp-lez-regulation-2023-12-18/p-0939a7c89af2812a376ea3dd (context), antwerp-lez-regulation-2023-12-18/p-8db8190a6341970ad632f4d4 (cited), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5db1e461-55a2-4c75-9a20-827d81df9be9","kind":"threshold","title":"Antwerp LEZ regulation art. 4.1 § 4, only from 1 January 2026 up to and including 31 December 2026: diesel vehicles M2 and M3 of class I, II or A with Euro 5 or V can get a paid LEZ permission; no practical effect while the Flemish order admits every diesel from Euro 5","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f12e59bedd40a21eed29d56d","quote":"§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8bac1e2c7da0d0152cb8be41","quote":"Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2026 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen die vallen onder de categorie M2 klasse I, II of A of de categorie M3 klasse I, II of A waarvan de motor voldoet aan Euronorm 5 of V;"},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:\n1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;\n2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement"}],"actor":{"text":"Applicant for an LEZ permission for a diesel vehicle that is neither admitted without formalities nor subject to registration.","evidenceIds":["e1"]},"action":{"text":"Can get a paid LEZ permission for the Antwerp zone from 1 January 2026 up to and including 31 December 2026.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only category M2 class I, II or A, or category M3 class I, II or A, with a diesel engine Euro 5 or V.","evidenceIds":["e2"]},{"text":"The permission is paid and individual, holds for one specific vehicle and at most one year, and can be renewed if the conditions are met.","evidenceIds":["e3"]},{"text":"A permission is only for vehicles that are not already admitted. The Flemish LEZ order admits every category M or N diesel vehicle from Euro 5 or V, from 1 January 2020 and without an end date.","evidenceIds":["e1","e4"]}],"timing":[{"text":"From 1 January 2026 up to and including 31 December 2026.","evidenceIds":["e2"]},{"text":"A permission can never end after the last day of this window (art. 4.3 § 2).","evidenceIds":["e5"]}],"limitations":["From 1 January 2027 this regulation gives no permission to M2 and M3 vehicles of class I, II or A with Euro 5. That matters only if the Flemish admission of Euro 5 diesels no longer applies.","Source: archived coordinated text of the Antwerp LEZ regulation with the changes of 18 December 2023, in effect from 1 January 2024. Whether it was changed later was not verified. The text loses list numbers and indents; the three kinds of special vehicle are read as alternatives.","An action for annulment of the Flemish decree of 28 November 2025 was still pending in the archived Codex text (see lk-47e281fc-b2e5-4348-9642-409303d20271). What an annulment would mean for this window was not examined.","Ceremonial vehicles (art. 4.1 § 3) and petrol vehicles (art. 4.1 § 5, lk-b7616abd-bde4-4090-8b31-91a596875963) have separate grounds.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a","evidenceIds":["e4"],"note":"That record holds the Flemish admission rules in the version from 15 December 2025."},{"type":"SPLIT_FROM","target":"lk-8573a605-2360-453e-92a8-30007df87feb","evidenceIds":["e2"],"note":"Successor for this window of art. 4.1 § 4, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"The text gives 1 January 2026 as the first day."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2"],"note":"Exclusive end: the text gives 31 December 2026 as the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187

- inputSha256: `07f0f6259281cd3015a62dad7ce6751ecea4776e77605be45901761cc116553f`
- dependencyDigests: `{"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a": "374d42dc55fe900496ef12f1af93aab557c3e6317d600db72e35da5cdaade5a7"}`
- passages: antwerp-lez-regulation-2023-12-18/p-2b0321358c230a427b9b32be (context), antwerp-lez-regulation-2023-12-18/p-f12e59bedd40a21eed29d56d (cited), antwerp-lez-regulation-2023-12-18/p-f451aa8fc7099384b55078d1 (context), antwerp-lez-regulation-2023-12-18/p-a6c922ed41020a8c584fa75d (context), antwerp-lez-regulation-2023-12-18/p-8bac1e2c7da0d0152cb8be41 (cited), antwerp-lez-regulation-2023-12-18/p-1ad9a08bd98f2cbf3bf19d37 (context), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context), flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (context), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (context), antwerp-lez-regulation-2023-12-18/p-0939a7c89af2812a376ea3dd (context), antwerp-lez-regulation-2023-12-18/p-8db8190a6341970ad632f4d4 (cited), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187","kind":"threshold","title":"Future rule, from 1 January 2028 up to and including 31 December 2030: Antwerp LEZ regulation art. 4.1 § 4: diesel vehicles with Euro 6 or VI (special vehicles Euro 5 or V) can get a paid LEZ permission; no practical effect while the Flemish order admits every diesel from Euro 5","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f12e59bedd40a21eed29d56d","quote":"§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8bac1e2c7da0d0152cb8be41","quote":"Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2028 tot en met 31 december 2030 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6 of VI;\n2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 5 of V, én:\ndie blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;\ndie, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;\ndie bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:\n1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;\n2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement"}],"actor":{"text":"Applicant for an LEZ permission for a diesel vehicle that is neither admitted without formalities nor subject to registration.","evidenceIds":["e1"]},"action":{"text":"Can get a paid LEZ permission for the Antwerp zone from 1 January 2028 up to and including 31 December 2030.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Category M1, M2 or M3 of class III or B, or N, with a diesel engine Euro 6 or VI.","evidenceIds":["e2"]},{"text":"Category M or N with a diesel engine Euro 5 or V: only if specially equipped, by construction, equipment or other permanent features, for supervising, inspecting and maintaining infrastructure and installations of public interest; or used by or on behalf of the army, the police, the road manager, civil protection or the fire service for emergencies or rescue operations; or meant for itinerant trade and fairs, with sales part and engine part inseparable.","evidenceIds":["e2"]},{"text":"The permission is paid and individual, holds for one specific vehicle and at most one year, and can be renewed if the conditions are met.","evidenceIds":["e3"]},{"text":"A permission is only for vehicles that are not already admitted. The Flemish LEZ order admits every category M or N diesel vehicle from Euro 5 or V, from 1 January 2020 and without an end date.","evidenceIds":["e1","e4"]}],"timing":[{"text":"From 1 January 2028 up to and including 31 December 2030.","evidenceIds":["e2"]},{"text":"A permission can never end after the last day of this window (art. 4.3 § 2).","evidenceIds":["e5"]}],"limitations":["Special vehicles with Euro 4, which can get a permission until 31 December 2027 (lk-11bf393c-b725-4c53-b050-41230876b7d1), are not in this window.","No fee regulation for 2028 or later is archived.","Source: archived coordinated text of the Antwerp LEZ regulation with the changes of 18 December 2023, in effect from 1 January 2024. Whether it was changed later was not verified. The text loses list numbers and indents; the three kinds of special vehicle are read as alternatives.","An action for annulment of the Flemish decree of 28 November 2025 was still pending in the archived Codex text (see lk-47e281fc-b2e5-4348-9642-409303d20271). What an annulment would mean for this window was not examined.","Ceremonial vehicles (art. 4.1 § 3) and petrol vehicles (art. 4.1 § 5, lk-b7616abd-bde4-4090-8b31-91a596875963) have separate grounds.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a","evidenceIds":["e4"],"note":"That record holds the Flemish admission rules in the version from 15 December 2025."},{"type":"SPLIT_FROM","target":"lk-8573a605-2360-453e-92a8-30007df87feb","evidenceIds":["e2"],"note":"Successor for this window of art. 4.1 § 4, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e2"],"note":"The text gives 1 January 2028 as the first day."},"applicationUntil":{"status":"KNOWN","value":"2031-01-01","evidenceIds":["e2"],"note":"Exclusive end: the text gives 31 December 2030 as the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-b43240ac-5d39-4fab-9abe-19606bedc483

- inputSha256: `2d3022f8dc6568663c192b1cd59659eff7ef5ea4b7bdad02505ba3c51d4b66ee`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-08548d3c7884c36666f3d063 (cited), antwerp-lez-price-regulation-2026-2027/p-d1f313d8137a2155ef34b6eb (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-price-regulation-2026-2027/p-6a022cc548459e00d17749a7 (context), antwerp-lez-price-regulation-2026-2027/p-352af652db8dc45425ac221d (cited), antwerp-lez-price-regulation-2026-2027/p-6154b78493be8af4fc34c5d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b43240ac-5d39-4fab-9abe-19606bedc483","kind":"financial","title":"Antwerp LEZ late registration fee 2026-2027 (price regulation art. 6): EUR 75 per registration, excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-08548d3c7884c36666f3d063","quote":"reglement, bedraagt voor alle motorvoertuigen 75 euro per registratie."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de\nVlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone\nAntwerpen"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-352af652db8dc45425ac221d","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,\nde bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang\ntot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-08548d3c7884c36666f3d063","quote":"De retributie voor de laattijdige registratie, zoals bedoeld in artikel 3.4, §2 en 6.3, §2 van het LEZ-"}],"actor":{"text":"The holder of the number plate, the driver of the vehicle concerned or, where applicable, the applicant for access to the low-emission zone; they are jointly and severally liable for the fee (art. 9).","evidenceIds":["e4"]},"action":{"text":"Pay the fee of EUR 75 per registration for a late registration as referred to in arts. 3.4, § 2 and 6.3, § 2 of the LEZ regulation, for all motor vehicles. The rate excludes VAT and follows the applicable VAT rules (art. 1).","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"The registration is a late registration as referred to in arts. 3.4, § 2 and 6.3, § 2 of the Antwerp LEZ regulation.","evidenceIds":["e5"]},{"text":"The fee is levied on the services provided to vehicles that, under the Flemish Government decree on low-emission zones, have no access to the Antwerp low-emission zone (art. 1).","evidenceIds":["e2"]}],"timing":[{"text":"The price regulation applies from 1 January 2026 for a period ending on 31 December 2027 (art. 1).","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 75 per late registration, excluding VAT.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","Not an administrative fine. When a late registration is possible, its deadline and its effect on an administrative fine are set in the LEZ regulation (arts. 3.2, § 2 and 6.2, § 2 in the archived copy antwerp-lez-regulation-2023-12-18), which this record does not state; whether that copy is the version in force in 2026-2027 was not verified.","Split on 25 December 2026 from lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31; this record states only the art. 6 late-registration fee. The day-pass fee of art. 5 is in lk-0d7638cf-46a8-4963-8bd3-efc28064f58a.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31","evidenceIds":["e1"],"note":"Atomic successor: the art. 6 late-registration fee."}]}
```

## lk-bf26c826-f563-4391-bec1-8a9a22fab90f

- inputSha256: `771b4fe647e4cf997bed71e4ed96d50eeb8dd4a2194fa86e34a92a8caacc89f9`
- dependencyDigests: `{"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a": "374d42dc55fe900496ef12f1af93aab557c3e6317d600db72e35da5cdaade5a7"}`
- passages: antwerp-lez-regulation-2023-12-18/p-2b0321358c230a427b9b32be (context), antwerp-lez-regulation-2023-12-18/p-f12e59bedd40a21eed29d56d (cited), antwerp-lez-regulation-2023-12-18/p-f451aa8fc7099384b55078d1 (context), antwerp-lez-regulation-2023-12-18/p-8bac1e2c7da0d0152cb8be41 (context), antwerp-lez-regulation-2023-12-18/p-1ad9a08bd98f2cbf3bf19d37 (cited), antwerp-lez-regulation-2023-12-18/p-b4f5487d786496df1bbb203f (context), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context), flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (context), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf26c826-f563-4391-bec1-8a9a22fab90f","kind":"threshold","title":"Future rule, from 1 January 2031: Antwerp LEZ regulation art. 4.1 § 4: diesel vehicles with Euro 6d or VI (special vehicles Euro 6 or VI) can get a paid LEZ permission; no practical effect while the Flemish order admits every diesel from Euro 5","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f12e59bedd40a21eed29d56d","quote":"§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-1ad9a08bd98f2cbf3bf19d37","quote":"Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2031 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6d of VI;\n2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 6 of VI, én:\ndie blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;\ndie, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;\ndie bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:\n1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;\n2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"}],"actor":{"text":"Applicant for an LEZ permission for a diesel vehicle that is neither admitted without formalities nor subject to registration.","evidenceIds":["e1"]},"action":{"text":"Can get a paid LEZ permission for the Antwerp zone from 1 January 2031.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Category M1, M2 or M3 of class III or B, or N, with a diesel engine Euro 6d or VI.","evidenceIds":["e2"]},{"text":"Category M or N with a diesel engine Euro 6 or VI: only if specially equipped, by construction, equipment or other permanent features, for supervising, inspecting and maintaining infrastructure and installations of public interest; or used by or on behalf of the army, the police, the road manager, civil protection or the fire service for emergencies or rescue operations; or meant for itinerant trade and fairs, with sales part and engine part inseparable.","evidenceIds":["e2"]},{"text":"The permission is paid and individual, holds for one specific vehicle and at most one year, and can be renewed if the conditions are met.","evidenceIds":["e3"]},{"text":"A permission is only for vehicles that are not already admitted. The Flemish LEZ order admits every category M or N diesel vehicle from Euro 5 or V, from 1 January 2020 and without an end date.","evidenceIds":["e1","e4"]}],"timing":[{"text":"From 1 January 2031; the text gives no end.","evidenceIds":["e2"]}],"limitations":["The window before it is in lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187. No fee regulation for 2028 or later is archived.","Source: archived coordinated text of the Antwerp LEZ regulation with the changes of 18 December 2023, in effect from 1 January 2024. Whether it was changed later was not verified. The text loses list numbers and indents; the three kinds of special vehicle are read as alternatives.","An action for annulment of the Flemish decree of 28 November 2025 was still pending in the archived Codex text (see lk-47e281fc-b2e5-4348-9642-409303d20271). What an annulment would mean for this window was not examined.","Ceremonial vehicles (art. 4.1 § 3) and petrol vehicles (art. 4.1 § 5, lk-b7616abd-bde4-4090-8b31-91a596875963) have separate grounds.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a","evidenceIds":["e4"],"note":"That record holds the Flemish admission rules in the version from 15 December 2025."},{"type":"SPLIT_FROM","target":"lk-8573a605-2360-453e-92a8-30007df87feb","evidenceIds":["e2"],"note":"Successor for this window of art. 4.1 § 4, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2031-01-01","evidenceIds":["e2"],"note":"The text gives 1 January 2031 as the first day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later changes were not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810

- inputSha256: `4ba587274f5b8a3144a703f9c9b55694d6d7c6ffd9afd1bd8e32bf6a87ed0b60`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-aea498f7f7111420d5ba8503 (context), antwerp-lez-price-regulation-2026-2027/p-0cce1677d77bfe637d8cc2b1 (cited), antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (cited), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810","kind":"exception","title":"Antwerp LEZ fee regulation 2026-2027, art. 4: an LEZ permission can be requested only for Euro 4 diesel vehicles specially equipped for public-interest infrastructure, used for emergencies or rescue, or built as a sales vehicle for listed activities, and for ceremonial vehicles over forty years old","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV en die blijkens bouw, uitrusting of andere permanente kenmerken\nspeciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en\ninstallaties van algemeen belang;"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV en die, door of in opdracht van het leger, de politiediensten, de\nwegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor\nnoodsituaties of voor reddingsoperaties;"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV, waarvan het verkoop- en motorgedeelte onafscheidbaar zijn en die\ngebruikt worden voor activiteiten die vallen onder één van volgende stedelijke\nreglementen:"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"uitsluitend ingezet worden voor ceremonieel vervoer die\nal meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend\nvergund zijn als ceremonievoertuig"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"Het retributiereglement standplaatsen openbare markten en standplaatsen\nambulante handel op het openbaar domein;\no Het retributiereglement op inname van het openbaar en privaat domein van de\nstad Antwerpen voor evenementen en manifestaties;\no Het retributiereglement op de standplaatsen op de bovenlokale en lokale\nkermissen"},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel\nvervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die\nal meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend\nvergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende\nhet individueel bezoldigd personenvervoer)"}],"actor":{"text":"Applicant for an LEZ permission for the Antwerp zone.","evidenceIds":["e1"]},"action":{"text":"An LEZ permission can be requested only for the four groups of vehicles that article 4 lists.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Group 1: category M or N, diesel engine Euro 4 or IV, and by construction, equipment or other permanent features specially equipped for supervising, inspecting and maintaining infrastructure and installations of public interest.","evidenceIds":["e1"]},{"text":"Group 2: category M or N, diesel engine Euro 4 or IV, used by or on behalf of the army, the police, the road manager, civil protection or the fire service for emergencies or rescue operations.","evidenceIds":["e2"]},{"text":"Group 3: category M or N, diesel engine Euro 4 or IV, sales part and engine part inseparable, and used for activities under one of three municipal fee regulations: public markets and itinerant trade, occupation of public or private domain for events, or fairs.","evidenceIds":["e3","e6"]},{"text":"Group 4: category M or N for ceremonial transport: used only for that purpose, in use for more than forty years counted from the year of construction, and licensed only as a ceremonial vehicle under the decree of 29 March 2019.","evidenceIds":["e4","e7"]}],"timing":[{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e5"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","An ordinary Euro 4 construction van does not qualify because it is used for work; for such a vehicle there is the day pass (lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d). Diesel vehicles from Euro 5 or V need no permission (lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a). The three municipal fee regulations named for group 3 are not archived.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e5"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. The LEZ regulation has the same end date for the Euro 4 groups (art. 4.1 § 4)."},"verifiedOn":"2026-12-25"}}
```

## lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6

- inputSha256: `552ffda6e752dce4f15c6834d6f65c9ced1cd78e5595a06c4a58a96ce5bae08a`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-6a022cc548459e00d17749a7 (context), antwerp-lez-price-regulation-2026-2027/p-352af652db8dc45425ac221d (cited), antwerp-lez-price-regulation-2026-2027/p-6154b78493be8af4fc34c5d9 (cited), antwerp-lez-price-regulation-2026-2027/p-822b256fea8db51c10bad058 (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-regulation-2023-12-18/p-594b2b399f479d615f20a0ab (context), antwerp-lez-regulation-2023-12-18/p-72bb52474262069199763a8c (cited), antwerp-lez-regulation-2023-12-18/p-ece6d3a7948c3e6bc2ba072c (context), antwerp-lez-regulation-2023-12-18/p-9a0ed24eab28eb131d0e4d5a (context), antwerp-lez-regulation-2023-12-18/p-ac3123306a4e33e25b073f9e (cited), antwerp-lez-regulation-2023-12-18/p-e0182cda47a80d26e0be7e77 (context), antwerp-lez-regulation-2023-12-18/p-31884373f85a421b191677e4 (context), antwerp-lez-regulation-2023-12-18/p-0fa8b0a513bf78ba52e6b3cf (cited), antwerp-lez-regulation-2023-12-18/p-66c04797018020469c1cdc2e (context), antwerp-lez-regulation-2023-12-18/p-e4b31eb2d1e5d0fe6ea85523 (context), antwerp-lez-regulation-2023-12-18/p-b582b21e4753162338ff70e6 (cited), antwerp-lez-regulation-2023-12-18/p-7ae85ce09688ab66be4e744f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6","kind":"obligation","title":"Antwerp LEZ fee regulation 2026-2027, arts. 9 and 10: plate holder, driver and, where applicable, applicant are jointly and severally liable for the LEZ fees, which must be paid within the time limits of the LEZ regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-352af652db8dc45425ac221d","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,\nde bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang\ntot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6154b78493be8af4fc34c5d9","quote":"De betaling van de verschuldigde retributie dient te gebeuren binnen de termijnen voorzien in\nhet LEZ-reglement."},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-72bb52474262069199763a8c","quote":"de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen betaald zijn binnen de 3 kalenderdagen vanaf de dag van de aanvraag en uiterlijk op de kalenderdag na het betreden van de lage-emissiezone."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-ac3123306a4e33e25b073f9e","quote":"De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen en geeft het motorvoertuig waarvoor de LEZ-dagpas aangeschaft werd toegang tot de lage-emissiezone"},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-0fa8b0a513bf78ba52e6b3cf","quote":"uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangekocht worden"},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-b582b21e4753162338ff70e6","quote":"moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn"},{"id":"e8","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-b582b21e4753162338ff70e6","quote":"het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar"}],"actor":{"text":"The holder of the number plate, the driver of the vehicle and, where applicable, the person who applied for access.","evidenceIds":["e1"]},"action":{"text":"They are jointly and severally liable for the fees of this regulation: the city can claim the whole fee from each of them. The fee must be paid within the time limits of the LEZ regulation.","evidenceIds":["e1","e2"]},"timing":[{"text":"LEZ permission: paid within 3 calendar days from the day of the request and at the latest on the calendar day after entering the zone (LEZ regulation, art. 4.2 § 2).","evidenceIds":["e2","e4"]},{"text":"Day pass: valid only after payment; it can be bought at the latest on the calendar day after entering the zone (arts. 5.2 § 1 and 5.3 § 1).","evidenceIds":["e5","e6"]},{"text":"Late registration: registration and proof of payment within 30 calendar days after notice of the administrative fine (art. 3.2 § 2).","evidenceIds":["e7","e8"]},{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e3"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","This is liability towards the city. Whether an employer, worker or subcontractor can recover the fee from another is not regulated here.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). The time limits come from the LEZ regulation, in force in this wording from 1 January 2024. What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e3"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. A fee that became due before that date is not cancelled by it."},"verifiedOn":"2026-12-25"}}
```

## lk-db8e482f-172c-4c85-912d-74f7118d2ea9

- inputSha256: `93158c829d983fbeff9bcbb7eefa0f785f2c109922d71203facf91c001de39bc`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-price-regulation-2026-2027/p-368b586e36a1599b62874a00 (cited), antwerp-lez-price-regulation-2026-2027/p-aea498f7f7111420d5ba8503 (cited), antwerp-lez-price-regulation-2026-2027/p-0cce1677d77bfe637d8cc2b1 (context), antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (cited), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-db8e482f-172c-4c85-912d-74f7118d2ea9","kind":"definition","title":"Antwerp LEZ fee regulation 2026-2027, art. 3: tariff class A is category M1, class B is M2 and N1 (goods vehicles up to 3.5 tonnes), class C is M3, N2 and N3","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Tariefklasse A Voertuigcategorie M1"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Tariefklasse B Voertuigcategorie M2"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Voertuigcategorie N1"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Tariefklasse C Voertuigcategorie M3"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-aea498f7f7111420d5ba8503","quote":"Voertuigcategorie N2"},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-aea498f7f7111420d5ba8503","quote":"Voertuigcategorie N3"},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"Tariefklasse C € 60 € 175 € 630 € 1.815\n(M3/N2/N3)"},{"id":"e8","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e9","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"ten hoogste acht zitplaatsen, die van de\nbestuurder niet meegerekend."},{"id":"e10","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"meer dan acht zitplaatsen, die van de\nbestuurder niet meegerekend, en met een\nmaximale massa van ten hoogste 5 ton"},{"id":"e11","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Voertuigcategorie N1 Voor het vervoer van goederen ontworpen\nen gebouwde voertuigen met een\nmaximummassa van ten hoogste 3,5 ton"},{"id":"e12","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-368b586e36a1599b62874a00","quote":"Tariefklasse C Voertuigcategorie M3 Voertuig voor het vervoer van passagiers\nontworpen en gebouwde voertuigen met\nmeer dan acht zitplaatsen, die van de\nbestuurder niet meegerekend, en met een\nmaximale massa van meer dan 5 ton"},{"id":"e13","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-aea498f7f7111420d5ba8503","quote":"Voertuigcategorie N2 Voertuig voor het vervoer van goederen\nontworpen en gebouwde voertuigen met\neen maximummassa van meer dan 3,5\nton, doch niet meer dan 12 ton"},{"id":"e14","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-aea498f7f7111420d5ba8503","quote":"Voertuigcategorie N3 Voertuig voor het vervoer van goederen\nontworpen en gebouwde voertuigen met\neen maximummassa van meer dan 12 ton"}],"actor":{"text":"Vehicles for which an LEZ permission for the Antwerp zone is requested.","evidenceIds":["e1"]},"action":{"text":"Article 3 groups M1 into class A, M2 and N1 into class B, and M3, N2 and N3 into class C.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Passenger vehicles: M1 has at most eight seats besides the driver; M2 has more than eight and a maximum mass of at most 5 tonnes; M3 has more than eight and a maximum mass above 5 tonnes.","evidenceIds":["e1","e9","e2","e10","e12"]},{"text":"Goods vehicles: N1 has a maximum mass of at most 3.5 tonnes; N2 more than 3.5 and at most 12 tonnes; N3 more than 12 tonnes.","evidenceIds":["e11","e13","e14"]}],"timing":[{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e8"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","The table runs over pages 1 and 2; it was checked visually against the official PDF, and the grouping in article 4 confirms it. Use the category on the registration documents, not an everyday name. Day pass and late registration have one fee for all vehicles.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e8"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e8"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. Classes for 2028 are not archived."},"verifiedOn":"2026-12-25"}}
```

## lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f

- inputSha256: `a4dd628b66d203ac75e12485ffd30519129ea9cd42d1a7a040865547478cd644`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-9c7b7e0d84b6e567eb498bd1 (context), antwerp-lez-price-regulation-2026-2027/p-67c12f165b9ca6bba5b3f8d4 (cited), antwerp-lez-price-regulation-2026-2027/p-fe9d8f384b4f4ee8a5a9dcf1 (cited), antwerp-lez-price-regulation-2026-2027/p-b5f702dbe38a0f589df5ad3c (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f","kind":"financial","title":"Antwerp LEZ fee regulation 2026-2027, art. 7 § 2: for an LEZ permission of four months or one year with at least one month left, the remaining full months are refunded in proportion on a written request","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"De LEZ-toelatingen met een geldigheidsduur van vier maanden of een jaar komen in\naanmerking voor een gedeeltelijke terugbetaling wanneer cumulatief aan de volgende\nvoorwaarden is voldaan:"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"De terugbetaling wordt schriftelijk gevraagd door de initiële aanvrager van de LEZ-\ntoelating of door de titularis van de nummerplaat, of door hun rechtsopvolger(s)."},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"De LEZ-toelating is nog minstens 1 maand geldig:"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"Ofwel op het moment van de aanvraag tot terugbetaling, te rekenen vanaf de dag\nna de aanvraag;"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"Ofwel op de datum dat de nummerplaat verbonden aan het motorvoertuig\nwaarvoor de LEZ-toelating werd aangevraagd, geschrapt is, op voorwaarde dat de\naanvraag tot terugbetaling uiterlijk drie maanden na deze gebeurtenis wordt\ningediend;"},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-67c12f165b9ca6bba5b3f8d4","quote":"Ofwel op de datum dat het motorvoertuig door de verzekering totaal verlies\nverklaard is, op voorwaarde dat de aanvraag tot terugbetaling uiterlijk drie\nmaanden na deze gebeurtenis wordt ingediend;"},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-fe9d8f384b4f4ee8a5a9dcf1","quote":"Ofwel op de datum dat de nummerplaat verbonden is aan een motorvoertuig dat\nvoldoet aan de gewestelijke toegangsvoorwaarden zoals bepaald in artikel 2 van\nhet LEZ-besluit, op voorwaarde dat de aanvraag tot terugbetaling uiterlijk drie\nmaanden na deze gebeurtenis wordt ingediend."},{"id":"e8","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-fe9d8f384b4f4ee8a5a9dcf1","quote":"Het bewijs van schrapping of het bewijs van totaal verlies of een kopie van het\ninschrijvingsbewijs van het motorvoertuig waaraan de nummerplaat verbonden is, wordt in dat\ngeval bij de aanvraag tot terugbetaling toegevoegd."},{"id":"e9","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-fe9d8f384b4f4ee8a5a9dcf1","quote":"De terug te betalen som wordt berekend door het totaal betaalde tarief voor\nde LEZ-toelating te delen door het totaal aantal maanden van de LEZ-toelating en dit vervolgens\nte vermenigvuldigen met het resterende aantal volledige maanden van de LEZ-toelating."},{"id":"e10","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-fe9d8f384b4f4ee8a5a9dcf1","quote":"wordt de LEZ-toelating opgeheven (voor de periode waarop de terugbetaling betrekking\nheeft)."},{"id":"e11","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"}],"actor":{"text":"Original applicant, plate holder or legal successor of a four-month or one-year admission.","evidenceIds":["e1","e2"]},"action":{"text":"Article 7 § 2 gives a partial refund for an LEZ permission of four months or one year if the request is in writing, comes from an entitled person and at least one month of validity is left. The refund covers the remaining full months; the permission ends for that period.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Four-month or annual admission; eligible written requester and at least one month remaining at the applicable reference date.","evidenceIds":["e1","e2","e3"]},{"text":"The month that must be left is counted from the day after the request, or from the date on which the plate was cancelled, the insurer declared the vehicle a total loss, or the plate was attached to a vehicle that meets the regional access conditions. Proof of such an event must be added to the request.","evidenceIds":["e4","e5","e6","e7","e8"]}],"timing":[{"text":"A request based on one of the three events is made at the latest three months after that event.","evidenceIds":["e5","e6","e7"]},{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e11"]}],"quantities":[{"text":"Refund = total fee paid ÷ number of months of the permission × number of remaining full months.","evidenceIds":["e9"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","The text has no rounding rule. Loose days are not refunded, only full months. The full refund is in lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e11"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. How a later refund request for a permission bought before that date is handled is not stated."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### antwerp-lez-regulation-2023-12-18 p-2b0321358c230a427b9b32be (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
Artikel 4.1. Motorvoertuigen die in aanmerking komen voor een LEZ-toelating
```

### antwerp-lez-regulation-2023-12-18 p-f12e59bedd40a21eed29d56d (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating. De motorvoertuigen die in aanmerking komen worden opgesomd in de volgende paragrafen van dit artikel.
```

### antwerp-lez-regulation-2023-12-18 p-f451aa8fc7099384b55078d1 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§2. Volgende motorvoertuigen komen tot en met 26 april 2024 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder categorie M, N of T en die op de ingangsdatum van de LEZ-toelating ouder zijn dan 40 jaar blijkens de datum van eerste inschrijving komen.
```

### antwerp-lez-regulation-2023-12-18 p-a6c922ed41020a8c584fa75d (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
§3. Volgende motorvoertuigen komen vanaf 27 april 2024 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen van de categorie M en N die bedoeld zijn voor ceremonieel vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer).
```

### antwerp-lez-regulation-2023-12-18 p-8bac1e2c7da0d0152cb8be41 (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§4. Volgende motorvoertuigen met dieselmotor komen tot en met 31 december 2025 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 3 of III, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2026 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M2 klasse I, II of A of de categorie M3 klasse I, II of A waarvan de motor voldoet aan Euronorm 5 of V;
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2027 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 5 of V;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2028 tot en met 31 december 2030 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6 of VI;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 5 of V, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
```

### antwerp-lez-regulation-2023-12-18 p-1ad9a08bd98f2cbf3bf19d37 (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2031 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6d of VI;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 6 of VI, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
```

### antwerp-lez-regulation-2023-12-18 p-dd6cb7880f3e8e8ebd182b59 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
Artikel 1.2Afbakening lage-emissiezone
De lage-emissiezone omvat de gemeente- en gewestwegen in het gebied zoals ingekleurd op de kaart in bijlage 1.
Op rechteroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen
binnen de R1, zoals ingekleurd op de kaart in bijlage 1, uitgebreid met (tot buiten de R1):
deel Schijnpoortweg;
deel Posthofbrug;
Zurenborgbrug;
Borsbeeksebrug,
zoals ingekleurd op de kaart in bijlage 1.
in het noorden begrensd door Kattendijkbrug, Mexicobruggen, Noorderlaan ten zuiden Groenendaallaan en de oever van Albertkanaal tot Lobroekdok, telkens zoals ingekleurd op de kaart in bijlage 1;
in het zuiden begrensd door D’Herbouvillekaai ten noorden van Generaal Armstrongweg, zoals ingekleurd op de kaart in bijlage 1;
en met uitzondering van volgende wegvakkken van de Singel (R10):
tussen afrit Zuid en Kolonel Silvertopstraat voor verkeer rijdend richting Kiel;
tussen Jan Van Rijswijcklaan en Generaal Lemanstraat in beide richtingen;
tussen Turnhoutsebaan en Stenenbrug/Herentalsebaan in beide richtingen.
Op linkeroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen gelegen tussen R1, Beatrijslaan vanaf ter hoogte van het Kaypad, Blancefloerlaan vanaf ter hoogte van Mariette Druartstraat, tot de Schelde, telkens zoals ingekleurd op de kaart in bijlage 1.
De plaatsing van de verkeersborden die het begin en het einde van de lage-emissiezone aanduiden wordt vastgesteld in een aanvullend verkeersreglement.
```

### antwerp-lez-regulation-2023-12-18 p-4ca4c649b13ea736c84b7dfb (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
Artikel 1.3.Definities
Voor de toepassing van dit reglement (LEZ-reglement) wordt verstaan onder:
1° LEZ-decreet: het Vlaamse decreet betreffende de lage-emissiezones van 27 november 2015 en latere wijzigingen van dit decreet.
2° LEZ-besluit: het besluit van de Vlaamse regering betreffende lage-emissiezones van 26 februari 2016 en latere wijzigingen van dit besluit.
3° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, vermeld in artikel 37, §19, van de wet betreffende de verplichte verzekering voor geneeskundige zorgen en uitkeringen, gecoördineerd op 14 juli 1994.
4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar. De retributietarieven worden door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
5° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage-emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien. Het retributietarief wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
6° LEZ-toezichthouder: de persoon zoals gedefinieerd in artikel 2 van het LEZ-decreet.
7° LEZ-beheerder: de entiteit waaraan de stad Antwerpen bepaalde taken zoals voorzien in artikel 11 van het LEZ-decreet toevertrouwd heeft.
8° LEZ-databank: de databank zoals bedoeld in artikel 5 van het LEZ-decreet die beheerd wordt door een door de Vlaamse regering aangeduide gemachtigde dienst.
9° Motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M zoals bedoeld en gedefinieerd in het LEZ-besluit.
10° Motorvoertuigen van de categorie N: de motorvoertuigen die vallen onder de categorie N zoals bedoeld en gedefinieerd in het LEZ-besluit.
11° Motorvoertuigen van de categorie T: de motorvoertuigen die vallen onder de categorie T zoals bedoeld en gedefinieerd in het LEZ-besluit.
12° Beveiligde zending: een zending zoals bedoeld in artikel 2 van het LEZ-decreet.
13° Ceremonieel vervoer: vervoer vermeld in artikel 2, 1° van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar) én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer.
```

### antwerp-lez-regulation-2023-12-18 p-8af25e6e1ed296fa68da9646 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
Artikel 1.4.Termijnen
```

### flemish-lez-government-decree-2016 p-b2f13618310c782b7103aa1e (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§ 2. De registratie moet plaatsvinden uiterlijk de dag nadat het voertuig de LEZ heeft betreden. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie
```

### flemish-lez-government-decree-2016 p-875dde69904fed4a8a2a2d9b (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
```

### flemish-lez-government-decree-2016 p-15e4740546e5c1f9ca6237d2 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, §2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.
```

### antwerp-lez-regulation-2023-12-18 p-0939a7c89af2812a376ea3dd (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
§1. Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een geldigheidsduur van een week, een maand, vier maanden of een jaar.
```

### antwerp-lez-regulation-2023-12-18 p-8db8190a6341970ad632f4d4 (cited by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
§2. De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring ervan door de LEZ-beheerder. De ingangs- en einddatum van de LEZ-toelating worden vermeld in de definitieve goedkeuring. De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement.
Bijvoorbeeld: op 5 september 2025 wordt voor een dieselvoertuig Euro 4 een LEZ-toelating met een looptijd van 4 maanden aangevraagd. Deze LEZ-toelating zal als einddatum 31 december 2025 hebben aangezien vanaf 1 januari 2026 voor een LEZ-toelating minimum Euro 5 vereist is.
```

### antwerp-lez-regulation-2023-12-18 p-481d1d85147663c1ad2c4a30 (context by lk-11bf393c-b725-4c53-b050-41230876b7d1, lk-5db1e461-55a2-4c75-9a20-827d81df9be9, lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187)

```text
§3. De verleende LEZ-toelating is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen.
```

### brussels-lez-decree-2018-consolidated-2026-11 p-61ad6382c8ce2c216485d577 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 7. De in artikel 3.2.16 § 2, 3e lid van het Wetboek bedoelde contractuele of statutaire ambtenaar zijn de ambtenaren die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit.
Deze personen moeten de in artikel 3.2.19 van het Wetboek bedoelde eed hebben afgelegd in de handen van de Directeur-generaal van Gewestelijke Overheidsdienst Brussel Fiscaliteit.
Afdeling 2. - Afwijkingen
```

### brussels-lez-decree-2018-consolidated-2026-11 p-756546e065983f62f9a84f8a (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier.
De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.
Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.
Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking.
Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen.
In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 § 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.
De aanvraag om de afwijking te verlengen, moet minstens drie maanden vóór het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.
De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking.
[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit publiceert de afwijkingen op zijn website.]3
In geval van fraude met betrekking tot de afwijking legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2020-05-20/07, art. 2, 004; Inwerkingtreding : 28-05-2020>
(2)<BESL 2020-12-17/21, art. 3, 005; Inwerkingtreding : 08-01-2021>
(3)<BESL 2022-06-30/02, art. 5, 008; Inwerkingtreding : 11-07-2022>
(4)<BESL 2024-03-14/05, art. 5, 009; Inwerkingtreding : 05-04-2024>
Afdeling 3. - Registratie
```

### brussels-lez-decree-2018-consolidated-2026-11 p-376702a5e35ed2a1a0106489 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5.
Deze registratie gebeurt op basis van de volgende documenten:
1° Het inschrijvingsbewijs;
2° [1 ...]1
3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren.
[1 [4 Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4.
De hiervoor vermelde documenten moeten bij het registratieformulier worden gevoegd.
De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.
De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie.
Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2019-12-12/22, art. 3, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2020-05-20/07, art. 3, 004; Inwerkingtreding : 28-05-2020>
(3)<BESL 2021-09-22/07, art. 1, 007; Inwerkingtreding : 14-10-2021>
(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>
(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 4. - Controle
Afdeling 1. - Aangeduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-f1f5bee5814e62d1fd64763c (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 14/1. [1 Elk statutair of contractueel personeelslid van Brussel Fiscaliteit kan de verschijning in persoon verzekeren in naam van het Brussels Hoofdstedelijk Gewest in het kader van:
1) betwistingen met betrekking tot de toepassing van de bepalingen van het Wetboek en dit besluit;
2) betwistingen met betrekking tot de dwangbevelen uitgevaardigd door het bevoegd personeelslid;
3) betwistingen met betrekking tot de uitvoering van door het bevoegd personeelslid uitgevaardigde dwangbevelen.
Het Brussels Hoofdstedelijk Gewest neemt de volledige aansprakelijkheid op zich van de in dit kader door deze personeelsleden uitgevoerde handelingen.]1
----------
(1)<Ingevoegd bij BESL 2020-12-17/21, art. 4, 005; Inwerkingtreding : 08-01-2021>
Hoofdstuk 5/1. [1 - Gebruik van de eBox]1
----------
(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-08b48fca1c29a01c1fee4e64 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 14/2. [1 Voor de toepassing van dit artikel wordt onder "eBox" verstaan de dienst bedoeld in artikel 2, 3°, van de wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.
Onverminderd de modaliteiten bedoeld in artikel 6, § 4, voor de uitreiking van LEZ-dagpassen, worden de kennisgevingen van Brussel Fiscaliteit, waarnaar in dit besluit wordt verwezen of ter uitvoering van de artikelen 3.2.16 tot en met 3.2.26 en 3.4.1/1 van het Wetboek, gedaan via de eBox van de geadresseerde wanneer deze heeft ingestemd met de elektronische ontvangst van berichten via de eBox.
Kennisgevingen via de eBox hebben dezelfde rechtsgevolgen als niet-elektronische kennisgevingen.
Kennisgevingen via de eBox eindigen wanneer de geadresseerde zijn toestemming voor de elektronische ontvangst van berichten via de eBox intrekt of wanneer zijn eBox wordt gedeactiveerd met toepassing van artikel 6, vijfde lid, van wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.]1
----------
(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-7fa82446d7246fa19a251258 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 14/2 TOEKOMSTIG RECHT.
[1 Voor de toepassing van dit artikel wordt onder "eBox" verstaan de dienst bedoeld in artikel 2, 3°, van de wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.
Onverminderd de modaliteiten bedoeld in artikel 6, § 4, voor de uitreiking van LEZ-dagpassen, worden de kennisgevingen van Brussel Fiscaliteit, waarnaar in dit besluit wordt verwezen of ter uitvoering van de artikelen 3.2.16 tot en met 3.2.26 en 3.4.1/1 van het Wetboek, gedaan via de eBox van de geadresseerde wanneer deze heeft ingestemd met de elektronische ontvangst van berichten via de eBox.
[2 Wanneer een bepaling waarnaar in dit besluit of in de artikelen 3.2.16 tot en met 3.2.26 en 3.4.1/1 van het Wetboek wordt verwezen, vereist dat een aangetekende postzending of een aangetekende brief per post wordt verzonden, voert de fiscale administratie de aangetekende zending uitsluitend uit door middel van een elektronische aangetekende zending via de eBox van de geadresseerde onder dezelfde voorwaarden als die waarnaar in het tweede lid wordt verwezen.]2
Kennisgevingen via de eBox hebben dezelfde rechtsgevolgen als niet-elektronische kennisgevingen.
Kennisgevingen via de eBox eindigen wanneer de geadresseerde zijn toestemming voor de elektronische ontvangst van berichten via de eBox intrekt of wanneer zijn eBox wordt gedeactiveerd met toepassing van artikel 6, vijfde lid, van wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.]1
----------
(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>
(2)<BESL 2026-06-25/04, art. 4,L3, 010; Inwerkingtreding : onbepaald >
HOOFDSTUK 6. - Privéleven en persoonsgegevens
Afdeling 1. - Betrokken partijen
```

### brussels-lez-amendment-2026-09-17 p-aebe422b496f183e3712dfc0 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 47. In de artikelen 1 en 2 van het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen, gewijzigd bij het besluit van 7 mei 2026, worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 36. - Slotbepalingen
```

### brussels-lez-amendment-2026-09-17 p-3c0ca8afe16d6b981922df71 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 48. Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten bedoeld in artikel 8 van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels binnen het departement Fiscale Diensten van Atlas.brussels, die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit.
```

### brussels-lez-amendment-2026-09-17 p-2c4495a53d3f7230d872dda9 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 49. De minister bevoegd voor het Openbaar Ambt en de minister bevoegd voor de Financiën zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-amendment-2026-09-17 p-07cadd71f198a9ebb05dc3a7 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 28. In de artikelen 1, 2, 3, gewijzigd bij het besluit van 13 september 2018, 4, gewijzigd bij het besluit van 13 september 2018, 5, 6, gewijzigd bij het besluit van 7 mei 2026, 7, gewijzigd bij het besluit van 7 mei 2026, 8, 9, 10, 11 en 12 van het besluit van de Brusselse Hoofdstedelijke Regering van 30 november 2017 inzake de aanstelling van ambtenaren in het kader van de overname van de dienst onroerende voorheffing op 1 januari 2018 worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 21. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
```

### brussels-lez-amendment-2026-09-17 p-c3c607b823e188b555f77704 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 29. In artikel 1, 2°, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone worden de woorden "Gewestelijke Overheidsdienst Brussel Fiscaliteit" vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
```

### brussels-lez-amendment-2026-09-17 p-f678d05191f5f7381ef98ead (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 30. In artikel 7, tweede lid, van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in de Franse versie worden de woorden "du Service public régional" vervangen door de woorden "de";
2° in de Nederlandse versie worden de woorden "Gewestelijke Overheidsdienst" opgeheven.
HOOFDSTUK 22. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest
```

### brussels-lez-decree-2018-consolidated-2026-11 p-fff56aae6c4aafceb5a2d174 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Tekst
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-f2fc9059583bcdf96a96d108 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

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

### brussels-lez-decree-2018-consolidated-2026-11 p-a4a349373cc0624f3992e882 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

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

### brussels-lez-decree-2018-consolidated-2026-11 p-b40343b9edc2fcfa3c93f431 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 2. Voor de toepassing van dit besluit worden met voertuigen die werken op een benzinemotor gelijkgesteld:
1° De voertuigen die werken op LPG;
2° De voertuigen die werken op bio-ethanol.
```

### brussels-lez-amendment-2026-09-17 p-12dd24cd3b3d42ecfe0dedd6 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 24 september 2015 betreffende de uitvoering van de ordonnantie van 29 juli 2015 tot invoering van een kilometerheffing in het Brussels Hoofdstedelijk Gewest voor zware voertuigen bedoeld of gebruikt voor het vervoer van goederen over de weg, ter vervanging van het Eurovignet;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 april 2016 houdende uitvoering van de ordonnantie van 8 oktober 2015 houdende algemene regels betreffende de inhouding, de terugvordering en de niet-vereffening van subsidies op het vlak van werkgelegenheid en economie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 juli 2016 tot uitvoering van de ordonnantie van 9 juli 2015 houdende geharmoniseerde regels betreffende de administratieve geldboeten bepaald bij de wetgeving op het vlak van werkgelegenheid en economie en van de ordonnantie van 8 oktober 2015 houdende algemene regels betreffende de inhouding, de terugvordering en de niet-vereffening van subsidies op het vlak van werkgelegenheid en economie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 24 november 2016 betreffende de duurzame wijkcontracten;
Gelet op het besluit van de Regering van het Brussels Hoofdstedelijk Gewest van 1 december 2016 betreffende het beheer van afvalstoffen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot vaststelling van de modaliteiten van het gunstregime toepasselijk op de successierechten bij overdracht van familiale ondernemingen en familiale vennootschappen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot vaststelling van de modaliteiten van het gunstregime toepasselijk op de schenkingsrechten bij overdracht van familiale ondernemingen en familiale vennootschappen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot aanwijzing van de ambtenaren bedoeld in de ordonnantie van 23 december 2016 betreffende de gewestbelasting op de inrichtingen van toeristisch logies;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 betreffende het Stadsbeleid;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot aanwijzing van de ambtenaren bedoeld in de ordonnantie van 23 december 2016 betreffende de gewestbelasting op de inrichtingen van toeristisch logies;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 23 maart 2017 betreffende de Stadsvernieuwingscontracten;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 30 november 2017 inzake de aanstelling van ambtenaren in het kader van de overname van de dienst onroerende voorheffing op 1 januari 2018;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 20 september 2018 tot aanwijzing van de instanties bedoeld in artikel 28 derde lid van de ordonnantie van 9 juli 2015 houdende geharmoniseerde regels betreffende de administratieve geldboeten bepaald bij de wetgeving op het vlak van werkgelegenheid en economie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 3 mei 2019 tot aanwijzing van de statutaire of contractuele personeelsleden bevoegd voor de uitoefening van de activiteiten van de Comités tot aankoop van onroerende goederen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 september 2019 houdende de aanstelling van bevoegde ambtenaren in het kader van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 28 november 2019 houdende de aanstelling van de bevoegde dienst en agenten in het kader van de overname van de dienst van de verkeersbelasting op de autovoertuigen en van de belasting op de inverkeerstelling door het Brussels Hoofdstedelijk Gewest;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 433 tot 435 van het Wetboek van de inkomstenbelastingen 1992;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 433 tot 435 van het Wetboek van de inkomstenbelastingen 1992 betreffende de personen als bedoeld in artikel 439 van hetzelfde Wetboek;
```

### brussels-lez-amendment-2026-09-17 p-40345026e13b47144db22bd4 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde; excerpt; retrieve the complete passage with source.passages)

```text
[... 320 characters before]
 maart 2020 tot uitvoering van de artikelen 24 tot en met 26 van de ordonnantie van 21 december 2012 tot vaststelling van de fiscale procedure in het Brussels Hoofdstedelijk Gewest betreffende de personen als bedoeld in artikel 27/1 van dezelfde ordonnantie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 69 tot 71 van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 69 tot 71 van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure betreffende de personen als bedoeld in artikel 75, eerste lid, van dezelfde ordonnantie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 24 juni 2021 tot uitvoering van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen;
Overwegende dat vanaf 1 januari 2027 het besluit van de Brusselse Hoofdstedelijke Regering van 15 december 2016 betreffende de oprichting van de Gewestelijke Overheidsdienst Brussel Fiscaliteit wordt opgeheven door artikel 22, 2°, van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels;
Overwegende dat de opdrachten uitgevoerd door de Gewestelijke Overheidsdienst Brussel Fiscaliteit ten laatste vanaf 1 januari 2027, zullen worden uitgevoerd door het departement Fiscale Diensten binnen Atlas.brussels in uitvoering van de artikelen 8 en 23, §§ 2 en 3, van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels.
Overwegende dat het bijgevolg aangewezen is om in de betrokken regelgevende teksten de bepalingen met de aanduiding van de Gewestelijke Overheidsdienst Brussel Fiscaliteit en van zijn ambtenaren of personeelsleden te vervangen;
Overwegende evenwel dat de aanwijzingen van de bevoegde ambtenaren om de kohieren van de milieubelasting uitvoerbaar te verklaren, de moeilijkheden op te lossen die kunnen rijzen met betrekking tot de inning van de milieubelasting en de ontvangst van de kennisgevingen van overdracht van het voorwerp van de milieubelasting, respectievelijk geregeld door de artikelen 1, 3 en 4 van het besluit van de Brusselse Hoofdstedelijke Regering van 11 juli 2013 tot aanwijzing van ambtenaren in het kader van de inkohiering, de inning en de invordering van de milieubelasting bedoeld in de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, moeten worden opgeheven aangezien de fiscale procedure die van toepassing is op deze milieubelasting sinds 1 januari 2023 wordt geregeld door de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure; dat voor de uitvoering van deze bepalingen, de ambtenaren die bevoegd zijn om de kohieren uitvoerbaar te verklaren, de bezwaren en de kennisgevingen van overdracht van de b
[... 2852 characters after]
```

### brussels-lez-amendment-2026-09-17 p-b23871f36bee008d4aa44184 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2026/09/17/2026007333/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### antwerp-lez-price-regulation-2026-2027 p-8cc0195d918f2709bf13580e (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483, lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-db8e482f-172c-4c85-912d-74f7118d2ea9)

```text
Artikel 5 – Tarief LEZ-dagpas
De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt
voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas.
```

### antwerp-lez-price-regulation-2026-2027 p-08548d3c7884c36666f3d063 (cited by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 6 – Tarief laattijdige registratie
De retributie voor de laattijdige registratie, zoals bedoeld in artikel 3.4, §2 en 6.3, §2 van het LEZ-
reglement, bedraagt voor alle motorvoertuigen 75 euro per registratie.
```

### antwerp-lez-price-regulation-2026-2027 p-d1f313d8137a2155ef34b6eb (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 7 – Terugbetaling LEZ-toelating
```

### antwerp-lez-price-regulation-2026-2027 p-afd5fcfe543068f7a61d82b1 (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483, lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6, lk-db8e482f-172c-4c85-912d-74f7118d2ea9, lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Lage-emissiezone Antwerpen - Retributiereglement 2026-2027
```

### antwerp-lez-price-regulation-2026-2027 p-48b447cdbbf192925474d73d (cited by lk-b43240ac-5d39-4fab-9abe-19606bedc483, lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6, lk-db8e482f-172c-4c85-912d-74f7118d2ea9, lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
Artikel 1 – Geldigheidsduur en toepassingsgebied
Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een
retributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de
Vlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone
Antwerpen, zoals ingevoerd bij gemeenteraadsbesluit van 27 juni 2016 (hierna genoemd ‘LEZ-
reglement’). De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,
inclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en
veilige ontsluiting van de lage-emissiezone waarin milieuhinder wordt beperkt en een verbeterde
luchtkwaliteit wordt beoogd.
De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-
regelgeving.
```

### antwerp-lez-price-regulation-2026-2027 p-c22d4a76358daa1a6d0cbf04 (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483, lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6, lk-db8e482f-172c-4c85-912d-74f7118d2ea9, lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
Artikel 2 – Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens
de definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### antwerp-lez-price-regulation-2026-2027 p-6a022cc548459e00d17749a7 (context by lk-b43240ac-5d39-4fab-9abe-19606bedc483, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
o Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat de aanleiding voor
de aankoop is weggevallen en toegang tot de LEZ dus niet langer nodig is en de
aanvraag tot terugbetaling uiterlijk één week na de startdatum van de
geldigheidsduur van de LEZ-dagpas wordt ingediend.
Het bewijs van dubbele betaling moet steeds worden toegevoegd aan de aanvraag tot
terugbetaling. Het bewijs van dubbele aanvraag of het inschrijvingsbewijs kan facultatief worden
toegevoegd. De laatstbedoelde documenten kunnen steeds opgevraagd worden door de LEZ-
beheerder, waarna ze alsnog door de aanvrager verplicht moeten worden overgemaakt.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het betaalde tarief voor
de LEZ-dagpas terugbetaald op het opgegeven rekeningnummer. In dat geval wordt de
betreffende LEZ-dagpas ingetrokken (en wordt de ingetrokken LEZ-dagpas geacht nooit te zijn
verleend).
```

### antwerp-lez-price-regulation-2026-2027 p-352af652db8dc45425ac221d (cited by lk-b43240ac-5d39-4fab-9abe-19606bedc483, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 9 – Retributieplichtige
De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,
de bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang
tot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### antwerp-lez-price-regulation-2026-2027 p-6154b78493be8af4fc34c5d9 (cited by lk-b43240ac-5d39-4fab-9abe-19606bedc483, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 10 – Betaling en betalingsmodaliteiten
De betaling van de verschuldigde retributie dient te gebeuren binnen de termijnen voorzien in
het LEZ-reglement.
```

### antwerp-lez-regulation-2023-12-18 p-b4f5487d786496df1bbb203f (context by lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§5. Volgende motorvoertuigen met benzinemotor komen vanaf 1 januari 2031 tot en met 31 december 2034 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M of N en waarvan de motor voldoet aan Euronorm 5 of V.
Volgende motorvoertuigen met benzinemotor komen vanaf 1 januari 2035 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M of N en waarvan de motor voldoet aan Euronorm 6 of VI.
```

### antwerp-lez-price-regulation-2026-2027 p-aea498f7f7111420d5ba8503 (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-db8e482f-172c-4c85-912d-74f7118d2ea9)

```text
Voertuigcategorie N2 Voertuig voor het vervoer van goederen
ontworpen en gebouwde voertuigen met
een maximummassa van meer dan 3,5
ton, doch niet meer dan 12 ton.
1
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Voertuigcategorie N3 Voertuig voor het vervoer van goederen
ontworpen en gebouwde voertuigen met
een maximummassa van meer dan 12 ton.
```

### antwerp-lez-price-regulation-2026-2027 p-0cce1677d77bfe637d8cc2b1 (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-db8e482f-172c-4c85-912d-74f7118d2ea9)

```text
Artikel 4 – Tarieven LEZ-toelating
Een LEZ-toelating kan aangevraagd worden voor volgende voertuigen:
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die blijkens bouw, uitrusting of andere permanente kenmerken
speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en
installaties van algemeen belang;
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die, door of in opdracht van het leger, de politiediensten, de
wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor
noodsituaties of voor reddingsoperaties;
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV, waarvan het verkoop- en motorgedeelte onafscheidbaar zijn en die
gebruikt worden voor activiteiten die vallen onder één van volgende stedelijke
reglementen:
o Het retributiereglement standplaatsen openbare markten en standplaatsen
ambulante handel op het openbaar domein;
o Het retributiereglement op inname van het openbaar en privaat domein van de
stad Antwerpen voor evenementen en manifestaties;
o Het retributiereglement op de standplaatsen op de bovenlokale en lokale
kermissen;
```

### antwerp-lez-price-regulation-2026-2027 p-86854c5b78ba029076c088af (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-db8e482f-172c-4c85-912d-74f7118d2ea9)

```text
• De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel
vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die
al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend
vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende
het individueel bezoldigd personenvervoer).
Het tarief bedraagt per periode en per tariefklasse:
Gewoon tarief 1 week 1 maand 4 maanden 1 jaar
(in euro)
Tariefklasse A € 35 € 60 € 170 € 455
(M1)
Tariefklasse B € 50 € 135 € 455 € 1.275
(M2/N1)
Tariefklasse C € 60 € 175 € 630 € 1.815
(M3/N2/N3)
2
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
```

### antwerp-lez-price-regulation-2026-2027 p-822b256fea8db51c10bad058 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 11 – Invordering
Bij betwisting over de invordering van de retributie kunnen partijen zich tot de rechtbank
wenden. De rechtbanken van Antwerpen, afdeling Antwerpen zijn bevoegd.
5
```

### antwerp-lez-regulation-2023-12-18 p-594b2b399f479d615f20a0ab (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
```

### antwerp-lez-regulation-2023-12-18 p-72bb52474262069199763a8c (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. De aanvraag kan gebeuren via het e-loket. Om op geldige wijze een LEZ-toelating aan te vragen, moet:
de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één van de categorieën van artikel 4.1. van dit reglement valt. De aanvrager voegt bij zijn aanvraag alle relevante bewijsstukken toe.
de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen betaald zijn binnen de 3 kalenderdagen vanaf de dag van de aanvraag en uiterlijk op de kalenderdag na het betreden van de lage-emissiezone.
De lijst met relevante bewijsstukken is opgenomen in bijlage 2 (tot en met 26 april 2024) en bijlage 3 (vanaf 27 april 2024) van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen.
```

### antwerp-lez-regulation-2023-12-18 p-ece6d3a7948c3e6bc2ba072c (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§3. De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het moment dat de vergoeding bedoeld in artikel 4.4. van dit reglement ontvangen werd. Na ontvangst van de betaling zal de LEZ-beheerder binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de LEZ-toelating goedgekeurd dan wel afgekeurd werd.
```

### antwerp-lez-regulation-2023-12-18 p-9a0ed24eab28eb131d0e4d5a (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 5.3. Geldigheidsduur van de LEZ-dagpas
```

### antwerp-lez-regulation-2023-12-18 p-ac3123306a4e33e25b073f9e (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen en geeft het motorvoertuig waarvoor de LEZ-dagpas aangeschaft werd toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
```

### antwerp-lez-regulation-2023-12-18 p-e0182cda47a80d26e0be7e77 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. De verleende LEZ-dagpas is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen.
```

### antwerp-lez-regulation-2023-12-18 p-31884373f85a421b191677e4 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 5.2. Procedure en voorwaarden
```

### antwerp-lez-regulation-2023-12-18 p-0fa8b0a513bf78ba52e6b3cf (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De LEZ-dagpas kan maximum 12 keer per kalenderjaar aangekocht worden voor de betrokken nummerplaat.
De LEZ-dagpas kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangekocht worden.
```

### antwerp-lez-regulation-2023-12-18 p-66c04797018020469c1cdc2e (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. Bij het aankopen van een LEZ-dagpas worden de nummerplaat en het land van inschrijving aan de LEZ-beheerder bezorgd.
```

### antwerp-lez-regulation-2023-12-18 p-e4b31eb2d1e5d0fe6ea85523 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De registratie bedoeld in artikel 2.2, 1° van dit reglement moet ten laatste binnen de termijn voorgeschreven in het LEZ-besluit uitgevoerd zijn. De registratieprocedure kan ten vroegste 4 maanden voor het betreden van de lage-emissiezone opgestart worden. De registratie kan gebeuren via een e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-b582b21e4753162338ff70e6 (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. De registratie bedoeld in artikel 2.2, 4° van dit reglement moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn. De aanvrager dient het bewijs van de goedgekeurde registratie en het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar bedoeld in artikel 7.2. van dit reglement. Wanneer aan deze voorwaarden cumulatief is voldaan, wordt het voertuig alsnog als een toegelaten voertuig beschouwd en vervalt de administratieve geldboete, wat zal worden vastgesteld door de beboetingsambtenaar. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-7ae85ce09688ab66be4e744f (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§3. Om een motorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante (bewijs)stukken over.
De lijst met relevante bewijsstukken voor de periode tot en met 26 april 2024 is opgenomen in bijlage 2 van dit reglement. De lijst met relevante bewijsstukken voor registraties die geldig zijn vanaf 27 april 2024 is opgenomen in bijlage 3 van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen.
```

### antwerp-lez-price-regulation-2026-2027 p-368b586e36a1599b62874a00 (cited by lk-db8e482f-172c-4c85-912d-74f7118d2ea9)

```text
Artikel 3 – Tariefklassen
Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:
Tariefklasse Geldt voor Omschrijving
Tariefklasse A Voertuigcategorie M1 Voertuig voor het vervoer van passagiers
ontworpen en gebouwde voertuigen met
ten hoogste acht zitplaatsen, die van de
bestuurder niet meegerekend.
Tariefklasse B Voertuigcategorie M2 Voertuig voor het vervoer van passagiers
ontworpen en gebouwde voertuigen met
meer dan acht zitplaatsen, die van de
bestuurder niet meegerekend, en met een
maximale massa van ten hoogste 5 ton.
Voertuigcategorie N1 Voor het vervoer van goederen ontworpen
en gebouwde voertuigen met een
maximummassa van ten hoogste 3,5 ton.
Tariefklasse C Voertuigcategorie M3 Voertuig voor het vervoer van passagiers
ontworpen en gebouwde voertuigen met
meer dan acht zitplaatsen, die van de
bestuurder niet meegerekend, en met een
maximale massa van meer dan 5 ton.
```

### antwerp-lez-price-regulation-2026-2027 p-9c7b7e0d84b6e567eb498bd1 (context by lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
geval bij de aanvraag tot terugbetaling toegevoegd.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het betaalde tarief voor
de LEZ-toelating terugbetaald op het bij de aanvraag opgegeven rekeningnummer. In dat geval
wordt de betreffende LEZ-toelating ingetrokken (en wordt de ingetrokken LEZ-toelating geacht
nooit te zijn verleend).
```

### antwerp-lez-price-regulation-2026-2027 p-67c12f165b9ca6bba5b3f8d4 (cited by lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
§2. De LEZ-toelatingen met een geldigheidsduur van vier maanden of een jaar komen in
aanmerking voor een gedeeltelijke terugbetaling wanneer cumulatief aan de volgende
voorwaarden is voldaan:
o De terugbetaling wordt schriftelijk gevraagd door de initiële aanvrager van de LEZ-
toelating of door de titularis van de nummerplaat, of door hun rechtsopvolger(s). De
persoon die de terugbetaling aanvraagt, wordt geacht hiervoor de toestemming te
hebben bekomen van de titularis van de nummerplaat dan wel de initiële aanvrager;
3
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
o De LEZ-toelating is nog minstens 1 maand geldig:
o Ofwel op het moment van de aanvraag tot terugbetaling, te rekenen vanaf de dag
na de aanvraag;
o Ofwel op de datum dat de nummerplaat verbonden aan het motorvoertuig
waarvoor de LEZ-toelating werd aangevraagd, geschrapt is, op voorwaarde dat de
aanvraag tot terugbetaling uiterlijk drie maanden na deze gebeurtenis wordt
ingediend;
o Ofwel op de datum dat het motorvoertuig door de verzekering totaal verlies
verklaard is, op voorwaarde dat de aanvraag tot terugbetaling uiterlijk drie
maanden na deze gebeurtenis wordt ingediend;
```

### antwerp-lez-price-regulation-2026-2027 p-fe9d8f384b4f4ee8a5a9dcf1 (cited by lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
o Ofwel op de datum dat de nummerplaat verbonden is aan een motorvoertuig dat
voldoet aan de gewestelijke toegangsvoorwaarden zoals bepaald in artikel 2 van
het LEZ-besluit, op voorwaarde dat de aanvraag tot terugbetaling uiterlijk drie
maanden na deze gebeurtenis wordt ingediend.
Het bewijs van schrapping of het bewijs van totaal verlies of een kopie van het
inschrijvingsbewijs van het motorvoertuig waaraan de nummerplaat verbonden is, wordt in dat
geval bij de aanvraag tot terugbetaling toegevoegd.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het resterende aantal
volledige maanden van de LEZ-toelating terugbetaald op het bij de aanvraag opgegeven
rekeningnummer. De terug te betalen som wordt berekend door het totaal betaalde tarief voor
de LEZ-toelating te delen door het totaal aantal maanden van de LEZ-toelating en dit vervolgens
te vermenigvuldigen met het resterende aantal volledige maanden van de LEZ-toelating. In dat
geval wordt de LEZ-toelating opgeheven (voor de periode waarop de terugbetaling betrekking
heeft).
```

### antwerp-lez-price-regulation-2026-2027 p-b5f702dbe38a0f589df5ad3c (context by lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f)

```text
Artikel 8 – Terugbetaling LEZ-dagpas
```


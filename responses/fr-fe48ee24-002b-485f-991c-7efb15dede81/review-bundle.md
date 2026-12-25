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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.6,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-2ad6b17c-5804-448a-9e69-3363f7b84e33

- inputSha256: `fd56623465f3021ebbf6c479c6d24d89d098956677214536d2436a838a81ef9f`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-af3af8cefeba3c8616d7a09f (context), flemish-enforcement-framework-decree-2023/p-48c37b7c8906787ad52ca9e9 (cited), flemish-enforcement-framework-decree-2023/p-125774abeb7cfdeca1bb28ee (context), flemish-enforcement-framework-decree-2023-codex/p-585e991e39697220a145d5a1 (context), flemish-enforcement-framework-decree-2023-codex/p-53e45cb423305cf1d3df3359 (cited), flemish-enforcement-framework-decree-2023-codex/p-2d27a25587bbb863199c3194 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ad6b17c-5804-448a-9e69-3363f7b84e33","kind":"deadline","title":"Retention periods for personal data processed under the enforcement decree set in management rules; indefinite for the judgments database","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-48c37b7c8906787ad52ca9e9","quote":"worden de maximale bewaringstermijnen voor persoonsgegevens die op basis van dit decreet worden verwerkt, vastgelegd in beheersregels"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-48c37b7c8906787ad52ca9e9","quote":"worden vervolgens door de Vlaamse Regering vastgesteld."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-48c37b7c8906787ad52ca9e9","quote":"In afwijking van paragraaf 1 geldt voor persoonsgegevens, opgenomen in de arrestendatabank, vermeld in artikel 84, een bewaartermijn van onbepaalde duur."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-53e45cb423305cf1d3df3359","versionId":"1507239","versionStart":"2024-06-27","quote":"In afwijking van paragraaf 1 geldt voor persoonsgegevens, opgenomen in de arrestendatabank, vermeld in artikel 84, een bewaartermijn van onbepaalde duur."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-48c37b7c8906787ad52ca9e9","quote":"3° de relevantie van de persoonsgegevens voor toekomstige handelingen in het kader van toezicht, opsporing, vervolging, sanctionering, beveiliging of herstel;"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-48c37b7c8906787ad52ca9e9","quote":"(2)<DVR 2024-04-26/52, art. 134, 003; Inwerkingtreding : 27-06-2024>"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Flemish authorities processing personal data under the decree; Flemish Government.","evidenceIds":["e1","e2"]},"action":{"text":"Maximum retention periods are fixed in management rules under the Bestuursdecreet and then set by the Flemish Government, taking into account whether facts can still ground sanctions or appeals and future relevance.","evidenceIds":["e1","e2","e5"]},"exceptions":[{"text":"Personal data in the judgments database (art. 84) are kept indefinitely.","evidenceIds":["e3","e4"]}],"limitations":["Research package(s) rq-c46ab11bdf880ca1659216c9c4b75a47, rq-58bd8f6fb4582a80ba4490a0b73a7a02. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 6 (§ 1 last paragraph inserted 2024, in force 21 June 2024; Codex § 2 version 1507239 from 27 June 2024). The actual periods were not read.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-27","evidenceIds":["e4","e6","e7"],"note":"Latest start of the parts stated: art. 6 § 2 (case-law database) of the Flemish framework decree on enforcement in its wording of 27 June 2024 (Codex version and Justel note 2). § 1 was last changed on 21 June 2024. The amending decrees were not read. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2b8c7c4c-8983-426f-b094-423c93dd9a61

- inputSha256: `2646329cdd30fed607cea9c6a1a1dd634b1b1d5b17f95c9563d092b7d67e9028`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-a836f2c096ebf9638cc463da (context), flemish-enforcement-framework-decree-2023/p-bca34df6a96a785e34e38c10 (cited), flemish-enforcement-framework-decree-2023/p-a1d1d4f14b00235bdabca020 (context), flemish-enforcement-framework-decree-2023/p-d625ce3f9b0ea9628688c485 (context), flemish-enforcement-framework-decree-2023/p-85fe6779ec4eab71a7ce8efb (cited), flemish-enforcement-framework-decree-2023-codex/p-297fe2d7dfc1f90862758571 (context), flemish-enforcement-framework-decree-2023-codex/p-72e2441a98688c01e8876e34 (cited), flemish-enforcement-framework-decree-2023-codex/p-bb1acf103baa3cf87667c9b2 (context), flemish-enforcement-framework-decree-2023-codex/p-cdef2a04ab2743a284ee9f14 (context), flemish-enforcement-framework-decree-2023-codex/p-da1192dab0d81ad56152db10 (cited), flemish-enforcement-framework-decree-2023-codex/p-ec75f05636b43eee48a97838 (cited), flemish-enforcement-framework-decree-2023-codex/p-4d7b4e61063f752f86e214b5 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b8c7c4c-8983-426f-b094-423c93dd9a61","kind":"deadline","title":"Security decisions: written (oral only in urgency, confirmed within five working days), prior hearing, and lapse unless ratified within fourteen days","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bca34df6a96a785e34e38c10","quote":"Een mondelinge beveiligingsbeslissing wordt binnen vijf werkdagen schriftelijk bevestigd."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bca34df6a96a785e34e38c10","quote":"worden voorafgaandelijk aan het opleggen van het bevel gehoord door verschijning in persoon of door middel van videoconferentie, tenzij de vereiste spoed zich daartegen verzet."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bca34df6a96a785e34e38c10","quote":"Een beveiligingsbeslissing die door een toezichthouder is opgelegd, vervalt als ze niet binnen veertien dagen na de datum waarop ze is genomen, wordt bekrachtigd door een bevoegde herstelinstantie."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-85fe6779ec4eab71a7ce8efb","quote":"Bestuursdwang laat de toezichthouder of de herstelinstantie toe om onmiddellijk tot de uitvoering van de beveiligingsmaatregel over te gaan."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-85fe6779ec4eab71a7ce8efb","quote":"De overschrijding van die termijn geeft in hoofde van de adressant aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-72e2441a98688c01e8876e34","versionId":"1483354","versionStart":"2023-09-08","quote":"moeten bestuurlijke beveiligingsbevelen die een verbod inhouden tot handelen, niet voorzien in een termijn wanneer de spoedeisendheid van de situatie dat vereist."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-da1192dab0d81ad56152db10","versionId":"1483356","versionStart":"2023-09-08","quote":"Een afschrift van de beveiligingsbeslissing, de schriftelijke neerslag daarvan of een samenvatting kan ter plaatse worden geafficheerd."},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-ec75f05636b43eee48a97838","versionId":"1483356","versionStart":"2023-09-08","quote":"Een afschrift van de bekrachtigingsbeslissing wordt binnen twee werkdagen met een beveiligde zending gestuurd"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-85fe6779ec4eab71a7ce8efb","quote":"Kosten van bestuursdwang worden hoofdelijk verhaald op de in de beveiligingsbeslissing individueel geïdentificeerde adressanten"},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Supervisor or restoration authority imposing a security measure; identified addressees.","evidenceIds":["e4"]},"action":{"text":"Imposes the measure by administrative coercion (immediate execution) or a security order with a term, breach of which forfeits a penalty payment or triggers coercion; decisions are written, may be posted on site and are sent by secured dispatch.","evidenceIds":["e4","e5","e7"]},"conditions":[{"text":"Identified addressees are heard first unless urgency prevents it.","evidenceIds":["e2"]}],"exceptions":[{"text":"A prohibition order need not give a term in urgency.","evidenceIds":["e6"]}],"timing":[{"text":"Oral decision confirmed in writing within five working days; a supervisor's decision lapses unless ratified by a restoration authority within fourteen days; copy of ratification within two working days.","evidenceIds":["e1","e3","e8"]}],"quantities":[{"text":"Coercion costs recovered jointly from identified addressees.","evidenceIds":["e9"]}],"limitations":["Research package(s) rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 65 and 67. Exceptions for categories of supervisors designated by the Government (art. 67 § 2 last paragraph) not detailed.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e6","e7","e8","e10","e11"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of arts. 65 and 67 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4715eb9e-85de-4b88-b8b4-b65a408a056c

- inputSha256: `b3334cb0c7f229a37857b214a4e18ab1911e4b52b51545ac5cd25d852179a417`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-125774abeb7cfdeca1bb28ee (context), flemish-enforcement-framework-decree-2023/p-32192f1329247c675410b099 (cited), flemish-enforcement-framework-decree-2023/p-b0e7f24eaade442c69c988b0 (context), flemish-enforcement-framework-decree-2023/p-bc6d2cac015e49d8c66f8916 (cited), flemish-enforcement-framework-decree-2023/p-72d1eeb8271abf9d816fd414 (context), flemish-enforcement-framework-decree-2023-codex/p-029c56e8731586f500746db5 (context), flemish-enforcement-framework-decree-2023-codex/p-4aa3e015af35e1dcbe51ce26 (cited), flemish-enforcement-framework-decree-2023-codex/p-29a0dd9b9116508caa961527 (context), flemish-enforcement-second-implementation-decree-2026/p-bb2b191c47812d7059e5047f (context), flemish-enforcement-second-implementation-decree-2026/p-75636d087e62fe55d9bdc559 (cited), flemish-enforcement-second-implementation-decree-2026/p-df4e6a0d241bf603e0a566a2 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4715eb9e-85de-4b88-b8b4-b65a408a056c","kind":"definition","title":"Supervisors (toezichthouders): who may be appointed, judicial police status, training conditions, oath and proportional use of powers","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-32192f1329247c675410b099","quote":"De toezichthouder is bevoegd voor het toezicht op Vlaamse regelgeving en voor de opsporing van misdrijven en inbreuken."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-32192f1329247c675410b099","quote":"3° de gemeentelijke personeelsleden die het college van burgemeester en schepenen daarvoor aanwijst, zelfs al zijn ze personeelslid van een andere gemeente;"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-32192f1329247c675410b099","quote":"Een toezichthouder gebruikt zijn bevoegdheden alleen als dat redelijkerwijs nodig is voor de vervulling van zijn taak."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-32192f1329247c675410b099","quote":"Toezichthouders kunnen de bevoegdheden, vermeld in het eerste lid, alleen gebruiken als ze beëdigd zijn."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bc6d2cac015e49d8c66f8916","quote":"[3 9° de personeelsleden van de instellingen met een publieke taak, vermeld in artikel I.3, 6°, van het Bestuursdecreet van 7 december 2018, die die instellingen daarvoor aanwijzen]3."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-4aa3e015af35e1dcbe51ce26","versionId":"1544788","versionStart":"2026-09-08","quote":"De Vlaamse Regering kan opleidings- en ervaringsvereisten en andere voorwaarden bepalen waaraan categorieën van toezichthouders moeten voldoen."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-32192f1329247c675410b099","quote":"Bij de opsporing van misdrijven handelt de toezichthouder in de hoedanigheid van agent van gerechtelijke politie"},{"id":"e8","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-75636d087e62fe55d9bdc559","versionId":"1544548","versionStart":"2026-09-08","quote":"Dit decreet treedt in werking op 8 september 2026, met uitzondering van:"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Supervisor (toezichthouder) appointed under the decree.","evidenceIds":["e1"]},"action":{"text":"Supervises compliance with Flemish regulation and investigates offences and infringements, acting as judicial police agent for offences, within the mission in the appointment decision.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Appointable: designated staff of Flemish administrations and agencies, municipalities, intercommunal bodies, police, port companies, provinces, special field wardens, and (future version) institutions with a public task.","evidenceIds":["e2","e5"]},{"text":"The Government may set training and experience requirements; powers may be used only after taking the oath and only when reasonably necessary, independently and without disproportionate harm.","evidenceIds":["e6","e4","e3"]}],"limitations":["Research package(s) rq-c46ab11bdf880ca1659216c9c4b75a47, rq-58bd8f6fb4582a80ba4490a0b73a7a02. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 8, current and future versions (future adds 9°, Codex version 1544788 from 8 September 2026). For a construction company this identifies who may inspect its sites under Flemish regulation brought under the decree.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Refined by the Omgevingshandhavingsbesluit of 23 May 2025 (art. 6, from 1 April 2026; proposition lk-1f5ade70): for environmental and spatial-planning enforcement, supervisors appointed under art. 8, § 2, first paragraph, 3°, 4°, 5°, 7° and 8° (municipal, intermunicipal, police, special field warden and provincial staff) are not competent for environmental rules on class 1 installations, except for findings by sensory observation and the related inspection and entry.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e6","e8","e9"],"note":"Latest start of the parts stated: item 9° on staff of institutions with a public task in art. 8 of the Flemish framework decree on enforcement. Inserted or amended by art. 70 of the decree of 5 June 2026, which art. 87 of that decree starts on 8 September 2026. The other parts may have applied in earlier wording since 8 September 2023. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4

- inputSha256: `0e5d1ede8302da9a678256915b83d991a39eb5649581bd263ef050f010e416d6`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-4f79939bab7d166ff71186b2 (cited), flemish-enforcement-framework-decree-2023/p-8ac3cf3c3723131a2eda1e85 (cited), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-c476aae80dcb85c88572f2ab (context), flemish-enforcement-framework-decree-2023/p-829448815102074a98a2a3ab (context), flemish-enforcement-framework-decree-2023/p-61c3090acf82c22be62c1dc7 (cited), flemish-enforcement-framework-decree-2023/p-892428a01b6d0f81f41718f5 (context), flemish-enforcement-framework-decree-2023-codex/p-511e1011c504d3e4dd3375f5 (context), flemish-enforcement-framework-decree-2023-codex/p-67c936193bfd5283d4f28352 (cited), flemish-enforcement-framework-decree-2023-codex/p-ae30707fc1d340844903a841 (context), flemish-enforcement-framework-decree-2023-codex/p-6794a5cadc971e56993b40bc (context), flemish-enforcement-framework-decree-2023-codex/p-32f067781d4f04504195b81b (cited), flemish-enforcement-framework-decree-2023-codex/p-a4dfd1465f519b5e97970351 (context), flemish-enforcement-second-implementation-decree-2026/p-bb2b191c47812d7059e5047f (context), flemish-enforcement-second-implementation-decree-2026/p-75636d087e62fe55d9bdc559 (cited), flemish-enforcement-second-implementation-decree-2026/p-df4e6a0d241bf603e0a566a2 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4","kind":"amendment","title":"Decree of 5 June 2026 extends the framework to 'vervoermiddel' (any driving, sailing or flying craft, including drones) from 8 September 2026","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-8ac3cf3c3723131a2eda1e85","quote":"[1 30° /1 vervoermiddel: een rijdend, varend of vliegend tuig, met inbegrip van drones;]1"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4f79939bab7d166ff71186b2","quote":"Art. 2 TOEKOMSTIG RECHT."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-61c3090acf82c22be62c1dc7","quote":"Toezichthouders kunnen de identificatiegegevens van de kentekenhouder van een voertuig vragen bij de overheid die belast is met de inschrijving van dat [1 vervoermiddel]1."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-61c3090acf82c22be62c1dc7","quote":"(1)<DVR 2026-06-05/07, art. 72, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-67c936193bfd5283d4f28352","versionId":"1544786","versionStart":"2026-09-08","quote":"30°/1 vervoermiddel: een rijdend, varend of vliegend tuig, met inbegrip van drones;"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-32f067781d4f04504195b81b","versionId":"1544790","versionStart":"2026-09-08","quote":"Toezichthouders kunnen de identificatiegegevens van de kentekenhouder van een vervoermiddel vragen bij de overheid die belast is met de inschrijving van dat vervoermiddel."},{"id":"e7","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-75636d087e62fe55d9bdc559","versionId":"1544548","versionStart":"2026-09-08","quote":"Dit decreet treedt in werking op 8 september 2026, met uitzondering van:"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Flemish legislator (decree of 5 June 2026).","evidenceIds":["e4"]},"action":{"text":"Adds a definition of 'vervoermiddel' covering any driving, sailing or flying craft including drones, and uses it in the supervisors' vehicle powers of article 12.","evidenceIds":["e1","e3","e5","e6"]},"timing":[{"text":"Entry into force 8 September 2026 per the Justel footnote; the Codex article versions 1544786 and 1544790 start on that date.","evidenceIds":["e2","e4","e5","e6"]}],"limitations":["Research package(s) rq-c46ab11bdf880ca1659216c9c4b75a47, rq-58bd8f6fb4582a80ba4490a0b73a7a02. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 2 (30°/1) and 12 § 2, future-law versions. The Justel archive labels them 'TOEKOMSTIG RECHT' because its text was updated on 12 June 2026; on today's date (8 December 2026) they would be in force if nothing changed. Compare with the separately archived source flemish-enforcement-second-implementation-decree-2026, not read here.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Latest start of the parts stated: the term 'vervoermiddel' and its definition in arts. 2 and 12 of the Flemish framework decree on enforcement. Inserted or amended by arts. 68 and 72 of the decree of 5 June 2026, which art. 87 of that decree starts on 8 September 2026. The other parts may have applied in earlier wording since 8 September 2023. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f

- inputSha256: `5038646d6e65c6e927913e3e4682b470ac54570841ab7a5dd3973ce5631c2763`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-f4d9457d81f9371dd9f591a0 (context), flemish-enforcement-framework-decree-2023/p-26598eca525caf61f413d5d7 (cited), flemish-enforcement-framework-decree-2023/p-7432cb134f24354c686c4277 (cited), flemish-enforcement-framework-decree-2023/p-c8035c7a0c613d43de474c11 (context), flemish-enforcement-framework-decree-2023-codex/p-3b5f1c28ee6c54ada61db43e (context), flemish-enforcement-framework-decree-2023-codex/p-7476566b494b75eea4d0a9f3 (cited), flemish-enforcement-framework-decree-2023-codex/p-0974e224fec88c0b4852769d (context), flemish-enforcement-framework-decree-2023-codex/p-dc8b8d496ea158e47c1ab033 (context), flemish-enforcement-framework-decree-2023-codex/p-cf6e9af1e8ed514dacfd30c8 (cited), flemish-enforcement-framework-decree-2023-codex/p-1de62c97b0c9aced89b8ee8f (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f","kind":"obligation","title":"Offenders jointly and severally liable to restore public damage in full, in kind or by financial equivalent, and to bear the costs","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-26598eca525caf61f413d5d7","quote":"zijn hoofdelijk tot het herstel verplicht van deze publieke schade. Ze zijn verplicht inperkende maatregelen te nemen zodra het optreden van publieke verliezen of de toename daarvan waarschijnlijk is."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-26598eca525caf61f413d5d7","quote":"Overtreders dragen alle kosten die verbonden zijn aan het herstel of het vermijden van de publieke schade"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-7432cb134f24354c686c4277","quote":"De publieke schade wordt integraal hersteld. Het herstel van publieke schade gebeurt feitelijk, of, in zoverre dit niet mogelijk is, bij financieel equivalent."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-7432cb134f24354c686c4277","quote":"2° het kennelijk onevenredig is met de in concreto vastgestelde publieke verliezen;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-7476566b494b75eea4d0a9f3","versionId":"1483337","versionStart":"2023-09-08","quote":"gebeurt door een bedrag te betalen dat gelijk is aan de monetaire waardering van de publieke schade die feitelijk onhersteld zal blijven."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-cf6e9af1e8ed514dacfd30c8","versionId":"1483336","versionStart":"2023-09-08","quote":"Overtreders die hebben bijgedragen tot publieke schade door hun betrokkenheid bij het misdrijf, de inbreuk of de normschending"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-7432cb134f24354c686c4277","quote":"1° het niet realiseerbaar is;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Offenders who contributed to public damage through involvement in the offence, infringement or norm violation.","evidenceIds":["e6"]},"action":{"text":"Are jointly and severally obliged to restore the public damage in full and to take limiting measures as soon as public losses are likely, and bear all related costs including the authority's costs of determining the measures.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"No obligation to restore in kind where not feasible, manifestly disproportionate to the losses, or causing manifestly disproportionate harm; then a payment equal to the monetary value of the unrestored damage.","evidenceIds":["e7","e4","e5"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-80340dbdbdf3f6437f19e1dce05c8d66. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 47 and 48. Relevant to contractors as possible co-offenders (e.g. unpermitted works); who counts as 'involved' is not defined in these passages.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e5","e6","e8","e9"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of arts. 47 and 48 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5faa884e-44fa-46be-b28c-98c3108fdf51

- inputSha256: `b5cc40034674ba8ceb7e219f4f6591406af99cfdd4dc101a2ebe6bec521ea63e`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-a3fa625b5adaa7e367f7bc7c (cited), flemish-enforcement-framework-decree-2023/p-c476aae80dcb85c88572f2ab (cited), flemish-enforcement-framework-decree-2023/p-4f79939bab7d166ff71186b2 (context), flemish-enforcement-framework-decree-2023/p-dfc0b2670b5c819439c0e348 (context), flemish-enforcement-framework-decree-2023-codex/p-41cdbbf4542114e70cf6eb23 (context), flemish-enforcement-framework-decree-2023-codex/p-511e1011c504d3e4dd3375f5 (cited), flemish-enforcement-framework-decree-2023-codex/p-67c936193bfd5283d4f28352 (cited), flemish-enforcement-framework-decree-2023-codex/p-ae30707fc1d340844903a841 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5faa884e-44fa-46be-b28c-98c3108fdf51","kind":"definition","title":"Core enforcement definitions: offence, infringement, norm violation, administrative sanction, penalty, supervisor and secured dispatch","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c476aae80dcb85c88572f2ab","quote":"17° inbreuk: de gedragingen die op grond van de geschonden Vlaamse regelgeving uitsluitend met bestuurlijke sancties gesanctioneerd kunnen worden;"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c476aae80dcb85c88572f2ab","quote":"19° misdrijf: de gedragingen die op grond van Vlaamse regelgeving met straffen kunnen worden gesanctioneerd;"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c476aae80dcb85c88572f2ab","quote":"20° normschending: de gedragingen die uitdrukkelijk door Vlaamse regelgeving als normschending zijn aangewezen. Die gedragingen zijn verboden, zonder dat ze een misdrijf of een inbreuk uitmaken;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a3fa625b5adaa7e367f7bc7c","quote":"6° bestuurlijke sanctie: een sanctie, andere dan een tuchtsanctie, die gericht is op leedtoevoeging en die in eerste instantie opgelegd wordt door een bestuur;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c476aae80dcb85c88572f2ab","quote":"28° straf: een sanctie die gericht is op leedtoevoeging en die alleen door een rechtbank kan worden opgelegd;"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c476aae80dcb85c88572f2ab","quote":"30° toezichthouder: een persoon die bevoegd is om toezicht en opsporing uit te oefenen;"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a3fa625b5adaa7e367f7bc7c","quote":"9° beveiligde zending: een van de volgende betekeningswijzen:"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a3fa625b5adaa7e367f7bc7c","quote":"e) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-c476aae80dcb85c88572f2ab","quote":"24° publieke schade: de onregelmatigheden die het misdrijf, de inbreuk of de normschending vormen of er het gevolg van zijn, en de publieke verliezen die met die onregelmatigheden gepaard gaan;"},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a3fa625b5adaa7e367f7bc7c","quote":"3° beboetingsinstantie: de personeelsleden of de entiteiten van de Vlaamse overheid"},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-511e1011c504d3e4dd3375f5","versionId":"1544786","versionStart":"2026-09-08","quote":"6° bestuurlijke sanctie: een sanctie, andere dan een tuchtsanctie, die gericht is op leedtoevoeging en die in eerste instantie opgelegd wordt door een bestuur;"},{"id":"e12","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-67c936193bfd5283d4f28352","versionId":"1544786","versionStart":"2026-09-08","quote":"17° inbreuk: de gedragingen die op grond van de geschonden Vlaamse regelgeving uitsluitend met bestuurlijke sancties gesanctioneerd kunnen worden;"},{"id":"e13","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a3fa625b5adaa7e367f7bc7c","quote":"a) een elektronisch aangetekende zending;"},{"id":"e14","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a3fa625b5adaa7e367f7bc7c","quote":"b) een aangetekende brief;"},{"id":"e15","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e16","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Flemish enforcement authorities and persons subject to Flemish regulation.","evidenceIds":["e6","e10"]},"action":{"text":"The decree distinguishes offences (misdrijven, punishable by courts), infringements (inbreuken, only administrative sanctions) and norm violations (normschendingen, prohibited without being either), and defines administrative sanction, penalty, supervisor, public damage and secured dispatch.","evidenceIds":["e1","e2","e3","e4","e5","e6","e9","e11","e12"]},"conditions":[{"text":"A secured dispatch (beveiligde zending) is an electronic registered delivery, a registered letter, delivery against receipt, a bailiff's service, or another government-approved method fixing the notification date with certainty.","evidenceIds":["e7","e13","e14","e8"]}],"limitations":["Research package(s) rq-c46ab11bdf880ca1659216c9c4b75a47, rq-58bd8f6fb4582a80ba4490a0b73a7a02. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 2, current Justel version and Codex version 1544786 (from 8 September 2026). Definitions only; legal effects follow from the operative articles.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e15","e16"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 2 stated here. The definitions stated here carry no amendment note. The Codex version of art. 2 that is cited starts on 8 September 2026 only because item 30°/1 (vervoermiddel), not stated here, was added on that day. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6142f52c-9acf-487e-9a35-3f3a34b086ee

- inputSha256: `46b1a774935e35fda6120cd6e92c1fba723e994dc835d6fa26b0812bf82ef94c`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-dec71f1242d7485d1a35855b (context), flemish-enforcement-framework-decree-2023/p-125400aaff108ac588310d42 (cited), flemish-enforcement-framework-decree-2023/p-bec001bd0351034ff2d3ed40 (cited), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-fa7723ef1ea9db8565432c76 (context), flemish-enforcement-second-implementation-decree-2026/p-bb2b191c47812d7059e5047f (context), flemish-enforcement-second-implementation-decree-2026/p-75636d087e62fe55d9bdc559 (cited), flemish-enforcement-second-implementation-decree-2026/p-df4e6a0d241bf603e0a566a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6142f52c-9acf-487e-9a35-3f3a34b086ee","kind":"prohibition","title":"Flemish enforcement decree art. 103: persons who obtain information through their powers under the decree must keep it strictly confidential; a deliberate breach is punishable (new penalty from 8 September 2026)","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"verplicht tot de strikte geheimhouding ervan"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"Als die geheimhoudingsplicht bewust wordt genegeerd"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bec001bd0351034ff2d3ed40","quote":"(1)<DVR 2026-06-05/07, art. 85, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"gestraft met een gevangenisstraf van een jaar tot drie jaar en een geldboete van 100 euro tot 1000 euro of met een van die straffen alleen."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bec001bd0351034ff2d3ed40","quote":"straf van niveau 2. In afwijking van artikel 52 van het Strafwetboek bedraagt de maximale geldboete 8000 euro]1."},{"id":"e10","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-75636d087e62fe55d9bdc559","versionId":"1544548","versionStart":"2026-09-08","quote":"Dit decreet treedt in werking op 8 september 2026, met uitzondering van:"}],"actor":{"text":"All persons who obtain information by exercising the powers the decree gives them.","evidenceIds":["e1"]},"action":{"text":"Must keep that information strictly confidential; deliberately disregarding this duty is punishable.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e4"]},{"text":"The duty of confidentiality is deliberately disregarded ('bewust wordt genegeerd').","evidenceIds":["e3"]},{"text":"Different provisions of this decree and other Flemish regulation remain applicable.","evidenceIds":["e5"]}],"exceptions":[{"text":"Fining authorities may share the information with the public prosecutor, the minister who is their hierarchical superior or other fining authorities, where that is necessary for exercising the powers of investigation and prosecution of those fining authorities.","evidenceIds":["e6"]}],"timing":[{"text":"The new penalty applies from 8 September 2026 (decree of 5 June 2026, art. 85).","evidenceIds":["e7"]}],"quantities":[{"text":"Before 8 September 2026: imprisonment of one to three years and a fine of EUR 100 to 1,000, or one of these penalties alone.","evidenceIds":["e8"]},{"text":"From 8 September 2026: a level 2 penalty; by way of derogation from art. 52 of the Criminal Code the maximum fine is EUR 8,000.","evidenceIds":["e9"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The new Criminal Code's level 2 penalties and art. 52 were not read; fines may be subject to surcharge decimes.","Split on 23 December 2026 from lk-346b55f3-7e10-4449-9834-6ef55c25bb11; this record states only breach of confidentiality (art. 103).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-346b55f3-7e10-4449-9834-6ef55c25bb11","evidenceIds":["e1"],"note":"Atomic successor: breach of confidentiality (art. 103)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e7","e10","e4"],"note":"Latest start of the parts stated: the level 2 penalty in art. 103 of the Flemish framework decree on enforcement. Inserted or amended by art. 85 of the decree of 5 June 2026, which art. 87 of that decree starts on 8 September 2026. The other parts may have applied in earlier wording since 8 September 2023. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41

- inputSha256: `a67cf7a88e284c7f4772599234b80fe81806ce5d41d9b0d3476733fa2276a984`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-a16c32852eed0d0c7bb4d2af (context), flemish-enforcement-framework-decree-2023/p-fa2b8a9d6214ac207c3e5925 (cited), flemish-enforcement-framework-decree-2023/p-cf61e08737ea5f6689dd2cbe (cited), flemish-enforcement-framework-decree-2023/p-02aec9e7e2ea257c2fdd7422 (cited), flemish-enforcement-framework-decree-2023/p-ac48b72c1e4f465ab5f1dd4d (context), flemish-enforcement-framework-decree-2023-codex/p-a408ffa0ab2c7b1f8309b3e0 (cited), flemish-enforcement-framework-decree-2023-codex/p-ebb9373f791752ee191b1ecd (cited), flemish-enforcement-framework-decree-2023-codex/p-9ce741cc68e0330fbc0e610b (context), flemish-enforcement-framework-decree-2023-codex/p-19273ba75e908ab8f13d4061 (cited), flemish-enforcement-framework-decree-2023-codex/p-bfa4e1cfa8bb4ea0dd321576 (context), flemish-enforcement-framework-decree-2023-codex/p-bf4f62768b9fd35662cb40c0 (context), flemish-enforcement-framework-decree-2023-codex/p-2becedc61ed08890bfcf6186 (cited), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41","kind":"financial","title":"Restoration settlement (herstelschikking): conditions, up to 50% discount on financial-equivalent restoration, ratification and notarial deed","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-fa2b8a9d6214ac207c3e5925","quote":"De herstelinstantie kan onder de volgende voorwaarden met overtreders of andere belanghebbenden een herstelschikking aangaan"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-fa2b8a9d6214ac207c3e5925","quote":"5° de herstelschikking stelt een bij miskenning van de gemaakte afspraken te verbeuren dwangsom vast"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cf61e08737ea5f6689dd2cbe","quote":"2° een korting van maximaal 50% toestaan op het herstel bij financieel equivalent dat conform artikel 48 is verschuldigd;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cf61e08737ea5f6689dd2cbe","quote":"De voordelen, vermeld in het eerste lid, 2° tot en met 6°, gelden alleen voor de personen die tot de herstelschikking zijn toegetreden."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-02aec9e7e2ea257c2fdd7422","quote":"1° nadat ze zijn bekrachtigd door het personeelslid of de instantie van de Vlaamse overheid die de Vlaamse Regering aanwijst;"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-ebb9373f791752ee191b1ecd","versionId":"1483351","versionStart":"2023-09-08","quote":"hebben pas rechtsgevolgen:"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-19273ba75e908ab8f13d4061","versionId":"1483351","versionStart":"2023-09-08","quote":"De kosten voor de opmaak, registratie en overschrijving van de authentieke akte of bekrachtigde herstelschikking vallen ten laste van de personen met wie de herstelschikking is aangegaan."},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-2becedc61ed08890bfcf6186","versionId":"1483349","versionStart":"2023-09-08","quote":"4° de herstelschikking voorziet in een herstel- en betalingstermijn die gefaseerd is als dat nodig is;"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-a408ffa0ab2c7b1f8309b3e0","versionId":"1483350","versionStart":"2023-09-08","quote":"6° de herstelplicht verdelen onder de personen met wie de herstelschikking wordt gesloten, of sommige personen daarvan vrijstellen."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Restoration authority and offenders or other interested parties.","evidenceIds":["e1"]},"action":{"text":"May conclude a settlement for voluntary restoration of public damage.","evidenceIds":["e1"]},"conditions":[{"text":"Restoration complies with art. 48 and is jointly owed; parties hold the needed rights; phased restoration and payment term; penalty payment for breach; possibility of administrative coercion.","evidenceIds":["e8","e2"]},{"text":"Settlements with Flemish authorities take effect only after ratification by the designated official and inclusion in a notarial-type enforceable deed; costs borne by the parties.","evidenceIds":["e5","e6","e7"]}],"quantities":[{"text":"Discount of at most 50% on financial-equivalent restoration; premiums may be partly kept or granted up to 50%; the duty may be split among parties; benefits only for those who joined.","evidenceIds":["e3","e9","e4"]}],"limitations":["Research package(s) rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 60, 61 and 62.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Refined by the Omgevingshandhavingsbesluit of 23 May 2025 (art. 12, from 1 April 2026; proposition lk-c38afa0f): for environmental and spatial-planning damage, local restoration authorities may also conclude settlements; ratification is by the Flemish restoration council (spatial planning), the head of the Flemish entity (environment, Flemish authority) or the college of mayor and aldermen (environment, local authority), and by the minister when unrepaired damage exceeds EUR 500,000.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e6","e7","e8","e9","e10","e11"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of arts. 60 to 62 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d

- inputSha256: `98e3df608cc8c5dfa7b5f6b9830ca4c0f7111e12a303f1084968c9239d667f6e`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-b27c16bd5de80890e64b7e0b (context), flemish-enforcement-framework-decree-2023/p-829448815102074a98a2a3ab (cited), flemish-enforcement-framework-decree-2023/p-61c3090acf82c22be62c1dc7 (context), flemish-enforcement-framework-decree-2023-codex/p-6794a5cadc971e56993b40bc (context), flemish-enforcement-framework-decree-2023-codex/p-32f067781d4f04504195b81b (cited), flemish-enforcement-framework-decree-2023-codex/p-a4dfd1465f519b5e97970351 (context), flemish-enforcement-second-implementation-decree-2026/p-bb2b191c47812d7059e5047f (context), flemish-enforcement-second-implementation-decree-2026/p-75636d087e62fe55d9bdc559 (cited), flemish-enforcement-second-implementation-decree-2026/p-df4e6a0d241bf603e0a566a2 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d","kind":"obligation","title":"Supervisors' vehicle powers; a legal-person registration holder must name the usual driver, and the holder rebutting liability must name the actual driver","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-829448815102074a98a2a3ab","quote":"4° de bestuurders en begeleiders bevelen het vervoermiddel tot stilstand te brengen, stil te houden of over te brengen naar een door hem aangewezen plaats."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-829448815102074a98a2a3ab","quote":"3° de wettelijk voorgeschreven vervoersdocumenten laten voorleggen, inzien en kopiëren;"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-829448815102074a98a2a3ab","quote":"Als de kentekenhouder een rechtspersoon is, is hij verplicht de gebruikelijke bestuurder van het voertuig aan te wijzen."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-829448815102074a98a2a3ab","quote":"is verplicht de persoon aan te wijzen die bestuurder was op het ogenblik van de vastgestelde feiten, tenzij de houder van de kentekenplaat of de gebruikelijke bestuurder aannemelijk kan maken dat hij de identiteit van de echte bestuurder niet kent."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-32f067781d4f04504195b81b","versionId":"1544790","versionStart":"2026-09-08","quote":"Als de kentekenhouder een rechtspersoon is, is hij verplicht de gebruikelijke bestuurder van het vervoermiddel aan te wijzen."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-829448815102074a98a2a3ab","quote":"2° de lading onderzoeken, en ze zo nodig doen lossen met het oog op dat onderzoek;"},{"id":"e7","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-75636d087e62fe55d9bdc559","versionId":"1544548","versionStart":"2026-09-08","quote":"Dit decreet treedt in werking op 8 september 2026, met uitzondering van:"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Company that is the registration holder of a vehicle, and its usual driver.","evidenceIds":["e3"]},"action":{"text":"Must designate the usual driver of the vehicle when the registration holder is a legal person.","evidenceIds":["e3","e5"]},"conditions":[{"text":"Supervisors may examine technical characteristics and load (and have it unloaded), require legally required transport documents, and order the vehicle to stop or move to a designated place.","evidenceIds":["e6","e2","e1"]}],"exceptions":[{"text":"A holder or usual driver who rebuts liability under art. 27 § 4 must name the actual driver unless they make plausible they do not know who it was.","evidenceIds":["e4"]}],"limitations":["Research package(s) rq-c46ab11bdf880ca1659216c9c4b75a47, rq-58bd8f6fb4582a80ba4490a0b73a7a02. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 12, current version (p-82944881…) and Codex version 1544790 (vehicle replaced by 'vervoermiddel' from 8 September 2026). Relevant to Flie's vehicle assignment records (E3): who drove a company vehicle on a date may be asked. Article 27 § 4 was not read. Flie must not infer driver identity from location tracking.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e5","e7","e8"],"note":"Latest start of the parts stated: the term 'vervoermiddel' in art. 12 of the Flemish framework decree on enforcement. Inserted or amended by art. 72 of the decree of 5 June 2026, which art. 87 of that decree starts on 8 September 2026. The other parts may have applied in earlier wording since 8 September 2023. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0

- inputSha256: `83940687b9ffaf9209ee9c9482d3e9ff900c06cd18529e14c7f3519be9b73452`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-1d3f4089f3b7895d549a4867 (context), flemish-enforcement-framework-decree-2023/p-a16c32852eed0d0c7bb4d2af (cited), flemish-enforcement-framework-decree-2023/p-fa2b8a9d6214ac207c3e5925 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0","kind":"obligation","title":"Flemish enforcement decree art. 59 § 1: where a claim to restore private damage is incompatible with the required public restoration, the court sets the compatible measures it reasonably finds appropriate","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"}],"actor":{"text":"The court.","evidenceIds":["e1"]},"action":{"text":"Sets the compatible measures it reasonably finds appropriate.","evidenceIds":["e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]},{"text":"A claim for the restoration of damage to private interests caused by an offence, infringement or breach of a standard is not compatible with the restoration of public damage required under art. 48.","evidenceIds":["e1"]}],"exceptions":[{"text":"Restoration by a return to the reference state, adapted to the legal obligations that apply directly to it, is always regarded as compatible with the restoration of public damage required under art. 48.","evidenceIds":["e4"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Split on 23 December 2026 from lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9; this record states only claims for private damage (art. 59 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9","evidenceIds":["e2"],"note":"Atomic successor: claims for private damage (art. 59 § 1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e5","e3"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 59 § 1 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-985eb8df-b990-45f4-bae2-3115fb103f81

- inputSha256: `1c8f89fec7d93b04031ba97c904f177e155c0ea9aa7bb2cbae7e9a1d92e0bdb1`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-8177cbe351a6b0cab8c83731 (context), flemish-enforcement-framework-decree-2023/p-6f5fd08263a1f812d70d86de (cited), flemish-enforcement-framework-decree-2023/p-6400eb41d6cf35c269faad15 (context), flemish-enforcement-framework-decree-2023-codex/p-81342879e078b8137a15584a (context), flemish-enforcement-framework-decree-2023-codex/p-4293a9e3aeb07f72be7cf8c0 (cited), flemish-enforcement-framework-decree-2023-codex/p-2b8cab897f9ec45136294d95 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-985eb8df-b990-45f4-bae2-3115fb103f81","kind":"threshold","title":"Search (visitatie) only with a police judge's warrant, for violations punishable by an administrative fine above EUR 5,000","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-6f5fd08263a1f812d70d86de","quote":"kan de politierechter een visitatie toestaan, die het mogelijk maakt om zich met behulp van de politiediensten en zo nodig met braak toegang te verschaffen"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-6f5fd08263a1f812d70d86de","quote":"4° de maximale bestuurlijke geldboete waarmee de inbreuk of het misdrijf kan worden gesanctioneerd, is hoger dan 5000 euro."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-6f5fd08263a1f812d70d86de","quote":"3° de visitatie is proportioneel in het licht van de ernst van het misdrijf of de inbreuk;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-4293a9e3aeb07f72be7cf8c0","versionId":"1483311","versionStart":"2023-09-08","quote":"De visitatie mag alleen plaatsvinden tussen 5 en 21 uur"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-6f5fd08263a1f812d70d86de","quote":"4° de geldigheidsduur van de machtiging, die niet langer mag zijn dan één maand."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Designated supervisor and police judge.","evidenceIds":["e1"]},"action":{"text":"A search with police assistance and, if needed, forced entry requires a reasoned police judge's warrant.","evidenceIds":["e1"]},"conditions":[{"text":"Sufficient indications of evidence, necessity, proportionality, and a maximum administrative fine above EUR 5,000.","evidenceIds":["e3","e2"]}],"timing":[{"text":"Only between 05:00 and 21:00 unless the judge allows otherwise; warrant valid at most one month.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Fine threshold EUR 5,000.","evidenceIds":["e2"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-80340dbdbdf3f6437f19e1dce05c8d66. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 22 §§ 1-2. Special rules for lawyers' and doctors' premises (§ 3) not turned into a claim.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e4","e6","e7"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 22 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12

- inputSha256: `251973717c53184099cde787dc24e43576069329590b49abba89f8ffff9b782a`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-1d3f4089f3b7895d549a4867 (context), flemish-enforcement-framework-decree-2023/p-a16c32852eed0d0c7bb4d2af (cited), flemish-enforcement-framework-decree-2023/p-fa2b8a9d6214ac207c3e5925 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023-codex/p-01f5ed32816bd788b6dd5a5f (context), flemish-enforcement-framework-decree-2023-codex/p-f4c9967f12bc5cbefc9dedc0 (cited), flemish-enforcement-framework-decree-2023-codex/p-bf4f62768b9fd35662cb40c0 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12","kind":"prohibition","title":"Flemish enforcement decree art. 59 § 2: a public restoration measure in a final decision excludes a new public restoration measure for the same public damage, unless it is no longer current or has been revoked","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-f4c9967f12bc5cbefc9dedc0","versionId":"1483348","versionStart":"2023-09-08","quote":"De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"}],"actor":{"text":"Authorities and courts that impose public restoration measures; the text names no specific actor.","evidenceIds":["e1"]},"action":{"text":"May not impose a new public restoration measure for the same public damage once such a measure has been imposed in a final decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]},{"text":"A final decision is one that is no longer open to an organised administrative appeal or a judicial appeal.","evidenceIds":["e4"]}],"exceptions":[{"text":"The measure is no longer current or has been revoked.","evidenceIds":["e2"]},{"text":"The same measure may still be imposed for the same damage on other offenders who were not prosecuted before.","evidenceIds":["e5"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Split on 23 December 2026 from lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9; this record states only no new measure for the same public damage (art. 59 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9","evidenceIds":["e1"],"note":"Atomic successor: no new measure for the same public damage (art. 59 § 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e5","e6","e3"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 59 § 2 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7

- inputSha256: `92d817b136f40c977f0c479379614bbd3a9d0270748ae7e103da93e852058343`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-0aff648ac2c4bed28fdecf55 (context), flemish-enforcement-framework-decree-2023/p-0402eee0215c1255f73822b1 (cited), flemish-enforcement-framework-decree-2023/p-feaccd121728408e497a0aa1 (context), flemish-enforcement-framework-decree-2023-codex/p-49ff99ce6ff8c0efbebc38a6 (context), flemish-enforcement-framework-decree-2023-codex/p-c160b3715e5b1a2bed8bbfde (cited), flemish-enforcement-framework-decree-2023-codex/p-4baffc1566149deceb798452 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7","kind":"deadline","title":"Notice of administrative prosecution by secured dispatch: thirty days for written defence or to ask for a hearing, file access and counsel","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0402eee0215c1255f73822b1","quote":"De beboetingsinstantie brengt de vervolgde persoon en, in voorkomend geval, de onderneming, vermeld in artikel 27, § 3, met een beveiligde zending op de hoogte van de bestuurlijke vervolging."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0402eee0215c1255f73822b1","quote":"1° de mogelijkheid om binnen een termijn van dertig dagen na de kennisgeving een schriftelijk verweer mee te delen;"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0402eee0215c1255f73822b1","quote":"4° de mogelijkheid om mondeling te worden gehoord, als dat wordt gevraagd binnen een termijn van dertig dagen na de kennisgeving;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0402eee0215c1255f73822b1","quote":"5° de mogelijkheid om zich tijdens de hoorzitting te laten bijstaan door een raadsman naar keuze."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-c160b3715e5b1a2bed8bbfde","versionId":"1483329","versionStart":"2023-09-08","quote":"Het mondeling horen, vermeld in paragraaf 2, eerste lid, 4°, kan plaatsvinden door verschijning in persoon of door middel van een videoconferentie."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0402eee0215c1255f73822b1","quote":"en stelt hen in de gelegenheid een schriftelijk verweer te voeren binnen een vervaltermijn van dertig dagen na die kennisgeving."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0402eee0215c1255f73822b1","quote":"2° de noodzakelijke gegevens voor de digitale toegang tot het bestuurlijk sanctiedossier;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Fining authority; prosecuted person and, where applicable, the undertaking of art. 27 § 3.","evidenceIds":["e1"]},"action":{"text":"The authority notifies prosecution by secured dispatch with a summary of facts, legal basis and procedural rights.","evidenceIds":["e1"]},"conditions":[{"text":"Rights: written defence and request for an oral hearing (in person or by video) within thirty days, digital or on-site access to the sanction file, and counsel of choice.","evidenceIds":["e2","e3","e4","e5","e7"]}],"timing":[{"text":"Thirty days from notification; again a thirty-day time bar when documents are added to the file later.","evidenceIds":["e2","e3","e6"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-80340dbdbdf3f6437f19e1dce05c8d66. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Article 40. Article 27 § 3 (liability of the undertaking) was not read; a company may be notified alongside its staff.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e5","e8","e9"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of art. 40 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d

- inputSha256: `ea92524a1e17ac31e0eac3d9b3ae4f7e8698aeb5a8b877bbb14ccacbb14a0f3a`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-34014c8c6d0b77ce56373867 (context), flemish-enforcement-framework-decree-2023/p-34e9f9ee02e213695d446180 (cited), flemish-enforcement-framework-decree-2023/p-a9b494fad29ea6464730c396 (cited), flemish-enforcement-framework-decree-2023/p-e06bd1ad32cf94f8da1b7434 (context), flemish-enforcement-framework-decree-2023-codex/p-8e0cdaa2bb9a12989b7a963e (context), flemish-enforcement-framework-decree-2023-codex/p-c0374be5bd48a5816c57af81 (cited), flemish-enforcement-framework-decree-2023-codex/p-2cfa7de4e7136903cae61863 (cited), flemish-enforcement-framework-decree-2023-codex/p-f461b40c0505cbabec57fd5a (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d","kind":"deadline","title":"Administrative restoration procedure: notice by secured dispatch, thirty days for defence or hearing, decision within 180 days","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-34e9f9ee02e213695d446180","quote":"brengt ze de betrokkene daarvan met een beveiligde zending op de hoogte."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-34e9f9ee02e213695d446180","quote":"1° de mogelijkheid om binnen een termijn van dertig dagen na de kennisgeving een schriftelijk verweer mee te delen;"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a9b494fad29ea6464730c396","quote":"De herstelinstantie beslist binnen honderdtachtig dagen na de kennisgeving, vermeld in artikel 53, § 1, en brengt de betrokkene op de hoogte van haar beslissing."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a9b494fad29ea6464730c396","quote":"3° de toepasselijke hersteltermijnen, gefaseerd waar nodig;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-c0374be5bd48a5816c57af81","versionId":"1483342","versionStart":"2023-09-08","quote":"Er wordt altijd gehoord door verschijning in persoon als de herstelinstantie dat noodzakelijk acht."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-2cfa7de4e7136903cae61863","versionId":"1483343","versionStart":"2023-09-08","quote":"4° de beroepsmogelijkheden;"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-34e9f9ee02e213695d446180","quote":"4° de mogelijkheid om mondeling te worden gehoord, als dat met een beveiligde zending wordt gevraagd binnen een termijn van dertig dagen na de kennisgeving;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Restoration authority and the presumed offender with a restoration duty.","evidenceIds":["e1"]},"action":{"text":"The authority notifies its intention to impose restoration measures by secured dispatch and decides within 180 days, stating measures, costs, restoration terms, appeal options and payment method.","evidenceIds":["e1","e3","e4","e6"]},"conditions":[{"text":"Written defence within 30 days; oral hearing (in person or by video) if requested by secured dispatch within 30 days.","evidenceIds":["e2","e7","e5"]}],"timing":[{"text":"Defence 30 days; decision 180 days from notification.","evidenceIds":["e2","e3"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 53 and 54.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e5","e6","e8","e9"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of arts. 53 and 54 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b15bcd95-535b-48bd-ac98-e3e40787157f

- inputSha256: `1954389d4ea58b315f9a1426ead88985f27e30afa05b5cdc4e53a4cdb26d67b9`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-071af930883186021b691e8e (context), flemish-enforcement-framework-decree-2023/p-9489bb6cd8d0c765abaf18f9 (cited), flemish-enforcement-framework-decree-2023/p-8ad028c2358a19d2bf23bbd3 (cited), flemish-enforcement-framework-decree-2023-codex/p-d5de12d4d3637dd78f7be3d8 (context), flemish-enforcement-framework-decree-2023-codex/p-312d253755cc6238d8305d57 (cited), flemish-enforcement-framework-decree-2023-codex/p-1460e0416ba8b3f8fc8df6c6 (context), flemish-enforcement-framework-decree-2023-codex/p-3e146d2c0b39da5dd3c4bf19 (context), flemish-enforcement-framework-decree-2023-codex/p-472dcd8922df03d2271ab223 (cited), flemish-enforcement-framework-decree-2023-codex/p-7be479cfd700c6b8340abbb3 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-d4a3d6d6e0f57389e397ebd0 (context), flemish-enforcement-framework-decree-2023/p-9f9fff56f7ca029bfb6bca34 (context), flemish-enforcement-framework-decree-2023/p-88397e6bff2ecebfddbbea12 (cited), flemish-enforcement-framework-decree-2023/p-4c38f424da73938e9e06beb6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b15bcd95-535b-48bd-ac98-e3e40787157f","kind":"prohibition","title":"Flemish enforcement decree arts. 18 and 19: supervisors may enter any place day or night, but need prior written consent or a police judge's warrant for inhabited spaces, and prior consent or such a warrant for an IT system","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"hebben toezichthouders het recht om bij dag en bij nacht, zonder voorafgaande aankondiging, elke plaats, met inbegrip van vervoermiddelen, vrij te betreden. Bij het betreden van bedrijfsruimten nemen de toezichthouders de interne en externe veiligheidsprocedures in acht."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"Betreding is alleen mogelijk tussen 5 uur en 21 uur"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"De bedrijfsruimten worden gelijkgesteld met bewoonde ruimtes als vermeld in het eerste lid, als de daar ontwikkelde activiteiten een privékarakter vertonen."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-312d253755cc6238d8305d57","versionId":"1483307","versionStart":"2023-09-08","quote":"De politierechter bepaalt de geldigheidsduur van de machtiging, vermeld in het eerste lid, 2°, die niet langer mag zijn dan één maand."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-472dcd8922df03d2271ab223","versionId":"1483308","versionStart":"2023-09-08","quote":"Voordat het onderzoek wordt aangevat, wordt elke externe verbinding van dat informaticasysteem verhinderd."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"1° de persoon die het werkelijk genot heeft van de ruimte, heeft er voorafgaandelijk en schriftelijk toestemming voor gegeven;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"§ 3. De toezichthouder heeft altijd toegang tot bewoonde ruimtes als dat noodzakelijk is om dringende redenen bij nakend onheil of bij ramp."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"2° de politierechter heeft daarvoor vooraf een machtiging tot betreding verleend."},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-8ad028c2358a19d2bf23bbd3","quote":"Het nemen van toegang tot een informaticasysteem in het kader van de uitoefening van toezichtrechten is, bij gebreke aan de voorafgaande toestemming van de verantwoordelijke voor het informaticasysteem, onderworpen aan de machtiging van de politierechter, bedoeld in artikel 18, § 2."},{"id":"e12","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-88397e6bff2ecebfddbbea12","quote":"Inwerkingtreding : 8 september 2023"}],"actor":{"text":"Supervisor.","evidenceIds":["e1"]},"action":{"text":"May enter any place, including vehicles, day or night without prior notice, and observes the internal and external safety procedures of business premises. Has access to inhabited spaces only with the prior written consent of the person who actually uses the space, or with a prior warrant of the police judge. Access to an IT system requires the prior consent of the person responsible for it, or the police judge's warrant; art. 19 does not require that consent to be in writing.","evidenceIds":["e1","e7","e10","e11"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e8"]},{"text":"Business premises count as inhabited spaces when the activities there are private in nature.","evidenceIds":["e3"]},{"text":"External connections of an IT system are cut off before examination.","evidenceIds":["e6"]}],"exceptions":[{"text":"A supervisor always has access to inhabited spaces where that is necessary for urgent reasons in case of imminent danger or a disaster (art. 18 § 3).","evidenceIds":["e9"]}],"timing":[{"text":"Warrant entry only between 05:00 and 21:00 unless the judge allows otherwise; warrant valid at most one month.","evidenceIds":["e2","e5"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-80340dbdbdf3f6437f19e1dce05c8d66. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 18 and 19. For Flie: inspectors may arrive unannounced on a site; site safety instructions still apply to them.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the two consent rules are separated, § 3 is quoted and the scope rule of art. 3 is a condition."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-08","evidenceIds":["e5","e6","e12","e8"],"note":"Start of the Flemish framework decree on enforcement of 14 July 2023 (Justel header). The archived text shows no later amendment of the parts of arts. 18 and 19 stated here. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18

- inputSha256: `ab3a0ed979f9d0aef76fbf4ea5ba1dd9bdfb311e943f7de0c28f28a11352d974`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-bec001bd0351034ff2d3ed40 (context), flemish-enforcement-framework-decree-2023/p-fa7723ef1ea9db8565432c76 (cited), flemish-enforcement-framework-decree-2023/p-1417ddfc7bfa27768abb48a8 (cited), flemish-enforcement-framework-decree-2023/p-bf42ff51af49705fb805ac38 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-second-implementation-decree-2026/p-bb2b191c47812d7059e5047f (context), flemish-enforcement-second-implementation-decree-2026/p-75636d087e62fe55d9bdc559 (cited), flemish-enforcement-second-implementation-decree-2026/p-df4e6a0d241bf603e0a566a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18","kind":"prohibition","title":"Flemish enforcement decree art. 104, first paragraph: preventing supervisors from regularly using their supervision powers is punishable (new penalty from 8 September 2026)","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-fa7723ef1ea9db8565432c76","quote":"Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een geldboete van 250 tot 250.000 euro."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een [1 straf van niveau 1."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"(1)<DVR 2026-06-05/07, art. 86, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"bedraagt de maximale geldboete 2.000.000 euro]1."},{"id":"e7","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-75636d087e62fe55d9bdc559","versionId":"1544548","versionStart":"2026-09-08","quote":"Dit decreet treedt in werking op 8 september 2026, met uitzondering van:"}],"actor":{"text":"Anyone who prevents supervisors from using their powers; the text names no specific person.","evidenceIds":["e1"]},"action":{"text":"Preventing the regular use of supervision powers by supervisors is punishable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]}],"timing":[{"text":"The new penalty applies from 8 September 2026 (decree of 5 June 2026, art. 86).","evidenceIds":["e4"]}],"quantities":[{"text":"Before 8 September 2026: a fine of EUR 250 to 250,000.","evidenceIds":["e1"]},{"text":"From 8 September 2026: a level 1 penalty; by way of derogation from arts. 36 and 38, ninth paragraph, of the Criminal Code the maximum fine is EUR 2,000,000.","evidenceIds":["e2","e5","e6"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Art. 104, second paragraph (breaking a seal) is a separate rule and is not stated here. The new Criminal Code's level 1 penalties and arts. 36 and 38 were not read; fines may be subject to surcharge decimes. For Flie: refusing an inspector access to records may fall under this offence.","Split on 23 December 2026 from lk-346b55f3-7e10-4449-9834-6ef55c25bb11; this record states only obstructing supervision (art. 104, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-346b55f3-7e10-4449-9834-6ef55c25bb11","evidenceIds":["e1"],"note":"Atomic successor: obstructing supervision (art. 104, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-08","evidenceIds":["e4","e7","e3"],"note":"Latest start of the parts stated: the level 1 penalty and the EUR 2,000,000 maximum fine in art. 104 of the Flemish framework decree on enforcement. Inserted or amended by art. 86 of the decree of 5 June 2026, which art. 87 of that decree starts on 8 September 2026. The other parts may have applied in earlier wording since 8 September 2023. Art. 3 makes the decree apply to a body of Flemish rules only once another decree says so; this is therefore the start of the provision in the framework decree itself, not the start for each policy field."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-enforcement-framework-decree-2023 p-af3af8cefeba3c8616d7a09f (context by lk-2ad6b17c-5804-448a-9e69-3363f7b84e33; excerpt; retrieve the complete passage with source.passages)

```text
Art. 5. § 1. Het bestuurlijk opsporingsonderzoek is geheim zolang het niet is afgesloten door een beslissing als vermeld in artikel 38, § 2, eerste lid, 2° en 3°, of tot aan het verval van de mogelijkheid tot het opleggen van een bestuurlijke sanctie als de voormelde beslissing niet wordt genomen.
§ 2. In afwijking van paragraaf 1 kan de beboetingsinstantie de personen die er het voorwerp van vormen, op hun met redenen omkleed verzoek inzage verlenen in de stukken van het bestuurlijk opsporingsonderzoek, of een afschrift ervan ter beschikking stellen. Uiterlijk zestig dagen na de dag waarop de beboetingsinstantie het voormelde verzoek heeft ontvangen, bezorgt ze haar beslissing met een beveiligde zending aan de verzoeker.
Als de termijn, vermeld in het eerste lid, is overschreden of de inzage die wordt gevraagd volledig of gedeeltelijk wordt geweigerd, kan de verzoeker binnen vijftien dagen na de dag waarop de termijn, vermeld in het eerste lid, is verstreken of na de dag waarop de verzoeker de weigering van de inzage heeft ontvangen, met een gemotiveerd verzoekschrift beroep instellen bij de politierechter. De griffie stuurt onmiddellijk een kopie van het verzoekschrift naar de beboetingsinstantie.
De beboetingsinstantie kan een rapport richten aan de politierechter binnen dertig dagen na de dag waarop zij het verzoekschrift, vermeld in het tweede lid, heeft ontvangen. De politierechter kan beslissen om de verzoeker, de beboetingsinstantie of hun advocaten afzonderlijk te horen.
De politierechter doet uitspraak zonder debat binnen zestig dagen na de dag waarop het verzoekschrift, vermeld in het tweede lid, is neergelegd. Tegen de beslissing van de politierechter is geen beroep mogelijk.
§ 3. Met toepassing van artikel 23, lid 1, d), e), h) en i), van de algemene verordening gegevensbescherming kan de op grond van dit decreet daartoe bevoegde overheid beslissen om de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het negende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van de daartoe bevoegde overheid, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast. De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening. De Vlaamse Regering kan hiervoor nadere regels bepalen.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van de daartoe bevoegde overheid zou ondermijnen, met behoud van de toepassing van het achtste lid. Als het nodig is, kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het openbaar ministerie of de beboetingsinstantie is gestuurd en kan leiden tot activiteiten onder leiding van het openbaar ministerie, een onderzoeksrechter of een beboetingsinstantie, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het openbaar ministerie, een onderzoeksrechter of een beboetingsinstantie, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene conform artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat respectievelijk het openbaar ministerie, de onderzoeksrechter of de beboetingsinstantie heeft bevestigd dat een antwoord het onderzoek
[... 43 more characters]
```

### flemish-enforcement-framework-decree-2023 p-48c37b7c8906787ad52ca9e9 (cited by lk-2ad6b17c-5804-448a-9e69-3363f7b84e33)

```text
Art. 6.§ 1. Onverminderd artikel [2 78, § 2]2, van dit decreet, worden de maximale bewaringstermijnen voor persoonsgegevens die op basis van dit decreet worden verwerkt, vastgelegd in beheersregels, conform artikel III.81, § 2, van het Bestuursdecreet van 7 december 2018.
Bij het bepalen van deze bewaartermijnen wordt rekening gehouden met:
1° het gegeven dat de feiten naar aanleiding waarvan de persoonsgegevens zijn verwerkt, nog straffen, bestuurlijke sancties, publieke herstelmaatregelen, beveiligingsmaatregelen of beslissingen van burgerlijke of administratieve aard kunnen gronden;
2° het gegeven dat beslissingen, gegrond op de feiten naar aanleiding waarvan de persoonsgegevens zijn verwerkt, nog het voorwerp uitmaken of kunnen uitmaken van een administratief of jurisdictioneel beroep;
3° de relevantie van de persoonsgegevens voor toekomstige handelingen in het kader van toezicht, opsporing, vervolging, sanctionering, beveiliging of herstel;
4° de relevantie van de persoonsgegevens voor het determineren van de legaliteit van de toestand, veroorzaakt door de feiten die aanleiding gaven tot de verwerking van deze persoonsgegevens.
[1 De maximale bewaringstermijnen voor persoonsgegevens, bepaald in de beheersregels, vermeld in het eerste lid, met toepassing van de criteria, vermeld in het tweede lid, worden vervolgens door de Vlaamse Regering vastgesteld.]1
§ 2. In afwijking van paragraaf 1 geldt voor persoonsgegevens, opgenomen in de arrestendatabank, vermeld in artikel 84, een bewaartermijn van onbepaalde duur.
----------
(1)<DVR 2024-05-17/20, art. 14, 002; Inwerkingtreding : 21-06-2024>
(2)<DVR 2024-04-26/52, art. 134, 003; Inwerkingtreding : 27-06-2024>
```

### flemish-enforcement-framework-decree-2023 p-125774abeb7cfdeca1bb28ee (context by lk-2ad6b17c-5804-448a-9e69-3363f7b84e33, lk-4715eb9e-85de-4b88-b8b4-b65a408a056c)

```text
Art. 7. Behoudens afwijkende bepalingen beginnen de door dit decreet bepaalde termijnen te lopen op de dag na de dag waarop het feit dat de aanvang vormt van de termijn is gebeurd. De door dit decreet bepaalde termijnen worden berekend in kalenderdagen.
Behoudens afwijkende bepalingen gebeuren de kennisgevingen die door dit decreet worden opgelegd en het aanvangspunt vormen van een vervaltermijn, altijd met een beveiligde zending. De beveiligde zending met een aangetekende brief wordt geacht te zijn ontvangen op de derde werkdag na de afgifte bij de post, behalve als het tegendeel wordt bewezen.
Als een schriftelijke mededeling moet worden gedaan binnen een bepaalde termijn, moet de verzending of afgifte binnen die termijn gebeuren. Bij verzendingen per brief geldt de datum van de poststempel als datum van de verzending.
HOOFDSTUK 2. - Toezicht en opsporing
Afdeling 1. - De toezichthouder
```

### flemish-enforcement-framework-decree-2023-codex p-585e991e39697220a145d5a1 (context by lk-2ad6b17c-5804-448a-9e69-3363f7b84e33)

```text
§1. Onverminderd artikel 78, §2, van dit decreet, worden de maximale bewaringstermijnen voor persoonsgegevens die op basis van dit decreet worden verwerkt, vastgelegd in beheersregels, conform artikel III.81, §2, van het Bestuursdecreet van 7 december 2018.
Bij het bepalen van deze bewaartermijnen wordt rekening gehouden met:
1° het gegeven dat de feiten naar aanleiding waarvan de persoonsgegevens zijn verwerkt, nog straffen, bestuurlijke sancties, publieke herstelmaatregelen, beveiligingsmaatregelen of beslissingen van burgerlijke of administratieve aard kunnen gronden;
2° het gegeven dat beslissingen, gegrond op de feiten naar aanleiding waarvan de persoonsgegevens zijn verwerkt, nog het voorwerp uitmaken of kunnen uitmaken van een administratief of jurisdictioneel beroep;
3° de relevantie van de persoonsgegevens voor toekomstige handelingen in het kader van toezicht, opsporing, vervolging, sanctionering, beveiliging of herstel;
4° de relevantie van de persoonsgegevens voor het determineren van de legaliteit van de toestand, veroorzaakt door de feiten die aanleiding gaven tot de verwerking van deze persoonsgegevens.
De maximale bewaringstermijnen voor persoonsgegevens, bepaald in de beheersregels, vermeld in het eerste lid, met toepassing van de criteria, vermeld in het tweede lid, worden vervolgens door de Vlaamse Regering vastgesteld.
```

### flemish-enforcement-framework-decree-2023-codex p-53e45cb423305cf1d3df3359 (cited by lk-2ad6b17c-5804-448a-9e69-3363f7b84e33)

```text
§2. In afwijking van paragraaf 1 geldt voor persoonsgegevens, opgenomen in de arrestendatabank, vermeld in artikel 84, een bewaartermijn van onbepaalde duur.
```

### flemish-enforcement-framework-decree-2023-codex p-2d27a25587bbb863199c3194 (context by lk-2ad6b17c-5804-448a-9e69-3363f7b84e33)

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

### flemish-enforcement-framework-decree-2023 p-3ef2416e7e6f31b79f75d3f7 (context by lk-2ad6b17c-5804-448a-9e69-3363f7b84e33, lk-2b8c7c4c-8983-426f-b094-423c93dd9a61, lk-4715eb9e-85de-4b88-b8b4-b65a408a056c, lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f, lk-5faa884e-44fa-46be-b28c-98c3108fdf51, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0, lk-985eb8df-b990-45f4-bae2-3115fb103f81, lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7, lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d, lk-b15bcd95-535b-48bd-ac98-e3e40787157f, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
----------
(1)<DVR 2026-06-05/07, art. 68, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-0684d32fe3afaa69f10edd69 (cited by lk-2ad6b17c-5804-448a-9e69-3363f7b84e33, lk-2b8c7c4c-8983-426f-b094-423c93dd9a61, lk-4715eb9e-85de-4b88-b8b4-b65a408a056c, lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f, lk-5faa884e-44fa-46be-b28c-98c3108fdf51, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0, lk-985eb8df-b990-45f4-bae2-3115fb103f81, lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7, lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d, lk-b15bcd95-535b-48bd-ac98-e3e40787157f, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 3. Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet.
In afwijking van het eerste lid zijn artikel 25, 26 en 84 van toepassing op alle Vlaamse regelgeving.
In afwijking van het eerste lid zijn artikel 4, 6 en 77 tot en met 83 van toepassing op Vlaamse regelgeving als de Vlaamse Regering dat bepaalt conform de voorwaarden die de Vlaamse Regering bepaalt.
Dit decreet is niet van toepassing bij de uitoefening van het administratief toezicht, vermeld in artikel 7 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-enforcement-framework-decree-2023 p-c1c60852399454e8235df631 (context by lk-2ad6b17c-5804-448a-9e69-3363f7b84e33, lk-2b8c7c4c-8983-426f-b094-423c93dd9a61, lk-4715eb9e-85de-4b88-b8b4-b65a408a056c, lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f, lk-5faa884e-44fa-46be-b28c-98c3108fdf51, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0, lk-985eb8df-b990-45f4-bae2-3115fb103f81, lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7, lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d, lk-b15bcd95-535b-48bd-ac98-e3e40787157f, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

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

### flemish-enforcement-framework-decree-2023 p-a836f2c096ebf9638cc463da (context by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
Art. 66. Vooraleer beveiligingsmaatregelen op te leggen, kunnen toezichthouders en herstelinstanties raadgevingen en waarschuwingen geven als vermeld in artikel 10, of raadgevingen geven om de dreigende publieke schade te vermijden.
```

### flemish-enforcement-framework-decree-2023 p-bca34df6a96a785e34e38c10 (cited by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
Art. 67. § 1. Bestuurlijke beveiligingsbeslissingen worden schriftelijk genomen, tenzij de situatie zodanig spoedeisend is dat ze niet tevoren op schrift kunnen worden gesteld. Een mondelinge beveiligingsbeslissing wordt binnen vijf werkdagen schriftelijk bevestigd.
Een afschrift van de beveiligingsbeslissing, de schriftelijke neerslag daarvan of een samenvatting kan ter plaatse worden geafficheerd. Een afschrift van de beveiligingsbeslissing of de schriftelijke neerslag daarvan wordt bij beveiligde zending bezorgd aan alle adressanten die in de beveiligingsbeslissing individueel worden geïdentificeerd. De geafficheerde samenvatting bevat minstens een overzicht van de opgelegde maatregelen en de contactgegevens van de toezichthouder of herstelinstantie die ertoe besliste.
Adressanten die in de beveiligingsbeslissing individueel worden geïdentificeerd, worden voorafgaandelijk aan het opleggen van het bevel gehoord door verschijning in persoon of door middel van videoconferentie, tenzij de vereiste spoed zich daartegen verzet. De beveiligingsbeslissing of de schriftelijke neerslag van de beveiligingsbeslissing vermeldt de redenen van spoedeisendheid die het voorafgaand horen onmogelijk maakte.
§ 2. Een beveiligingsbeslissing die door een toezichthouder is opgelegd, vervalt als ze niet binnen veertien dagen na de datum waarop ze is genomen, wordt bekrachtigd door een bevoegde herstelinstantie.
Door de bekrachtiging, vermeld in het eerste lid, wordt de beveiligingsbeslissing beschouwd als een beslissing van de herstelinstantie die haar bekrachtigd heeft.
Een afschrift van de bekrachtigingsbeslissing wordt binnen twee werkdagen met een beveiligde zending gestuurd naar alle adressanten die in de beveiligingsbeslissing individueel worden geïdentificeerd.
Deze paragraaf is niet van toepassing op de beveiligingsbeslissingen, opgelegd door categorieën van toezichthouders die de Vlaamse Regering aanduidt, onder de voorwaarden die zij bepaalt.
```

### flemish-enforcement-framework-decree-2023 p-a1d1d4f14b00235bdabca020 (context by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
Art. 68.[1 De Raad van State oordeelt met volle rechtsmacht over het beroep tegen de bestuurlijke beveiligingsbeslissing.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister ]1.
----------
(1)<DVR 2025-12-12/26, art. 9, 004; Inwerkingtreding : 25-01-2026>
Afdeling 3. - Gerechtelijke beveiligingsprocedure
```

### flemish-enforcement-framework-decree-2023 p-d625ce3f9b0ea9628688c485 (context by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
Art. 64. Een bestuurlijk opgelegde publieke beveiligingsmaatregel kan op elk moment worden opgeheven of gewijzigd door een bevoegde toezichthouder of herstelinstantie van hetzelfde bestuursniveau als de toezichthouder of herstelinstantie die ze heeft opgelegd of bekrachtigd. Een bestuurlijk opgelegde publieke beveiligingsmaatregel wordt onmiddellijk opgeheven of gewijzigd als ze niet langer noodzakelijk of actueel is, of niet langer beantwoordt aan de vereisten, vermeld in artikel 63.
Publieke herstelbeslissingen die regelmatig zijn opgelegd na de tussenkomst van een bestuurlijk beveiligingsbevel, heffen dat bevel op in de mate waarin ze er strijdig mee zijn.
Afdeling 2. - Bestuurlijke beveiligingsprocedure
```

### flemish-enforcement-framework-decree-2023 p-85fe6779ec4eab71a7ce8efb (cited by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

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

### flemish-enforcement-framework-decree-2023-codex p-297fe2d7dfc1f90862758571 (context by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
§2. Bestuursdwang laat de toezichthouder of de herstelinstantie toe om onmiddellijk tot de uitvoering van de beveiligingsmaatregel over te gaan.
```

### flemish-enforcement-framework-decree-2023-codex p-72e2441a98688c01e8876e34 (cited by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
§3. In een bestuurlijk beveiligingsbevel wordt aan de adressant van de bestuurlijke beveiligingsbeslissing een termijn toegekend om de opgelegde beveiligingsmaatregel zelf uit te voeren. De overschrijding van die termijn geeft in hoofde van de adressant aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
In afwijking van het eerste lid, moeten bestuurlijke beveiligingsbevelen die een verbod inhouden tot handelen, niet voorzien in een termijn wanneer de spoedeisendheid van de situatie dat vereist. De miskenning van het verbod geeft in hoofde van de adressant aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
Een bestuurlijk beveiligingsbevel waarin tot een dwangsom wordt beslist als vermeld in het eerste lid, vermeldt het bedrag van de dwangsom, en of ze hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding wordt vastgesteld. De dwangsom kan worden verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat ze betrekking kan hebben op de betaling van geldsommen.
```

### flemish-enforcement-framework-decree-2023-codex p-bb1acf103baa3cf87667c9b2 (context by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
§4. Dwangsommen kunnen alleen worden opgelegd aan een in de beveiligingsbeslissing individueel geïdentificeerde adressant.
De miskenning van een bestuurlijke beveiligingsbeslissing met algemene strekking wordt ten aanzien van personen die niet in die beveiligingsbeslissing worden geïdentificeerd, gesanctioneerd met de sanctie, vermeld in artikel 104, derde lid, onverminderd de mogelijkheid tot toepassing van bestuursdwang, maar met uitsluiting van de dwangsom. Hetzelfde geldt voor de in de beveiligingsbeslissing individueel geïdentificeerde adressanten, wanneer hen geen dwangsom werd opgelegd of zolang de hen opgelegde dwangsom niet kan verbeuren met toepassing van artikel 70, §4.
```

### flemish-enforcement-framework-decree-2023-codex p-cdef2a04ab2743a284ee9f14 (context by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
Vooraleer beveiligingsmaatregelen op te leggen, kunnen toezichthouders en herstelinstanties raadgevingen en waarschuwingen geven als vermeld in artikel 10, of raadgevingen geven om de dreigende publieke schade te vermijden.
```

### flemish-enforcement-framework-decree-2023-codex p-da1192dab0d81ad56152db10 (cited by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
§1. Bestuurlijke beveiligingsbeslissingen worden schriftelijk genomen, tenzij de situatie zodanig spoedeisend is dat ze niet tevoren op schrift kunnen worden gesteld. Een mondelinge beveiligingsbeslissing wordt binnen vijf werkdagen schriftelijk bevestigd.
Een afschrift van de beveiligingsbeslissing, de schriftelijke neerslag daarvan of een samenvatting kan ter plaatse worden geafficheerd. Een afschrift van de beveiligingsbeslissing of de schriftelijke neerslag daarvan wordt bij beveiligde zending bezorgd aan alle adressanten die in de beveiligingsbeslissing individueel worden geïdentificeerd. De geafficheerde samenvatting bevat minstens een overzicht van de opgelegde maatregelen en de contactgegevens van de toezichthouder of herstelinstantie die ertoe besliste.
Adressanten die in de beveiligingsbeslissing individueel worden geïdentificeerd, worden voorafgaandelijk aan het opleggen van het bevel gehoord door verschijning in persoon of door middel van videoconferentie, tenzij de vereiste spoed zich daartegen verzet. De beveiligingsbeslissing of de schriftelijke neerslag van de beveiligingsbeslissing vermeldt de redenen van spoedeisendheid die het voorafgaand horen onmogelijk maakte.
```

### flemish-enforcement-framework-decree-2023-codex p-ec75f05636b43eee48a97838 (cited by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
§2. Een beveiligingsbeslissing die door een toezichthouder is opgelegd, vervalt als ze niet binnen veertien dagen na de datum waarop ze is genomen, wordt bekrachtigd door een bevoegde herstelinstantie.
Door de bekrachtiging, vermeld in het eerste lid, wordt de beveiligingsbeslissing beschouwd als een beslissing van de herstelinstantie die haar bekrachtigd heeft.
Een afschrift van de bekrachtigingsbeslissing wordt binnen twee werkdagen met een beveiligde zending gestuurd naar alle adressanten die in de beveiligingsbeslissing individueel worden geïdentificeerd.
Deze paragraaf is niet van toepassing op de beveiligingsbeslissingen, opgelegd door categorieën van toezichthouders die de Vlaamse Regering aanduidt, onder de voorwaarden die zij bepaalt.
```

### flemish-enforcement-framework-decree-2023-codex p-4d7b4e61063f752f86e214b5 (context by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61)

```text
De Raad van State oordeelt met volle rechtsmacht over het beroep tegen de bestuurlijke beveiligingsbeslissing.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister.
```

### flemish-enforcement-framework-decree-2023 p-9f9fff56f7ca029bfb6bca34 (context by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61, lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f, lk-5faa884e-44fa-46be-b28c-98c3108fdf51, lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0, lk-985eb8df-b990-45f4-bae2-3115fb103f81, lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7, lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d, lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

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

### flemish-enforcement-framework-decree-2023 p-88397e6bff2ecebfddbbea12 (cited by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61, lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f, lk-5faa884e-44fa-46be-b28c-98c3108fdf51, lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0, lk-985eb8df-b990-45f4-bae2-3115fb103f81, lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7, lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d, lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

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

### flemish-enforcement-framework-decree-2023 p-4c38f424da73938e9e06beb6 (context by lk-2b8c7c4c-8983-426f-b094-423c93dd9a61, lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f, lk-5faa884e-44fa-46be-b28c-98c3108fdf51, lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0, lk-985eb8df-b990-45f4-bae2-3115fb103f81, lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7, lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d, lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen en definities
```

### flemish-enforcement-framework-decree-2023 p-32192f1329247c675410b099 (cited by lk-4715eb9e-85de-4b88-b8b4-b65a408a056c)

```text
Art. 8.§ 1. De toezichthouder is bevoegd voor het toezicht op Vlaamse regelgeving en voor de opsporing van misdrijven en inbreuken.
De Vlaamse Regering wijst onder de toezichthouders diegenen aan die de hoedanigheid van officier van gerechtelijke politie, of officier van gerechtelijke politie-hulpofficier van de procureur des Konings, verkrijgen.
Bij de opsporing van misdrijven handelt de toezichthouder in de hoedanigheid van agent van gerechtelijke politie, of in de hoedanigheden, vermeld in het tweede lid.
§ 2. De volgende personen kunnen worden aangesteld als toezichthouder conform de voorwaarden die de Vlaamse Regering bepaalt:
1° de personeelsleden van de Vlaamse administraties, vermeld in artikel I.3, 1°, d, van het Bestuursdecreet van 7 december 2018 die de Vlaamse Regering daarvoor aanwijst, met uitsluiting van de personeelsleden, vermeld in artikel I.3, 2°, f, van hetzelfde decreet;
2° de personeelsleden van de instanties, vermeld in artikel I.3, 1°, f), van het Bestuursdecreet van 7 december 2018, die deze instanties daarvoor aanwijzen;
3° de gemeentelijke personeelsleden die het college van burgemeester en schepenen daarvoor aanwijst, zelfs al zijn ze personeelslid van een andere gemeente;
4° de personeelsleden van een intergemeentelijk samenwerkingsverband, die het intergemeentelijk samenwerkingsverband daarvoor aanwijst;
5° de personeelsleden [1 ...]1 van de politiediensten, vermeld in artikel 2 van de wet op het politieambt, die deze politiediensten daarvoor aanwijzen;
6° de personeelsleden van een havenbedrijf, die het havenbedrijf daarvoor aanwijst;
7° de bijzondere veldwachters, vermeld in artikel 61 van het Veldwetboek, die de Vlaamse Regering daarvoor aanwijst;
8° de personeelsleden van de provincie, die de deputatie daarvoor aanwijst.
De Vlaamse Regering kan de aanwijzingsbevoegdheid vermeld in het eerste lid, 1° en 7°, delegeren.
§ 3. De Vlaamse Regering kan opleidings- en ervaringsvereisten en andere voorwaarden bepalen waaraan categorieën van toezichthouders moeten voldoen. [2 De Vlaamse Regering kan de aanstelling als toezichthouder afhankelijk maken van een van de volgende elementen:
1° het volgen van een opleiding, die wordt georganiseerd door de Vlaamse administratie, vermeld in artikel I.3, eerste lid, 2°, van het Bestuursdecreet van 7 december 2018;
2° het volgen van een opleiding, die wordt verstrekt door instellingen die de Vlaamse Regering daarvoor erkend heeft, conform de regels die de Vlaamse Regering daarvoor bepaalt;
3° een bewijs van beroepskwalificatie als vermeld in artikel 8, eerste lid, van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, die de Vlaamse Regering heeft erkend voor de uitoefening van het beroep als toezichthouder.]2
De Vlaamse Regering kan de toezicht- en opsporingsopdracht van categorieën van toezichthouders inhoudelijk, geografisch of temporeel beperken, of hen de hoedanigheid van agent van gerechtelijke politie ontzeggen. Binnen de perken van de begrotingskredieten kan de Vlaamse Regering de aanstelling als toezichthouders subsidiëren, of ondersteuning geven voor de opleiding en permanente vorming van die toezichthouders.
§ 4. Het besluit waarin de toezichthouder wordt aangesteld, omschrijft de toezicht- en opsporingsopdracht van de toezichthouder. Binnen de perken van zijn toezicht- en opsporingsopdracht beschikt de toezichthouder over de bevoegdheden, vermeld in dit hoofdstuk, onverminderd de mogelijkheid voor de Vlaamse Regering om het gebruik van de voormelde bevoegdheden voor categorieën van toezichthouders uit te sluiten of aan bijkomende voorwaarden te verbinden. Een toezichthouder gebruikt zijn bevoegdheden alleen als dat redelijkerwijs nodig is voor de vervulling van zijn taak. Het toezicht wordt onafhankelijk en neutraal uitgeoefend, en de toezichthouder waakt erover dat de inzet van zijn bevoegdheden geen onevenredige schade veroorzaakt bij de overtreder of derden.
Toezichthouders kunnen de bevoegdheden, vermeld in het eerste lid, alleen gebruiken als ze beëdigd zijn. De toezichthouder legt de eed af conform de wettelijke of decretale bepalingen die op hem van toepassing zijn, of, bij ontstentenis daarvan, in handen van zijn lijnmanager of diens gemachtigde conform artikel 2 van het decreet van 20 juli 1831.
```

### flemish-enforcement-framework-decree-2023 p-b0e7f24eaade442c69c988b0 (context by lk-4715eb9e-85de-4b88-b8b4-b65a408a056c)

```text
Onverminderd artikel 9, eerste lid, van de algemene verordening gegevensbescherming, voldoet het gebruik van de bevoegdheden, vermeld in het eerste lid, aan al de volgende voorwaarden:
1° het schendt de intimiteit van een persoon niet;
2° het is niet gericht op het inwinnen van informatie over de filosofische, religieuze, politieke, syndicale gezindheid, etnische of sociale origine, het seksuele leven of de gezondheidstoestand;
3° het is niet gericht op de verwerking van genetische gegevens of de verwerking van biometrische gegevens met het oog op de unieke identificatie van een persoon.
§ 5. Met behoud van de toepassing van de bepalingen van de wet op het politieambt van 5 augustus 1992, dragen toezichthouders bij de uitoefening van hun taak een legitimatiebewijs bij zich, dat de overheid of de entiteit waar ze werken uitgeeft.
Toezichthouders tonen onmiddellijk hun legitimatiebewijs als ze daarom verzocht worden.
----------
(1)<DVR 2024-04-26/52, art. 135, 003; Inwerkingtreding : 27-06-2024>
(2)<DVR 2025-12-12/26, art. 5, 004; Inwerkingtreding : 25-01-2026>
```

### flemish-enforcement-framework-decree-2023 p-bc6d2cac015e49d8c66f8916 (cited by lk-4715eb9e-85de-4b88-b8b4-b65a408a056c)

```text
Art. 8 TOEKOMSTIG RECHT.
§ 1. De toezichthouder is bevoegd voor het toezicht op Vlaamse regelgeving en voor de opsporing van misdrijven en inbreuken.
De Vlaamse Regering wijst onder de toezichthouders diegenen aan die de hoedanigheid van officier van gerechtelijke politie, of officier van gerechtelijke politie-hulpofficier van de procureur des Konings, verkrijgen.
Bij de opsporing van misdrijven handelt de toezichthouder in de hoedanigheid van agent van gerechtelijke politie, of in de hoedanigheden, vermeld in het tweede lid.
§ 2. De volgende personen kunnen worden aangesteld als toezichthouder conform de voorwaarden die de Vlaamse Regering bepaalt:
1° de personeelsleden van de Vlaamse administraties, vermeld in artikel I.3, 1°, d, van het Bestuursdecreet van 7 december 2018 die de Vlaamse Regering daarvoor aanwijst, met uitsluiting van de personeelsleden, vermeld in artikel I.3, 2°, f, van hetzelfde decreet;
2° de personeelsleden van de instanties, vermeld in artikel I.3, 1°, f), van het Bestuursdecreet van 7 december 2018, die deze instanties daarvoor aanwijzen;
3° de gemeentelijke personeelsleden die het college van burgemeester en schepenen daarvoor aanwijst, zelfs al zijn ze personeelslid van een andere gemeente;
4° de personeelsleden van een intergemeentelijk samenwerkingsverband, die het intergemeentelijk samenwerkingsverband daarvoor aanwijst;
5° de personeelsleden [1 ...]1 van de politiediensten, vermeld in artikel 2 van de wet op het politieambt, die deze politiediensten daarvoor aanwijzen;
6° de personeelsleden van een havenbedrijf, die het havenbedrijf daarvoor aanwijst;
7° de bijzondere veldwachters, vermeld in artikel 61 van het Veldwetboek, die de Vlaamse Regering daarvoor aanwijst;
8° de personeelsleden van de provincie, die de deputatie daarvoor aanwijst;
[3 9° de personeelsleden van de instellingen met een publieke taak, vermeld in artikel I.3, 6°, van het Bestuursdecreet van 7 december 2018, die die instellingen daarvoor aanwijzen]3.
De Vlaamse Regering kan de aanwijzingsbevoegdheid vermeld in het eerste lid, 1° en 7°, delegeren.
§ 3. De Vlaamse Regering kan opleidings- en ervaringsvereisten en andere voorwaarden bepalen waaraan categorieën van toezichthouders moeten voldoen. [2 De Vlaamse Regering kan de aanstelling als toezichthouder afhankelijk maken van een van de volgende elementen:
1° het volgen van een opleiding, die wordt georganiseerd door de Vlaamse administratie, vermeld in artikel I.3, eerste lid, 2°, van het Bestuursdecreet van 7 december 2018;
2° het volgen van een opleiding, die wordt verstrekt door instellingen die de Vlaamse Regering daarvoor erkend heeft, conform de regels die de Vlaamse Regering daarvoor bepaalt;
3° een bewijs van beroepskwalificatie als vermeld in artikel 8, eerste lid, van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, die de Vlaamse Regering heeft erkend voor de uitoefening van het beroep als toezichthouder.]2
De Vlaamse Regering kan de toezicht- en opsporingsopdracht van categorieën van toezichthouders inhoudelijk, geografisch of temporeel beperken, of hen de hoedanigheid van agent van gerechtelijke politie ontzeggen. Binnen de perken van de begrotingskredieten kan de Vlaamse Regering de aanstelling als toezichthouders subsidiëren, of ondersteuning geven voor de opleiding en permanente vorming van die toezichthouders.
```

### flemish-enforcement-framework-decree-2023 p-72d1eeb8271abf9d816fd414 (context by lk-4715eb9e-85de-4b88-b8b4-b65a408a056c)

```text
§ 4. Het besluit waarin de toezichthouder wordt aangesteld, omschrijft de toezicht- en opsporingsopdracht van de toezichthouder. Binnen de perken van zijn toezicht- en opsporingsopdracht beschikt de toezichthouder over de bevoegdheden, vermeld in dit hoofdstuk, onverminderd de mogelijkheid voor de Vlaamse Regering om het gebruik van de voormelde bevoegdheden voor categorieën van toezichthouders uit te sluiten of aan bijkomende voorwaarden te verbinden. Een toezichthouder gebruikt zijn bevoegdheden alleen als dat redelijkerwijs nodig is voor de vervulling van zijn taak. Het toezicht wordt onafhankelijk en neutraal uitgeoefend, en de toezichthouder waakt erover dat de inzet van zijn bevoegdheden geen onevenredige schade veroorzaakt bij de overtreder of derden.
Toezichthouders kunnen de bevoegdheden, vermeld in het eerste lid, alleen gebruiken als ze beëdigd zijn. De toezichthouder legt de eed af conform de wettelijke of decretale bepalingen die op hem van toepassing zijn, of, bij ontstentenis daarvan, in handen van zijn lijnmanager of diens gemachtigde conform artikel 2 van het decreet van 20 juli 1831.
Onverminderd artikel 9, eerste lid, van de algemene verordening gegevensbescherming, voldoet het gebruik van de bevoegdheden, vermeld in het eerste lid, aan al de volgende voorwaarden:
1° het schendt de intimiteit van een persoon niet;
2° het is niet gericht op het inwinnen van informatie over de filosofische, religieuze, politieke, syndicale gezindheid, etnische of sociale origine, het seksuele leven of de gezondheidstoestand;
3° het is niet gericht op de verwerking van genetische gegevens of de verwerking van biometrische gegevens met het oog op de unieke identificatie van een persoon.
§ 5. Met behoud van de toepassing van de bepalingen van de wet op het politieambt van 5 augustus 1992, dragen toezichthouders bij de uitoefening van hun taak een legitimatiebewijs bij zich, dat de overheid of de entiteit waar ze werken uitgeeft.
Toezichthouders tonen onmiddellijk hun legitimatiebewijs als ze daarom verzocht worden.
----------
(1)<DVR 2024-04-26/52, art. 135, 003; Inwerkingtreding : 27-06-2024>
(2)<DVR 2025-12-12/26, art. 5, 004; Inwerkingtreding : 25-01-2026>
(3)<DVR 2026-06-05/07, art. 70, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023-codex p-029c56e8731586f500746db5 (context by lk-4715eb9e-85de-4b88-b8b4-b65a408a056c)

```text
§2. De volgende personen kunnen worden aangesteld als toezichthouder conform de voorwaarden die de Vlaamse Regering bepaalt:
1° de personeelsleden van de Vlaamse administraties, vermeld in artikel I.3, 1°, d, van het Bestuursdecreet van 7 december 2018 die de Vlaamse Regering daarvoor aanwijst, met uitsluiting van de personeelsleden, vermeld in artikel I.3, 2°, f, van hetzelfde decreet;
2° de personeelsleden van de instanties, vermeld in artikel I.3, 1°, f), van het Bestuursdecreet van 7 december 2018, die deze instanties daarvoor aanwijzen;
3° de gemeentelijke personeelsleden die het college van burgemeester en schepenen daarvoor aanwijst, zelfs al zijn ze personeelslid van een andere gemeente;
4° de personeelsleden van een intergemeentelijk samenwerkingsverband, die het intergemeentelijk samenwerkingsverband daarvoor aanwijst;
5° de personeelsleden van de politiediensten, vermeld in artikel 2 van de wet op het politieambt, die deze politiediensten daarvoor aanwijzen;
6° de personeelsleden van een havenbedrijf, die het havenbedrijf daarvoor aanwijst;
7° de bijzondere veldwachters, vermeld in artikel 61 van het Veldwetboek, die de Vlaamse Regering daarvoor aanwijst;
8° de personeelsleden van de provincie, die de deputatie daarvoor aanwijst;
9° de personeelsleden van de instellingen met een publieke taak, vermeld in artikel I.3, 6°, van het Bestuursdecreet van 7 december 2018, die die instel-lingen daarvoor aanwijzen.
De Vlaamse Regering kan de aanwijzingsbevoegdheid vermeld in het eerste lid, 1° en 7°, delegeren.
```

### flemish-enforcement-framework-decree-2023-codex p-4aa3e015af35e1dcbe51ce26 (cited by lk-4715eb9e-85de-4b88-b8b4-b65a408a056c)

```text
§3. De Vlaamse Regering kan opleidings- en ervaringsvereisten en andere voorwaarden bepalen waaraan categorieën van toezichthouders moeten voldoen. De Vlaamse Regering kan de aanstelling als toezichthouder afhankelijk maken van een van de volgende elementen:
1° het volgen van een opleiding, die wordt georganiseerd door de Vlaamse administratie, vermeld in artikel I.3, eerste lid, 2°, van het Bestuursdecreet van 7 december 2018;
2° het volgen van een opleiding, die wordt verstrekt door instellingen die de Vlaamse Regering daarvoor erkend heeft, conform de regels die de Vlaamse Regering daarvoor bepaalt;
3° een bewijs van beroepskwalificatie als vermeld in artikel 8, eerste lid, van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, die de Vlaamse Regering heeft erkend voor de uitoefening van het beroep als toezichthouder.
De Vlaamse Regering kan de toezicht- en opsporingsopdracht van categorieën van toezichthouders inhoudelijk, geografisch of temporeel beperken, of hen de hoedanigheid van agent van gerechtelijke politie ontzeggen. Binnen de perken van de begrotingskredieten kan de Vlaamse Regering de aanstelling als toezichthouders subsidiëren, of ondersteuning geven voor de opleiding en permanente vorming van die toezichthouders.
```

### flemish-enforcement-framework-decree-2023-codex p-29a0dd9b9116508caa961527 (context by lk-4715eb9e-85de-4b88-b8b4-b65a408a056c)

```text
§4. Het besluit waarin de toezichthouder wordt aangesteld, omschrijft de toezicht- en opsporingsopdracht van de toezichthouder. Binnen de perken van zijn toezicht- en opsporingsopdracht beschikt de toezichthouder over de bevoegdheden, vermeld in dit hoofdstuk, onverminderd de mogelijkheid voor de Vlaamse Regering om het gebruik van de voormelde bevoegdheden voor categorieën van toezichthouders uit te sluiten of aan bijkomende voorwaarden te verbinden. Een toezichthouder gebruikt zijn bevoegdheden alleen als dat redelijkerwijs nodig is voor de vervulling van zijn taak. Het toezicht wordt onafhankelijk en neutraal uitgeoefend, en de toezichthouder waakt erover dat de inzet van zijn bevoegdheden geen onevenredige schade veroorzaakt bij de overtreder of derden.
Toezichthouders kunnen de bevoegdheden, vermeld in het eerste lid, alleen gebruiken als ze beëdigd zijn. De toezichthouder legt de eed af conform de wettelijke of decretale bepalingen die op hem van toepassing zijn, of, bij ontstentenis daarvan, in handen van zijn lijnmanager of diens gemachtigde conform artikel 2 van het decreet van 20 juli 1831.
Onverminderd artikel 9, eerste lid, van de algemene verordening gegevensbescherming, voldoet het gebruik van de bevoegdheden, vermeld in het eerste lid, aan al de volgende voorwaarden:
1° het schendt de intimiteit van een persoon niet;
2° het is niet gericht op het inwinnen van informatie over de filosofische, religieuze, politieke, syndicale gezindheid, etnische of sociale origine, het seksuele leven of de gezondheidstoestand;
3° het is niet gericht op de verwerking van genetische gegevens of de verwerking van biometrische gegevens met het oog op de unieke identificatie van een persoon.
```

### flemish-enforcement-second-implementation-decree-2026 p-bb2b191c47812d7059e5047f (context by lk-4715eb9e-85de-4b88-b8b4-b65a408a056c, lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Dit decreet regelt een gemeenschaps- en gewestaangelegenheid.
```

### flemish-enforcement-second-implementation-decree-2026 p-75636d087e62fe55d9bdc559 (cited by lk-4715eb9e-85de-4b88-b8b4-b65a408a056c, lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Dit decreet treedt in werking op 8 september 2026, met uitzondering van:
1° artikel 2 tot en met 8 en artikel 10 tot en met 13, die in werking treden op 1 januari 2028;
2° artikel 58 en artikel 61, 1°, die in werking treden twee jaar na de bekendmaking van dit decreet in het Belgisch Staatsblad. De Vlaamse Regering kan een datum van inwerkingtreding vaststellen die hieraan voorafgaat;
3° artikel 82, dat in werking treedt op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-enforcement-second-implementation-decree-2026 p-df4e6a0d241bf603e0a566a2 (context by lk-4715eb9e-85de-4b88-b8b4-b65a408a056c, lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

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

### flemish-enforcement-framework-decree-2023 p-4f79939bab7d166ff71186b2 (cited by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-5faa884e-44fa-46be-b28c-98c3108fdf51)

```text
Art. 2 TOEKOMSTIG RECHT.
In dit decreet wordt verstaan onder:
1° administratieve regularisatie: zich in regel stellen door te voldoen aan een administratieve verplichting;
2° algemene verordening gegevensbescherming: verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming);
3° beboetingsinstantie: de personeelsleden of de entiteiten van de Vlaamse overheid die binnen hetzelfde beleidsdomein of voor dezelfde regelgeving door de Vlaamse Regering belast zijn met de bestuurlijke vervolging en sanctionering van bepaalde misdrijven of inbreuken;
4° bestuurlijke beveiligingsbeslissing: het besluit van de toezichthouder of de herstelinstantie waarin wordt beslist over het opleggen van beveiligingsmaatregelen;
5° bestuurlijke herstelbeslissing: het besluit van de herstelinstantie, waarin wordt beslist over het opleggen van publieke herstelmaatregelen;
6° bestuurlijke sanctie: een sanctie, andere dan een tuchtsanctie, die gericht is op leedtoevoeging en die in eerste instantie opgelegd wordt door een bestuur;
7° bestuurlijk sanctiedossier: het dossier dat door de beboetingsinstantie wordt samengesteld met het oog op de bestuurlijke vervolging van daartoe geïdentificeerde personen;
8° bestuurlijk sepot: de voorlopige en herroepbare beslissing van de beboetingsinstantie om geen bestuurlijke vervolging in te stellen;
9° beveiligde zending: een van de volgende betekeningswijzen:
a) een elektronisch aangetekende zending;
b) een aangetekende brief;
c) een afgifte tegen ontvangstbewijs;
d) een betekening door een gerechtsdeurwaarder;
e) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° beveiligingsmaatregelen: de inperkende maatregelen of maatregelen die moeten voorkomen dat misdrijven, inbreuken of normschendingen worden gepleegd of voortgezet;
11° elektronisch aangetekende zending: de verzending van gegevens via elektronische middelen. Die verzending verschaft bewijs ten aanzien van het hanteren van de verzonden gegevens, met inbegrip van bewijs van het verzenden en ontvangen van de gegevens. Ze beschermt verzonden gegevens tegen het risico van verlies, diefstal, beschadiging of onbevoegde wijzigingen;
12° gedraging: handelen of nalaten te handelen;
13° Handhavingscollege: het Vlaams bestuursrechtscollege, vermeld in artikel 2, 1°, a), van het decreet van 4 april 2014 betreffende de organisatie en de rechtspleging van sommige Vlaamse bestuursrechtscolleges;
```

### flemish-enforcement-framework-decree-2023 p-8ac3cf3c3723131a2eda1e85 (cited by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4)

```text
14° hersteldossier: het dossier dat door de herstelinstantie wordt samengesteld met het oog op de beoordeling of publieke herstelmaatregelen moeten worden opgelegd aan daartoe geïdentificeerde personen;
15° herstelinstantie: de bestuurlijke instantie of personen die voor Vlaamse regelgeving zijn aangewezen om toe te zien op herstel en beveiliging conform dit decreet;
16° herstelschikking: de overeenkomst tussen de herstelinstantie en overtreders of andere belanghebbenden die gericht is op het vrijwillig herstel van publieke schade en opgenomen is in een uitvoerbare authentieke akte;
17° inbreuk: de gedragingen die op grond van de geschonden Vlaamse regelgeving uitsluitend met bestuurlijke sancties gesanctioneerd kunnen worden;
18° inperkende maatregelen: de maatregelen die moeten voorkomen dat publieke verliezen optreden of nog verder toenemen;
19° misdrijf: de gedragingen die op grond van Vlaamse regelgeving met straffen kunnen worden gesanctioneerd;
20° normschending: de gedragingen die uitdrukkelijk door Vlaamse regelgeving als normschending zijn aangewezen. Die gedragingen zijn verboden, zonder dat ze een misdrijf of een inbreuk uitmaken;
21° onregelmatigheid: een toestand, gebeurtenis of gedraging die in strijd met Vlaamse regelgeving tot stand is gebracht;
22° opsporing: de handelingen die ertoe strekken misdrijven of inbreuken, hun daders en de bewijzen ervan op te sporen. Via die handelingen worden gegevens verzameld die dienstig zijn voor de strafrechtelijke of bestuurlijke vervolging en die beslissingen in het kader van herstel of beveiliging kunnen ondersteunen;
23° publieke herstelmaatregelen: de maatregelen die gericht zijn op het herstel van publieke schade;
24° publieke schade: de onregelmatigheden die het misdrijf, de inbreuk of de normschending vormen of er het gevolg van zijn, en de publieke verliezen die met die onregelmatigheden gepaard gaan;
25° publieke verliezen: een reële krenking van het algemeen belang dat beschermd wordt door de Vlaamse regelgeving die is geschonden;
26° referentietoestand: de toestand zoals die bestond voordat de normschending, de inbreuk of het misdrijf is gepleegd;
27° sanctiebeslissing: een beslissing waarin bestuurlijke sancties worden opgelegd;
28° straf: een sanctie die gericht is op leedtoevoeging en die alleen door een rechtbank kan worden opgelegd;
29° toezicht: een handeling die erop gericht is om de naleving van Vlaamse regelgeving te controleren;
30° toezichthouder: een persoon die bevoegd is om toezicht en opsporing uit te oefenen;
[1 30° /1 vervoermiddel: een rijdend, varend of vliegend tuig, met inbegrip van drones;]1
31° Vlaamse inspectiedienst: een entiteit van de Vlaamse overheid die binnen hetzelfde beleidsdomein of voor dezelfde regelgeving belast is met de handhaving van Vlaamse regelgeving;
32° Vlaamse overheid: de Vlaamse overheid, vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
```

### flemish-enforcement-framework-decree-2023 p-c476aae80dcb85c88572f2ab (cited by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-5faa884e-44fa-46be-b28c-98c3108fdf51)

```text
15° herstelinstantie: de bestuurlijke instantie of personen die voor Vlaamse regelgeving zijn aangewezen om toe te zien op herstel en beveiliging conform dit decreet;
16° herstelschikking: de overeenkomst tussen de herstelinstantie en overtreders of andere belanghebbenden die gericht is op het vrijwillig herstel van publieke schade en opgenomen is in een uitvoerbare authentieke akte;
17° inbreuk: de gedragingen die op grond van de geschonden Vlaamse regelgeving uitsluitend met bestuurlijke sancties gesanctioneerd kunnen worden;
18° inperkende maatregelen: de maatregelen die moeten voorkomen dat publieke verliezen optreden of nog verder toenemen;
19° misdrijf: de gedragingen die op grond van Vlaamse regelgeving met straffen kunnen worden gesanctioneerd;
20° normschending: de gedragingen die uitdrukkelijk door Vlaamse regelgeving als normschending zijn aangewezen. Die gedragingen zijn verboden, zonder dat ze een misdrijf of een inbreuk uitmaken;
21° onregelmatigheid: een toestand, gebeurtenis of gedraging die in strijd met Vlaamse regelgeving tot stand is gebracht;
22° opsporing: de handelingen die ertoe strekken misdrijven of inbreuken, hun daders en de bewijzen ervan op te sporen. Via die handelingen worden gegevens verzameld die dienstig zijn voor de strafrechtelijke of bestuurlijke vervolging en die beslissingen in het kader van herstel of beveiliging kunnen ondersteunen;
23° publieke herstelmaatregelen: de maatregelen die gericht zijn op het herstel van publieke schade;
24° publieke schade: de onregelmatigheden die het misdrijf, de inbreuk of de normschending vormen of er het gevolg van zijn, en de publieke verliezen die met die onregelmatigheden gepaard gaan;
25° publieke verliezen: een reële krenking van het algemeen belang dat beschermd wordt door de Vlaamse regelgeving die is geschonden;
26° referentietoestand: de toestand zoals die bestond voordat de normschending, de inbreuk of het misdrijf is gepleegd;
27° sanctiebeslissing: een beslissing waarin bestuurlijke sancties worden opgelegd;
28° straf: een sanctie die gericht is op leedtoevoeging en die alleen door een rechtbank kan worden opgelegd;
29° toezicht: een handeling die erop gericht is om de naleving van Vlaamse regelgeving te controleren;
30° toezichthouder: een persoon die bevoegd is om toezicht en opsporing uit te oefenen;
31° Vlaamse inspectiedienst: een entiteit van de Vlaamse overheid die binnen hetzelfde beleidsdomein of voor dezelfde regelgeving belast is met de handhaving van Vlaamse regelgeving;
32° Vlaamse overheid: de Vlaamse overheid, vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
```

### flemish-enforcement-framework-decree-2023 p-829448815102074a98a2a3ab (cited by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d)

```text
Art. 12. § 1. Toezichthouders kunnen met betrekking tot vervoermiddelen:
1° de technische karakteristieken onderzoeken;
2° de lading onderzoeken, en ze zo nodig doen lossen met het oog op dat onderzoek;
3° de wettelijk voorgeschreven vervoersdocumenten laten voorleggen, inzien en kopiëren;
4° de bestuurders en begeleiders bevelen het vervoermiddel tot stilstand te brengen, stil te houden of over te brengen naar een door hem aangewezen plaats.
§ 2. Toezichthouders kunnen de identificatiegegevens van de kentekenhouder van een voertuig vragen bij de overheid die belast is met de inschrijving van dat voertuig.
Als de kentekenhouder een rechtspersoon is, is hij verplicht de gebruikelijke bestuurder van het voertuig aan te wijzen.
De houder van de kentekenplaat of de gebruikelijke bestuurder die het tegenbewijs, vermeld in artikel 27, § 4, levert, is verplicht de persoon aan te wijzen die bestuurder was op het ogenblik van de vastgestelde feiten, tenzij de houder van de kentekenplaat of de gebruikelijke bestuurder aannemelijk kan maken dat hij de identiteit van de echte bestuurder niet kent.
```

### flemish-enforcement-framework-decree-2023 p-61c3090acf82c22be62c1dc7 (cited by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d)

```text
Art. 12 TOEKOMSTIG RECHT.
§ 1. Toezichthouders kunnen met betrekking tot vervoermiddelen:
1° de technische karakteristieken onderzoeken;
2° de lading onderzoeken, en ze zo nodig doen lossen met het oog op dat onderzoek;
3° de wettelijk voorgeschreven vervoersdocumenten laten voorleggen, inzien en kopiëren;
4° de bestuurders en begeleiders bevelen het vervoermiddel tot stilstand te brengen, stil te houden of over te brengen naar een door hem aangewezen plaats.
§ 2. Toezichthouders kunnen de identificatiegegevens van de kentekenhouder van een voertuig vragen bij de overheid die belast is met de inschrijving van dat [1 vervoermiddel]1.
Als de kentekenhouder een rechtspersoon is, is hij verplicht de gebruikelijke bestuurder van het [1 vervoermiddel]1 aan te wijzen.
De houder van de kentekenplaat of de gebruikelijke bestuurder die het tegenbewijs, vermeld in artikel 27, § 4, levert, is verplicht de persoon aan te wijzen die bestuurder was op het ogenblik van de vastgestelde feiten, tenzij de houder van de kentekenplaat of de gebruikelijke bestuurder aannemelijk kan maken dat hij de identiteit van de echte bestuurder niet kent.
----------
(1)<DVR 2026-06-05/07, art. 72, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-892428a01b6d0f81f41718f5 (context by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4)

```text
Art. 13. Toezichthouders hebben het recht:
1° de identiteit op te nemen en de te identificeren personen daarvoor staande te houden;
2° de voorlegging van officiële identiteitsdocumenten te vorderen;
3° als de identiteit niet kan worden vastgesteld conform punt 1° of 2°, de identiteit te achterhalen met de hulp van niet-officiële documenten die hen vrijwillig worden voorgelegd als de te identificeren personen geen officiële identificatiedocumenten kunnen voorleggen of als aan de authenticiteit ervan of aan de identiteit van die personen wordt getwijfeld. Ze kunnen ook met toepassing van artikel 16 de identiteit van die personen trachten te achterhalen via beeldmateriaal, ongeacht de drager ervan.
De identiteitsdocumenten, vermeld in het eerste lid, 2°, worden onmiddellijk na de verificatie van de identiteit teruggegeven aan de betrokkene.
```

### flemish-enforcement-framework-decree-2023-codex p-511e1011c504d3e4dd3375f5 (cited by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-5faa884e-44fa-46be-b28c-98c3108fdf51)

```text
In dit decreet wordt verstaan onder:
1° administratieve regularisatie: zich in regel stellen door te voldoen aan een administratieve verplichting;
2° algemene verordening gegevensbescherming: verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming);
3° beboetingsinstantie: de personeelsleden of de entiteiten van de Vlaamse overheid die binnen hetzelfde beleidsdomein of voor dezelfde regelgeving door de Vlaamse Regering belast zijn met de bestuurlijke vervolging en sanctionering van bepaalde misdrijven of inbreuken;
4° bestuurlijke beveiligingsbeslissing: het besluit van de toezichthouder of de herstelinstantie waarin wordt beslist over het opleggen van beveiligings-maatregelen;
5° bestuurlijke herstelbeslissing: het besluit van de herstelinstantie, waarin wordt beslist over het opleggen van publieke herstelmaatregelen;
6° bestuurlijke sanctie: een sanctie, andere dan een tuchtsanctie, die gericht is op leedtoevoeging en die in eerste instantie opgelegd wordt door een bestuur;
7° bestuurlijk sanctiedossier: het dossier dat door de beboetingsinstantie wordt samengesteld met het oog op de bestuurlijke vervolging van daartoe geïdentificeerde personen;
8° bestuurlijk sepot: de voorlopige en herroepbare beslissing van de beboetingsinstantie om geen bestuurlijke vervolging in te stellen;
9° beveiligde zending: een van de volgende betekeningswijzen:
a) een elektronisch aangetekende zending;
b) een aangetekende brief;
c) een afgifte tegen ontvangstbewijs;
d) een betekening door een gerechtsdeurwaarder;
e) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° beveiligingsmaatregelen: de inperkende maatregelen of maatregelen die moeten voorkomen dat misdrijven, inbreuken of normschendingen worden gepleegd of voortgezet;
11° elektronisch aangetekende zending: de verzending van gegevens via elektronische middelen. Die verzending verschaft bewijs ten aanzien van het hanteren van de verzonden gegevens, met inbegrip van bewijs van het verzenden en ontvangen van de gegevens. Ze beschermt verzonden gegevens tegen het risico van verlies, diefstal, beschadiging of onbevoegde wijzigingen;
12° gedraging: handelen of nalaten te handelen;
13° Handhavingscollege: het Vlaams bestuursrechtscollege, vermeld in artikel 2, 1°, a), van het decreet van 4 april 2014 betreffende de organisatie en de rechtspleging van sommige Vlaamse bestuursrechtscolleges;
14° hersteldossier: het dossier dat door de herstelinstantie wordt samengesteld met het oog op de beoordeling of publieke herstelmaatregelen moeten worden opgelegd aan daartoe geïdentificeerde personen;
```

### flemish-enforcement-framework-decree-2023-codex p-67c936193bfd5283d4f28352 (cited by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-5faa884e-44fa-46be-b28c-98c3108fdf51)

```text
15° herstelinstantie: de bestuurlijke instantie of personen die voor Vlaamse regelgeving zijn aangewezen om toe te zien op herstel en beveiliging conform dit decreet;
16° herstelschikking: de overeenkomst tussen de herstelinstantie en overtreders of andere belanghebbenden die gericht is op het vrijwillig herstel van publieke schade en opgenomen is in een uitvoerbare authentieke akte;
17° inbreuk: de gedragingen die op grond van de geschonden Vlaamse regelgeving uitsluitend met bestuurlijke sancties gesanctioneerd kunnen worden;
18° inperkende maatregelen: de maatregelen die moeten voorkomen dat publieke verliezen optreden of nog verder toenemen;
19° misdrijf: de gedragingen die op grond van Vlaamse regelgeving met straffen kunnen worden gesanctioneerd;
20° normschending: de gedragingen die uitdrukkelijk door Vlaamse regelgeving als normschending zijn aangewezen. Die gedragingen zijn verboden, zonder dat ze een misdrijf of een inbreuk uitmaken;
21° onregelmatigheid: een toestand, gebeurtenis of gedraging die in strijd met Vlaamse regelgeving tot stand is gebracht;
22° opsporing: de handelingen die ertoe strekken misdrijven of inbreuken, hun daders en de bewijzen ervan op te sporen. Via die handelingen worden gegevens verzameld die dienstig zijn voor de strafrechtelijke of bestuurlijke vervolging en die beslissingen in het kader van herstel of beveiliging kunnen ondersteunen;
23° publieke herstelmaatregelen: de maatregelen die gericht zijn op het herstel van publieke schade;
24° publieke schade: de onregelmatigheden die het misdrijf, de inbreuk of de normschending vormen of er het gevolg van zijn, en de publieke verliezen die met die onregelmatigheden gepaard gaan;
25° publieke verliezen: een reële krenking van het algemeen belang dat beschermd wordt door de Vlaamse regelgeving die is geschonden;
26° referentietoestand: de toestand zoals die bestond voordat de normschending, de inbreuk of het misdrijf is gepleegd;
27° sanctiebeslissing: een beslissing waarin bestuurlijke sancties worden opgelegd;
28° straf: een sanctie die gericht is op leedtoevoeging en die alleen door een rechtbank kan worden opgelegd;
29° toezicht: een handeling die erop gericht is om de naleving van Vlaamse regelgeving te controleren;
30° toezichthouder: een persoon die bevoegd is om toezicht en opsporing uit te oefenen;
30°/1 vervoermiddel: een rijdend, varend of vliegend tuig, met inbegrip van drones;
31° Vlaamse inspectiedienst: een entiteit van de Vlaamse overheid die binnen hetzelfde beleidsdomein of voor dezelfde regelgeving belast is met de handhaving van Vlaamse regelgeving;
32° Vlaamse overheid: de Vlaamse overheid, vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
```

### flemish-enforcement-framework-decree-2023-codex p-ae30707fc1d340844903a841 (context by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-5faa884e-44fa-46be-b28c-98c3108fdf51)

```text
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
```

### flemish-enforcement-framework-decree-2023-codex p-6794a5cadc971e56993b40bc (context by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d)

```text
§1. Toezichthouders kunnen met betrekking tot vervoermiddelen:
1° de technische karakteristieken onderzoeken;
2° de lading onderzoeken, en ze zo nodig doen lossen met het oog op dat onderzoek;
3° de wettelijk voorgeschreven vervoersdocumenten laten voorleggen, inzien en kopiëren;
4° de bestuurders en begeleiders bevelen het vervoermiddel tot stilstand te brengen, stil te houden of over te brengen naar een door hem aangewezen plaats.
```

### flemish-enforcement-framework-decree-2023-codex p-32f067781d4f04504195b81b (cited by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d)

```text
§2. Toezichthouders kunnen de identificatiegegevens van de kentekenhouder van een vervoermiddel vragen bij de overheid die belast is met de inschrijving van dat vervoermiddel.
Als de kentekenhouder een rechtspersoon is, is hij verplicht de gebruikelijke bestuurder van het vervoermiddel aan te wijzen.
De houder van de kentekenplaat of de gebruikelijke bestuurder die het tegenbewijs, vermeld in artikel 27, §4, levert, is verplicht de persoon aan te wijzen die bestuurder was op het ogenblik van de vastgestelde feiten, tenzij de houder van de kentekenplaat of de gebruikelijke bestuurder aannemelijk kan maken dat hij de identiteit van de echte bestuurder niet kent.
```

### flemish-enforcement-framework-decree-2023-codex p-a4dfd1465f519b5e97970351 (context by lk-54ab6d69-f281-4ab9-8331-72315fd5a5f4, lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d)

```text
§1. De bestuurlijke sanctie kan worden opgelegd aan personen die het misdrijf of de inbreuk hebben uitgevoerd, er opdracht toe hebben gegeven of er hun medewerking aan hebben verleend.
```

### flemish-enforcement-framework-decree-2023 p-f4d9457d81f9371dd9f591a0 (context by lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f)

```text
Art. 46.[1 De Raad van State oordeelt met volle rechtsmacht over het beroep tegen de beslissing tot volledige of gedeeltelijke verwerping van het bezwaar, vermeld in artikel 44, § 2, tweede lid. Het beroep schorst de beslissing.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister ]1.
----------
(1)<DVR 2025-12-12/26, art. 7, 004; Inwerkingtreding : 25-01-2026>
HOOFDSTUK 4. - Herstel
Afdeling 1. - Algemene bepalingen
```

### flemish-enforcement-framework-decree-2023 p-26598eca525caf61f413d5d7 (cited by lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f)

```text
Art. 47. Overtreders die hebben bijgedragen tot publieke schade door hun betrokkenheid bij het misdrijf, de inbreuk of de normschending, zijn hoofdelijk tot het herstel verplicht van deze publieke schade. Ze zijn verplicht inperkende maatregelen te nemen zodra het optreden van publieke verliezen of de toename daarvan waarschijnlijk is.
Overtreders dragen alle kosten die verbonden zijn aan het herstel of het vermijden van de publieke schade, met inbegrip van de kosten die gemaakt zijn door herstelinstanties om de vereiste herstel- of inperkende maatregelen te bepalen.
```

### flemish-enforcement-framework-decree-2023 p-7432cb134f24354c686c4277 (cited by lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f)

```text
Art. 48.§ 1. De publieke schade wordt integraal hersteld. Het herstel van publieke schade gebeurt feitelijk, of, in zoverre dit niet mogelijk is, bij financieel equivalent.
§ 2. Feitelijk herstel als vermeld in paragraaf 1, gebeurt door een volledige of gedeeltelijke terugkeer naar de referentietoestand, aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, of minstens een toestand die daaraan kennelijk gelijkwaardig is in het licht van de beschermde belangen. De Vlaamse Regering kan hiervoor nadere regels bepalen.
De overtreder kan niet worden verplicht tot feitelijk herstel in de mate waarin:
1° het niet realiseerbaar is;
2° het kennelijk onevenredig is met de in concreto vastgestelde publieke verliezen;
3° het kennelijk onevenredige schade toebrengt aan de belangen van de overtreder of derden.
§ 3. Herstel bij financieel equivalent als vermeld in paragraaf 1, gebeurt door een bedrag te betalen dat gelijk is aan de monetaire waardering van de publieke schade die feitelijk onhersteld zal blijven. De Vlaamse Regering kan hiervoor nadere regels bepalen, met inbegrip van het vaststellen van forfaitaire bedragen. In dat laatste geval past de rechtbank of de herstelinstantie de vastgestelde bedragen toe, tenzij een vermindering of vermeerdering noodzakelijk is om een kennelijke wanverhouding met de concrete publieke schade te voorkomen.
§ 4. Naast het herstel van de publieke schade kunnen inperkende maatregelen worden opgelegd, wanneer en voor zolang dat nodig is om het bevolen herstel veilig te stellen.
```

### flemish-enforcement-framework-decree-2023 p-c8035c7a0c613d43de474c11 (context by lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f)

```text
Art. 49. De herstelinstantie kan een overtreder met herstelplicht aanmanen tot administratieve regularisatie, de uitvoering van maatregelen gericht op feitelijk herstel en de uitvoering van inperkende maatregelen. De aanmaning vermeldt de termijn waarin dat moet gebeuren en de administratieve formaliteiten die daarvoor moeten worden vervuld.
Gedurende de termijn, vermeld in het eerste lid, kan de herstelinstantie, vermeld in het eerste lid, geen herstel vorderen als vermeld in artikel 56, of een beslissing nemen als vermeld in artikel 52.
De aangemaande overtreder is verplicht de administratieve regularisatie of de uitvoering van de maatregelen die in de aanmaning zijn beschreven, te melden, en daarvan de nodige bewijzen te leveren. Artikel 72 is van toepassing op die melding.
```

### flemish-enforcement-framework-decree-2023-codex p-3b5f1c28ee6c54ada61db43e (context by lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f)

```text
§2. Feitelijk herstel als vermeld in paragraaf 1, gebeurt door een volledige of gedeeltelijke terugkeer naar de referentietoestand, aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, of minstens een toestand die daaraan kennelijk gelijkwaardig is in het licht van de beschermde belangen. De Vlaamse Regering kan hiervoor nadere regels bepalen.
De overtreder kan niet worden verplicht tot feitelijk herstel in de mate waarin:
1° het niet realiseerbaar is;
2° het kennelijk onevenredig is met de in concreto vastgestelde publieke verliezen;
3° het kennelijk onevenredige schade toebrengt aan de belangen van de overtreder of derden.
```

### flemish-enforcement-framework-decree-2023-codex p-7476566b494b75eea4d0a9f3 (cited by lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f)

```text
§3. Herstel bij financieel equivalent als vermeld in paragraaf 1, gebeurt door een bedrag te betalen dat gelijk is aan de monetaire waardering van de publieke schade die feitelijk onhersteld zal blijven. De Vlaamse Regering kan hiervoor nadere regels bepalen, met inbegrip van het vaststellen van forfaitaire bedragen. In dat laatste geval past de rechtbank of de herstelinstantie de vastgestelde bedragen toe, tenzij een vermindering of vermeerdering noodzakelijk is om een kennelijke wanverhouding met de concrete publieke schade te voorkomen.
```

### flemish-enforcement-framework-decree-2023-codex p-0974e224fec88c0b4852769d (context by lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f)

```text
§4. Naast het herstel van de publieke schade kunnen inperkende maatregelen worden opgelegd, wanneer en voor zolang dat nodig is om het bevolen herstel veilig te stellen.
```

### flemish-enforcement-framework-decree-2023-codex p-dc8b8d496ea158e47c1ab033 (context by lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f)

```text
De Raad van State oordeelt met volle rechtsmacht over het beroep tegen de beslissing tot volledige of gedeeltelijke verwerping van het bezwaar, vermeld in artikel 44, §2, tweede lid. Het beroep schorst de beslissing.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister.
```

### flemish-enforcement-framework-decree-2023-codex p-cf6e9af1e8ed514dacfd30c8 (cited by lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f)

```text
Overtreders die hebben bijgedragen tot publieke schade door hun betrokkenheid bij het misdrijf, de inbreuk of de normschending, zijn hoofdelijk tot het herstel verplicht van deze publieke schade. Ze zijn verplicht inperkende maatregelen te nemen zodra het optreden van publieke verliezen of de toename daarvan waarschijnlijk is.
Overtreders dragen alle kosten die verbonden zijn aan het herstel of het vermijden van de publieke schade, met inbegrip van de kosten die gemaakt zijn door herstelinstanties om de vereiste herstel- of inperkende maatregelen te bepalen.
```

### flemish-enforcement-framework-decree-2023-codex p-1de62c97b0c9aced89b8ee8f (context by lk-59b78cb2-e3dc-435a-b53e-6259366f6c2f)

```text
§1. De publieke schade wordt integraal hersteld. Het herstel van publieke schade gebeurt feitelijk, of, in zoverre dit niet mogelijk is, bij financieel equivalent.
```

### flemish-enforcement-framework-decree-2023 p-a3fa625b5adaa7e367f7bc7c (cited by lk-5faa884e-44fa-46be-b28c-98c3108fdf51)

```text
Art. 2. In dit decreet wordt verstaan onder:
1° administratieve regularisatie: zich in regel stellen door te voldoen aan een administratieve verplichting;
2° algemene verordening gegevensbescherming: verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming);
3° beboetingsinstantie: de personeelsleden of de entiteiten van de Vlaamse overheid die binnen hetzelfde beleidsdomein of voor dezelfde regelgeving door de Vlaamse Regering belast zijn met de bestuurlijke vervolging en sanctionering van bepaalde misdrijven of inbreuken;
4° bestuurlijke beveiligingsbeslissing: het besluit van de toezichthouder of de herstelinstantie waarin wordt beslist over het opleggen van beveiligingsmaatregelen;
5° bestuurlijke herstelbeslissing: het besluit van de herstelinstantie, waarin wordt beslist over het opleggen van publieke herstelmaatregelen;
6° bestuurlijke sanctie: een sanctie, andere dan een tuchtsanctie, die gericht is op leedtoevoeging en die in eerste instantie opgelegd wordt door een bestuur;
7° bestuurlijk sanctiedossier: het dossier dat door de beboetingsinstantie wordt samengesteld met het oog op de bestuurlijke vervolging van daartoe geïdentificeerde personen;
8° bestuurlijk sepot: de voorlopige en herroepbare beslissing van de beboetingsinstantie om geen bestuurlijke vervolging in te stellen;
9° beveiligde zending: een van de volgende betekeningswijzen:
a) een elektronisch aangetekende zending;
b) een aangetekende brief;
c) een afgifte tegen ontvangstbewijs;
d) een betekening door een gerechtsdeurwaarder;
e) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° beveiligingsmaatregelen: de inperkende maatregelen of maatregelen die moeten voorkomen dat misdrijven, inbreuken of normschendingen worden gepleegd of voortgezet;
11° elektronisch aangetekende zending: de verzending van gegevens via elektronische middelen. Die verzending verschaft bewijs ten aanzien van het hanteren van de verzonden gegevens, met inbegrip van bewijs van het verzenden en ontvangen van de gegevens. Ze beschermt verzonden gegevens tegen het risico van verlies, diefstal, beschadiging of onbevoegde wijzigingen;
12° gedraging: handelen of nalaten te handelen;
13° Handhavingscollege: het Vlaams bestuursrechtscollege, vermeld in artikel 2, 1°, a), van het decreet van 4 april 2014 betreffende de organisatie en de rechtspleging van sommige Vlaamse bestuursrechtscolleges;
14° hersteldossier: het dossier dat door de herstelinstantie wordt samengesteld met het oog op de beoordeling of publieke herstelmaatregelen moeten worden opgelegd aan daartoe geïdentificeerde personen;
```

### flemish-enforcement-framework-decree-2023 p-dfc0b2670b5c819439c0e348 (context by lk-5faa884e-44fa-46be-b28c-98c3108fdf51)

```text
Artikel 1. Dit decreet, aan te halen als Kaderdecreet Vlaamse Handhaving, regelt een gemeenschaps- en gewestaangelegenheid.
```

### flemish-enforcement-framework-decree-2023-codex p-41cdbbf4542114e70cf6eb23 (context by lk-5faa884e-44fa-46be-b28c-98c3108fdf51)

```text
In afwijking van artikel 55, 68 en 74 oordeelt het Handhavingscollege met volle rechtsmacht over de beroepen tegen de beslissingen, vermeld in die artikelen.
De betrokkene stelt het beroep bij het Handhavingscollege tegen de administratieve eindbeslissing over het bestuurlijk herstel in binnen een vervaltermijn van vijfenveertig dagen vanaf de kennisgeving van de beslissing.
Elke belanghebbende stelt het beroep bij het Handhavingscollege tegen de bestuurlijke beveiligingsbeslissing in binnen een vervaltermijn van vijfenveertig dagen vanaf de kennisgeving van de bestuurlijke beveiligingsbeslissing, of vanaf de kennisgeving van de bekrachtigingsbeslissing, vermeld in artikel 67, §2.
Derden die in hun rechtmatige belangen worden geschaad door bestuurlijke herstelbeslissingen, bestuurlijke beveiligingsbeslissingen of herstelschikkingen, kunnen daartegen een beroep instellen bij het Handhavingscollege binnen een vervaltermijn van vijfenveertig dagen nadat ze er kennis van hebben kunnen nemen.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft het Handhavingscollege toegang tot het bestuurlijk sanctieregister, vermeld in artikel 77.
```

### flemish-enforcement-framework-decree-2023 p-dec71f1242d7485d1a35855b (context by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee)

```text
Art. 102/2. [1 In afwijking van artikel 55, 68 en 74 oordeelt het Handhavingscollege met volle rechtsmacht over de beroepen tegen de beslissingen, vermeld in die artikelen.
De betrokkene stelt het beroep bij het Handhavingscollege tegen de administratieve eindbeslissing over het bestuurlijk herstel in binnen een vervaltermijn van vijfenveertig dagen vanaf de kennisgeving van de beslissing.
Elke belanghebbende stelt het beroep bij het Handhavingscollege tegen de bestuurlijke beveiligingsbeslissing in binnen een vervaltermijn van vijfenveertig dagen vanaf de kennisgeving van de bestuurlijke beveiligingsbeslissing, of vanaf de kennisgeving van de bekrachtigingsbeslissing, vermeld in artikel 67, § 2.
Derden die in hun rechtmatige belangen worden geschaad door bestuurlijke herstelbeslissingen, bestuurlijke beveiligingsbeslissingen of herstelschikkingen, kunnen daartegen een beroep instellen bij het Handhavingscollege binnen een vervaltermijn van vijfenveertig dagen nadat ze er kennis van hebben kunnen nemen.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft het Handhavingscollege toegang tot het bestuurlijk sanctieregister, vermeld in artikel 77. ]1
----------
(1)<Ingevoegd bij DVR 2025-12-12/26, art. 14, 004; Inwerkingtreding : 25-01-2026>
HOOFDSTUK 11. - Aan dit decreet eigen straffen en sancties
```

### flemish-enforcement-framework-decree-2023 p-125400aaff108ac588310d42 (cited by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee)

```text
Art. 103. Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving, zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan. Als die geheimhoudingsplicht bewust wordt genegeerd, wordt dat gestraft met een gevangenisstraf van een jaar tot drie jaar en een geldboete van 100 euro tot 1000 euro of met een van die straffen alleen.
In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties.
```

### flemish-enforcement-framework-decree-2023 p-bec001bd0351034ff2d3ed40 (cited by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 103 TOEKOMSTIG RECHT.
Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving, zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan. Als die geheimhoudingsplicht bewust wordt genegeerd, wordt dat gestraft met een [1 straf van niveau 2. In afwijking van artikel 52 van het Strafwetboek bedraagt de maximale geldboete 8000 euro]1.
In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties.
----------
(1)<DVR 2026-06-05/07, art. 85, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-fa7723ef1ea9db8565432c76 (cited by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 104. Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een geldboete van 250 tot 250.000 euro.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld in artikel 284 tot en met 288 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
```

### flemish-enforcement-framework-decree-2023 p-a16c32852eed0d0c7bb4d2af (cited by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0, lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
Art. 59. § 1. Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist, bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht.
Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48.
§ 2. Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd, sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen.
In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep.
De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd.
§ 3. Een publieke herstel- en beveiligingsmaatregel opleggen doet geen afbreuk aan de mogelijkheid die aan een bevoegde autoriteit geboden wordt door Vlaamse regelgeving om een bestuurlijke beslissing van schorsing of intrekking van een verleende toestemming, erkenning of vergunning te nemen.
Afdeling 6. - Herstelschikking
```

### flemish-enforcement-framework-decree-2023 p-fa2b8a9d6214ac207c3e5925 (cited by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0, lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
Art. 60. De herstelinstantie kan onder de volgende voorwaarden met overtreders of andere belanghebbenden een herstelschikking aangaan die gericht is op het vrijwillige herstel van publieke schade:
1° het afgesproken herstel is in overeenstemming met de bepalingen van artikel 48 en is hoofdelijk uit te voeren door de personen met wie de herstelschikking wordt gesloten, onverminderd artikel 61, eerste lid, 6° ;
2° de personen met wie de herstelschikking gesloten wordt, beschikken over de nodige zakelijke en andere rechten om het afgesproken herstel te kunnen uitvoeren;
3° de herstelschikking doet geen afbreuk aan het gezag van gewijsde van overeenkomstig dit decreet tussengekomen rechterlijke beslissingen;
4° de herstelschikking voorziet in een herstel- en betalingstermijn die gefaseerd is als dat nodig is;
5° de herstelschikking stelt een bij miskenning van de gemaakte afspraken te verbeuren dwangsom vast, hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding. De dwangsom wordt verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat de dwangsom betrekking kan hebben op de betaling van geldsommen;
6° de herstelschikking voorziet in de mogelijkheid tot bestuursdwang bij miskenning van de gemaakte afspraken, tenzij dat niet mogelijk of zinvol is gelet op de te herstellen schade.
```

### flemish-enforcement-framework-decree-2023 p-cf61e08737ea5f6689dd2cbe (cited by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41)

```text
Art. 61. In de herstelschikking kan de herstelinstantie al de volgende beslissingen nemen:
1° feitelijk herstel toestaan door het realiseren van een met de referentietoestand gelijkwaardige toestand, die aangepast is aan het project dat de personen, vermeld in artikel 60, eerste lid, 2°, willen realiseren;
2° een korting van maximaal 50% toestaan op het herstel bij financieel equivalent dat conform artikel 48 is verschuldigd;
3° bepalen dat premies, subsidies en andere vormen van steun die aan partijen bij de herstelschikking, andere dan overtreders, worden uitgekeerd voor werken en diensten die binnen de herstelplicht vallen, ten dele niet zullen worden teruggevorderd van de overtreders, met een maximum van 50%;
4° bepalen dat de overtreder voor de uitvoering van werken en diensten die binnen zijn herstelplicht vallen, toch deels in aanmerking kan komen voor premies, subsidies en andere vormen van steun die conform de normale regels te verkrijgen zijn, met een maximum van 50%;
5° toestaan dat in een andere zekerheidsstelling wordt voorzien dan de wettelijke hypotheek, vermeld in artikel 71, § 3;
6° de herstelplicht verdelen onder de personen met wie de herstelschikking wordt gesloten, of sommige personen daarvan vrijstellen.
De voordelen, vermeld in het eerste lid, 2° tot en met 6°, gelden alleen voor de personen die tot de herstelschikking zijn toegetreden.
```

### flemish-enforcement-framework-decree-2023 p-02aec9e7e2ea257c2fdd7422 (cited by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41)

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

### flemish-enforcement-framework-decree-2023 p-ac48b72c1e4f465ab5f1dd4d (context by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41)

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

### flemish-enforcement-framework-decree-2023-codex p-a408ffa0ab2c7b1f8309b3e0 (cited by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41)

```text
In de herstelschikking kan de herstelinstantie al de volgende beslissingen nemen:
1° feitelijk herstel toestaan door het realiseren van een met de referentietoestand gelijkwaardige toestand, die aangepast is aan het project dat de personen, vermeld in artikel 60, eerste lid, 2°, willen realiseren;
2° een korting van maximaal 50% toestaan op het herstel bij financieel equivalent dat conform artikel 48 is verschuldigd;
3° bepalen dat premies, subsidies en andere vormen van steun die aan partijen bij de herstelschikking, andere dan overtreders, worden uitgekeerd voor werken en diensten die binnen de herstelplicht vallen, ten dele niet zullen worden teruggevorderd van de overtreders, met een maximum van 50%;
4° bepalen dat de overtreder voor de uitvoering van werken en diensten die binnen zijn herstelplicht vallen, toch deels in aanmerking kan komen voor premies, subsidies en andere vormen van steun die conform de normale regels te verkrijgen zijn, met een maximum van 50%;
5° toestaan dat in een andere zekerheidsstelling wordt voorzien dan de wettelijke hypotheek, vermeld in artikel 71, §3;
6° de herstelplicht verdelen onder de personen met wie de herstelschikking wordt gesloten, of sommige personen daarvan vrijstellen.
De voordelen, vermeld in het eerste lid, 2° tot en met 6°, gelden alleen voor de personen die tot de herstelschikking zijn toegetreden.
```

### flemish-enforcement-framework-decree-2023-codex p-ebb9373f791752ee191b1ecd (cited by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41)

```text
§1. De herstelschikkingen die gesloten zijn met herstelinstanties die tot de Vlaamse overheid behoren, hebben pas rechtsgevolgen:
1° nadat ze zijn bekrachtigd door het personeelslid of de instantie van de Vlaam­se overheid die de Vlaamse Regering aanwijst;
2° nadat ze zijn opgenomen in een akte die voldoet aan de vereisten van de wet van 25 Ventôse jaar XI op het notarisambt, en op dezelfde wijze uitvoerbaar is. De voormelde akte kan pas worden verleden als de instrumenterende amb­tenaar daarvoor de toestemming heeft verkregen van het personeelslid of de instantie, vermeld in punt 1°.
Als de herstelschikking voorziet in de voordelen, vermeld in artikel 61, eerste lid, 3° en 4°, verzoekt het personeelslid of de instantie, vermeld in het eerste lid, 1°, de leidend ambtenaar van de entiteit die instaat voor de uitbetaling van de premie of subsidie om goedkeuring.
Deze paragraaf is niet van toepassing als de herstelschikking wordt geslo­ten met een lid van de Vlaamse Regering die optreedt in de hoedanigheid van bevoegde herstelinstantie.
```

### flemish-enforcement-framework-decree-2023-codex p-9ce741cc68e0330fbc0e610b (context by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41)

```text
§ 2. De Vlaamse Regering kan onder voorwaarden die ze bepaalt, aan herstelin­stanties die niet tot de Vlaamse overheid behoren, de bevoegdheid verlenen om herstelschikkingen te sluiten als vermeld in paragraaf 1.
```

### flemish-enforcement-framework-decree-2023-codex p-19273ba75e908ab8f13d4061 (cited by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41)

```text
§3. De kosten voor de opmaak, registratie en overschrijving van de authentieke akte of bekrachtigde herstelschikking vallen ten laste van de personen met wie de herstelschikking is aangegaan.
Het herstel dat in de herstelschikking is afgesproken, is hoofdelijk uit te voe­ren door de personen met wie de herstelschikking wordt aangegaan, behoudens andersluidende afspraken met toepassing van artikel 61, eerste lid, 6°.
```

### flemish-enforcement-framework-decree-2023-codex p-bfa4e1cfa8bb4ea0dd321576 (context by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41)

```text
Een bestuurlijk opgelegde publieke beveiligingsmaatregel kan op elk moment worden opgeheven of gewijzigd door een bevoegde toezichthouder of herstelinstantie van hetzelfde bestuursniveau als de toezichthouder of herstelinstantie die ze heeft opgelegd of bekrachtigd. Een bestuurlijk opgelegde publieke beveiligingsmaatregel wordt onmiddellijk opgeheven of gewijzigd als ze niet langer noodzakelijk of actueel is, of niet langer beantwoordt aan de vereisten, vermeld in artikel 63.
Publieke herstelbeslissingen die regelmatig zijn opgelegd na de tussenkomst van een bestuurlijk beveiligingsbevel, heffen dat bevel op in de mate waarin ze er strijdig mee zijn.
```

### flemish-enforcement-framework-decree-2023-codex p-bf4f62768b9fd35662cb40c0 (context by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41, lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
§3. Een publieke herstel- en beveiligingsmaatregel opleggen doet geen afbreuk aan de mogelijkheid die aan een bevoegde autoriteit geboden wordt door Vlaamse regelgeving om een bestuurlijke beslissing van schorsing of intrekking van een verleende toestemming, erkenning of vergunning te nemen.
```

### flemish-enforcement-framework-decree-2023-codex p-2becedc61ed08890bfcf6186 (cited by lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41)

```text
De herstelinstantie kan onder de volgende voorwaarden met overtreders of andere belanghebbenden een herstelschikking aangaan die gericht is op het vrijwillige herstel van publieke schade:
1° het afgesproken herstel is in overeenstemming met de bepalingen van artikel 48 en is hoofdelijk uit te voeren door de personen met wie de herstelschikking wordt gesloten, onverminderd artikel 61, eerste lid, 6°;
2° de personen met wie de herstelschikking gesloten wordt, beschikken over de nodige zakelijke en andere rechten om het afgesproken herstel te kunnen uitvoeren;
3° de herstelschikking doet geen afbreuk aan het gezag van gewijsde van overeenkomstig dit decreet tussengekomen rechterlijke beslissingen;
4° de herstelschikking voorziet in een herstel- en betalingstermijn die gefaseerd is als dat nodig is;
5° de herstelschikking stelt een bij miskenning van de gemaakte afspraken te verbeuren dwangsom vast, hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding. De dwangsom wordt verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat de dwangsom betrekking kan hebben op de betaling van geldsommen;
6° de herstelschikking voorziet in de mogelijkheid tot bestuursdwang bij miskenning van de gemaakte afspraken, tenzij dat niet mogelijk of zinvol is gelet op de te herstellen schade.
```

### flemish-enforcement-framework-decree-2023 p-b27c16bd5de80890e64b7e0b (context by lk-78a2daf9-fe94-4cc2-a977-91b88fc2759d)

```text
Art. 11. Binnen de termijn die toezichthouders bepalen, verleent iedereen aan toezichthouders alle medewerking die redelijkerwijze kan worden gevraagd bij de uitoefening van hun toezichtrechten. Toezichthouders hebben het recht om inlichtingen te vorderen van iedere persoon of instantie die betrokken is bij of kennis heeft of kan hebben van de feiten die worden gecontroleerd.
Toezichtrechten kunnen in het kader van toezicht nooit worden afgedwongen met geweld of enige andere dwang op de persoon.
Bij de uitoefening van hun opdrachten kunnen toezichthouders de bijstand vorderen van al de volgende actoren:
1° de lokale en federale politie;
2° deskundigen;
3° andere personen die daarvoor door de toezichthouder zijn aangewezen.
```

### flemish-enforcement-framework-decree-2023 p-1d3f4089f3b7895d549a4867 (context by lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0, lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
Art. 58. De herstelinstantie kan beslissen tot een gezamenlijke procedure tegen verschillende vermoedelijke overtreders met herstelplicht voor dezelfde publieke schade. De voormelde gezamenlijke procedure heeft al de volgende gevolgen:
1° het voornemen, vermeld in artikel 53, § 1, wordt op hetzelfde ogenblik bekendgemaakt aan alle betrokkenen;
2° de hoorzittingen, vermeld in artikel 53, § 2, eerste lid, 4°, worden gezamenlijk gehouden als dat mogelijk is;
3° over alle betrokkenen wordt beslist in één akte.
Afdeling 5. - Samenloop op het vlak van herstel
```

### flemish-enforcement-framework-decree-2023 p-8177cbe351a6b0cab8c83731 (context by lk-985eb8df-b990-45f4-bae2-3115fb103f81)

```text
Art. 21. Toezichthouders kunnen verdachten en getuigen van misdrijven en inbreuken verhoren. Onverminderd het tweede lid, wordt het verhoor afgenomen volgens de regels die gelden in strafzaken.
Het verhoor, vermeld in het eerste lid, kan worden afgenomen door middel van een videoconferentie in plaats van door verschijning in de persoon, wanneer voldaan is aan de volgende voorwaarden:
1° zowel de toezichthouder die het verhoor afneemt, de persoon die wordt verhoord als de advocaat die hem desgevallend tijdens het verhoor bijstaat bevestigen hun akkoord met het verhoor via een videoconferentie en de opname ervan;
2° de videoconferentie en de opname ervan gebeurt via een platform dat voorziet in de vereiste technische en organisatorische beveiliging;
3° de toezichthouder stelt van het verhoor een proces-verbaal op waarin hij de belangrijkste elementen van het onderhoud vermeldt;
4° de opname wordt bewaard in het digitaal klassement, vermeld in artikel 4 van dit decreet, en is in het digitaal klassement raadpleegbaar onder dezelfde voorwaarden als het proces-verbaal, vermeld in punt 3°, waarvan het geacht wordt deel van uit te maken.
```

### flemish-enforcement-framework-decree-2023 p-6f5fd08263a1f812d70d86de (cited by lk-985eb8df-b990-45f4-bae2-3115fb103f81)

```text
Art. 22. § 1. Op uitdrukkelijk en gemotiveerd verzoek van de toezichthouder die de Vlaamse Regering daarvoor aanwijst, kan de politierechter een visitatie toestaan, die het mogelijk maakt om zich met behulp van de politiediensten en zo nodig met braak toegang te verschaffen tot de plaatsen, vermeld in artikel 18 van dit decreet, en bewijzen in zekerheid te stellen als vermeld in artikel 17 van dit decreet. Artikel 44 van de wet op het politieambt van 5 augustus 1992 is van toepassing.
De politierechter motiveert de machtiging, vermeld in het eerste lid, en vermeldt minstens al de volgende elementen:
1° de te bezoeken plaats;
2° het onderzoek waarin de visitatie kadert;
3° de toezichthouders die de machtiging kunnen gebruiken;
4° de geldigheidsduur van de machtiging, die niet langer mag zijn dan één maand.
De politierechter verleent alleen een machtiging als vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:
1° er zijn voldoende aanwijzingen dat op de te doorzoeken plaats bewijselementen kunnen worden aangetroffen van een misdrijf of een inbreuk die binnen de opsporingsbevoegdheid valt van de toezichthouder die om de machtiging verzoekt;
2° de visitatie is noodzakelijk om het bewijs te leveren van het misdrijf of de inbreuk;
3° de visitatie is proportioneel in het licht van de ernst van het misdrijf of de inbreuk;
4° de maximale bestuurlijke geldboete waarmee de inbreuk of het misdrijf kan worden gesanctioneerd, is hoger dan 5000 euro.
§ 2. De toezichthouder toont onmiddellijk de machtiging die voor de visitatie verleend is.
De visitatie mag alleen plaatsvinden tussen 5 en 21 uur, tenzij de rechter op gemotiveerd verzoek van de toezichthouder, vermeld in paragraaf 1, de visitatie ook buiten die uren heeft toegestaan.
Het doorzoeken van de plaats, met inbegrip van de daar aanwezige informaticasystemen, is alleen toegelaten als de machtiging daarin uitdrukkelijk voorziet, met specifieke aanduiding van de bewijselementen waarnaar gezocht mag worden.
Op het doorzoeken van informaticasystemen zijn de in artikel 19 gestelde voorwaarden van toepassing.
Naar aanleiding van de visitatie wordt een volledige lijst van alle opsporingshandelingen die tijdens de visitatie zijn gesteld, in het proces-verbaal of verslag van vaststelling opgenomen dat naar aanleiding daarvan wordt opgesteld.
§ 3. Als de visitatie betrekking heeft op de lokalen aangewend voor beroepsdoeleinden van een advocaat of een geneesheer, op de woonplaats van of op informaticasystemen gebruikt door een advocaat of een geneesheer, kan zij enkel worden uitgeoefend in de aanwezigheid van:
1° de stafhouder of zijn afgevaardigde wanneer het onderzoek betrekking heeft op een advocaat;
2° een vertegenwoordiger van de provinciale orde van geneesheren wanneer het onderzoek betrekking heeft op een geneesheer.
Als de stafhouder of zijn afgevaardigde of de vertegenwoordiger van de provinciale orde van geneesheren van oordeel is dat tijdens de visitatie verzamelde gegevens onder het beroepsgeheim vallen, worden deze gegevens eerst voorgelegd aan de politierechter. De politierechter oordeelt, na de advocaat of geneesheer te hebben gehoord, of de gegevens verzameld werden binnen de voorwaarden van de machtiging en of zij noodzakelijk zijn om het bewijs te leveren van een misdrijf of een inbreuk. In bevestigend geval worden de gegevens opgenomen in of gevoegd bij het proces-verbaal of het verslag van vaststelling dat naar aanleiding van de visitatie wordt opgesteld. In het andere geval worden ze terugbezorgd aan de advocaat of de geneesheer.
```

### flemish-enforcement-framework-decree-2023 p-6400eb41d6cf35c269faad15 (context by lk-985eb8df-b990-45f4-bae2-3115fb103f81)

```text
Art. 23. Als de toezichthouders, vermeld in artikel 22, een persoon op heterdaad betrappen bij het plegen van misdrijven of inbreuken die tot hun opsporingsopdracht behoren en die gesanctioneerd kunnen worden met een maximale bestuurlijke geldboete die hoger is dan 5000 euro, kunnen ze onmiddellijk overgaan tot de betreding, vermeld in artikel 18, zonder dat daarvoor toestemming of machtiging is vereist en zonder beperking voor het uur van de betreding. De toezichthouders, vermeld in artikel 22, geven de persoon, vermeld in artikel 18, § 2, eerste lid, 1°, de verwittiging, vermeld in artikel 20, § 2, derde lid, zodra ze die persoon ontmoeten, en staken de betreding onmiddellijk nadat die persoon hen daarom verzocht heeft.
```

### flemish-enforcement-framework-decree-2023-codex p-81342879e078b8137a15584a (context by lk-985eb8df-b990-45f4-bae2-3115fb103f81)

```text
§1. Op uitdrukkelijk en gemotiveerd verzoek van de toezichthouder die de Vlaamse Regering daarvoor aanwijst, kan de politierechter een visitatie toestaan, die het mogelijk maakt om zich met behulp van de politiediensten en zo nodig met braak toegang te verschaffen tot de plaatsen, vermeld in artikel 18 van dit decreet, en bewijzen in zekerheid te stellen als vermeld in artikel 17 van dit decreet. Artikel 44 van de wet op het politieambt van 5 augustus 1992 is van toepassing.
De politierechter motiveert de machtiging, vermeld in het eerste lid, en vermeldt minstens al de volgende elementen:
1° de te bezoeken plaats;
2° het onderzoek waarin de visitatie kadert;
3° de toezichthouders die de machtiging kunnen gebruiken;
4° de geldigheidsduur van de machtiging, die niet langer mag zijn dan één maand.
De politierechter verleent alleen een machtiging als vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:
1° er zijn voldoende aanwijzingen dat op de te doorzoeken plaats bewijselementen kunnen worden aangetroffen van een misdrijf of een inbreuk die binnen de opsporingsbevoegdheid valt van de toezichthouder die om de machtiging verzoekt;
2° de visitatie is noodzakelijk om het bewijs te leveren van het misdrijf of de inbreuk;
3° de visitatie is proportioneel in het licht van de ernst van het misdrijf of de inbreuk;
4° de maximale bestuurlijke geldboete waarmee de inbreuk of het misdrijf kan worden gesanctioneerd, is hoger dan 5000 euro.
```

### flemish-enforcement-framework-decree-2023-codex p-4293a9e3aeb07f72be7cf8c0 (cited by lk-985eb8df-b990-45f4-bae2-3115fb103f81)

```text
§2. De toezichthouder toont onmiddellijk de machtiging die voor de visitatie verleend is.
De visitatie mag alleen plaatsvinden tussen 5 en 21 uur, tenzij de rechter op gemotiveerd verzoek van de toezichthouder, vermeld in paragraaf 1, de visitatie ook buiten die uren heeft toegestaan.
Het doorzoeken van de plaats, met inbegrip van de daar aanwezige informaticasystemen, is alleen toegelaten als de machtiging daarin uitdrukkelijk voorziet, met specifieke aanduiding van de bewijselementen waarnaar gezocht mag worden.
Op het doorzoeken van informaticasystemen zijn de in artikel 19 gestelde voorwaarden van toepassing.
Naar aanleiding van de visitatie wordt een volledige lijst van alle opsporingshandelingen die tijdens de visitatie zijn gesteld, in het proces-verbaal of verslag van vaststelling opgenomen dat naar aanleiding daarvan wordt opgesteld.
```

### flemish-enforcement-framework-decree-2023-codex p-2b8cab897f9ec45136294d95 (context by lk-985eb8df-b990-45f4-bae2-3115fb103f81)

```text
§3. Als de visitatie betrekking heeft op de lokalen aangewend voor beroepsdoeleinden van een advocaat of een geneesheer, op de woonplaats van of op informaticasystemen gebruikt door een advocaat of een geneesheer, kan zij enkel worden uitgeoefend in de aanwezigheid van:
1° de stafhouder of zijn afgevaardigde wanneer het onderzoek betrekking heeft op een advocaat;
2° een vertegenwoordiger van de provinciale orde van geneesheren wanneer het onderzoek betrekking heeft op een geneesheer.
Als de stafhouder of zijn afgevaardigde of de vertegenwoordiger van de provinciale orde van geneesheren van oordeel is dat tijdens de visitatie verzamelde gegevens onder het beroepsgeheim vallen, worden deze gegevens eerst voorgelegd aan de politierechter. De politierechter oordeelt, na de advocaat of geneesheer te hebben gehoord, of de gegevens verzameld werden binnen de voorwaarden van de machtiging en of zij noodzakelijk zijn om het bewijs te leveren van een misdrijf of een inbreuk. In bevestigend geval worden de gegevens opgenomen in of gevoegd bij het proces-verbaal of het verslag van vaststelling dat naar aanleiding van de visitatie wordt opgesteld. In het andere geval worden ze terugbezorgd aan de advocaat of de geneesheer.
```

### flemish-enforcement-framework-decree-2023-codex p-01f5ed32816bd788b6dd5a5f (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
§1. Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist, bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht.
Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48.
```

### flemish-enforcement-framework-decree-2023-codex p-f4c9967f12bc5cbefc9dedc0 (cited by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
§2. Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd, sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen.
In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep.
De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd.
```

### flemish-enforcement-framework-decree-2023 p-0aff648ac2c4bed28fdecf55 (context by lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7)

```text
Art. 39. § 1. Ten laatste bij de kennisgeving, bedoeld in artikel 40, kan de beboetingsinstantie aan de bestuurlijk te vervolgen persoon voorstellen een geldsom te betalen, die niet hoger mag zijn dan het maximum van de bestuurlijke geldboete die op grond van de in tijd, ruimte en materialiteit omschreven feiten kan worden opgelegd.
De geldsom, vermeld in het eerste lid, staat in verhouding tot de zwaarte van het misdrijf of de inbreuk, en houdt rekening met de daaruit verkregen vermogensvoordelen. Ze is betaalbaar binnen een termijn van ten minste vijftien dagen en ten hoogste drie maanden die de beboetingsinstantie bepaalt. Als bijzondere omstandigheden dat wettigen, kan de beboetingsinstantie die termijn verlengen op verzoek van de persoon aan wie het voorstel wordt gericht.
§ 2. Gedurende de betalingstermijn kan de vervolging niet worden opgestart voor de feiten waarop het voorstel betrekking heeft. De tijdige en integrale betaling van de voorgestelde geldsom maakt bestuurlijke vervolging definitief onmogelijk.
Het voorstel tot betaling van een geldsom vervalt van rechtswege:
1° als de geldsom niet tijdig en integraal wordt betaald;
2° bij het indienen van een schriftelijk verweer, bedoeld in artikel 40, § 2, eerste lid, 1°, of een vraag om mondeling te worden gehoord, bedoeld in artikel 40, § 2, eerste lid, 4°.
Het voorstel en de beslissing tot verlenging stuiten de verjaring, vermeld in artikel 35, 2°, als ze worden gedaan binnen de oorspronkelijke verjaringstermijn. Tijdens de betalingstermijn blijft de verjaring geschorst.
Afdeling 3. - De gewone bestuurlijke sanctieprocedure
```

### flemish-enforcement-framework-decree-2023 p-0402eee0215c1255f73822b1 (cited by lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7)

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

### flemish-enforcement-framework-decree-2023 p-feaccd121728408e497a0aa1 (context by lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7)

```text
Art. 41. De beboetingsinstantie beslist binnen honderdtachtig dagen na de kennisgeving, vermeld in artikel 40, § 1, en brengt de vervolgde persoon en, in voorkomend geval, de onderneming, vermeld in artikel 27, § 3, op de hoogte van haar sanctiebeslissing.
De sanctiebeslissing vermeldt de motieven waarop ze gegrond is, en in voorkomend geval de sancties die worden opgelegd, en de manier waarop verschuldigde bedragen moeten worden voldaan.
In de mate waarin niet wordt beslist tot verbeurdverklaring, beslist de beboetingsinstantie tot opheffing van het bestuurlijk beslag en wederinbezitstelling.
```

### flemish-enforcement-framework-decree-2023-codex p-49ff99ce6ff8c0efbebc38a6 (context by lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7)

```text
§2. De kennisgeving, vermeld in paragraaf 1, bevat een beknopte beschrijving van de feiten en de juridische grondslag waarop de vervolging gebaseerd is. Naast de voormelde elementen, vermeldt de kennisgeving ook al de volgende informatie:
1° de mogelijkheid om binnen een termijn van dertig dagen na de kennisgeving een schriftelijk verweer mee te delen;
2° de noodzakelijke gegevens voor de digitale toegang tot het bestuurlijk sanctiedossier;
3° de mogelijkheid om het bestuurlijk sanctiedossier in te zien op het adres van de beboetingsinstantie;
4° de mogelijkheid om mondeling te worden gehoord, als dat wordt gevraagd binnen een termijn van dertig dagen na de kennisgeving;
5° de mogelijkheid om zich tijdens de hoorzitting te laten bijstaan door een raadsman naar keuze.
Als de digitale toegang tot het bestuurlijk sanctiedossier niet kan worden verzekerd, wordt een volledige kopie van het bestuurlijk sanctiedossier toegevoegd aan de kennisgeving, vermeld in het eerste lid, behalve als dat binnen de grenzen van het redelijke onmogelijk is. In dat laatste geval bevat de kennisgeving een motivering van de onmogelijkheid.
Aan de vraag om het bestuurlijk sanctiedossier in te zien, vermeld in het eerste lid, 3°, kan de beboetingsinstantie op alternatieve wijze voldoen door een volledige kopie van het bestuurlijk sanctiedossier aan de betrokkene te bezorgen.
```

### flemish-enforcement-framework-decree-2023-codex p-c160b3715e5b1a2bed8bbfde (cited by lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7)

```text
§3. Het mondeling horen, vermeld in paragraaf 2, eerste lid, 4°, kan plaatsvinden door verschijning in persoon of door middel van een videoconferentie. In hun vraag om mondeling gehoord te worden, drukken de betrokkenen hun voorkeur uit. Er wordt altijd gehoord door verschijning in persoon als de beboetingsinstantie dat noodzakelijk acht.
De videoconferentie, vermeld in het eerste lid, gebeurt door middel van een platform dat voorziet in de nodige technische en organisatorische beveiliging. De hoorzitting wordt enkel opgenomen als de aanwezigen zich hiermee akkoord verklaren. De opname wordt bewaard in het in het digitaal klassement, vermeld in artikel 4 van dit decreet, en daar toegevoegd aan het bestuurlijk sanctiedossier, vermeld in paragraaf 2, eerste lid, 2°.
De beboetingsinstantie kan een vertegenwoordiger aanwijzen om de betrokkenen te horen. In dat geval stelt de vertegenwoordiger voor de beboetingsinstantie een verslag op van de hoorzitting, tenzij de opname ervan conform het tweede lid werd toegevoegd aan het bestuurlijk sanctiedossier.
```

### flemish-enforcement-framework-decree-2023-codex p-4baffc1566149deceb798452 (context by lk-a0ce1f03-a664-4254-b8e1-29f54c81d0d7)

```text
§4. Als de beboetingsinstantie in de loop van de procedure kennis krijgt van feiten die bepalend zijn voor de beoordeling van het bestuurlijk sanctiedossier en die feiten niet zijn opgenomen in het bestuurlijk sanctiedossier of die feiten nader onderzoek behoeven, laat de beboetingsinstantie de nodige opsporingshandelingen stellen om het dossier te vervolledigen. De beboetingsinstantie brengt de vervolgde persoon en, in voorkomend geval, de onderneming, vermeld in artikel 27, §3, met een beveiligde zending op de hoogte dat stukken zijn toegevoegd aan het bestuurlijk sanctiedossier, en stelt hen in de gelegenheid een schriftelijk verweer te voeren binnen een vervaltermijn van dertig dagen na die kennisgeving.
```

### flemish-enforcement-framework-decree-2023 p-34014c8c6d0b77ce56373867 (context by lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d)

```text
Art. 52 TOEKOMSTIG RECHT.
De herstelinstantie kan aan overtreders met een herstelplicht publieke herstelmaatregelen opleggen, zo nodig aangevuld met inperkende maatregelen en de betaling van kosten om de vereiste maatregelen te bepalen. Dat gebeurt via een bestuurlijke herstelbeslissing in de vorm van bestuursdwang of een bestuurlijk herstelbevel.
Bestuursdwang laat de herstelinstantie toe om onmiddellijk tot de ambtshalve uitvoering van de publieke herstelmaatregel over te gaan, in de plaats en op kosten van de overtreder. Tot bestuursdwang wordt buiten de context van een bestuurlijk herstelbevel alleen besloten als het herstel van de publieke schade, door de urgentie die er mee gepaard gaat of de specifieke aard daarvan, niet kan worden overgelaten aan de herstelplichtige, en alleen door de herstelinstantie zelf kan worden gerealiseerd.
In een bestuurlijk herstelbevel wordt aan de overtreder een hersteltermijn toegekend om de opgelegde publieke herstelmaatregel zelf uit te voeren en om daarvan het bewijs te leveren. [1 De Vlaamse Regering kan een maximale hersteltermijn bepalen.]1 De overschrijding van de voormelde termijn geeft aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
Een bestuurlijk herstelbevel waarin tot een dwangsom wordt beslist als vermeld in het derde lid, vermeldt het bedrag van de dwangsom, en of de dwangsom hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding wordt vastgesteld. De dwangsom kan worden verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat ze betrekking kan hebben op de betaling van geldsommen.
----------
(1)<DVR 2026-06-05/07, art. 75, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-34e9f9ee02e213695d446180 (cited by lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d)

```text
Art. 53. § 1. Als de herstelinstantie publieke herstelmaatregelen, al dan niet aangevuld met inperkende maatregelen en de betaling van kosten voor het bepalen van die maatregelen, bestuurlijk wil opleggen aan een vermoedelijke overtreder met herstelplicht, brengt ze de betrokkene daarvan met een beveiligde zending op de hoogte.
§ 2. De kennisgeving, vermeld in paragraaf 1, bevat een beknopte beschrijving van de feiten en de juridische grondslag van het voornemen om publieke herstelmaatregelen op te leggen. Naast de voormelde elementen vermeldt de kennisgeving ook al de volgende informatie:
1° de mogelijkheid om binnen een termijn van dertig dagen na de kennisgeving een schriftelijk verweer mee te delen;
2° de noodzakelijke gegevens voor de digitale toegang tot het hersteldossier;
3° de mogelijkheid om het hersteldossier in te zien op het adres van de herstelinstantie;
4° de mogelijkheid om mondeling te worden gehoord, als dat met een beveiligde zending wordt gevraagd binnen een termijn van dertig dagen na de kennisgeving;
5° de mogelijkheid om zich tijdens de hoorzitting te laten bijstaan door een raadsman naar keuze.
Als de digitale toegang tot het hersteldossier niet kan worden verzekerd, wordt een volledige kopie van het hersteldossier toegevoegd aan de kennisgeving, vermeld in het eerste lid, behalve als dat binnen de grenzen van het redelijke onmogelijk is. In dat laatste geval bevat de kennisgeving een motivering van de onmogelijkheid.
Aan de vraag om het hersteldossier in te zien, vermeld in het eerste lid, 3°, kan de herstelinstantie op alternatieve wijze voldoen door een volledige kopie van het hersteldossier aan de betrokkene te bezorgen.
§ 3. Het mondeling horen, vermeld in paragraaf 2, eerste lid, 4°, kan plaatsvinden door verschijning in persoon of door middel van een videoconferentie. In hun vraag om mondeling gehoord te worden, drukken de betrokkenen hun voorkeur uit. Er wordt altijd gehoord door verschijning in persoon als de herstelinstantie dat noodzakelijk acht.
De videoconferentie, vermeld in het eerste lid, gebeurt door middel van een platform dat voorziet in de nodige technische en organisatorische beveiliging. De hoorzitting wordt enkel opgenomen als de aanwezigen zich hiermee akkoord verklaren. De opname wordt bewaard in het in het digitaal klassement, vermeld in artikel 4 van dit decreet, en daar toegevoegd aan het hersteldossier, vermeld in paragraaf 2, eerste lid, 3°.
De herstelinstantie kan een vertegenwoordiger aanwijzen om de betrokkenen te horen. In dat geval stelt de vertegenwoordiger een verslag op van de hoorzitting voor de herstelinstantie, tenzij de opname ervan conform het tweede lid werd toegevoegd aan het hersteldossier.
```

### flemish-enforcement-framework-decree-2023 p-a9b494fad29ea6464730c396 (cited by lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d)

```text
Art. 54. De herstelinstantie beslist binnen honderdtachtig dagen na de kennisgeving, vermeld in artikel 53, § 1, en brengt de betrokkene op de hoogte van haar beslissing.
Naast de motieven waarop ze gegrond is, vermeldt de beslissing in het voorkomend geval:
1° de maatregelen die worden opgelegd;
2° de te betalen kosten om de maatregelen te bepalen die worden opgelegd;
3° de toepasselijke hersteltermijnen, gefaseerd waar nodig;
4° de beroepsmogelijkheden;
5° de manier waarop verschuldigde bedragen moeten worden voldaan.
```

### flemish-enforcement-framework-decree-2023 p-e06bd1ad32cf94f8da1b7434 (context by lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d)

```text
Art. 55.[1 De Raad van State oordeelt met volle rechtsmacht over het beroep tegen de administratieve eindbeslissing over het bestuurlijk herstel.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister ]1.
----------
(1)<DVR 2025-12-12/26, art. 8, 004; Inwerkingtreding : 25-01-2026>
Afdeling 3. - Gerechtelijke herstelprocedure
```

### flemish-enforcement-framework-decree-2023-codex p-8e0cdaa2bb9a12989b7a963e (context by lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d)

```text
§2. De kennisgeving, vermeld in paragraaf 1, bevat een beknopte beschrijving van de feiten en de juridische grondslag van het voornemen om publieke herstelmaatregelen op te leggen. Naast de voormelde elementen vermeldt de kennisgeving ook al de volgende informatie:
1° de mogelijkheid om binnen een termijn van dertig dagen na de kennisgeving een schriftelijk verweer mee te delen;
2° de noodzakelijke gegevens voor de digitale toegang tot het hersteldossier;
3° de mogelijkheid om het hersteldossier in te zien op het adres van de herstelinstantie;
4° de mogelijkheid om mondeling te worden gehoord, als dat met een beveiligde zending wordt gevraagd binnen een termijn van dertig dagen na de kennisgeving;
5° de mogelijkheid om zich tijdens de hoorzitting te laten bijstaan door een raadsman naar keuze.
Als de digitale toegang tot het hersteldossier niet kan worden verzekerd, wordt een volledige kopie van het hersteldossier toegevoegd aan de kennisgeving, vermeld in het eerste lid, behalve als dat binnen de grenzen van het redelijke onmogelijk is. In dat laatste geval bevat de kennisgeving een motivering van de onmogelijkheid.
Aan de vraag om het hersteldossier in te zien, vermeld in het eerste lid, 3°, kan de herstelinstantie op alternatieve wijze voldoen door een volledige kopie van het hersteldossier aan de betrokkene te bezorgen.
```

### flemish-enforcement-framework-decree-2023-codex p-c0374be5bd48a5816c57af81 (cited by lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d)

```text
§3. Het mondeling horen, vermeld in paragraaf 2, eerste lid, 4°, kan plaatsvinden door verschijning in persoon of door middel van een videoconferentie. In hun vraag om mondeling gehoord te worden, drukken de betrokkenen hun voorkeur uit. Er wordt altijd gehoord door verschijning in persoon als de herstelinstantie dat noodzakelijk acht.
De videoconferentie, vermeld in het eerste lid, gebeurt door middel van een platform dat voorziet in de nodige technische en organisatorische beveiliging. De hoorzitting wordt enkel opgenomen als de aanwezigen zich hiermee akkoord verklaren. De opname wordt bewaard in het in het digitaal klassement, vermeld in artikel 4 van dit decreet, en daar toegevoegd aan het hersteldossier, vermeld in paragraaf 2, eerste lid, 3°.
De herstelinstantie kan een vertegenwoordiger aanwijzen om de betrokkenen te horen. In dat geval stelt de vertegenwoordiger een verslag op van de hoorzitting voor de herstelinstantie, tenzij de opname ervan conform het tweede lid werd toegevoegd aan het hersteldossier.
```

### flemish-enforcement-framework-decree-2023-codex p-2cfa7de4e7136903cae61863 (cited by lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d)

```text
De herstelinstantie beslist binnen honderdtachtig dagen na de kennisgeving, vermeld in artikel 53, §1, en brengt de betrokkene op de hoogte van haar beslissing.
Naast de motieven waarop ze gegrond is, vermeldt de beslissing in het voorkomend geval:
1° de maatregelen die worden opgelegd;
2° de te betalen kosten om de maatregelen te bepalen die worden opgelegd;
3° de toepasselijke hersteltermijnen, gefaseerd waar nodig;
4° de beroepsmogelijkheden;
5° de manier waarop verschuldigde bedragen moeten worden voldaan.
```

### flemish-enforcement-framework-decree-2023-codex p-f461b40c0505cbabec57fd5a (context by lk-ad211fc2-a6b4-4f4b-b70a-0a309448f87d)

```text
De Raad van State oordeelt met volle rechtsmacht over het beroep tegen de administratieve eindbeslissing over het bestuurlijk herstel.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft de Raad van State toegang tot het bestuurlijk sanctieregister.
```

### flemish-enforcement-framework-decree-2023 p-071af930883186021b691e8e (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 17. § 1. Toezichthouders hebben het recht om dieren, voorwerpen, dragers van informatie en documenten in welke vorm ook in bewaring te nemen of op een andere wijze in zekerheid te brengen als ze voor het bewijs van een misdrijf of inbreuk van belang kunnen zijn of het voorwerp kunnen uitmaken van een strafrechtelijk beslag of van een bestuurlijk beslag als vermeld in hoofdstuk 10, afdeling 3. Toezichthouders kunnen daarvoor tot verzegeling overgaan.
De houder van de voorwerpen, dragers of documenten legt die op het eerste verzoek van de toezichthouder voor en overhandigt ze aan de toezichthouder.
§ 2. Toezichthouders maken zo spoedig mogelijk en als dat mogelijk is ter plaatse, een akte van bewaring op met vermelding van de dieren, voorwerpen, dragers en documenten die in bewaring worden genomen of op een andere wijze in zekerheid worden gebracht. Toezichthouders bezorgen de houder onmiddellijk een afschrift van de akte en delen de houder mee waar de dieren, voorwerpen, dragers en documenten worden bewaard of in zekerheid gebracht. De akte vermeldt of de houder kennis heeft genomen van de akte en of de houder al dan niet akkoord gaat met de bewaring of verzekering.
§ 3. De dieren, voorwerpen, dragers en documenten worden teruggegeven aan de rechthebbende of de houder als de maatregel van bewaring niet binnen twee weken is omgezet naar een strafrechtelijk of bestuurlijk beslag.
```

### flemish-enforcement-framework-decree-2023 p-9489bb6cd8d0c765abaf18f9 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 18. § 1. Behalve in de gevallen, vermeld in paragraaf 2, hebben toezichthouders het recht om bij dag en bij nacht, zonder voorafgaande aankondiging, elke plaats, met inbegrip van vervoermiddelen, vrij te betreden. Bij het betreden van bedrijfsruimten nemen de toezichthouders de interne en externe veiligheidsprocedures in acht.
§ 2. Toezichthouders hebben toegang tot de bewoonde ruimtes in een van de volgende gevallen:
1° de persoon die het werkelijk genot heeft van de ruimte, heeft er voorafgaandelijk en schriftelijk toestemming voor gegeven;
2° de politierechter heeft daarvoor vooraf een machtiging tot betreding verleend. Betreding is alleen mogelijk tussen 5 uur en 21 uur, tenzij de rechter op gemotiveerd verzoek de betreding ook buiten die uren heeft toegestaan, met opgave van de toezichtrechten die daarbij mogen worden ingezet en de bijzondere redenen waarom dat alleen doelmatig kan buiten die uren.
De bedrijfsruimten worden gelijkgesteld met bewoonde ruimtes als vermeld in het eerste lid, als de daar ontwikkelde activiteiten een privékarakter vertonen.
De politierechter bepaalt de geldigheidsduur van de machtiging, vermeld in het eerste lid, 2°, die niet langer mag zijn dan één maand. De toezichthouder toont onmiddellijk de machtiging die voor de betreding verleend is.
§ 3. De toezichthouder heeft altijd toegang tot bewoonde ruimtes als dat noodzakelijk is om dringende redenen bij nakend onheil of bij ramp.
§ 4. Naar aanleiding van een betreding op grond van paragraaf 2 en 3 wordt een volledige lijst van alle tijdens de betreding uitgeoefende toezichtrechten opgenomen in het proces-verbaal of verslag van vaststelling dat naar aanleiding daarvan wordt opgesteld, of in een betredingsrapport als er geen proces-verbaal of verslag is opgemaakt.
```

### flemish-enforcement-framework-decree-2023 p-8ad028c2358a19d2bf23bbd3 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 19. Het nemen van toegang tot een informaticasysteem in het kader van de uitoefening van toezichtrechten is, bij gebreke aan de voorafgaande toestemming van de verantwoordelijke voor het informaticasysteem, onderworpen aan de machtiging van de politierechter, bedoeld in artikel 18, § 2. Voordat het onderzoek wordt aangevat, wordt elke externe verbinding van dat informaticasysteem verhinderd.
Als in de betrokken informaticasystemen opgeslagen gegevens aangetroffen worden die in aanmerking komen om in bewaring te nemen met toepassing van artikel 17, maar de bewaarneming van de drager daarvan niet wenselijk is, worden die gegevens en de gegevens die noodzakelijk zijn om die te kunnen verstaan, gekopieerd op dragers die toebehoren aan de overheid. In geval van dringendheid of om technische redenen, kunnen dragers gebruikt worden die ter beschikking staan van personen die gerechtigd zijn om het informaticasysteem te gebruiken.
Als de gegevens, vermeld in het tweede lid, het voorwerp van de inbreuk of het misdrijf vormen of voortgekomen zijn uit de inbreuk of het misdrijf of als ze een gevaar opleveren voor de integriteit van informaticasystemen of gegevens die door middel daarvan worden opgeslagen, verwerkt of overgedragen, worden alle passende technische middelen aangewend om die gegevens ontoegankelijk te maken of, nadat daarvan een kopie is genomen, te verwijderen. In andere gevallen kan het verdere gebruik van alle of een deel van die gegevens worden toegestaan als dat geen gevaar voor de vervolging oplevert.
Tenzij de identiteit of woonplaats van de verantwoordelijke van het informaticasysteem redelijkerwijze niet achterhaald kan worden, wordt die verantwoordelijke zo spoedig mogelijk op de hoogte gebracht van het onderzoek van het informaticasysteem. De verantwoordelijke ontvangt in voorkomend geval een samenvatting van de gegevens die zijn gekopieerd, ontoegankelijk gemaakt of verwijderd conform het derde lid.
De passende technische middelen worden aangewend om de integriteit en de vertrouwelijkheid van de gegevens, vermeld in het tweede lid, te waarborgen en om ze te bewaren. De voormelde verplichting geldt ook als gegevens die worden opgeslagen, verwerkt of overgedragen in een informaticasysteem, samen met hun drager in bewaring worden genomen.
Afdeling 3. - Bevoegdheden van de toezichthouder in het kader van opsporing
```

### flemish-enforcement-framework-decree-2023-codex p-d5de12d4d3637dd78f7be3d8 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§1. Behalve in de gevallen, vermeld in paragraaf 2, hebben toezichthouders het recht om bij dag en bij nacht, zonder voorafgaande aankondiging, elke plaats, met inbegrip van vervoermiddelen, vrij te betreden. Bij het betreden van bedrijfsruimten nemen de toezichthouders de interne en externe veiligheidsprocedures in acht.
```

### flemish-enforcement-framework-decree-2023-codex p-312d253755cc6238d8305d57 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§2. Toezichthouders hebben toegang tot de bewoonde ruimtes in een van de volgende gevallen:
1° de persoon die het werkelijk genot heeft van de ruimte, heeft er voorafgaandelijk en schriftelijk toestemming voor gegeven;
2° de politierechter heeft daarvoor vooraf een machtiging tot betreding verleend. Betreding is alleen mogelijk tussen 5 uur en 21 uur, tenzij de rechter op gemotiveerd verzoek de betreding ook buiten die uren heeft toegestaan, met opgave van de toezichtrechten die daarbij mogen worden ingezet en de bijzondere redenen waarom dat alleen doelmatig kan buiten die uren.
De bedrijfsruimten worden gelijkgesteld met bewoonde ruimtes als vermeld in het eerste lid, als de daar ontwikkelde activiteiten een privékarakter vertonen.
De politierechter bepaalt de geldigheidsduur van de machtiging, vermeld in het eerste lid, 2°, die niet langer mag zijn dan één maand. De toezichthouder toont onmiddellijk de machtiging die voor de betreding verleend is.
```

### flemish-enforcement-framework-decree-2023-codex p-1460e0416ba8b3f8fc8df6c6 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§3. De toezichthouder heeft altijd toegang tot bewoonde ruimtes als dat noodzakelijk is om dringende redenen bij nakend onheil of bij ramp.
```

### flemish-enforcement-framework-decree-2023-codex p-3e146d2c0b39da5dd3c4bf19 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§4. Naar aanleiding van een betreding op grond van paragraaf 2 en 3 wordt een volledige lijst van alle tijdens de betreding uitgeoefende toezichtrechten opgenomen in het proces-verbaal of verslag van vaststelling dat naar aanleiding daarvan wordt opgesteld, of in een betredingsrapport als er geen proces-verbaal of verslag is opgemaakt.
```

### flemish-enforcement-framework-decree-2023-codex p-472dcd8922df03d2271ab223 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Het nemen van toegang tot een informaticasysteem in het kader van de uitoefening van toezichtrechten is, bij gebreke aan de voorafgaande toestemming van de verantwoordelijke voor het informaticasysteem, onderworpen aan de machtiging van de politierechter, bedoeld in artikel 18, §2. Voordat het onderzoek wordt aangevat, wordt elke externe verbinding van dat informaticasysteem verhinderd.
Als in de betrokken informaticasystemen opgeslagen gegevens aangetroffen worden die in aanmerking komen om in bewaring te nemen met toepassing van artikel 17, maar de bewaarneming van de drager daarvan niet wenselijk is, worden die gegevens en de gegevens die noodzakelijk zijn om die te kunnen verstaan, gekopieerd op dragers die toebehoren aan de overheid. In geval van dringendheid of om technische redenen, kunnen dragers gebruikt worden die ter beschikking staan van personen die gerechtigd zijn om het informaticasysteem te gebruiken.
Als de gegevens, vermeld in het tweede lid, het voorwerp van de inbreuk of het misdrijf vormen of voortgekomen zijn uit de inbreuk of het misdrijf of als ze een gevaar opleveren voor de integriteit van informaticasystemen of gegevens die door middel daarvan worden opgeslagen, verwerkt of overgedragen, worden alle passende technische middelen aangewend om die gegevens ontoegankelijk te maken of, nadat daarvan een kopie is genomen, te verwijderen. In andere gevallen kan het verdere gebruik van alle of een deel van die gegevens worden toegestaan als dat geen gevaar voor de vervolging oplevert.
Tenzij de identiteit of woonplaats van de verantwoordelijke van het informaticasysteem redelijkerwijze niet achterhaald kan worden, wordt die verantwoordelijke zo spoedig mogelijk op de hoogte gebracht van het onderzoek van het informaticasysteem. De verantwoordelijke ontvangt in voorkomend geval een samenvatting van de gegevens die zijn gekopieerd, ontoegankelijk gemaakt of verwijderd conform het derde lid.
De passende technische middelen worden aangewend om de integriteit en de vertrouwelijkheid van de gegevens, vermeld in het tweede lid, te waarborgen en om ze te bewaren. De voormelde verplichting geldt ook als gegevens die worden opgeslagen, verwerkt of overgedragen in een informaticasysteem, samen met hun drager in bewaring worden genomen.
```

### flemish-enforcement-framework-decree-2023-codex p-7be479cfd700c6b8340abbb3 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§1. Naast de bevoegdheden die de toezichthouders rechtstreeks ontlenen aan de hoedanigheden, vermeld in artikel 8, §1, derde lid, beschikken de toezichthouders voor het opsporingsonderzoek over de toezichtrechten, vermeld in afdeling 2, en de bevoegdheden, vermeld in deze afdeling.
```

### flemish-enforcement-framework-decree-2023 p-d4a3d6d6e0f57389e397ebd0 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 20. § 1. Naast de bevoegdheden die de toezichthouders rechtstreeks ontlenen aan de hoedanigheden, vermeld in artikel 8, § 1, derde lid, beschikken de toezichthouders voor het opsporingsonderzoek over de toezichtrechten, vermeld in afdeling 2, en de bevoegdheden, vermeld in deze afdeling.
§ 2. Verdachten zijn in het kader van een opsporingsonderzoek nooit verplicht om belastende verklaringen over hun deelname aan het misdrijf of de inbreuk af te leggen.
Verdachten zijn in het kader van een opsporingsonderzoek alleen verplicht om documenten, informatiedragers en ander materiaal te verschaffen die een bestaan kennen onafhankelijk van hun wil en waar specifiek om wordt verzocht.
De toezichthouder brengt de verdachte van de in deze paragraaf vermelde rechten op de hoogte telkens hij hem in het kader van een opsporingsonderzoek om inlichtingen vraagt of hem verzoekt documenten, informatiedragers en ander materiaal te verschaffen.
```

### flemish-enforcement-framework-decree-2023 p-1417ddfc7bfa27768abb48a8 (cited by lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 104 TOEKOMSTIG RECHT.
Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een [1 straf van niveau 1. In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek bedraagt de maximale geldboete 2.000.000 euro]1.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld [1 artikel 666 en 667]1 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
----------
(1)<DVR 2026-06-05/07, art. 86, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 12. - Slotbepalingen
```

### flemish-enforcement-framework-decree-2023 p-bf42ff51af49705fb805ac38 (context by lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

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


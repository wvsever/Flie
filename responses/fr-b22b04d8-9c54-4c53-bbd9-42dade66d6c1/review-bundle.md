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
  "seconds": 12.2,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed

- inputSha256: `8a0ad1518e6e2eaf5db7d4dc245bfeab8efc82c554429ac59a9d2bbdd6d6007a`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-086ec861b24246a8bd8064a6 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (cited), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (context), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (cited), foreign-workers-act-1999/p-5a3b1dfa4c688a1d5462a504 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (context), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-5f544342d50d21fece20ff34 (context), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-b09067feb4c0bcbacd3f64e0 (cited), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-9fc7e09db768841fb7e6fe44 (context), flemish-foreign-workers-amendment-2025-10-24/p-93b5afb094bb53ead2422728 (cited), flemish-foreign-workers-amendment-2025-10-24/p-51bf827e066fae7a8796759e (context), flemish-foreign-workers-amendment-2025-10-24/p-df35b6ce57769d8b2c0785d8 (context), flemish-foreign-workers-amendment-2025-10-24/p-24e2c76e5a7c6a910761d0bf (cited), flemish-foreign-workers-amendment-2025-10-24/p-61192a52ebb98aa7acc054ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed","kind":"obligation","title":"Flemish Region chain liability: the personal data supplied for due diligence are kept only for the period necessary for the due-diligence purposes, at most ten years after the end of the engagement of the contractor or subcontractor (Act of 30 April 1999, art. 12/4_VLAAMS_GEWEST, par. 1, wording applying from 1 January 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"worden bewaard gedurende de noodzakelijke duur voor de doeleinden"},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar"},{"id":"e3","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"worden bewaard gedurende de noodzakelijke duur voor de doeleinden"},{"id":"e4","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar"},{"id":"e5","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer"},{"id":"e6","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken"},{"id":"e7","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e9","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal"},{"id":"e10","sourceId":"flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19","passageId":"p-b09067feb4c0bcbacd3f64e0","quote":"ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025"},{"id":"e11","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-93b5afb094bb53ead2422728","versionId":"1534511","quote":"artikel 12/4, §1, tweede lid, 2°, ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025"},{"id":"e12","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-24e2c76e5a7c6a910761d0bf","versionId":"1534517","versionStart":"2025-12-12","quote":"Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026."},{"id":"e13","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"From 1 January 2026, each controller of the due-diligence data: the principal, the contractor, the intermediate contractor and the direct contractor or subcontractor (a principal who is a natural person engaging a contractor for exclusively private purposes is outside par. 1). Historical: the 2023 wording named the contractor, the intermediate contractor and the direct subcontractor.","evidenceIds":["e3","e7","e6","e11","e12"]},"action":{"text":"Keeps the personal data referred to in art. 12/4, § 1, third paragraph for the period necessary for the purposes of art. 12/4, § 1, second, third and sixth paragraphs (the due-diligence exemption, the data supply and the request and report steps), with a maximum retention period of ten years after the end of the engagement of the contractor or subcontractor (the 2023 wording: of the subcontractor). The necessity test and the ten-year maximum are the same in both wordings.","evidenceIds":["e3","e4","e1","e2"]},"conditions":[{"text":"Applies to the data of art. 12/4, § 1, third paragraph: the direct (sub)contractor's identification and contact data and the personal, residence-status and employment data of its foreign workers and foreign self-employed persons.","evidenceIds":["e5"]}],"exceptions":[{"text":"From 1 January 2026, par. 1 (including this retention rule) does not apply to a principal who is a natural person engaging a contractor for exclusively private purposes.","evidenceIds":["e7"]}],"timing":[{"text":"The ten-year maximum runs from the end of the (sub)contractor's engagement; within it the data are kept only as long as necessary for the purposes.","evidenceIds":["e2","e4"]},{"text":"Commencement and transitional rules: art. 6 of the Flemish decree of 27 October 2023 inserted this text in art. 12/4, § 1; art. 2 of the Flemish Government decree of 26 April 2024 set its commencement at 1 January 2025, and art. 1 of the decree of 20 December 2024 replaced the year 2025 by 2026 (the Justel annotation still shows 1 January 2025; the instrument prevails). The decree of 27 June 2025 (not archived; Justel annotation: in force 1 January 2026) replaced art. 12/4, § 1, second paragraph, 2° and added the principal and the direct contractor to par. 1, including the controller designation and the retention rule. The archived Flemish Government decree of 24 October 2025 is based on art. 12/4, § 1, second paragraph, 2° 'vervangen bij het decreet van 27 juni 2025' and brings arts. 79/1 to 79/3 of the 2018 decree into line from 1 January 2026 (its art. 6), so the later wording is the one applying on the research date; the 2023 wording, which on the archived instruments took effect the same day, never applied on its own. The exact commencement of the June 2025 decree rests on the Justel annotation and the implementing decree, not on its archived text. The decree of 19 June 2026 amended the risk-sector clause (Justel annotation: in force 19 July 2026). No transitional rule for subcontracts concluded before 1 January 2026 was found in the archived texts; whether the text covers them is unknown.","evidenceIds":["e8","e9","e11","e12","e10"]}],"limitations":["The ten-year figure is a maximum, not a minimum retention duty; how long is 'necessary' was not determined. The guidance page's 'five years after the end of the project' (or 'after the cooperation') lies within that maximum but counts from a different moment and is guidance only; under the project's conflict rule the binding text sets the default and the page cannot. GDPR art. 5(1)(e) (storage limitation) applies alongside this rule.","Research package of the original record (Flemish chain liability, privacy section). For Flie: a company that stores chain-liability documents should delete them when no longer necessary and at the latest ten years after the end of the engagement; the company sets its own period within that maximum.","Sources: the Justel consolidated Dutch text of the Act of 30 April 1999 (foreign-workers-act-1999, text updated to 9 July 2026), which shows art. 12/4_VLAAMS_GEWEST in the 2023 wording (passage p-ac4635f9c9cf11d58d29efa7) and in a later version marked 'TOEKOMSTIG RECHT' (passages p-8c702c801b37e52b62548619 and p-17de30dafa592b7fe1c5fd10, with the decrees of 27 June 2025, annotated in force 1 January 2026, and 19 June 2026, annotated in force 19 July 2026, a date after the text update, which explains the label). Justel consolidations and their annotations are reading aids, not the Official Gazette; the decree of 27 June 2025 is not archived, so the exact commencement of the later wording is not verified against the Official Gazette (research date 16 December 2026).","Regional rule: art. 12/4_VLAAMS_GEWEST applies to activities in the Flemish Region; the Brussels and Walloon regimes were not examined.","Government guidance (Flemish chain-liability page, flemish-chain-liability-page, INSTRUCTION, not law): the page says the direct (sub)contractor 'mag een kopie van documenten met persoonsgegevens van buitenlandse werknemers of zelfstandigen overmaken' to the principal or the contractor one level up, that the data may be used only for chain liability, that only the listed documents may be requested or shared, that documents must be stored securely and accessible only to authorised persons, that contractual arrangements on informing the data subject are recommended, that data may be kept 'vijf jaar na het afronden van het betrokken project' (p-603b19c18196140366423fde) and documents kept for inspection 'tot vijf jaar na de samenwerking' (p-f96f22644bdd902bb6d1be4d), and that complying with the due-diligence duty 'is niet verplicht, maar wordt sterk aangeraden' (p-8048b88b1fe9b1be568ec636). These statements are guidance only and set no rule in this record; the five-year figure is found in no archived binding text.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-b8c59b20-7de7-41e8-b508-db17001361f0, which two blind Opus initial reviews (run-lr5-opus-w7-c961-a and -b) found stated the Flemish guidance page as law and bundled a transfer permission, purpose limitation, minimisation, security, a recommendation and a retention period. This record rests on the binding text of art. 12/4_VLAAMS_GEWEST, § 1 of the Act of 30 April 1999; the page is kept as guidance in limitations. The original keeps its text and history.","LR5 improvement 2026-12-16 (Opus, fix after final review): relabelled the versions consistently with lk-b5622c8e: the wording with the principal and the direct contractor or subcontractor is stated as applying from 1 January 2026 (archived Flemish Government decree of 24 October 2025, legal basis and arts. 2 to 5 in force 1 January 2026) and the 2023 wording as historical, after the blind final review run-lr5-opus-w7-c961-fin-b; the retention rule itself is unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b8c59b20-7de7-41e8-b508-db17001361f0","evidenceIds":["e1","e2","e3","e4"],"note":"Successor of the compound original, rebased on the binding art. 12/4_VLAAMS_GEWEST, par. 1 text instead of the guidance page."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e13","e12"],"note":"Art. 12/4, § 1 (Flemish version) of the Act of 30 April 1999: the words on the contractor and the exception for private principals carry marker 4 (Flemish decree of 27 June 2025, art. 3), in force 1 January 2026. The decree of 27 June 2025 itself is not archived. The ten-year limit is the same in the 2023 wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b5622c8e-a76e-43c7-a665-a626beaa206e

- inputSha256: `86d74738dcbcdbcaf66ba4808bb8f03aa09f154372052818f65348aeb52d2cfa`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-086ec861b24246a8bd8064a6 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (cited), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (cited), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (cited), flemish-foreign-workers-government-decree-2018/p-7f882754dde995e535a26d74 (context), flemish-foreign-workers-government-decree-2018/p-77d8f49baec78312743d6538 (cited), flemish-foreign-workers-government-decree-2018/p-d2d85550f04da41c7c3c66ad (cited), foreign-workers-act-1999/p-5a3b1dfa4c688a1d5462a504 (context), flemish-foreign-workers-government-decree-2018/p-24c93b949bf46e1220630434 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (cited), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (context), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-5f544342d50d21fece20ff34 (context), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-b09067feb4c0bcbacd3f64e0 (cited), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-9fc7e09db768841fb7e6fe44 (context), flemish-foreign-workers-amendment-2025-10-24/p-93b5afb094bb53ead2422728 (cited), flemish-foreign-workers-amendment-2025-10-24/p-51bf827e066fae7a8796759e (context), flemish-foreign-workers-amendment-2025-10-24/p-df35b6ce57769d8b2c0785d8 (context), flemish-foreign-workers-amendment-2025-10-24/p-24e2c76e5a7c6a910761d0bf (cited), flemish-foreign-workers-amendment-2025-10-24/p-61192a52ebb98aa7acc054ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b5622c8e-a76e-43c7-a665-a626beaa206e","kind":"exception","title":"Flemish Region chain liability: to meet the due-diligence condition that exempts it from the penalty for its direct (sub)contractor's illegal employment, the principal, the contractor or the intermediate contractor whose direct contractor or subcontractor belongs to the risk sectors or activities has that direct (sub)contractor supply its identification and contact data and the personal, residence and employment data of the foreign workers and foreign self-employed persons (Act of 30 April 1999, art. 12/4_VLAAMS_GEWEST, par. 1, second paragraph, 2°, and third paragraph, wording applying from 1 January 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid"},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"de identificatie- en de contactgegevens van de rechtstreekse onderaannemer"},{"id":"e3","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer"},{"id":"e4","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht"},{"id":"e5","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren"},{"id":"e6","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"laten de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren"},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d2d85550f04da41c7c3c66ad","versionId":"1550948","versionStart":"2026-10-16","quote":"worden de volgende sectoren en activiteiten beschouwd als risicosectoren"},{"id":"e8","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt"},{"id":"e9","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn"},{"id":"e10","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer"},{"id":"e11","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend"},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-72f712f823b504f7509df339","versionId":"1504549","versionStart":"2026-01-01","quote":"Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten."},{"id":"e13","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan"},{"id":"e14","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e15","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal"},{"id":"e16","sourceId":"flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19","passageId":"p-b09067feb4c0bcbacd3f64e0","quote":"ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025"},{"id":"e17","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e18","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten."},{"id":"e19","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer"},{"id":"e20","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"de nadere modaliteiten van het opvragen ervan"},{"id":"e21","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"op de wijze die de Vlaamse Regering bepaalt"},{"id":"e22","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer"},{"id":"e23","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-93b5afb094bb53ead2422728","versionId":"1534511","quote":"artikel 12/4, §1, tweede lid, 2°, ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025"},{"id":"e24","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-93b5afb094bb53ead2422728","versionId":"1534511","quote":"om het toepassingsgebied van die zorgvuldigheidsplicht initieel te beperken tot de risicosectoren, en ook uit te breiden naar de professionele opdrachtgever"},{"id":"e25","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-24e2c76e5a7c6a910761d0bf","versionId":"1534517","versionStart":"2025-12-12","quote":"Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026."}],"actor":{"text":"From 1 January 2026: the principal (opdrachtgever; a natural person engaging a contractor for exclusively private purposes is excluded), the contractor outside a subcontracting chain or the intermediate contractor within a chain, that wants to rely on the exemption of art. 12/4, § 1, second paragraph, and whose direct contractor or subcontractor belongs to the risk sectors or activities. The data are supplied by that direct contractor or subcontractor. Historical: the wording inserted by the decree of 27 October 2023 named only the contractor and the intermediate contractor and their direct subcontractor, without a risk-sector limit; on the archived instruments it took effect on 1 January 2026, the day from which the Justel annotation dates its replacement by the decree of 27 June 2025, so it never applied on its own.","evidenceIds":["e17","e24","e25","e11","e13"]},"action":{"text":"To satisfy the due-diligence condition of art. 12/4, § 1, second paragraph, 2°, has its direct contractor or subcontractor supply ('laten ... aanbrengen') (1) that direct (sub)contractor's identification and contact data and (2) the personal data, residence-status data and employment data of the foreign workers and foreign self-employed persons of the direct subcontractor (the act's wording of category 2°). The Flemish Government sets the concrete data and the modalities of requesting them: art. 79/1 of the Flemish Government decree of 7 December 2018, as amended by art. 3 of the Flemish Government decree of 24 October 2025 (in force 1 January 2026), lists the documents to be supplied by the direct contractor or subcontractor that belongs to the risk sectors. This is an element of a defence against criminal liability, not a free-standing duty: a party that does not seek the exemption is not ordered by this text to collect the data, but then remains exposed to the penalty of art. 12/4, § 1, first paragraph.","evidenceIds":["e17","e2","e19","e20","e6"]},"conditions":[{"text":"The exemption also requires a written declaration in which the direct (sub)contractor confirms that it does not and will not employ illegally staying third-country nationals or carry on a self-employed activity without the required residence right (art. 12/4, § 1, second paragraph, 1°).","evidenceIds":["e8"]},{"text":"If the data are missing, the principal, the contractor and the intermediate contractor address the direct subcontractor and ask it to supply them; if the direct contractor or subcontractor does not respond, the act says that the contractor and the intermediate contractor inform the social inspectors immediately, in the way the Flemish Government sets (art. 12/4, § 1, sixth paragraph; the principal is not named in that sentence of the act). Art. 79/2 of the 2018 decree, as replaced by art. 4 of the decree of 24 October 2025 (in force 1 January 2026), has the principal, the contractor or the intermediate contractor report through the Flemish Social Inspection's electronic reporting desk, and has them keep the data available to the social inspection services.","evidenceIds":["e9","e21","e12","e25"]},{"text":"Due diligence applies only where the direct contractor or subcontractor belongs to the risk sectors (from 19 July 2026, per the Justel annotation of the decree of 19 June 2026: risk sectors or activities) set by the Flemish Government after advice of the SERV; that decree also lets the Government subject the duty to further conditions. Art. 79/3 of the 2018 decree, inserted by art. 5 of the decree of 24 October 2025 (in force 1 January 2026), lists them, including the works referred to in art. 30bis, § 1, 1° of the Act of 27 June 1969 (the works of the federal social-security chain-liability regime; their precise scope was not read for this record) and, in the version from 16 October 2026, only those subject to the declaration of art. 30bis, § 7. Where the direct (sub)contractor is outside the risk sectors or activities, the text sets no due-diligence condition; what that means for the exemption was not assessed.","evidenceIds":["e5","e18","e6","e7","e25"]}],"exceptions":[{"text":"The principal, the contractor or the intermediate contractor that meets the conditions is still punished if, before the offence, it knew that its direct subcontractor employs illegally staying third-country nationals or carries on a self-employed activity without the required residence right (art. 12/4, § 1, paragraph following the request-and-report step).","evidenceIds":["e22","e10"]},{"text":"From 1 January 2026, par. 1 does not apply to a principal who is a natural person engaging a contractor for exclusively private purposes.","evidenceIds":["e11"]}],"timing":[{"text":"Commencement and transitional rules: art. 6 of the Flemish decree of 27 October 2023 inserted the due-diligence text in art. 12/4, § 1; art. 2 of the Flemish Government decree of 26 April 2024 set its commencement at 1 January 2025, and art. 1 of the decree of 20 December 2024 replaced the year 2025 by 2026 (the Justel annotation still shows 1 January 2025; the instrument prevails). Art. 12/4, § 1, second paragraph, 2° was replaced by the decree of 27 June 2025 (not archived; Justel annotation: in force 1 January 2026), which added the principal and the direct contractor and limited due diligence to risk sectors. The archived Flemish Government decree of 24 October 2025 is based on art. 12/4, § 1, second paragraph, 2° 'vervangen bij het decreet van 27 juni 2025', states that the June 2025 decree limits the duty initially to the risk sectors and extends it to the professional principal, and brings arts. 79/1 to 79/3 into line from 1 January 2026 (its art. 6). The wording applying on the research date is therefore the replaced one; its own commencement rests on the Justel annotation and the implementing decree, not on the archived text of the June 2025 decree. The decree of 19 June 2026 added risk activities and the power to set further conditions (Justel annotation: in force 19 July 2026). No transitional rule for subcontracts concluded before 1 January 2026 was found in the archived texts; whether the text covers them is unknown.","evidenceIds":["e14","e15","e23","e24","e25","e16"]}],"limitations":["Research package of the original record (Flemish chain liability, privacy section). Art. 12/4_VLAAMS_GEWEST, § 1 read in both Justel versions; arts. 79/1 to 79/3 of the Flemish Government decree of 7 December 2018 read in the Codex Vlaanderen versions archived (art. 79/1 and 79/3 versions from 16 October 2026 per the decree of 4 September 2026; art. 79/2 version from 1 January 2026).","The page's statement that the direct (sub)contractor 'may' pass copies up one level is consistent with this provision, which places the supply on the direct (sub)contractor at the request of the party one level up; the binding text does not use the word 'may' and sets no free-standing permission or duty for the supplier. Whether GDPR art. 6(1)(c) or (f) is the lawful ground for the supply was not assessed.","Sources: the Justel consolidated Dutch text of the Act of 30 April 1999 (foreign-workers-act-1999, text updated to 9 July 2026), which shows art. 12/4_VLAAMS_GEWEST in the 2023 wording (passage p-ac4635f9c9cf11d58d29efa7) and in a later version marked 'TOEKOMSTIG RECHT' (passages p-8c702c801b37e52b62548619 and p-17de30dafa592b7fe1c5fd10, with the decrees of 27 June 2025, annotated in force 1 January 2026, and 19 June 2026, annotated in force 19 July 2026, a date after the text update, which explains the label). Justel consolidations and their annotations are reading aids, not the Official Gazette; the decree of 27 June 2025 is not archived, so the exact commencement of the replaced wording is not verified against the Official Gazette (research date 16 December 2026).","Regional rule: art. 12/4_VLAAMS_GEWEST applies to activities in the Flemish Region; the Brussels and Walloon regimes were not examined.","Government guidance (Flemish chain-liability page, flemish-chain-liability-page, INSTRUCTION, not law): the page says the direct (sub)contractor 'mag een kopie van documenten met persoonsgegevens van buitenlandse werknemers of zelfstandigen overmaken' to the principal or the contractor one level up, that the data may be used only for chain liability, that only the listed documents may be requested or shared, that documents must be stored securely and accessible only to authorised persons, that contractual arrangements on informing the data subject are recommended, that data may be kept 'vijf jaar na het afronden van het betrokken project' (p-603b19c18196140366423fde) and documents kept for inspection 'tot vijf jaar na de samenwerking' (p-f96f22644bdd902bb6d1be4d), and that complying with the due-diligence duty 'is niet verplicht, maar wordt sterk aangeraden' (p-8048b88b1fe9b1be568ec636). These statements are guidance only and set no rule in this record; the five-year figure is found in no archived binding text.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-b8c59b20-7de7-41e8-b508-db17001361f0, which two blind Opus initial reviews (run-lr5-opus-w7-c961-a and -b) found stated the Flemish guidance page as law and bundled a transfer permission, purpose limitation, minimisation, security, a recommendation and a retention period. This record rests on the binding text of art. 12/4_VLAAMS_GEWEST, § 1 of the Act of 30 April 1999; the page is kept as guidance in limitations. The original keeps its text and history.","LR5 improvement 2026-12-16 (Opus, fix after final review): rebased title, actor, action, conditions, exceptions and timing on the wording applying from 1 January 2026 (principal added, direct contractor or subcontractor, due diligence limited to risk sectors or activities), citing the archived Flemish Government decree of 24 October 2025 (legal basis 'vervangen bij het decreet van 27 juni 2025'; arts. 2 to 5 in force 1 January 2026); the 2023 wording is kept as historical, after the blind final review run-lr5-opus-w7-c961-fin-b found it stated as current and the replacement as future law.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b8c59b20-7de7-41e8-b508-db17001361f0","evidenceIds":["e1","e2","e3","e4"],"note":"Successor of the compound original, rebased on the binding art. 12/4_VLAAMS_GEWEST, par. 1 text instead of the guidance page."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-16","evidenceIds":["e6","e7"],"note":"Latest start of the parts: arts. 79/1 and 79/3 of the Flemish government decree of 7 December 2018 are archived in the version that starts on 16 October 2026. The due-diligence duty itself, with an earlier version of these articles, applied from 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7486630-dbc0-4832-9b73-f623106b4560

- inputSha256: `52d3bacad9084e5d3bfbd6ac3f224a06205e3d6d8ac171c1614e1b42081350cc`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-7ad104335a4eec8aea4ed0c3 (context), foreign-workers-act-1999/p-5f6cd773b23bae6b9ca9835e (cited), foreign-workers-act-1999/p-599c6db4cbefc28d16480e9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7486630-dbc0-4832-9b73-f623106b4560","kind":"amendment","title":"Act of 30 April 1999, art. 16 (federal version): repealed by the Act of 6 June 2010, in force 1 July 2011","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-5f6cd773b23bae6b9ca9835e","quote":"Art. 16.[1 opgeheven]1"},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-5f6cd773b23bae6b9ca9835e","quote":"Inwerkingtreding : 01-07-2011>"}],"actor":{"text":"The federal text of article 16 of the Act of 30 April 1999 on the employment of foreign workers.","evidenceIds":["e1"]},"action":{"text":"Article 16 is shown as repealed (\"opgeheven\") by the act referenced as W 2010-06-06/06, art. 109 (the act of 6 June 2010, presumably the act introducing the Social Penal Code).","evidenceIds":["e1","e2"]},"timing":[{"text":"Repeal in force on 1 July 2011 according to the Justel footnote.","evidenceIds":["e2"]}],"limitations":["Research package rq-de0dad3d2d2adf8ca04150a1c9aa796a (batch P1-034).","Source: Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (LEGISLATION, Dutch). The passage shows both the federal article and the Flemish Region version; the regional versions of other regions are not in this passage.","The identification of W 2010-06-06/06 as the act introducing the Social Penal Code is the researcher's inference from the reference, not stated in the passage; the footnote line also contains a U+FFFD character and is quoted only in part. The content of the repealed federal article is not in the archive.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e2"],"note":"The repeal of the federal art. 16 of the Act of 30 April 1999 by the Act of 6 June 2010 is in force from 1 July 2011 according to the marker in the archived consolidation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468

- inputSha256: `6cc5c8c630803da61f645eca503ac96812b06f3c7bc289d367ef01973967fba2`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-a5dbcd0c8a5d9c5ce7dc15e8 (context), foreign-workers-act-1999-recopy-2026-12/p-a8838de8ea287504881aafcc (cited), foreign-workers-act-1999-recopy-2026-12/p-9e76b93edec94ee440358e3d (context), foreign-workers-act-1999-recopy-2026-12/p-c2c756c4b11dc76feb528d18 (context), foreign-workers-act-1999-recopy-2026-12/p-ae35a3ed9507b2813d730353 (cited), foreign-workers-act-1999-recopy-2026-12/p-b00888ce3b0cfe04f2d1aa0e (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), foreign-workers-act-1999-recopy-2026-12/p-86197da7b4d90aaf8448822e (context), foreign-workers-act-1999-recopy-2026-12/p-c857e2895f30e7eb51a8ef94 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468","kind":"prohibition","title":"Flemish penalty for employing a foreign national not allowed to stay more than three months: statutory 6 months to 3 years and/or EUR 600 to 6,000 per worker, read as a level-2 penalty with fines x8 for facts from 1 September 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a8838de8ea287504881aafcc","quote":"wordt de werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan arbeid heeft doen of laten verrichten door een buitenlandse onderdaan die niet is toegelaten of gemachtigd tot een verblijf van meer dan drie maanden of tot vestiging in België."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a8838de8ea287504881aafcc","quote":"De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a8838de8ea287504881aafcc","quote":"De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ae35a3ed9507b2813d730353","quote":"Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet."},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e7","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-c857e2895f30e7eb51a8ef94","quote":"In geval van herhaling binnen vijf jaar kan de maximale straf, vermeld in artikel 12 tot en met 12/4, op het dubbele van het maximum worden gebracht."},{"id":"e12","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a8838de8ea287504881aafcc","quote":"kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen"}],"actor":{"text":"Employer, its agent or appointee in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Must not let work be performed by a foreign national who is not admitted or authorised to stay more than three months or to settle in Belgium.","evidenceIds":["e1"]},"timing":[{"text":"The new Book I of the Criminal Code (Act of 29 February 2024) enters into force on 1 September 2026 (art. 38); the level-2 reading and x8 multiplication apply to facts from that date, earlier facts keep the surcharge reading.","evidenceIds":["e7","e8","e10"]}],"quantities":[{"text":"Statutory penalty in art. 12/1, §1: 6 months to 3 years and/or EUR 600 to 6,000, the fine multiplied by the number of foreign nationals concerned and capped at 100 times the maximum fine; the court may add the penalties of arts. 12/5 and 12/6. These are the nominal amounts of the special law, not the payable amounts.","evidenceIds":["e1","e2","e3"]},{"text":"For facts from 1 September 2026 the new Book I of the Criminal Code applies to this offence (Flemish art. 16 of the Act; Criminal Code art. 77) and art. 78 reads the penalty (maximum three years' imprisonment) as a level-2 penalty; the minimum and maximum fine are the statutory amounts multiplied by 8 (EUR 4,800 to 48,000 per foreign national), and the judge may not impose a heavier penalty than the special law provides. How the 100x cap combines with the x8 multiplication is not stated in the archived texts and stays unknown.","evidenceIds":["e4","e5","e6","e7","e9","e10"]},{"text":"For facts before 1 September 2026 the statutory fine amounts are increased by the criminal surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e7","e8"]},{"text":"On a repeat offence within five years the maximum penalty may be doubled (Flemish art. 14); art. 12/1, §2 also allows special confiscation of movable and immovable goods used for the offence, even if they do not belong to the offender.","evidenceIds":["e11","e12"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 12/1.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The Flemish Region variant (Art. X_VLAAMS_GEWEST) is the text read; federal, Walloon and German-speaking variants differ. This offence by a direct subcontractor triggers the chain liability of art. 12/4. Arts. 12/5 and 12/6 were not read.","LR5 improvement 2026-12-16: the nominal amounts were presented without the in-force reading. Added the reading under Criminal Code Book I art. 78 from 1 September 2026 (level 2, fines x8, no heavier penalty than the special law) and the surcharges for earlier facts, plus Flemish art. 14 (recidivism doubling) and art. 12/1, §2 (special confiscation). Other consequences of art. 78 (attempt, participation, mitigating circumstances) and how the 100x cap combines with x8 are not stated here; how art. 16's reference to Book 1 is read after the new Book I is addressed in lk-ab43e406-813f-435f-b551-730099501a93.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e10"],"note":"Latest start among the parts this record states: Book I of the new Criminal Code, in force from 1 September 2026 (Art. 38). The offence itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2d87b730-d26c-4be5-90e3-dd942da75b56

- inputSha256: `1d748b2e7e76fcc04bacb0bffd4c4074f8a5a39522f18c7b9b7ed94a173967b9`
- dependencyDigests: `{"lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e": "b31d11981827ce258ac906f94ce45a0f2153d37c7dac282110d12b34adec260a"}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-aa6658824a85dd3ab06c5467 (cited), foreign-workers-act-1999-recopy-2026-12/p-ba817bd23ce901aabde72907 (cited), foreign-workers-act-1999-recopy-2026-12/p-4013ee0ce472ff1674aa093f (context), foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context), flemish-chain-liability-page/p-343c942157cccce7dcb8b0ab (context), flemish-chain-liability-page/p-37f8b49758cc49080abc85b9 (cited), flemish-chain-liability-page/p-9bcaf61a978761fee51a94d9 (context), foreign-workers-act-1999-recopy-2026-12/p-c2c756c4b11dc76feb528d18 (context), foreign-workers-act-1999-recopy-2026-12/p-ae35a3ed9507b2813d730353 (cited), foreign-workers-act-1999-recopy-2026-12/p-b00888ce3b0cfe04f2d1aa0e (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d87b730-d26c-4be5-90e3-dd942da75b56","kind":"exception","title":"Flemish art. 12/4, § 3 (from 1 January 2026): a natural-person principal that uses a contractor for exclusively private purposes is outside § 1 (no written-declaration or due-diligence condition) and is punished for its contractor's infringement only if it knew beforehand that the contractor employs illegally staying third-country nationals","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, § 1, en artikel 12/2 van deze wet, en in artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen"},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer een van de inbreuken, vermeld in [3 artikel 12/1, § 1, en 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt."},{"id":"e7","sourceId":"flemish-chain-liability-page","passageId":"p-37f8b49758cc49080abc85b9","quote":"Dan kan u enkel aansprakelijk worden gesteld als de inspectiediensten kunnen aantonen dat u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders."},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ae35a3ed9507b2813d730353","quote":"Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet."},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e13","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e15","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "},{"id":"e16","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing."},{"id":"e17","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"}],"actor":{"text":"Natural-person principal (opdrachtgever-natuurlijke persoon) that uses a contractor for exclusively private purposes, outside a subcontracting arrangement, for activities in the Flemish Region.","evidenceIds":["e1","e2"]},"action":{"text":"§ 1 of art. 12/4 (penalty unless written declaration and, in risk sectors, due diligence) does not apply to it. Under § 3 it is punished with prison of six months to three years and a criminal fine of EUR 600 to 6,000, or one of these (nominal amounts of the special law; for facts from 1 September 2026 read under Criminal Code art. 78 as a level-2 penalty with fines of EUR 4,800 to 48,000 per foreign national, see quantities), only if its contractor commits an infringement of art. 12/1, § 1 or art. 12/2 of the Act or of art. 22, 1° of the decree of 15 October 2021 and it knew, before its own infringement, that its contractor employs one or more illegally staying third-country nationals; the social-law inspectors may prove that knowledge by any means. The guidance page says the same for a non-professional principal (guidance, not law).","evidenceIds":["e1","e2","e3","e7","e8","e11"]},"conditions":[{"text":"Exclusively private purposes; the principal is a natural person; outside a subcontracting arrangement (its own contractor).","evidenceIds":["e1","e2"]}],"timing":[{"text":"§ 3 in this wording and the § 1 exclusion were inserted by art. 3 of the decree of 27 June 2025, in force on 1 January 2026 according to the Justel note. The earlier § 3, 1° punished any principal outside subcontracting on the same prior-knowledge basis, without the private-purpose condition.","evidenceIds":["e5","e6"]},{"text":"Book I of the Criminal Code (Act of 29 February 2024) entered into force on 1 September 2026 (art. 38), as did art. 1, third paragraph, of the Act of 5 March 1952 (Act of 16 March 2026); the level-2 reading and x8 fine multiplication apply to facts from that date, earlier facts keep the surcharge reading.","evidenceIds":["e14","e11","e12","e17"]}],"quantities":[{"text":"The fine is multiplied by the number of foreign nationals concerned, but the multiplied fine may not exceed one hundred times the maximum fine.","evidenceIds":["e4"]},{"text":"The penalty amounts of art. 12/4 (six months to three years and/or EUR 600 to 6,000) are the nominal amounts of the special law. For facts from 1 September 2026 Book I of the Criminal Code applies to this offence (Flemish art. 16 of the Act; Criminal Code art. 77), and art. 78, § 1, 7° reads the penalty (maximum three years' imprisonment) as a level-2 penalty; under its second paragraph the minimum and maximum fine are the statutory amounts multiplied by 8 (EUR 4,800 to 48,000, multiplied by the number of foreign nationals concerned), and under art. 78, § 6 the judge may not impose a heavier penalty than the special law provides. How the one-hundred-times cap combines with the x8 multiplication is not stated in the archived texts and stays unknown. Art. 1, third paragraph, of the Act of 5 March 1952 (added by art. 2 of the Act of 16 March 2026, in force 1 September 2026) sends special laws and regulations that set no penalty level to art. 78, § 1, second paragraph, of the Criminal Code, so the multiplication by 8 is the reading of these amounts; the explanatory memorandum of the Social Penal Code bill (Chamber 56-1373/001) reads the 2.5 surcharge decimes of art. 1, first paragraph, on top (a multiplication by 10), which is a parliamentary reading and not law (open question 49 in docs/open-questions-details.md, closed on 10 December 2026 on the value of the legal instruments, 8).","evidenceIds":["e8","e9","e10","e11","e13","e14","e15","e16","e17"]},{"text":"For facts before 1 September 2026 the statutory fine amounts are increased by the criminal surcharges (opdeciemen) applicable at the time of the facts (Criminal Code art. 78, § 1, second paragraph).","evidenceIds":["e11","e12"]}],"limitations":["Only § 3 and the last paragraph of § 1 are stated. A construction company is usually the contractor of such a principal, not the principal; it may be asked about this regime by private clients. The professional principal's regime (§ 1) is in lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e; the indirect-link rule (§ 2) is in lk-6bccbf7d-2890-4358-8016-26daeeaeece4.","The guidance page speaks of a principal that is 'geen professionele opdrachtgever'; the binding text uses 'opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden', which this record follows.","Regional rule (Flemish Region): art. 12/4_VLAAMS_GEWEST of the Act of 30 April 1999 as consolidated by Justel (version marked 'TOEKOMSTIG RECHT', with the decree of 27 June 2025, art. 3, noted in force on 1 January 2026). The decree of 27 June 2025 is not archived and is known only through this consolidation; the Brussels and Walloon regimes were not examined.","The infringements referred to (art. 12/1, § 1 and art. 12/2 of the Act; art. 22, 1° of the decree of 15 October 2021) were not analysed for this record. The penalty amounts in the consolidated text are the nominal amounts of the special law; their reading under Book I of the Criminal Code is stated in quantities. Whether an administrative-fine alternative exists under the Flemish decree of 30 April 2004 was not established and stays unknown.","The Flemish guidance page (flemish-chain-liability-page) describes the same rule in terms of 'aansprakelijkheid'; in law the consequence is punishability under art. 12/4, not civil liability. The page is kept only as corroboration.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule; Flie never assesses residence status or prior knowledge.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-c7cd0d76-b5c0-45ad-b238-59490300ef4a, which two blind Opus initial reviews (run-lr5-opus-w12-d83b-a and -b) found joined the direct-link, indirect-link and private-principal rules and stated them from the guidance page only; this record states § 3 with § 1, last paragraph from the binding text, in the statutory wording.","LR5 improvement 2026-12-16 (Opus, after blind final reviews run-lr5-opus-w12-d845-fa and -fb): the nominal penalty of art. 12/4 was presented without its in-force reading. Added the reading under Criminal Code Book I (Flemish art. 16 of the Act; Criminal Code arts. 77 and 78, § 1, 7°, second paragraph and § 6; Book I in force 1 September 2026, art. 38): level 2, fines x8 (EUR 4,800 to 48,000 per foreign national), no heavier penalty than the special law; surcharges for earlier facts. As in lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468; other consequences of art. 78 and the interaction of the 100x cap with x8 are not stated.","LR5 improvement 2026-12-16 (Opus, after blind final reviews run-lr5-opus-w12-fin2-fa and -fb): cited art. 1, third paragraph, of the Act of 5 March 1952 (added by the Act of 16 March 2026, in force 1 September 2026; criminal-surcharges-act-1952-03-05, p-ffcd467d4bd7204ab2e43494) as the basis of the multiplication by 8 for facts from 1 September 2026, and recorded that the explanatory memorandum's reading of 2.5 surcharge decimes on top (x10) is a parliamentary reading, not law (open question 49, closed 10 December 2026). The final review's proposal to add x1.25 on top of x8 was dismissed on that paragraph and art. 78, § 1, second paragraph ('vermenigvuldigd met 8').","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e14","e17"],"note":"Latest start among the parts this record states: the sanction text tied to the new Criminal Code, in force from 1 September 2026. The quoted § 3 of the Act of 30 April 1999 has its wording since 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-c7cd0d76-b5c0-45ad-b238-59490300ef4a","evidenceIds":["e1","e7"],"note":"Private natural-person principal rule of art. 12/4, § 3 and § 1, last paragraph, split from the compound guidance-based record."},{"type":"EXCEPTION_TO","target":"lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e","evidenceIds":["e1"],"note":"§ 1, last paragraph: § 1 (the record of the written-declaration and due-diligence conditions) does not apply to this principal."}]}
```

## lk-a3bc2b8e-9ed3-4509-80d9-0f882d2d8515

- inputSha256: `bf9beef6a553001ca57a895ec659a6fc1be6f404c56eb56b8860a42df0af3c68`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-43e9714899f677a406998571 (context), foreign-workers-act-1999-recopy-2026-12/p-60c5f4f0b756908dd8f273fd (cited), foreign-workers-act-1999-recopy-2026-12/p-e4fd9011c2bfd869e0941e3f (context), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3bc2b8e-9ed3-4509-80d9-0f882d2d8515","kind":"obligation","title":"Employer wishing to employ a third-country national must check beforehand that the person holds a valid residence permit or other authorisation to stay, keep a copy or its data available for the inspectors at least for the duration of the employment, and declare the start and end of the employment (Act of 30 April 1999, art. 4/1, from 4 March 2013; repealed for the Brussels-Capital Region from 1 October 2024)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-60c5f4f0b756908dd8f273fd","quote":"Art. 4/1. [1 De werkgever die een onderdaan van een derde land wenst tewerk te stellen moet :"},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-60c5f4f0b756908dd8f273fd","quote":"1° vooraf nagaan of deze beschikt over een geldige verblijfsvergunning of een andere machtiging tot verblijf;"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-60c5f4f0b756908dd8f273fd","quote":"2° ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van de verblijfsvergunning of een andere machtiging tot verblijf beschikbaar houden voor de bevoegde inspectiediensten;"},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-60c5f4f0b756908dd8f273fd","quote":"3° aangifte doen van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de wettelijke en reglementaire bepalingen.]1"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-60c5f4f0b756908dd8f273fd","quote":"(1)<Ingevoegd bij W 2013-02-11/13, art. 13, 004; Inwerkingtreding : 04-03-2013>"},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"(NOTA: Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024> )"}],"actor":{"text":"An employer who wishes to employ a national of a third country.","evidenceIds":["e1"]},"action":{"text":"Must (1°) check beforehand whether the person holds a valid residence permit or another authorisation to stay; (2°) keep a copy or the data of that permit or authorisation available for the competent inspection services at least for the duration of the employment; and (3°) declare the start and end of the employment in accordance with the legal and regulatory provisions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The Act is repealed for the Brussels-Capital Region by the ordinance of 1 February 2024 from 1 October 2024, so art. 4/1 does not apply there from that date; any Brussels rule replacing it is not archived and stays unknown.","evidenceIds":["e6"]}],"timing":[{"text":"Check before the employment starts; keep the copy or data at least for the duration of the employment; art. 4/1 in force since 4 March 2013.","evidenceIds":["e2","e3","e5"]}],"limitations":["Split successor (LR5 improvement 2026-12-16) of lk-ac6788d8-052b-4e64-b381-feec20085732, which combined this federal-text duty with the Flemish art. 12/2 penalty; the penalty is now lk-8de24940-1a82-4ebe-a9ae-99d63303431a (BE-VLG). Two blind Opus reviews (run-lr5-opus-w12-78f8-a/-b) asked for the split and for the Brussels repeal to be a condition.","Source: Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text updated to 9 July 2026 (foreign-workers-act-1999); art. 4/1 is shown as one text without regional variants. The title block (p-1ebd6ae9f0cab141cfb0f6ce) also notes a repeal by the Act of 9 May 2018 (from 24 December 2018) 'except as regards young au pairs'; how that note relates to the regional application of art. 4/1, which the consolidation still shows in force with regional penal variants, was not verified. The authentic Belgian Official Gazette text was not read.","Penalties differ by region: the Flemish art. 12/2 punishes 1° and 2° (lk-8de24940-1a82-4ebe-a9ae-99d63303431a); the Walloon and German-speaking penalty provisions and the penalty for 3° (declaration) were not read. Art. 4/1, 3° refers only to a declaration 'in accordance with the legal and regulatory provisions'; which declaration is meant (for example Dimona) is not stated in this article and is not asserted here.","A copy of a residence permit is personal data; keep it only as long as needed. No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-01","evidenceIds":["e6"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region, which the record names as a limit of the rule. Art. 4/1 of the Act of 30 April 1999 itself applies from 4 March 2013."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ac6788d8-052b-4e64-b381-feec20085732","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor: the art. 4/1 employer duties (federal text), without the Flemish penalty."}]}
```

## lk-ba06dbda-c8d3-4dd0-8ceb-2d480d231a02

- inputSha256: `9d39053d7f5469f79a95a4051ec05d7744cef7900cfab78a1f6a3fd031170ec0`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context), foreign-workers-act-1999-recopy-2026-12/p-aa6658824a85dd3ab06c5467 (cited), foreign-workers-act-1999-recopy-2026-12/p-ba817bd23ce901aabde72907 (cited), foreign-workers-act-1999-recopy-2026-12/p-4013ee0ce472ff1674aa093f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba06dbda-c8d3-4dd0-8ceb-2d480d231a02","kind":"amendment","title":"Flemish art. 12/4 from 1 January 2026 (decree of 27 June 2025): principal added; the written statement and, for a risk-sector direct (sub)contractor, due diligence are cumulative conditions for not being punished, lost where the party knew beforehand; private-purpose principals excluded from § 1 and liable only with knowledge","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"[4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"[5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden.]4"},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>"},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4."},{"id":"e10","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft"},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"niet bestraft als aan al de volgende voorwaarden is voldaan:"},{"id":"e12","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"hebben een schriftelijke verklaring waarin hun rechtstreekse"},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e14","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond."},{"id":"e15","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorie"}],"actor":{"text":"Principal (opdrachtgever), contractor and intermediate contractor in Flanders.","evidenceIds":["e2"]},"action":{"text":"From 1 January 2026 § 1 also punishes a principal (opdrachtgever), besides the contractor and the intermediate contractor, when its direct contractor or subcontractor commits one of the listed offences. The principal, contractor and intermediate contractor are not punished only if all conditions are met: (1) they hold a written statement in which the direct (sub)contractor confirms it does not and will not employ illegally staying third-country nationals (or work as self-employed without the required residence right); and (2) where the direct (sub)contractor belongs to a risk sector (from 19 July 2026: or risk activity) set by the Flemish Government after SERV advice, they apply due diligence when appointing it (having the listed data supplied, asking again where data are missing, and reporting a refusal to the social inspectors in the way the government sets; the reporting sentence names only the contractor and the intermediate contractor). Even when they meet these conditions they are still punished if, before the offence, they knew that their direct (sub)contractor employed illegally staying third-country nationals (or exercised self-employed activity without the required residence right); the inspectors may prove that knowledge by any means.","evidenceIds":["e2","e11","e12","e3","e4","e15","e9","e13","e14"]},"conditions":[{"text":"The principal is also added to the knowledge-based liability for indirect subcontractors (§2).","evidenceIds":["e10"]}],"exceptions":[{"text":"A natural-person principal hiring a contractor for exclusively private purposes is outside §1, but is punished under §3 if it knew beforehand that its contractor employed illegally staying third-country nationals.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Inserted by the decree of 27 June 2025 from 1 January 2026; \"or activities\" and the power to add conditions by the decree of 19 June 2026 from 19 July 2026. Justel marks this version \"toekomstig recht\"; the 19 July 2026 date falls after the update date this copy states (9 July 2026).","evidenceIds":["e1","e7","e8"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 12/4, 'TOEKOMSTIG RECHT' version.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The Flemish Region variant (Art. X_VLAAMS_GEWEST) is the text read; federal, Walloon and German-speaking variants differ. Note: in the sixth paragraph the reporting sentence still names only 'de aannemer en de intermediaire aannemer' although the principal must also ask for the data; art. 79/2 of the government decree names all three. The decrees of 27 June 2025 and 19 June 2026 themselves were not read.","Second-reader check 2026-12-08: the timing claim said both dates precede 9 July 2026. 19 July 2026 is later than the copy's stated update date (title block, \"tekstbijwerking tot 09-07-2026\", not quoted here), which explains the \"toekomstig recht\" label; the sentence was corrected. Note that the version Justel shows as current carries no [4] changes although footnote (4) dates them from 1 January 2026, so this later version is the one to read for 2026. The drafting gap in the sixth paragraph was confirmed in the passage: the reporting sentence names only \"de aannemer en de intermediaire aannemer\".","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","LR5 improvement 2026-12-16: the action said the principal is liable 'unless it holds the written statement'; two blind Opus reviews (run-lr5-opus-w12-78f8-a/-b) found that this overstated the safe harbour. It now states the statement and (for risk-sector direct (sub)contractors) due diligence as cumulative conditions and adds the seventh paragraph of § 1 (still punished with prior knowledge, proof by any means). The decree of 27 June 2025 is known only through the Justel consolidation (footnote 4); the decree of 19 June 2026 is footnote 5. Risk sectors and further conditions are set by the Flemish Government in art. 79/3 of the government decree of 7 December 2018 (inserted by the decree of 24 October 2025, lk-ad14ddab-ac00-4ff3-af9f-a121fc88fd63, under which all art. 30bis, § 1, 1° works were covered), narrowed from 16 October 2026 by the decree of 4 September 2026 (lk-7775bc63-3f0b-4634-85dd-cd4c66f39246, lk-81af1b60-17ac-432a-8eee-9c835fbd3900) with small-works thresholds (lk-2661e5c8-284c-4221-b5c9-821a9f479f04); the data request and report are in art. 79/2 (lk-63e7d908-4aab-472d-a92b-fd156b86a1a9). The § 1 penalty (six months to three years and/or a fine of EUR 600 to 6,000, multiplied by the number of foreign nationals, capped at 100 times the maximum) is, under Flemish art. 16, read for facts from 1 September 2026 under art. 78 of Book I of the Criminal Code (level 2, fine amounts multiplied by 8; earlier facts with the surcharges then applicable); see lk-8de24940-1a82-4ebe-a9ae-99d63303431a for the same conversion of the art. 12/2 penalty. The Act is repealed for the Brussels-Capital Region from 1 October 2024; this record is the Flemish variant only.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-19","evidenceIds":["e8"],"note":"Latest marker in the quoted parts of Art. 12/4 of the Act of 30 April 1999 (Flemish Decree of 19 June 2026). The main wording applies from 1 January 2026. Flemish Region only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe943985-511c-4fdb-a958-933ecbef7313

- inputSha256: `47bf7fff00e79707e90081c1e4809d71e90363dfd6bc07bcefd40ed52fa8225c`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-aa6658824a85dd3ab06c5467 (cited), foreign-workers-act-1999-recopy-2026-12/p-ba817bd23ce901aabde72907 (cited), foreign-workers-act-1999-recopy-2026-12/p-4013ee0ce472ff1674aa093f (context), foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (context), flemish-chain-liability-page/p-78fbcd76e7e7ca52d4a9e20e (context), flemish-chain-liability-page/p-f96f22644bdd902bb6d1be4d (cited), flemish-chain-liability-page/p-8048b88b1fe9b1be568ec636 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe943985-511c-4fdb-a958-933ecbef7313","kind":"obligation","title":"Chain-liability data under Flemish art. 12/4: each party is a GDPR controller; personal data kept no longer than needed and at most ten years after the appointment ends","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679"},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e7","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"2° [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e10","sourceId":"flemish-chain-liability-page","passageId":"p-f96f22644bdd902bb6d1be4d","quote":"U houdt de documenten bij voor inzage door de inspectiediensten, en dit tot vijf jaar na de samenwerking."},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op"},{"id":"e12","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>"}],"actor":{"text":"The principal, the contractor, the intermediate contractor and the direct contractor or subcontractor, each for the due-diligence data. A natural person who uses a contractor for exclusively private purposes is not covered.","evidenceIds":["e11","e1","e5"]},"action":{"text":"Each acts as controller under GDPR art. 4(7) for the personal data supplied (personal, residence and employment data of the subcontractor's foreign workers and self-employed).","evidenceIds":["e1","e11","e4"]},"conditions":[{"text":"The due-diligence duty for which the data are collected applies where the direct contractor or subcontractor belongs to the risk sectors or risk activities.","evidenceIds":["e9"]}],"exceptions":[{"text":"Art. 12/4, § 1, including the controller and retention rules, does not apply to a principal who is a natural person and uses a contractor for exclusively private purposes.","evidenceIds":["e5"]}],"timing":[{"text":"Keep the data only as long as necessary for the due-diligence purposes, with a maximum of ten years after the appointment of the contractor or subcontractor ends.","evidenceIds":["e2"]},{"text":"This wording applies from 1 January 2026: the decree of 27 June 2025 took effect on that date, and art. 6 of the decree of 27 October 2023, which introduced the retention rule, was postponed from 1 January 2025 to 1 January 2026.","evidenceIds":["e6","e7","e8","e3"]},{"text":"Guidance, not law: the Flemish chain-liability page says that the documents are kept for inspection until five years after the cooperation ends. The Act itself sets only the ten-year maximum.","evidenceIds":["e10","e2"]}],"quantities":[{"text":"Maximum retention: 10 years after the end of the appointment.","evidenceIds":["e2"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 12/4, §1, ninth and tenth paragraphs (the version that applies from 1 January 2026).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","Justel still prints this version of art. 12/4 under the heading 'TOEKOMSTIG RECHT' (e3), although its notes date it from 1 January 2026. A later amendment, by the decree of 19 June 2026 (from 19 July 2026), concerns the risk sectors and activities; which ones the Flemish Government lists is not recorded here.","The Flemish Region variant (Art. X_VLAAMS_GEWEST) is the text read; federal, Walloon and German-speaking variants differ. Directly relevant to Flie's retention design: a ten-year maximum, not a minimum. The legal basis for processing (art. 6 GDPR) and data-subject information duties were not read.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-19","evidenceIds":["e12"],"note":"Latest marker in the quoted parts of Art. 12/4 of the Act of 30 April 1999 (Flemish Decree of 19 June 2026). The rest applies from 1 January 2026. Flemish Region only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a585201b-fd68-4e71-9a52-7bec74379e87

- inputSha256: `52e9df0fc79a1ceae7dde53e1ec5defe4ddc0dd7f3384d5834aec29317dc1fee`
- dependencyDigests: `{"lk-3ac4ddab-6cb0-4530-a293-6bb1638af75d": "28435359760177bac79f3dc55b5bfc1f43a1c35f6c62153c4f52ab62436911ef"}`
- passages: fps-asbestos-faq/p-5ec0b8f29cb693b5bb88e870 (context), fps-asbestos-faq/p-15775ccd20faffdcf69643af (cited), fps-asbestos-faq/p-a7d0cc0dfef8d6f3972b62e3 (cited), fps-asbestos-faq/p-90de5414319118468b365f02 (context), wellbeing-at-work-code-2017/p-ee18b609d0dc6794fa4f4603 (context), wellbeing-at-work-code-2017/p-2d82f22ddfead13acfa39e12 (cited), wellbeing-at-work-code-2017/p-c900bfec86466fd81b3f7f47 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a585201b-fd68-4e71-9a52-7bec74379e87","kind":"reference","title":"Asbestos FAQ (guidance, not law): a plumber, electrician, construction worker or handyman must always ascertain whether the material worked on contains asbestos, because even small works such as drilling or sawing cause exposure; when the works are carried out in a company (for an employer), they may not start until the relevant parts of that employer's inventory are made available; in the Codex these duties lie on the employer of the outside undertaking (art. VI.3-10), not on its employees personally, and the inventory request and no-start rule apply only to works for an employer, not to works for a self-employed person or a private individual","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-asbestos-faq","passageId":"p-15775ccd20faffdcf69643af","quote":"Ja, u moet er zich altijd van vergewissen of het materiaal waarop u werkt al dan niet asbest bevat, zodat de nodige beschermingsmaatregelen kunnen getroffen worden."},{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-15775ccd20faffdcf69643af","quote":"Werkzaamheden (reparatie, onderhoud, schoonmaak, ...) - hoe klein ook - op zulke materialen waarbij bijvoorbeeld geboord of gezaagd wordt, veroorzaken immers blootstelling aan asbest."},{"id":"e3","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"De werken mogen niet gestart worden zolang de relevante delen van de inventaris niet ter beschikking zijn gesteld."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"treft, vooraleer de werken aan te vatten, alle nodige maatregelen om de materialen te identificeren waarvan vermoed wordt dat ze asbest bevatten."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"Het is hem verboden de werkzaamheden aan te vatten, zolang de relevante delen van de inventaris hem niet ter beschikking zijn gesteld."},{"id":"e6","sourceId":"fps-asbestos-faq","passageId":"p-15775ccd20faffdcf69643af","quote":"Wanneer u als werknemer van buitenaf in een bedrijf dergelijke werken moet uitvoeren"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"Wanneer hij deze werken voor een werkgever uitvoert vraagt hij aan deze werkgever de delen van de inventaris"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"(1)<KB 2023-02-12/02, art. 5, 021; Inwerkingtreding : 09-03-2023>"}],"actor":{"text":"Per the FAQ, tradespeople (plumbers, electricians, construction workers, handymen). In the Codex, the employer of the outside undertaking that comes to carry out maintenance, repair, removal or demolition works.","evidenceIds":["e1","e4"]},"action":{"text":"Per the FAQ, always ascertain whether the material worked on contains asbestos, so that the necessary protective measures can be taken. Binding text (art. VI.3-10 § 1): before starting, the employer of the outside undertaking takes all necessary measures to identify materials suspected of containing asbestos.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Per the FAQ, this concerns all works, however small (repair, maintenance, cleaning), on such materials, for example drilling or sawing.","evidenceIds":["e2"]}],"timing":[{"text":"Only for works carried out for an employer: the works may not start as long as the relevant parts of that employer's inventory have not been made available. In the FAQ the sentence closes the answer on working in a company (een bedrijf); in the Codex (art. VI.3-10 § 1) the inventory request and this prohibition bind the employer of the outside undertaking when it carries out the works for an employer. For works for a self-employed person or a private individual only the identification duty applies.","evidenceIds":["e3","e5","e6","e7"]}],"limitations":["Source of the FAQ statements: Source: FOD WASO web page 'Vragen en antwoorden over asbest' (archived snapshot; the page says it was last updated on 30/06/2026). This is guidance by the federal public service, not law and not a legal duty in itself: it explains title 3 (asbestos) and title 4 (asbestos removers) of book VI of the Codex on well-being at work, as amended by the royal decree of 19 December 2025, and the Welfare Act. Current force on 8 December 2026 not certified.","The FAQ's 'u' addresses tradespeople, including employees; the Codex puts the identification duty and the no-start rule on the employer of the outside undertaking (lk-c00e6613-0b49-4f7c-a7c4-3843a08623cf). An employee's own duties follow from the worker obligations of the Welfare Act, which were not read for this record. Whether art. VI.3-10 also binds a self-employed tradesperson without staff was not verified and stays unknown.","The FAQ's construction-year proportionality (for buildings built after 2001 a correct statement of the construction year normally suffices) is given for the employer's own inventory, not in this answer; whether it limits the identification steps of an outside employer is not stated and stays unknown.","For Flie: a work order could record that the company checked for asbestos and holds the inventory extract before work starts; Flie does not decide whether material contains asbestos and never blocks check-in on it.","LR5 improvement 2026-12-11: created as a successor of lk-981b0c8e-6d72-4e95-ae19-c053ca2d0b1e after the initial reviews run-lr5-opus-w2-053a-a and run-lr5-opus-w2-053a-b (ATOMICITY); claims re-read against the original passages cited here.","LR5 improvement 2026-12-11: after the final reviews run-lr5-opus-w2-finF3-a and run-lr5-opus-w2-finF3-b (SCOPE) the title limits the no-start rule to works for an employer (in a company), as art. VI.3-10 § 1, second and third sentences, does (e7); at a private individual's home or for a self-employed client the Codex sets only the identification duty. Reading: the FAQ's no-start sentence closes its paragraphs on working in a company (e6), and its separate answer on renovating a private home asks only for identification before the works.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-03-09","evidenceIds":["e8"],"note":"Start of the wording of Art. VI.3-10 § 1 of the Code on well-being at work (Royal Decree of 12 February 2023). An earlier wording applied before. The later change of 22 December 2025 does not touch the quoted part. The date is that of the Code on well-being at work; the FAQ parts of the record are undated guidance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-981b0c8e-6d72-4e95-ae19-c053ca2d0b1e","evidenceIds":["e1","e2","e3"],"note":"Independently amendable claim taken out of the historical composite record, with its original evidence."},{"type":"DEPENDS_ON","target":"lk-3ac4ddab-6cb0-4530-a293-6bb1638af75d","evidenceIds":["e4","e5","e7"],"note":"The binding identification duty and no-start rule of art. VI.3-10 § 1 are recorded in the target; this record holds the FAQ's worker-level phrasing."}]}
```

## lk-bcaf6025-1641-4d12-b51f-371bb2d70d05

- inputSha256: `3591f71e49ae1a44dd592d4b53fa43bd429a22a85eff300b7afdf06f6a23eb12`
- dependencyDigests: `{}`
- passages: fps-asbestos-faq/p-15775ccd20faffdcf69643af (context), fps-asbestos-faq/p-a7d0cc0dfef8d6f3972b62e3 (cited), fps-asbestos-faq/p-90de5414319118468b365f02 (context), wellbeing-at-work-code-2017/p-2d82f22ddfead13acfa39e12 (context), wellbeing-at-work-code-2017/p-c900bfec86466fd81b3f7f47 (cited), wellbeing-at-work-code-2017/p-f7374c7f111037c04ec86788 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bcaf6025-1641-4d12-b51f-371bb2d70d05","kind":"obligation","title":"Asbestos FAQ (guidance, not law), read with Codex art. VI.3-11: where the inventory shows asbestos in the undertaking, the employer draws up a management programme to keep the exposure of workers, whether or not its own staff, as low as possible; it includes a regular assessment at least once a year by visual inspection, the prevention measures and the measures, with a work schedule, for material in bad condition or where it can be disturbed or damaged; the programme is regularly updated; removal has priority, but other measures (fixing, encapsulating, maintaining or repairing) are temporarily allowed where the risk analysis of art. VI.3-15 shows they protect better pending removal and they do not make later removal harder","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"Wanneer uit deze inventaris blijkt dat er asbest in de onderneming aanwezig is, stelt de werkgever een beheersprogramma op."},{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden."},{"id":"e3","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal"},{"id":"e4","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden"},{"id":"e5","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"De prioriteit moet liggen bij verwijdering."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"De werkgever die uit de inventaris opmaakt dat er asbest aanwezig is in zijn onderneming, stelt een beheersprogramma op."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"Dit programma wordt regelmatig bijgewerkt."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"Prioriteit wordt toegekend aan de verwijdering van asbesthoudend materiaal."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"Andere maatregelen, die kunnen inhouden dat het asbesthoudend materiaal wordt gefixeerd, ingekapseld, onderhouden of hersteld, zijn tijdelijk toegelaten indien de risicoanalyse bedoeld in artikel VI.3-15 aantoont dat deze een betere bescherming bieden in afwachting van verwijdering, en indien de verwijdering achteraf niet wordt bemoeilijkt door de toepassing van deze maatregelen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"de toe te passen preventiemaatregelen;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c900bfec86466fd81b3f7f47","quote":"(1)<KB 2025-12-19/29, art. 10, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Employer whose inventory shows that asbestos is present in its undertaking.","evidenceIds":["e1","e6"]},"action":{"text":"Draws up a management programme to keep the exposure of workers, whether or not they belong to its own staff, as low as possible, containing a regular assessment at least once a year by visual inspection of the asbestos, the prevention measures to apply, and the measures, with a corresponding work schedule, for material in bad condition or in places where it can be disturbed or damaged; removal has priority.","evidenceIds":["e1","e2","e3","e4","e5","e6","e8","e10"]},"conditions":[{"text":"The inventory shows that asbestos is present in the undertaking.","evidenceIds":["e1","e6"]}],"exceptions":[{"text":"Codex art. VI.3-11 § 2, last paragraph (from 22 December 2025): other measures, such as fixing, encapsulating, maintaining or repairing the material, are temporarily allowed if the risk analysis of art. VI.3-15 shows they give better protection pending removal and they do not make later removal harder.","evidenceIds":["e9"]}],"timing":[{"text":"Visual inspection of the state of the asbestos at least once a year; the programme is regularly updated (Codex art. VI.3-11 § 1).","evidenceIds":["e3","e7"]}],"limitations":["Source: FOD WASO web page 'Vragen en antwoorden over asbest' (archived snapshot; the page says it was last updated on 30/06/2026). This is guidance by the federal public service, not law and not a legal duty in itself. FAQ passage p-a7d0cc0dfef8d6f3972b62e3; Codex art. VI.3-11 (p-c900bfec86466fd81b3f7f47) read on 2026-12-11.","Codex text read in the archived Justel consolidation of the Code on well-being at work (wellbeing-at-work-code-2017, Dutch), with the wording inserted by the royal decree of 19 December 2025 (in force 22 December 2025 per the Justel notes); force on 11 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and some accented letters with U+FFFD, so some quotes stop mid-phrase.","Art. VI.3-12 (the programme is adapted after advice of the prevention advisers and submitted to the Committee for advice) sits in the same Codex passage and is not claimed here.","Negative scenario: an employer whose inventory finds no asbestos needs no management programme under this rule; an employer whose risk analysis shows that encapsulation protects better pending removal may encapsulate temporarily.","For Flie: a yearly visual-inspection reminder for the company's own buildings could sit next to the inventory document; Flie must show dates as the company's own record.","LR5 improvement 2026-12-11: split from lk-59644f39-16ff-456e-b9ff-b6c1fc3d78bd (management programme only); added the Codex art. VI.3-11 § 2 temporary alternatives to removal.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e11"],"note":"Start of the present Art. VI.3-11 of the Code on well-being at work (Royal Decree of 19 December 2025). An earlier wording applied before. The date is that of the Code on well-being at work; the FAQ parts of the record are undated guidance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-59644f39-16ff-456e-b9ff-b6c1fc3d78bd","evidenceIds":["e1","e2","e3","e4"],"note":"Management-programme part of the compound FAQ record; e3 and e5 repeat the original's e8 and e9 from the same FAQ passage."}]}
```

## lk-ca079678-5525-4483-8b07-d46ae1adc00c

- inputSha256: `10cb89051243a09aa5f4d5870e4b700867fef4e1a80134a91ac56e4bfdc6b275`
- dependencyDigests: `{}`
- passages: fps-asbestos-faq/p-5ec0b8f29cb693b5bb88e870 (context), fps-asbestos-faq/p-15775ccd20faffdcf69643af (cited), fps-asbestos-faq/p-a7d0cc0dfef8d6f3972b62e3 (cited), fps-asbestos-faq/p-90de5414319118468b365f02 (context), wellbeing-at-work-code-2017/p-38f3868b99f267f3785adffb (context), wellbeing-at-work-code-2017/p-ee18b609d0dc6794fa4f4603 (cited), wellbeing-at-work-code-2017/p-2d82f22ddfead13acfa39e12 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca079678-5525-4483-8b07-d46ae1adc00c","kind":"obligation","title":"Codex on well-being at work art. VI.3-9, restated by the asbestos FAQ: the employer in whose establishment workers of an outside undertaking carry out work that may expose them to asbestos risks hands a copy of the relevant part of the asbestos inventory, against acknowledgement of receipt, to the employer of those workers; the FAQ addresses the copy to the outside worker and adds (guidance, legal basis not identified here) that a self-employed tradesperson working in the undertaking is informed of the risks and the protective measures there","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-15775ccd20faffdcf69643af","quote":"is de werkgever van het bedrijf waar u die werken gaat uitvoeren verplicht u een kopie van zijn asbestinventaris te bezorgen"},{"id":"e3","sourceId":"fps-asbestos-faq","passageId":"p-15775ccd20faffdcf69643af","quote":"en informatie krijgen over de in het bedrijf te respecteren beschermingsmaatregelen."},{"id":"e4","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"is de werkgever van dat bedrijf verplicht u te informeren over de risico’s, en over de maatregelen die in dat bedrijf genomen worden om het welzijn van de werknemers te beschermen."},{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ee18b609d0dc6794fa4f4603","quote":"De werkgever in wiens inrichting werkzaamheden worden uitgevoerd door werknemers van een onderneming van buitenaf die kunnen worden blootgesteld aan risico's te wijten aan asbest, overhandigt een kopie van het relevante deel van de inventaris tegen ontvangstbewijs aan de werkgever van die werknemers."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer in whose establishment workers of an outside undertaking carry out work (host employer).","evidenceIds":["e1"]},"action":{"text":"Hands a copy of the relevant part of the asbestos inventory, against acknowledgement of receipt, to the employer of the outside workers (art. VI.3-9).","evidenceIds":["e1"]},"conditions":[{"text":"The outside workers may be exposed to risks due to asbestos in that work.","evidenceIds":["e1"]},{"text":"Per the FAQ (guidance), the outside worker is to be warned when the work may bring him into contact with asbestos and receives information on the protective measures to respect in the undertaking; the Codex addresses the inventory copy to the worker's employer, not the worker.","evidenceIds":["e2","e3"]},{"text":"Per the FAQ (guidance), a self-employed tradesperson carrying out an assignment in the undertaking is informed by its employer of the risks and the measures taken there to protect the workers' well-being. The legal basis of this statement was not identified in the texts read.","evidenceIds":["e4"]}],"limitations":["Source of the FAQ statements: Source: FOD WASO web page 'Vragen en antwoorden over asbest' (archived snapshot; the page says it was last updated on 30/06/2026). This is guidance by the federal public service, not law and not a legal duty in itself: it explains title 3 (asbestos) and title 4 (asbestos removers) of book VI of the Codex on well-being at work, as amended by the royal decree of 19 December 2025, and the Welfare Act. Current force on 8 December 2026 not certified.","Codex text: Justel consolidated Dutch text of the Codex on well-being at work (wellbeing-at-work-code-2017), art. VI.3-9. The counterpart duties of the outside employer (identify suspected asbestos, request the relevant inventory parts, no start until they are made available, stop work on unlisted material) are recorded in lk-c00e6613-0b49-4f7c-a7c4-3843a08623cf.","For Flie: a work order at a client's establishment could hold the client's inventory extract and the date of receipt; Flie does not check its content and never blocks a worker on it.","LR5 improvement 2026-12-11: created as a successor of lk-981b0c8e-6d72-4e95-ae19-c053ca2d0b1e after the initial reviews run-lr5-opus-w2-053a-a and run-lr5-opus-w2-053a-b (ATOMICITY); claims re-read against the original passages cited here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Entry into force that Justel shows for the Code on well-being at work. Art. VI.3-9 carries no amendment marker, so it is read as original text. The date is that of the Code on well-being at work; the FAQ parts of the record are undated guidance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-981b0c8e-6d72-4e95-ae19-c053ca2d0b1e","evidenceIds":["e2","e3","e4"],"note":"Independently amendable claim taken out of the historical composite record, with its original evidence."}]}
```

## lk-de593baa-3029-4938-a714-9e367d38a8b7

- inputSha256: `267086148e7f7d1aac7ae23afebcd5557519012faba25a09d151f173f8be4d92`
- dependencyDigests: `{}`
- passages: fps-asbestos-faq/p-15775ccd20faffdcf69643af (context), fps-asbestos-faq/p-a7d0cc0dfef8d6f3972b62e3 (cited), fps-asbestos-faq/p-90de5414319118468b365f02 (context), wellbeing-at-work-code-2017/p-6597dcf2955fd98eab96b849 (context), wellbeing-at-work-code-2017/p-f94ee421cd150bcb92fdf019 (cited), wellbeing-at-work-code-2017/p-a6efa0efe42b86bd7be7ae98 (cited), wellbeing-at-work-code-2017/p-38f3868b99f267f3785adffb (context), wellbeing-at-work-code-2017/p-6b06288c2c8d04321d5c69e3 (context), wellbeing-at-work-code-2017/p-a46095c2e8cf0a7d7c82e7fc (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-de593baa-3029-4938-a714-9e367d38a8b7","kind":"obligation","title":"Asbestos FAQ (guidance, not law), read with Codex arts. VI.3-4, VI.3-6 and VI.3-7: the employer has an inventory drawn up of all asbestos and asbestos-containing materials in all parts of its buildings and of asbestos-containing work and protective equipment, by an expert inventory taker (an approved laboratory's competent person, an occupational-hygiene prevention adviser or a person competent under other rules such as regional ones), possibly internally; under the Codex the expert is engaged after the Committee's prior advice, an approved laboratory is used where an inspector deems it necessary or the Committee contests the inventory, the inventory is updated yearly and after listed events, and the hard-to-reach exclusion falls away before works that may expose workers","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"De werkgever is verplicht een inventaris te laten opmaken van al het asbest en alle asbesthoudende materialen in alle delen van de gebouwen, met uitzondering van de moeilijk bereikbare gedeelten die onder normale omstandigheden geen blootstelling aan asbest kunnen veroorzaken."},{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"Daarnaast worden ook de asbestbevattende arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats in deze inventaris vermeld."},{"id":"e3","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"Voor het opstellen of uitbreiden van de inventaris moet de werkgever een beroep doen op een expert-asbestinventariseerder, namelijk:"},{"id":"e4","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"een bevoegd persoon van een laboratorium dat erkend is voor de identificatie van asbestvezels in materialen"},{"id":"e5","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"een preventieadviseur gespecialiseerd in arbeidshygiëne, met dezelfde vereiste kennis en expertise;"},{"id":"e6","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"een persoon die op basis van andere regelgeving, waaronder gewestelijke regelgeving (bijvoorbeeld een OVAM-asbestdeskundige), bevoegd is om asbest te inventariseren."},{"id":"e7","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"Een asbestinventaris mag intern worden opgesteld, op voorwaarde dat de inventariseerder onder één van bovenstaande categorieën valt."},{"id":"e8","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"Inventarissen die werden opgesteld vóór het in werking treden van het KB van 19 december 2025, blijven geldig."},{"id":"e9","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"Voor gebouwen die na 2001 zijn gebouwd, volstaat doorgaans een correcte vermelding van het bouwjaar om aan te tonen dat er bij de constructie geen asbesthoudende materialen werden gebruikt."},{"id":"e10","sourceId":"fps-asbestos-faq","passageId":"p-a7d0cc0dfef8d6f3972b62e3","quote":"Indien zich in het gebouw ook geen asbestverdachte arbeidsmiddelen of objecten bevinden, is geen verdere actie vereist."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f94ee421cd150bcb92fdf019","quote":"Voor het opmaken en het uitbreiden van de inventaris doet de werkgever, na voorafgaand advies van het"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f94ee421cd150bcb92fdf019","quote":"Ingeval een met het toezicht belaste ambtenaar het nodig acht, of ingeval van betwisting van de opgestelde inventaris door het"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f94ee421cd150bcb92fdf019","quote":"doet de werkgever voor het opmaken van de inventaris een beroep op een laboratorium, erkend voor de identificatie van asbest in materialen volgens de bepalingen van boek II, titel 6."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a6efa0efe42b86bd7be7ae98","quote":"De preventieadviseur arbeidsveiligheid en de preventieadviseur-arbeidsarts geven elk een schriftelijk advies over de inventaris en over de actualisering en uitbreiding ervan."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"Voor de aanvang van de werkzaamheden, die asbestverwijderingswerken, sloopwerkzaamheden, of andere werkzaamheden die aanleiding kunnen geven tot blootstelling aan asbest kunnen inhouden, breidt de werkgever-opdrachtgever van deze werkzaamheden, de in"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"bedoelde inventaris uit met gegevens over de aanwezigheid van asbest en asbesthoudend materiaal in de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"Deze inventaris wordt jaarlijks geactualiseerd, alsook na elke gebeurtenis of actie die aanleiding geeft tot een verandering in de toestand van het aanwezige asbesthoudend materiaal, na verwijdering van asbesthoudend materiaal,"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"na inkapseling van asbesthoudend materiaal,"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"en na detectie van asbesthoudend materiaal dat niet in de inventaris is vermeld."},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f94ee421cd150bcb92fdf019","quote":"(1)<KB 2025-12-19/29, art. 8, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a46095c2e8cf0a7d7c82e7fc","quote":"(2)<KB 2025-12-19/29, art. 6, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Employer, for all parts of its buildings and its work and protective equipment at the workplace.","evidenceIds":["e1","e2"]},"action":{"text":"Has an inventory drawn up of all asbestos and asbestos-containing materials in all parts of the buildings, listing also asbestos-containing work and protective equipment, using an expert inventory taker.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Expert inventory takers (FAQ): a competent person of a laboratory approved for identifying asbestos fibres in materials, a prevention adviser specialised in occupational hygiene with the same knowledge, or a person competent under other rules such as regional ones; the inventory may be drawn up internally by such a person.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Codex art. VI.3-6 (from 22 December 2025): the employer calls on the expert after prior advice of the Committee for prevention and protection at work; where an inspector deems it necessary, or the Committee contests the inventory, the employer has the inventory drawn up by a laboratory approved for identifying asbestos in materials under book II, title 6.","evidenceIds":["e11","e12","e13"]},{"text":"Codex art. VI.3-7: the safety prevention adviser and the occupational physician each give written advice on the inventory and on its update and extension.","evidenceIds":["e14"]}],"exceptions":[{"text":"Hard-to-reach parts that cannot cause exposure under normal conditions are excluded from the inventory (FAQ). Under Codex art. VI.3-4 § 2 this does not hold before asbestos removal, demolition or other works that may expose workers: the employer-client of those works then extends the inventory to those hard-to-reach parts (stated in lk-b82c4880-2a09-40c3-be85-8159ba4e0e85).","evidenceIds":["e1","e15","e16"]},{"text":"FAQ practice, not a legal exception: for buildings built after 2001 a correct statement of the year of construction usually suffices to show that no asbestos-containing materials were used in construction, and if the building also holds no asbestos-suspect work equipment or objects, the FAQ says no further action is needed. Codex art. VI.3-4 states no such exception.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Inventories drawn up before the royal decree of 19 December 2025 entered into force remain valid (FAQ).","evidenceIds":["e8"]},{"text":"Codex art. VI.3-4 § 1: the inventory is updated yearly, after any event or action that changes the state of the asbestos-containing material, after removal, after encapsulation and after detection of asbestos-containing material not listed in it (stated in lk-b82c4880-2a09-40c3-be85-8159ba4e0e85).","evidenceIds":["e17","e18","e19"]}],"limitations":["Source: FOD WASO web page 'Vragen en antwoorden over asbest' (archived snapshot; the page says it was last updated on 30/06/2026). This is guidance by the federal public service, not law and not a legal duty in itself. FAQ passage p-a7d0cc0dfef8d6f3972b62e3; Codex arts. VI.3-4, VI.3-6 and VI.3-7 read on 2026-12-11.","Codex text read in the archived Justel consolidation of the Code on well-being at work (wellbeing-at-work-code-2017, Dutch), with the wording inserted by the royal decree of 19 December 2025 (in force 22 December 2025 per the Justel notes); force on 11 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and some accented letters with U+FFFD, so some quotes stop mid-phrase.","The binding inventory duty is stated in lk-b82c4880-2a09-40c3-be85-8159ba4e0e85 (Codex arts. VI.3-4 and VI.3-5); this record keeps the FAQ's explanation and the expert rules, which no other record states. 'Committee' is the committee for prevention and protection at work; the quotes stop before the word because of the extraction.","Negative scenario: a building part that is hard to reach and cannot cause exposure in normal use need not be inventoried, unless removal, demolition or other works that may expose workers are about to start there.","For Flie: concerns the company's own buildings and depots more than client sites. A document type 'asbestos inventory' with a yearly update reminder would fit Settings; Flie must show any dates as the company's own record.","LR5 improvement 2026-12-11: split from lk-59644f39-16ff-456e-b9ff-b6c1fc3d78bd (inventory only); added the Codex conditions of arts. VI.3-6 and VI.3-7, the yearly and event-driven update and the § 2 extension before works, and labelled the post-2001 point as FAQ practice with its omitted condition.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e20","e21"],"note":"Start of the present wording of Arts. VI.3-4 and VI.3-6 of the Code on well-being at work (Royal Decree of 19 December 2025). An earlier wording applied before. The date is that of the Code on well-being at work; the FAQ parts of the record are undated guidance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-59644f39-16ff-456e-b9ff-b6c1fc3d78bd","evidenceIds":["e1","e2","e3","e4"],"note":"Inventory part of the compound FAQ record; e1 to e9 repeat the original's quotes e1 to e7, e12 and e13 from the same FAQ passage."}]}
```

## lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0

- inputSha256: `a712f3eae26bf0e9de7a883b2aa617de3f93396bcb818b3ccfa1ffa907a9d599`
- dependencyDigests: `{"lk-79448326-cb1b-4a88-9693-aeafd60330cd": "100a1cdd4e32e8d6fcaac4a9312ed3e603e5f19ca51953cbf1cbb1059c1c93db"}`
- passages: fps-employment-basic-safety-training-faq/p-f3aa944b006aa339856acb18 (context), fps-employment-basic-safety-training-faq/p-5233d09e7237b77d13f7fcd4 (cited), fps-employment-basic-safety-training-faq/p-7165c091619bc5cce97aaafc (cited), fps-employment-basic-safety-training-faq/p-42bc7747c7a34cff8d201b53 (context), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (context), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (cited), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0","kind":"reference","title":"Basic safety training FAQ (guidance, not law): a self-employed person or working partner who relies on the experience presumption (at least five years in the last ten on temporary or mobile sites, art. 50bis § 2, 2°, applied to self-employed persons by art. 50sexies) can give a beginning of proof with the KBO or RSVZ registration and completes it with quotes, contracts and invoices for site work; foreigners prove experience the same way, unless art. 50septies exempts an EU-established employer or self-employed person","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-5233d09e7237b77d13f7fcd4","quote":"Een zelfstandige kan door middel van zijn inschrijving in de kruispuntbank van de ondernemingen of"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-5233d09e7237b77d13f7fcd4","quote":"bewijs leveren van zijn ervaring. Uit de inschrijving in de KBO zal immers blijken wanneer hij zijn"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-5233d09e7237b77d13f7fcd4","quote":"activiteiten heeft aangevat. Hij zal dit begin van bewijs moeten aanvullen via de offertes, contracten"},{"id":"e4","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-5233d09e7237b77d13f7fcd4","quote":"Een meewerkende vennoot kan door middel van zijn inschrijving in de kruispuntbank van de"},{"id":"e7","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-7165c091619bc5cce97aaafc","quote":"ook de vereiste van ervaring van 5 jaar tijdens de afgelopen 10 jaar, niet op hen van toepassing is. De"},{"id":"e8","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-7165c091619bc5cce97aaafc","quote":"Op dezelfde wijze als Belgische aannemers cfr. Supra"},{"id":"e9","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-5233d09e7237b77d13f7fcd4","quote":"de inschrijving bij het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen een begin van"},{"id":"e10","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-5233d09e7237b77d13f7fcd4","quote":"en facturen die betrekking hebben op door hem op bouwplaatsen uitgevoerde activiteiten."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie."},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Self-employed persons and working partners (meewerkende vennoten), Belgian or foreign, who work on a temporary or mobile site and rely on the experience presumption.","evidenceIds":["e1","e4","e8","e11"]},"action":{"text":"Per the FAQ, a self-employed person or working partner can give a beginning of proof of experience with the KBO or RSVZ registration, which shows when the activity started, and completes it with quotes, contracts and invoices for activities carried out on sites; foreigners prove experience in the same way.","evidenceIds":["e1","e2","e3","e4","e8","e9","e10"]},"conditions":[{"text":"The presumption being proven is binding text: art. 50bis § 2, 2° presumes trained whoever can show at least five years of experience in the last ten years from work on a temporary or mobile site, and art. 50sexies, second paragraph, applies the § 2 presumptions to self-employed persons.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Art. 50septies: the training duties of art. 50bis §§ 1 to 3 and art. 50sexies do not apply to employers and self-employed persons established in another EU member state who can show that comparable basic safety training conditions set in that member state are met; for them the Belgian experience proof may not be needed.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Experience presumption: at least 5 years in the last 10 years.","evidenceIds":["e7","e12"]}],"limitations":["Source of the means of proof: Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","The royal decree passages (arts. 50bis § 2, 50sexies and 50septies, royal-decree-2001-01-25, Justel text consolidated to 18 April 2023) are cited for the presumption and the EU exemption; the means of proof (KBO or RSVZ registration, quotes, contracts, invoices) are the FAQ's and are not set by the decree. Whether a working partner is a self-employed person within art. 50sexies was not verified.","For Flie: for working partners and self-employed persons who go on site, the company could record the experience evidence (start date, document references) rather than a course; Flie does not decide whether it suffices.","LR5 improvement 2026-12-11: created as a successor of lk-59417f1c-0828-45a3-924e-d98a9bf1d468 after the initial reviews run-lr5-opus-w2-053a-a and run-lr5-opus-w2-053a-b (ATOMICITY); claims re-read against the original passages cited here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-59417f1c-0828-45a3-924e-d98a9bf1d468","evidenceIds":["e1","e4","e8"],"note":"Independently amendable claim taken out of the historical composite record, with its original evidence."},{"type":"DEPENDS_ON","target":"lk-79448326-cb1b-4a88-9693-aeafd60330cd","evidenceIds":["e11","e12"],"note":"The experience presumption of art. 50bis § 2, 2° (and the art. 50septies exemption for employers) is recorded in the target; art. 50sexies extends the presumptions to self-employed persons."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e15","e16","e17"],"note":"Start of the rule that the FAQ explains, arts. 50bis, 50sexies and 50septies of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, art. 1). It is not the date of the FAQ, which is guidance (archived version of 2 June 2026) and does not say when each answer was first given."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-558aff61-01b4-4970-9911-78e702367965

- inputSha256: `41a8a571caba7678828f7398eda0a1ccf60cbc948d9f3e59a401f073b3e20b41`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-7165c091619bc5cce97aaafc (context), fps-employment-basic-safety-training-faq/p-42bc7747c7a34cff8d201b53 (cited), fps-employment-basic-safety-training-faq/p-3bec5926abdb9587a6974dd5 (cited), fps-employment-basic-safety-training-faq/p-b834f2e416b68acac4200dbb (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-558aff61-01b4-4970-9911-78e702367965","kind":"reference","title":"Basic safety training FAQ (guidance, not law): the safety coordinator may put the basic safety training requirement in the safety and health plan; asking about the workers' and self-employed persons' knowledge during a site visit of the realisation coordinator is good practice; a coordinator who finds the duty not met points it out to the self-employed person or the employer and, with subcontracting, to the hiring contractor and the execution management","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-42bc7747c7a34cff8d201b53","quote":"veiligheidscoördinator de eis met betrekking tot de basisveiligheidsopleiding opnemen. Wanneer de"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-42bc7747c7a34cff8d201b53","quote":"Indien de veiligheidscoördinator vaststelt dat deze verplichting niet werd nagekomen dient hij de"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-3bec5926abdb9587a6974dd5","quote":"ook de aannemer die op de onderaannemer een beroep heeft gedaan en de bouwdirectie belast met"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"The safety coordinator (in particular the realisation coordinator) of a temporary or mobile site.","evidenceIds":["e1","e2"]},"action":{"text":"Per the FAQ, the coordinator may include the basic safety training requirement in the safety and health plan; when it finds that the duty was not met, it points this out to the self-employed person or the employer of the workers and, with subcontracting, also to the contractor that called on the subcontractor and to the execution management.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Per the FAQ, asking about the knowledge of safe and healthy work on a site during a site visit is good practice, not a stated duty.","evidenceIds":["e1"]}],"limitations":["Source: Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","The binding basis of the reporting step was not identified in the texts read; the coordinator's tasks are set by the royal decree of 25 January 2001 and recorded in other propositions. This record states the administration's reading only.","For Flie: the office could note a coordinator's remark about missing training against the worker or subcontractor; Flie does not act on it automatically.","LR5 improvement 2026-12-11: created as a successor of lk-a3a32f25-6f30-49d3-b7d6-ce511f63225a after the initial reviews run-lr5-opus-w2-053a-a and run-lr5-opus-w2-053a-b (ATOMICITY); claims re-read against the original passages cited here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3a32f25-6f30-49d3-b7d6-ce511f63225a","evidenceIds":["e1","e2","e3"],"note":"Independently amendable claim taken out of the historical composite record, with its original evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e4"],"note":"Start of the rule that the FAQ explains, art. 50bis of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, art. 1). It is not the date of the FAQ, which is guidance (archived version of 2 June 2026) and does not say when each answer was first given."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-749f0707-563a-4005-9fdd-a1fcc17fc3c6

- inputSha256: `a27de3f91b2f7d098e3c31c16d178398b266c159dfb3de9d107731bae090727c`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-5233d09e7237b77d13f7fcd4 (context), fps-employment-basic-safety-training-faq/p-7165c091619bc5cce97aaafc (cited), fps-employment-basic-safety-training-faq/p-42bc7747c7a34cff8d201b53 (context), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (context), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (cited), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-749f0707-563a-4005-9fdd-a1fcc17fc3c6","kind":"reference","title":"Basic safety training FAQ (guidance, not law) on company managers (zaakvoerders): the FAQ says they are not subject to the basic safety training or the five-years-in-ten experience condition unless they work on site together with their workers on the realisation of the structure; this is narrower than art. 50sexies of the royal decree of 25 January 2001, which makes self-employed persons and employers who themselves carry out a professional activity on the site follow the training with no such condition; the decree is the default reading","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e5","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-7165c091619bc5cce97aaafc","quote":"Zaakvoerders van een onderneming zijn niet onderworpen aan de basisveiligheidsopleiding, zodat"},{"id":"e6","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-7165c091619bc5cce97aaafc","quote":"opleiding via ervaring geldt echter wel, wanneer deze zaakvoerders samen met hun werknemers op"},{"id":"e7","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-7165c091619bc5cce97aaafc","quote":"ook de vereiste van ervaring van 5 jaar tijdens de afgelopen 10 jaar, niet op hen van toepassing is. De"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Company managers (zaakvoerders) who work on a temporary or mobile construction site.","evidenceIds":["e5","e8"]},"action":{"text":"The FAQ states that company managers are not subject to the basic safety training, and so not to the experience condition of 5 years in the last 10, except when they work on site together with their workers on the realisation of the structure. This is the administration's reading, not an exception in law.","evidenceIds":["e5","e6","e7"]},"conditions":[{"text":"Binding text (art. 50sexies, inserted by the royal decree of 7 April 2023, in force 15 April 2023): self-employed persons and employers who themselves carry out a professional activity on the temporary or mobile site also follow the basic safety training of art. 50bis, and the § 2 presumptions apply to self-employed persons. The article sets no condition that they work together with their own workers, so a manager who is such a self-employed person or employer and works on site alone, or only with other firms, is within the decree although the FAQ reading would leave him out. Where the two differ, the decree is the default (D-047877e9); the FAQ reading is guidance only.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Experience condition mentioned by the FAQ: 5 years in the last 10 years.","evidenceIds":["e7"]}],"limitations":["Source of the manager answer: Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","Whether a particular company manager is a self-employed person or an employer within art. 50sexies depends on facts and on social-security status rules that were not read; it stays unknown here and is not treated as false.","The difference between the FAQ reading and art. 50sexies changes what a company would record for working managers; recording it in the open-question register (D-047877e9) is left to the register owner.","For Flie: a manager who works on site could be offered the same training or experience record as other site workers; Flie never decides that a manager is exempt and never blocks anyone on it.","LR5 improvement 2026-12-11: created as a successor of lk-59417f1c-0828-45a3-924e-d98a9bf1d468 after the initial reviews run-lr5-opus-w2-053a-a and run-lr5-opus-w2-053a-b (ATOMICITY); claims re-read against the original passages cited here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-59417f1c-0828-45a3-924e-d98a9bf1d468","evidenceIds":["e5","e6","e7"],"note":"Independently amendable claim taken out of the historical composite record, with its original evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e11"],"note":"Start of the rule that the FAQ explains, art. 50sexies of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, art. 1). It is not the date of the FAQ, which is guidance (archived version of 2 June 2026) and does not say when each answer was first given."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-973086f4-0e66-4b24-aa39-842d79c48a15

- inputSha256: `aefd332d112791033be935862e2272850f4cee74cb96e236c5044b55f2055bbd`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-42bc7747c7a34cff8d201b53 (context), fps-employment-basic-safety-training-faq/p-3bec5926abdb9587a6974dd5 (cited), fps-employment-basic-safety-training-faq/p-b834f2e416b68acac4200dbb (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-973086f4-0e66-4b24-aa39-842d79c48a15","kind":"exception","title":"Basic safety training FAQ (guidance, not law): the law does not require training certificates to be present on site; keeping them there, or in a database accessible to the inspection, is presented as good practice that simplifies control","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-3bec5926abdb9587a6974dd5","quote":"Dit wordt niet vereist door de wetgeving maar is een goede praktijk die de controle door de"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-3bec5926abdb9587a6974dd5","quote":"inspectiediensten kan vereenvoudigen. Ook een voor de inspectie toegankelijke databank waarin"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-3bec5926abdb9587a6974dd5","quote":"Moeten de attesten waaruit blijkt dat de basisveiligheidsopleiding werd gevolgd aanwezig zijn op"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Contractors whose workers or self-employed subcontractors work on a temporary or mobile site.","evidenceIds":["e3"]},"action":{"text":"Are not legally required to keep the basic safety training certificates on the site.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Good practice: keep the certificates on site, or in a database the inspection services can access, to make control easier.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-febb2954865144de1dc1c4bb474e5605 (fps-employment-basic-safety-training-faq). Passage p-3bec5926abdb9587a6974dd5.","Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","Art. 50bis § 1 still requires the contractor to be able to show at any time that the training meets the objectives (see the P1-059 proposition on that article); the FAQ answer concerns only where the certificates are kept.","For Flie: training certificates stored in Flie could be shown to a supervisor on site from a phone; giving inspectors direct access would be a separate decision with its own personal-data assessment.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e4"],"note":"Start of the rule that the FAQ explains, art. 50bis of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, art. 1). It is not the date of the FAQ, which is guidance (archived version of 2 June 2026) and does not say when each answer was first given."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa

- inputSha256: `519cfec4f3c62489b8221cb57d10d82df7c84dcf509b3363db2a4ff43a332c24`
- dependencyDigests: `{"lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9": "5b3da5bb56f23e40c00f44296e84088661a13d4cc20f1d28a51ca3c0f84c6799", "lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209": "d84671c351f7de14cd470e78f929511b229a50e6b55e2aec34ba34d202604a73"}`
- passages: fps-employment-basic-safety-training-faq/p-f9c63edca8bf0522ed2c58ea (context), fps-employment-basic-safety-training-faq/p-d8594a10ac16e820cd511150 (cited), fps-employment-basic-safety-training-faq/p-ac1a001ed672470a87c056fc (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context), pc124-cao-2026-03-19-safety-refresher/p-c9c1dbb72ed187b97a391bc1 (context), pc124-cao-2026-03-19-safety-refresher/p-38c8db9108822a7fc4463fa5 (cited), pc124-cao-2026-03-19-safety-refresher/p-eb5fee3748cd0d2f04168e9f (context), pc124-cao-2026-03-19-safety-refresher/p-5493d6dd668d969204b44ab9 (cited), pc124-cao-2026-03-19-safety-refresher/p-9e1d23ab0625e152f92765f6 (cited), pc124-cao-2026-03-19-safety-refresher/p-0a46e497f255a8a6d76c7e5d (context), pc124-cao-2026-03-19-safety-refresher/p-0de4de82c43787c4fa7cfe2a (cited), pc124-cao-2026-03-19-safety-refresher/p-0456e8ae4afacef362f6435f (context), pc124-cao-2022-05-12-basic-safety/p-08c5b326d37ea8a81584a5f9 (cited), pc124-cao-2022-05-12-basic-safety/p-91124188e214001beb8fd084 (context), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), pc124-safety-cao-binding-2026-09-03/p-0ab7eb48116467c2e3840ec6 (cited), pc124-safety-cao-binding-2026-09-03/p-a794b47587c4b1359a0ba1e0 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa","kind":"reference","title":"Basic safety training FAQ (guidance, not law) on repetition: art. 50bis § 3 of the royal decree of 25 January 2001 has the training repeated at regular intervals unless the employer shows that its workers' knowledge stays current, without a fixed rhythm; per the FAQ, a company that regularly trains its workers in safety (toolbox meetings, a yearly safety day or other trainings) need not repeat the basic module as such; for manual workers (arbeiders) of PC 124 employers the CAO of 19 March 2026 (declared generally binding) adds a refresher every 10 years from 1 April 2026, for which a new VCA diploma is an alternative","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"Een ritme of termijn wordt daar niet expliciet opgeplakt maar het KB bepaalt wel het volgende: “De"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"werknemers regelmatig bijschoolt op het vlak van veiligheid (bv. via toolboxmeetings, een jaarlijkse"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"per se te laten herhalen."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-38c8db9108822a7fc4463fa5","quote":"\"Artil<el 11/1. § 1. Vanaf 1 april 2026 zijn de"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"(basis)veiligheidsopleiding moet elke 10 jaar"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"van de (basis) veiligheidsopleiding uiterlijk op 31"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"december 2035 plaatsvinden. Vervolgens"},{"id":"e10","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"§ 4. Het behalen van een nieuw VCA-diploma"},{"id":"e11","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"geldt eveneens als alternatief voor de verplichte"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"paragraaf die na 31 maart 2026 in de sector"},{"id":"e13","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"uiterlijk 10 jaar na hun intrede in de sector."},{"id":"e14","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-08c5b326d37ea8a81584a5f9","quote":"het Bouwbedrijf ressorteren en op de arbeiders die"},{"id":"e15","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-0ab7eb48116467c2e3840ec6","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e16","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e17","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers of workers who followed the basic safety training.","evidenceIds":["e1","e4"]},"action":{"text":"Per the FAQ, the decree sets no fixed rhythm or term for repeating the training; a company that regularly trains its workers in safety (for example toolbox meetings or a yearly safety day) need not repeat the basic module as such. Binding text (art. 50bis § 3, second paragraph): the training is repeated at regular intervals unless the employer can show that its workers' knowledge stays current through regular or continuous training and information and practical experience.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Art. 50ter keeps stricter sector rules in force. For manual workers (arbeiders) within art. 1 of the PC 124 basic safety training agreement of 12 May 2022, art. 11/1 inserted by the CAO of 19 March 2026 requires a refresher of the (basic) safety training every 10 years from 1 April 2026; obtaining a new VCA diploma also counts as an alternative to the mandatory refresher (art. 11/1 § 4). Workers exempted under art. 6 of the 2022 agreement have their first refresher by 31 December 2035 at the latest if they entered the sector before 1 April 2026, and at the latest 10 years after entering the sector if they enter after 31 March 2026 (details in the target record). The FAQ version of 2 June 2026 does not mention it, so the FAQ's 'no fixed rhythm' does not hold for these PC 124 workers.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"PC 124: a refresher every 10 years from the date on the training attestation, or a new VCA diploma instead; art. 6 workers: first refresher by 31 December 2035 at the latest if they entered the sector before 1 April 2026, at the latest 10 years after entry if they enter after 31 March 2026.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]},{"text":"General binding force: the agreement (199090/CO/124) was made generally binding by the royal decree of 3 September 2026 (Belgian Official Gazette of 28 September 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 April 2026, less than a year before 28 September 2026, so it is generally binding from 1 April 2026.","evidenceIds":["e15","e16","e17","e18"]}],"limitations":["Source of the repetition answer: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","The PC 124 agreement of 19 March 2026 (199090/CO/124) was declared generally binding by royal decree of 3 September 2026 (archived as pc124-safety-cao-binding-2026-09-03, Official Gazette 28 September 2026); quotes come from the deposited copy, whose extraction keeps OCR errors such as 'Artil<el'. The start of the general binding force is in the timing claims.","For Flie: toolbox meetings and safety days could be recorded as training events per worker, and for PC 124 workers the attestation date could drive a refresher reminder for the office; Flie does not decide whether the evidence suffices and never blocks check-in on it.","The composite record lk-8b0159bb-0596-4ddf-a20c-7eb2dc38bf74, from which this claim is split, is history only.","The PC 124 exception covers manual workers ('arbeiders', art. 1 of the 2022 agreement), including the new-VCA-diploma alternative of art. 11/1 § 4 and the first-refresher rule for art. 6 workers who enter after 31 March 2026. The refresher's content and minimum duration (art. 11/2) are recorded in lk-56637bd9-12f9-4482-8997-b5c8009cb75e, not here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8b0159bb-0596-4ddf-a20c-7eb2dc38bf74","evidenceIds":["e1","e2","e3"],"note":"Independently amendable claim taken out of the historical composite record, with its original evidence."},{"type":"DEPENDS_ON","target":"lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9","evidenceIds":["e4"],"note":"The binding repetition rule of art. 50bis § 3, second paragraph, is recorded in the target; this record holds the FAQ's reading of it."},{"type":"DEPENDS_ON","target":"lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"],"note":"The PC 124 ten-yearly refresher, its start date and transitional deadline are recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e6","e17"],"note":"Latest start among the parts used: the ten-yearly refresher of art. 11/1, in force 1 April 2026. Art. 50bis of the royal decree of 25 January 2001 applies since 15 April 2023; the FAQ is guidance of 2 June 2026 and has no start date of its own."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad367c61-e47b-4d90-a445-a3df1371ffcb

- inputSha256: `bc45359fd3c9ba7a5c86f0f0d8cb6c14174dbaa6287c0de5e498697221d45bbd`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-f9c63edca8bf0522ed2c58ea (context), fps-employment-basic-safety-training-faq/p-d8594a10ac16e820cd511150 (cited), fps-employment-basic-safety-training-faq/p-ac1a001ed672470a87c056fc (cited), fps-employment-basic-safety-training-faq/p-6d6a00b7c97bf93eb2fa354a (context), fps-employment-basic-safety-training-faq/p-74f7a1b9f1d1226ea1eeae67 (cited), fps-employment-basic-safety-training-faq/p-4742e9323a98eed8e1b25211 (cited), fps-employment-basic-safety-training-faq/p-f3aa944b006aa339856acb18 (cited), fps-employment-basic-safety-training-faq/p-5233d09e7237b77d13f7fcd4 (cited), fps-employment-basic-safety-training-faq/p-7165c091619bc5cce97aaafc (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (cited), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad367c61-e47b-4d90-a445-a3df1371ffcb","kind":"threshold","title":"Basic safety training FAQ (guidance, not law): any organiser applying a quality assurance system may give the training (no certification, approval or validated content), in-company training only if the employer is certified to a quality management standard such as ISO 9001; a VCA counts only if the exam was passed (for VCA trainings after 15 April 2023) and passing the exam by self-study alone does not count; the events-sector safety passport, the VDAB safety-attitude certificate and Woodwize school certificates are assimilated","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"De opleiding kan verstrekt worden door elke instelling die een kwaliteitsborgingssysteem toepast en"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-ac1a001ed672470a87c056fc","quote":"voorziet noch in een certificering noch in een erkenning. De inhoud van de cursus moet ook niet"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-ac1a001ed672470a87c056fc","quote":"opleidingsinstituut. Een bedrijfsinterne opleiding is slechts mogelijk voor zover de werkgever"},{"id":"e4","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-ac1a001ed672470a87c056fc","quote":"gecertificeerd is volgens een kwaliteitsmanagementsnorm, zoals de ISO 9001."},{"id":"e5","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-74f7a1b9f1d1226ea1eeae67","quote":"dat de werknemer de kennis heeft verworven. Dit is enkel het geval, indien de werknemer geslaagd is"},{"id":"e6","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-74f7a1b9f1d1226ea1eeae67","quote":"opleidingen die gevolgd worden na 15 april 2023."},{"id":"e7","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-74f7a1b9f1d1226ea1eeae67","quote":"Voor de VCA-opleidingen die gevolgd werden voor 15 april 2023 wordt aanvaard dat het volgen van"},{"id":"e8","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-74f7a1b9f1d1226ea1eeae67","quote":"kunnen spreken van een reële basisveiligheidsopleiding."},{"id":"e9","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-4742e9323a98eed8e1b25211","quote":"toepassing van artikel 50bis,§2, 1° van het KB TMB gelijkgesteld worden met de"},{"id":"e10","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-4742e9323a98eed8e1b25211","quote":"Beroepsopleiding (IBO) volgen kan beschouwd worden als een gelijkgestelde opleiding met de"},{"id":"e11","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-5233d09e7237b77d13f7fcd4","quote":"gelijkgesteld voor zover de werkgever gecertificeerd is volgens een kwaliteitsmanagementsnorm,"},{"id":"e12","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-74f7a1b9f1d1226ea1eeae67","quote":"wie voor 15 april 2023 aantoont dat hij geslaagd is in het VCA-examen, voldoet aan de regels inzake"},{"id":"e13","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-f3aa944b006aa339856acb18","quote":"Woodwize – aan leerlingen van de studierichting “hout” (finaliteit en dubbele finaliteit), kan"},{"id":"e14","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-74f7a1b9f1d1226ea1eeae67","quote":"contacturen zijn, eventueel online, om de principes van de opleiding te kunnen inoefenen. Deze regel"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-33cb258f1f8e074dfe7b2d65","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Contractors choosing a basic safety training or relying on another training under art. 50bis § 2, 1°.","evidenceIds":["e1","e5"]},"action":{"text":"Use an organiser that applies a quality assurance system; the rules require no certification or approval of the organiser and no validation of the course content; in-company training is possible only if the employer is certified to a quality management standard such as ISO 9001.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"A VCA training counts as proof of the knowledge only if the worker passed its exam (for VCA trainings followed after 15 April 2023); passing the VCA exam by self-study without the training is not enough, as contact hours (possibly online) are needed.","evidenceIds":["e5","e6","e8","e14"]},{"text":"The safety passport of the performing-arts and events sector, the VDAB safety-attitude certificate for job seekers in individual vocational training, and the Woodwize 'basic safety wood' certificate from schools for pupils of the wood track are assimilated under art. 50bis § 2, 1°; in-company Woodwize courses only if the employer is ISO 9001 or similarly certified.","evidenceIds":["e9","e10","e13","e11"]}],"timing":[{"text":"For VCA trainings followed before 15 April 2023 attendance suffices even without passing the exam, and a VCA exam passed before 15 April 2023 suffices even without the training.","evidenceIds":["e7","e12"]}],"limitations":["Research package rq-febb2954865144de1dc1c4bb474e5605 (fps-employment-basic-safety-training-faq). Passages p-d8594a10ac16e820cd511150, p-ac1a001ed672470a87c056fc, p-74f7a1b9f1d1226ea1eeae67, p-4742e9323a98eed8e1b25211, p-f3aa944b006aa339856acb18 (context) and p-5233d09e7237b77d13f7fcd4. Assigned passage p-6d6a00b7c97bf93eb2fa354a holds only the VCA question heading.","Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","PC 124 sector CAOs set their own recognised-centre and equivalence rules (see the existing PC 124 propositions lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de and lk-4957b17a-810f-436a-8b11-9a31ba667785); this FAQ is about the royal decree.","For Flie: a training record could hold the type (basic safety course, VCA with exam passed, assimilated certificate) and date; whether a certificate counts stays the company's call.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e15","e16","e17"],"note":"Start of the rule that the FAQ explains, arts. 50bis to 50quater of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, art. 1). It is not the date of the FAQ, which is guidance (archived version of 2 June 2026) and does not say when each answer was first given."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12

- inputSha256: `4a3092a2bb3ad6c3cd1a9966c706bb8a28b344956af6dab887e0fac5cdc90629`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-3bec5926abdb9587a6974dd5 (context), fps-employment-basic-safety-training-faq/p-b834f2e416b68acac4200dbb (cited), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-penal-code-2010/p-66c5e3de4728d1292c11773a (context), social-penal-code-2010/p-621a99075fc591780ef6e9cc (cited), social-penal-code-2010/p-b1d77c0e52bdc7abce03cc72 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12","kind":"financial","title":"Basic safety training FAQ (guidance, not law): a contractor breaching the safety rules for temporary or mobile sites risks a level-3 sanction under Social Penal Code art. 132; the FAQ states the real amounts from 1 February 2026 as a criminal fine of EUR 2,000 to 20,000 or an administrative fine of EUR 1,000 to 10,000","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-b834f2e416b68acac4200dbb","quote":"Artikel 132 van het Sociaal strafwetboek bepaalt de sancties die van toepassing zijn wanneer een"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-b834f2e416b68acac4200dbb","quote":"bouwplaatsen niet naleven. Het gaat om een sanctie van niveau 3, met name een strafrechtelijke"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-b834f2e416b68acac4200dbb","quote":"Vanaf 1 februari 2026 moeten deze bedragen vermenigvuldigd worden met 10. Daarnaast zijn de"},{"id":"e4","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-b834f2e416b68acac4200dbb","quote":"februari 2026 de reële strafrechtelijke geldboete 2.000 tot 20.000 euro bedraagt en de"},{"id":"e5","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-b834f2e416b68acac4200dbb","quote":"administratieve geldboete 1.000 tot 10.000 euro bedraagt."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"3° de aannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de artikelen 15, 20,"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e10","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e13","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"}],"actor":{"text":"Contractor that employs workers, or calls on contractors, without the basic safety training.","evidenceIds":["e1","e8"]},"action":{"text":"Risks a level-3 sanction under art. 132 of the Social Penal Code for breaching the safety and health provisions on temporary or mobile construction sites.","evidenceIds":["e1","e2","e8"]},"quantities":[{"text":"FAQ figures: surcharge multiplier 8 in 2023 and 10 from 1 February 2026, with raised base amounts; real amounts from 1 February 2026: criminal fine EUR 2,000-20,000, administrative fine EUR 1,000-10,000.","evidenceIds":["e3","e4","e5"]},{"text":"Archived Social Penal Code art. 101 (as replaced by the Act of 16 March 2026, in force 1 September 2026) gives level-3 amounts of EUR 1,600-16,000 (criminal) and EUR 800-8,000 (administrative), before the surcharge decimes, which art. 102 also applies to administrative fines. From the same date the Act of 5 March 1952 increases fines by '2,5 opdecimes' where it said 'negentig decimes' (ninety decimes). Read arithmetically (a decime is one tenth: a factor 10 on the earlier amounts, a factor 1.25 on the new ones) both give EUR 2,000-20,000 and EUR 1,000-10,000, the FAQ's figures; the texts state the number of decimes, not the factor.","evidenceIds":["e6","e7","e12","e9","e10","e11","e13"]}],"limitations":["Research package rq-febb2954865144de1dc1c4bb474e5605 (fps-employment-basic-safety-training-faq). Passage p-b834f2e416b68acac4200dbb; context passages of social-penal-code-2010: p-621a99075fc591780ef6e9cc (art. 132), p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a (art. 101).","Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","The FAQ (version of 2 June 2026) gives the amounts as they stood from 1 February 2026; the archived art. 101 (Act of 16 March 2026, in force 1 September 2026) gives other base amounts. This is not recorded as a conflict: with the surcharge of the Act of 5 March 1952 as amended from the same date (sources criminal-surcharges-act-1952-03-05 and social-criminal-law-amendment-act-2026-03-16) the totals are arithmetically the same. The factor is arithmetic, not a statement in the texts, and the Act of 19 December 2025 behind the amounts from 1 February 2026 is not archived. Which version applies to an offence that straddles 1 September 2026 was not analysed. Which art. 132 point covers a missing basic safety training (art. 132, 3° refers to Welfare Act arts. 15, 20, 23 and 24 and their implementing decrees) was not verified.","For Flie: sanction amounts are information for the administrator only; Flie should not display a computed fine.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e12","e13"],"note":"Latest start among the parts stated here: the level 3 amounts of art. 101 of the Social Penal Code and the surcharge of 2.5 tenths (Act of 16 March 2026, arts. 21 and 2) apply from 1 September 2026. The real amounts named in the FAQ already applied from 1 February 2026 according to the FAQ, under the earlier base amounts and surcharge."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e23d3606-fbf6-4630-890a-5b1dbf79150e

- inputSha256: `6497231b84a0eaec944371977b5cac1f1070895cc56fba29ae371741e5477c92`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-c7ec94b696fc47eddf623670 (context), fps-employment-basic-safety-training-faq/p-416807014370752277ec5946 (cited), fps-employment-basic-safety-training-faq/p-8a0b8cf62b7554a7ec9e69f6 (cited), fps-employment-basic-safety-training-faq/p-ec4e8b4b30131682289aa920 (cited), fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e23d3606-fbf6-4630-890a-5b1dbf79150e","kind":"threshold","title":"Basic safety training FAQ (guidance, not law): the duty covers only persons who actually carry out construction works on a temporary or mobile site, not architects, office staff or external technical control staff; delivery drivers are in principle outside unless they directly place the materials (asphalt behind the paver, prefab floors, windows, concrete); isolated preliminary studies or borings are outside, site clean-up before handover is inside","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-416807014370752277ec5946","quote":"Alleen personen die effectief bouwwerken uitvoeren op een TMB"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-416807014370752277ec5946","quote":"Architecten, bedienden en"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-8a0b8cf62b7554a7ec9e69f6","quote":"bouwplaats, vallen in principe niet onder het toepassingsgebied van de basisveiligheidsopleiding."},{"id":"e4","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-8a0b8cf62b7554a7ec9e69f6","quote":"van de geleverde materalen aan of op het bouwwerk ontstaat er interactie met de andere aanwezige"},{"id":"e5","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-8a0b8cf62b7554a7ec9e69f6","quote":"partijen en moet de leverancier beschouwd worden als een aannemer. In dat geval is de"},{"id":"e6","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-8a0b8cf62b7554a7ec9e69f6","quote":"• het leveren van asfalt wanneer de chauffeur de asfalteermachine volgt en aldus"},{"id":"e7","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-ec4e8b4b30131682289aa920","quote":"moeten de personen die deze activiteiten verrichten deze basisveiligheidsopleiding niet volgen."},{"id":"e8","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-ec4e8b4b30131682289aa920","quote":"werkzaamheden uitvoeren geïnformeerd worden over de risico’s en preventiemaatregelen op de"},{"id":"e9","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-ec4e8b4b30131682289aa920","quote":"ook personen die de bouwplaats opruimen en schoonmaken voor oplevering de"},{"id":"e10","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-8a0b8cf62b7554a7ec9e69f6","quote":"• het. leveren en (rechtstreeks) plaatsen van beton op het bouwwerk."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Contractors and their workers on a temporary or mobile construction site (art. 50bis 'works relating to the realisation of the structure').","evidenceIds":["e1"]},"action":{"text":"Basic safety training is required only for persons who actually carry out construction works on the site; architects, office employees (bedienden) and staff of an external technical control service (EDTC) are not targeted.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Drivers delivering materials are in principle outside the scope; if the driver is directly involved in applying or placing the materials on the structure, the supplier is a contractor and the training is required, for example asphalt delivered behind the paver, prefab floors or window frames placed directly, or concrete placed directly.","evidenceIds":["e3","e4","e5","e6","e10"]},{"text":"Persons who clean and tidy the site before handover must follow the training, because this is the last activity of the realisation and may overlap with other contractors.","evidenceIds":["e9"]}],"exceptions":[{"text":"Preliminary studies, soundings or borings carried out in isolation before the construction works start, without interaction with others, do not require the training; if the safety coordination finds interaction, those persons must still be informed of the site risks and measures.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-febb2954865144de1dc1c4bb474e5605 (fps-employment-basic-safety-training-faq). Passages p-416807014370752277ec5946 (context; start of the scope answer), p-8a0b8cf62b7554a7ec9e69f6 and p-ec4e8b4b30131682289aa920.","Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","Several quotes are cut at the PDF line breaks of the extraction.","For Flie: the company decides which roles need the training; a role or work-type setting could mark 'basic safety training required' and leave office roles out.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e11"],"note":"Start of the rule that the FAQ explains, art. 50bis of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, art. 1). It is not the date of the FAQ, which is guidance (archived version of 2 June 2026) and does not say when each answer was first given."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### foreign-workers-act-1999 p-086ec861b24246a8bd8064a6 (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
2&#1040; de identiteit en het adres van de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in 1&#1040; heeft tewerkgesteld;
3&#1040; de plaats waar de illegaal verblijvende onderdanen van derde landen de prestaties bedoeld in 1&#1040; hebben geleverd;
4&#1040; de identiteit en het adres van de bestemmeling van de kennisgeving.
Een afschrift van deze kennisgeving wordt door de sociaal inspecteurs overgezonden aan de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in het derde lid, 1&#1040;, heeft tewerkgesteld.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 102, 015; Inwerkingtreding : 01-07-2023>
Art. 12/3_VLAAMS_GEWEST. [1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als ze [3 ...]3 :
1� een buitenlandse onderdaan Belgi� hebben laten binnenkomen om er te worden tewerkgesteld, of daaraan hebben bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van een buitenlandse onderdaan voor wie de werkgever na zijn aankomst in Belgi� een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2� een buitenlandse onderdaan hebben beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
3� van een buitenlandse onderdaan een vergoeding in welke vorm ook hebben [3 gevraagd]3 of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
4� [5 zijn opgetreden tussen de volgende personen en autoriteiten en er daden zijn gesteld die die personen of autoriteiten op een dwaalspoor kunnen brengen:
a) een buitenlandse onderdaan en een werkgever;
b) een buitenlandse onderdaan en de autoriteiten die zijn belast met de toepassing van deze wet of de uitvoeringsbesluiten ervan of met de controle en het toezicht op deze wet of de uitvoeringsbesluiten ervan;
c) een werkgever en de autoriteiten, vermeld in punt b)]5.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 30, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 10, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (cited by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten de aannemer en de intermediaire aannemer de volgende categorie�n van gegevens aanbrengen door de rechtstreekse onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (cited by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e; excerpt; retrieve the complete passage with source.passages)

```text
[... 2894 characters before]
 art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1� [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. [5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorie�n van gegevens aanbrengen door de rechtstreekse [4 aannemer of]4 onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
```

### foreign-workers-act-1999 p-17de30dafa592b7fe1c5fd10 (cited by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4.
[4 De opdrachtgever, de aannemer en de intermediaire aannemer]4 die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden.]4
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, � 1, en artikel 12/2 van deze wet, en in artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een vergoeding ten bedrage van het loon dat de seizoenarbeider had moeten ontvangen.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 73, 020; Inwerkingtreding : 16-04-2024>
```

### foreign-workers-act-1999 p-5a3b1dfa4c688a1d5462a504 (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
Art. 12/5_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van ��n maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van ��n maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e, lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e, lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e, lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e, lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e, lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e, lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19 p-5f544342d50d21fece20ff34 (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
Artikel 1. Dit decreet regelt een gemeenschaps- en gewestaangelegenheid.
HOOFDSTUK 2. - Wijzigingen van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers
```

### flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19 p-b09067feb4c0bcbacd3f64e0 (cited by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
Art. 2. In artikel 12/4, § 1, tweede lid, 2°, van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025, worden de volgende wijzigingen aangebracht:
1° tussen het woord "risicosectoren" en de zinsnede ", passen" worden de woorden "of -activiteiten" ingevoegd;
2° de zin "De Vlaamse Regering bepaalt de risicosectoren na het advies van de SERV." wordt vervangen door de zinnen "De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.".
HOOFDSTUK 3. - Wijziging van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen
```

### flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19 p-9fc7e09db768841fb7e6fe44 (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
Art. 3. In artikel 10quinquies, eerste lid, van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen, ingevoegd bij het decreet van 27 oktober 2023, wordt punt 10° vervangen door wat volgt:
"10° de werkgever, zijn lasthebbers of de aangestelden die de gebruiker vertegenwoordigen voor de toepassing van artikel 3, § 2, eerste lid, van het koninklijk besluit van 12 december 2001 betreffende de dienstencheques, of die de gebruiker of werknemer onrechtmatig vertegenwoordigen bij de validatie van geleverde prestaties;".
HOOFDSTUK 4. - Wijzigingen van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004
```

### flemish-foreign-workers-amendment-2025-10-24 p-93b5afb094bb53ead2422728 (cited by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 12/4, §1, tweede lid, 2°, ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025, vierde lid, ingevoegd bij het decreet van 23 december 2016 en vervangen bij het decreet van 27 oktober 2023, en zesde lid, ingevoegd bij het decreet van 27 oktober 2023 en gewijzigd bij het decreet van 27 juni 2025;
- het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 5, 15°.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 8 juli 2025.
- De SERV heeft advies gegeven op 24 juli 2025 en 28 juli 2025.
- De Raad van State heeft advies nr. 78.161/16 gegeven op 1 oktober 2025.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004 en het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren voorziet in een optimalisering van de bepalingen over ketenaansprakelijkheid, om constructies die als doel hebben de verantwoordelijkheid bij illegale tewerkstelling van buitenlandse werknemers te ontlopen, tegen te gaan. Met het voormelde decreet is een zorgvuldigheidsplicht ingevoerd, waarbij een onderneming een aantal documenten moet laten aanbrengen door zijn rechtstreekse (onder)aannemer. Met het decreet van 27 juni 2025 tot wijziging van artikel 12/3 en 12/4 van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers en artikel 13/6 van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004 is bepaald om het toepassingsgebied van die zorgvuldigheidsplicht initieel te beperken tot de risicosectoren, en ook uit te breiden naar de professionele opdrachtgever.
Met dit besluit worden de bepalingen in het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers daarmee in overeenstemming gebracht en worden de risicosectoren bepaald. Daarnaast worden er wijzigingen aangebracht over de bepalingen over de wijze waarop de gegevens moeten worden aangebracht en wordt bepaald hoe de melding aan inspectie moet gebeuren.
- Op verzoek van de sectorfederatie worden er ook een aantal bepalingen toegevoegd aan de gedragscode uitzendactiviteiten, die is opgenomen als bijlage 4 in het besluit van de Vlaamse Regering van 10 december 2010 tot uitvoering van het decreet betreffende de private arbeidsbemiddeling. De sectorfederatie had in het verleden haar eigen gedragscode, maar deze is momenteel niet meer geldig. In de plaats van opnieuw de gelijkwaardigheid aan te vragen voor een eigen gedragscode, wordt de vraag gesteld om enkele bepalingen toe te voegen aan de algemene gedragscode, opgenomen in voormeld besluit. Na de goedkeuring van voorliggend ontwerp van besluit dat deze gedragscode wijzigt, zal de sectorfederatie dan ook met de algemene gedragscode werken.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2025-10-24 p-51bf827e066fae7a8796759e (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
In bijlage 4 van het besluit van de Vlaamse Regering van 10 december 2010 tot uitvoering van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, gewijzigd bij het besluit van de Vlaamse Regering van 25 januari 2019, worden de volgende wijzigingen aangebracht:
1° in punt 14° worden de woorden “moet daarbij gesloten worden” opgeheven;
2° in punt 15° worden de woorden “dient daarvan vooraf op de hoogte gebracht” vervangen door de woorden “wordt de uitzendkracht daarvan vooraf op de hoogte gebracht”;
3° punt 17° wordt vervangen door wat volgt:
“17° Als het uitzendbureau ook andere vormen van arbeidsbemiddelingsactiviteiten uitoefent, is het voor uitzendkrachten, kandidaat-uitzendkrachten en werkgevers duidelijk welke activiteit wordt aangeboden. Dat impliceert dat juiste, tijdige en volledige informatie verstrekt wordt over welke activiteit, namelijk arbeidsbemiddeling of terbeschikkingstelling, aangeboden wordt.”;
4° er worden een punt 22° tot en met 26° toegevoegd, die luiden als volgt:
“22° Het bureau verbindt zich ertoe alle personeelsleden een degelijke vorming over de toepasselijke regelgeving aan te bieden en geregeld te controleren of ze op de hoogte zijn van de verplichtingen die uit de reglementering voortvloeien.
23° Het bureau beoogt een dienstverlening van hoogstaande kwaliteit ten aanzien van de gebruiker en brengt de belangen van de personeelsleden van de gebruiker niet in het gedrang.
24° Het bureau selecteert zijn uitzendkrachten rekening houdend met hun vorming, beroepsbekwaamheid, beroepsverleden, eventuele referenties in overeenstemming met de geldende regelgeving, en attitude, zodat hun profiel aansluit bij de behoefte en bedrijfscultuur van de gebruiker.
25° Het bureau waakt erover dat al zijn personeelsleden op geen enkele manier misbruik maken van vertrouwelijke informatie waarvan ze kennis krijgen als gevolg van de relatie tussen het bureau en de gebruiker.
26° Het bureau gedraagt zich loyaal, open en respectvol ten aanzien van andere bureaus en concurreert op een eerlijke manier. Het bureau onthoudt er zich van om de reputatie van andere bureaus aan te tasten en om foutieve informatie te verstrekken over die andere bureaus ten aanzien van de gebruiker. Het bureau leeft hierbij de regels uit hoofdstuk 2 van Titel 4 van Boek IV van het Wetboek van economisch recht na.".
```

### flemish-foreign-workers-amendment-2025-10-24 p-df35b6ce57769d8b2c0785d8 (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
Aan hoofdstuk 11/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt een artikel 79/3 toegevoegd, dat luidt als volgt:
“Art. 79/3. Met toepassing van artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, worden de volgende sectoren en activiteiten beschouwd als risicosectoren:
1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° de activiteiten, vermeld in artikel 30ter van de voormelde wet, met uitzondering van de activiteiten, vermeld in artikel 1 van het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot vaststelling van het aantal leden ervan;
3° de activiteiten, vermeld in artikel 22, 2°, van de programmawet (I) van 26 december 2022;
4° de diensten van de pakketbezorgers, vermeld in artikel 2, 34°, van de wet van 26 januari 2018 betreffende de postdiensten.
Het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie, vermeld in artikel 29/1, eerste lid, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie, evalueert de lijst van sectoren en activiteiten, vermeld in het eerste lid, uiterlijk om de twee jaar.”.
```

### flemish-foreign-workers-amendment-2025-10-24 p-24e2c76e5a7c6a910761d0bf (cited by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026.
```

### flemish-foreign-workers-amendment-2025-10-24 p-61192a52ebb98aa7acc054ab (context by lk-afc59f47-baa9-414d-83c0-57a42fb7d3ed, lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-foreign-workers-government-decree-2018 p-7f882754dde995e535a26d74 (context by lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
18° stage: het opleidingsprogramma bij een werkgever om kennis, praktijk en ervaring in de beroepswereld op te doen, dat leidt tot een diploma van het hoger onderwijs of dat dient als voortzetting van de voorafgaande studie;
19° uitvoerend samenwerkingsakkoord van 6 december 2018: het samenwerkingsakkoord van 6 december 2018 tussen de Federale Staat, het Waals Gewest, het Vlaams Gewest, het Brussels-Hoofdstedelijk Gewest en de Duitstalige Gemeenschap houdende uitvoering van het samenwerkingsakkoord van 2 februari 2018 tussen de Federale Staat, het Waals Gewest, het Vlaams Gewest, het Brussels-Hoofdstedelijk Gewest en de Duitstalige Gemeenschap met betrekking tot de coördinatie tussen het beleid inzake de toelatingen tot arbeid en het beleid inzake de verblijfsvergunningen en inzake de normen betreffende de tewerkstelling en het verblijf van buitenlandse arbeidskrachten;
19°/1 VDAB: de Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding, opgericht bij het decreet van 7 mei 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap “Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding”;
20° wet van 30 april 1999: de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers;
21° wettig verblijf: de verblijfssituatie van de vreemdeling die toegelaten of gemachtigd is om op het grondgebied van het Rijk te verblijven voor een periode die negentig dagen niet overschrijdt conform titel I, hoofdstuk II, of titel II, van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen, of voor een periode van meer dan negentig dagen conform titel I, hoofdstuk III, van de voormelde wet.
```

### flemish-foreign-workers-government-decree-2018 p-77d8f49baec78312743d6538 (cited by lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
Om aan te tonen dat de voorwaarde, vermeld in artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, is vervuld, laten de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:
1° in geval van de dienstverrichting, vermeld in artikel 16, § 2, eerste lid, 2°, van dit besluit, of artikel 2, § 2, 5°, van het besluit van de Vlaamse Regering van 17 december 2021 tot uitvoering van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen:
a) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;
b) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;
c) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;
2° in geval van de tewerkstelling bij een werkgever die in België gevestigd is of bij een gebruiker van een dienstverrichting die in België gevestigd is van onderdanen van derde landen voor wie een toelating tot arbeid vereist is, of, in geval van een zelfstandige beroepsactiviteit waarvoor een beroepskaart vereist is met toepassing van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan, worden de volgende gegevens aangebracht door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:
a) het bewijs van het wettig verblijf;
b) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;
c) in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen als vermeld in het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, of het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006.
In het geval het document, vermeld in het eerste lid, 1°, c), niet aanwezig is bij de aanvang van de dienstverrichting, vermeld in het eerste lid, 1°, volstaat het dat het ontvangstbewijs van de aanvraag van het document, vermeld in het eerste lid, 1°, c), aangebracht wordt door de rechtstreekse aannemer of onderaannemer.
```

### flemish-foreign-workers-government-decree-2018 p-d2d85550f04da41c7c3c66ad (cited by lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
Met toepassing van artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, worden de volgende sectoren en activiteiten beschouwd als risicosectoren:
1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten;
2° de activiteiten, vermeld in artikel 30ter van de voormelde wet, met uitzondering van de activiteiten, vermeld in artikel 1 van het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot vaststelling van het aantal leden ervan;
3° de activiteiten, vermeld in artikel 22, 2°, van de programmawet (I) van 26 december 2022;
4° de diensten van de pakketbezorgers, vermeld in artikel 2, 34°, van de wet van 26 januari 2018 betreffende de postdiensten, met uitzondering van de pakketdistributiediensten die verricht worden met een voertuig waarop het verplicht gebruik van een tachograaf en de naleving van de rij- en rusttijden van toepassing zijn conform verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad.
Het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie, vermeld in artikel 29/1, eerste lid, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie, evalueert de lijst van sectoren en activiteiten, vermeld in het eerste lid, uiterlijk om de twee jaar.
```

### flemish-foreign-workers-government-decree-2018 p-24c93b949bf46e1220630434 (context by lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
De aanvraag door de werkgever wordt ingediend door een natuurlijke persoon die daarvoor beschikt over de vereiste rechtsbekwaamheid. Dat kan de werkgever zelf zijn, of een natuurlijke persoon die op regelmatige wijze in België verblijft en die in naam en voor rekening van de werkgever handelt. Als de werkgever in het buitenland gevestigd is, kan alleen de natuurlijke persoon voor hem optreden.
De natuurlijke persoon die optreedt in naam en voor rekening van de werkgever en tevens bemiddelt tussen werkgever en werknemer, voldoet aan de wettelijke verplichtingen inzake private arbeidsbemiddeling, vermeld in hoofdstuk 2 van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling.
```

### flemish-foreign-workers-government-decree-2018 p-72f712f823b504f7509df339 (cited by lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten.
Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt.
In het tweede lid wordt verstaan onder Vlaamse Sociale Inspectie: de sociaalrechtelijke inspecteurs, vermeld in artikel 2, §1, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004.
De opdrachtgever, de aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat als vermeld in artikel 31ter, §2, 1° en 2°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
```

### flemish-foreign-workers-government-decree-2018 p-ee3570c683f925fa933305e7 (context by lk-b5622c8e-a76e-43c7-a665-a626beaa206e)

```text
§1. Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:
1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen, berekend conform artikel 6, tweede en derde lid, van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;
2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;
3° hij wordt toegelaten als au pair op grond van hoofdstuk VI, afdeling 2, van het koninklijk besluit van 9 juni 1999 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers.
In het eerste lid, 2°, wordt verstaan onder grensarbeider: de werknemer die op het grondgebied van het Vlaamse Gewest werkt, maar die zijn verblijfplaats heeft op het grondgebied van een aangrenzend land en daarheen in principe dagelijks of ten minste een keer per week terugkeert.
De bepalingen van hoofdstuk 10 zijn van toepassing op de aanvragen van toelating tot arbeid als vermeld in het eerste lid.
```

### foreign-workers-act-1999 p-7ad104335a4eec8aea4ed0c3 (context by lk-c7486630-dbc0-4832-9b73-f623106b4560)

```text
Art. 15.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47�, 003; Inwerkingtreding : 01-07-2011>
Art. 15_WAALS_GEWEST. [1 In overeenstemming met artikel 17, � 2, van richtlijn 2014/36/EU van 26 februari 2014 betreffende de voorwaarden voor toegang en verblijf van onderdanen van derde landen met het oog op tewerkstelling als seizoenarbeider, dient de werkgever, indien de vergunning met het oog op seizoenarbeid is ingetrokken overeenkomstig voor de betaling van een vergoeding te zorgen aan de seizoenarbeider volgens de bepalingen vastgesteld door de Regering. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken.]1
----------
(1)<DWG 2019-02-28/25, art. 116, 013; Inwerkingtreding : 01-07-2019>
Art. 15_VLAAMS_GEWEST.[1 De werkgever is burgerrechtelijk aansprakelijk voor de betaling van de geldboetes waartoe zijn lasthebbers of aangestelden zijn veroordeeld.]1
----------
(1)<DVR 2016-12-23/67, art. 36, 009; Inwerkingtreding : 01-01-2017>
```

### foreign-workers-act-1999 p-5f6cd773b23bae6b9ca9835e (cited by lk-c7486630-dbc0-4832-9b73-f623106b4560)

```text
Art. 16.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47�, 003; Inwerkingtreding : 01-07-2011>
Art. 16_VLAAMS_GEWEST.[1 Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet.]1
----------
(1)<DVR 2023-10-27/21, art. 14, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999 p-599c6db4cbefc28d16480e9c (context by lk-c7486630-dbc0-4832-9b73-f623106b4560)

```text
Art. 17.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47�, 003; Inwerkingtreding : 01-07-2011>
Art. 17_VLAAMS_GEWEST.[1 De rechtsvorderingen die ontstaan uit de toepassing van deze wet en de uitvoeringsbesluiten ervan, verjaren na verloop van vijf jaar na het feit waaruit de vordering is ontstaan.]1
----------
(1)<DVR 2016-12-23/67, art. 38, 009; Inwerkingtreding : 01-01-2017>
```

### foreign-workers-act-1999-recopy-2026-12 p-a5dbcd0c8a5d9c5ce7dc15e8 (context by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468)

```text
§ 9. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van § 5 of § 6 wordt bestraft met een sanctie van § 3.]1
----------
(1)<DWG 2019-02-28/25, art. 113, 013; Inwerkingtreding : 01-07-2019>
Art. 12_VLAAMS_GEWEST. [1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van [2 300 tot 3000 euro]2, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan :
1° een buitenlandse onderdaan arbeid heeft doen of laten verrichten zonder dat hij een arbeidsvergunning heeft verkregen of als de buitenlandse onderdaan niet over een arbeidskaart beschikt;
2° een buitenlandse onderdaan arbeid heeft doen of laten verrichten zonder de grenzen of de voorwaarden van de arbeidsvergunning of arbeidskaart te respecteren;
3° de arbeidskaart niet heeft teruggegeven aan de buitenlandse werknemer of als hij hem die arbeidskaart heeft bezorgd tegen betaling van een bedrag of tegen vergoeding in welke vorm ook.
[2 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een werkgever, zijn lasthebber of een aangestelde gestraft met een strafrechtelijke geldboete van 100 euro tot 1000 euro als hij de arbeids- overeenkomst van de buitenlandse onderdaan verbreekt of een betekenisvolle wijziging aan de arbeidsvoorwaarden doorvoert en moedwillig nalaat de bevoegde overheid hiervan schriftelijk te verwittigen.]2
[2 De geldboete die opgelegd wordt met toepassing van het eerste lid, 1° tot en met 3°, en het tweede lid, wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]2
§ 2. In afwijking van artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<DVR 2016-12-23/67, art. 27, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/17, art. 4, 017; Inwerkingtreding : 10-12-2023>
Art. 12_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>
Art. 12/1_DUITSTALIGE_GEMEENSCHAP. [1 &#1031; 1 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 euro tot 3.000 euro: de aannemer, bij ontstentenis van een keten van onderaannemers, of de intermediaire aannemer, in geval van het voorhandenzijn van een dergelijke keten, wanneer hun rechtstreekse onderaannemer een inbreuk bedoeld in artikel 12, &#1031; 2, pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met &#1097;&#1097;n van de straffen vermeld in het eerste lid, als ze in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de schriftelijke verklaring bestraft ofwel met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met enkel &#1097;&#1097;n van die straffen ofwel met een administratieve geldboete van 300 euro tot 3.000 euro, als ze, voorafgaand aan de inbreuk vermeld in het eerste lid, op de hoogte waren van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
&#1031; 2 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 euro tot 3.000 euro: de hoofdaannemer en de intermediaire aannemer, in geval van het voorhandenzijn van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een inbreuk vermeld in artikel 12, &#1031; 2, pleegt en zij op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
```

### foreign-workers-act-1999-recopy-2026-12 p-a8838de8ea287504881aafcc (cited by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468)

```text
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
&#1031; 3 - Wordt bestraft met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 6.000 euro of met &#1097;&#1097;n van deze straffen alleen, of met een administratieve geldboete van 300 tot 3.000 euro:
1&#1040; de opdrachtgever, bij ontstentenis van een onderaanneming, wanneer zijn aannemer een van de inbreuken vermeld in artikel 12, &#1031; 2, pleegt, als de opdrachtgever reeds v&#1107;&#1107;r de inbreuk op de hoogte was van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn;
2&#1040; de opdrachtgever, bij het voorhandenzijn van een onderaanneming, wanneer de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12, &#1031; 2, pleegt, als de opdrachtgever reeds v&#1107;&#1107;r de inbreuk op de hoogte was van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 101, 015; Inwerkingtreding : 01-07-2023>
Art. 12/1_VLAAMS_GEWEST.[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt de werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan arbeid heeft doen of laten verrichten door een buitenlandse onderdaan die niet is toegelaten of gemachtigd tot een verblijf van meer dan drie maanden of tot vestiging in België.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
§ 2. In afwijking van artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 28, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 8, 016; Inwerkingtreding : 01-01-2024>
Art. 12/1_WAALS_GEWEST. [1 § 1.Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of één van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de aannemer, bij ontstentenis van een keten van onderaannemers, of de intermediaire aannemer, in geval van het voorhandenzijn van een dergelijke keten, wanneer hun rechtstreekse onderaannemer een inbreuk bedoeld in artikel 12, § 2, pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met de straf bedoeld in het eerste lid als ze in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de schriftelijke verklaring bestraft ofwel met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 6.000 euro of met enkel één van die straffen ofwel met een administratieve geldboete van 300 tot 3.000 euro, als ze, voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 2. Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of één van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de hoofdaannemer en de intermediaire aannemer, in geval van het voorhandenzijn van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een inbreuk, vermeld in artikel 12, § 2, op de hoogte is van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### foreign-workers-act-1999-recopy-2026-12 p-9e76b93edec94ee440358e3d (context by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468)

```text
§ 3. Met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 1.000 euro of met één van deze straffen alleen, of met een administratieve geldboete van 300 tot 3.000 euro worden gestraft:
1° de opdrachtgever, bij ontstentenis van een onderaanneming, wanneer zijn aannemer een van de inbreuken, vermeld in artikel 12, § 2, pleegt, als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn;
2° de opdrachtgever, bij het voorhandenzijn van een onderaanneming, wanneer de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12, § 2, pleegt, als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij DWG 2019-02-28/25, art. 114, 013; Inwerkingtreding : 01-07-2019>
Art. 12/2_VLAAMS_GEWEST.[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt de werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan op het ogenblik van de tewerkstelling van een onderdaan van een derde land :
1° niet vooraf nagegaan heeft of die over een geldige verblijfsvergunning of een andere machtiging tot verblijf beschikt;
2° niet, ten minste voor de duur van de tewerkstelling, een afschrift of de gegevens van zijn verblijfsvergunning of van zijn andere machtiging tot verblijf beschikbaar gehouden heeft voor de bevoegde inspectiediensten.
Als de verblijfsvergunning of de andere machtiging tot verblijf die de buitenlandse onderdaan voorlegt, een vervalsing is, is de sanctie, vermeld in het eerste lid, van toepassing als de werkgever ervan op de hoogte was dat het document vervalst was.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
§ 2. In afwijking van artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 29, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 9, 016; Inwerkingtreding : 01-01-2024>
Art. 12/2_DUITSTALIGE_GEMEENSCHAP. [1 De sociaal inspecteurs kunnen de aannemers bedoeld in de artikelen 35/9 en 35/10 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, schriftelijk in kennis stellen van de omstandigheid dat hun rechtstreekse of onrechtstreekse onderaannemer, een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt.
De sociaal inspecteurs kunnen de opdrachtgevers bedoeld in artikel 35/11 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, schriftelijk in kennis stellen van de omstandigheid dat hun aannemer of onderaannemer, een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt.
Deze kennisgeving vermeldt:
1&#1040; het aantal en de identiteit van de illegaal verblijvende onderdanen van derde landen waarvan de inspectie heeft vastgesteld dat zij prestaties hebben geleverd in het raam van de activiteiten die de bestemmeling van de kennisgeving laat uitvoeren;
```

### foreign-workers-act-1999-recopy-2026-12 p-c2c756c4b11dc76feb528d18 (context by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468, lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Art. 15.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 15_WAALS_GEWEST. [1 In overeenstemming met artikel 17, § 2, van richtlijn 2014/36/EU van 26 februari 2014 betreffende de voorwaarden voor toegang en verblijf van onderdanen van derde landen met het oog op tewerkstelling als seizoenarbeider, dient de werkgever, indien de vergunning met het oog op seizoenarbeid is ingetrokken overeenkomstig voor de betaling van een vergoeding te zorgen aan de seizoenarbeider volgens de bepalingen vastgesteld door de Regering. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken.]1
----------
(1)<DWG 2019-02-28/25, art. 116, 013; Inwerkingtreding : 01-07-2019>
Art. 15_VLAAMS_GEWEST.[1 De werkgever is burgerrechtelijk aansprakelijk voor de betaling van de geldboetes waartoe zijn lasthebbers of aangestelden zijn veroordeeld.]1
----------
(1)<DVR 2016-12-23/67, art. 36, 009; Inwerkingtreding : 01-01-2017>
```

### foreign-workers-act-1999-recopy-2026-12 p-ae35a3ed9507b2813d730353 (cited by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468, lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Art. 16.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 16_VLAAMS_GEWEST.[1 Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet.]1
----------
(1)<DVR 2023-10-27/21, art. 14, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-b00888ce3b0cfe04f2d1aa0e (context by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468, lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Art. 17.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 17_VLAAMS_GEWEST.[1 De rechtsvorderingen die ontstaan uit de toepassing van deze wet en de uitvoeringsbesluiten ervan, verjaren na verloop van vijf jaar na het feit waaruit de vordering is ontstaan.]1
----------
(1)<DVR 2016-12-23/67, art. 38, 009; Inwerkingtreding : 01-01-2017>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468, lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468, lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468, lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468, lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468, lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468, lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468, lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### foreign-workers-act-1999-recopy-2026-12 p-86197da7b4d90aaf8448822e (context by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468)

```text
Art. 13.[2 Eenieder die zich schuldig maakt aan een misdrijf bedoeld in artikel 175 van het Sociaal Strafwetboek, is hoofdelijk aansprakelijk voor de betaling van de kosten van repatriëring, alsmede van een forfaitaire vergoeding voor de kosten van huisvesting, verblijf en gezondheidszorg van de betrokken buitenlandse werknemers en van de leden van hun gezin die onwettig in België verblijven.]2
De Koning bepaalt jaarlijks [2 deze vergoeding]2 op basis van de gemiddelde kostprijs van twee jaar voordien, aangepast aan het indexcijfer der consumptieprijzen.
Wanneer de minister die de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen tot zijn bevoegdheid heeft, de in het eerste lid bedoelde kosten heeft betaald in de plaats van de persoon die krachtens het eerste lid instaat voor deze kosten, vordert hij van deze persoon bij een ter post aangetekend schrijven de terugbetaling daarvan. Als deze persoon verzuimt het door hem verschuldigde bedrag van de kosten te betalen, draagt de bij dit lid bedoelde minister de invordering van die kosten op aan de administratie van de Belasting over de toegevoegde waarde, der Registratie en Domeinen, die optreedt overeenkomstig artikel 3 van de domaniale wet van 22 december 1949.
De ingevorderde sommen worden in de Schatkist gestort.
De Koning kan de nadere regelen van uitvoering van de bepalingen van dit artikel vastleggen.
----------
(1)<W 2010-06-06/06, art. 90, 003; Inwerkingtreding : 01-07-2011>
(2)<W 2013-02-11/13, art. 15, 004; Inwerkingtreding : 04-03-2013>
Art. 13_DUITSTALIGE_GEMEENSCHAP. [2 Eenieder die zich schuldig maakt aan een misdrijf bedoeld in artikel 175 van het Sociaal Strafwetboek, is hoofdelijk aansprakelijk voor de betaling van de kosten van repatriëring, alsmede van een forfaitaire vergoeding voor de kosten van huisvesting, verblijf en gezondheidszorg van de betrokken buitenlandse werknemers en van de leden van hun gezin die onwettig in België verblijven.]2
[3 De Regering]3 bepaalt jaarlijks [2 deze vergoeding]2 op basis van de gemiddelde kostprijs van twee jaar voordien, aangepast aan het indexcijfer der consumptieprijzen.
Wanneer de minister die de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen tot zijn bevoegdheid heeft, de in het eerste lid bedoelde kosten heeft betaald in de plaats van de persoon die krachtens het eerste lid instaat voor deze kosten, vordert hij van deze persoon bij een ter post aangetekend schrijven de terugbetaling daarvan. Als deze persoon verzuimt het door hem verschuldigde bedrag van de kosten te betalen, draagt de bij dit lid bedoelde minister de invordering van die kosten op aan de administratie van de Belasting over de toegevoegde waarde, der Registratie en Domeinen, die optreedt overeenkomstig artikel 3 van de domaniale wet van 22 december 1949.
De ingevorderde sommen worden in de Schatkist gestort.
[3 De Regering]3 kan de nadere regelen van uitvoering van de bepalingen van dit artikel vastleggen.
----------
(1)<W 2010-06-06/06, art. 90, 003; Inwerkingtreding : 01-07-2011>
(2)<W 2013-02-11/13, art. 15, 004; Inwerkingtreding : 04-03-2013>
(3)<DDG 2016-04-25/10, art. 40, 006; Inwerkingtreding : 01-01-2016>
```

### foreign-workers-act-1999-recopy-2026-12 p-c857e2895f30e7eb51a8ef94 (cited by lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468)

```text
Art. 14.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 14_DUITSTALIGE_GEMEENSCHAP. [1 Hoofdstuk 5 van het decreet van 27 maart 2023 betreffende de controle en de procedure voor het opleggen van administratieve geldboeten in het kader van het tewerkstellingsbeleid is van toepassing op de administratieve geldboeten vermeld in de artikelen 12 en 12.1.]1
----------
(1)<DDG 2023-03-27/17, art. 103, 015; Inwerkingtreding : 01-07-2023>
Art. 14_WAALS_GEWEST. [1 De bepalingen van hoofdstuk 9 van het decreet van 28 februari 2019 betreffende de controle van de wetgevingen en reglementeringen inzake het economisch beleid, het tewerkstellingsbeleid en het wetenschappelijk onderzoek alsook de invoering van administratieve geldboeten toepasselijk in geval van inbreuk op deze wetgevingen en reglementeringen zijn van toepassing op de administratieve geldboeten bepaald bij dit hoofdstuk.]1
----------
(1)<DWG 2019-02-28/25, art. 115, 013; Inwerkingtreding : 01-07-2019>
Art. 14_VLAAMS_GEWEST. [1In geval van herhaling binnen vijf jaar kan de maximale straf, vermeld in artikel 12 tot en met 12/4, op het dubbele van het maximum worden gebracht.]1
----------
(1)<DVR 2016-12-23/67, art. 35, 009; Inwerkingtreding : 01-01-2017>
Art. 14_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-aa6658824a85dd3ab06c5467 (cited by lk-2d87b730-d26c-4be5-90e3-dd942da75b56, lk-ba06dbda-c8d3-4dd0-8ceb-2d480d231a02, lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
§ 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
§ 3. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden de volgende personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen :
1° de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer een van de inbreuken, vermeld in [3 artikel 12/1, § 1, en 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2° de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1° [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. [5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorieën van gegevens aanbrengen door de rechtstreekse [4 aannemer of]4 onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8°, van het voormelde decreet.]3
```

### foreign-workers-act-1999-recopy-2026-12 p-ba817bd23ce901aabde72907 (cited by lk-2d87b730-d26c-4be5-90e3-dd942da75b56, lk-ba06dbda-c8d3-4dd0-8ceb-2d480d231a02, lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, spreken [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4.
[4 De opdrachtgever, de aannemer en de intermediaire aannemer]4 die voldoen aan de voorwaarden, vermeld in het tweede lid, 1° en 2°, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden.]4
§ 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
§ 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, § 1, en artikel 12/2 van deze wet, en in artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een vergoeding ten bedrage van het loon dat de seizoenarbeider had moeten ontvangen.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 73, 020; Inwerkingtreding : 16-04-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-4013ee0ce472ff1674aa093f (context by lk-2d87b730-d26c-4be5-90e3-dd942da75b56, lk-ba06dbda-c8d3-4dd0-8ceb-2d480d231a02, lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 12/5_VLAAMS_GEWEST.[1 § 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van één maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van één maand tot drie jaar.
§ 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
§ 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
§ 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 § 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van één maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van één maand tot drie jaar.
§ 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
§ 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
§ 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-641e02ebc1b9fee0abafb6a3 (context by lk-2d87b730-d26c-4be5-90e3-dd942da75b56, lk-ba06dbda-c8d3-4dd0-8ceb-2d480d231a02, lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1° de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten de aannemer en de intermediaire aannemer de volgende categorieën van gegevens aanbrengen door de rechtstreekse onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8°, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1° en 2°, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de onderaannemer.]3
```

### flemish-chain-liability-page p-343c942157cccce7dcb8b0ab (context by lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Ketenaansprakelijkheid bij illegale tewerkstelling
Doet u als onderneming een beroep op een (onder)aannemer die derdelanders tewerkstelt? Dan bent u mogelijk aansprakelijk als deze derdelanders illegaal verblijven in België. Voorzie een schriftelijke verklaring en voldoe in bepaalde gevallen aan de zorgvuldigheidsplicht om ketenaansprakelijkheid bij illegale tewerkstelling uit te sluiten. Zo versterkt u de eerlijke concurrentie en helpt u de inspectiediensten in de strijd tegen illegale tewerkstelling.
Maak een melding opent in nieuw venster
```

### flemish-chain-liability-page p-37f8b49758cc49080abc85b9 (cited by lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Wat is ketenaansprakelijkheid?
Ketenaansprakelijkheid betekent dat elke schakel in de aannemingsketen aansprakelijk kan zijn wanneer illegaal verblijvende derdelanders als werknemer of zelfstandige worden tewerkgesteld. Dat geldt zowel voor de opdrachtgever (open definitie) , de hoofdaannemer (open definitie) als de intermediaire aannemer (open definitie) .
Bekijk een schematisch voorbeeld van een mogelijke keten om na te gaan welke rol u opneemt.
Deze wetgeving is van toepassing op elke binnen- of buitenlandse onderneming die (on)rechtstreeks betrokken is bij activiteiten die worden verricht in het Vlaamse Gewest (open definitie) . Het maakt met andere woorden niet uit of u een beroep doet op een Belgische of buitenlandse (onder)aannemer; zodra deze activiteiten uitvoert in het Vlaamse Gewest, geldt de wetgeving.
Bent u geen professionele opdrachtgever, maar een opdrachtgever-natuurlijke persoon? Dan kan u enkel aansprakelijk worden gesteld als de inspectiediensten kunnen aantonen dat u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders. Verder hoeft u geen rekening te houden met de informatie op deze pagina.
```

### flemish-chain-liability-page p-9bcaf61a978761fee51a94d9 (context by lk-2d87b730-d26c-4be5-90e3-dd942da75b56)

```text
Voorwaarden
Naargelang u een rechtstreekse of onrechtstreekse relatie hebt met uw (onder)aannemer (open definitie) , gelden er andere voorwaarden om aansprakelijk te kunnen worden gesteld. Weet dat u, ongeacht uw rol in de keten of uw (on)rechtstreekse relatie met uw (onder)aannemer, sowieso aansprakelijk bent als de inspectiediensten kunnen aantonen dat u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders.
U hebt een onrechtstreekse relatie met de (onder)aannemer
U bent als opdrachtgever, hoofdaannemer of intermediaire aannemer enkel aansprakelijk als u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders door uw onrechtstreekse (onder)aannemer. De inspectiediensten moeten dit aantonen.
U hebt een rechtstreekse relatie met uw (onder)aannemer
U bent als opdrachtgever, hoofdaannemer of intermediaire aannemer mogelijk aansprakelijk wanneer uw rechtstreekse (onder)aannemer illegaal verblijvende derdelanders tewerkstelt. Er zijn twee mogelijke situaties:
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-2d87b730-d26c-4be5-90e3-dd942da75b56, lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-2d87b730-d26c-4be5-90e3-dd942da75b56, lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-2d87b730-d26c-4be5-90e3-dd942da75b56, lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### foreign-workers-act-1999-recopy-2026-12 p-43e9714899f677a406998571 (context by lk-a3bc2b8e-9ed3-4509-80d9-0f882d2d8515)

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

### foreign-workers-act-1999-recopy-2026-12 p-60c5f4f0b756908dd8f273fd (cited by lk-a3bc2b8e-9ed3-4509-80d9-0f882d2d8515)

```text
Art. 4/1. [1 De werkgever die een onderdaan van een derde land wenst tewerk te stellen moet :
1° vooraf nagaan of deze beschikt over een geldige verblijfsvergunning of een andere machtiging tot verblijf;
2° ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van de verblijfsvergunning of een andere machtiging tot verblijf beschikbaar houden voor de bevoegde inspectiediensten;
3° aangifte doen van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de wettelijke en reglementaire bepalingen.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 13, 004; Inwerkingtreding : 04-03-2013>
```

### foreign-workers-act-1999-recopy-2026-12 p-e4fd9011c2bfd869e0941e3f (context by lk-a3bc2b8e-9ed3-4509-80d9-0f882d2d8515)

```text
Art. 5. Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van de bevoegde overheid.
Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart.
Art. 5_VLAAMS_GEWEST.
Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1.
Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart.
----------
(1)<DVR 2024-03-22/15, art. 4, 022; Inwerkingtreding : 01-10-2025>
Art. 5_DUITSTALIGE_GEMEENSCHAP.
[1 Om in het Duitse taalgebied arbeid te verrichten]1, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van de bevoegde overheid.
Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart.
----------
(1)<DDG 2016-04-25/10, art. 46,1°, 006; Inwerkingtreding : 01-01-2016>
```

### foreign-workers-act-1999-recopy-2026-12 p-be80bf939ec0633bff4ee6ac (context by lk-a3bc2b8e-9ed3-4509-80d9-0f882d2d8515)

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
Dossiernummer : 1999043045
Naar boven
Naar boven
```

### foreign-workers-act-1999-recopy-2026-12 p-3a08cf6df33510f06aa11d66 (cited by lk-a3bc2b8e-9ed3-4509-80d9-0f882d2d8515)

```text
Titel
1999012338
30 APRIL 1999. - Wet betreffende de tewerkstelling van buitenlandse werknemers. (NOTA: Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024> ) (NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 09-07-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 21 mei 1999
Nummer: 1999012338
bladzijde: 17800
Dossiernummer: 1999-04-30/45
Inwerkingtreding : 1 juli 1999 (ART. A22)
Deze tekst wijzigt de volgende tekst:
1967072003
24 gearchiveerde versies
89 uitvoeringbesluiten
```

### foreign-workers-act-1999-recopy-2026-12 p-2fddd9f5fc0dcdf94d5123ef (context by lk-a3bc2b8e-9ed3-4509-80d9-0f882d2d8515)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepaling.
```

### flemish-chain-liability-page p-78fbcd76e7e7ca52d4a9e20e (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Controleer of het niet om duidelijk vervalste documenten gaat en kijk de geldigheidsdatum na
U hoeft de authenticiteit van de documenten niet te beoordelen. Wel maakt u de inschatting of het om echte documenten gaat (en geen duidelijke vervalsingen) en kijkt u de geldigheidsdatum na. Overduidelijke vervalsingen of ongeldige documenten worden gelijkgesteld met het ontbreken van die documenten.
Stap 6
```

### flemish-chain-liability-page p-f96f22644bdd902bb6d1be4d (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Bewaar de documenten tot vijf jaar na samenwerking
U houdt de documenten bij voor inzage door de inspectiediensten, en dit tot vijf jaar na de samenwerking.
Stap 7
```

### flemish-chain-liability-page p-8048b88b1fe9b1be568ec636 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Meld ontbrekende, duidelijk vervalste of ongeldige documenten
Ontbreken bepaalde documenten of gaat het om duidelijk vervalste of ongeldige documenten? Neem dan contact op met uw (onder)aannemer om de correcte documenten te bezorgen.
Reageert uw (onder)aannemer niet op uw vraag? Meld dit dan bij de Vlaamse Sociale Inspectie via het meldloket. Enkel zo hebt u voldaan aan de zorgvuldigheidsplicht en kunt u niet langer aansprakelijk worden gesteld.
Voldoen aan de zorgvuldigheidsplicht is niet verplicht, maar wordt sterk aangeraden. Wanneer u erop vertrouwt dat uw (onder)aannemer geen inbreuken zal plegen, kunt u ervoor kiezen om niets op te vragen. U bent dan wel aansprakelijk als uw rechtstreekse (onder)aannemer wordt betrapt op het tewerkstellen van illegaal verblijvende derdelanders. In dat geval riskeert u een strafrechtelijke vervolging of een administratieve geldboete.
Voldoen aan de zorgvuldigheidsplicht heeft als voordeel dat u uw aansprakelijkheid vermijdt, de eerlijke concurrentie wordt bevorderd en u uw steentje bijdraagt in de strijd tegen illegale tewerkstelling.
```

### fps-asbestos-faq p-5ec0b8f29cb693b5bb88e870 (context by lk-a585201b-fd68-4e71-9a52-7bec74379e87, lk-ca079678-5525-4483-8b07-d46ae1adc00c)

```text
Hoe kan ik opgenomen worden in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen ?
Moet een onderneming die op de lijst voor eenvoudige handelingen wil komen ook over een kwaliteitsborgingssysteem beschikken ?
Verwijderen van hechtgebonden asbest binnenshuis (asbestcement) vastgehecht d.m.v. schroeven: mag dat volgens de techniek van de eenvoudige handelingen gebeuren ?
Waarom werd de bepaling van “< 0,01 vezel/cm³ in de omgevingslucht” weggelaten voor eenvoudige handelingen ?
Asbestverwijdering: De couvesezak-methode
Wat verstaat men onder "open lucht", betekent dit bijvoorbeeld werken uit te voeren zonder dak boven de werkplaats ? Is een afdak waaronder zich een leiding bevindt, "open lucht"? Is een gebouw waar de gevel is verwijderd, "open lucht" ?
Asbestverwijdering: De hermetisch afgesloten zone
Is het noodzakelijk dat de mensen na 2 uur uit de zone komen (heel de procedure moeten volgen), of kan er in zone een rustpauze worden ingelast en hoelang is deze dan ?
Kan er uitzonderlijk afgeweken worden van het plaatsen van een materiaalsas en mag het asbestafval bijgevolg in de hermetische zone bewaard worden tot na de vrijgave (visuele inspectie en vrijgavemetingen) ?
Wat met de “semi-hermetische” zones? Hoe staat de welzijnsinspectie hier tegenover ?
Ondernemingen die asbest verwijderen
Is een Tijdelijke Maatschap tussen 2 of meerdere asbestverwijderaars mogelijk ?
Kan een sloopbedrijf dat enkel geregistreerd is voor eenvoudige handeling, maar een contract heeft inclusief werken in hermetische zone, deze werken uitgeven in onderaanneming aan een erkende asbestverwijderaar ?
Dienen zelfstandige ondernemingen, waarbij de zelfstandig aannemer, zelf de sloop- en verwijderingswerken van asbest of asbesthoudende materiaal uitvoert, zonder hiervoor beroep te doen op werknemers eveneens te zijn erkend overeenkomstig titel 4 van boek VI van de codex? Idem voor wat het uitvoeren van de eenvoudige handelingen betreft, die door de zelfstandig aannemer zelf worden uitgevoerd zonder hiervoor beroep te doen op werknemers. Dient deze zelfstandig aannemer te zijn opgenomen in de lijst bedoeld in art. VI.4-23 ?
Hoe kan een zelfstandig asbestverwijderaar zonder personeel weten of er na de werken nog WN op de werf zullen komen ?
Wat zijn de termijnen waarbinnen een aanvraag tot erkenning voor asbestverwijdering of een opname in de lijst voor eenvoudige handelingen behandeld worden ?
Opleiding
Hoe kan ik opgenomen worden in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering ?
Voor werknemers die enkel “eenvoudige handelingen” uitvoeren is een opleiding van 8 uur voldoende; zijn er ook jaarlijkse bijscholingen? Moeten werknemers uit ander EU-landen eenzelfde opleiding volgen ?
Het koninklijk besluit van 19 december 2025 legt nieuwe eisen op met betrekking tot opleiding. Moeten mijn werknemers opnieuw een basisopleiding volgen, of – wanneer zij minder dan een jaar geleden een bijscholing hebben gevolgd – opnieuw een bijscholing ?
```

### fps-asbestos-faq p-15775ccd20faffdcf69643af (cited by lk-a585201b-fd68-4e71-9a52-7bec74379e87, lk-bcaf6025-1641-4d12-b51f-371bb2d70d05, lk-ca079678-5525-4483-8b07-d46ae1adc00c, lk-de593baa-3029-4938-a714-9e367d38a8b7)

```text
Mag ik als externe organisator lesgeven in de lokalen van een bedrijf dat op mij beroep doet om haar werknemers op te leiden ?
Dienen de veiligheidscoördinatoren (die op werven in aanraking kunnen komen met asbest) ook de opleiding over asbest te volgen, zo ja welke dient hiervoor te worden gevolgd ?
Word ik als een externe organisator beschouwd als ik als asbest-deskundige in mijn eigen bedrijf lesgeef ?
Diverse praktische vragen
Is het verplicht om de ter beschikking gestelde template te gebruiken voor bijvoorbeeld de melding van de werken, de asbestinventaris, … of mag een bedrijf een eigen template opstellen waarin minimaal dezelfde informatie is opgenomen ?
In ons bedrijf is er in een lokaal met losgebonden asbest in zeer slechte staat (gedeeltelijk afgebrokkeld). Wat moet daarmee gebeuren ?
Hoe worden asbesthoudende vinyltegels verwijderd ?
Welke rustpauzes moeten er gerespecteerd worden bij het dragen van een volgelaatsmaker? Worden die pauzes beschouwd als arbeidstijd ?
Mag bij een fittest de Singh Thattha techniek gebruikt worden?
Algemene vragen
Waar kan ik asbest aantreffen?
Asbest is gedurende jaren in ontzettend veel toepassingen gebruikt. Het komt zeer veel voor in gebouwen, in o.a. tegels en vloerbekledingen, roofingproducten, branddeuren, rond leidingen, rondom verwarmingsketels, in bekleding van muren, plafonds en stutbalken, in golfplaten en in dakleien. Men treft het ook aan in allerhande machines en industriële installaties.
De leidraad die opgesteld werd door de Europese Commissie (Guidelines for managing asbestos related health and safety risks at work) vermeldt in punt 5.2/annex 4 een uitgebreid aantal voorbeelden van asbesthoudende materialen en producten.
Hoe wordt asbest verwijderd?
De manier waarop asbest verwijderd wordt hangt af van het materiaal en van de toestand waarin het zich bevindt.
De asbestreglementering regelt op gedetailleerde wijze wie wat kan doen, alsook hoe en wanneer asbesthoudend materiaal verwijderd moet worden.
Algemeen kunnen we zeggen dat asbest enkel verwijderd mag worden door mensen die hiervoor opgeleid zijn. Daarenboven mogen sloop- en verwijderingswerken van asbest uitsluitend worden uitgevoerd door ondernemingen die daarvoor gemachtigd zijn; d.w.z. erkend zijn of, indien de verwijdering gebeurt a.d.h.v. eenvoudige handelingen, opgenomen zijn in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen.
Ik ben loodgieter/elektricien/bouwvakker/klusjesman/ .... Is titel 3 betreffende asbest van boek VI van de codex op mij van toepassing?
Ja, u moet er zich altijd van vergewissen of het materiaal waarop u werkt al dan niet asbest bevat, zodat de nodige beschermingsmaatregelen kunnen getroffen worden. Werkzaamheden (reparatie, onderhoud, schoonmaak, ...) - hoe klein ook - op zulke materialen waarbij bijvoorbeeld geboord of gezaagd wordt, veroorzaken immers blootstelling aan asbest.
Wanneer u als werknemer van buitenaf in een bedrijf dergelijke werken moet uitvoeren, is de werkgever van het bedrijf waar u die werken gaat uitvoeren verplicht u een kopie van zijn asbestinventaris te bezorgen (met andere woorden, u moet verwittigd worden wanneer u tijdens uw werk met asbest in aanraking kan komen) en informatie krijgen over de in het bedrijf te respecteren beschermingsmaatregelen.
```

### fps-asbestos-faq p-a7d0cc0dfef8d6f3972b62e3 (cited by lk-a585201b-fd68-4e71-9a52-7bec74379e87, lk-bcaf6025-1641-4d12-b51f-371bb2d70d05, lk-ca079678-5525-4483-8b07-d46ae1adc00c, lk-de593baa-3029-4938-a714-9e367d38a8b7)

```text
Indien u als zelfstandige loodgieter/elektricien/bouwvakker/klusjesman/ ... in een bedrijf een opdracht gaat uitvoeren, is de werkgever van dat bedrijf verplicht u te informeren over de risico’s, en over de maatregelen die in dat bedrijf genomen worden om het welzijn van de werknemers te beschermen. U moet rekening houden met deze risico’s en de in het bedrijf geldende beschermingsmaatregelen ook naleven.
De werken mogen niet gestart worden zolang de relevante delen van de inventaris niet ter beschikking zijn gesteld.
Inventaris en beheersprogramma
Moet er altijd een inventaris worden opgemaakt? Wie moet dat doen?
Inventaris
De werkgever is verplicht een inventaris te laten opmaken van al het asbest en alle asbesthoudende materialen in alle delen van de gebouwen, met uitzondering van de moeilijk bereikbare gedeelten die onder normale omstandigheden geen blootstelling aan asbest kunnen veroorzaken. Daarnaast worden ook de asbestbevattende arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats in deze inventaris vermeld. De asbestinventarisverplichting voor werkgevers bestaat sinds 1995.
Voor het opstellen of uitbreiden van de inventaris moet de werkgever een beroep doen op een expert-asbestinventariseerder, namelijk:
een bevoegd persoon van een laboratorium dat erkend is voor de identificatie van asbestvezels in materialen, met actuele en grondige kennis van asbestmaterialen, toepassingen in gebouwen en technische installaties, en risicobeheersmaatregelen bij monsterneming;
een preventieadviseur gespecialiseerd in arbeidshygiëne, met dezelfde vereiste kennis en expertise;
een persoon die op basis van andere regelgeving, waaronder gewestelijke regelgeving (bijvoorbeeld een OVAM-asbestdeskundige), bevoegd is om asbest te inventariseren.
Een asbestinventaris mag intern worden opgesteld, op voorwaarde dat de inventariseerder onder één van bovenstaande categorieën valt.
Inventarissen die werden opgesteld vóór het in werking treden van het KB van 19 december 2025, blijven geldig.
Voor gebouwen die na 2001 zijn gebouwd, volstaat doorgaans een correcte vermelding van het bouwjaar om aan te tonen dat er bij de constructie geen asbesthoudende materialen werden gebruikt. Indien zich in het gebouw ook geen asbestverdachte arbeidsmiddelen of objecten bevinden, is geen verdere actie vereist.
In de thematische toelichting vindt u meer informatie over het beheer en de opvolging van de inventaris, en de bouwjaargebonden proportionaliteit.
Beheersprogramma
Wanneer uit deze inventaris blijkt dat er asbest in de onderneming aanwezig is, stelt de werkgever een beheersprogramma op. Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden. Het beheersprogramma omvat: een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal; de toe te passen preventiemaatregelen; de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden (b.v. verwijderen, fixeren, inkapselen, onderhouden, herstellen of). De prioriteit moet liggen bij verwijdering.
Ik ben aannemer en ga een privéwoning renoveren. Mogen mijn werknemers de werken zonder meer starten?
Neen. Een werkgever die bij een particulier onderhoudswerken of herstellingswerken, verwijderingswerken van materialen of sloopwerken komt uitvoeren treft, vooraleer de werken aan te vangen, alle nodige maatregelen om de materialen te identificeren waarvan vermoed wordt dat ze asbest bevatten. Het gaat dan wel enkel over de materialen die blootstelling voor de werknemers kunnen veroorzaken (bijvoorbeeld: bij de verwijdering van een asbestdak hoeft geen inventaris van het hele gebouw te worden opgesteld).
Er zijn twee mogelijkheden:
Duidelijk afgebakende werkzaamheden aan welomlijnde structuren, uitgevoerd door vakmensen die gespecialiseerd zijn in die structuren . Voorbeeld: verwijdering van een asbestverdacht dak.
```

### fps-asbestos-faq p-90de5414319118468b365f02 (context by lk-a585201b-fd68-4e71-9a52-7bec74379e87, lk-bcaf6025-1641-4d12-b51f-371bb2d70d05, lk-ca079678-5525-4483-8b07-d46ae1adc00c, lk-de593baa-3029-4938-a714-9e367d38a8b7)

```text
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Men kan ook nagaan of er een post-interventie-dossier bouw ter beschikking is en of hier informatie m.b.t. asbest in terug te vinden is (Koninklijk Besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, artikelen 34 t.e.m. 36 (en 36bis).
Men kan aannemen dat een aantal particulieren die (nog) niet over een asbestinventaris beschikken het dak vooraf laten analyseren (bij een erkend asbestlaboratorium) om zekerheid te krijgen over de aard van het materiaal, gezien de hogere kost van asbestverwijdering.
ndien er geen twijfel is:
omdat het overduidelijk om een asbesthoudende toepassing gaat, dan wordt het als asbesthoudend verwijderd;
omdat het gebouw dateert van na 2001 en geen asbest bevat, dan zijn er geen asbestmaatregelen nodig.
In geval van twijfel dan dienen de betrokken toepassingen geïnventariseerd worden door een expert inventariseerder. De aannemer kan voor deze identificatie zelf een beroep doen op een erkend laboratorium voor de analyse van asbest in materialen (opgenomen in definitie expert-inventariseerder).
Grotere of complexere renovaties/afbraakwerken waarbij meerdere structuren of uiteenlopende materialen worden beroerd .
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Indien niet, moet voorafgaand aan de werken een erkend asbestinventariseerder aangesteld worden om de delen van het gebouw waar interventies zullen gebeuren te inventariseren.
Vallen ook monsternemers (als deeltaak van de asbestinventariseerders) onder de bepalingen van de eenvoudige handelingen en de desbetreffende maatregelen?
Neen. Een monstername in het kader van een asbestinventaris heeft uitsluitend tot doel vast te stellen of het betrokken materiaal al dan niet asbest bevat. Het betreft een diagnostische handeling waarbij slechts zeer beperkte hoeveelheden materiaal worden verwijderd. Dit vormt geen verwijderingsactiviteit in de zin van hoofdstuk X van titel 3 van boek VI van de codex. De algemene bepalingen van deze titel zijn wél van toepassing op werkzaamheden die dergelijke monsternames omvatten.
Verbodsbepalingen
Mag mos verwijderd worden van daken met asbestcementen golfplaten of leien?
Veel asbesthoudende daken op basis van asbestcement golfplaten of leien hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd. Zelfs het gebruik van water met een gewone tuinslang bij het reinigen kan leiden tot het vrijstellen van zeer kleine druppeltjes van de spuitnevel die asbestvezels bevatten en dit kan ook leiden tot contaminatie van oppervlakken in de omgeving met asbestvezels.
Asbestcementdaken zijn vaak begroeid met mos en korstmossen. Mos- en korstmosgroei kan ook de vezelvrijgave beperken. Door laboratoriumanalyses worden regelmatig vezels in mos aangetroffen. Het verwijderen van mos kan juist vezels losmaken en verspreiden. Om de mogelijke blootstelling aan asbestvezels te beperken dient verwijderen van het mos vermeden te worden. De beste oplossing is om asbestcementdaken te verwijderen en zeker niet te reinigingen en opnieuw in te kapselen door het aanbrengen van een coating. Immers, bij het beheer van asbesthoudende materialen dient prioriteit gegeven te worden aan verwijdering, zoals bepaald in artikel VI.3-11 van de codex.
Moet een dak van asbestcement (golfplaten/leien) dat niet zichtbaar beschadigd is verwijderd worden?
Dergelijk dak moet niet onmiddellijk verwijderd worden. Echter, veel asbestcementen daken (golfplaten of leien) hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd.
Dit dak moet in de asbestinventaris vermeld worden, en er moet een jaarlijkse visuele inspectie plaatsvinden van de toestand van het dak. De werknemers moeten op de hoogte zijn van de aanwezigheid van asbest en weten dat bepaalde manipulaties blootstelling aan asbest kunnen veroorzaken en preventiemaatregelen vereisen.
In het beheersplan moeten maatregelen worden vermeld die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden. Hierbij wordt prioriteit toegekend aan de verwijdering van asbesthoudend materiaal.
```

### wellbeing-at-work-code-2017 p-ee18b609d0dc6794fa4f4603 (cited by lk-a585201b-fd68-4e71-9a52-7bec74379e87, lk-ca079678-5525-4483-8b07-d46ae1adc00c)

```text
Art. VI.3-9. De werkgever in wiens inrichting werkzaamheden worden uitgevoerd door werknemers van een onderneming van buitenaf die kunnen worden blootgesteld aan risico's te wijten aan asbest, overhandigt een kopie van het relevante deel van de inventaris tegen ontvangstbewijs aan de werkgever van die werknemers.
```

### wellbeing-at-work-code-2017 p-2d82f22ddfead13acfa39e12 (cited by lk-a585201b-fd68-4e71-9a52-7bec74379e87, lk-bcaf6025-1641-4d12-b51f-371bb2d70d05, lk-ca079678-5525-4483-8b07-d46ae1adc00c)

```text
Art. VI.3-10.[1 � 1. De werkgever van een onderneming van buitenaf die bij een werkgever, een zelfstandige of een particulier onderhoudswerken of herstellingswerken, verwijderingswerken van materialen of sloopwerken komt uitvoeren treft, vooraleer de werken aan te vatten, alle nodige maatregelen om de materialen te identificeren waarvan vermoed wordt dat ze asbest bevatten.
Wanneer hij deze werken voor een werkgever uitvoert vraagt hij aan deze werkgever de delen van de inventaris, bedoeld in artikel VI.3-4, die relevant zijn voor het vermijden van de blootstelling aan asbest van de personen die de werken uitvoeren, en van andere personen die zich in de nabijheid van deze werkzaamheden bevinden.
Het is hem verboden de werkzaamheden aan te vatten, zolang de relevante delen van de inventaris hem niet ter beschikking zijn gesteld.
Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in een materiaal of constructie, past hij de bepalingen van deze titel toe.
� 2. Indien tijdens de uitvoering van de werkzaamheden bedoeld in � 1, de aanwezigheid wordt vastgesteld van mogelijk asbesthoudend materiaal dat niet in de inventaris is vermeld, meldt de werkgever van de onderneming van buitenaf dit onmiddellijk aan de opdrachtgever.
De werkgever van de onderneming van buitenaf legt de werkzaamheden stil in alle zones waar, op basis van deze vaststelling, mogelijk niet ge�nventariseerd asbesthoudend materiaal kan voorkomen, en in alle mogelijk gecontamineerde zones. Deze zones worden duidelijk aangegeven en afgebakend overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering van titel 6 van boek III, en er worden gepaste maatregelen genomen om de toegang aan niet bevoegde personen te ontzeggen.
Het is hem verboden de werkzaamheden te hervatten tot dit materiaal is geanalyseerd, de inventaris en het beheersprogramma zijn bijgewerkt [2 , het werkplan, zoals bedoeld in de artikelen VI.3-43 en VI.3-51, indien nodig, is aangepast, en de ter bescherming van de betrokken werknemers adequate maatregelen zijn genomen]2.
Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in dit materiaal, past hij de bepalingen van deze titel toe.]1
----------
(1)<KB 2023-02-12/02, art. 5, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 9, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK III. - Beheersprogramma
```

### wellbeing-at-work-code-2017 p-c900bfec86466fd81b3f7f47 (cited by lk-a585201b-fd68-4e71-9a52-7bec74379e87, lk-bcaf6025-1641-4d12-b51f-371bb2d70d05)

```text
Art. VI.3-11.� 1. De werkgever die uit de inventaris opmaakt dat er asbest aanwezig is in zijn onderneming, stelt een beheersprogramma op.
Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden.
Dit programma wordt regelmatig bijgewerkt.
� 2. Het beheersprogramma omvat :
1� een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal;
2� de toe te passen preventiemaatregelen;
3� de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden.
[1 Prioriteit wordt toegekend aan de verwijdering van asbesthoudend materiaal. Andere maatregelen, die kunnen inhouden dat het asbesthoudend materiaal wordt gefixeerd, ingekapseld, onderhouden of hersteld, zijn tijdelijk toegelaten indien de risicoanalyse bedoeld in artikel VI.3-15 aantoont dat deze een betere bescherming bieden in afwachting van verwijdering, en indien de verwijdering achteraf niet wordt bemoeilijkt door de toepassing van deze maatregelen.]1
----------
(1)<KB 2025-12-19/29, art. 10, 033; Inwerkingtreding : 22-12-2025>
Art.VI.3-12 .Na advies van de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1 wordt het beheersprogramma aangepast aan de evolutie van de toestand en wordt het voor advies voorgelegd aan het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK IV. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-f7374c7f111037c04ec86788 (context by lk-bcaf6025-1641-4d12-b51f-371bb2d70d05)

```text
Art. VI.3-13. Onder voorbehoud van de toepassing van de bepalingen van bijlage XVII van Verordening (EG) nr. 1907/2006 en van het koninklijk besluit van 23 oktober 2001 zijn de activiteiten die de werknemers aan asbestvezels blootstellen bij de winning van asbest, de vervaardiging en de verwerking van asbestproducten, dan wel de vervaardiging en de verwerking van producten die doelbewust toegevoegde asbest bevatten, verboden.
In afwijking van het eerste lid zijn het behandelen en storten van materialen die afkomstig zijn van sloop- en asbestverwijderingswerken toegelaten.
```

### wellbeing-at-work-code-2017 p-38f3868b99f267f3785adffb (context by lk-ca079678-5525-4483-8b07-d46ae1adc00c, lk-de593baa-3029-4938-a714-9e367d38a8b7)

```text
Art. VI.3-8. De inventaris wordt ter beschikking gehouden van de met het toezicht belaste ambtenaren.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-ca079678-5525-4483-8b07-d46ae1adc00c)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-ca079678-5525-4483-8b07-d46ae1adc00c)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-ca079678-5525-4483-8b07-d46ae1adc00c)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-6597dcf2955fd98eab96b849 (context by lk-de593baa-3029-4938-a714-9e367d38a8b7)

```text
Art. VI.3-5.[1 De opmaak, actualisering of uitbreiding van de inventaris bedoeld in artikel VI.3-4 gebeurt op basis van een visuele inspectie.
Wanneer in het kader van de opmaak, de actualisering of de uitbreiding van deze inventaris monsters moeten worden genomen, wordt deze monsterneming uitgevoerd overeenkomstig de werkwijze zoals beschreven in bijlage VI.3-5.
[3 Voor de opmaak, actualisering of uitbreiding van de inventaris wordt gebruik gemaakt van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]3]1
----------
(1)<KB 2023-02-12/02, art. 2, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(3)<KB 2025-12-19/29, art. 7, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-f94ee421cd150bcb92fdf019 (cited by lk-de593baa-3029-4938-a714-9e367d38a8b7)

```text
Art. VI.3-6.[1 Voor het opmaken en het uitbreiden van de inventaris doet de werkgever, na voorafgaand advies van het Comit�, een beroep op een expert in asbestinventarisering, die de inventarisering uitvoert overeenkomstig de bepaling van artikel VI.3-5.
Ingeval een met het toezicht belaste ambtenaar het nodig acht, of ingeval van betwisting van de opgestelde inventaris door het Comit�, doet de werkgever voor het opmaken van de inventaris een beroep op een laboratorium, erkend voor de identificatie van asbest in materialen volgens de bepalingen van boek II, titel 6.]1
----------
(1)<KB 2025-12-19/29, art. 8, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-a6efa0efe42b86bd7be7ae98 (cited by lk-de593baa-3029-4938-a714-9e367d38a8b7)

```text
Art. VI.3-7.[1 De preventieadviseur arbeidsveiligheid en de preventieadviseur-arbeidsarts geven elk een schriftelijk advies over de inventaris en over de actualisering en uitbreiding ervan.
Deze adviezen, alsmede de inventaris en de actualisering en uitbreiding ervan, worden ter informatie voorgelegd aan het Comit�.]1
----------
(1)<KB 2023-02-12/02, art. 4, 021; Inwerkingtreding : 09-03-2023>
```

### wellbeing-at-work-code-2017 p-6b06288c2c8d04321d5c69e3 (context by lk-de593baa-3029-4938-a714-9e367d38a8b7)

```text
Art. VI.3-3.De bepalingen van boek VI, titel 2 zijn van toepassing op werkzaamheden waarbij werknemers tijdens hun werk worden blootgesteld aan asbest, [1 wanneer zij een betere bescherming bieden voor het welzijn van de werknemers op het werk]1.
----------
(1)<KB 2025-12-19/29, art. 5, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK II. - Inventaris
```

### wellbeing-at-work-code-2017 p-a46095c2e8cf0a7d7c82e7fc (cited by lk-de593baa-3029-4938-a714-9e367d38a8b7)

```text
Art. VI.3-4.� 1. De werkgever maakt een inventaris op van al het asbest en alle asbesthoudend materiaal in alle delen van de gebouwen (met inbegrip van de eventuele gemeenschappelijke delen), en in de arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats. Indien nodig vraagt hij hiertoe alle nuttige informatie op bij de eigenaren [2 en uit andere bronnen, waaronder relevante registers waarvan een lijst ter beschikking is op de website van de FOD Werkgelegenheid]2.
De bepaling, bedoeld in het eerste lid, is niet van toepassing op de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest. Intact materiaal dat in normale omstandigheden niet wordt beroerd, mag door monsternemingen, bedoeld om de inventaris op te stellen, niet beschadigd worden.
[1 Deze inventaris wordt jaarlijks geactualiseerd, alsook na elke gebeurtenis of actie die aanleiding geeft tot een verandering in de toestand van het aanwezige asbesthoudend materiaal, na verwijdering van asbesthoudend materiaal, [2 na inkapseling van asbesthoudend materiaal,]2 en na detectie van asbesthoudend materiaal dat niet in de inventaris is vermeld.]1
� 2. [1 Voor de aanvang van de werkzaamheden, die asbestverwijderingswerken, sloopwerkzaamheden, of andere werkzaamheden die aanleiding kunnen geven tot blootstelling aan asbest kunnen inhouden, breidt de werkgever-opdrachtgever van deze werkzaamheden, de in � 1 bedoelde inventaris uit met gegevens over de aanwezigheid van asbest en asbesthoudend materiaal in de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest. In dat geval mag intact materiaal dat in normale omstandigheden niet wordt beroerd, beschadigd worden door monsternemingen.]1
----------
(1)<KB 2023-02-12/02, art. 1, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 6, 033; Inwerkingtreding : 22-12-2025>
```

### fps-employment-basic-safety-training-faq p-f3aa944b006aa339856acb18 (cited by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
Woodwize gelijkgesteld worden met de basisveiligheidsopleiding?
Het bewijs van “basisveiligheid hout in het atelier en op tijdelijke of mobiele bouwplaatsen”,
uitgereikt door scholen en opleidingsinstellingen – gebruik makende van het studiemateriaal van
Woodwize – aan leerlingen van de studierichting “hout” (finaliteit en dubbele finaliteit), kan
beschouwd worden als een gelijkgestelde opleiding met de basisveiligheidsopleiding en dit volgens
```

### fps-employment-basic-safety-training-faq p-5233d09e7237b77d13f7fcd4 (cited by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-749f0707-563a-4005-9fdd-a1fcc17fc3c6, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
art. 50bis, §2,1° van het KB TMB.
Bedrijfsinterne opleidingen die gebruik maken van het studiemateriaal van Woodwize rond
“basisveiligheid hout in het atelier en op tijdelijke of mobiele bouwplaatsen” worden slechts
gelijkgesteld voor zover de werkgever gecertificeerd is volgens een kwaliteitsmanagementsnorm,
zoals de ISO 9001 (zie hierboven).
ZELFSTANDIGEN EN ERVARING
Hoe kan een zelfstandige zijn ervaring bewijzen?
Een zelfstandige kan door middel van zijn inschrijving in de kruispuntbank van de ondernemingen of
de inschrijving bij het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen een begin van
bewijs leveren van zijn ervaring. Uit de inschrijving in de KBO zal immers blijken wanneer hij zijn
activiteiten heeft aangevat. Hij zal dit begin van bewijs moeten aanvullen via de offertes, contracten
en facturen die betrekking hebben op door hem op bouwplaatsen uitgevoerde activiteiten.
Hoe kan een meewerkende vennoot zijn ervaring bewijzen?
Een meewerkende vennoot kan door middel van zijn inschrijving in de kruispuntbank van de
ondernemingen of de inschrijving bij het Rijksinstituut voor de Sociale Verzekeringen der
Zelfstandigen een begin van bewijs leveren van zijn ervaring. Uit de inschrijving in de KBO zal immers
blijken wanneer hij zijn activiteiten heeft aangevat. Hij zal dit begin van bewijs moeten aanvullen via
de offertes, contracten en facturen die betrekking hebben op door hem op bouwplaatsen
uitgevoerde activiteiten.
Geldt de ervaring van 5 jaar ook voor de zaakvoerders?
```

### fps-employment-basic-safety-training-faq p-7165c091619bc5cce97aaafc (cited by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-558aff61-01b4-4970-9911-78e702367965, lk-749f0707-563a-4005-9fdd-a1fcc17fc3c6, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
Zaakvoerders van een onderneming zijn niet onderworpen aan de basisveiligheidsopleiding, zodat
ook de vereiste van ervaring van 5 jaar tijdens de afgelopen 10 jaar, niet op hen van toepassing is. De
vereiste van basisveiligheidsopleiding en het vermoeden te beschikken over de kennis van deze
opleiding via ervaring geldt echter wel, wanneer deze zaakvoerders samen met hun werknemers op
de bouwplaats werken aan de realisatie van het bouwwerk.
Pagina 8 van 10
Versie 2/6/2026
BUITENLANDSE AANNEMERS
Hoe zal gecontroleerd worden of uit een EU lidstaat gedetacheerde werknemers of aannemers de
verplichtingen inzake de basisveiligheidsopleiding naleven?
De controle door de sociaal inspecteurs van TWW zal uitgevoerd worden op het niveau van de
bouwdirectie belast met de uitvoering en de aannemers. Er zal gecontroleerd worden of zij (als
contracterende aannemer) nagegaan hebben of hun (buitenlandse) aannemer/onderaannemer
voldoet aan de Belgische regelgeving (of gelijkwaardige regelgeving in het ‘thuisland’) inzake welzijn
op het werk, zo ook de regels inzake de basisveiligheidsopleiding. Dat is trouwens een bestaande
verplichting voor de bouwdirectie belast met de uitvoering of aannemers. Indien zij vaststellen dat de
aannemers/onderaannemers niet beantwoorden aan de reglementaire voorschriften, moeten zij hen
in toepassing van artikel 29, 1° van de welzijnswet weren.
Hoe kunnen buitenlanders hun ervaring bewijzen?
Op dezelfde wijze als Belgische aannemers cfr. Supra
```

### fps-employment-basic-safety-training-faq p-42bc7747c7a34cff8d201b53 (cited by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-558aff61-01b4-4970-9911-78e702367965, lk-749f0707-563a-4005-9fdd-a1fcc17fc3c6, lk-973086f4-0e66-4b24-aa39-842d79c48a15)

```text
CONTROLE, VERANTWOORDELIJKHEID EN SANCTIES
Wie is verantwoordelijk voor het feit dat de werknemers van een onderaannemer de
basisveiligheidsopleiding hebben gevolgd?
Het gaat hier om een gedeelde verantwoordelijkheid. Elke onderaannemer moet ervoor zorgen dat
zijn werknemers de basisveiligheidsopleiding hebben gevolgd. De aannemer die beroep doet op een
onderaannemer heeft in toepassing van artikel 29 van de welzijnswet de verplichting om na te gaan
of de onderaannemer waarop hij een beroep doet de regels in verband met de
basisveiligheidsopleiding naleeft. Indien hij vaststelt dat dit niet het geval is moet hij deze
onderaannemer weren.
Moet de veiligheidscoördinator nagaan of de werknemers of aannemers de
basisveiligheidsopleiding hebben gevolgd?
De veiligheidscoördinator heeft tot taak aan alle betrokken partijen advies te geven over de
preventiemaatregelen die op een bouwplaats van toepassing zijn. In het veiligheids- en
gezondheidsplan dat de beschrijving geeft van de te treffen preventiemaatregelen, kan de
veiligheidscoördinator de eis met betrekking tot de basisveiligheidsopleiding opnemen. Wanneer de
veiligheidscoördinator-verwezenlijking een werfbezoek uitvoert is het een goede praktijk dat hij ook
informeert naar de kennis van de werknemers en de zelfstandigen over het veilig en gezond werken
op een bouwplaats en dus de naleving van de verplichtingen inzake de basisveiligheidsopleiding.
Indien de veiligheidscoördinator vaststelt dat deze verplichting niet werd nagekomen dient hij de
zelfstandigen of werkgever van deze werknemers daarop te wijzen en, in geval van onderaanneming,
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (context by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-749f0707-563a-4005-9fdd-a1fcc17fc3c6, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
Art. 50quinquies. [1 De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde
basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst die gesloten wordt
in elk paritair comité dat bevoegd is voor de werkgevers en werknemers die activiteiten uitvoeren op de
bouwplaats, waardoor zij vallen onder het ressort van dat paritair comité.
Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve
arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het
volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de
basisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven.
Indien de in het eerste lid bedoelde paritaire comités beschikken over een sectorale vormingsinstelling, kan
deze instelling belast worden met het organiseren en geven van deze basisveiligheidsopleiding
De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de
basisveiligheidsopleiding die zij verstrekken.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (cited by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-749f0707-563a-4005-9fdd-a1fcc17fc3c6)

```text
Art. 50sexies. [1 Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele
bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een
beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en
kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,
derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-7aa60028a47ea8f1f503c0e7 (cited by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-749f0707-563a-4005-9fdd-a1fcc17fc3c6)

```text
Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1
tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt
voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op
tijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:
1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun
werknemers;
2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een
beroepsactiviteit op de bouwplaats uitoefenen;
3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie.
Indien werkgevers die zelf een beroepsactiviteit op de bouwplaats uitoefenen, werknemers van werkgevers of
zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie er voor kiezen, geheel of gedeeltelijk,
Pagina 17 van 37 Copyright Belgisch S taatsblad 18-04-2023
een basisveiligheidsopleiding te volgen die georganiseerd wordt door een in artikel 50quinquies, derde lid
bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve
arbeidsovereenkomst, zoals bedoeld in artikel 50quinquies, op dezelfde wijze behandeld als de Belgische
werkgever, werknemers en zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-558aff61-01b4-4970-9911-78e702367965, lk-973086f4-0e66-4b24-aa39-842d79c48a15, lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb, lk-e23d3606-fbf6-4630-890a-5b1dbf79150e)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-690f0c25662182ebc683aafa (context by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0)

```text
Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens
twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de
maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk.
Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de
voorkoming van en de bescherming tegen beroepsrisico's.
Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers
over deze risico's en de preventiemaatregelen inlichten.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (cited by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-558aff61-01b4-4970-9911-78e702367965, lk-973086f4-0e66-4b24-aa39-842d79c48a15, lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb, lk-e23d3606-fbf6-4630-890a-5b1dbf79150e)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (cited by lk-303d9f7e-4fe6-489e-bb0f-d0916f3f13b0, lk-558aff61-01b4-4970-9911-78e702367965, lk-973086f4-0e66-4b24-aa39-842d79c48a15, lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb, lk-e23d3606-fbf6-4630-890a-5b1dbf79150e)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### fps-employment-basic-safety-training-faq p-3bec5926abdb9587a6974dd5 (cited by lk-558aff61-01b4-4970-9911-78e702367965, lk-973086f4-0e66-4b24-aa39-842d79c48a15, lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
ook de aannemer die op de onderaannemer een beroep heeft gedaan en de bouwdirectie belast met
de uitvoering.
Moeten de attesten waaruit blijkt dat de basisveiligheidsopleiding werd gevolgd aanwezig zijn op
de bouwplaats?
Dit wordt niet vereist door de wetgeving maar is een goede praktijk die de controle door de
inspectiediensten kan vereenvoudigen. Ook een voor de inspectie toegankelijke databank waarin
deze attesten zijn opgenomen kan een goede praktijk zijn.
Pagina 9 van 10
Versie 2/6/2026
Welke sancties kan een aannemer oplopen wanneer hij werknemers tewerkstelt of een beroep
doet op aannemers die de basisveiligheidsopleiding niet hebben gevolgd
```

### fps-employment-basic-safety-training-faq p-b834f2e416b68acac4200dbb (cited by lk-558aff61-01b4-4970-9911-78e702367965, lk-973086f4-0e66-4b24-aa39-842d79c48a15, lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Artikel 132 van het Sociaal strafwetboek bepaalt de sancties die van toepassing zijn wanneer een
aannemer de bepalingen betreffende de veiligheid en gezondheid op de tijdelijke of mobiele
bouwplaatsen niet naleven. Het gaat om een sanctie van niveau 3, met name een strafrechtelijke
geldboete van 100 tot 1000 euro of een administratieve geldboete van 50 tot 500 euro te verhogen
met de wettelijke opdeciemen. In 2023 moesten deze bedragen vermenigvuldigd worden met 8.
Vanaf 1 februari 2026 moeten deze bedragen vermenigvuldigd worden met 10. Daarnaast zijn de
basisbedragen voor een sanctie van niveau 3 ook verhoogd. Dit betekent concreet dat vanaf 1
februari 2026 de reële strafrechtelijke geldboete 2.000 tot 20.000 euro bedraagt en de
administratieve geldboete 1.000 tot 10.000 euro bedraagt.
Pagina 10 van 10
```

### fps-employment-basic-safety-training-faq p-f9c63edca8bf0522ed2c58ea (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
Art. 50quater van het KB TMB bepaalt dat de aannemers ervoor zorgen dat de
basisveiligheidsopleiding wordt gevolgd bij organisatoren die een kwaliteitsborgingssysteem
toepassen.
In het PC 124 wordt geëist dat het gaat om een fysieke opleiding. Dit is verkieslijk, omdat een fysieke
opleiding beter kan inspelen op de specifieke behoeften van de deelnemers. Het is echter wel
mogelijk om de opleiding online te volgen, voor zover een deel van de opleiding bestaat uit fysieke
contacturen.
Moet het opleidingsprogramma dat via een CAO in andere paritaire comités wordt vastgelegd
gelijk zijn aan het opleidingsprogramma vastgesteld in het paritair comité 124?
Elk paritair comité kan door middel van een CAO vorm geven aan het concrete opleidingsprogramma.
Het is immers mogelijk dat in een ander paritair comité andere accenten moeten worden gelegd en
andere risico’s en preventiemaatregelen moeten aan bod komen dan deze vastgesteld in de CAO van
het PC 124. Wel moet dit programma beantwoorden aan de vijf doelstellingen die werden
opgenomen in artikel 50bis van het KB TMB en moet de opleiding tenminste 8 uur omvatten.
Hoe kan de basisveiligheidsopleiding gevolgd worden door werknemers die een vreemde taal
spreken bv. Russisch, Albanees, Chinees etc…?
De bouwdirectie belast met de uitvoering of de aannemer moeten erover waken dat de werknemers
van (buitenlandse) aannemers wel degelijk over de kennis beschikken die voorzien is in de
basisveiligheidsopleiding. Indien dat niet het geval is moeten zij de (buitenlandse) aannemer weren.
Het is de verantwoordelijkheid van elke aannemer om ervoor te zorgen dat zijn werknemers over de
```

### fps-employment-basic-safety-training-faq p-d8594a10ac16e820cd511150 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
kennis bedoeld in de basisveiligheidsopleiding beschikken, ook als deze werknemers een vreemde
taal spreken.
Pagina 5 van 10
Versie 2/6/2026
De bij Constructiv uitgewerkte basisveiligheidsopleiding is momenteel beschikbaar in 8 talen:
Nederlands, Frans, Duits, Engels, Pools, Roemeens, Russisch en Oekraïens.
Geldt hier ook een jaarlijkse bijscholingsplicht?
Een ritme of termijn wordt daar niet expliciet opgeplakt maar het KB bepaalt wel het volgende: “De
basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan
aantonen dat de kennis van de werknemers actueel blijft d.m.v. regelmatige of continue opleiding en
informatieverstrekking en door praktijkervaring”. Met andere woorden: een bedrijf dat zijn
werknemers regelmatig bijschoolt op het vlak van veiligheid (bv. via toolboxmeetings, een jaarlijkse
veiligheidsdag of hen bepaalde opleidingen laat volgen, hoeft de basisveiligheidsmodule op zich niet
per se te laten herhalen.
OPLEIDINGSINSTITUUT EN INTERNE OPLEIDING
Kunnen enkel de bij CAO opgerichte sectorale opleidingsinstituten de basisveiligheidsopleiding
verstrekken?
De opleiding kan verstrekt worden door elke instelling die een kwaliteitsborgingssysteem toepast en
daardoor aantoont dat de opleiding een hoog kwalitatief niveau heeft. Ze is niet voorbehouden aan
de sectorale vormingsinstellingen.
```

### fps-employment-basic-safety-training-faq p-ac1a001ed672470a87c056fc (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
Aan welke voorwaarden moet een opleidingscentrum voldoen, om de basisveiligheidsopleiding te
organiseren?
Het opleidingscentrum moet voor de organisatie van deze opleiding een kwaliteitsborgingssysteem
toepassen, waardoor het centrum kan aantonen dat de opleiding van een kwalitatief hoogstaand
niveau is. Dergelijk kwaliteitsborgingssysteem zal ook voorwaarden bevatten waaraan opleiders
moeten beantwoorden. In elk geval dienen deze opleiders vertrouwd te zijn met de regelgeving in
verband met tijdelijke of mobiele bouwplaatsen en de praktische toepassing ervan evenals met de
risico’s en preventiemaatregelen van toepassing op tijdelijke of mobiele bouwplaatsen. De
regelgeving voorziet enkel dat dergelijk kwaliteitsborgingssysteem moet worden toegepast, maar
voorziet noch in een certificering noch in een erkenning. De inhoud van de cursus moet ook niet
gevalideerd worden door de overheid of een andere instantie.
Kan de basisveiligheidsopleiding in de onderneming zelf worden gevolgd?
Het KB tijdelijke of mobiele bouwplaatsen maakt geen onderscheid tussen bouwplaatsen met
verplichte veiligheidscoördinatie en deze zonder coördinatie zoals in de CAO van PC 124 wordt
voorzien. Dit betekent dat de opleiding steeds dient gevolgd te worden bij een extern
opleidingsinstituut. Een bedrijfsinterne opleiding is slechts mogelijk voor zover de werkgever
gecertificeerd is volgens een kwaliteitsmanagementsnorm, zoals de ISO 9001.
Pagina 6 van 10
Versie 2/6/2026
GELIJKGESTELDE OPLEIDINGEN
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa, lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### pc124-cao-2026-03-19-safety-refresher p-c9c1dbb72ed187b97a391bc1 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
bestaanszekerheid opgericht voor de d'existence institué pour le secteur de la
bouwsector (PC 124). construction (CP 124).
Artikel2. § 1. Deze overeenkomst heeft tot doel Article 2. § 1er• Cette convention a pour but de
de collectieve arbeidsovereenkomst van 12 mei modifier la convention collective de travail du
2022 over de basisveiligheidsopleidingen te 12 mai 2022 sur les formations de base en
wijzigen (registratienummer 174204/CO/124) sécurité de base (numéro d'enregistrement
om daarin een nieuwe verplichting op te nemen 174204/CO/ 124) afin d'y intégrer une nouvelle
tot opfrissing van de basisveiligheidsopleiding obligation de remise à niveau de la formation
zoals geregeld in deze collectieve de base en sécurité organisée par cette
arbeidsovereenkomst van 12 mei 2022. convention collective de travail du 12 mai 2022.
```

### pc124-cao-2026-03-19-safety-refresher p-38c8db9108822a7fc4463fa5 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 2. Deze overeenkomst is gesloten § 2. Cette convention est conclue en exécution
overeenkomstig de wet van 4 augustus 1996 de la loi du 4 août 1996 relative au bien-être des
betreffende het welzijn van de werknemers bij travailleurs lors de l'exécution de leurtravail, loi
de uitvoering van hun werk, die de kaderrichtlijn qui transpose en droit belge de la directive
89/391/EEG van de Raad van 12 juni 1989 cadre 89/391/CEE du Conseil du 12 juin 1989
betreffende de tenuitvoerlegging van concernant la mise en œuvre des mesures
maatregelen ter bevordering van de verbetering visant à promouvoir l'amélioration de la
van de veiligheid en de gezondheid van de sécurité et de la santé des travailleurs au
werknemers op het werk, in Belgisch recht travail.
omzet.
Opfrissing basisveiligheidsopleiding cao - 19/03/2026 - CCT - Remise à jour formation à la sécurité de base-1
Artil<el3. Een nieuw hoctdstuk 4bis met de titel Article 3. Un nouveau Chapitre 4bis intitulé
"Verplichte opfrissing van de « Remise à jour obligatoire de la formation (de
(basis)veiligheidsopleiding" wordt tcegevoegd base) en sécurité » est ajouté dans la
aan de bovengenoemde collectieve convention collective de travail précitée du 12
arbeidsovereenkomst van 12 mei 2022. mai 2022.
Artil<el4. In dit nieuwe hoofdstuk 4bis worden Article 4. Dans ce nouveau Chapitre 4bis, les
de artikelen 11/1, 11/2 en 11/3 toegevoegd, die articles 11/1, 11/2 et 11/3 sont ajoutés, rédigés
als volgt luiden: comme suit:
"Artil<el 11/1. § 1. Vanaf 1 april 2026 zijn de "Article 11/1. § 1. A partir du 1er avril 2026, les
```

### pc124-cao-2026-03-19-safety-refresher p-eb5fee3748cd0d2f04168e9f (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
arbeiders bedoeld in artikel 1 van deze ouvriers visés à l'article 1er de cette convention
collectieve overeenkomst verplicht orn, naar collective sont tenus, à l'instar du
analogie met de verplichte hernieuwing van renouvellement obligatoire des diplômes VCA,
VCA-diploma's, een opfrissing van de de suivre une remise à jour de la formation (de
(basis)veiligheidsopleiding te volgen. base) en sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-5493d6dd668d969204b44ab9 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 2. Deze verplichte opfrissing van de § 2. Cette remise a Jour obligatoire de la
(basis)veiligheidsopleiding moet elke 10 jaar formation (de base) en sécurité doit avoir lieu
plaatsvinden. De eerste maal 10 jaar nadat de tous les 10 ans. La première fois 10 ans après
verplichte basisopleiding op het gebied van que la formation de base obligatoire en matière
veiligheid is gevolgd. Deze termijn van 10 jaar de sécurité a été suivie. Ce délai de 10 ans
gaat in op de datum die vermeld staat op het prend cours à la date figurant sur l'attestation
attest dat is afgegeven bij het volgen van de délivrée lors du suivi de la formation de base en
basisveiligheidsopleiding bedoeld in sécurité visée par le Chapitre 2 de cette
hoofdstuk 2 van deze collectieve arbeids- convention collective de travail. Ensuite, tous
overeenkomst. Vervolgens moet elke 10 jaar les 10 ans, une nouvelle remise à jour
een nieuwe verplichte opfrissing van de obligatoire de la formation (de base) en
(basis)veiligheidsopleiding gevolgd worden. sécurité doit être suivie.
```

### pc124-cao-2026-03-19-safety-refresher p-9e1d23ab0625e152f92765f6 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 3. Het volgen van een verplichte opfrissing van § 3. La remise à jour obligatoire de la formation
de (basis)veiligheidsopleiding geldt ook voor de (de base) en sécurité s'applique également aux
arbeiders bedoeld in artikel 1 van deze ouvriers visés à l'article 1er de cette convention
overeenkomst die overeenkomstig artikel 6 collective de travail qui, conformément à
voldoen aan de verplichting een l'article 6, répondent à l'obligation d'avoir suivi
basisveiligheidsopleiding te hebben gevolgd. une formation de base en sécurité.
Voor de arbeiders bedoeld in het 1e lid van deze Pour les ouvriers visés à l'alinéa 1er de ce
paragraaf die vcor 1 april 2026 in de sector zijn paragraphe qui sont entrés dans le secteur
getreden moet de eerste verplichte opfrissing avant le 1er avril 2026, la première remise à jour
van de (basis) veiligheidsopleiding uiterlijk op 31 obligatoire de la formation (de base) en
december 2035 plaatsvinden. Vervolgens sécurité doit avoir lieu au plus tard le 31
moeten zij elke 10 jaar een nieuwe verplichte décembre 2035. Ils doivent ensuite suivre tous
opfrissing van de (basis) veiligheidsopleiding les 10 ans une nouvelle remise à jour
volgen. obligatoire de la formation (de base) en
sécurité.
Voor de arbeiders bedoeld in het 1e lid van deze Pour les ouvriers vises à l'alinéa 'l " de ce
paragraaf die na 31 maart 2026 in de sector paragraphe qui entrent dans le secteur après le
treden moeten een eerste verplichte opfrissing 31 mars 2026, la première remise à jour
van de (basis) veiligheidsopleiding plaatsvinden obligatoire de la formation (de base) en
uiterlijk 10 jaar na hun intrede in de sector. sécurité doit avoir lieu au plus tard 10 ans après
```

### pc124-cao-2026-03-19-safety-refresher p-0a46e497f255a8a6d76c7e5d (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Vervolgens moeten zij elke 10 jaar een nieuwe leur entrée dans le secteur. Ils doivent ensuite
suivre tous les 10 ans une nouvelle remise à
Opfrissing basisveiligheidsopleiding - cao -19/03/2026 - CCT - Remise à jour formation à la sécurité de base - 2
verplichte opfrissing van de (basis) jour obligatoire de la formation (de base) en
veiligheidsopleiding volgen. sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-0de4de82c43787c4fa7cfe2a (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 4. Het behalen van een nieuw VCA-diploma § 4. L'obtentiond'un nouveau diplôme VCA est
geldt eveneens als alternatief voor de verplichte également une alternative valable à la remise à
opfrissing van de (basis)veiligheidsopleiding jour obligatoire de la formation (de base) en
bedoeld in dit hoofdstuk. sécurité visée par le présent chapitre.
Artikel11/2. § 1. De in artikel 11/1 van deze "Article 11/2. § 1. La formation de recyclage
overeenkomst bedoelde herhalingsopleiding visée à l'article 11/1 de cette convention aura
duurt minstens 8 uur. Ze zal voor de helft une durée d'au moins 8 heures. Elle sera
worden gewijd aan de opfrissing van de consacrée pour moitié à la remise à jour des
belangrijkste algemene preventiemaatregelen mesures générales de prévention les plus
en voor de andere helft aan thema's die zijn importantes et pour l'autre moitié à des thèmes
opgenomen in de welzijnswetgeving of te maken qui sont repris dans la législation sur le bien-
hebben met de risico's van het specifiek être ou qui sont liés aux risques de la
uitgeoefende beroep. profession spécifiquement exercée."
```

### pc124-cao-2026-03-19-safety-refresher p-0456e8ae4afacef362f6435f (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 2. Het beheerscomité bedoeld in artikel23 van § 2. Le comité de gestion visé à l'article 23 des
de statuten van Constructiv, op advies van zijn statuts de Constructiv, sur avis de son groupe
technische stuurgroep, is verantwoordelijk voor de pilotage technique, est chargé d'élaborer le
het opstellen van de inhoud van een half contenu d'une demi-journée de ce cours de
dagdeel van deze opfrissingscursus en kunnen remise à niveau et peuvent développer
verschillende leerinhouden in functie van différents contenus de formation en fonction
subsectoren ontwikkelen. Onder subsectoren des sous-secteurs. Par sous-secteurs, il y a lieu
worden verstaan de activiteiten die worden d'entendre les activités énumérées à l'article 9
opgesomd in artikel 9 van deze overeenkomst. de la présente convention. Le comité de
Het beheerscomité bedoeld in artikel 23 van de gestion visé à l'article 23 des statuts de
statuten van Constructiv kan als nodig andere Constructiv peut si nécessaire rajouter
act~~e~entoevoegen. d'autres activités.
Artlkel 11/3. Het beheerscomité bedoeld in Article 11/3. Le comité de gestion vise a
```

### pc124-cao-2022-05-12-basic-safety p-08c5b326d37ea8a81584a5f9 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Neerlegging-Dépôt: 20/05/2022
Regist.-Enregistr.: 18/07/2022
W: 174204/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 12 mei 2022 CCT du 12 mai 2022
Basisveiligheidsopleidingen Formations à la sécurité de base
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artikel1. Deze collectieve arbeidsovereenkomst is Article 1er. Cette convention collective de travail
van toepassing op de werkgevers van de s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la
het Bouwbedrijf ressorteren en op de arbeiders die construction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
In deze CAO verstaat men onder: Dans cette CCT, on entend par:
• arbeiders: de arbeiders en arbeidsters; • ouvriers: les ouvriers et les ouvrières;
• Constructiv: het fonds voor bestaanszekerheid • Constructiv: le fonds de sécurité d'existence
opgericht voor de bouwsector (PC 124). institué pour le secteur de la construction (CP
124).
```

### pc124-cao-2022-05-12-basic-safety p-91124188e214001beb8fd084 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Artikel 2. § 1. Deze overeenkomst heeft tot doel de Article 2. § 1er. Cette convention a pour but de
bijzondere regelgevingsbepalingen vast te stellen fixer les dispositions réglementaires particulières
betreffende de basisveiligheidsopleidingen voor de relatives aux formations à la sécurité de base pour
arbeiders bedoeld bij artikel 1 van deze les ouvriers visés à l'article 1er de cette convention.
overeenkomst.
```

### pc124-safety-cao-binding-2026-09-03 p-580f556e467b26436cc9acf9 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-safety-cao-binding-2026-09-03 p-0ab7eb48116467c2e3840ec6 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-safety-cao-binding-2026-09-03 p-a794b47587c4b1359a0ba1e0 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199090/CO/124)
```

### pc124-safety-cao-binding-2026-09-03 p-09950557de83032859c83924 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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
Belgisch Staatsblad
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2026202192
Publicatie van 28 september 2026
2026202192
```

### pc124-safety-cao-binding-2026-09-03 p-5dabd3bbccf46c2a792afb9f (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 11/3. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is belast met de taak om te analyseren hoe gedetacheerde werknemers kunnen worden geïntegreerd in deze verplichte bijscholings- of opfrissingscursus.".
```

### pc124-safety-cao-binding-2026-09-03 p-c5490138f5b76d2b59951341 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 5. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april 2026. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-safety-cao-binding-2026-09-03 p-49ad5a807ce57d98bbe5bb28 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-09-28&lg_txt=N&numac_search=2026202192 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 28 september 2026
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### fps-employment-basic-safety-training-faq p-6d6a00b7c97bf93eb2fa354a (context by lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
Volstaat het dat een werknemer de VCA-opleiding heeft gevolgd? Of moet hij ook geslaagd zijn in
het examen?
```

### fps-employment-basic-safety-training-faq p-74f7a1b9f1d1226ea1eeae67 (cited by lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
Artikel 50bis,§2, 1° van het KB TMB bepaalt dat werknemers worden vermoed te beschikken over de
basisveiligheidsopleiding, indien zij beschikken over een attest waaruit blijkt dat zij de kennis hebben
verworven door het volgen van een andere opleiding. Er moet derhalve kunnen aangetoond worden
dat de werknemer de kennis heeft verworven. Dit is enkel het geval, indien de werknemer geslaagd is
voor het examen dat door de VCA-opleiding wordt voorzien. Deze regel geldt voor alle VCA-
opleidingen die gevolgd worden na 15 april 2023.
Voor de VCA-opleidingen die gevolgd werden voor 15 april 2023 wordt aanvaard dat het volgen van
de opleiding volstaat, ook indien men niet geslaagd is in het examen
Is slagen in het examen van de VCA-opleiding voldoende, ook als de opleiding niet werd gevolgd?
Het slagen in het examen van de VCA-opleiding is mogelijk via zelfstudie. Dit is onvoldoende om te
kunnen spreken van een reële basisveiligheidsopleiding. Het is immers van belang dat er een aantal
contacturen zijn, eventueel online, om de principes van de opleiding te kunnen inoefenen. Deze regel
geldt voor alle VCA-opleidingen die gevolgd worden na 15 april 2023. Er wordt echter aanvaard dat
wie voor 15 april 2023 aantoont dat hij geslaagd is in het VCA-examen, voldoet aan de regels inzake
basisveiligheidsopleiding, ook indien hij het examen heeft afgelegd, zonder het volgen van de
opleiding.
Kan het veiligheidspaspoort voor de podium- en eventsector gelijkgesteld worden met de
basisveiligheidsopleiding?
Het sociaal fonds voor de podiumkunsten organiseert een opleiding die bestaat uit tien modules
waarin een ruime waaier van preventiemaatregelen aan bod komt en die online kan gevolgd worden.
```

### fps-employment-basic-safety-training-faq p-4742e9323a98eed8e1b25211 (cited by lk-ad367c61-e47b-4d90-a445-a3df1371ffcb)

```text
Deze opleiding wordt afgesloten met enerzijds een theoretisch examen en anderzijds een praktisch
examen. Tijdens de praktische proef gaan twee assessoren na of de kandidaat in staat is de leerstof
in praktijk te brengen. Dit gebeurt via een fysieke simulatieoefening waarbij de kandidaat ook
bepaalde veiligheidsrisico’s moet kunnen detecteren en actie ondernemen om deze te verhelpen.
Deze opleiding beantwoordt aan de doelstellingen van de basisveiligheidsopleiding zoals
geformuleerd in artikel 50bis van het KB TMB. Na het examen wordt een attest (het
veiligheidspaspoort) uitgereikt waaruit blijkt dat de kennis verworven is. Deze opleiding kan dus in
toepassing van artikel 50bis,§2, 1° van het KB TMB gelijkgesteld worden met de
basisveiligheidsopleiding.
Kan het bewijs van veiligheidsattitude uitgereikt door de VDAB gelijkgesteld worden met de
basisveiligheidsopleiding?
Het bewijs van veiligheidsattitude, uitgereikt door de VDAB aan werkzoekenden die een individuele
Beroepsopleiding (IBO) volgen kan beschouwd worden als een gelijkgestelde opleiding met de
basisveiligheidsopleiding en dit volgens art. 50bis,§2,1° van het KB TMB. Dit attest wordt immers
uitgereikt na het volgen van een opleiding die beantwoordt aan de doelstellingen van artikel 50bis en
die afgesloten wordt met een evaluatie van de verworven kennis en vaardigheden.
Pagina 7 van 10
Versie 2/6/2026
Kan het bewijs van “basisveiligheid hout in het atelier en op tijdelijke of mobiele bouwplaatsen”
uitgereikt door scholen en opleidingsinstellingen die gebruik maken het studiemateriaal van
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld
nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>
TITEL 6. - Bestraffing van de inbreuken in het algemeen
HOOFDSTUK 1. - Algemeen
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van
het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het
Strafwetboek;
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45
van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.]1
Pagina 59 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (context by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Art. 101/1. [1 De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de
minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000
euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het
dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.]1
----------
(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>
(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-66c5e3de4728d1292c11773a (context by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Art. 131/1.
<Opgeheven bij W 2016-02-29/09, art. 25, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-621a99075fc591780ef6e9cc (cited by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Art. 132.[1 Tijdelijke of mobiele bouwplaatsen - de verwezenlijking van het bouwwerk
Met een sanctie van niveau 3 wordt bestraft :
1° de opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de
uitvoering, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op de artikelen 15, 20, 21 en 23
van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en
de uitvoeringsbesluiten ervan;
2° de opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de
uitvoering, zijn aangestelde of zijn lasthebber, die geen of onvoldoende toezicht heeft uitgeoefend betreffende de
verplichtingen die de coördinatoren inzake veiligheid en gezondheid tijdens de verwezenlijking van een bouwwerk
Pagina 73 van 130 Copyright Belgisch S taatsblad 10-09-2026
dienen te respecteren;
3° de aannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de artikelen 15, 20,
tweede lid, 23 en 24 van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
4° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31 van voormelde
wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
5° de bouwdirectie belast met de uitvoering, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd
op de artikelen 25, 28, eerste lid, en 29 van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten
ervan;
6° de aannemer, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op de artikelen 26, 28,
eerste lid, en 29 van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
```

### social-penal-code-2010 p-b1d77c0e52bdc7abce03cc72 (context by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
7° de onderaannemer, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op de artikelen 27,
28, eerste lid, en 29 van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
8° de zelfstandige die inbreuk heeft gepleegd op artikel 28, tweede lid, van voormelde wet van 4 augustus
1996 en de uitvoeringsbesluiten ervan;
9° de bouwdirectie belast met de uitvoering, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd
op de artikelen 31ter, 31quater, § 1, eerste lid en § 2, en 31sexies, § 2, tweede en derde lid en § 3, van
voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
10° de aannemer en onderaannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de
artikelen 31ter, 31quater, § 1, tweede tot vierde lid en § 2, 31quinquies en 31sexies, § 2, tweede en derde lid en §
3, van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
11° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31sexies, § 2,
eerste en derde lid, en § 3, van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;
12° de persoon die belast is met het uitvoeren van de opdrachten van coördinator inzake veiligheid en
gezondheid tijdens de verwezenlijking van het bouwwerk, voorzien door de voormelde wet van 4 augustus 1996
en de uitvoeringsbesluiten ervan, en die de opdrachten van coördinator niet overeenkomstig de voorwaarden en
de nadere regels bepaald door de voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan uitvoert
of ze niet uitvoert, ongeacht of hij een natuurlijke persoon of een rechtspersoon, een werkgever, een
zelfstandige, een aangestelde of een lasthebber is.
Voor de inbreuken bedoeld in het eerste lid, 9°, 10° en 11°, wordt de geldboete vermenigvuldigd met het aantal
bij de inbreuk betrokken personen.
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### fps-employment-basic-safety-training-faq p-c7ec94b696fc47eddf623670 (context by lk-e23d3606-fbf6-4630-890a-5b1dbf79150e)

```text
Kan het bewijs van veiligheidsattitude uitgereikt door de VDAB gelijkgesteld worden met de
basisveiligheidsopleiding? 7
Kan het bewijs van “basisveiligheid hout in het atelier en op tijdelijke of mobiele bouwplaatsen”
uitgereikt door scholen en opleidingsinstellingen die gebruik maken het studiemateriaal van
Woodwize gelijkgesteld worden met de basisveiligheidsopleiding? 8
ZELFSTANDIGEN EN ERVARING 8
Hoe kan een zelfstandige zijn ervaring bewijzen? 8
Hoe kan een meewerkende vennoot zijn ervaring bewijzen? 8
Geldt de ervaring van 5 jaar ook voor de zaakvoerders? 8
BUITENLANDSE AANNEMERS 9
Hoe zal gecontroleerd worden of uit een EU lidstaat gedetacheerde werknemers of aannemers
de verplichtingen inzake de basisveiligheidsopleiding naleven? 9
Hoe kunnen buitenlanders hun ervaring bewijzen? 9
CONTROLE, VERANTWOORDELIJKHEID EN SANCTIES 9
Wie is verantwoordelijk voor het feit dat de werknemers van een onderaannemer de
basisveiligheidsopleiding hebben gevolgd? 9
Moet de veiligheidscoördinator nagaan of de werknemers of aannemers de
basisveiligheidsopleiding hebben gevolgd? 9
Moeten de attesten waaruit blijkt dat de basisveiligheidsopleiding werd gevolgd aanwezig zijn
op de bouwplaats? 9
```

### fps-employment-basic-safety-training-faq p-416807014370752277ec5946 (cited by lk-e23d3606-fbf6-4630-890a-5b1dbf79150e)

```text
Welke sancties kan een aannemer oplopen wanneer hij werknemers tewerkstelt of een beroep
doet op aannemers die de basisveiligheidsopleiding niet hebben gevolgd 10
Pagina 2 van 10
Versie 2/6/2026
TOEPASSINGSGEBIED RATIONE PERSONAE
Is de regelgeving van toepassing op architecten, bedienden, personeelsleden van EDTC’s?
Wat wordt in Art. 50bis van het KB TMB bedoeld met “werkzaamheden met betrekking tot het
realiseren van het bouwwerk”?
Het gaat om alle werkzaamheden die uitgevoerd worden om het bouwwerk daadwerkelijk te
realiseren of tot stand te brengen. Alleen personen die effectief bouwwerken uitvoeren op een TMB
vallen onder het toepassingsgebied van de basisveiligheidsopleiding. Architecten, bedienden en
personeelsleden van een EDTC worden dus niet geviseerd door deze wetgeving.
Is de regelgeving van toepassing op chauffeurs van transportfirma’s die materiaal leveren?
Vallen de chauffeurs van bouwmaterialen en betonmixers die op de bouwplaats komen leveren
onder de verplichting tot het volgen van een basisopleiding? Geldt dit ook voor chauffeurs van
transportfirma’s die (met grote kipbak-opliggers) stabilisé, grind en vooral ook asfalt komen leveren
op grote wegeniswerken? In het geval zij met asfalt komen, rijden zij op de afgesloten TMB tot tegen
de asfalteermachine en volgen die heel traag om het warme asfalt in de machine te laten glijden. Het
gaat doorgaans om firma’s die onder het PC van het vervoer van goederen over de weg vallen.
Chauffeurs die bouwmaterialen, grond/grind/stabilisé/beton/asfalt … komen leveren op de
```

### fps-employment-basic-safety-training-faq p-8a0b8cf62b7554a7ec9e69f6 (cited by lk-e23d3606-fbf6-4630-890a-5b1dbf79150e)

```text
bouwplaats, vallen in principe niet onder het toepassingsgebied van de basisveiligheidsopleiding.
Ook al dragen deze werken bij tot het realiseren van het bouwwerk dan zal er in principe weinig of
geen interactie met de andere aanwezige bouwvakkers zijn, aangezien de leverancier van materialen
in de meeste gevallen niet op de bouwplaats komt en ook niet kan beschouwd worden als een
aannemer
Wanneer de chauffeur daarentegen rechtstreeks betrokken wordt bij het aanbrengen of plaatsen
van de geleverde materalen aan of op het bouwwerk ontstaat er interactie met de andere aanwezige
partijen en moet de leverancier beschouwd worden als een aannemer. In dat geval is de
basisveiligheidsopleiding wel verplicht. Dit is bijvoorbeeld het geval bij:
• het leveren van asfalt wanneer de chauffeur de asfalteermachine volgt en aldus
daadwerkelijk deelneemt aan de realisatie van de wegenwerken;
• het leveren en (rechtstreeks) plaatsen van welfsels of prefab-elementen op het bouwwerk;
• het. leveren en (rechtstreeks) plaatsen van vensters of raamkaders op het bouwwerk;
• het. leveren en (rechtstreeks) plaatsen van beton op het bouwwerk.
Moeten personen die voorbereidende studiewerken, sonderingen of boringen uitvoeren, vooraleer
de realisatie van de bouwwerken een aanvang hebben genomen ook de basisveiligheidsopleiding
gevolgd hebben?
Aangezien deze studiewerken, sonderingen of boringen geïsoleerd worden uitgevoerd, d.w.z.
vooraleer de eigenlijke bouwwerken worden aangevat en er geen interactie bestaat met andere
werknemers of aannemers die zich tegelijkertijd of achtereenvolgens op de bouwplaats bevinden,
```

### fps-employment-basic-safety-training-faq p-ec4e8b4b30131682289aa920 (cited by lk-e23d3606-fbf6-4630-890a-5b1dbf79150e)

```text
moeten de personen die deze activiteiten verrichten deze basisveiligheidsopleiding niet volgen.
Het verband tussen de voorbereidende studiewerken, sonderingen of boringen enerzijds en de
realisatie van het bouwwerk moet wel onderzocht worden in het kader van de veiligheidscoördinatie
in het kader van het ontwerp van het bouwwerk. Indien blijkt dat er een interactie bestaat tussen
deze voorafgaande werken en de realisatie van het bouwwerk, waardoor er risico’s kunnen
Pagina 3 van 10
Versie 2/6/2026
gecreëerd worden in de ene of de andere fase, moeten ook de personen die deze voorbereidende
werkzaamheden uitvoeren geïnformeerd worden over de risico’s en preventiemaatregelen op de
bouwplaats
Moeten personen die de bouwplaats opruimen en schoonmaken voor oplevering ook de
basisveiligheidsopleiding volgen?
Het opruimen en schoonmaken van een bouwplaats voor oplevering is de laatste activiteit in de
realisatie van het bouwwerk. Vaak zal hiermee al begonnen worden, terwijl er nog andere
aannemers aan het werk zijn, zodat er een interactie kan zijn met deze aannemers. Dit impliceert dat
ook personen die de bouwplaats opruimen en schoonmaken voor oplevering de
basisveiligheidsopleiding moeten volgen.
TOEPASSING OP STAGIAIRS, JONGEREN EN UITZENDKRACHTEN
Moeten de verschillende soorten stagiairs en leerlingen uit het Duaal Leren ook de opleiding
gevolgd hebben?
```

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (context by lk-e23d3606-fbf6-4630-890a-5b1dbf79150e)

```text
Stagiairs e.d. worden inderdaad gelijkgesteld met werknemers en de verplichting tot het volgen van
de basisveiligheidsopleiding is van tel, behalve als de stagiair tijdens zijn opleiding op school bv. reeds
een VCA opleiding heeft gevolgd, welke geleid heeft tot een VCA attest. Dit is iets dat vele technische
scholen aanbieden aan hun leerlingen. Zij kunnen ook vrijgesteld worden van de opleiding indien zij
in toepassing van het leerplan van de school een opleiding hebben genoten die aantoonbaar voldoet
aan de doelstellingen van de basisveiligheidsopleiding uit het KB TMB. Wanneer het gaat om zgn.
“kijkstages” waarbij de stagiair een bezoek brengt aan een bouwplaats, verrichten deze stagiairs
geen bouwactiviteiten en is de basisveiligheidsopleiding vanuit strikt juridisch oogpunt niet vereist.
Desalniettemin is het absoluut aan te raden dat deze stagiairs toch deze opleiding gevolgd hebben
omdat zij jong zijn en onervaren. In elk geval moeten zij wel op de hoogte gebracht worden van de
risico’s en preventiemaatregelen van toepassing op een tijdelijke of mobiele bouwplaats.
Moeten jobstudenten de basisveiligheidsopleiding gevolgd hebben?
Jobstudenten zijn werknemers, aangezien zij tewerkgesteld worden met een arbeidsovereenkomst.
Zij moeten dus de basisveiligheidsopleiding volgen. Indien de jobstudent arbeid uitvoert die in de lijn
ligt van zijn professionele opleiding kan er een vrijstelling zijn van de basisveiligheidsopleiding, indien
deze jobstudent tijdens zijn opleiding op school bv. reeds met succes een VCA-opleiding heeft
gevolgd. Daarnaast moet ook rekening gehouden worden met de specifieke regels die van toepassing
zijn op de tewerkstelling van jongeren.
Moeten uitzendkrachten de basisveiligheidsopleiding gevolgd hebben?
Uitzendkrachten zijn werknemers, aangezien zij tewerkgesteld worden met een
```


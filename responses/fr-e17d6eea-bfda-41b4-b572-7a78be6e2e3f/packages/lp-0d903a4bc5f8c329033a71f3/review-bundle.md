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
  "seconds": 9.3,
  "detail": "run by the remote factory executor at 5ac7c4f1db20dd768d879ad1dd00b5507ac701bd"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 5ac7c4f1db20dd768d879ad1dd00b5507ac701bd"
 }
]
```

## lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b

- inputSha256: `e37f09d4d2872f91f6e11d7096f77c2914677e33916b0701c412291e94e3cacf`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-8e3fd153c2108021d1ce7701 (context), flemish-gipod-decree-2014/p-4f3c8da72c4bc8b20e8464df (cited), flemish-gipod-decree-2014/p-f665f22f236c0893616f7b7c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 7 (version from 1 July 2016): every natural or legal person using GIPOD under articles 8 to 12 registers in GIPOD at least five working days before the final deadline for entering the information expires","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-4f3c8da72c4bc8b20e8464df","versionId":"1243454","versionStart":"2016-07-01","quote":"Elke natuurlijke persoon of rechtspersoon die het GIPOD gebruikt conform artikel 8 tot en met 12, registreert zich in het GIPOD ten minste vijf werkdagen vóór de uiterlijke termijn voor ingave van de informatie is verstreken."}],"actor":{"text":"Natural or legal person using GIPOD under articles 8 to 12.","evidenceIds":["e1"]},"action":{"text":"Register in GIPOD.","evidenceIds":["e1"]},"conditions":[{"text":"Use of GIPOD in accordance with articles 8 to 12.","evidenceIds":["e1"]}],"timing":[{"text":"At least five working days before the final information-entry deadline expires.","evidenceIds":["e1"]}],"limitations":["The archived Codex consolidation of the GIPOD decree (flemish-gipod-decree-2014) holds art. 7 in one version (1243454, from 1 July 2016, no end date); the versions of arts. 2 to 4, 8, 9, 9/2, 11 and 11/1 from 23 July 2026 left art. 7 and its reference to articles 8 to 12 unchanged. Which information-entry deadline applies follows from articles 8 to 12 and is not restated here. The authentic Belgian Official Gazette text was not verified. Empty exceptions does not establish that none exist.","Publisher version date is not a verified effective period for this proposition. No executable rule.","Art. 7, second sentence: the persons concerned may also designate other persons who can enter and change information in GIPOD on their behalf; this power is not restated as a separate claim.","LR5 improvement 2026-12-23: title names the instrument, article and version; the currency limitation now records that art. 7 has a single archived version from 1 July 2016 unchanged by the 23 July 2026 amendments; the designation power of the second sentence is noted. The obligation itself is unchanged."]}
```

## lk-37ec7331-aac5-499d-ab99-462f926bdc99

- inputSha256: `8b96822fc29e8f5c6ec9a30501f6e083556c0faa7ec4062a9b36ccb21d6f2cb4`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-fa0ae0fafc468d2499bd6c48 (context), flemish-gipod-decree-2014/p-06f83c8ee913496b1538646d (cited), flemish-gipod-decree-2014/p-a2b0b16fbbbc1179e8356b10 (cited), flemish-gipod-decree-2014/p-29a04919abea69b89f1778e9 (context), flemish-gipod-government-decree-2016/p-ce8f9b9236a6225b330dcae6 (context), flemish-gipod-government-decree-2016/p-f7ea911ef6c876803c389bd2 (cited), flemish-gipod-government-decree-2016/p-5ba41ae5ca58bcb867915458 (context), flemish-gipod-government-decree-2016/p-220effd103562ed007ae41cc (context), flemish-gipod-government-decree-2016/p-9ecd975e8673189c934d48e0 (cited), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context), flemish-gipod-government-decree-2016/p-ffbc8ce116323716dfd7c969 (context), flemish-gipod-government-decree-2016/p-9124e3d03ffe1aaa5b927841 (cited), flemish-gipod-government-decree-2016/p-f45ac8d16b95d36e5603d47f (context), flemish-gipod-government-decree-2016/p-911b23bc18cecff24535c2fb (context), flemish-gipod-government-decree-2016/p-cb7df2ba234f5c50c9c3969c (cited), flemish-gipod-government-decree-2016/p-7508b6b71c7fb2c750d6f1c8 (context), flemish-gipod-government-decree-2016/p-0b319cc7cf0416d53eb20f55 (context), flemish-gipod-government-decree-2016/p-f4485e513dc3cafe28391e6d (cited), flemish-gipod-government-decree-2016/p-45121a5109f35855d9d13502 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37ec7331-aac5-499d-ab99-462f926bdc99","kind":"financial","title":"GIPOD decree of 4 April 2014, art. 16, §§ 1-2 (version from 10 May 2021), with implementing decree of 9 December 2016, art. 5 (in force 1 January 2017): an administrative fine of EUR 100 to 10,000 may be imposed on a natural or legal person who breaches the obligations of GIPOD decree arts. 8 to 13 six times, if cumulatively it committed five breaches and then received a written reminder, committed the sixth breach within one year of the first and was given the opportunity to be heard, with or without counsel; the fine can only be imposed within one year of the day of the sixth breach and the decision is notified by registered letter or letter against receipt stating the amount, how and within what period to pay and how and within what period to appeal; missed GIPOD entry periods cannot lead to this fine where the required permits allow an earlier start (implementing arts. 3/1, 3/4 and 3/6); on each established breach designated agency staff send a registered notice of default with a period to comply insofar as still possible; the amount takes account of the seriousness of the breach, mitigating circumstances, the hindrance for road users, the size of the occupied zone and its duration; the fine is paid within thirty days after the decision becomes final (without appeal from the posting of the registered letter or the date of the letter against receipt; after a confirming appeal decision from its receipt)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"Een administratieve geldboete van 100 tot 10.000 euro kan worden opgelegd aan iedere natuurlijke persoon of rechtspersoon die zes keer een inbreuk pleegt op de verplichtingen, vermeld in artikel 8 tot en met 13, als aan de volgende cumulatieve voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"2° de betrokken persoon pleegt een zesde inbreuk binnen een termijn van één jaar na de eerste inbreuk;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De administratieve geldboete kan alleen worden opgelegd binnen een termijn van één jaar na de dag van de zesde inbreuk."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De betrokken natuurlijke persoon of rechtspersoon wordt van de beslissing tot het opleggen van de administratieve geldboete op de hoogte gebracht met een ter post aangetekende brief of met een brief tegen ontvangstbewijs."},{"id":"e5","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"stelt het de betrokkene met een aangetekende brief in gebreke door vermelding van de feiten en de inbreuken, en maant het hem aan om, voor zover dat nog mogelijk is, binnen een door het agentschap te bepalen termijn die loopt vanaf de datum van de afgifte op de post van de aangetekende brief, zijn verplichtingen alsnog na te komen."},{"id":"e6","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"1° de ernst van de hinder voor de weggebruikers;\n2° de grootte van de zone die is ingenomen;\n3° de periode van de inname van de openbare weg."},{"id":"e7","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"De administratieve geldboete moet worden betaald binnen dertig dagen nadat de beslissing definitief is geworden."},{"id":"e8","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9ecd975e8673189c934d48e0","versionId":"1367567","versionStart":"2019-03-24","quote":"Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021."},{"id":"e9","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"1° de betrokken persoon heeft vijf inbreuken gepleegd op de verplichtingen, vermeld in artikel 8 tot en met 13, en heeft vervolgens een schriftelijke aanmaning ontvangen om die verplichtingen na te leven;"},{"id":"e10","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"3° de betrokken persoon heeft, al dan niet bijgestaan door een raadsman, de kans gekregen om gehoord te worden."},{"id":"e11","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"Bij het bepalen van het bedrag van de administratieve geldboete wordt rekening gehouden met de ernst van de inbreuk en, in voorkomend geval, met verzachtende omstandigheden."},{"id":"e12","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e13","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-cb7df2ba234f5c50c9c3969c","versionId":"1457855","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e14","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f4485e513dc3cafe28391e6d","versionId":"1457857","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e15","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De kennisgeving van de beslissing vermeldt het bedrag, de wijze waarop en de termijn waarbinnen de boete moet worden betaald alsook de wijze waarop en de termijn waarbinnen beroep tegen de beslissing ingesteld kan worden."},{"id":"e16","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"Als de betrokkene niet in beroep gaat, is dat binnen de termijn van dertig dagen vanaf de datum van de afgifte op de post van de aangetekende brief of vanaf de datum van de brief tegen ontvangstbewijs, vermeld in artikel 16, § 2, derde lid. In geval van een bevestigende beslissing door de beroepsinstantie moet de betrokkene de administratieve geldboete betalen binnen dertig dagen na ontvangst van de beslissing van de beroepsinstantie."},{"id":"e17","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"Als het bevoegde personeelslid van het agentschap, vermeld in het eerste lid, een inbreuk vaststelt op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, stelt het de betrokkene met een aangetekende brief in gebreke"}],"actor":{"text":"Any natural or legal person bound by GIPOD decree arts. 8 to 13, such as an initiator of earthworks or works.","evidenceIds":["e1"]},"action":{"text":"May receive an administrative fine of EUR 100 to 10,000 after six breaches of the obligations of arts. 8 to 13 that meet the cumulative conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Cumulative: five breaches of the obligations of arts. 8 to 13 followed by a written reminder to comply; a sixth breach within one year of the first; and the person was given the opportunity to be heard ('de kans gekregen om gehoord te worden'), with or without counsel.","evidenceIds":["e1","e9","e2","e10"]},{"text":"Implementing art. 5: when designated agency staff establish a breach of arts. 8 to 13, they put the person on notice by registered letter stating the facts and breaches and order it to comply, insofar as still possible, within a period set by the agency running from the posting of the letter.","evidenceIds":["e17","e5"]}],"exceptions":[{"text":"Implementing arts. 3/1, last paragraph (earthworks), 3/4, second paragraph (works) and 3/6, second paragraph (events): where the required permits allow a faster start, not respecting the GIPOD entry periods cannot give rise to the administrative fine of art. 16, § 1, first paragraph.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"The fine can only be imposed within one year after the day of the sixth breach.","evidenceIds":["e3"]},{"text":"The decision is notified by registered letter or letter against receipt; the notice states the amount, how and within what period the fine must be paid, and how and within what period an appeal can be lodged.","evidenceIds":["e4","e15"]},{"text":"Payment within thirty days after the decision becomes final: without appeal, within thirty days from the posting of the registered letter or from the date of the letter against receipt; after a confirming decision of the appeal body, within thirty days after its receipt.","evidenceIds":["e7","e16"]},{"text":"Implementing art. 5 in force since 1 January 2017 (implementing art. 9).","evidenceIds":["e8"]}],"quantities":[{"text":"EUR 100 to 10,000; under the decree the amount takes account of the seriousness of the breach and any mitigating circumstances, and under the implementing decree of the hindrance severity, zone size and duration.","evidenceIds":["e1","e11","e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 16 version 1423526 (from 10 May 2021) is the latest version of that article in the archived text, which already contains versions from 23 July 2026 of other articles; no later or future version of art. 16 is listed. Amendments after the archive date were not checked.","Archived Codex Vlaanderen open-data consolidation of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…). Art. 5 version 1305666 (from 1 January 2017) is the only version of that article in the archive; arts. 3/1, 3/4 and 3/6 are in their versions from 13 November 2022. Amendments after the archive date were not checked.","Not covered: art. 16, § 2, first paragraph (the government designates who establishes breaches, imposes the fine and sends reminders; the findings hold until proof to the contrary) and § 3 (collection, writ of execution, five-year limitation of the claim). Art. 16/8 applies art. 16, § 2, except its second paragraph, to another fine of the decree, which this record does not cover. The Flemish enforcement framework of 2023-2026 was not checked for changes to GIPOD sanctions.","The record still joins the decree's fine rule, the implementing decree's notice of default for each established breach (other actor and trigger) and the payment term (other actor and trigger); read them as separate rules. Separate successor records for the notice of default and the payment term are still to be made.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: the third condition now states the opportunity to be heard rather than a hearing; added the content of the notice of the decision, both start points of the thirty-day payment period, the no-fine rules of implementing arts. 3/1, 3/4 and 3/6 as an exception, and the archived version facts. Quotations re-checked against the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c

- inputSha256: `e6a5d5b4304e03917695f2e2a06b6cce7a35a7e64697f8440d8492218a2a8745`
- dependencyDigests: `{}`
- passages: vcro-codex/p-746cd607c17cbc81827eb641 (context), vcro-codex/p-11d49a63d4fdb15149236381 (cited), vcro-codex/p-60d43bc6973bd5f55f1a3a30 (context), flemish-permit-decree-2014/p-43343d23affdb9b797fbb430 (context), flemish-permit-decree-2014/p-466b5661d4f240a22e99577d (cited), flemish-permit-decree-2014/p-4e624530517ca42e65285ee2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c","kind":"reference","title":"Flemish Spatial Planning Code (VCRO) art. 4.2.2, § 2 (version from 1 March 2026): an acknowledgement of a notification (meldingsakte) counts as an environmental permit for urban-development acts for the application of rules in other policy fields than spatial planning, and is equated with a prior authorisation to build for art. 4 of the Architect Act of 20 February 1939, unless the acknowledgement concerns only acts that are not built","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"vcro-codex","passageId":"p-11d49a63d4fdb15149236381","versionId":"1510517","versionStart":"2026-03-01","quote":"§ 2. Een meldingsakte wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een meldingsakte wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de meldingsakte alleen betrekking heeft op handelingen die niet gebouwd worden."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-466b5661d4f240a22e99577d","versionId":"1254837","versionStart":"2017-02-23","quote":"§ 2. Een melding wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening."}],"actor":{"text":"Person whose notification of urban-development acts has been acknowledged (meldingsakte), and the authorities applying rules of other policy fields or the Architect Act.","evidenceIds":["e1"]},"action":{"text":"The acknowledgement (meldingsakte) counts as an environmental permit for urban-development acts for rules in other policy fields than spatial planning, and as a prior authorisation to build for art. 4 of the Architect Act of 20 February 1939.","evidenceIds":["e1"]},"conditions":[{"text":"The effect attaches to the acknowledgement (meldingsakte), not to the filing of the notification.","evidenceIds":["e1"]}],"exceptions":[{"text":"The equivalence with a prior authorisation to build does not apply where the acknowledgement concerns only acts that are not built.","evidenceIds":["e1"]}],"timing":[{"text":"Historical context: in the wording of art. 297 of the Environmental Permit Decree (text from 23 February 2017) the same effects attached to the notification (melding) itself; the versions between 2017 and 1 March 2026 were not compared.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Spatial Planning Code (vcro-codex, SHA-256 ef1c1d24…); art. 4.2.2 is shown in its version from 1 March 2026 (Codex version 1510517, no end date), the only version of that article in the archive. The amending provision behind that version was not identified in the archived texts. Whether it is still the version in force on 23 December 2026 was not verified.","Read with art. 4 of the Architect Act (architect duty for works for which a prior authorisation to build is imposed), this equivalence can bring notified works that are built under that duty; that consequence and the rules exempting works from an architect's cooperation were not researched here.","When a notification counts as acknowledged (including a deemed acknowledgement) is set by arts. 111 and 112 of the Environmental Permit Decree (lk-d00297ce-8b00-49bd-b636-0989a40a2161).","LR5 improvement 2026-12-23: split from the compound record lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15, which a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and a blind Opus initial review (claude-w25-rev-b) found joined the Government's power under § 1 with the legal effect of § 2 and mixed the 2017 amending text with the version from 1 March 2026; this record states § 2 (the legal effect of an acknowledgement) on the consolidated VCRO text, with the 2017 wording of art. 297 of the Environmental Permit Decree only as historical context. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15","evidenceIds":["e1"],"note":"Atomic successor: VCRO art. 4.2.2, § 2 (version from 1 March 2026)."}]}
```

## lk-7822fcd6-6d80-4f87-a320-30860391c93d

- inputSha256: `2143af694a9406a5769cdc4dd47766a16703672e7f9717f5e863d2a657a15e4e`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-3f835b318c6f78e5c1cc394f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-50262597b9939577d1552427 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-a1cda132b27b724c7d918d11 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7822fcd6-6d80-4f87-a320-30860391c93d","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 17: goods removed and stored during ex officio execution of a restoration or security decision (art. 71 Kaderdecreet) are recorded in a custody report, a copy of which goes to the person who controlled them and the known right holder; return may be withheld until execution and storage costs are paid; goods not claimed within ninety days of removal may be sold or, only if sale is not possible, transferred free of charge to a third party or destroyed, with reasonable efforts to identify and inform the right holder of an intended transfer or destruction, and never within fourteen days of the copy unless hazardous or perishable","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging."}],"actor":{"text":"The bailiff, supervisor or restoration authority that removes and stores goods, and the person who controlled them or the right holder (for example a contractor whose equipment or materials are removed from a site).","evidenceIds":["e1","e2"]},"action":{"text":"The goods are recorded in a custody report with a copy to the person who controlled them and the known right holder; they are kept and returned to the right holder. Where goods are to be transferred free of charge or destroyed, reasonable efforts are made to identify the right holder and inform that person in time of the intended transfer or destruction.","evidenceIds":["e1","e2","e9","e10"]},"conditions":[{"text":"Return can be suspended until the costs of the ex officio execution (including preparation) and of storage are paid; if no right holder is a liable offender or holder of rights under art. 71 § 2, only storage costs can be required.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The ninety days need not be awaited when storage and disposal costs become disproportionate to the value; sale, transfer or destruction never within fourteen days of the copy, except hazardous or perishable substances.","evidenceIds":["e8","e6"]}],"timing":[{"text":"Unclaimed by the right holder within ninety days of removal: the custodian may sell the goods or, if sale is not possible, transfer them free of charge to a third party or have them destroyed; never within fourteen days of the copy of the custody report.","evidenceIds":["e5","e6"]},{"text":"The decree applies from 1 April 2026.","evidenceIds":["e7"]}],"quantities":[{"text":"Ninety days; fourteen days.","evidenceIds":["e5","e6"]}],"limitations":["Implements art. 71 § 1, second paragraph of the Kaderdecreet (sealing and removal during ex officio execution; see lk-02b118c4, lk-07e4f292). The archived Codex consolidation of the Kaderdecreet (flemish-enforcement-framework-decree-2023-codex) holds that paragraph in the version from 8 September 2026, as amended by art. 79 of the decree of 5 June 2026 (flemish-enforcement-second-implementation-decree-2026): 'De Vlaamse Regering kan de nadere regels bepalen voor de bewaring, teruggave en, indien noodzakelijk, eigendomsoverdracht om niet of vernietiging van de meegevoerde zaken aan de rechthebbenden.' Art. 17 itself has one archived version (from 1 April 2026).","A Flie equipment or vehicle record could note a custody report and its date as company-entered data so the ninety-day claim period is visible; Flie should not compute legal consequences.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-23: sale-first order of art. 17 § 3 restored (free transfer or destruction only if sale is not possible); the reasonable-efforts duty of art. 17 § 3 is now part of the action (new evidence e10); the limitation cites the version of Kaderdecreet art. 71 § 1, second paragraph from 8 September 2026. The record still joins §§ 1, 2 and 3 of art. 17; reviewers asked for a split, which was not made in this improvement and remains open.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce

- inputSha256: `2da513a3753be69861615891e61c944b7f8af01fd1671e6782307ec282405f71`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9821ac0879adc3b2676e99bd (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-2a64b06cce5c7f02009f9a9b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce","kind":"amendment","title":"Omgevingshandhavingsbesluit arts. 20 and 25: the decree applies from 1 April 2026 (art. 18 from the day after publication in the Belgian Official Gazette) and from that date repeals the decree of 28 April 2000 on the administrative fine for breaching a stop order (stakingsbevel), the Milieuhandhavingsbesluit of 12 December 2008 implementing title XVI DABM, and the Handhavingsbesluit Ruimtelijke Ordening of 9 February 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;\n2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-12346bfad00a80e84e5d5947","versionStart":"2025-07-29","quote":"ART 18. (vanaf 2025-07-29)"}],"actor":{"text":"The Flemish Government.","evidenceIds":["e3"]},"action":{"text":"Brings the decree (and most chapters of the decree of 26 April 2024 implementing the Kaderdecreet in sectoral decrees) into force on 1 April 2026 and repeals the earlier environmental and spatial-planning enforcement decrees, including the decree on the administrative fine for breaching a stop order.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"1 April 2026; art. 18 (allocation of enforcement proceeds to municipalities) from the day after publication, shown in Codex as 29 July 2025.","evidenceIds":["e3","e4","e6"]}],"limitations":["Stop orders on construction sites and fines for ignoring them now follow the Kaderdecreet (security measures, lk-d8904653; penalties, lk-ecf981d1) and the amended Spatial Planning Code, not the repealed 2000 decree; the replacement rules for spatial planning were not researched here.","Facts before 1 April 2026 may still be handled under transitional rules of the Kaderdecreet (lk-0b6f571f); not re-examined.","Points 3°, 5° and 6° of art. 20 (High Council members' fees; ministerial model forms for spatial-planning settlements and restoration certificates) were read and not restated.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Art. 25, 2° also brings art. 57ter of the decree of 21 October 1997 on nature conservation (inserted by the decree of 26 April 2019) into force on 1 April 2026; not restated as a claim.","The decree's own transitional articles accompanying the repeals were read and are not restated: art. 21 (until the Vlaamse herstelraad is composed under art. 16 § 4, its powers are exercised by the Hoge Raad voor de Handhavingsuitvoering, members' mandates extended at most until 1 April 2027), art. 22 (the omgevingshandhavingsprogramma of 16 December 2022 is equated with an enforcement programme and continues until replaced, in so far as not contrary to Flemish rules or the art. 19 policy lines), art. 23 (institutions recognised and training begun under the repealed decree of 12 December 2008 are equated; the equation of institutions lapses on 31 December 2027 unless approved amended curricula exist) and art. 24 (reading of art. 6 § 5 until 8 April 2026).","Arts. 20 and 25 have one archived version each (from 1 April 2026); the authentic Belgian Official Gazette text and corrections were not verified. Nothing here states how facts before 1 April 2026 are dealt with.","LR5 improvement 2026-12-23: limitations now name art. 25, 2° and the transitional arts. 21 to 24; the text of the claims is unchanged. Reviewers asked to split the commencement (art. 25) from the repeals (art. 20); that split was not made in this improvement and remains open.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-9a679cc0-65bd-4581-98f5-96e2351f7695

- inputSha256: `696d31b4de4bd2a95b0948d4d8e3f67678a649fdda91d545c7f629bc9d61518d`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-9856e452169670efc4733eea (context), flemish-permit-decree-2014/p-72c994614513dcb9b281b3f4 (cited), flemish-permit-decree-2014/p-76e4c6d4c5ae51654ebc23b9 (context), flemish-permit-decree-2014/p-8c9c0d4eed013ddfb5ec081b (context), flemish-permit-decree-2014/p-a77a479231826045aa2c6cc5 (cited), flemish-permit-decree-2014/p-a3e48f4ba13b6778a0ebb9ff (context), flemish-permit-decree-2014/p-6c370962acb60aab9b1f43be (context), flemish-permit-decree-2014/p-5fa12f6fa730a830228e15f3 (cited), flemish-permit-decree-2014/p-9d6194507b1bd2ca50552488 (context), flemish-permit-decree-2014/p-f0046b67956f7b92789e26e3 (context), flemish-permit-decree-2014/p-1dd1060a16d434ee26a4d8d2 (cited), flemish-permit-decree-2014/p-0c200269f70319e1d1e85938 (cited), flemish-permit-decree-2014/p-d1588154ee4060d3068365af (context), flemish-permit-decree-2014/p-3188a82876cc4636881d9417 (context), flemish-permit-decree-2014/p-f9274dbbcf961708418b994e (cited), flemish-permit-decree-2014/p-0ed72058c13c007c47c4b1c8 (context), flemish-permit-decree-2014/p-2390d1505751b65120a93aa3 (cited), flemish-permit-decree-2014/p-fa6f21db0e855a01bb7fcdb2 (cited), flemish-permit-decree-2014/p-0f77dcbe07519063462cf1d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a679cc0-65bd-4581-98f5-96e2351f7695","kind":"obligation","title":"Environmental Permit Decree arts. 32, § 5, 46, § 3, and 66, § 5 (versions from 23 February 2024): for a permit application referred to in arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree to which a notified archaeology note was added, the competent authority may decide only once the acknowledged archaeology note has been delivered; if it is not delivered before the decision period ends, the environmental permit must be refused","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-72c994614513dcb9b281b3f4","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-72c994614513dcb9b281b3f4","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-a77a479231826045aa2c6cc5","versionId":"1495837","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1, dan moet de omgevingsvergunning worden geweigerd."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-5fa12f6fa730a830228e15f3","versionId":"1495840","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-1dd1060a16d434ee26a4d8d2","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:\n1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;\n2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-0c200269f70319e1d1e85938","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§2. De termijnen, vermeld in paragraaf 1, worden van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:"},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-f9274dbbcf961708418b994e","versionId":"1495837","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van zestig dagen."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-2390d1505751b65120a93aa3","versionId":"1495840","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 52, neemt een definitieve beslissing over de vergunningsaanvraag binnen een termijn van:\n1° honderdtwintig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de gewone vergunningsprocedure behandeld werd;\n2° zestig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de vereenvoudigde vergunningsprocedure behandeld werd."},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-fa6f21db0e855a01bb7fcdb2","versionId":"1495840","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§2. Met behoud van de toepassing van paragraaf 2/1 wordt de beslissingstermijn van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:"}],"actor":{"text":"The competent authority deciding on an environmental permit application covered by arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree to which a notified archaeology note was added (in the ordinary procedure, the simplified procedure or on appeal).","evidenceIds":["e1"]},"action":{"text":"May decide on the application only once the acknowledged archaeology note (archeologienota waarvan akte is genomen) has been delivered, and must refuse the permit if it has not been delivered before the decision period ends. The text uses the passive 'is bezorgd' and does not say who delivers the note; that the applicant has an interest in its timely delivery is a consequence, not a stated duty.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"If the acknowledged note is not delivered before the period ends, the permit must be refused; the same rule appears in art. 46, § 3 (simplified procedure, period of § 1) and art. 66, § 5 (appeal, periods of §§ 1 to 3).","evidenceIds":["e2","e3","e4"]},{"text":"Ordinary procedure (art. 32, §§ 1 to 3): decision within 105 days, or 120 days when an advice of an environmental permit commission is required, extended once by 60 days by operation of law in the cases of § 2; the start of the period is set in § 3.","evidenceIds":["e5","e6"]},{"text":"Simplified procedure (art. 46, § 1): decision within 60 days.","evidenceIds":["e7"]},{"text":"Appeal (art. 66, §§ 1 to 3): final decision within 120 days when the first instance followed the ordinary procedure, 60 days when it followed the simplified procedure, with the extensions and suspension of §§ 2 to 2/2; the start is set in § 3.","evidenceIds":["e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Arts. 32, 46 and 66 are shown in versions from 23 February 2024 (Codex versions 1495836, 1495837 and 1495840). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 46 stands in the section on the simplified permit procedure (decision on a permit application) and art. 66 in the section on the appeal procedure (decision on the appeal), according to the table of contents of the archived decree. Which applications arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree cover (thresholds, zones) was not read.","Which applications need a notified archaeology note (arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree, with their thresholds and exemptions) is stated in other records, for example lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6 (art. 5.4.1, first to third paragraphs); this record covers only the limit on deciding and the refusal consequence. The periods named in the timing entries are given for orientation; their start rules, extension cases and the effect of procedural incidents were not analysed here.","The archive also holds future versions of arts. 32, 46 and 66 (Codex versions 1513472, 1513473, 1513488 and 1513499) with start date 3000-01-01, the publisher's placeholder for a date still to be set; the versions of arts. 46 and 66 are shown only as '...' and the two art. 32 fragments read concern the decision on an environmental impact or safety report. They are not covered here. A future version of Immovable Heritage Decree art. 5.4.4 on deciding such applications, also with an unset date, is stated in lk-f82ea037-9697-4344-ae9c-89892ed720d8.","For Flie: a project may record that an archaeology note is needed and when it was acknowledged, as company-entered data; Flie does not decide whether a note is required.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the actor is now the competent authority (the text does not say who delivers the note), the decision periods of each procedure are bound to arts. 32, 46 and 66, and the future placeholder versions are named.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-acc31cd1-b002-48c8-a606-c44544434ae8

- inputSha256: `f1a9e474b012d7c0967f3dcc688e272877650572aafe1629aebbec40fa945037`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-c5086fa5552281050bb9fa48 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9d6bac7e968f55fcce40a0da (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-af43e2efc8e3cf33a0983372 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-e97b177bb27d1bfd3d492c44 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-beae06e0b2c8840d32a6603b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-023c9b13a0e46aac34dd58ef (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-a075ca19f779188ef35bd7cd (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-b782b6f8c60eb00038a84ba7 (context), flemish-enforcement-framework-decree-2023-codex/p-3b5f1c28ee6c54ada61db43e (context), flemish-enforcement-framework-decree-2023-codex/p-7476566b494b75eea4d0a9f3 (cited), flemish-enforcement-framework-decree-2023-codex/p-0974e224fec88c0b4852769d (context), flemish-enforcement-framework-decree-2023-codex/p-cf6e9af1e8ed514dacfd30c8 (context), flemish-enforcement-framework-decree-2023-codex/p-1de62c97b0c9aced89b8ee8f (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-acc31cd1-b002-48c8-a606-c44544434ae8","kind":"financial","title":"Omgevingshandhavingsbesluit art. 15 and annex 4: the monetary valuation for restoration by financial equivalent of spatial-planning damage (art. 48 § 3 Kaderdecreet) uses flat amounts per m² of floor or vertical surface, per running metre or per item, with separate columns for spatially vulnerable areas, (landscape-valuable) agricultural areas and other zones, which the court or restoration authority applies unless a reduction or increase is necessary to prevent a manifest disproportion with the concrete public damage; floor area is gross, measured outside, over all storeys; the part actually restored by building or adaptation works, parts not converted or extended, parts within the permitted siting and lawfully used parts are not counted; amounts are indexed yearly to the health index and rounded up; the archived decree holds no such annex for environmental damage","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-9d6bac7e968f55fcce40a0da","versionStart":"2026-04-01","quote":"De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de regels en de forfaitaire bedragen, vermeld in bijlage 4, die bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-9d6bac7e968f55fcce40a0da","versionStart":"2026-04-01","quote":"Als de Vlaamse Regering regels en forfaitaire bedragen bepaalt voor de monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, voor de publieke schade aan door milieuvoorschriften beschermde belangen, worden die regels en forfaitaire bedragen opgenomen in een bijlage bij dit besluit"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de forfaitaire bedragen, vermeld in de volgende tabel, respectievelijk per vierkante meter vloeroppervlakte of verticaal vlak, per strekkende meter of per stuk:\n[image]"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"De forfaits in de kolom “reguliere waardering” gelden als uitgangspunt voor de monetaire waardering en kunnen met toepassing van artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 verminderd of vermeerderd worden."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"In een ruimtelijk kwetsbaar gebied zijn de reguliere forfaits van de kolom met het opschrift \"RKG\" in de tabel van toepassing."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"De vloeroppervlakte, vermeld in paragraaf 1, wordt berekend over de verschillende bouwlagen van een constructie. De brutovloeroppervlakte wordt buitenmaats berekend."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"1° in geval van herstel bij financieel equivalent met betrekking tot illegale verbouwings- of uitbreidingswerken, voor die onderdelen van het gebouw die niet verbouwd of uitgebreid zijn;"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"De forfaits, vermeld in paragraaf 1, worden vanaf 1 januari 2026, jaarlijks aangepast aan de evolutie van het cijfer van de gezondheidsindex"},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"Bij het te betalen eindbedrag wordt ook altijd een detailopgave gedaan van de berekening en indexering."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"gezondheidsindex van de maand december die voorafgaat aan de maand januari waarin de aanpassing plaatsvindt/gezondheidsindex december 2026."},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"2° in geval van herstel bij financieel equivalent met betrekking tot schendingen van de inplanting van constructies, voor die onderdelen die binnen de vergunde of vergund geachte inplanting liggen;"},{"id":"e12","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"3° in geval van herstel bij financieel equivalent met betrekking schendingen inzake gebruik of schendingen inzake het vergunningsplichtig gewoonlijk gebruik van een grond, voor die onderdelen van het gebouw of de grond die legaal worden gebruikt."},{"id":"e13","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-7476566b494b75eea4d0a9f3","versionId":"1483337","versionStart":"2023-09-08","quote":"In dat laatste geval past de rechtbank of de herstelinstantie de vastgestelde bedragen toe, tenzij een vermindering of vermeerdering noodzakelijk is om een kennelijke wanverhouding met de concrete publieke schade te voorkomen."},{"id":"e14","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-1de62c97b0c9aced89b8ee8f","versionId":"1483337","versionStart":"2023-09-08","quote":"Het herstel van publieke schade gebeurt feitelijk, of, in zoverre dit niet mogelijk is, bij financieel equivalent."},{"id":"e15","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"Het bouwfysische gedeelte van de constructie dat feitelijk hersteld wordt door bouw-of aanpassingswerken, wordt niet meegenomen in de berekeningsbasis."},{"id":"e16","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"In een agrarisch gebied of een landschappelijk waardevol agrarisch gebied zijn de reguliere forfaits van de kolom met het opschrift \"agrarisch\" in de tabel van toepassing."},{"id":"e17","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-beae06e0b2c8840d32a6603b","versionStart":"2026-04-01","quote":"Voor andere werken, handelingen of wijzigingen worden de kosten geraamd op basis van de bedragen voor de werken, handelingen of wijzigingen, vermeld in de tabel, waarmee ze vergelijkbaar zijn."},{"id":"e18","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a075ca19f779188ef35bd7cd","versionStart":"2026-04-01","quote":"De bedragen die volgens de formule, vermeld in het eerste lid, berekend zijn, worden naar de hogere eenheid afgerond."},{"id":"e19","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-023c9b13a0e46aac34dd58ef","versionStart":"2026-04-01","quote":"Met behoud van de toepassing van artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn de forfaits, vermeld in de eerste paragraaf, in de volgende gevallen niet van toepassing:"}],"actor":{"text":"The restoration authority or court valuing public damage to spatial-planning interests when restoration takes the form of a financial equivalent; the offender who pays it.","evidenceIds":["e1","e3"]},"action":{"text":"Values the damage with the flat amounts of the annex 4 table (per m² floor or vertical surface, per running metre or per item) as the starting point; under art. 48 § 3 Kaderdecreet the court or restoration authority applies the set amounts unless a reduction or increase is necessary to prevent a manifest disproportion with the concrete public damage. Other works, acts or changes are valued by comparison with the table items they resemble. The final amount always comes with a detailed statement of the calculation and indexation.","evidenceIds":["e3","e4","e13","e17","e9"]},"conditions":[{"text":"Restoration by financial equivalent applies only in so far as factual restoration is not possible (art. 48 § 1 Kaderdecreet).","evidenceIds":["e14"]},{"text":"The column depends on the zone: spatially vulnerable area (RKG), agricultural area or landscape-valuable agricultural area ('agrarisch'), or other; floor area is gross, measured outside, across all storeys.","evidenceIds":["e5","e16","e6"]}],"exceptions":[{"text":"The annex 4 amounts cover only spatial-planning damage; rules and flat amounts for damage to interests protected by environmental rules would be added in a separate annex if the Government sets them.","evidenceIds":["e2"]},{"text":"The structural part of the construction that is actually restored by building or adaptation works is not counted in the calculation base.","evidenceIds":["e15"]},{"text":"Without prejudice to art. 48 § 3 Kaderdecreet, the flat amounts do not apply to parts of a building not converted or extended (conversion or extension works), parts within the permitted or deemed-permitted siting (siting breaches), and parts of the building or land lawfully used (use breaches).","evidenceIds":["e19","e7","e11","e12"]}],"timing":[{"text":"Amounts indexed every year from 1 January 2026 to the health index; indexed amounts are rounded up to the next unit.","evidenceIds":["e8","e10","e18"]}],"limitations":["The table with the flat amounts is an image in the archived Codex text ('[image]') and was not extracted: no amount can be given. The indexation formula divides by the 'gezondheidsindex december 2026' although indexation runs 'vanaf 1 januari 2026', which looks inconsistent (the art. 16 § 5 fee formula uses 'gezondheidsindex 2026'); check the authentic text.","The archived table of contents of the decree lists annexes 1 to 5 only, and none of them sets rules or flat amounts for environmental (as opposed to spatial-planning) damage under art. 15, second paragraph. Whether the Government has adopted such rules after the archive date is not established and stays unknown; without them art. 48 § 3 of the Kaderdecreet governs the valuation.","Relevant to a construction company that built or altered without or against a permit and is offered restoration by financial equivalent; Flie should not compute such amounts.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 4 in the version headed '(vanaf 2026-04-01)'. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Kaderdecreet art. 48 read in the archived Codex consolidation (flemish-enforcement-framework-decree-2023-codex, version 1483337 from 8 September 2023, the only archived version).","LR5 improvement 2026-12-23: added the art. 48 § 3 Kaderdecreet condition for deviating from the flat amounts and the art. 48 § 1 priority of factual restoration, the exclusion of the part actually restored by works (annex 4, art. 1 § 2, second paragraph), the 'met behoud van' art. 48 § 3 wording of the three exclusions, the landscape-valuable agricultural area, the comparison rule for unlisted works and upward rounding; the environmental-damage limitation is bounded to the archive. The table amounts remain unknown.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565

- inputSha256: `e03f9ce352afe1b7f0d922a5ff06168563a6a6ad82ae4d468a928bfd1af8ebb5`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-207c26ea3e3e3718f4771a4e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7609550279961aa2042ad3d8 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-05e0f9ad7794dc95c4c05014 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565","kind":"deadline","title":"Omgevingshandhavingsbesluit annex 1, art. 25 (environmental permit implementing decree, version from 1 April 2026): it is an administrative infringement for the operator of a classified installation or activity not to report, by secured dispatch and on the form of annex 20, within two months, the lapse of the permit or the voluntary partial or complete definitive cessation of the operation (art. 98 of the decree of 27 November 2015)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"98, eerste en derde lid | De exploitant van een ingedeelde inrichting of activiteit meldt met een beveiligde zending binnen twee maanden nadat een van de volgende gebeurtenissen zich heeft voorgedaan, aan de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014 : 1° het verval van de vergunning die de exploitatie van een ingedeelde inrichting of activiteit tot voorwerp heeft, vermeld in artikel 99 van het decreet van 25 april 2014; 2° de vrijwillige gedeeltelijke of gehele definitieve stopzetting van de exploitatie van een ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"De persoon die de melding verricht, gebruikt daarvoor : 1° het formulier, opgenomen in bijlage 20, die bij dit besluit is gevoegd;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt beschouwd als een inbreuk:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7609550279961aa2042ad3d8","versionStart":"2026-04-01","quote":"2° de in het formulier, vermeld in punt 1°, aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd."}],"actor":{"text":"The operator of a classified installation or activity (ingedeelde inrichting of activiteit).","evidenceIds":["e1"]},"action":{"text":"Not reporting to the competent authority referred to in art. 15 of the decree of 25 April 2014, by secured dispatch on the annex 20 form with the addenda from the annex 2 addenda library that the form designates, the lapse of the permit referred to in art. 99 of the decree of 25 April 2014 or the voluntary definitive (partial or full) cessation of operation is listed as an infringement.","evidenceIds":["e1","e2","e5","e4"]},"timing":[{"text":"Within two months after the event.","evidenceIds":["e1"]},{"text":"Annex version from 1 April 2026.","evidenceIds":["e3"]}],"quantities":[{"text":"Two months.","evidenceIds":["e1"]}],"limitations":["Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under art. 16.6.6 DABM, fined EUR 50 to 400,000 according to art. 16.6.6, § 2 DABM). The annex sets no fine amount, category or tariff per breach. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under title XVI DABM, which were not researched here.","Art. 98 of the decree of 27 November 2015 was read in full in the archived Codex consolidation (flemish-permit-government-decree-2015, version 1283714 from 23 February 2017, the only archived version). The part omitted in the annex row ('(…)') is the second paragraph: the competent authority updates the permit decision following the report; the fourth paragraph empowers the ministers to change the form and the addenda library. Neither changes the listed duty. Whether a temporary site installation (for example a dewatering installation or a mobile crusher authorised for one site) needs such a report when the works end was not examined.","A reminder in Flie when a site's classified activity ends could help, as company-entered data, without claiming that a report was made or was due.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 1 in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as the current version of that annex article. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-23: the action now includes the designated addenda from the annex 2 addenda library (evidence e5) and the art. 15 and art. 99 cross-references; the stale 'not read' limitation was replaced after reading art. 98 of the 2015 decree.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2

- inputSha256: `354e835e95d35bf2fe1b540cc5b096bd32f3df8fb17c7b31d06b47971909e8c3`
- dependencyDigests: `{"lk-72c24059-7615-4b25-bf23-d6aafedfb9d7": "445bffd7a7bf5af14cc9ea0620823d4bb2949f662e4cf6b06afce6f5c661fa6c"}`
- passages: flemish-gipod-decree-2014/p-0c1b6cdf958fe2ecf13fcf13 (context), flemish-gipod-decree-2014/p-1f5ea6647be7806e4b7bd2a9 (cited), flemish-gipod-decree-2014/p-0d424b20f8ea420e5675c2cf (context), flemish-gipod-decree-2014/p-4ff74b44b45e4c0915ce7a94 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (cited), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-76e0ae58501d3e2733aef2a9 (context), flemish-gipod-decree-2014/p-1c8c431b2d38c28b946ed7bd (cited), flemish-gipod-decree-2014/p-1dcd9118e5e22edf62c2ff7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 9/3, fourth paragraph (version from 1 January 2022): the initiator (the natural or legal person who carries out an occupation of the public road or has it carried out) or a person it has designated applies for the signalisation permit with the data required under arts. 8, § 5 and 9, § 3","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-1f5ea6647be7806e4b7bd2a9","versionId":"1440060","versionStart":"2022-01-01","quote":"De initiatiefnemer of een natuurlijk of rechtspersoon die de initiatiefnemer heeft aangewezen, dient de aanvraag tot een signalisatievergunning in met de vereiste gegevens conform artikel 8, § 5, en artikel 9, § 3."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-1c8c431b2d38c28b946ed7bd","versionId":"1546591","versionStart":"2026-07-23","quote":"§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt."}],"actor":{"text":"The initiator (the natural or legal person who carries out an occupation or has it carried out), or a natural or legal person the initiator has designated.","evidenceIds":["e1","e2"]},"action":{"text":"Apply for the signalisation permit (the competent authority's permit to place signalisation for earthworks, works or events under art. 78.1.1 of the Road Code) with the data required under arts. 8, § 5 and 9, § 3.","evidenceIds":["e1","e3"]},"timing":[{"text":"Art. 9/3, fourth paragraph sets no period of its own; article version from 1 January 2022.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 9/3 version 1440060 (from 1 January 2022) is the latest version of that article in the archived consolidated text, which already contains the versions from 23 July 2026 of other articles (among them arts. 2, 3, 8 and 9); no later or future version of art. 9/3 is listed there. Amendments after the archive date were not checked.","The fourth paragraph has no condition in its wording: the five hindrance situations of the first paragraph are written as the condition of the municipality's hindrance entry (lk-c71b1526-db98-4da5-8584-916ec62a9a33), not of this application.","The filing route (municipal e-desk, or the GIPOD e-desk if the municipality has none) and the exclusion of signalisation on motorways are set by arts. 8, § 5 and 9, § 3 (versions from 23 July 2026), stated in lk-72c24059-7615-4b25-bf23-d6aafedfb9d7; this record does not repeat them as its own rule.","A contractor that carries out the occupation fits the definition of initiator, and so does a client that has it carried out; the text does not say which of them must apply when both fit, and a designated person may apply for the initiator.","Flie does not connect to GIPOD or to municipal e-desks; a site record could remind the office to apply for the signalisation permit as the company's own planning aid, never as confirmation that a permit was applied for or granted.","Split in LR5 from lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac; passages: p-1f5ea6647be7806e4b7bd2a9, p-99f3481021252dffe47169d6, p-6db8908ee5b05f887ebb5b51, p-1c8c431b2d38c28b946ed7bd.","LR5 improvement 2026-12-17: split from the compound record lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac, which two blind Opus initial reviews (run-lr5-opus-w24-36f6-a and -b, package lp-36f6a23b7b0194829ef02e47) found joined separate duties with different actors or triggers; this record states the initiator's signalisation-permit application of art. 9/3, fourth paragraph, linked to the art. 8, § 5 and art. 9, § 3 record lk-72c24059 it refers to. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac","evidenceIds":["e1"],"note":"Atomic successor: art. 9/3, fourth paragraph (initiator applies for the signalisation permit)."},{"type":"DEPENDS_ON","target":"lk-72c24059-7615-4b25-bf23-d6aafedfb9d7","evidenceIds":["e1","e4"],"note":"Art. 9/3, fourth paragraph requires the data 'conform artikel 8, § 5, en artikel 9, § 3', the provisions stated in lk-72c24059."}]}
```

## lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56

- inputSha256: `1983d47a25656b49b32455562ec0d33994681455120422eab3a4a7453469f403`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "19767e4ac62d0f281c2cce629a540f6c681edcc078cb647e6e3001bcea94b1d4", "lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597": "00aeb6beb337e94d82fe2a7e30ffd481f853569f2c902c7eff0533c14e0cbbf1"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5997df877459836bd079ce46 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ae9918abe3a303bb68aa618a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-b3f67cdee910d8691a07e614 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-39779a8500c38b2897914121 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2d464084862f2c296fc92d1b (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-eca84831ece0a920659eb2c4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-57adbe842b691d31d3ebb11a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarema-2012/p-2f2263cf8b0863d7091434ac (context), flemish-vlarema-2012/p-887ef9ee5f3af76f8174bb5e (cited), flemish-vlarema-2012/p-5ce9bb5596f7135d25bb54a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 24 (versions from 1 April and 23 July 2026): it is an administrative infringement for a waste producer included in OVAM's annual selection (VLAREMA art. 7.3.1.1) not to report on the waste produced in the previous calendar year, or for a raw-material producer that does not operate a licensed waste-processing installation not to report on the raw materials produced in the previous calendar year (VLAREMA art. 7.3.1.2, § 1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"ART 24. (vanaf 2026-07-23)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-b3f67cdee910d8691a07e614","versionStart":"2026-04-01","quote":"Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-eca84831ece0a920659eb2c4","versionStart":"2026-04-01","quote":"7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is."}],"actor":{"text":"Producers of business waste included in OVAM's selection under VLAREMA art. 7.3.1.1, first paragraph; raw-material producers that do not operate a licensed waste-processing installation.","evidenceIds":["e3","e8"]},"action":{"text":"Failing to report on the waste (or, for those raw-material producers, the raw materials) produced in the previous calendar year, as required by VLAREMA art. 7.3.1.2, § 1, is listed as an administrative infringement.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"For waste producers: inclusion in the selection that OVAM makes each year on statistical criteria and publishes on its website by 31 December of the year before the reporting year.","evidenceIds":["e3","e8","e9"]}],"timing":[{"text":"The report covers the previous calendar year.","evidenceIds":["e3"]},{"text":"The row has the same wording in the annex 1, art. 24 version from 1 April 2026 and in the version from 23 July 2026.","evidenceIds":["e1","e3","e4","e5"]}],"quantities":[{"text":"Listed infringements are sanctioned with an administrative fine of EUR 50 to 400,000 (DABM art. 16.6.6, § 2).","evidenceIds":["e6","e7"]}],"limitations":["Successor of lk-32b7c52c-c59e-4f59-8800-471756cac39b (split in LR5 improvement 2026-12-17): covers only the annex 1, art. 24 row for VLAREMA art. 7.3.1.2, § 1.. Data on simple request (art. 7.1.3) is in lk-2bc9e849-2d4b-4925-ba68-f8aaf4a91d4c; change notices of registered actors in lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9.","The second sentence of the row (raw-material producers) does not itself refer to the selection; VLAREMA art. 7.3.1.1 says OVAM selects producers of business waste and of raw materials, so whether a raw-material producer outside the selection must report is not settled by the row and was not analysed. The reporting date and the content of the report (VLAREMA art. 7.3.1.2, §§ 2-3 and following articles) are not part of the listed row; see lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597. VLAREMA arts. 7.3.1.1 (version from 1 June 2012) and 7.3.1.2 (version from 8 April 2024) are the archived versions and are not mentioned in the VLAREMA amending decree of 5 June 2026.","Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under DABM art. 16.6.6, with Omgevingshandhavingsbesluit art. 5); DABM art. 16.6.6, § 2 sets the administrative fine range of EUR 50 to 400,000 (record lk-b35272e3-2f28-42e6-9992-e1d41796d4b3). The annex sets no amount per row. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under DABM title XVI, which were not researched here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Annex 1, art. 24 is archived in a version from 1 April 2026 (inside 'BIJLAGE 1 (vanaf 2026-04-01)') and in a version headed 'ART 24. (vanaf 2026-07-23)'; the cited row has the same wording in both. The later annex versions in the archive (from 3 November and 11 December 2026) do not contain art. 24. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-32b7c52c-c59e-4f59-8800-471756cac39b after two blind Opus initial reviews (run-lr5-opus-w24-85c2-a and -b) found the original compound; both annex versions are now cited and the raw-material sentence of the row, omitted before, is stated.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-32b7c52c-c59e-4f59-8800-471756cac39b","evidenceIds":["e2","e3"],"note":"Atomic successor: annex 1, art. 24 row for VLAREMA art. 7.3.1.2, § 1."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e6","e7"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."},{"type":"DEPENDS_ON","target":"lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597","evidenceIds":["e8","e9"],"note":"OVAM selection (VLAREMA art. 7.3.1.1) and report content recorded in that record."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-gipod-decree-2014 p-8e3fd153c2108021d1ce7701 (context by lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b)

```text
Met behoud van toepassing van de taken van het agentschap, bepaald door of krachtens andere decreten, wordt het agentschap belast met de volgende taken:
1° de ontwikkeling, de openstelling, het beheer, de dienstverlening en het vaststellen van de gebruiksvoorwaarden van het GIPOD;
2° de controle op de registratie van een natuurlijk persoon of rechtspersoon voor de toegang tot het GIPOD, alsook in voorkomend geval de wijziging, schorsing of opheffing van de registratie.
De Vlaamse Regering kan nadere regels bepalen voor de taken, vermeld in het eerste lid, 1° en 2°.
```

### flemish-gipod-decree-2014 p-4f3c8da72c4bc8b20e8464df (cited by lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b)

```text
Elke natuurlijke persoon of rechtspersoon die het GIPOD gebruikt conform artikel 8 tot en met 12, registreert zich in het GIPOD ten minste vijf werkdagen vóór de uiterlijke termijn voor ingave van de informatie is verstreken. De betrokken personen kunnen daarbij ook andere personen aanwijzen, die namens hen informatie in het GIPOD kunnen ingeven en wijzigen.
```

### flemish-gipod-decree-2014 p-f665f22f236c0893616f7b7c (context by lk-17ea4bdd-3d3f-4dcf-9f14-8f021772583b)

```text
Als de informatie, vermeld in artikel 8 tot en met 12, verandert na ingave in het GIPOD, passen de verantwoordelijke natuurlijke personen of rechtspersonen die informatie zo snel mogelijk en uiterlijk binnen drie werkdagen nadat ze kennis van die wijzigingen hebben gekregen, aan in het GIPOD.
```

### flemish-gipod-decree-2014 p-fa0ae0fafc468d2499bd6c48 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kan het agentschap beslissen om de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van het agentschap, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast. De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening.
De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van het agentschap zou ondermijnen, Als het nodig is, met behoud van de toepassing van het achtste lid. kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen.
```

### flemish-gipod-decree-2014 p-06f83c8ee913496b1538646d (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 1. Een administratieve geldboete van 100 tot 10.000 euro kan worden opgelegd aan iedere natuurlijke persoon of rechtspersoon die zes keer een inbreuk pleegt op de verplichtingen, vermeld in artikel 8 tot en met 13, als aan de volgende cumulatieve voorwaarden is voldaan:
1° de betrokken persoon heeft vijf inbreuken gepleegd op de verplichtingen, vermeld in artikel 8 tot en met 13, en heeft vervolgens een schriftelijke aanmaning ontvangen om die verplichtingen na te leven;
2° de betrokken persoon pleegt een zesde inbreuk binnen een termijn van één jaar na de eerste inbreuk;
3° de betrokken persoon heeft, al dan niet bijgestaan door een raadsman, de kans gekregen om gehoord te worden.
Bij het bepalen van het bedrag van de administratieve geldboete wordt rekening gehouden met de ernst van de inbreuk en, in voorkomend geval, met verzachtende omstandigheden.
```

### flemish-gipod-decree-2014 p-a2b0b16fbbbc1179e8356b10 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 2. De Vlaamse Regering wijst aan wie de inbreuken kan vaststellen, de geldboete kan opleggen en de aanmaningen verricht. De vaststellingen gelden tot bewijs van het tegendeel.
De administratieve geldboete kan alleen worden opgelegd binnen een termijn van één jaar na de dag van de zesde inbreuk.
De betrokken natuurlijke persoon of rechtspersoon wordt van de beslissing tot het opleggen van de administratieve geldboete op de hoogte gebracht met een ter post aangetekende brief of met een brief tegen ontvangstbewijs. De kennisgeving van de beslissing vermeldt het bedrag, de wijze waarop en de termijn waarbinnen de boete moet worden betaald alsook de wijze waarop en de termijn waarbinnen beroep tegen de beslissing ingesteld kan worden.
De Vlaamse Regering bepaalt de nadere regels voor het opleggen en het betalen van de administratieve geldboete.
```

### flemish-gipod-decree-2014 p-29a04919abea69b89f1778e9 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 3. De administratieve geldboete wordt geïnd en ingevorderd ten voordele van het Eigen Vermogen Digitaal Vlaanderen, vermeld in artikel 7 van het decreet van 15 januari 2016 houdende de oprichting van het Eigen Vermogen Digitaal Vlaanderen. De Vlaamse Regering wijst aan wie de geldboete kan innen en invorderen.
Als de betrokken natuurlijke persoon of rechtspersoon weigert de administratieve geldboete te betalen, wordt ze bij dwangbevel ingevorderd. De Vlaamse Regering wijst aan wie een dwangbevel kan uitvaardigen en uitvoerbaar kan verklaren. Een dwangbevel wordt betekend bij deurwaardersexploot met bevel tot betaling.
De bepalingen, vermeld in deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging, zijn van toepassing op het dwangbevel, vermeld in het tweede lid.
De vordering tot voldoening van de administratieve geldboete verjaart na verloop van vijf jaar, vanaf de datum waarop ze definitief is ontstaan. De verjaring wordt gestuit op de wijze en onder de voorwaarden, vermeld in artikel 2244 tot en met 2250 van het Burgerlijk Wetboek.
```

### flemish-gipod-government-decree-2016 p-ce8f9b9236a6225b330dcae6 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
DE VLAAMSE REGERING,
Gelet op de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, artikel 20, gewijzigd bij de bijzondere wet van 16 juli 1993;
Gelet op het decreet van 22 februari 1995 tot regeling van de invordering van niet-fiscale schuldvorderingen voor het Vlaamse Gewest en de instellingen die eronder ressorteren, artikel 2, eerste lid, gewijzigd bij het decreet van 16 juni 2006, en tweede lid;
Gelet op het decreet van 22 februari 1995 tot regeling van de invordering van niet-fiscale schuldvorderingen voor de Vlaamse Gemeenschap en de instellingen die eronder ressorteren, artikel 2, eerste lid, gewijzigd bij het decreet van 16 juni 2006, en tweede lid;
Gelet op het GIPOD-decreet van 4 april 2014, artikel 8, § 1 en § 2, artikel 9, § 1, artikel 11, § 3, artikel 12, artikel 16, § 1, § 2 en § 3, en artikel 17;
Gelet op het besluit van de Vlaamse Regering van 16 mei 1995 betreffende de invordering van niet-fiscale schuldvorderingen voor het Vlaamse Gewest en de instellingen die eronder ressorteren;
Gelet op het besluit van de Vlaamse Regering van 16 mei 1995 betreffende de invordering van niet-fiscale schuldvorderingen voor de Vlaamse Gemeenschap en de instellingen die eronder ressorteren;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 11 oktober 2016;
Gelet op advies 60.331/3, gegeven op 25 november 2016, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Binnenlands Bestuur, Inburgering, Wonen, Gelijke Kansen en Armoedebestrijding;
Na beraadslaging,
Besluit :
```

### flemish-gipod-government-decree-2016 p-f7ea911ef6c876803c389bd2 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Ter uitvoering van artikel 16 van het GIPOD-decreet van 4 april 2014, wijst de leidend ambtenaar van het agentschap de personeelsleden aan die bevoegd zijn om inbreuken op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, vast te stellen en aanmaningen te verzenden.
Als het bevoegde personeelslid van het agentschap, vermeld in het eerste lid, een inbreuk vaststelt op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, stelt het de betrokkene met een aangetekende brief in gebreke door vermelding van de feiten en de inbreuken, en maant het hem aan om, voor zover dat nog mogelijk is, binnen een door het agentschap te bepalen termijn die loopt vanaf de datum van de afgifte op de post van de aangetekende brief, zijn verplichtingen alsnog na te komen.
De leidend ambtenaar van het agentschap wijst personeelsleden aan die bevoegd zijn om overeenkomstig artikel 16 van het GIPOD-decreet van 4 april 2014 een administratieve geldboete op te leggen. Om het bedrag van de administratieve geldboete te bepalen wordt rekening gehouden met:
1° de ernst van de hinder voor de weggebruikers;
2° de grootte van de zone die is ingenomen;
3° de periode van de inname van de openbare weg.
De administratieve geldboete moet worden betaald binnen dertig dagen nadat de beslissing definitief is geworden. Als de betrokkene niet in beroep gaat, is dat binnen de termijn van dertig dagen vanaf de datum van de afgifte op de post van de aangetekende brief of vanaf de datum van de brief tegen ontvangstbewijs, vermeld in artikel 16, § 2, derde lid. In geval van een bevestigende beslissing door de beroepsinstantie moet de betrokkene de administratieve geldboete betalen binnen dertig dagen na ontvangst van de beslissing van de beroepsinstantie.
De ambtenaren van het agentschap Vlaamse Belastingdienst, opgericht bij het besluit van de Vlaamse Regering van 11 juni 2004 tot oprichting van het agentschap Vlaamse Belastingdienst, worden ermee belast het dwangbevel, vermeld in artikel 16, § 3, tweede lid, van het GIPOD-decreet van 4 april 2014, uit te vaardigen en de administratieve geldboete in te vorderen.
```

### flemish-gipod-government-decree-2016 p-5ba41ae5ca58bcb867915458 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Aan artikel 1 van het besluit van de Vlaamse Regering van 16 mei 1995 betreffende de invordering van niet-fiscale schuldvorderingen voor het Vlaamse Gewest en de instellingen die eronder ressorteren, gewijzigd bij de besluiten van de Vlaamse Regering van 17 juli 2000, 4 juli 2003, 11 juni 2004, 14 januari 2005, 30 juni 2006, 15 mei 2009, 11 mei 2012 en 5 oktober 2012, wordt een derde lid toegevoegd, dat luidt als volgt:
"De onbetwiste en opeisbare niet-fiscale schuldvorderingen en de administratieve geldboeten als gevolg van de taken van het agentschap Informatie Vlaanderen en het Eigen Vermogen Informatie Vlaanderen worden ingevorderd door ambtenaren van de Vlaamse Belastingdienst.".
```

### flemish-gipod-government-decree-2016 p-220effd103562ed007ae41cc (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, artikel 9 en artikel 12 van het GIPOD-decreet van 4 april 2014 treden in werking op 1 juni 2021.
```

### flemish-gipod-government-decree-2016 p-9ecd975e8673189c934d48e0 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021.
```

### flemish-gipod-government-decree-2016 p-7d887c9cd3ff24e849571945 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
In dit artikel wordt verstaan onder Eigen Vermogen Digitaal Vlaanderen: het Eigen Vermogen Digitaal Vlaanderen, vermeld in artikel 7 van het decreet van 15 januari 2016 houdende de oprichting van het Eigen Vermogen Vlaanderen.
De leidend ambtenaar van het agentschap is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de vestiging en de uitvoerbaarverklaring van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het GIPOD-decreet van 4 april 2014, en ook met de controle op de naleving van de verplichtingen voor de bijdragen.
Als de bijdrage, de verhoging, de interesten en het toebehoren niet binnen zestig dagen vanaf de datum van ontvangst zijn betaald, kan de leidend ambtenaar van het agentschap het dwangbevel dat de financieel verantwoordelijke heeft uitgevaardigd, viseren en uitvoerbaar verklaren.
De financieel verantwoordelijke is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de inning en de invordering van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het voormelde decreet, en met de uitvaardiging van dwangbevelen, vermeld in artikel 6, § 3, achtste lid, van het voormelde decreet. De financieel verantwoordelijke kan de procedure in kortgeding inleiden als vermeld in artikel 6, § 3, elfde lid, van het voormelde decreet.
```

### flemish-gipod-government-decree-2016 p-ffbc8ce116323716dfd7c969 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Ter uitvoering van artikel 8, § 1, tweede lid, van het GIPOD-decreet van 4 april 2014 wordt de volgende limitatieve lijst van uitzonderingen op de verplichting tot registratie in het GIPOD vastgesteld met behoud van de toepassing van artikel 8, § 4, vijfde lid, van het voormelde decreet:
1° boringen in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;
2° peilfilters in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;
3° diepsonderingen in het kader van geotechnisch onderzoek ter voorbereiding van een project;
4° verkenningssleuven om de ligging van nutsleidingen exact te bepalen ter voorbereiding van een project;
5° sleuven voor de opmaak van een sloopopvolgingsplan;
6° herbestrating na een eerder uitgevoerd en geregistreerd grondwerk;
7° plaatsing van straatmeubilair.
De uitzonderingen, vermeld in het eerste lid, 4° en 5°, gelden alleen voor grondwerken als die geen hinder als vermeld in artikel 9/1, § 1, eerste lid, 1°, van het GIPOD-decreet van 4 april 2014, veroorzaken en er geen signalisatievergunning als vermeld in artikel 3, 8° /3, van het voormelde decreet, vereist is.
```

### flemish-gipod-government-decree-2016 p-9124e3d03ffe1aaa5b927841 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
De volgende grondwerken die een inname van de openbare weg tot gevolg hebben, worden ter uitvoering van artikel 8, § 2, van het GIPOD-decreet van 4 april 2014, voor de aanvang van de werkzaamheden binnen de volgende termijnen in het GIPOD ingegeven:
1° een grondwerk van categorie 1 dat geen aanleiding kan geven tot een verplaatsingswerk: uiterlijk twee maanden voor de start van de grondwerken;
2° een grondwerk van categorie 1 dat aanleiding kan geven tot een verplaatsingswerk: uiterlijk zes maanden voor de start van de grondwerken;
3° een grondwerk van categorie 2: uiterlijk vier weken voor de start van de grondwerken;
4° een grondwerk van categorie 3: uiterlijk de werkdag voor de start van de grondwerken.
In het eerste lid wordt verstaan onder:
1° grondwerk van categorie 1: het grondwerk van categorie 1, vermeld in artikel 11, § 1, van het voormelde decreet;
2° grondwerk van categorie 2: een grondwerk dat geen grondwerk van categorie 1 is en dat voldoet aan een van de volgende voorwaarden:
a) een oppervlak, al dan niet een sleuf, dat groter is dan 3 m2, wordt opengebroken;
b) meer dan tien lopende meter wordt opengebroken;
c) een boring van meer dan tien lopende meter wordt uitgevoerd;
3° grondwerk van categorie 3: een grondwerk dat geen grondwerk van categorie 1 of 2 is en dat voldoet aan een van de volgende voorwaarden:
a) een oppervlak, al dan niet een sleuf, dat kleiner is dan of dat gelijk is aan 3 m2, wordt opengebroken;
b) tien lopende meter of minder dan tien lopende meter wordt opengebroken;
c) een boring van tien lopende meter of minder dan tien lopende meter wordt uitgevoerd.
De termijn, vermeld in het eerste lid, 3°, is niet van toepassing als de werken betrekking hebben op individuele klantaansluitingen van nutsvoorzieningen die sneller moeten starten.
De termijnen, vermeld in het eerste lid, 1° tot en met 4°, doen geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering.
Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet.
```

### flemish-gipod-government-decree-2016 p-f45ac8d16b95d36e5603d47f (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 1. De volgende minimale informatie over de aanvraag of melding van grondwerken wordt in het GIPOD geregistreerd ter uitvoering van artikel 8, § 4, zesde lid, 1°, van het GIPOD-decreet van 4 april 2014:
1° de identificatie van de initiatiefnemer of van een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen;
2° de koppeling met het grondwerk dat het onderwerp is van de aanvraag of melding, met inbegrip van de bijlagen die vereist zijn in de toepasselijke sectorreglementering;
3° de koppeling met de synergie die of het project dat het onderwerp is van de aanvraag als het een gebundelde aanvraag betreft.
Over het antwoord op de aanvraag, vermeld in het eerste lid, wordt de volgende minimale informatie in het GIPOD geregistreerd ter uitvoering van artikel 8, § 4, zesde lid, 2°, van het voormelde decreet:
1° de behandelingsstatus van de aanvraag;
2° de periode waarvoor de vergunning is verleend;
3° de domeinbeheerder die de toelating aflevert;
4° de link naar de vergunning of de vergunning zelf.
```

### flemish-gipod-government-decree-2016 p-911b23bc18cecff24535c2fb (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 3. De gegevens, vermeld in § 1 en § 2, worden binnen twee werkdagen naar het GIPOD doorgestuurd, ter uitvoering van artikel 8, § 5, tweede lid, 3°, van het voormelde decreet.
```

### flemish-gipod-government-decree-2016 p-cb7df2ba234f5c50c9c3969c (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Elk werk dat voldoet aan de voorwaarden, vermeld in artikel 9, § 1, eerste lid, van het GIPOD-decreet van 4 april 2014, wordt uiterlijk vier weken voor de geplande start in het GIPOD ingegeven ter uitvoering van artikel 9, § 1, tweede lid, van het voormelde decreet.
Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet.
De termijn, vermeld in het eerste lid, doet geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering.
```

### flemish-gipod-government-decree-2016 p-7508b6b71c7fb2c750d6f1c8 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 1. De volgende minimale informatie over de aanvraag van een signalisatievergunning voor werken wordt ter uitvoering van artikel 9, § 3, vierde lid, 1° en 2°, van het GIPOD-decreet van 4 april 2014 in het GIPOD geregistreerd:
1° de identificatie van de initiatiefnemer of van een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen;
2° het signalisatieplan of de werfsignalisatieschema's die als bijlage bij de aanvraag zijn gevoegd;
3° de werfzone die zo nauwkeurig mogelijk wordt ingetekend op basis van het Grootschalig Referentiebestand, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand (GRB);
4° de koppeling met het werk dat het onderwerp is van de aanvraag;
5° de periode van de werfzone.
Over het antwoord op de aanvraag, vermeld in het eerste lid, wordt de volgende minimale informatie in het GIPOD geregistreerd ter uitvoering van artikel 9, § 3, vierde lid, 1° en 2°, van het GIPOD-decreet van 4 april 2014:
1° de behandelingsstatus van de aanvraag;
2° de periode waarvoor de vergunning is verleend;
3° de gemeente die de vergunning aflevert;
4° de hinder en de periode van de hinder die het gevolg is van het signalisatieplan of werfsignalisatieschema, en van de werfzone;
5° de link naar de vergunning of de vergunning zelf.
```

### flemish-gipod-government-decree-2016 p-0b319cc7cf0416d53eb20f55 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 3. De gegevens worden binnen twee werkdagen naar het GIPOD doorgestuurd ter uitvoering van artikel 9, § 3, vierde lid, 3°, van het GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-government-decree-2016 p-f4485e513dc3cafe28391e6d (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Elk evenement dat voldoet aan de voorwaarden, vermeld in artikel 9/1, § 1, eerste lid, van het GIPOD-decreet van 4 april 2014, wordt uiterlijk vier weken voor de geplande start in het GIPOD ingegeven ter uitvoering van artikel 9/1, § 1, tweede lid, van het GIPOD-decreet van 4 april 2014.
Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet.
De termijn, vermeld in het eerste lid, doet geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering.
```

### flemish-gipod-government-decree-2016 p-45121a5109f35855d9d13502 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Elk dringend grondwerk wordt uiterlijk de eerste werkdag na de start van het dringend grondwerk in het GIPOD ingegeven ter uitvoering van artikel 9/2, § 2, van het GIPOD-decreet van 4 april 2014.
```

### vcro-codex p-746cd607c17cbc81827eb641 (context by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
§ 1. De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen. De meldingsplicht kan alleen ingevoerd worden voor vergunningsplichtige stedenbouwkundige handelingen met een tijdelijk karakter.
De meldingsplicht, vermeld in het eerste lid, kan nooit worden ingevoerd voor handelingen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied.
```

### vcro-codex p-11d49a63d4fdb15149236381 (cited by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
§ 2. Een meldingsakte wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een meldingsakte wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de meldingsakte alleen betrekking heeft op handelingen die niet gebouwd worden.
```

### vcro-codex p-60d43bc6973bd5f55f1a3a30 (context by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
§ 3. Regulariserende meldingen kunnen worden verricht onverminderd de strafbaarstelling van inbreuken op de meldingsplicht.
```

### flemish-permit-decree-2014 p-43343d23affdb9b797fbb430 (context by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
Artikel 4.2.2 van dezelfde codex wordt vervangen door wat volgt:
"Art. 4.2.2. § 1. De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen. De meldingsplicht betreft gevallen waarin de beoordelingsruimte van het bestuur minimaal is vanwege het eenvoudige en gangbare karakter van de handelingen in kwestie, of de onderworpenheid van de handelingen aan nauwkeurige stedenbouwkundige voorschriften, verkavelingsvoorschriften of integrale ruimtelijke voorwaarden als vermeld in artikel 4.3.1, § 2, tweede lid.
De Vlaamse Regering kan de werken die vrijgesteld zijn van de vergunningsplicht, vermeld in artikel 4.2.1, 5°, c), ook aan de meldingsplicht onderwerpen.
De meldingsplichten, vermeld in het eerste en het tweede lid, kunnen nooit worden ingevoerd voor handelingen die in een ruimtelijk kwetsbaar gebied liggen.
```

### flemish-permit-decree-2014 p-466b5661d4f240a22e99577d (cited by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
§ 2. Een melding wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een melding wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de melding alleen betrekking heeft op handelingen die niet gebouwd worden.".
```

### flemish-permit-decree-2014 p-4e624530517ca42e65285ee2 (context by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
In artikel 4.2.3 van dezelfde codex worden de woorden "stedenbouwkundige vergunning" vervangen door de woorden "omgevingsvergunning voor stedenbouwkundige handelingen".
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f835b318c6f78e5c1cc394f (context by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
ART 17. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-50262597b9939577d1552427 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
§1. Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring. Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a1cda132b27b724c7d918d11 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende.
De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of een houder van rechten als vermeld in artikel 71 §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-76aea3365bdd8ad7183fccf9 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden.
In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-12346bfad00a80e84e5d5947 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 18. (vanaf 2025-07-29)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9821ac0879adc3b2676e99bd (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 1. (vanaf 2026-04-01)
Dit besluit wordt aangehaald als: het Omgevingshandhavingsbesluit van 23 mei 2025.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2a64b06cce5c7f02009f9a9b (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§1. Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of een inbreuk als vermeld in titel XVI, van het decreet van 5 april 1995, titel VI van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis wordt geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
```

### flemish-permit-decree-2014 p-9856e452169670efc4733eea (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§4. Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd.
In afwijking van het eerste lid, worden de termijnen, vermeld in paragraaf 1, als termijnen van orde beschouwd als de vergunningsaanvraag het gevolg is van een wijziging of aanvulling van de indelingslijst waardoor een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd. In voorkomend geval mag de exploitatie worden voortgezet tot een definitieve beslissing wordt genomen over de vergunningsaanvraag.
```

### flemish-permit-decree-2014 p-72c994614513dcb9b281b3f4 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-76e4c6d4c5ae51654ebc23b9 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§6. Een vergunning voor aanvragen met aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg kan pas verleend worden na goedkeuring over de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg door de gemeenteraad overeenkomstig artikel 31.
Als de gemeenteraad de aanleg, wijziging, verplaatsing of opheffing niet heeft goedgekeurd, dan wordt de omgevingsvergunning geweigerd.
```

### flemish-permit-decree-2014 p-8c9c0d4eed013ddfb5ec081b (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§2. Als geen beslissing is genomen binnen de vastgestelde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd.
```

### flemish-permit-decree-2014 p-a77a479231826045aa2c6cc5 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§3. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-a3e48f4ba13b6778a0ebb9ff (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§4. Als de exploitatie van een IIOA stopgezet is of wordt overeenkomstig artikel 39, derde lid, van het decreet van 26 januari 2024 over de programmatische aanpak stikstof, wordt een vergunningsaanvraag voor de exploitatie van een veehouderij die betrekking heeft op een of meer van de percelen van de IIOA waarvoor de stopzetting geldt en die leidt tot een verhoging van de stikstofemissies na de stopzetting, geweigerd.
Een veehouderij als vermeld in het eerste lid is een vergunningsplichtige IIOA als vermeld in rubriek 9 van de indelingslijst van bijlage 1 bij titel II van het VLAREM, voor zover er dieren worden gehouden die behoren tot een diersoort die opgenomen is in de lijst, vermeld in artikel 27, §1, van het Mestdecreet van 22 december 2006.
```

### flemish-permit-decree-2014 p-6c370962acb60aab9b1f43be (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§4. Artikel 33, 34, 47 en 48 zijn van overeenkomstige toepassing op de beslissing.
```

### flemish-permit-decree-2014 p-5fa12f6fa730a830228e15f3 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-9d6194507b1bd2ca50552488 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§6. Een vergunning voor aanvragen met aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg kan in beroep pas verleend worden na de goedkeuring van de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg door de gemeenteraad, met toepassing van artikel 31.
Als de gemeenteraad de aanleg, wijziging, verplaatsing of opheffing niet heeft goedgekeurd, of als de Vlaamse Regering de beslissing heeft vernietigd met toepassing van artikel 31/1, wordt de omgevingsvergunning in beroep geweigerd.
```

### flemish-permit-decree-2014 p-f0046b67956f7b92789e26e3 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
Als de bevoegde overheid, vermeld in artikel 15 of artikel 52, vaststelt dat een onregelmatigheid die kan leiden tot een vernietiging van de beslissing, is begaan, kan ze de onregelmatigheid herstellen. De bevoegde overheid, vermeld in artikel 52, kan ook van die mogelijkheid gebruikmaken om onregelmatigheden te herstellen die de bevoegde overheid, vermeld in artikel 15, heeft begaan.
De bevoegde overheid kan in voorkomend geval:
1° een nieuw openbaar onderzoek organiseren;
2° het advies van de omgevingsvergunningscommissie, vermeld in artikel 16, § 1, of de adviezen, vermeld in artikel 24, artikel 42 of artikel 59, alsnog, dan wel een tweede keer inwinnen.
```

### flemish-permit-decree-2014 p-1dd1060a16d434ee26a4d8d2 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:
1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;
2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is.
```

### flemish-permit-decree-2014 p-0c200269f70319e1d1e85938 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§2. De termijnen, vermeld in paragraaf 1, worden van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:
1° als met toepassing van artikel 30, derde lid, een openbaar onderzoek georganiseerd wordt;
2° als toepassing wordt gemaakt van de administratieve lus, vermeld in artikel 13;
3° als de vergunningsaanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat waarover de gemeenteraad beslissingsbevoegdheid heeft.
De mededeling van de termijnverlenging wordt aan de aanvrager verzonden vóór de einddatum van de normale beslissingstermijn.
```

### flemish-permit-decree-2014 p-d1588154ee4060d3068365af (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§3. De termijnen, vermeld in paragraaf 1, gaan altijd in op de dag na de datum dat de vergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten.
```

### flemish-permit-decree-2014 p-3188a82876cc4636881d9417 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§8. Als de exploitatie van een IIOA stopgezet is of wordt overeenkomstig artikel 39, derde lid, van het decreet van 26 januari 2024 over de programmatische aanpak stikstof, wordt een vergunning voor de exploitatie van een veehouderij die betrekking heeft op een of meer van de percelen van de IIOA waarvoor de stopzetting geldt en die leidt tot een verhoging van de stikstofemissies, na de stopzetting geweigerd.
Een veehouderij als vermeld in het eerste lid is een vergunningsplichtige IIOA als vermeld in rubriek 9 van de indelingslijst van bijlage 1 bij titel II van het VLAREM, voor zover er dieren worden gehouden die behoren tot een diersoort die opgenomen is in de lijst, vermeld in artikel 27, §1, van het Mestdecreet van 22 december 2006.
```

### flemish-permit-decree-2014 p-f9274dbbcf961708418b994e (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van zestig dagen.
De termijn gaat altijd in op de dag na de datum dat de vergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten.
```

### flemish-permit-decree-2014 p-0ed72058c13c007c47c4b1c8 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
In beroep kunnen wijzigingen aan de vergunningsaanvraag worden aangebracht. Daarbij kunnen ook gegevens of documenten aan het aanvraagdossier worden toegevoegd, of kunnen gegevens of documenten van het aanvraagdossier worden gewijzigd of vervangen.
Het openbaar onderzoek over de gewijzigde vergunningsaanvraag is niet vereist als aan de volgende voorwaarden is voldaan:
1° de wijzigingen doen geen afbreuk aan de bescherming van de mens of het milieu of de goede ruimtelijke ordening;
2° de wijzigingen komen tegemoet aan de adviezen of aan de standpunten, opmerkingen en bezwaren die tijdens het openbaar onderzoek zijn ingediend;
3° de wijzigingen brengen kennelijk geen schending van de rechten van derden met zich mee.
Als niet voldaan is aan de voorwaarden, vermeld in het tweede lid, kan de bevoegde overheid, vermeld in artikel 52, beslissen om over de gewijzigde vergunningsaanvraag een openbaar onderzoek te organiseren. In voorkomend geval wint ze het advies van de omgevingsvergunningscommissie, vermeld in artikel 16, § 1, of de adviezen, vermeld in artikel 59, alsnog, dan wel een tweede keer in.
Als niet voldaan is aan de voorwaarden, vermeld in het tweede lid, en de bevoegde overheid geen openbaar onderzoek heeft georganiseerd over de gewijzigde vergunningsaanvraag, houdt deze overheid bij haar beslissing geen rekening met de wijzigingen aan de vergunningsaanvraag.
```

### flemish-permit-decree-2014 p-2390d1505751b65120a93aa3 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§1. De bevoegde overheid, vermeld in artikel 52, neemt een definitieve beslissing over de vergunningsaanvraag binnen een termijn van:
1° honderdtwintig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de gewone vergunningsprocedure behandeld werd;
2° zestig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de vereenvoudigde vergunningsprocedure behandeld werd.
```

### flemish-permit-decree-2014 p-fa6f21db0e855a01bb7fcdb2 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§2. Met behoud van de toepassing van paragraaf 2/1 wordt de beslissingstermijn van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:
1° als met toepassing van artikel 64, derde lid, een openbaar onderzoek georganiseerd wordt;
2° als toepassing wordt gemaakt van de administratieve lus, vermeld in artikel 13;
3° als de vergunningsaanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat waarover de gemeenteraad beslissingsbevoegdheid heeft en de gemeenteraad in de loop van de beroepsprocedure samengeroepen wordt met toepassing van artikel 65.
De mededeling van de termijnverlenging wordt aan de aanvrager en de beroepsindiener verzonden vóór de einddatum van de beslissingstermijn.
§2/1. Met behoud van de toepassing van paragraaf 2 wordt de beslissingstermijn op gemotiveerd verzoek van de vergunningsaanvrager eenmalig met zestig dagen verlengd.
De mededeling van de termijnverlenging wordt aan de aanvrager en de beroepsindiener verzonden vóór de einddatum van de beslissingstermijn.
§2/2. Met behoud van de toepassing van paragraaf 2 of paragraaf 2/1 wordt de beslissingstermijn van rechtswege opgeschort zolang de Vlaamse Regering geen beslissing heeft genomen over het georganiseerde administratieve beroep tegen de beslissing van de gemeenteraad, vermeld in artikel 31/1.
```

### flemish-permit-decree-2014 p-0f77dcbe07519063462cf1d1 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§3. De termijnen, vermeld in paragraaf 1, gaan altijd in op de dag na de datum dat het laatste beroep ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop het laatste beroep is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten, waarbij de meest recente datum geldt.
Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt het beroep of worden de beroepen geacht te zijn afgewezen en wordt de bestreden beslissing als definitief aanzien.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c5086fa5552281050bb9fa48 (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§6. De beroepsindiener en de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, worden binnen tien dagen na de datum van de beslissing, vermeld in paragraaf 5, eerste, tweede en vierde lid, met een beveiligde zending op de hoogte gebracht van die beslissing.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9d6bac7e968f55fcce40a0da (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
ART 15. (vanaf 2026-04-01)
De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de regels en de forfaitaire bedragen, vermeld in bijlage 4, die bij dit besluit is gevoegd.
Als de Vlaamse Regering regels en forfaitaire bedragen bepaalt voor de monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, voor de publieke schade aan door milieuvoorschriften beschermde belangen, worden die regels en forfaitaire bedragen opgenomen in een bijlage bij dit besluit, met een omschrijving van de specifieke publieke schade waarop zij van toepassing zijn.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-af43e2efc8e3cf33a0983372 (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
ART 16. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-e97b177bb27d1bfd3d492c44 (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
ART 1. (vanaf 2026-04-01)
Regels en forfaitaire bedragen als vermeld in artikel 15, eerste lid
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-beae06e0b2c8840d32a6603b (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
Artikel 1. §1. De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de forfaitaire bedragen, vermeld in de volgende tabel, respectievelijk per vierkante meter vloeroppervlakte of verticaal vlak, per strekkende meter of per stuk:
[image]
De forfaits in de kolom “reguliere waardering” gelden als uitgangspunt voor de monetaire waardering en kunnen met toepassing van artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 verminderd of vermeerderd worden.
In een ruimtelijk kwetsbaar gebied zijn de reguliere forfaits van de kolom met het opschrift "RKG" in de tabel van toepassing.
In een agrarisch gebied of een landschappelijk waardevol agrarisch gebied zijn de reguliere forfaits van de kolom met het opschrift "agrarisch" in de tabel van toepassing.
In een zone met een bestemming van een andere aard dan de bestemming, vermeld in het derde en vierde lid, zijn de reguliere forfaits van de kolom met het opschrift "andere" in de tabel van toepassing.
Voor andere werken, handelingen of wijzigingen worden de kosten geraamd op basis van de bedragen voor de werken, handelingen of wijzigingen, vermeld in de tabel, waarmee ze vergelijkbaar zijn.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-023c9b13a0e46aac34dd58ef (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§2. De vloeroppervlakte, vermeld in paragraaf 1, wordt berekend over de verschillende bouwlagen van een constructie. De brutovloeroppervlakte wordt buitenmaats berekend.
Het bouwfysische gedeelte van de constructie dat feitelijk hersteld wordt door bouw-of aanpassingswerken, wordt niet meegenomen in de berekeningsbasis.
Met behoud van de toepassing van artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn de forfaits, vermeld in de eerste paragraaf, in de volgende gevallen niet van toepassing:
1° in geval van herstel bij financieel equivalent met betrekking tot illegale verbouwings- of uitbreidingswerken, voor die onderdelen van het gebouw die niet verbouwd of uitgebreid zijn;
2° in geval van herstel bij financieel equivalent met betrekking tot schendingen van de inplanting van constructies, voor die onderdelen die binnen de vergunde of vergund geachte inplanting liggen;
3° in geval van herstel bij financieel equivalent met betrekking schendingen inzake gebruik of schendingen inzake het vergunningsplichtig gewoonlijk gebruik van een grond, voor die onderdelen van het gebouw of de grond die legaal worden gebruikt.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a075ca19f779188ef35bd7cd (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§3. De forfaits, vermeld in paragraaf 1, worden vanaf 1 januari 2026, jaarlijks aangepast aan de evolutie van het cijfer van de gezondheidsindex, zoals bepaald in artikel 2, §1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, volgens de volgende formule: nieuw bedrag: basisbedrag x gezondheidsindex van de maand december die voorafgaat aan de maand januari waarin de aanpassing plaatsvindt/gezondheidsindex december 2026.
De bedragen die volgens de formule, vermeld in het eerste lid, berekend zijn, worden naar de hogere eenheid afgerond.
Bij het te betalen eindbedrag wordt ook altijd een detailopgave gedaan van de berekening en indexering.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-b782b6f8c60eb00038a84ba7 (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
ART 1. (vanaf 2026-04-01)
In dit hoofdstuk wordt verstaan onder controle: alle acties die door of namens de toezichthouders, vermeld in artikel 6, §2, van dit besluit, zijn ondernomen, met inbegrip van bezoeken ter plaatse, controle van emissies en toetsing van interne rapporten en opvolgingsdocumenten, toetsing van het eigen controlesysteem, toetsing van de gebruikte technieken en de adequaatheid van het milieubeheer van de installatie. De acties worden ondernomen om na te gaan of en te bevorderen dat installaties aan hun milieuvoorwaarden voldoen en om, als dat nodig is, hun milieueffect te monitoren.
```

### flemish-enforcement-framework-decree-2023-codex p-3b5f1c28ee6c54ada61db43e (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§2. Feitelijk herstel als vermeld in paragraaf 1, gebeurt door een volledige of gedeeltelijke terugkeer naar de referentietoestand, aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, of minstens een toestand die daaraan kennelijk gelijkwaardig is in het licht van de beschermde belangen. De Vlaamse Regering kan hiervoor nadere regels bepalen.
De overtreder kan niet worden verplicht tot feitelijk herstel in de mate waarin:
1° het niet realiseerbaar is;
2° het kennelijk onevenredig is met de in concreto vastgestelde publieke verliezen;
3° het kennelijk onevenredige schade toebrengt aan de belangen van de overtreder of derden.
```

### flemish-enforcement-framework-decree-2023-codex p-7476566b494b75eea4d0a9f3 (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§3. Herstel bij financieel equivalent als vermeld in paragraaf 1, gebeurt door een bedrag te betalen dat gelijk is aan de monetaire waardering van de publieke schade die feitelijk onhersteld zal blijven. De Vlaamse Regering kan hiervoor nadere regels bepalen, met inbegrip van het vaststellen van forfaitaire bedragen. In dat laatste geval past de rechtbank of de herstelinstantie de vastgestelde bedragen toe, tenzij een vermindering of vermeerdering noodzakelijk is om een kennelijke wanverhouding met de concrete publieke schade te voorkomen.
```

### flemish-enforcement-framework-decree-2023-codex p-0974e224fec88c0b4852769d (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§4. Naast het herstel van de publieke schade kunnen inperkende maatregelen worden opgelegd, wanneer en voor zolang dat nodig is om het bevolen herstel veilig te stellen.
```

### flemish-enforcement-framework-decree-2023-codex p-cf6e9af1e8ed514dacfd30c8 (context by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
Overtreders die hebben bijgedragen tot publieke schade door hun betrokkenheid bij het misdrijf, de inbreuk of de normschending, zijn hoofdelijk tot het herstel verplicht van deze publieke schade. Ze zijn verplicht inperkende maatregelen te nemen zodra het optreden van publieke verliezen of de toename daarvan waarschijnlijk is.
Overtreders dragen alle kosten die verbonden zijn aan het herstel of het vermijden van de publieke schade, met inbegrip van de kosten die gemaakt zijn door herstelinstanties om de vereiste herstel- of inperkende maatregelen te bepalen.
```

### flemish-enforcement-framework-decree-2023-codex p-1de62c97b0c9aced89b8ee8f (cited by lk-acc31cd1-b002-48c8-a606-c44544434ae8)

```text
§1. De publieke schade wordt integraal hersteld. Het herstel van publieke schade gebeurt feitelijk, of, in zoverre dit niet mogelijk is, bij financieel equivalent.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-207c26ea3e3e3718f4771a4e (context by lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565)

```text
ART 23. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 15 juli 2011 tot uitvoering van het decreet van 8 mei 2009 betreffende de diepe ondergrond en tot wijziging van diverse besluiten, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
11, § 4, eerste en tweede volzin | Tijdens de duur van de winningsvergunning voor koolwaterstoffen en de eerste vijf jaar na het beëindigen van de winning wordt het meetplan jaarlijks geactualiseerd, en daarna vijfjaarlijks. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
11, § 5, tweede lid | De resultaten van de metingen worden jaarlijks met een beveiligde zending aan de minister gerapporteerd.
14, § 1, eerste lid | De houder van een winningsvergunning voor koolwaterstoffen dient jaarlijks voor het einde van de derde maand na het aflopen van een winningsperiode per beveiligde zending een aangifte in bij de minister met daarin een opgave van de in de voorbije winningsperiode gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onverdeeld per type koolwaterstof.
14, § 1, tweede lid | De vergunninghouder noteert maandelijks de gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onderverdeeld per type koolwaterstof, in een daartoe bijgehouden register. Als hij daar om verzocht wordt, legt de vergunninghouder alle documenten en gegevens voor die nodig zijn om de juistheid van de aangegeven gewonnen hoeveelheid koolwaterstoffen te controleren.
14/38, § 4, eerste en tweede volzin | Tijdens de duur van de opsporingsvergunning voor aardwarmte wordt het meetplan tweejaarlijks geactualiseerd, en tijdens de duur van de winningsvergunning voor aardwarmte wordt het meetplan vijfjaarlijks geactualiseerd. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
14/38, § 5, tweede lid | De resultaten van de metingen worden jaarlijks aan de minister gerapporteerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7609550279961aa2042ad3d8 (cited by lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565)

```text
ART 25. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
98, eerste en derde lid | De exploitant van een ingedeelde inrichting of activiteit meldt met een beveiligde zending binnen twee maanden nadat een van de volgende gebeurtenissen zich heeft voorgedaan, aan de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014 : 1° het verval van de vergunning die de exploitatie van een ingedeelde inrichting of activiteit tot voorwerp heeft, vermeld in artikel 99 van het decreet van 25 april 2014; 2° de vrijwillige gedeeltelijke of gehele definitieve stopzetting van de exploitatie van een ingedeelde inrichting of activiteit. (…) De persoon die de melding verricht, gebruikt daarvoor : 1° het formulier, opgenomen in bijlage 20, die bij dit besluit is gevoegd; 2° de in het formulier, vermeld in punt 1°, aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-05e0f9ad7794dc95c4c05014 (context by lk-dfa51f10-9bd5-43f2-bc4b-2f1434426565)

```text
ART 26. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EG) Nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, § 1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
36, lid 1 | Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het mengsel voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
36, lid 2 | Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het mengsel in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
41, lid 4 | De registrant verstrekt de vereiste informatie binnen de vastgestelde termijn aan het Agentschap.
46, lid 2 | De registrant verstrekt de vereiste informatie binnen de vastgestelde termijn aan het Agentschap.
63, lid 3 | Alvorens te verwijzen naar een eerdere aanvraag overeenkomstig de leden 1 en 2 actualiseert de latere aanvrager zo nodig de informatie van de oorspronkelijke aanvraag.
```

### flemish-gipod-decree-2014 p-0c1b6cdf958fe2ecf13fcf13 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 2. Bij een evenement wordt in het GIPOD minstens een duidelijke beschrijving ingegeven van het evenement en van de evenementenzone, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-gipod-decree-2014 p-1f5ea6647be7806e4b7bd2a9 (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
De gemeente, of een natuurlijk persoon of rechtspersoon die de gemeente heeft aangewezen, geeft de hinder die de inname veroorzaakt in het GIPOD in als een geplande inname leidt tot minstens een van de volgende situaties:
1° er wordt een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers;
2° er wordt een deel van een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of het gebruik van tijdelijke verkeerslichten;
3° eenrichtingsverkeer wordt opgeheven of ingesteld;
4° een straat wordt afgesloten;
5° er wordt een omleiding ingesteld.
Bij hinder wordt minstens een duidelijke beschrijving ingegeven van de hinder en van de hinderzone waarin de hinder zich bevindt en ook van de gevolgen van de hinder, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
In het tweede lid wordt verstaan onder hinderzone: de plaats op de openbare weg waar de gevolgen van een inname zich voordoen.
De initiatiefnemer of een natuurlijk of rechtspersoon die de initiatiefnemer heeft aangewezen, dient de aanvraag tot een signalisatievergunning in met de vereiste gegevens conform artikel 8, § 5, en artikel 9, § 3.
```

### flemish-gipod-decree-2014 p-0d424b20f8ea420e5675c2cf (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Om samenwerkingsaanvragen van andere initiatiefnemers te kunnen ontvangen en beantwoorden, geeft elke initiatiefnemer in het GIPOD een samenwerkingszone in die minstens zijn bestaande werkingsgebied dekt. Die ingegeven zone bepaalt het gebied waarvoor de initiatiefnemer samenwerkingsaanvragen ontvangt.
De samenwerkingsaanvraag, vermeld in het eerste lid, kan bestaan uit een sleufsynergieaanvraag of een projectaanvraag.
```

### flemish-gipod-decree-2014 p-4ff74b44b45e4c0915ce7a94 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Dit decreet wordt aangehaald als: GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-decree-2014 p-99f3481021252dffe47169d6 (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
In dit decreet wordt verstaan onder:
1° agentschap: het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf, opgericht krachtens het decreet van 2 december 2022 houdende machtiging tot oprichting van het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf in de vorm van een naamloze vennootschap;
2° ...
2° /1 ...;
2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;
2° /2 ...;
2° /3 ...;
3° evenement: een geplande inname voor een gebeurtenis waarbij muziek, kunst, cultuur, sport, religie, wetenschap, een economische activiteit, of een combinatie daarvan centraal staat;
3° /0/1 evenementenzone: een zone die de plaats van de geplande inname aangeeft voor de organisatie van een evenement;
3° /1 ...;
4° Generiek Informatieplatform Openbaar Domein, hierna GIPOD te noemen: het elektronisch informatiesysteem voor de uitwisseling van informatie over innames en geplande hinder en voor de ontsluiting voor het grote publiek over innames, geplande hinder en omleidingen;
5° ...
5° /1 geschillencommissie: de geschillencommissie, vermeld in artikel 16/4;
5°/1/1 Gigabitinfrastructuurverordening: verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronischecommunicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (Gigabitinfrastructuurverordening);
5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;
5° /3 grondwerkzone: een zone, een adres, of de x/y-coördinaten die de plaats aangeven waar de openbare weg wordt opengebroken voor de uitvoering van grondwerken;
6° Grootschalig Referentie Bestand, hierna GRB te noemen: het databanksysteem, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand;
6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;
7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;
7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;
```

### flemish-gipod-decree-2014 p-6db8908ee5b05f887ebb5b51 (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
7° /0/2 jaartoelating signalisatie: een toelating op jaarbasis om signalisatie te plaatsen;
7° /1 kritieke nationale infrastructuur: de infrastructuur die als kritiek is aangeduid ter uitvoering van de wet van 1 juli 2011 betreffende de beveiliging en de bescherming van kritieke infrastructuren;
7° /2 ...;
8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;
8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;
8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;
8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg. De signalisatievergunning kan in voorkomend geval ook de werfzone of evenementenzone aanduiden;
8° /4 sleufsynergie: de registratie van een samenwerking tussen initiatiefnemers om nutswerken in dezelfde sleuf gecoördineerd uit te voeren;
8° /5 sleufsynergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een sleufsynergie;
9° synergie: de registratie van een samenwerking tussen initiatiefnemers om welbepaalde werken gecoördineerd uit te voeren;
10° synergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een synergie;
11° verplaatsingswerk: een grondwerk voor de verplaatsing of de heraanleg van nutsleidingen, dat veroorzaakt wordt door een ander grondwerk;
12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;
13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;
```

### flemish-gipod-decree-2014 p-c07249f3d02846aeb6bb196c (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Het GIPOD is het unieke uitwisselingsplatform dat de volgende doelstellingen heeft:
1° hinder door geplande innames op openbaar domein minimaliseren, in het bijzonder door de afstemming tussen grondwerken te faciliteren en conflicten tussen geplande innames te vermijden;
2° een overzicht bieden van de locatie en de initiatiefnemer van de geregistreerde innames op het openbaar domein;
3° de informatiestromen en administratieve processen die gerelateerd zijn aan innames op het openbaar domein optimaliseren en vereenvoudigen;
4° toegang geven tot informatie in het GIPOD aan de diensten die het algemeen belang behartigen zodat ze hun dienstverlening kunnen verzekeren;
5° het principe van unieke gegevensinzameling realiseren door data en systemen te linken.
Naast de doelstellingen, vermeld in het eerste lid, voert het GIPOD de doelstelling, vermeld in artikel 1, lid 1, van de Gigabitinfrastructuurverordening, uit.
```

### flemish-gipod-decree-2014 p-76e0ae58501d3e2733aef2a9 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 4. In deze paragraaf wordt verstaan onder jaarvergunning grondwerken: een vergunning op jaarbasis van de bevoegde overheid om bepaalde grondwerken uit te voeren.
Als de initiatiefnemer over een toelating of over een jaarvergunning grondwerken moet beschikken, of die grondwerken moet melden aan de domeinbeheerder, richt de initiatiefnemer of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, alle meldingen en de volgende aanvragen met de nodige documenten aan de domeinbeheerder via het GIPOD:
1° alle aanvragen tot toelating;
2° alle aanvragen voor een jaarvergunning grondwerken.
Als de gemeente bij een aanvraag of melding als vermeld in het tweede lid geen domeinbeheerder is, wordt de gemeente altijd op de hoogte gebracht van de voormelde aanvragen of meldingen via het GIPOD.
De domeinbeheerder verstuurt elk antwoord in het kader van de aanvraag, vermeld in het tweede lid, via het GIPOD.
De verplichtingen, vermeld in dit decreet, doen geen afbreuk aan de bepalingen uit toepasselijke sectorreglementering.
De Vlaamse Regering bepaalt:
1° welke minimale informatie over de aanvraag, melding of jaarvergunning grondwerken moet worden geregistreerd;
2° welke minimale informatie over het antwoord in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1c8c431b2d38c28b946ed7bd (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt.
De Vlaamse Regering bepaalt de volgende elementen voor de aanvraag, vermeld in het eerste lid, die via het e-loket van de gemeente of via het e-loket van GIPOD gebeurt:
1° de minimale informatie die moet worden geregistreerd over de aanvraag en het antwoord in het GIPOD;
2° de manier waarop de informatie, vermeld in punt 1°, in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1dcd9118e5e22edf62c2ff7a (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 1. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk in dat voldoet aan al de volgende voorwaarden:
1° het leidt tot hinder die veroorzaakt wordt door minstens een van de volgende situaties:
a) er wordt een rijstrook ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers;
b) een deel van een rijstrook wordt ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of tijdelijke verkeerslichten worden gebruikt;
c) er wordt eenrichtingsverkeer opgeheven of ingesteld;
d) er wordt een straat afgesloten;
e) er wordt een omleiding ingesteld;
2° het neemt meer dan een dag in beslag;
3° er is een signalisatievergunning voor nodig.
De Vlaamse Regering bepaalt de termijnen waarin de gegevens, vermeld in het eerste lid, in het GIPOD moeten worden ingegeven.
Ten vroegste twee jaar na de datum van de inwerkingtreding van dit artikel kan de Vlaamse Regering de verplichting, vermeld in het eerste lid, uitbreiden tot andere werken die hinder veroorzaken.
§1/1. De initiatiefnemer, of een natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk aan een fysieke infrastructuur als vermeld in artikel 2, 4), van de Gigabitinfrastructuur-verordening, dat groter is dan 50 m², in.
De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat werken die een beperkte oppervlakte en impact hebben of werken aan kritieke nationale of Vlaamse kritieke infrastructuur. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
19° verordening (EU) nr. 1179/2012 van de Commissie van 10 december 2012 tot vaststelling van criteria die bepalen wanneer kringloopglas overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
20° verordening (EU) nr. 715/2013 van de Commissie van 25 juli 2013 tot vaststelling van criteria die bepalen wanneer koperschroot overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
21° verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG;
22° verordening (EU) nr. 511/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende voor gebruikers bestemde nalevingsmaatregelen uit het Protocol van Nagoya inzake toegang tot genetische rijkdommen en de eerlijke en billijke verdeling van voordelen voortvloeiende uit hun gebruik in de Unie;
23° verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006;
24° verordening (EU) nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten;
25° verordening (EU) nr. 1357/2014 van de Commissie van 18 december 2014 ter vervanging van bijlage III bij Richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen;
26° verordening (EU) 2017/852 van het Europees Parlement en de Raad van 17 mei 2017 betreffende kwik, en tot intrekking van Verordening (EG) nr. 1102/2008;
27° uitvoeringsverordening (EU) 2018/2066 van de Commissie van 19 december 2018 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad en tot wijziging van Verordening (EU) nr. 601/2012 van de Commissie;
28° verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen;
29° gedelegeerde verordening (EU) 2019/1666 van de Commissie van 24 juni 2019 tot aanvulling van Verordening (EU) 2017/625 van het Europees Parlement en de Raad wat betreft de voorwaarden voor de monitoring van het vervoer en de aankomst van zendingen van bepaalde goederen van de grenscontrolepost van aankomst tot de inrichting op de plaats van bestemming in de Unie;
30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;
31° verordening (EU) 2024/590 van het Europees Parlement en de Raad van 7 februari 2024 betreffende stoffen die de ozonlaag afbreken, en tot intrekking van Verordening (EG) nr. 1005/2009;
32° verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
33° verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
34° verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
ART 24. (vanaf 2026-07-23)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 8766 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4cb2de3a3e14936a67e2471e (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.2.2.1/1, § 3 | Een aanvaardingsplichtconvenant is verbindend voor de partijen. Naargelang van wat bepaald is in de aanvaardingsplichtconvenant, is ze ook verbindend voor al de leden van de organisaties van ondernemingen die conform paragraaf 1, tweede lid, een mandaat hebben gegeven, tenzij een producent via een individueel aanvaardingsplichtplan of een andere aanvaardingsplichtconvenant aan zijn aanvaardingsplicht voldoet.
3.2.2.2, § 1, eerste lid | Alle documenten die in het kader van de uitvoering van een aanvaardingsplichtconvenant moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan.
3.2.2.2, § 2, eerste lid | In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4 | De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een beveiligde zending: 1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en ondernemingsnummer; 2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest; 3° het voorwerp van het goedgekeurde individuele aanvaardingsplichtplan; 4° de verbintenissen in het goedgekeurde individuele aanvaardingsplichtplan.
3.3.1, eerste lid, tweede zin | Elke individuele producent die gevat wordt door deze uitgebreide producentenverantwoordelijkheid moet toetreden tot een collectief plan.
3.3.2, eerste en tweede zin | Ter uitvoering van het collectieve plan stellen de producenten jaarlijks een actieplan op. Het actieplan wordt jaarlijks ingediend voor 1 oktober van het jaar voorafgaand aan het jaar waarop het actieplan betrekking heeft.
3.3.3, eerste lid | Het collectieve plan en het jaarlijks actieplan moeten ter goedkeuring worden voorgelegd aan de OVAM.
3.3.5 | Jaarlijks wordt voor 1 april gerapporteerd over de uitvoering van het collectieve plan gedurende het voorgaande kalenderjaar.
3.4.1.2, eerste lid | De sector van de uitgevers van gratis regionale pers: 1° stelt gratis stickers ter beschikking van de mensen die dat willen ter beperking van de verspreiding van ongewenst reclamedrukwerk en gratis regionale pers; 2° rapporteert aan de OVAM over het aantal verdeelde stickers en het gebruik van de stickers.
3.4.2.5, eerste lid | De voertuigproducenten verschaffen aan de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen binnen zes maanden nadat een nieuw voertuigtype in de handel is gebracht, alle demontage-informatie. In die informatie worden de verschillende voertuigonderdelen en -materialen en de plaats van alle gevaarlijke stoffen in de voertuigen aangegeven.
3.4.2.5, tweede lid | De producenten van voertuigonderdelen verschaffen op verzoek van de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, rekening houdend met de vertrouwelijkheid van commerciële en industriële gegevens, ook demontage-informatie, informatie over de opslag en informatie over het testen van onderdelen die opnieuw kunnen worden gebruikt.
3.4.3.4, eerste lid | De eindverkoper van banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, tweede lid | De tussenhandelaar in banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, derde lid | De producent van banden of de organisatie die hiervoor is aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM : 1° de totale hoeveelheid banden, uitgedrukt in kilogram, soorten en aantallen, die in het Vlaamse Gewest in omloop werd gebracht; 2° de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld; 3° de inrichtingen waar en de wijze waarop de ingezamelde afvalbanden werden verwerkt; 4° de totale hoeveelheid afvalbanden, uitgedrukt in kilogram, die: a) werd uitgesorteerd voor hergebruik; b) een nieuw loopvlak kreeg; c) werd gebruikt voor materiaalrecyclage; d) energetisch werd gevaloriseerd; 5° de totale hoeveelheden rubber, staal en textiel afkomstig van de recyclage van afvalbanden die gebruikt zijn, opgedeeld per toepassing.
3.4.4.7, derde lid | De doelstellingen, vermeld in het eerste en het tweede lid, gelden voor elk van de categorieën, vermeld in artikel 3.4.4.2, en worden jaarlijks gerapporteerd aan de OVAM voor 1 juli overeenkomstig artikel 3.4.4.12 en 5.2.5.4.
3.4.4.9 | De producenten van EEA zorgen ervoor, in het bijzonder met voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de verplichting om EEA selectief aan te bieden; 2° de voor hen beschikbare inzamelings- en recyclagesystemen; 3° hun rol bij de bevordering van hergebruik, recyclage en andere nuttige toepassing van afgedankte EEA; 4° de mogelijke gevolgen voor het milieu en de volksgezondheid van de aanwezigheid van gevaarlijke bestanddelen in EEA; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes.
3.4.4.10 | De producenten van EEA, of de organisatie die ze
[... 4420 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a2544eca13cd09b72fab724f (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.4.4.14 | De producenten van EEA of de organisatie die ze daarvoor hebben aangewezen, organiseren minimaal tweemaal per jaar een overleg met de verwerkers en hergebruikcentra met het oog op hergebruik en een betere recycleerbaarheid van de EEA.
3.4.5.5 | De producenten van batterijen en accu's zorgen ervoor, in het bijzonder door middel van voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de potentiële effecten van in batterijen en accu's gebruikte stoffen op het milieu en de menselijke gezondheid; 2° de wenselijkheid dat afgedankte batterijen en accu's niet als ongesorteerd huishoudelijk en vergelijkbaar afval worden weggegooid, en dat wordt deelgenomen aan de gescheiden inzameling ervan, om de verwerking en recycling te vergemakkelijken; 3° de voor hen beschikbare inzamelings- en recyclingsystemen; 4° hun rol bij de recycling van afgedankte batterijen en accu's; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes en van de chemische symbolen Hg, Cd en Pb.
3.4.5.5/1, eerste lid | De producenten van batterijen en accu's worden eenmalig geregistreerd en krijgen bij registratie een registratienummer toegekend. Voor de registratie stellen de producenten de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent en, in voorkomend geval, de commerciële benamingen waaronder hij zijn activiteiten ontplooit; 2° de adres(sen) van de producent: postcode en plaats, straatnaam en huisnummer, land, URL en telefoonnummer, alsook, in voorkomend geval, de contactpersoon, het fax en het e-mailadres van de producent; 3° de vermelding van het type batterijen of accu's dat door de producent op de markt wordt gebracht: draagbare batterijen en accu's, industriële batterijen en accu's of autobatterijen en -accu's; 4° de informatie over de wijze waarop de producent zijn verantwoordelijkheden nakomt: met een individuele of een collectieve regeling; 5° de datum van de registratieaanvraag; 6° de nationale identificatiecode van de producent, inclusief Europees belastingnummer of nationaal belastingnummer van de producent (facultatief); 7° de verklaring dat de verstrekte informatie waarheidsgetrouw is.
3.4.5.5/1, tweede lid | Bij wijziging van de geregistreerde gegevens moeten de producenten van batterijen en accu's de OVAM of de organisatie die is aangewezen voor de uitvoering van de registratie, daarvan uiterlijk een maand na de wijziging op de hoogte brengen. Als producenten niet langer actief zijn, moeten ze zich uitschrijven uit het register met een kennisgeving aan de OVAM of aan de organisatie die is aangewezen om van de registratie uit te voeren.
3.4.5.6 | De producenten van batterijen en accu's of de organisatie die zij hiervoor hebben aangeduid, stellen voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid batterijen en accu's, uitgedrukt in kilogram, die in het Vlaamse Gewest op de markt werd gebracht, opgesplitst in de categorieën draagbare, industriële en autobatterijen en -accu's en de volgende soorten: a) zink-bruinsteenbatterijen en -accu's; b) alkali-mangaanbatterijen en -accu's; c) zilveroxidebatterijen en -accu's; d) zink-luchtbatterijen en -accu's; e) primaire lithiumbatterijen en -accu's; f) nikkel-cadmiumbatterijen en -accu's; g) loodhoudende batterijen en -accu's; h) nikkelmetaalhydride batterijen en -accu's; i) herlaadbare lithiumbatterijen en -accu's; j) overige batterijen en -accu's; 2° de totale hoeveelheid afgedankte batterijen en accu's, uitgedrukt in kilogram, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld, opgesplitst in de volgende soorten: a) afgedankte knoopcellen; b) afgedankte alkali-mangaan- en zink-bruinsteenbatterijen en -accu's en andere vergelijkbare afgedankte batterijen en accu's; c) afgedankte primaire lithiumbatterijen en -accu's; d) afgedankte nikkel-cadmiumbatterijen en -accu's; e) afgedankte loodbatterijen en accu's; f) afgedankte nikkel-metaalhydridebatterijen en -accu's; g) afgedankte herlaadbare lithiumbatterijen en -accu's; h) andere afgedankte batterijen en accu's. i) het inzamelpercentage voor draagbare batterijen en accu's, met vermelding van de berekeningswijze en de wijze waarop de benodigde gegevens voor de berekening van het inzamelpercentage zijn verkregen; 3° de inrichtingen en de wijze waarop de ingezamelde batterijen en accu's werden verwerkt of werden voorbereid voor hergebruik of opnieuw werden gebruikt als batterij of accu in eenzelfde of een andere toepassing; 4° het gehaalde recyclageniveau voor loodzuurbatterijen en accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's : hoeveelheid ingezamelde batterijen waarop recycling is toegepast; 5° het recyclagepercentage voor loodzuurbatterijen en -accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's, berekend overeenkomstig Verordening (EG) 493/2012 van 11 juni 2012 houdende nadere bepalingen voor de berekening van de recyclingrendementen van de recyclingprocessen van afgedankte batterijen en accu's overeenkomstig Richtlijn 2006/66/EG van het Europees Parlement en de Raad; 6° een overzicht van de acties voor preventie en de acties om gebruikte batterijen in eenzelfde of andere toepassing opnieuw op de markt te brengen.
3.4.6.4, eerste lid | De eindverkoper en de tussenhandelaar van olie of de organisatie die hiervoor is aangeduid, bezorgen de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.6.4, tweede lid | De producent van olie of de organisatie die hij hiervoor heeft aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid 
[... 9828 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f4ff264ea5735b07ab2361b (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
[... 6130 characters before]
teit tussen het centrale systeem voor de elektronische indiening en uitwisseling van informatie en documenten met betrekking tot de overbrenging van afvalstoffen en andere systemen of software, evenals andere technische en organisatorische vereisten die nodig zijn voor de praktische uitvoering van dergelijke elektronische indiening en uitwisseling van informatie en documenten. Wanneer de kennisgever geen zetel heeft in het land waar de afvalstoffen vertrekken, verloopt de indiening van een kennisgevingsdossier, de uitwisseling van informatie voor overbrengingen die vallen onder de voorafgaande schriftelijke kennisgeving en toestemming en het invullen van de vervoersdocumenten, vermeld in artikel 4 van verordening (EU) 2024/1157, via de systemen die de Europese Commissie aanbiedt. Voor overbrengingen die vallen onder de algemene informatieverplichtingen, vermeld in artikel 4 van verordening (EU) 2024/1157, wordt de informatie uitgewisseld via de systemen die de Europese Commissie aanbiedt.
7.1.3, eerste lid | Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM: 1° de inzamelaar, afvalstoffenhandelaar of -makelaar; 2° de inrichtingen voor het verwerken van afvalstoffen; 3° de afvalstoffenproducenten van bedrijfsafvalstoffen; 4° de gemeenten en de verenigingen van gemeenten, belast met afvalstoffenbeheer; 5° de grondstoffenproducent; 6° de grondstoffengebruiker.
7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
7.3.1.2, § 2 | De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald. De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, afvalstoffeninzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
7.3.1.2, § 3 | De verslaggeving heeft betrekking op alle geproduceerde grondstoffen. De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-5997df877459836bd079ce46 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
7.3.1.3 | De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier "Identificatiegegevens" en, het deelformulier "Afvalstoffenmelding voor producenten" van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd. De verslaggeving over de productie van grondstoffen kan gebeuren via het webloket van het integrale milieujaarverslag voor de datum die wordt bepaald in artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag.
7.3.2.1 | De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, melden driemaandelijks aan de OVAM gegevens over de door hen of in hun opdracht ingezamelde huishoudelijke afvalstoffen en daarmee vergelijkbare bedrijfsafvalstoffen en de inzameling van huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, kunnen de uitvoering van die meldingen geheel of gedeeltelijk delegeren aan andere instanties. Ze brengen de OVAM voor het begin van elk kwartaal op de hoogte van de wijzigingen in die delegaties. Ze blijven wel verantwoordelijk voor de correcte en tijdige melding van de gegevens. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gedaan worden op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.2.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.2.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het afvalstoffenregister van de afvalstoffen die de gemeente ingezameld heeft of die in opdracht van de gemeente ingezameld zijn, vermeld in artikel 7.2.1.3, en kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, van het ingezamelde huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.2.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de inzamelwijze, de verwerkingswijze en de bestemming van de afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de afvalstoffen zijn ingezameld, en, als dat van toepassing is, de identificatie van de inzamelaar, afvalstoffenhandelaar of makelaar.
7.3.3.1 | De geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de andere afvalstoffen dan huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare afvalstoffen die ze in het Vlaamse Gewest ingezameld hebben. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen van afvalstoffen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.3.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.3.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit de afvalstoffenregisters, vermeld in artikel 7.2.1.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.3.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de geregistreerde vervoerder, de verwerkingswijze en de bestemming van de ingezamelde afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding en de periode waarin de afvalstoffen zijn ingezameld.
7.3.4.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de door hen geproduceerde grondstoffen. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van de geproduceerde grondstoffen die afgevoerd werden in een hierboven gespecificeerd kwartaal moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.4.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.5.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het materialenregister, vermeld in artikel 7.2.2.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.5.1, hebben betrekking op de aard, de hoeveelheid, de toepassingswijze en de bestemming van de geproduceerde grondstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de grondstoffen afgevoerd werden, en, als dat
[... 2555 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ae9918abe3a303bb68aa618a (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
Art. 23. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 15 juli 2011 tot uitvoering van het decreet van 8 mei 2009 betreffende de diepe ondergrond en tot wijziging van diverse besluiten, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
11, § 4, eerste en tweede volzin | Tijdens de duur van de winningsvergunning voor koolwaterstoffen en de eerste vijf jaar na het beëindigen van de winning wordt het meetplan jaarlijks geactualiseerd, en daarna vijfjaarlijks. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
11, § 5, tweede lid | De resultaten van de metingen worden jaarlijks met een beveiligde zending aan de minister gerapporteerd.
14, § 1, eerste lid | De houder van een winningsvergunning voor koolwaterstoffen dient jaarlijks voor het einde van de derde maand na het aflopen van een winningsperiode per beveiligde zending een aangifte in bij de minister met daarin een opgave van de in de voorbije winningsperiode gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onverdeeld per type koolwaterstof.
14, § 1, tweede lid | De vergunninghouder noteert maandelijks de gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onderverdeeld per type koolwaterstof, in een daartoe bijgehouden register. Als hij daar om verzocht wordt, legt de vergunninghouder alle documenten en gegevens voor die nodig zijn om de juistheid van de aangegeven gewonnen hoeveelheid koolwaterstoffen te controleren.
14/38, § 4, eerste en tweede volzin | Tijdens de duur van de opsporingsvergunning voor aardwarmte wordt het meetplan tweejaarlijks geactualiseerd, en tijdens de duur van de winningsvergunning voor aardwarmte wordt het meetplan vijfjaarlijks geactualiseerd. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
14/38, § 5, tweede lid | De resultaten van de metingen worden jaarlijks aan de minister gerapporteerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-b3f67cdee910d8691a07e614 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 9196 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-39779a8500c38b2897914121 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.2.2.2, § 1, eerste lid | Alle documenten die in het kader van de uitvoering van een aanvaardingsplichtconvenant moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan.
3.2.2.2, § 2, eerste lid | In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4 | De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een beveiligde zending: 1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en ondernemingsnummer; 2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest; 3° het voorwerp van het goedgekeurde individuele aanvaardingsplichtplan; 4° de verbintenissen in het goedgekeurde individuele aanvaardingsplichtplan.
3.3.1, eerste lid, tweede zin | Elke individuele producent die gevat wordt door deze uitgebreide producentenverantwoordelijkheid moet toetreden tot een collectief plan.
3.3.2, eerste en tweede zin | Ter uitvoering van het collectieve plan stellen de producenten jaarlijks een actieplan op. Het actieplan wordt jaarlijks ingediend voor 1 oktober van het jaar voorafgaand aan het jaar waarop het actieplan betrekking heeft.
3.3.3, eerste lid | Het collectieve plan en het jaarlijks actieplan moeten ter goedkeuring worden voorgelegd aan de OVAM.
3.3.5 | Jaarlijks wordt voor 1 april gerapporteerd over de uitvoering van het collectieve plan gedurende het voorgaande kalenderjaar.
3.4.1.2, eerste lid | De sector van de uitgevers van gratis regionale pers: 1° stelt gratis stickers ter beschikking van de mensen die dat willen ter beperking van de verspreiding van ongewenst reclamedrukwerk en gratis regionale pers; 2° rapporteert aan de OVAM over het aantal verdeelde stickers en het gebruik van de stickers.
3.4.2.5, eerste lid | De voertuigproducenten verschaffen aan de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen binnen zes maanden nadat een nieuw voertuigtype in de handel is gebracht, alle demontage-informatie. In die informatie worden de verschillende voertuigonderdelen en -materialen en de plaats van alle gevaarlijke stoffen in de voertuigen aangegeven.
3.4.2.5, tweede lid | De producenten van voertuigonderdelen verschaffen op verzoek van de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, rekening houdend met de vertrouwelijkheid van commerciële en industriële gegevens, ook demontage-informatie, informatie over de opslag en informatie over het testen van onderdelen die opnieuw kunnen worden gebruikt.
3.4.3.4, eerste lid | De eindverkoper van banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, tweede lid | De tussenhandelaar in banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, derde lid | De producent van banden of de organisatie die hiervoor is aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM : 1° de totale hoeveelheid banden, uitgedrukt in kilogram, soorten en aantallen, die in het Vlaamse Gewest in omloop werd gebracht; 2° de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld; 3° de inrichtingen waar en de wijze waarop de ingezamelde afvalbanden werden verwerkt; 4° de totale hoeveelheid afvalbanden, uitgedrukt in kilogram, die: a) werd uitgesorteerd voor hergebruik; b) een nieuw loopvlak kreeg; c) werd gebruikt voor materiaalrecyclage; d) energetisch werd gevaloriseerd; 5° de totale hoeveelheden rubber, staal en textiel afkomstig van de recyclage van afvalbanden die gebruikt zijn, opgedeeld per toepassing.
3.4.4.7, derde lid | De doelstellingen, vermeld in het eerste en het tweede lid, gelden voor elk van de categorieën, vermeld in artikel 3.4.4.2, en worden jaarlijks gerapporteerd aan de OVAM voor 1 juli overeenkomstig artikel 3.4.4.12 en 5.2.5.4.
3.4.4.9 | De producenten van EEA zorgen ervoor, in het bijzonder met voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de verplichting om EEA selectief aan te bieden; 2° de voor hen beschikbare inzamelings- en recyclagesystemen; 3° hun rol bij de bevordering van hergebruik, recyclage en andere nuttige toepassing van afgedankte EEA; 4° de mogelijke gevolgen voor het milieu en de volksgezondheid van de aanwezigheid van gevaarlijke bestanddelen in EEA; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes.
3.4.4.10 | De producenten van EEA, of de organisatie die ze daarvoor hebben aangewezen, registreren zich. Daarvoor stellen ze de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent of gevolmachtigde, het postnummer en de plaats, de straatnaam en het nummer, het land, het telefoon- en faxnummer, het e-mailadres en de voor- en achternaam van een contactpersoon. In geval van een gevolmachtigde als vermeld in a
[... 4236 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2d464084862f2c296fc92d1b (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.4.5.5 | De producenten van batterijen en accu's zorgen ervoor, in het bijzonder door middel van voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de potentiële effecten van in batterijen en accu's gebruikte stoffen op het milieu en de menselijke gezondheid; 2° de wenselijkheid dat afgedankte batterijen en accu's niet als ongesorteerd huishoudelijk en vergelijkbaar afval worden weggegooid, en dat wordt deelgenomen aan de gescheiden inzameling ervan, om de verwerking en recycling te vergemakkelijken; 3° de voor hen beschikbare inzamelings- en recyclingsystemen; 4° hun rol bij de recycling van afgedankte batterijen en accu's; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes en van de chemische symbolen Hg, Cd en Pb.
3.4.5.5/1, eerste lid | De producenten van batterijen en accu's worden eenmalig geregistreerd en krijgen bij registratie een registratienummer toegekend. Voor de registratie stellen de producenten de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent en, in voorkomend geval, de commerciële benamingen waaronder hij zijn activiteiten ontplooit; 2° de adres(sen) van de producent: postcode en plaats, straatnaam en huisnummer, land, URL en telefoonnummer, alsook, in voorkomend geval, de contactpersoon, het fax en het e-mailadres van de producent; 3° de vermelding van het type batterijen of accu's dat door de producent op de markt wordt gebracht: draagbare batterijen en accu's, industriële batterijen en accu's of autobatterijen en -accu's; 4° de informatie over de wijze waarop de producent zijn verantwoordelijkheden nakomt: met een individuele of een collectieve regeling; 5° de datum van de registratieaanvraag; 6° de nationale identificatiecode van de producent, inclusief Europees belastingnummer of nationaal belastingnummer van de producent (facultatief); 7° de verklaring dat de verstrekte informatie waarheidsgetrouw is.
3.4.5.5/1, tweede lid | Bij wijziging van de geregistreerde gegevens moeten de producenten van batterijen en accu's de OVAM of de organisatie die is aangewezen voor de uitvoering van de registratie, daarvan uiterlijk een maand na de wijziging op de hoogte brengen. Als producenten niet langer actief zijn, moeten ze zich uitschrijven uit het register met een kennisgeving aan de OVAM of aan de organisatie die is aangewezen om van de registratie uit te voeren.
3.4.5.6 | De producenten van batterijen en accu's of de organisatie die zij hiervoor hebben aangeduid, stellen voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid batterijen en accu's, uitgedrukt in kilogram, die in het Vlaamse Gewest op de markt werd gebracht, opgesplitst in de categorieën draagbare, industriële en autobatterijen en -accu's en de volgende soorten: a) zink-bruinsteenbatterijen en -accu's; b) alkali-mangaanbatterijen en -accu's; c) zilveroxidebatterijen en -accu's; d) zink-luchtbatterijen en -accu's; e) primaire lithiumbatterijen en -accu's; f) nikkel-cadmiumbatterijen en -accu's; g) loodhoudende batterijen en -accu's; h) nikkelmetaalhydride batterijen en -accu's; i) herlaadbare lithiumbatterijen en -accu's; j) overige batterijen en -accu's; 2° de totale hoeveelheid afgedankte batterijen en accu's, uitgedrukt in kilogram, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld, opgesplitst in de volgende soorten: a) afgedankte knoopcellen; b) afgedankte alkali-mangaan- en zink-bruinsteenbatterijen en -accu's en andere vergelijkbare afgedankte batterijen en accu's; c) afgedankte primaire lithiumbatterijen en -accu's; d) afgedankte nikkel-cadmiumbatterijen en -accu's; e) afgedankte loodbatterijen en accu's; f) afgedankte nikkel-metaalhydridebatterijen en -accu's; g) afgedankte herlaadbare lithiumbatterijen en -accu's; h) andere afgedankte batterijen en accu's. i) het inzamelpercentage voor draagbare batterijen en accu's, met vermelding van de berekeningswijze en de wijze waarop de benodigde gegevens voor de berekening van het inzamelpercentage zijn verkregen; 3° de inrichtingen en de wijze waarop de ingezamelde batterijen en accu's werden verwerkt of werden voorbereid voor hergebruik of opnieuw werden gebruikt als batterij of accu in eenzelfde of een andere toepassing; 4° het gehaalde recyclageniveau voor loodzuurbatterijen en accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's : hoeveelheid ingezamelde batterijen waarop recycling is toegepast; 5° het recyclagepercentage voor loodzuurbatterijen en -accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's, berekend overeenkomstig Verordening (EG) 493/2012 van 11 juni 2012 houdende nadere bepalingen voor de berekening van de recyclingrendementen van de recyclingprocessen van afgedankte batterijen en accu's overeenkomstig Richtlijn 2006/66/EG van het Europees Parlement en de Raad; 6° een overzicht van de acties voor preventie en de acties om gebruikte batterijen in eenzelfde of andere toepassing opnieuw op de markt te brengen.
3.4.6.4, eerste lid | De eindverkoper en de tussenhandelaar van olie of de organisatie die hiervoor is aangeduid, bezorgen de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.6.4, tweede lid | De producent van olie of de organisatie die hij hiervoor heeft aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid olie, uitgedrukt in liter, die in het Vlaamse Gewest op de markt is gebracht; 2° de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld. Hij geeft daarbij op een gemotiv
[... 10251 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-eca84831ece0a920659eb2c4 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
[... 4710 characters before]
iginele vervoersdocument en het originele attest van de bankgarantie, de borgsom of de gelijkwaardige verzekering per post naar de OVAM en laadt de andere bijlagen bij het kennisgevingsformulier op in het webloket. De kennisgever voegt dan geen afschrift en geen extra exemplaar voor elk doorvoerland toe. Elke informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via het webloket; 3° de kennisgever kan, als hij akkoord gaat met de digitale indiening en behandeling van zijn dossier, gebruikmaken van het webloket dat de OVAM via haar website aanbiedt. Het kennisgevingsdocument, het transportdocument, een door de financiële instelling digitaal ondertekende bankgarantie, borgsom of gelijkwaardige verzekering en de nodige bijlagen kunnen dan via het webloket bij de OVAM worden ingediend. Elke informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via het webloket.
7.1.3, eerste lid | Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM: 1° de inzamelaar, afvalstoffenhandelaar of -makelaar; 2° de inrichtingen voor het verwerken van afvalstoffen; 3° de afvalstoffenproducenten van bedrijfsafvalstoffen; 4° de gemeenten en de verenigingen van gemeenten, belast met afvalstoffenbeheer; 5° de grondstoffenproducent; 6° de grondstoffengebruiker.
7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
7.3.1.2, § 2 | De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald. De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, afvalstoffeninzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
7.3.1.2, § 3 | De verslaggeving heeft betrekking op alle geproduceerde grondstoffen. De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
7.3.1.3 | De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier "Identificatiegegevens" en, het deelformulier "Afvalstoffenmelding voor producenten" van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd. De verslaggeving 
[... 258 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-57adbe842b691d31d3ebb11a (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
7.3.2.1 | De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, melden driemaandelijks aan de OVAM gegevens over de door hen of in hun opdracht ingezamelde huishoudelijke afvalstoffen en daarmee vergelijkbare bedrijfsafvalstoffen en de inzameling van huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, kunnen de uitvoering van die meldingen geheel of gedeeltelijk delegeren aan andere instanties. Ze brengen de OVAM voor het begin van elk kwartaal op de hoogte van de wijzigingen in die delegaties. Ze blijven wel verantwoordelijk voor de correcte en tijdige melding van de gegevens. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gedaan worden op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.2.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.2.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het afvalstoffenregister van de afvalstoffen die de gemeente ingezameld heeft of die in opdracht van de gemeente ingezameld zijn, vermeld in artikel 7.2.1.3, en kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, van het ingezamelde huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.2.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de inzamelwijze, de verwerkingswijze en de bestemming van de afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de afvalstoffen zijn ingezameld, en, als dat van toepassing is, de identificatie van de inzamelaar, afvalstoffenhandelaar of makelaar.
7.3.3.1 | De geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de andere afvalstoffen dan huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare afvalstoffen die ze in het Vlaamse Gewest ingezameld hebben. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen van afvalstoffen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.3.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.3.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit de afvalstoffenregisters, vermeld in artikel 7.2.1.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.3.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de geregistreerde vervoerder, de verwerkingswijze en de bestemming van de ingezamelde afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding en de periode waarin de afvalstoffen zijn ingezameld.
7.3.4.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de door hen geproduceerde grondstoffen. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van de geproduceerde grondstoffen die afgevoerd werden in een hierboven gespecificeerd kwartaal moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.4.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.5.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het materialenregister, vermeld in artikel 7.2.2.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.5.1, hebben betrekking op de aard, de hoeveelheid, de toepassingswijze en de bestemming van de geproduceerde grondstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de grondstoffen afgevoerd werden, en, als dat van toepassing is, de identificatie van de gebruiker van de grondstoffen.
7.4.2, § 1 | De grondstoffengebruikers die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid, brengen respectievelijk verslag uit over de in het vorige kalenderjaar gebruikte grondstoffen.
7.4.2, § 3 | De verslaggeving heeft betrekking op alle gebruikte grondstoffen die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid. De verslaggeving bevat de jaartotalen uit het inkomende materialenregister, vermeld in artikel 7.2.2.3. Voor grondstoffen die in aard, samenstelling, toepassingswijze of plaats van herkomst (binnen België het gewest, buiten België het land) verschillen, moeten afzonderlijke totalen worden ingevuld.
7.5.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan
[... 1708 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-vlarema-2012 p-2f2263cf8b0863d7091434ac (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De registers, opgemaakt overeenkomstig artikel 7.2.1.1, 7.2.1.2, 7.2.1.3, 7.2.1.4, 7.2.2.2 en 7.2.2.3, worden gedurende vijf jaar door de registerplichtige actor bijgehouden. Het register ligt ter inzage op de exploitatiezetel en, voor binnenschippers, op het schip.
```

### flemish-vlarema-2012 p-887ef9ee5f3af76f8174bb5e (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen.
De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is.
De OVAM publiceert samen met de lijst de statistische verantwoording voor de samenstelling ervan op haar website.
```

### flemish-vlarema-2012 p-5ce9bb5596f7135d25bb54a3 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De beroepen, vermeld in artikel 55 van het Materialendecreet, moeten ingesteld worden bij de minister.
De adviescommissie, vermeld in artikel 55 van het Materialendecreet, bestaat uit :
1° een voorzitter, aangesteld in onderling overleg tussen de Vlaamse minister, bevoegd voor de financiën en de begrotingen en de minister;
2° twee ambtenaren als effectieve leden en twee ambtenaren van de Vlaamse overheid als plaatsvervangende leden, aangesteld door de minister;
3° twee ambtenaren van de Vlaamse overheid als effectieve leden en twee ambtenaren als plaatsvervangende leden, aangesteld door de Vlaamse minister, bevoegd voor de financiën en de begrotingen.
De adviescommissie hoort de OVAM of de heffingsplichtige op eigen verzoek of op verzoek van de OVAM en de heffingsplichtige.
De minister kan nadere regels bepalen voor de werking van de adviescommissie.
```


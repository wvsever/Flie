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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c

- inputSha256: `a2046668c5a8adf5d00f2c2ba84589ab7f534924cbe713558c5d1689fda3270e`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-renovation-obligation/p-e8925d7d1da59dd9e835164c (context), flemish-nonresidential-renovation-obligation/p-9e9906b1789bf3262c1b895f (cited), flemish-nonresidential-renovation-obligation/p-ed14a6eac1d42ff9215f7963 (cited), flemish-nonresidential-renovation-obligation/p-d0c55c26db7aed05cd9b23a3 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (context), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (cited), flemish-energy-decree-2009/p-16da8dfe6a2187ba8f4ebe7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c","kind":"obligation","title":"VEKA non-residential guidance page (not law) on the mention duties after a transfer: it says that whoever transfers in full ownership by notarial deed a non-residential building with label F or worse, or creates or transfers a building right or long lease on it, must mention the renovation obligation in the related advertising, and that where a renovation obligation applies it must also be mentioned in the private agreement and the authentic deed; the binding Energiedecreet art. 11.2/2.1, § 2 (version from 1 September 2026) has no label condition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-9e9906b1789bf3262c1b895f","quote":"Iedereen die een niet-residentieel gebouw met een slecht label (F of slechter) in volle eigendom notarieel overdraagt of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"Als er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid."}],"actor":{"text":"Transferors of non-residential buildings and those drawing up the private agreement and the authentic deed, as the page describes them.","evidenceIds":["e1","e2"]},"action":{"text":"According to the page: for a non-residential building with label F or worse, mention in the related advertising that a renovation obligation rests on the building; where a renovation obligation applies, mention it in the private agreement and the authentic deed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Binding text: the advertising mention applies to every sale, exchange, gift or contribution to a legal person in full ownership of a residential or non-residential building (unit) and every creation or transfer of a building right or long lease on it; the private-agreement and authentic-deed mentions apply to those transactions; none is limited by label.","evidenceIds":["e3","e4","e5"]}],"limitations":["flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument; it cannot change what the law requires, and its snapshot date was not verified. The page's limitation to label F or worse is its own wording and must not be read as narrowing the decree.","The binding duties are held as separate records: lk-d8bb8f66-057f-4f1a-a67f-f0c4cd3e5171 (advertising), lk-4c18fbe1-300a-40b7-a59f-87df4672f489 (private agreement) and lk-d22ccca8-cf49-43d4-b073-6b73af54f764 (authentic deed). The residential page's corresponding reading (labels E or F) is in lk-489c04b5-e517-4cd7-a846-e29697b65566.","LR5 improvement 2026-12-24: split from the compound record lk-f5315db3-619f-4536-af95-9863d78ce906 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found a fine rule, the mention duties and a shell-lease rule in one record, with guidance given as the rule; this record states the non-residential page's reading of the mention duties. The fine is held in lk-c5af2f61-6be1-4376-878e-21772141d5a0 and lk-2d802860-702a-4e76-97a7-696803d08197. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f5315db3-619f-4536-af95-9863d78ce906","evidenceIds":["e1","e2"],"note":"Atomic successor: the page's reading of the mention duties"}]}
```

## lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1

- inputSha256: `97aba2cc9516bad942750766a7da5607d478e453cfe473b984b16b0c2dc2927c`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-3db2f3bea7950706818ca601 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e2c4b16bdbb1d0b19149b207 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-10b8243bc8adc8a568eddf2f (context), flemish-energy-climate-various-provisions-2025-12-12/p-412f0cfa0361c261b7747c90 (context), flemish-energy-climate-various-provisions-2025-12-12/p-c6146a625fbc8f95b7f3276e (cited), flemish-energy-climate-various-provisions-2025-12-12/p-3649e5a3643069d6701ceae3 (context), flemish-energy-climate-various-provisions-2025-12-12/p-902f3088e94cc27478f0cb8b (context), flemish-energy-climate-various-provisions-2025-12-12/p-ced61f41d11da736d8c134f2 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-d6c9fb9c84451909f2ffbd1f (context), flemish-energy-climate-various-provisions-2025-12-12/p-b151dc99fd85a1b9b88c7b0a (cited), flemish-energy-climate-various-provisions-2025-12-12/p-0ef0c185302b71c5bf0b43fa (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1","kind":"amendment","title":"Flemish single-desk premiums decree of 4 February 2022, art. 17 (in force from 1 July 2022): added to Energiebesluit art. 6.4.1/3 that its premium is requested within twelve months after the date of the EPC at construction and only once per dwelling or housing unit; art. 6.4.1/3 was repealed from 1 January 2026 by art. 39 of the decision of 12 December 2025, which keeps the article as in force on 31 December 2025 for applications filed before 1 January 2026 (historical rule)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e2c4b16bdbb1d0b19149b207","quote":"Art. 17. Aan artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013, 27 november 2015 en 15 juli 2016, wordt een vijfde lid toegevoegd dat luidt als volgt:\n\"De aanvraag van de premie wordt ingediend binnen twaalf maanden na de datum van het energieprestatiecertificaat bij de bouw. De premie kan per woning of wooneenheid slechts één keer worden aangevraagd.\"."},{"id":"e2","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-c6146a625fbc8f95b7f3276e","quote":"Artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt opgeheven."},{"id":"e3","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-ced61f41d11da736d8c134f2","quote":"Artikel 6.4.1/3 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2025, blijft van toepassing op aanvragen die voor 1 januari 2026 zijn ingediend."},{"id":"e4","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-b151dc99fd85a1b9b88c7b0a","quote":"Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Applicants for the Energiebesluit art. 6.4.1/3 premium whose application was filed before 1 January 2026.","evidenceIds":["e1","e3"]},"action":{"text":"Art. 17 added the twelve-month request deadline after the EPC at construction and the once-per-dwelling limit; since 1 January 2026 the article is repealed and survives only for applications filed before that date.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Art. 17 entered into force on 1 July 2022 (art. 50, 2°); the repeal by art. 39 of the decision of 12 December 2025 took effect on 1 January 2026 (art. 95).","evidenceIds":["e8","e2","e4"]}],"timing":[{"text":"Twelve months after the date of the EPC at construction, for applications filed before 1 January 2026; no new applications under art. 6.4.1/3 from 1 January 2026.","evidenceIds":["e1","e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, LEGISLATION; SHA-256 45e5fcbe…); the passages carry no version dates. Under its art. 50, 2° the decree entered into force on 1 July 2022 except arts. 11, 21, 37 to 42 and 49, which do not include this article. The current Energiebesluit text was read in flemish-energy-decree-2010 (Codex Vlaanderen) and the Codex text valid on 7 January 2027.","The archived Energiebesluit shows art. 6.4.1/3 without text ('...') from 1 January 2026, and the Codex text valid on 7 January 2027 also shows no text for it. The content of the premium itself was not read.","LR5 improvement 2026-12-24: split from the compound record lk-ebb0a008-8d96-4223-866c-79e67f86cb91 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found four independently amendable rules, two no longer in force, stated as current in one record; this record states the art. 6.4.1/3 request deadline inserted by art. 17, now historical. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","evidenceIds":["e1"],"note":"Atomic successor: art. 17 (Energiebesluit art. 6.4.1/3, repealed from 1 January 2026)"}]}
```

## lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65

- inputSha256: `f9f44e9d55f046752f72882c20653ba6325c8bd5ec32f3aa4c5763a72edb3bd7`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-21339a0f505b75968765ccb6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-98d317152e7839fe62291aa9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6f5ed7b4cbfc92756f8c29b4 (context), flemish-energy-decree-2010/p-ed8d4c715800e41c9c370ed8 (context), flemish-energy-decree-2010/p-b5346c4a2ca5b12fada143bb (cited), flemish-energy-decree-2010/p-1f77c33cd819a729c5efa8d8 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65","kind":"amendment","title":"Flemish single-desk premiums decree of 4 February 2022, art. 33 (in force from 1 July 2022): reinstated Energiebesluit art. 12.3.8, by which, in derogation from art. 6.4.1/6, § 5, premiums applied for before 1 January 2023 could be paid for invoices dated in the 27 months before the application date; the archived Energiebesluit shows art. 12.3.8 without text from 1 July 2025 (historical rule)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-98d317152e7839fe62291aa9","quote":"Art. 33. Artikel 12.3.8 van hetzelfde besluit, opgeheven bij het besluit van de Vlaamse Regering van 26 januari 2018, wordt opnieuw opgenomen in de volgende lezing:\n\"Art. 12.3.8. In afwijking van artikel 6.4.1/6, § 5 van het Energiebesluit van 19 november 2010, kunnen de premies die voor 1 januari 2023 worden aangevraagd, worden uitbetaald voor facturen die zijn gedateerd in de periode van 27 maanden die voorafgaan aan de aanvraagdatum.\"."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-b5346c4a2ca5b12fada143bb","versionId":"1527413","versionStart":"2025-07-01","quote":"..."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Applicants for the energy premiums referred to in Energiebesluit art. 6.4.1/6, § 5 who applied before 1 January 2023.","evidenceIds":["e1"]},"action":{"text":"Art. 33 allowed premiums applied for before 1 January 2023 to be paid for invoices dated in the 27 months before the application date, by derogation from art. 6.4.1/6, § 5.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 33 entered into force on 1 July 2022 (art. 50, 2°).","evidenceIds":["e8"]},{"text":"The archived Energiebesluit shows art. 12.3.8 without text ('...') in its version from 1 July 2025.","evidenceIds":["e2"]}],"timing":[{"text":"Applications before 1 January 2023: invoices of the 27 preceding months.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, LEGISLATION; SHA-256 45e5fcbe…); the passages carry no version dates. Under its art. 50, 2° the decree entered into force on 1 July 2022 except arts. 11, 21, 37 to 42 and 49, which do not include this article. The current Energiebesluit text was read in flemish-energy-decree-2010 (Codex Vlaanderen) and the Codex text valid on 7 January 2027.","The act that removed the text of art. 12.3.8 from 1 July 2025 was not identified; the Codex text valid on 7 January 2027 also shows the article without text. The rule concerned only applications filed before 1 January 2023.","LR5 improvement 2026-12-24: split from the compound record lk-ebb0a008-8d96-4223-866c-79e67f86cb91 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found four independently amendable rules, two no longer in force, stated as current in one record; this record states the transitional 27-month window of art. 12.3.8 reinstated by art. 33, now historical. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","evidenceIds":["e1"],"note":"Atomic successor: art. 33 (Energiebesluit art. 12.3.8, without text from 1 July 2025)"}]}
```

## lk-adc709ec-f8de-4d08-825a-a480efe9a538

- inputSha256: `dcd4319367f0af81d6ed652535d4bff55d819e975d9e57f6c801a7495debfd92`
- dependencyDigests: `{"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3": "a7255864b0d06c201b4290afbec958ebd7f8794a75754ad28418d110296319a2", "lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9": "1aa8f2d583e9c6a820eb078d96d755c346dd7ab5c882cb6c156a048631e139ce"}`
- passages: flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (cited), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (context), flemish-energy-climate-various-provisions-2025-12-12/p-5b8a2485a6d51d8c7ff8fb74 (context), flemish-energy-climate-various-provisions-2025-12-12/p-7884f8d4b744c3eb03756b57 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-aa5513ed399734a7878dad1e (context), flemish-energy-climate-various-provisions-2025-12-12/p-d6c9fb9c84451909f2ffbd1f (context), flemish-energy-climate-various-provisions-2025-12-12/p-b151dc99fd85a1b9b88c7b0a (cited), flemish-energy-climate-various-provisions-2025-12-12/p-0ef0c185302b71c5bf0b43fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adc709ec-f8de-4d08-825a-a480efe9a538","kind":"exception","title":"Energiebesluit art. 9.3.5, first to third paragraphs (version from 1 September 2026): exempt from the residential renovation obligation of art. 9.3.4 are residential buildings demolished within six years after the qualifying transaction, residential buildings that are a protected monument, townscape or village view or appear on the established inventory of architectural heritage, and the creation or transfer of a building right or long lease on the roof of a residential building; the minister may exempt residential temporary movable constructions not permanently anchored to the ground and may regulate how an exemption is proven","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen."},{"id":"e6","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-7884f8d4b744c3eb03756b57","quote":"In artikel 9.3.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022 en gewijzigd bij de besluiten van de Vlaamse Regering van 2 december 2022 en 16 juni 2023, wordt het woord “vijf” vervangen door het woord “zes”."},{"id":"e7","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-b151dc99fd85a1b9b88c7b0a","quote":"Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026."}],"actor":{"text":"The owner, building-right holder or long leaseholder of a residential building that would otherwise fall under art. 9.3.4.","evidenceIds":["e1","e2"]},"action":{"text":"Is exempt from the art. 9.3.4 renovation obligation in the listed cases; the exemptions are derogations ('In afwijking van artikel 9.3.4').","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The minister may regulate how it is shown that a residential building falls under one of the exemptions of the first to fourth paragraphs; no such ministerial rule was read.","evidenceIds":["e5"]}],"exceptions":[{"text":"Demolition: residential buildings demolished within six years after the sale, exchange, gift or contribution to a legal person in full ownership or after the creation or transfer of the long lease or building right.","evidenceIds":["e1"]},{"text":"Heritage: a residential building that is a protected monument, a townscape or village view (stads- of dorpsgezicht), or appears on the established inventory of architectural heritage, is exempt from the obligations of art. 9.3.4.","evidenceIds":["e2"]},{"text":"Roof: the creation or transfer of a building right or long lease on the roof of a residential building is exempt.","evidenceIds":["e3"]},{"text":"Temporary movable constructions: the article only empowers the minister to exempt residential temporary movable constructions not permanently anchored to the ground, possibly by type; the exemption itself is in ministerial decree art. 93/1 (lk-425dea07-2cdc-4e37-bb59-b524f500fe57).","evidenceIds":["e4"]}],"timing":[{"text":"The demolition term is six years: art. 77 of the decision of 12 December 2025 replaced 'vijf' by 'zes' in art. 9.3.5, in force from 1 January 2026 (art. 95).","evidenceIds":["e1","e6","e7"]}],"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 9.3.5, version 1546006 from 1 September 2026 (art. 46 of the decree of 29 May 2026 replaced 'notariële overdracht' by 'verkoop, ruil, schenking of inbreng in een rechtspersoon'); earlier versions were not read.","The guidance page says that temporary movable constructions 'die minder dan 2 jaar in gebruik worden genomen' need not meet the obligation. Neither art. 9.3.5 nor ministerial decree art. 93/1 (version from 18 November 2024) has a duration condition, and the definition of a residential building (Energiebesluit art. 1.1.1, § 2, 87°) has no two-year exclusion; a two-year criterion appears only in the definition of a non-residential unit (72°/0/1, a), lk-9d89f00d-ec0b-467a-8b86-fcef4c3470f1). The page's duration is therefore its own wording. The page does not mention the roof exemption.","The heritage exemption covers the obligations of art. 9.3.4 only; it says nothing about other duties (permits, heritage rules, EPB).","For a construction company: the heritage and demolition exemptions matter when quoting renovation works; Flie must not decide whether a client's building is exempt.","LR5 improvement 2026-12-24: split from the compound record lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the art. 9.3.5 exemptions. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714","evidenceIds":["e1","e2"],"note":"Atomic successor: the Energiebesluit art. 9.3.5 exemptions"},{"type":"EXCEPTION_TO","target":"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3","evidenceIds":["e1","e2","e3"],"note":"Derogation from the art. 9.3.4 label-D obligation stated in the target"},{"type":"EXCEPTION_TO","target":"lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9","evidenceIds":["e1","e2","e3"],"note":"Derogation from the later art. 9.3.4 label steps stated in the target"}]}
```

## lk-b1317e6b-b709-428b-9228-e8179d23d1ef

- inputSha256: `bdca7a5304d60ba64b20e2366555a2c0c37f7bc45317d2319b2af25ae6541e9c`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (context), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (cited), flemish-residential-renovation-obligation/p-dd6f01cf80e41036f8b8a44a (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (context), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (cited), flemish-energy-decree-2010/p-2ef28a7bf54b006eec38006f (context), flemish-energy-decree-2010/p-073daf7decccfdac2a851688 (context), flemish-energy-decree-2010/p-7f474f39f87c56e8e5237458 (cited), flemish-energy-decree-2010/p-9e23a406631f1739405a0ee7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1317e6b-b709-428b-9228-e8179d23d1ef","kind":"definition","title":"VEKA residential guidance page (not law): the residential renovation obligation applies to all residential building units, whether or not a domicile is registered, whether or not they are permanently inhabited and whether or not they have a recreational character, so also to holiday homes and second residences; the Energiebesluit defines a residential building as any building intended for individual or collective habitation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Ja, de renovatieverplichting geldt voor alle residentiële gebouweenheden. Het maakt daarbij dus niet uit of er al dan niet een domicilie gevestigd is of er al dan niet permanente bewoning is en of er al dan niet een recreatief karakter is. De renovatieverplichting geldt dus ook voor vakantiewoningen en tweede verblijven."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-f50004e7d9f57bc9a33c9785","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-7f474f39f87c56e8e5237458","versionId":"1552302","versionStart":"2027-01-01","quote":"87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;"}],"actor":{"text":"New owners, building-right holders or long leaseholders of holiday homes and second residences in Flanders, as the page describes them.","evidenceIds":["e1"]},"action":{"text":"According to the page, treat a holiday home or second residence like any other residential unit for the renovation obligation.","evidenceIds":["e1"]},"conditions":[{"text":"Binding definition: Energiebesluit art. 1.1.1, § 2, 87° (versions from 20 July 2026 and from 1 January 2027): a residential building is any building intended for individual or collective habitation; it does not mention domicile, permanent occupation or recreational use.","evidenceIds":["e2","e3"]}],"limitations":["flemish-residential-renovation-obligation is a text-only snapshot of the Vlaanderen.be page 'Renovatieverplichting voor residentiële gebouwen' (authority INSTRUCTION): the administration's explanation, not law; it cannot change what the instruments require, and its snapshot date was not verified.","Whether a particular holiday home is 'bestemd voor ... bewoning' within 87° is the page's reading; no instrument read addresses holiday homes or second residences expressly. The main-purpose rule (lk-d0f5f39c-e254-47e7-8348-151b36b490dd) decides mixed-use units.","LR5 improvement 2026-12-24: split from the compound record lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the page's reading on holiday homes and second residences. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714","evidenceIds":["e1"],"note":"Atomic successor: the page's reading on holiday homes and second residences"}]}
```

## lk-c7b46d43-baac-4a29-9bef-f7a722902702

- inputSha256: `c44f8e8476ceb9b7db9f12e4962d2fc91e32743e6ac448f8605c9b8fc0142523`
- dependencyDigests: `{}`
- passages: civil-code-book-3-property-2020/p-93109edfe96d7077624a8f81 (context), civil-code-book-3-property-2020/p-d4987256e73d842b06d14cf0 (cited), civil-code-book-3-property-2020/p-feaada7044df419c8b3beb24 (context), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (context), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (cited), flemish-residential-renovation-obligation/p-dd6f01cf80e41036f8b8a44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7b46d43-baac-4a29-9bef-f7a722902702","kind":"threshold","title":"Civil Code art. 3.88, § 1, 1°, b): the general meeting of co-owners decides works on the common parts by a two-thirds majority of the votes, except legally imposed works and works to preserve the property and acts of provisional management, which can be decided by an absolute majority of the votes of the co-owners present or represented; the VEKA residential page says works needed for the renovation obligation are such legally required works (guidance)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"civil-code-book-3-property-2020","passageId":"p-d4987256e73d842b06d14cf0","quote":"§ 1. De algemene vergadering beslist:\n1° bij meerderheid van twee derde van de stemmen:"},{"id":"e2","sourceId":"civil-code-book-3-property-2020","passageId":"p-d4987256e73d842b06d14cf0","quote":"b) over alle werken betreffende de gemeenschappelijke gedeelten, met uitzondering van de wettelijk opgelegde werken en de werken tot behoud van het goed en daden van voorlopig beheer, waartoe kan worden besloten bij volstrekte meerderheid van de stemmen van de aanwezige of vertegenwoordigde mede-eigenaars, onverminderd artikel 3.89, § 5, 2° ;"},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Voor de renovatie kunnen werken nodig zijn aan delen van het gebouw die eigendom zijn van de gemeenschap, zoals de schildelen of collectieve verwarming.\nWettelijk verplichte werken kunnen beslist worden met een gewone meerderheid (50% + 1)."}],"actor":{"text":"The general meeting of the association of co-owners of a building in co-ownership.","evidenceIds":["e1","e2"]},"action":{"text":"Decides works on the common parts by a two-thirds majority of the votes, or by an absolute majority of the votes of the co-owners present or represented for legally imposed works, conservation works and acts of provisional management.","evidenceIds":["e1","e2"]},"conditions":[{"text":"According to the page, works on common parts (such as the building envelope or collective heating) may be needed to renovate one apartment and, as legally required works, can be decided by a 'gewone meerderheid (50% + 1)' (guidance).","evidenceIds":["e3"]}],"quantities":[{"text":"Two-thirds of the votes for works on the common parts; absolute majority of the votes of the co-owners present or represented for legally imposed works, conservation works and acts of provisional management.","evidenceIds":["e1","e2"]}],"limitations":["Source: Civil Code Book 3 (civil-code-book-3-property-2020, consolidated, LEGISLATION), art. 3.88, § 1, 1°, b); the archive gives no version date for the article. The reservation for art. 3.89, § 5, 2° and the attendance and voting rules of the general meeting were not read.","flemish-residential-renovation-obligation is a text-only snapshot of the Vlaanderen.be page 'Renovatieverplichting voor residentiële gebouwen' (authority INSTRUCTION): the administration's explanation, not law; it cannot change what the instruments require, and its snapshot date was not verified. Whether works needed for one owner's renovation obligation are 'wettelijk opgelegde werken' within art. 3.88 is the page's reading and was not found in a legal instrument; the page states the majority as '50% + 1' without saying of which votes, while the Code counts the votes of co-owners present or represented.","LR5 improvement 2026-12-24: split from the compound record lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the co-ownership majority for works on common parts. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714","evidenceIds":["e3"],"note":"Atomic successor: the co-ownership majority for works on common parts"}]}
```

## lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a

- inputSha256: `68d6e1fc8349fe6b00fc3642aff634d7e48c77f6acac016e94b931e7f2b5ae7d`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-renovation-obligation/p-9e9906b1789bf3262c1b895f (context), flemish-nonresidential-renovation-obligation/p-ed14a6eac1d42ff9215f7963 (cited), flemish-nonresidential-renovation-obligation/p-d0c55c26db7aed05cd9b23a3 (context), flemish-energy-decree-2010/p-cd898b843bd279c5965ecddd (context), flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (cited), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (context), flemish-energy-decree-2010/p-ee957b3fdd557d6fbe00279c (context), flemish-energy-decree-2010/p-5eb3bef47bdb76d4e93dd815 (cited), flemish-energy-decree-2010/p-2163353dacfe20a89d31ad49 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a","kind":"obligation","title":"VEKA non-residential guidance page (not law): where a building is let as a shell (casco) and the tenant installs, for example, a cooling installation to cool it, the tenant must carry out the renovation measure aimed at that cooling installation; the binding Energiebesluit art. 9.3.3 places the art. 9.3.1 obligations on the owner, building-right holder or long leaseholder, on each of them if there are several, and no binding basis for a tenant duty was found","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"Bij een gebouw dat casco verhuurd wordt en waarbij de huurder bijvoorbeeld een koelinstallatie plaatst om het gebouw te koelen, zal de huurder moeten instaan voor de uitvoering van de maatregel die gericht is op de koelinstallatie."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"Doorgaans houden de nieuwe voorwaarden voor niet-residentiële gebouwen geen verplichtingen in voor huurders."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-d16733db86b5d91cd6bb3562","versionId":"1431031","versionStart":"2022-01-01","quote":"De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte"}],"actor":{"text":"According to the page, the tenant of a non-residential building let as a shell who installs a cooling installation; under the instrument, the owner, building-right holder or long leaseholder.","evidenceIds":["e1","e3"]},"action":{"text":"According to the page, the tenant carries out the measure aimed at the cooling installation it installed.","evidenceIds":["e1"]},"conditions":[{"text":"Binding allocation: the obligations of art. 9.3.1 are imposed on the owner, the building-right holder or the long leaseholder, and on each of them where there are several (art. 9.3.3, version from 1 January 2022).","evidenceIds":["e3"]},{"text":"The measure concerned is the art. 9.3.1, § 1 replacement of cooling installations older than fifteen years at the date of the deed that use the listed refrigerants (held in lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4).","evidenceIds":["e4"]},{"text":"The page also says that the conditions for non-residential buildings generally impose no duties on tenants.","evidenceIds":["e2"]}],"limitations":["flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument; it cannot change what the law requires, and its snapshot date was not verified.","No legal instrument read places a duty on a tenant; whether a lease can shift the performance of the measure to a tenant, and whether VEKA would accept that, was not established. The shell-lease statement is the agency's reading only.","LR5 improvement 2026-12-24: split from the compound record lk-f5315db3-619f-4536-af95-9863d78ce906 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found a fine rule, the mention duties and a shell-lease rule in one record, with guidance given as the rule; this record states the page's shell-lease tenant statement. The fine is held in lk-c5af2f61-6be1-4376-878e-21772141d5a0 and lk-2d802860-702a-4e76-97a7-696803d08197. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f5315db3-619f-4536-af95-9863d78ce906","evidenceIds":["e1"],"note":"Atomic successor: the page's shell-lease tenant statement"}]}
```

## lk-d0f5f39c-e254-47e7-8348-151b36b490dd

- inputSha256: `41c9485814a772c56166f7d0d64b140ea653f0d09214a6573cfa0b995e3edae7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (context), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (cited), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (context), flemish-energy-decree-2010/p-88287c8ca7f8844a161b441e (context), flemish-energy-decree-2010/p-468516ec0598161f706a8331 (cited), flemish-energy-decree-2010/p-a7fb04f81bac8b86c5357a5c (context), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (context), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (cited), flemish-residential-renovation-obligation/p-dd6f01cf80e41036f8b8a44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0f5f39c-e254-47e7-8348-151b36b490dd","kind":"definition","title":"Energiebesluit art. 1.1.1, § 2, 47°/2/1 (version from 20 July 2026 to 31 December 2026 and version from 1 January 2027, same wording): the main purpose (hoofdbestemming) of a building unit made up of parts with different purposes is set by the total usable floor area of each purpose: industry if industrial parts take more than 70% of the usable floor area, otherwise the non-industrial purpose with the largest usable floor area, and non-residential if no largest area can be determined","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-13a618f326bae84e2b8c23e0","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-468516ec0598161f706a8331","versionId":"1552302","versionStart":"2027-01-01","quote":"47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;"},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Om te weten of een gebouweenheid onder de residentiële of onder de niet-residentiële renovatieverplichting valt, wordt er gekeken naar de hoofdbestemming. Dit is de bestemming die de grootste bruikbare vloeroppervlakte inneemt."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid sowieso niet onder het toepassingsgebied van de renovatieverplichting."}],"actor":{"text":"Whoever must classify a mixed-use building unit for the Energiebesluit, such as the owner of a unit subject to a renovation obligation.","evidenceIds":["e1","e3"]},"action":{"text":"Determine the main purpose of a unit with parts of different purposes from the total usable floor area per purpose, applying the 70% industry rule first.","evidenceIds":["e1","e2"]},"conditions":[{"text":"More than 70% of the usable floor area in parts with the purpose industry: the main purpose is industry.","evidenceIds":["e1","e2"]},{"text":"In all other cases: the purpose of the non-industrial parts with the largest usable floor area; if no largest usable floor area can be determined, the main purpose is non-residential.","evidenceIds":["e1","e2"]},{"text":"The guidance page uses the main purpose to decide whether the residential or the non-residential renovation obligation applies, and says that a unit whose industrial parts exceed 70% is outside the renovation obligation in any case (guidance).","evidenceIds":["e3","e4"]}],"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 1.1.1 in version 1545945 (20 July 2026 to 31 December 2026) and version 1552302 (from 1 January 2027), same wording. flemish-residential-renovation-obligation is a text-only snapshot of the Vlaanderen.be page 'Renovatieverplichting voor residentiële gebouwen' (authority INSTRUCTION): the administration's explanation, not law; it cannot change what the instruments require, and its snapshot date was not verified.","The page's statement that a unit more than 70% industrial is outside the renovation obligation is consistent with, but not stated in, the instrument: industrial building units are excluded from the definition of a non-residential unit (72°/0/1, d), lk-9d89f00d-ec0b-467a-8b86-fcef4c3470f1) and a residential building is a building intended for individual or collective habitation (87°). 'Usable floor area' (bruikbare vloeroppervlakte) and 'industrie' as a purpose were not looked up.","LR5 improvement 2026-12-24: split from the compound record lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the main-purpose classification. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714","evidenceIds":["e3","e4"],"note":"Atomic successor: the main-purpose classification of art. 1.1.1, § 2, 47°/2/1"}]}
```

## lk-f5315db3-619f-4536-af95-9863d78ce906

- inputSha256: `6631bc0dfc780608f0219ac24766ea68bc3d4a039b6e6ce9a68312377c4cd9f0`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-renovation-obligation/p-9e9906b1789bf3262c1b895f (cited), flemish-nonresidential-renovation-obligation/p-ed14a6eac1d42ff9215f7963 (cited), flemish-nonresidential-renovation-obligation/p-d0c55c26db7aed05cd9b23a3 (context), flemish-nonresidential-renovation-obligation/p-e8925d7d1da59dd9e835164c (context), flemish-energy-decree-2009/p-b21fe7f91539dd10aba46014 (context), flemish-energy-decree-2009/p-ff5763e6b81d210559a1a562 (cited), flemish-energy-decree-2009/p-6aa9115e9b0b8acc9f73d64f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5315db3-619f-4536-af95-9863d78ce906","kind":"financial","title":"Vlaanderen guidance (not law) on the non-residential renovation obligation: the Flemish Energy and Climate Agency starts enforcement if six years after the transfer no EPC exists or the EPC shows the required levels are not met, with an administrative fine of 500 to 200,000 euro that does not lift the obligation (a new term is set); whoever transfers a non-residential building with label F or worse must mention the renovation obligation in the related publicity and in the private and authentic deeds; in a shell lease a tenant who installs cooling must carry out the cooling measure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"als er 6 jaar na verkoop (en andere overdrachten (open definitie) ), opstalrecht of erfpacht geen EPC aanwezig is,\nof als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.\nde boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen."},{"id":"e3","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-9e9906b1789bf3262c1b895f","quote":"Iedereen die een niet-residentieel gebouw met een slecht label (F of slechter) in volle eigendom notarieel overdraagt of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust."},{"id":"e4","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"Als er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte."},{"id":"e5","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"Bij een gebouw dat casco verhuurd wordt en waarbij de huurder bijvoorbeeld een koelinstallatie plaatst om het gebouw te koelen, zal de huurder moeten instaan voor de uitvoering van de maatregel die gericht is op de koelinstallatie."},{"id":"e6","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"Sancties: Energiedecreet artikel 13.4.9/1"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"dan kan het VEKA aan de natuurlijke persoon of de rechtspersoon op wie de verplichting rust per gebouweenheid die niet voldoet een administratieve geldboete opleggen:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"200.000 euro;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd."}],"actor":{"text":"The person on whom the renovation obligation rests; transferors of buildings with label F or worse; tenants of shell-leased buildings who install cooling.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Faces enforcement and a fine for non-compliance; mentions the obligation in publicity and deeds; a shell-lease tenant carries out the cooling measure for the cooling it installed.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Enforcement starts when no EPC exists six years after the transfer or the EPC shows the levels are not met.","evidenceIds":["e1"]}],"timing":[{"text":"After the six-year term; the fine is followed by a new term set by the agency.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Administrative fine of 500 to 200,000 euro per non-residential building unit that does not comply (Energiedecreet art. 13.4.9/1 § 1, version from 13 June 2024, which says VEKA \"can\" impose it and sets a new term).","evidenceIds":["e2","e6","e7","e8","e9","e10"]}],"limitations":["flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.","Energiedecreet art. 13.4.9/1 § 1 (flemish-energy-decree-2009, Codex Vlaanderen, LEGISLATION, version from 13 June 2024 with no end date in the archive) was read and quoted on second reading (10 December 2026): the fine is per building unit, VEKA may impose it again after each new term until the duty is met, and the procedure of art. 13.4.8 applies (§ 2). The publicity and deed duties and the shell-lease tenant rule rest on the guidance page only; Energiedecreet art. 11.2/2.1, which the page cites, was not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-24: split into lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a (the page's shell-lease tenant statement, with the binding allocation of art. 9.3.3) and lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c (the page's label-F reading of the mention duties, with the binding wording of art. 11.2/2.1, § 2), after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108); the fine is not repeated because lk-c5af2f61-6be1-4376-878e-21772141d5a0 and lk-2d802860-702a-4e76-97a7-696803d08197 hold it. The formal review of 10 December 2026 no longer binds the new digest and was set to null. This record keeps its text and history and is no longer current."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the enforcement and fine of Energiedecreet art. 13.4.9/1 (held from the decree in lk-c5af2f61-6be1-4376-878e-21772141d5a0 and, for the amounts, lk-2d802860-702a-4e76-97a7-696803d08197), the mention duties of art. 11.2/2.1, § 2 (held in lk-d8bb8f66-057f-4f1a-a67f-f0c4cd3e5171, lk-4c18fbe1-300a-40b7-a59f-87df4672f489 and lk-d22ccca8-cf49-43d4-b073-6b73af54f764) and a guidance-only shell-lease rule; blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b found three rules with different actors and guidance given as the rule. Original meaning and history are kept unchanged.","successorIds":["lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a","lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c"]}}
```

## lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714

- inputSha256: `6881bb66c466808ace2236f939a16031a6664f99ca02e53ecb655c908c4ccfff`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (context), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (cited), flemish-residential-renovation-obligation/p-dd6f01cf80e41036f8b8a44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714","kind":"exception","title":"Flemish residential renovation obligation (government guidance page): what is demolished within six years of acquisition, temporary movable constructions used for less than two years, and residential buildings that are protected monuments, townscapes or on the established inventory of architectural heritage need not meet it; it covers holiday homes and second residences; for one apartment in co-ownership, legally required works on common parts can be decided by simple majority (50% + 1); the main purpose by largest usable floor area decides whether the residential or non-residential obligation applies, and a unit more than 70% industrial is outside both","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.\nTijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting."},{"id":"e2","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Een woongebouw dat een beschermd monument, stads- of dorpsgezicht is of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, is vrijgesteld van de renovatieverplichting voor residentiële gebouwen."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"De renovatieverplichting geldt dus ook voor vakantiewoningen en tweede verblijven."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Voor de renovatie kunnen werken nodig zijn aan delen van het gebouw die eigendom zijn van de gemeenschap, zoals de schildelen of collectieve verwarming.\nWettelijk verplichte werken kunnen beslist worden met een gewone meerderheid (50% + 1)."},{"id":"e5","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Om te weten of een gebouweenheid onder de residentiële of onder de niet-residentiële renovatieverplichting valt, wordt er gekeken naar de hoofdbestemming. Dit is de bestemming die de grootste bruikbare vloeroppervlakte inneemt."},{"id":"e6","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid sowieso niet onder het toepassingsgebied van de renovatieverplichting."}],"actor":{"text":"New owners of residential units in special situations (demolition, temporary constructions, heritage, holiday homes, co-ownership, mixed use).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Determine whether the obligation applies using these special rules.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Holiday homes and second residences are included.","evidenceIds":["e3"]},{"text":"The main purpose is the use with the largest usable floor area; with no largest share the unit counts as non-residential.","evidenceIds":["e5"]}],"exceptions":[{"text":"Demolished within six years of acquisition; temporary movable constructions used under two years; protected monuments, townscapes and buildings on the established inventory of architectural heritage.","evidenceIds":["e1","e2"]},{"text":"A unit whose industrial parts exceed 70% of usable floor area falls outside the obligation.","evidenceIds":["e6"]}],"quantities":[{"text":"Legally required works on common parts may be decided by a simple majority (50% + 1) of the co-owners' general meeting.","evidenceIds":["e4"]}],"limitations":["Archived text-only snapshot of the Flemish government web page 'Renovatieverplichting voor residentiële gebouwen' (INSTRUCTION, not law; SHA-256 49aa405d…; archive date not recorded in the passage). The page names Energy Decree art. 11.2/2.1 as the legislation; the proposition quotes only the page, so every statement here is the administration's explanation; a later limitation records what the archived decree and decision say.","The obligation rests on the new owner or holder of the real right, not on the contractor. For a construction company it matters as context for renovation clients (deadline, target label, proof by a new EPC); Flie should not decide whether a client is subject to it.","The simple-majority statement is the page's reading of co-ownership law (Civil Code), not checked. For a renovation contractor, the heritage exemption and the possible need for works on common parts are useful context when quoting.","Checked by Fable on 10 December 2026 against the saved texts: Energy Decision art. 9.3.5 (flemish-energy-decree-2010, article version from 1 September 2026) exempts residential buildings demolished within six years of the transfer, protected monuments, townscapes and buildings on the established inventory of architectural heritage, and also a building lease or long lease on the roof of a residential building, which the page does not mention. For temporary movable constructions art. 9.3.5 only lets the minister provide an exemption; the archived ministerial decree of 28 December 2018 (flemish-energy-ministerial-decision, art. 93/1, in force from 18 November 2024) exempts temporary movable constructions that are not permanently anchored to the ground, and does not have the page's 'used for less than two years'. The main-purpose rule and the 70% industry rule are in the definition of 'hoofdbestemming' in Energy Decision art. 1.1.1 § 2, 47°/2/1 (version from 20 July 2026). The simple-majority statement and the holiday-home statement were not looked up in a legal instrument.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-24: split into lk-adc709ec-f8de-4d08-825a-a480efe9a538 (art. 9.3.5 exemptions, with the roof exemption), lk-d0f5f39c-e254-47e7-8348-151b36b490dd (main purpose, art. 1.1.1, § 2, 47°/2/1), lk-b1317e6b-b709-428b-9228-e8179d23d1ef (holiday homes and second residences, guidance) and lk-c7b46d43-baac-4a29-9bef-f7a722902702 (co-ownership majority, Civil Code art. 3.88), after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found unrelated rules in one record and the page's 'less than two years' given as the exemption; the temporary-construction exemption is not repeated because lk-425dea07-2cdc-4e37-bb59-b524f500fe57 holds it. This record keeps its text and history and is no longer current."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the Energiebesluit art. 9.3.5 exemptions, the temporary-construction exemption (ministerial decree art. 93/1), holiday homes, a co-ownership majority under the Civil Code and the main-purpose classification of art. 1.1.1, § 2, 47°/2/1; blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b found these unrelated rules of different authority. The temporary-construction exemption is already held in lk-425dea07-2cdc-4e37-bb59-b524f500fe57. Original meaning and history are kept unchanged.","successorIds":["lk-adc709ec-f8de-4d08-825a-a480efe9a538","lk-d0f5f39c-e254-47e7-8348-151b36b490dd","lk-b1317e6b-b709-428b-9228-e8179d23d1ef","lk-c7b46d43-baac-4a29-9bef-f7a722902702"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-nonresidential-renovation-obligation p-e8925d7d1da59dd9e835164c (context by lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c, lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten.
De gebouweenheid valt onder het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen, als de gebouweenheid een niet-residentiële hoofdbestemming heeft.
Wanneer is de hoofdbestemming ‘niet-residentieel’?
Wat de hoofdbestemming is van een gebouweenheid, hangt af van de oppervlakte die de verschillende functies innemen binnen de gebouweenheid.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming van de gebouweenheid gelijkgesteld wordt aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel in de bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming van de gebouweenheid niet-residentieel.
Voorbeelden
Voorbeeld van gebouweenheid met als verdeling van de bruikbare vloeroppervlakte: Moet deze gebouweenheid voldoen aan de renovatieverplichting?
25% heeft de bestemming ‘niet-residentieel’
75% heeft de bestemming ‘industrie’ Nee.
De hoofdbestemming van de gebouweenheid is ‘industrie’, want meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid heeft een industriële bestemming.
55% heeft de bestemming ‘niet-residentieel’
45% heeft de bestemming ‘wonen’ Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële bestemming beslaat de grootste oppervlakte.
35% heeft de bestemming ‘niet-residentieel’
65% heeft de bestemming ‘industrie’
Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte.
50% heeft de bestemming ‘niet-residentieel’
50% heeft de bestemming ‘wonen’ Ja.
```

### flemish-nonresidential-renovation-obligation p-9e9906b1789bf3262c1b895f (cited by lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c, lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a, lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
De hoofdbestemming is niet-residentieel, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële en residentiële delen zijn exact even groot.
25% heeft de bestemming niet-residentieel
20% heeft de bestemming wonen
55% heeft de bestemming industrie Ja.
De hoofdbestemming is niet-residentieel, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte (waardoor de hoofdbestemming per definitie niet industrie kan zijn) en het niet-residentiële deel binnen de gebouweenheid is groter dan het aandeel ‘wonen’.
Geldt de renovatieverplichting voor een niet-residentieel beschermd gebouw (erfgoed)?
Als het niet-residentieel gebouw een beschermd monument is, stads- of dorpsgezicht, of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed gelden niet alle onderdelen van de renovatieverplichting:
het is vrijgesteld van de verplichtingen rond dakisolatie, beglazing, centrale opwekkers voor ruimteverwarming en koelinstallaties.
en zijn de kleine gebouweenheden ook vrijgesteld van het voldoen aan het minimaal energielabel.
Wat bij slopen en bij tijdelijke constructies?
Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.
Tijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting.
Wat als het gebouw binnen de 6 jaar verandert van eigenaar?
De koper, erfpachter, opstalhouder of ontvanger van de schenking moet dan binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar of houder van de zakelijke rechten moest voldoen.
Een erfenis valt niet onder een notariële overdracht in volle eigendom en moet dus niet standaard aan de renovatieverplichting voldoen. Echter, bij een erfenis die plaatsvindt tijdens de looptijd van de renovatieverplichting moet de erfgenaam/legataris binnen de resterende termijn voldoen aan de eisen waaraan de erflater moest voldoen.
Wetgeving
Energiedecreet artikel 11.2/2.1.
Informatieverplichting voor verkoper en notaris
Iedereen die een niet-residentieel gebouw met een slecht label (F of slechter) in volle eigendom notarieel overdraagt of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
```

### flemish-nonresidential-renovation-obligation p-ed14a6eac1d42ff9215f7963 (cited by lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c, lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a, lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
Als er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Van zodra de niet-residentiële gebouweenheid die u huurt, verkocht wordt (of een andere overdracht (open definitie) plaatsvindt), zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor niet-residentiële gebouwen geen verplichtingen in voor huurders.
Bij een gebouw dat casco verhuurd wordt en waarbij de huurder bijvoorbeeld een koelinstallatie plaatst om het gebouw te koelen, zal de huurder moeten instaan voor de uitvoering van de maatregel die gericht is op de koelinstallatie.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ), opstalrecht of erfpacht geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen.
Wetgeving
Toepassingsgebied renovatieverplichting niet-residentiële gebouwen: Energiebesluit artikel 9.3.1
Uitzonderingen: Energiebesluit artikel 9.3.2
Sancties: Energiedecreet artikel 13.4.9/1
Definities
Definitie niet-residentieel: Energiebesluit artikel 1.1.1, 72°/0/1
Definitie kleine niet-residentiële eenheid: Energiebesluit artikel 1.1.1, 60°/1
Definitie hoofdbestemming: Energiebesluit artikel 1.1.1, 47°/2/1
```

### flemish-nonresidential-renovation-obligation p-d0c55c26db7aed05cd9b23a3 (context by lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c, lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a, lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
Definitie gebouweenheid: Energiedecreet artikel 1.1.3, 56°/0
Lees deze pagina in:
English
Contact
Vraag over de inhoud op deze pagina? Stel uw vraag via dit contactformulier.
Ook interessant
Renovatieverplichting voor residentiële gebouwen
Renovatieverplichting voor residentiële gebouwenRenovatieverplichting voor residentiële gebouwen
EPC van een niet-residentiële gebouweenheid (EPC NR)
EPC van een niet-residentiële gebouweenheid (EPC NR)EPC van een niet-residentiële gebouweenheid (EPC NR)
Energieprestatie-eisen voor aanbestedende overheden en entiteiten
Energieprestatie-eisen voor aanbestedende overheden en entiteitenEnergieprestatie-eisen voor aanbestedende overheden en entiteiten
Sluit definitie
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (context by lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (cited by lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2009 p-16da8dfe6a2187ba8f4ebe7b (context by lk-20c9476e-bd3d-40b9-8627-4f6a1febc80c)

```text
De Vlaamse Regering kan verplichtingen opleggen aan elke beheerder van een warmte- of koudenet, beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof, beheerder van een kleinschalige waterstofopslaginstallatie, beheerder van een distributienet, transmissienet, aardgasdistributienet, vervoersnet, gesloten distributienet, directe lijn, directe leiding, privédistributienet en net als vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, elke waterstofproducent en verbruiker van waterstof, elke energieverbruiker met een verbruik van minstens 10 terajoule, elke energieleverancier en elke exploitant van een energie-opwekkingsinstallatie, om het VEKA accurate, volledige en consistente mededeling te doen van noodzakelijke gegevens voor het opmaken van het energierapport en voor de onderbouwing van het Vlaamse beleid inzake rationeel energiegebruik, hernieuwbare energiebronnen en klimaatverandering en voor het sociale energiebeleid. De Vlaamse Regering legt de eisen vast inzake accuraatheid, volledigheid en consistentie. De te verstrekken gegevens hebben minstens betrekking op :
1° de afname en het verbruik van energie door objectief omschreven categorieën van afnemers van elektriciteit, aardgas, thermische energie en andere energiebronnen en het verbruiksprofiel van die afnemers;
2° de kenmerken van energie-opwekkingsinstallaties en de hoeveelheid verwerkte en opgewekte energie in die installaties;
3° de hoeveelheid waterstof verbruikt door een rechtspersoon, evenals de wijze waarop die werd geproduceerd;
4° de hoeveelheid waterstof geproduceerd door een waterstofproducent, evenals de wijze waarop die werd geproduceerd;
5° de hoeveelheid waterstof geïnjecteerd op of afgenomen van een waterstofleiding of -net, evenals de wijze waarop die werd geproduceerd;
6° de hoeveelheid waterstof opgeslagen in of afgenomen van een klein- schalige waterstofopslaginstallatie, evenals de wijze waarop die werd geproduceerd.
De Vlaamse Regering bepaalt de categorie-indeling, de rapporteringstermijn en -wijze van de gegevens.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3db2f3bea7950706818ca601 (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Art. 16. Artikel 6.4.1/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013 en 18 september 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/2. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
"In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering voor andere werkzaamheden dan de werkzaamheden, vermeld in artikel 6.4.1/1 en 6.4.1/1/1, met een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premieaanvraag indienen.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e2c4b16bdbb1d0b19149b207 (cited by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Art. 17. Aan artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013, 27 november 2015 en 15 juli 2016, wordt een vijfde lid toegevoegd dat luidt als volgt:
"De aanvraag van de premie wordt ingediend binnen twaalf maanden na de datum van het energieprestatiecertificaat bij de bouw. De premie kan per woning of wooneenheid slechts één keer worden aangevraagd.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-10b8243bc8adc8a568eddf2f (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Art. 18. Artikel 6.4.1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/4. De elektriciteitsdistributienetbeheerder biedt een premie van 200 euro voor energiezuinige huishoudtoestellen:
1° aan elke beschermde afnemer die erom verzoekt, in de vorm van een kortingsbon ter waarde van 200 euro voor de aankoop van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast;
2° aan een niet-commerciële instelling of publiekrechtelijke rechtspersoon die erom verzoekt, in het kader van de verhuur met inbegrepen service- en reparatiekosten op een termijn van tien jaar van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast aan een beschermde afnemer en als die verhuur onderdeel vormt van een traject met het oog op begeleiding bij het aanpakken van energiearmoede.
Het VEKA bepaalt, rekening houdend met de Europese energielabels die aan koelkasten, diepvriezers, droogkasten en wasmachines worden toegekend, het minimale kwaliteitslabel waaraan de toestellen moeten voldoen.
Binnen een periode van vierentwintig maanden kan de premie vermeld in het eerste lid, in de vorm van een kortingsbon voor de aankoop per uitvoeringsadres niet meer dan vier keer worden aangevraagd en maar een keer voor hetzelfde type toestel. Bijkomende aanvragen binnen diezelfde periode komen in geen geval in aanmerking voor de kortingsbonnen vermeld in het eerste lid.".
```

### flemish-energy-climate-various-provisions-2025-12-12 p-412f0cfa0361c261b7747c90 (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 39. ( 01/01/2026 - ... )
```

### flemish-energy-climate-various-provisions-2025-12-12 p-c6146a625fbc8f95b7f3276e (cited by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt opgeheven.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-3649e5a3643069d6701ceae3 (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 40. ( 01/01/2026 - ... )
In artikel 6.4.1/5/2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij de besluiten van de Vlaamse regering van 2 december 2022, 16 juni 2023 en 17 november 2023, worden de volgende wijzigingen aangebracht:
1° in het vijfde lid wordt het jaartal “2025” vervangen door het jaartal “2029”;
2° in het vijfde lid wordt in punt 2° de zinssnede “die dateert vanaf 1 januari 2022;” vervangen door de zinssnede “die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie;”;
3° in het vijfde lid wordt in punt 3° de zinssnede “die dateert vanaf 1 januari 2022;” vervangen door de zinssnede “die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie;”;
4° in het zevende lid wordt de zinssnede “die dateert vanaf 1 januari 2022.” Vervangen door de zinssnede “die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie, vermeld in het vijfde lid.”;
5° in het achtste lid wordt de zin “Deze aanmelding moet gebeuren tussen 1 januari 2022 en 30 september 2027.” Vervangen door de zin “Deze aanmelding moet gebeuren tussen 1 januari 2022 en 30 september 2031 en binnen de twee jaar na de aanvraag tot activatie, vermeld in het vijfde lid.”;
6° in het achtste lid wordt de zin “Ten laatste op 31 december 2027 dient de investeerder de aanvraag tot uitbetaling in.” vervangen door de zin “Ten laatste op 31 december 2031 en binnen de drie maanden na de aanmelding van de fotovoltaïsche installatie, dient de investeerder de aanvraag tot uitbetaling in.”;
7° In het achtste lid, punt 2°, wordt punt d) vervangen door wat volgt:
“d) Het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-902f3088e94cc27478f0cb8b (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 95. ( 08/01/2026 - ... )
```

### flemish-energy-climate-various-provisions-2025-12-12 p-ced61f41d11da736d8c134f2 (cited by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1)

```text
Artikel 6.4.1/3 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2025, blijft van toepassing op aanvragen die voor 1 januari 2026 zijn ingediend.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-d6c9fb9c84451909f2ffbd1f (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1, lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 6.4.1/5/2, §3, van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2025, blijft van toepassing op premies die voor 1 januari 2026 worden geactiveerd in overeenstemming met artikel 6.4.1/5/2, §3, vijfde lid, van het Energiebesluit van 19 november 2010.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-b151dc99fd85a1b9b88c7b0a (cited by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1, lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 3, artikel 4, artikel 7, artikel 8, artikel 39, artikel 40, artikel 42, artikel 57, artikel 58, artikel 59, artikel 60, artikel 74, artikel 75, artikel 76, artikel 77, artikel 78 en artikel 84 tot en met 91 treden in werking op 1 januari 2026.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-0ef0c185302b71c5bf0b43fa (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1, lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 14, 3°, 4° en 6°, treedt in werking op 1 april 2026.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1, lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1, lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1, lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-21339a0f505b75968765ccb6 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 32. In artikel 12.3.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "artikel 6.4.1/1, eerste lid, 1°, artikel 6.4.1/1/2, artikel 6.4.1/4, artikel 6.4.1/5, § 1, 1° " vervangen door de zinsnede "artikel 6.4.1/1 en artikel 6.4.1/5".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-98d317152e7839fe62291aa9 (cited by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 33. Artikel 12.3.8 van hetzelfde besluit, opgeheven bij het besluit van de Vlaamse Regering van 26 januari 2018, wordt opnieuw opgenomen in de volgende lezing:
"Art. 12.3.8. In afwijking van artikel 6.4.1/6, § 5 van het Energiebesluit van 19 november 2010, kunnen de premies die voor 1 januari 2023 worden aangevraagd, worden uitbetaald voor facturen die zijn gedateerd in de periode van 27 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f5ed7b4cbfc92756f8c29b4 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 34. Aan titel XII, hoofdstuk III van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 10 december 2021, wordt een artikel 12.3.27 toegevoegd, dat luidt als volgt:
"Art. 12.3.27. In afwijking van artikel 6.4.1/1 komen beschermde afnemers van wie het inkomen hoger is dan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, in aanmerking voor de tegemoetkomingen, vermeld in artikel 5.191, § 3, tweede lid, 3°, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4°, van de Vlaamse Codex Wonen van 2021, op voorwaarde dat de eindfactuur voor de investering dateert van voor 1 juli 2022 en de aanvraag van de premie is ingediend uiterlijk op 31 december 2022.
In afwijking van artikel 6.4.1/1 komen beschermde afnemers van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, van het Besluit Vlaamse Codex Wonen van 2021, in aanmerking voor de tegemoetkomingen, vermeld in artikel 5.191, § 3, tweede lid, 2°, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4°, op voorwaarde dat de eindfactuur voor de investering dateert van voor 1 juli 2022 en de aanvraag van de premie is ingediend uiterlijk op 31 december 2022.".
Hoofdstuk 3. - Wijzigingen van het Besluit Vlaamse Codex Wonen van 2021
```

### flemish-energy-decree-2010 p-ed8d4c715800e41c9c370ed8 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
...
```

### flemish-energy-decree-2010 p-b5346c4a2ca5b12fada143bb (cited by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
...
```

### flemish-energy-decree-2010 p-1f77c33cd819a729c5efa8d8 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
...
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (context by lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-3d78a705446151c2c4ea14da (cited by lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-energy-decree-2010 p-a3e79ad7243c52a2bbc1ad26 (context by lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:
1° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen en collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
2° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
3° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
4° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
5° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
6° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
9° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een klein niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
10° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een groot niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een kleine niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau.
De gebouwen en gebouweenheden, vermeld in het eerste lid, 1° tot 10°, beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat dat betrekking heeft op de nieuwe bestemming van het gebouw of gebouweenheid, en dat slaat op het hele gebouw of gebouweenheid.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-5b8a2485a6d51d8c7ff8fb74 (context by lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 76. ( 01/01/2026 - ... )
In artikel 9.3.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 juni 2023 en 3 mei 2024, wordt het woord “vijf” telkens vervangen door het woord “zes”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-7884f8d4b744c3eb03756b57 (cited by lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 77. ( 01/01/2026 - ... )
In artikel 9.3.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022 en gewijzigd bij de besluiten van de Vlaamse Regering van 2 december 2022 en 16 juni 2023, wordt het woord “vijf” vervangen door het woord “zes”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-aa5513ed399734a7878dad1e (context by lk-adc709ec-f8de-4d08-825a-a480efe9a538)

```text
Artikel 78. ( 01/01/2026 - ... )
In artikel 9.3.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 juli 2022, wordt het woord “vijf” telkens vervangen door het woord “zes”.
```

### flemish-residential-renovation-obligation p-35d1243f066e3dcfd751ce15 (context by lk-b1317e6b-b709-428b-9228-e8179d23d1ef, lk-c7b46d43-baac-4a29-9bef-f7a722902702, lk-d0f5f39c-e254-47e7-8348-151b36b490dd, lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714)

```text
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Informatieverplichting voor verkoper en notaris
Iedereen die een residentieel gebouw met slechte energieprestatie (label E of F) in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
Indien er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Zodra de residentiële gebouweenheid die u huurt, verkocht wordt, zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor residentiële gebouwen geen verplichtingen in voor huurders.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ) en na het vestigen van erfpacht of opstalrecht, geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
Hierin wordt een onderscheid gemaakt voor het boetebedrag tussen residentiële en niet-residentiële gebouwen:
1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met 200.000 euro;
2° voor een residentiële gebouweenheid: van 500 euro tot en met 5.000 euro.
```

### flemish-residential-renovation-obligation p-b134a154a60949b85135934a (cited by lk-b1317e6b-b709-428b-9228-e8179d23d1ef, lk-c7b46d43-baac-4a29-9bef-f7a722902702, lk-d0f5f39c-e254-47e7-8348-151b36b490dd, lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714)

```text
de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen.
Indien het label niet tijdig behaald wordt, kan een administratieve geldboete opgelegd worden van 500 euro tot 200.000 euro. Er wordt dan een nieuwe termijn opgelegd waarbinnen het label moet behaald worden.
Bijzondere situaties
Wat bij slopen en bij tijdelijke constructies?
Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.
Tijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting.
Geldt de renovatieverplichting voor een residentieel beschermd gebouw (erfgoed)?
Een woongebouw dat een beschermd monument, stads- of dorpsgezicht is of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, is vrijgesteld van de renovatieverplichting voor residentiële gebouwen.
Vallen een vakantiewoning of een tweede verblijf onder de renovatieverplichting?
Ja, de renovatieverplichting geldt voor alle residentiële gebouweenheden. Het maakt daarbij dus niet uit of er al dan niet een domicilie gevestigd is of er al dan niet permanente bewoning is en of er al dan niet een recreatief karakter is. De renovatieverplichting geldt dus ook voor vakantiewoningen en tweede verblijven.
Geldt de renovatieverplichting ook bij de aankoop van 1 appartement binnen een gebouw met mede-eigendom?
Ja. Het renoveren tot label D of beter is een wettelijke verplichting voor elk appartement dat vanaf 2023 wordt aangekocht, ook als de andere appartementen niet van eigenaar veranderen. Voor de renovatie kunnen werken nodig zijn aan delen van het gebouw die eigendom zijn van de gemeenschap, zoals de schildelen of collectieve verwarming.
Wettelijk verplichte werken kunnen beslist worden met een gewone meerderheid (50% + 1).
Het weigeren van deze werken is voor de andere eigenaren geen goede zaak. Op termijn zal ook hun appartement verkocht worden en onder de renovatieverplichting vallen. Het blokkeren van de nodige energetische renovatiewerken aan de gemeenschappelijke delen doet dus de toekomstige waarde van alle appartementen in het gebouw verminderen.
Als op de algemene vergadering niet de nodige meerderheid zou behaald worden om wettelijk verplichte werken uit te voeren, bvb. dakisolatie of de renovatieverplichting, kan de mede-eigenaar naar de vrederechter gaan om een beslissing die hem een persoonlijk nadeel oplevert, nietig te laten verklaren.
Wat als er ook een niet-residentiële functie voorkomt in de woning of het appartement, bijv. een dokterspraktijk?
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten. Om te weten of een gebouweenheid onder de residentiële of onder de niet-residentiële renovatieverplichting valt, wordt er gekeken naar de hoofdbestemming. Dit is de bestemming die de grootste bruikbare vloeroppervlakte inneemt.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid sowieso niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming gelijk is aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel kan bepaald worden, is de hoofdbestemming van de gebouweenheid niet-residentieel en valt de gebouweenheid onder de niet-residentiële renovatieverplichting.
Wat als het gebouw binnen de 6 jaar verandert van eigenaar?
```

### flemish-residential-renovation-obligation p-dd6f01cf80e41036f8b8a44a (context by lk-b1317e6b-b709-428b-9228-e8179d23d1ef, lk-c7b46d43-baac-4a29-9bef-f7a722902702, lk-d0f5f39c-e254-47e7-8348-151b36b490dd, lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714)

```text
De koper, erfpachter, opstalhouder of ontvanger van de schenking moet dan binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar of houder van de zakelijke rechten moest voldoen.
Een erfenis valt niet onder een notariële overdracht in volle eigendom en moet dus niet standaard aan de renovatieverplichting voldoen. Echter, bij een erfenis die plaatsvindt tijdens de looptijd van de renovatieverplichting moet de erfgenaam/legataris binnen de resterende termijn voldoen aan de eisen waaraan de erflater moest voldoen.
Wetgeving
Energiedecreet artikel 11.2/2.1.
Lees deze pagina in:
English
Ook interessant
Test-uw-EPC - Simuleer of vergelijk het EPC-label van een woning
Test-uw-EPC - Simuleer of vergelijk het EPC-label van een woningTest-uw-EPC - Simuleer of vergelijk het EPC-label van een woning
Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)
Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)
Verplichtingen voor niet-residentiële gebouwen
Verplichtingen voor niet-residentiële gebouwenVerplichtingen voor niet-residentiële gebouwen
Minimaal EPC-label vanaf 2030
Minimaal EPC-label vanaf 2030Minimaal EPC-label vanaf 2030
Sluit definitie
```

### flemish-energy-decree-2010 p-1a55164cf8b94935d4cb9031 (context by lk-b1317e6b-b709-428b-9228-e8179d23d1ef)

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

### flemish-energy-decree-2010 p-f50004e7d9f57bc9a33c9785 (cited by lk-b1317e6b-b709-428b-9228-e8179d23d1ef)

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

### flemish-energy-decree-2010 p-2ef28a7bf54b006eec38006f (context by lk-b1317e6b-b709-428b-9228-e8179d23d1ef)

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

### flemish-energy-decree-2010 p-073daf7decccfdac2a851688 (context by lk-b1317e6b-b709-428b-9228-e8179d23d1ef)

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

### flemish-energy-decree-2010 p-7f474f39f87c56e8e5237458 (cited by lk-b1317e6b-b709-428b-9228-e8179d23d1ef)

```text
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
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
```

### flemish-energy-decree-2010 p-9e23a406631f1739405a0ee7 (context by lk-b1317e6b-b709-428b-9228-e8179d23d1ef)

```text
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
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
```

### civil-code-book-3-property-2020 p-93109edfe96d7077624a8f81 (context by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
De volmacht kan algemeen of specifiek zijn en mag slechts gelden voor één algemene vergadering, tenzij gebruik wordt gemaakt van een algemene of specifieke notariële volmacht. Een volmacht verleend voor een algemene vergadering geldt ook voor de algemene vergadering die georganiseerd wordt omdat voor de eerste algemene vergadering het quorum niet werd bereikt, tenzij anders bepaald.
Niemand kan aan de stemming deelnemen, zelfs niet als lastgever of lasthebber, voor een groter aantal stemmen dan het totaal van de stemmen waarover de andere aanwezige of vertegenwoordigde mede-eigenaars beschikken.
Niemand mag meer dan drie volmachten aanvaarden. Een lasthebber mag evenwel meer dan drie volmachten krijgen als het totaal van de stemmen waarover hij zelf beschikt en die van zijn volmachtgevers niet meer dan 10 % bedraagt van het totaal aantal stemmen dat toekomt aan alle kavels van de mede-eigendom.
De syndicus kan niet als lasthebber van een mede-eigenaar optreden op een algemene vergadering, niettegenstaande zijn recht, wanneer hij mede-eigenaar is, om in die hoedanigheid deel te nemen aan de beraadslagingen van de vergadering.
§ 8. De beslissingen van de algemene vergadering worden genomen bij volstrekte meerderheid van de stemmen van de mede-eigenaars die op het ogenblik van de stemming aanwezig of vertegenwoordigd zijn, tenzij de wet een gekwalificeerde meerderheid vereist.
Voor de berekening van de vereiste meerderheid worden de onthoudingen, de blanco- en de ongeldige stemmen, niet beschouwd als uitgebrachte stemmen.
§ 9. Een lasthebber van de vereniging van mede-eigenaars of iemand die door haar in dienst is genomen of voor die vereniging diensten levert in het raam van enige andere overeenkomst, mag niet persoonlijk of bij volmacht deelnemen aan de beraadslagingen en de stemmingen over de opdracht die hem werd toevertrouwd.
§ 10. De syndicus stelt de notulen van de beslissingen op die worden genomen door de algemene vergadering met vermelding van de behaalde meerderheden en de naam van de mede-eigenaars die tegen hebben gestemd of zich hebben onthouden.
Deze notulen worden aan het einde van de zitting en na lezing ondertekend door de voorzitter van de algemene vergadering, door de bij de opening van de zitting aangewezen secretaris en door alle op dat ogenblik nog aanwezige mede-eigenaars of hun lasthebbers.
§ 11. De leden van de vereniging van mede-eigenaars kunnen, met eenparigheid, schriftelijk alle beslissingen nemen die tot de bevoegdheden van de algemene vergadering behoren, met uitzondering van die welke bij authentieke akte moeten worden verleden. De syndicus stelt hiervan notulen op.
§ 12. De syndicus neemt binnen dertig dagen na de algemene vergadering de beslissingen bedoeld in de paragrafen 10 en 11 op in het register bedoeld in artikel 3.93, § 4, en bezorgt die binnen diezelfde termijn aan elke titularis van een zakelijk recht op een kavel die, in voorkomend geval krachtens artikel 3.87, § 1, tweede lid, stemrecht heeft in de algemene vergadering en aan de andere syndici. Als een van hen het proces-verbaal niet binnen de gestelde termijn heeft ontvangen, brengt hij de syndicus daarvan schriftelijk op de hoogte.
```

### civil-code-book-3-property-2020 p-d4987256e73d842b06d14cf0 (cited by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
Art. 3.88. Algemene vergadering: besluitvorming
§ 1. De algemene vergadering beslist:
1° bij meerderheid van twee derde van de stemmen:
a) over iedere wijziging van de statuten voor zover zij slechts het genot, het gebruik of het beheer van de gemeenschappelijke gedeelten betreft, onverminderd artikel 3.85, § 2;
b) over alle werken betreffende de gemeenschappelijke gedeelten, met uitzondering van de wettelijk opgelegde werken en de werken tot behoud van het goed en daden van voorlopig beheer, waartoe kan worden besloten bij volstrekte meerderheid van de stemmen van de aanwezige of vertegenwoordigde mede-eigenaars, onverminderd artikel 3.89, § 5, 2° ;
c) over het bedrag van de opdrachten en contracten vanaf hetwelk mededinging verplicht is, behalve voor de in artikel 3.89, § 5, 2°, bedoelde daden;
d) met bijzondere motivering, over de werken aan bepaalde privatieve delen, die, om economische of technische redenen, zullen worden uitgevoerd door de vereniging van mede-eigenaars.
Deze beslissing wijzigt geenszins de verdeling van de kosten voor deze werken over de mede-eigenaars.
2° bij meerderheid van vier vijfden van de stemmen:
a) over iedere andere wijziging van de statuten, daarin begrepen de wijziging van de verdeling van de lasten van de mede-eigendom;
b) over de wijziging van de bestemming van het onroerend goed of van een deel daarvan;
c) over de heropbouw van het onroerend goed of de herstelling van het beschadigd gedeelte in geval van gedeeltelijke vernietiging;
d) over iedere verkrijging van nieuwe onroerende goederen bestemd om gemeenschappelijk te worden;
e) over alle daden van beschikking van gemeenschappelijke onroerende goederen. Dit omvat ook de wijziging van de zakelijke gebruiksrechten ten voordele van één mede-eigenaar op de gemeenschappelijke delen, op voorwaarde dat dit gemotiveerd wordt door het rechtmatig belang van de vereniging van mede-eigenaars, in voorkomend geval, tegen betaling van een vergoeding in verhouding tot de schade die zulks mocht veroorzaken;
f) over de wijziging van de statuten in functie van artikel 3.84, vierde lid;
g) over de verdeling van een kavel of over de volledige of gedeeltelijke vereniging van twee of meer kavels;
h)onder voorbehoud van artikel 3.92, § 1, zesde lid, over de volledige afbraak en heropbouw van het gebouw om redenen van hygiëne of veiligheid of wanneer de kostprijs voor de aanpassing van het gebouw aan de wettelijke bepalingen buitensporig zou zijn.
In dit geval kan een mede-eigenaar tegen vergoeding afstand doen van zijn kavel ten gunste van de andere mede-eigenaars, indien de waarde van de kavel lager is dan het aandeel dat hij moet betalen in de totale kosten van de werken. Bij gebrek aan overeenstemming wordt de vergoeding door de rechter vastgesteld op basis van de actuele marktwaarde van de betrokken kavel, zonder rekening te houden met de beslissing van de algemene vergadering.
§ 2. In geval van gehele of gedeeltelijke vernietiging, worden de vergoedingen die in de plaats komen van het vernietigde onroerend goed bij voorrang aangewend voor de heropbouw ervan, indien daartoe beslist wordt.
Onverminderd de vorderingen ingesteld tegen de mede-eigenaar, de bewoner of de derde, die aansprakelijk is voor het schadegeval, zijn de mede-eigenaars verplicht in geval van heropbouw of herstel bij te dragen in de kosten, naar evenredigheid van hun aandeel in de mede-eigendom.
```

### civil-code-book-3-property-2020 p-feaada7044df419c8b3beb24 (context by lk-c7b46d43-baac-4a29-9bef-f7a722902702)

```text
§ 3. Er wordt met eenparigheid van stemmen van alle mede-eigenaars beslist over elke wijziging van verdeling van de aandelen van de mede-eigendom, middels de overlegging van een verslag zoals bepaald in artikel 3.85, § 1, tweede lid.
Wanneer de algemene vergadering echter, met de door de wet vereiste meerderheid, besluit tot de werken, de verdeling of de vereniging van kavels of daden van beschikking, kan zij, met dezelfde gekwalificeerde meerderheid, beslissen over de wijziging van de verdeling van de aandelen van mede-eigendom in geval die wijziging noodzakelijk is.
Wanneer tot oprichting van deelverenigingen beslist wordt bij de door de wet vereiste meerderheid, kan de wijziging van de aandelen van de mede-eigendom die ingevolge deze wijziging noodzakelijk is, door de algemene vergadering bij dezelfde meerderheid worden beslist.
De algemene vergadering beslist eveneens met eenparigheid van stemmen van alle mede-eigenaars over de volledige afbraak en heropbouw van het gebouw, wanneer de redenen vermeld in paragraaf 1, 2°, h), ontbreken.
§ 4. Wanneer de wet eenparigheid van alle mede-eigenaars voorschrijft en die in de algemene vergadering niet wordt bereikt door de afwezigheid van een of meerdere mede-eigenaars, zal er een nieuwe algemene vergadering bijeenkomen na een termijn van minstens dertig dagen waarin de betrokken beslissing met eenparigheid van stemmen van alle aanwezige of vertegenwoordigde mede-eigenaars kan worden genomen.
```

### flemish-energy-decree-2010 p-cd898b843bd279c5965ecddd (context by lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a)

```text
...
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (cited by lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (context by lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context by lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited by lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (context by lk-c975acd9-e5a8-4eb9-bc08-8e7c77f9c30a)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (context by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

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

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (cited by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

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

### flemish-energy-decree-2010 p-00fe90f3698c193dcca0fcde (context by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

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

### flemish-energy-decree-2010 p-88287c8ca7f8844a161b441e (context by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
40° /6 factureringsinformatie: de informatie die wordt verstrekt op een factuur van een afnemer, afgezien van een betalingsverzoek;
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
```

### flemish-energy-decree-2010 p-468516ec0598161f706a8331 (cited by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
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
```

### flemish-energy-decree-2010 p-a7fb04f81bac8b86c5357a5c (context by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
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
```

### flemish-energy-decree-2009 p-b21fe7f91539dd10aba46014 (context by lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
...
```

### flemish-energy-decree-2009 p-ff5763e6b81d210559a1a562 (cited by lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
§ 1. Als het VEKA vaststelt dat in strijd met artikel 11.2/2.1 de door de Vlaamse Regering vastgestelde minimale eisen voor een renovatie of het minimale energieprestatielabel bij residentiële gebouwen of niet-residentiële gebouwen niet werden gerespecteerd, dan kan het VEKA aan de natuurlijke persoon of de rechtspersoon op wie de verplichting rust per gebouweenheid die niet voldoet een administratieve geldboete opleggen:
1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met
200.000 euro;
2° voor een residentiële gebouweenheid: van 500 euro tot en met 5000 euro..
Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd.
Als de natuurlijke persoon of de rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen, als bedoeld in het eerste lid. Als nog steeds niet aan de verplichting werd voldaan, bedraagt in afwijking van het eerste lid, 2°, de maximumboete voor residentiële gebouweenheden in dat geval bij herhaling 10.000 euro.Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2/2.1 vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-6aa9115e9b0b8acc9f73d64f (context by lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```


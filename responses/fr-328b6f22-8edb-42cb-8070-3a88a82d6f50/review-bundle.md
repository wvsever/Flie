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

## lk-107b4a38-d832-41e2-a4c7-c80d687c884e

- inputSha256: `21f77361ca0764ee40187fd992ea88286028812932032963c3d56eea4bb31229`
- dependencyDigests: `{}`
- passages: flemish-lez-government-decree-2016/p-3e56d708183beb457290c35a (context), flemish-lez-government-decree-2016/p-cbb1937937a4eed606065065 (cited), flemish-lez-government-decree-2016/p-d767e9a6244b9658522eeb43 (cited), flemish-lez-government-decree-2016/p-b399e5b695586432182a0f88 (context), flemish-lez-government-decree-2016/p-cf8d891e07476c5bd28d61e3 (cited), flemish-lez-government-decree-2016/p-761ac3c954463815e1dbd353 (context), flemish-lez-government-decree-2016/p-204aa6b2137addf802d32781 (cited), flemish-lez-government-decree-2016/p-8cfb456566786e9647008033 (context), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-government-decree-2025-11-28/p-dfa4006431711e90e86b8cf9 (context), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (cited), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-107b4a38-d832-41e2-a4c7-c80d687c884e","kind":"definition","title":"Flemish government decree of 26 February 2016 on LEZ, art. 2 § 3, 4°, and § 4 (Codex version from 15 December 2025): for an N2 vehicle with a reference mass of at most 2610 kg whose emission standard is unknown (Belgian vehicle: not in the Crossroads Bank for Vehicles; foreign vehicle: not on the registration certificate or not in the foreign register data reachable through the national contact point), the standard is derived from the date of first registration in Belgium or abroad: euro I from 1 October 1993, euro II from 1 October 1996, euro III from 1 October 2001, euro IV from 1 October 2006, euro 5 from 1 January 2012, euro 6 from 1 September 2016 and euro 6d from 1 January 2022; the derived standard is entered in the LEZ database","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"§3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig. Voor binnenlandse voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de Kruispuntbank. Voor buitenlandse voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ."},{"id":"e2","sourceId":"flemish-lez-government-decree-2016","passageId":"p-d767e9a6244b9658522eeb43","versionId":"1535122","versionStart":"2025-12-15","quote":"4° voor voertuigen van de categorie N2 met een referentiemassa van maximaal 2610 kg:\ndatum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm\nvanaf 1 oktober 1993 tot en met 30 september 1996 euro I\nvanaf 1 oktober 1996 tot en met 30 september 2001 euro II\nvanaf 1 oktober 2001 tot en met 30 september 2006 euro III\nvanaf 1 oktober 2006 tot en met 31 december 2011 euro IV\nvanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5\nvanaf 1 september 2016 tot en met 31 december 2021 euro 6\nVanaf 1 januari 2022 euro 6d"},{"id":"e3","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cf8d891e07476c5bd28d61e3","versionId":"1535122","versionStart":"2025-12-15","quote":"§4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt opgenomen in de LEZ-databank."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-204aa6b2137addf802d32781","versionId":"1535122","versionStart":"2025-12-15","quote":"5° referentiemassa: de referentiemassa, vermeld in artikel 3, punt 3, van de voormelde verordening (EG) nr. 715/2007;"},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:"},{"id":"e6","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"In artikel 2 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 6 september 2019, 22 september 2023 en 26 april 2024, wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-5eb532cb5c7e17e243841078","versionId":"1535067","versionStart":"2025-12-15","quote":"In artikel 2 van hetzelfde besluit wordt een zesde paragraaf toegevoegd:"}],"actor":{"text":"The holder of an N2 vehicle with a reference mass of at most 2610 kg whose emission standard is unknown. The text does not name who derives the standard; it says that the derived standard is entered in the LEZ database.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Where the emission standard is unknown it is determined from the date of first registration of the vehicle in Belgium or abroad using the table of § 3, 4°, and the derived standard is entered in the LEZ database.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Unknown means: for Belgian vehicles, not recorded in the Crossroads Bank; for foreign vehicles, not on the registration certificate, or not in the foreign register data reachable through the national contact point for managing and enforcing a LEZ.","evidenceIds":["e1"]},{"text":"Reference mass is that of art. 3, point 3, of Regulation (EC) No 715/2007.","evidenceIds":["e4"]}],"timing":[{"text":"From 27 April 2024 the decree of 22 September 2023 replaced the table of § 3, 4° by this wording; the earlier table is lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65. The dates in the table are dates of first registration, not start dates of the rule.","evidenceIds":["e5","e2"]}],"quantities":[{"text":"Date of first registration: 1 October 1993 to 30 September 1996 euro I; 1 October 1996 to 30 September 2001 euro II; 1 October 2001 to 30 September 2006 euro III; 1 October 2006 to 31 December 2011 euro IV; 1 January 2012 to 31 August 2016 euro 5; 1 September 2016 to 31 December 2021 euro 6; from 1 January 2022 euro 6d.","evidenceIds":["e2"]},{"text":"Reference mass of at most 2610 kg.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 26 February 2016 on low-emission zones (SHA-256 17924cb5…), which already contains the changes of the government decree of 28 November 2025 (in force 15 December 2025). Codex records, in the metadata of the 28 November 2025 decree and not in a quotable passage, an action for annulment before the Council of State (G/A 247.278/XIV-40.059) still pending; its outcome, and whether the quoted versions are still in force on 9 December 2026, were not verified.","A derived standard is a fallback, not the vehicle's actual standard; the holder can have the LEZ database adjusted under art. 2 § 5 (lk-953da155-3e85-4901-aa95-7eae766df984). The other tables of § 3 are lk-67011b2d-b791-44e3-a830-19af9a184999 (M1, N1 and M2), lk-b47bf89e-3148-443d-9649-c3d6d95daf08 (M3, N2 over 2610 kg and N3) and lk-6d19af6a-fdd0-45d4-8f06-94110d931dc1 (T of 130 kW or more).","Regulation (EC) No 715/2007 (art. 3, point 3, reference mass) is not archived and was not read; whether a given vehicle is N2 depends on the classification in the royal decree of 15 March 1968, not checked here.","Flie can show the derived standard as an estimate next to the company's own recorded standard, but must not present it as the official value in the LEZ database.","LR5 improvement 2026-12-25: split from the compound record lk-47e281fc-b2e5-4348-9642-409303d20271; this record states only the derivation table of art. 2 § 3, 4° (N2 up to 2610 kg), which the decree of 22 September 2023 replaced separately, with the general test of § 3 and § 4. The full table is now quoted. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47e281fc-b2e5-4348-9642-409303d20271","evidenceIds":["e2"],"note":"Atomic successor: art. 2 § 3, 4° (derivation table for N2 up to 2610 kg) with § 4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e1","e2","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of the government decree of 26 February 2016. The decree of 28 November 2025 replaced only § 1 of art. 2 and added a § 6 on evaluation, so the wording quoted here is older; the consolidated text before 15 December 2025 is not archived. The table of § 3, 4° has this wording since 27 April 2024 (decree of 22 September 2023)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-489bc03b-d974-4afb-b34e-cc17de8b0584

- inputSha256: `575822f9d64bd5b7d20bc780a26e17f48dd099e1f6bdd50e46d4e5958c0beb88`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-b393dce7e28eb2b98af31678 (context), flemish-lez-decree-2015/p-d3541c15746e7eaee55773c6 (cited), flemish-lez-decree-2015/p-59f85e62fc8bb49fa3f0fa66 (context), flemish-lez-government-decree-2016/p-7ec2adc337ffd1ad0a236fe7 (context), flemish-lez-government-decree-2016/p-73690381e41ae8e949c5f69c (cited), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-489bc03b-d974-4afb-b34e-cc17de8b0584","kind":"reference","title":"Flemish LEZ decree of 27 November 2015, art. 4 § 1 (version from 1 March 2016): the Flemish Government determines the motor vehicles that are admitted to a LEZ without more, where applicable with a registration with a municipality that introduces a LEZ, and determines the cases in which that registration is mandatory","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-d3541c15746e7eaee55773c6","versionId":"1278503","versionStart":"2016-03-01","quote":"§ 1. De Vlaamse Regering bepaalt de motorvoertuigen waarvoor de toegang tot een LEZ zonder meer toegelaten is, met in voorkomend geval een registratie bij een gemeente die een LEZ op haar grondgebied invoert."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-d3541c15746e7eaee55773c6","versionId":"1278503","versionStart":"2016-03-01","quote":"De Vlaamse Regering bepaalt de gevallen waarin de registratie, vermeld in het eerste lid, verplicht is."},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-73690381e41ae8e949c5f69c","versionId":"1286759","versionStart":"2016-03-01","quote":"De volgende regelgevende teksten treden in werking op 1 maart 2016:\n1° het decreet van 27 november 2015;"}],"actor":{"text":"The Flemish Government.","evidenceIds":["e1","e2"]},"action":{"text":"Determines which motor vehicles have access to a LEZ without more, where applicable with a registration with the municipality, and the cases in which that registration is mandatory.","evidenceIds":["e1","e2"]},"timing":[{"text":"Art. 4 in its version from 1 March 2016 (Codex version date); the decree entered into force on 1 March 2016.","evidenceIds":["e1","e2","e9"]}],"limitations":["Successors of lk-2fb046b9-1a83-4e02-8d54-e3c86deda756: lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa (definition of a LEZ, art. 3 § 1), lk-810739b7-e49f-420a-9bc5-a24cfed73d81 (municipal power to introduce a LEZ, art. 3 § 2), lk-489bc03b-d974-4afb-b34e-cc17de8b0584 (Flemish Government sets the vehicles admitted without more and the cases of mandatory registration, art. 4 § 1), lk-83e530f3-243f-48c3-9289-1e1422f3aa2f (municipal ban or discouraging conditions for other vehicles, art. 4 § 2) and lk-824b16a0-dd6f-40d7-86a0-9ea56788966c (placing of the LEZ traffic signs, art. 3 § 3, with arts. 4, 7 and 10 of the decree of 16 May 2008).","Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (source flemish-lez-decree-2015, SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 25 December 2026, and any amendment after the copy was made, was not verified.","The Government's own rules (art. 2 § 1 and art. 4 of the government decree of 26 February 2016, in their successive versions) are in other records, for example lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a and lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6; they are not stated here.","LR5 improvement 2026-12-25: split from the compound record lk-2fb046b9-1a83-4e02-8d54-e3c86deda756; this record states only the Flemish Government's power under art. 4 § 1, both paragraphs, including the mandatory-registration cases that the original did not state. Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2fb046b9-1a83-4e02-8d54-e3c86deda756","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original: the Flemish Government's power on admitted vehicles and registration, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e9","e1"],"note":"Art. 9 of the Flemish Government decree of 26 February 2016 puts the LEZ decree of 27 November 2015 in force on 1 March 2016; the quoted article version dates from that day, with no later version in the archived copy. A given zone starts only with the regulation of its municipality."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4c774075-b294-4994-bab8-587707aff778

- inputSha256: `50c35606d78c9d9bf2d0fe80feca199d7cce0ae0af251591da1f16283067e09e`
- dependencyDigests: `{}`
- passages: flemish-lez-government-decree-2016/p-329b50e8da5ec978ff6ba984 (context), flemish-lez-government-decree-2016/p-f5046af1d31356406d45c642 (cited), flemish-lez-government-decree-2016/p-8ba5cb54f1aefbb5994d439f (context), flemish-lez-government-decree-2016/p-8cfb456566786e9647008033 (context), flemish-lez-government-decree-2016/p-e47db4874232a40449dc291f (cited), flemish-lez-decree-2015/p-d3541c15746e7eaee55773c6 (context), flemish-lez-decree-2015/p-59f85e62fc8bb49fa3f0fa66 (cited), flemish-lez-decree-2015/p-5e1bba7fc8ff1b8dcb564f3b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c774075-b294-4994-bab8-587707aff778","kind":"threshold","title":"Flemish government decree of 26 February 2016 on LEZ, art. 1, 13° (version from 27 April 2024) and art. 3, 3° and 4°, first sentence (as replaced from 15 December 2025): where a municipality subjects access to its LEZ to conditions under art. 4 § 2 of the LEZ decree of 27 November 2015, any vehicle may be given a LEZ day pass for at most twelve days a year, without further emission differentiation; a LEZ day pass is a paid permission giving one specific motor vehicle access to the LEZ, valid only on the calendar day for which it was bought until 6.00 on the next calendar day; the municipalities set the further conditions of grant","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-government-decree-2016","passageId":"p-f5046af1d31356406d45c642","versionId":"1485924","versionStart":"2024-04-27","quote":"13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien."},{"id":"e2","sourceId":"flemish-lez-government-decree-2016","passageId":"p-e47db4874232a40449dc291f","versionId":"1535123","versionStart":"2025-12-15","quote":"Bij de onderwerping aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, §2, van het decreet van 27 november 2015 gelden de volgende bepalingen:"},{"id":"e3","sourceId":"flemish-lez-government-decree-2016","passageId":"p-e47db4874232a40449dc291f","versionId":"1535123","versionStart":"2025-12-15","quote":"3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie op basis van emissies vereist;"},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-e47db4874232a40449dc291f","versionId":"1535123","versionStart":"2025-12-15","quote":"4° de gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas."},{"id":"e5","sourceId":"flemish-lez-decree-2015","passageId":"p-59f85e62fc8bb49fa3f0fa66","versionId":"1278503","versionStart":"2016-03-01","quote":"§ 2. Voor de motorvoertuigen die niet onder toepassing van paragraaf 1 vallen, onderwerpt de gemeente die op haar grondgebied een LEZ invoert, de toegang tot de LEZ aan een verbod of aan voorwaarden die van dien aard zijn dat zij het gebruik van de LEZ door voertuigen die milieuhinder veroorzaken, afremmen."}],"actor":{"text":"A Flemish municipality that introduces a LEZ and subjects access to conditions for motor vehicles not covered by art. 4 § 1 of the decree of 27 November 2015.","evidenceIds":["e2","e5"]},"action":{"text":"May grant any vehicle a LEZ day pass for at most twelve days a year, under the further conditions of grant that it sets.","evidenceIds":["e3","e4"]},"conditions":[{"text":"A day pass is paid, gives one specific motor vehicle access to the LEZ and is valid only on the calendar day for which it was bought, until 6.00 on the next calendar day.","evidenceIds":["e1"]},{"text":"No further emission differentiation is required when a day pass is granted.","evidenceIds":["e3"]},{"text":"Point 3° applies 'met behoud van de toepassing van punt 2°', that is without prejudice to point 2° on individual permits (lk-dd9d7672-e2ae-4964-9063-4a76af3efb58).","evidenceIds":["e3"]}],"timing":[{"text":"A day pass is valid until 6.00 on the calendar day after the day for which it was bought.","evidenceIds":["e1"]},{"text":"Art. 1 version from 27 April 2024; art. 3 version from 15 December 2025.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"At most twelve day-pass days per year for any vehicle.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 26 February 2016 on low-emission zones (SHA-256 17924cb5…), which already contains the changes of the government decree of 28 November 2025 (in force 15 December 2025). Codex records, in the metadata of the 28 November 2025 decree and not in a quotable passage, an action for annulment before the Council of State (G/A 247.278/XIV-40.059) still pending; its outcome, and whether the quoted versions are still in force on 9 December 2026, were not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","The text does not say whether the twelve days count per calendar year, per number plate or per municipality; that is left to the further conditions set by each municipality, which are not part of these sources. Prices are in municipal regulations, not here.","For Flie: a company may note the day passes it bought per vehicle; Flie buys nothing and must not present a vehicle as admitted without the municipality's confirmation.","LR5 improvement 2026-12-25: split from the compound record lk-7fc5e6aa-a5bf-4925-9560-022e08ed2b41; this record states only the LEZ day pass (art. 1, 13°, and art. 3, 3° and the first sentence of 4°), which has its own conditions and limits, separate from the individual permit. Adds the framing sentence of art. 3 and art. 4 § 2 of the decree of 27 November 2015. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7fc5e6aa-a5bf-4925-9560-022e08ed2b41","evidenceIds":["e3"],"note":"Atomic successor: the LEZ day pass (art. 1, 13°; art. 3, 3° and 4°, first sentence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of art. 3 of the government decree of 26 February 2016, as replaced by the decree of 28 November 2025. The definition of the day pass in art. 1, 13° is older (27 April 2024); the twelve-day limit may have applied before in the earlier wording of art. 3, which is not archived in consolidated form."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-810739b7-e49f-420a-9bc5-a24cfed73d81

- inputSha256: `0af0e8153568f55034aacc5f009bb07e3deb8757f0da440c3a95318c2e671281`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-c325ce9e30cd4611c43da583 (context), flemish-lez-decree-2015/p-223bde785245491726227446 (cited), flemish-lez-decree-2015/p-b393dce7e28eb2b98af31678 (context), flemish-lez-government-decree-2016/p-7ec2adc337ffd1ad0a236fe7 (context), flemish-lez-government-decree-2016/p-73690381e41ae8e949c5f69c (cited), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-810739b7-e49f-420a-9bc5-a24cfed73d81","kind":"reference","title":"Flemish LEZ decree of 27 November 2015, art. 3 § 2 (version from 1 March 2016): a municipality may introduce a low-emission zone by municipal regulation on the municipal and regional roads in its territory, except motorways","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-223bde785245491726227446","versionId":"1278502","versionStart":"2016-03-01","quote":"§ 2. Een gemeente kan met een gemeentelijk reglement een LEZ invoeren op de gemeente- en de gewestwegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen."},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-73690381e41ae8e949c5f69c","versionId":"1286759","versionStart":"2016-03-01","quote":"De volgende regelgevende teksten treden in werking op 1 maart 2016:\n1° het decreet van 27 november 2015;"}],"actor":{"text":"A Flemish municipality.","evidenceIds":["e1"]},"action":{"text":"May introduce a LEZ by municipal regulation on the municipal and regional roads in its territory.","evidenceIds":["e1"]},"conditions":[{"text":"The LEZ is introduced by a municipal regulation and covers only roads in the municipality's territory.","evidenceIds":["e1"]}],"exceptions":[{"text":"Motorways are excluded.","evidenceIds":["e1"]}],"timing":[{"text":"Art. 3 in its version from 1 March 2016 (Codex version date); the decree entered into force on 1 March 2016.","evidenceIds":["e1","e9"]}],"limitations":["Successors of lk-2fb046b9-1a83-4e02-8d54-e3c86deda756: lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa (definition of a LEZ, art. 3 § 1), lk-810739b7-e49f-420a-9bc5-a24cfed73d81 (municipal power to introduce a LEZ, art. 3 § 2), lk-489bc03b-d974-4afb-b34e-cc17de8b0584 (Flemish Government sets the vehicles admitted without more and the cases of mandatory registration, art. 4 § 1), lk-83e530f3-243f-48c3-9289-1e1422f3aa2f (municipal ban or discouraging conditions for other vehicles, art. 4 § 2) and lk-824b16a0-dd6f-40d7-86a0-9ea56788966c (placing of the LEZ traffic signs, art. 3 § 3, with arts. 4, 7 and 10 of the decree of 16 May 2008).","Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (source flemish-lez-decree-2015, SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 25 December 2026, and any amendment after the copy was made, was not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street.","Where the LEZ traffic signs of such a zone must be placed on a regional road, art. 3 § 3, second paragraph, makes art. 4 of the decree of 16 May 2008 (approval by the Flemish Government) always applicable; that rule is in lk-824b16a0-dd6f-40d7-86a0-9ea56788966c.","LR5 improvement 2026-12-25: split from the compound record lk-2fb046b9-1a83-4e02-8d54-e3c86deda756; this record states only the municipal power to introduce a LEZ and the motorway exclusion (art. 3 § 2). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2fb046b9-1a83-4e02-8d54-e3c86deda756","evidenceIds":["e1"],"note":"Atomic successor of the compound original: the municipal power to introduce a LEZ, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e9","e1"],"note":"Art. 9 of the Flemish Government decree of 26 February 2016 puts the LEZ decree of 27 November 2015 in force on 1 March 2016; the quoted article version dates from that day, with no later version in the archived copy. A given zone starts only with the regulation of its municipality."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-83e530f3-243f-48c3-9289-1e1422f3aa2f

- inputSha256: `bd7174b851192cfc50c6fadf5437b57c3a1417eb61e6f6e7814823083891f1e0`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-d3541c15746e7eaee55773c6 (context), flemish-lez-decree-2015/p-59f85e62fc8bb49fa3f0fa66 (cited), flemish-lez-decree-2015/p-5e1bba7fc8ff1b8dcb564f3b (context), flemish-lez-government-decree-2016/p-7ec2adc337ffd1ad0a236fe7 (context), flemish-lez-government-decree-2016/p-73690381e41ae8e949c5f69c (cited), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-83e530f3-243f-48c3-9289-1e1422f3aa2f","kind":"obligation","title":"Flemish LEZ decree of 27 November 2015, art. 4 § 2 (version from 1 March 2016): for motor vehicles not admitted under § 1, the municipality that introduces a LEZ subjects access to a ban or to conditions such that they curb the use of the LEZ by vehicles causing environmental nuisance; the Flemish Government may set detailed rules on those conditions and that ban","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-59f85e62fc8bb49fa3f0fa66","versionId":"1278503","versionStart":"2016-03-01","quote":"§ 2. Voor de motorvoertuigen die niet onder toepassing van paragraaf 1 vallen, onderwerpt de gemeente die op haar grondgebied een LEZ invoert, de toegang tot de LEZ aan een verbod of aan voorwaarden die van dien aard zijn dat zij het gebruik van de LEZ door voertuigen die milieuhinder veroorzaken, afremmen."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-59f85e62fc8bb49fa3f0fa66","versionId":"1278503","versionStart":"2016-03-01","quote":"De Vlaamse Regering kan nadere regels bepalen met betrekking tot de voorwaarden en het verbod, vermeld in het eerste lid."},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-73690381e41ae8e949c5f69c","versionId":"1286759","versionStart":"2016-03-01","quote":"De volgende regelgevende teksten treden in werking op 1 maart 2016:\n1° het decreet van 27 november 2015;"}],"actor":{"text":"A Flemish municipality that introduces a LEZ in its territory; the Flemish Government for the detailed rules.","evidenceIds":["e1","e2"]},"action":{"text":"Subjects access to the LEZ by motor vehicles not admitted under § 1 to a ban or to conditions that curb the use of the LEZ by vehicles causing environmental nuisance.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to motor vehicles that do not fall under art. 4 § 1 (vehicles the Flemish Government admits without more).","evidenceIds":["e1"]},{"text":"The Flemish Government may set detailed rules on the conditions and the ban.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 4 in its version from 1 March 2016 (Codex version date); the decree entered into force on 1 March 2016.","evidenceIds":["e1","e2","e9"]}],"limitations":["Successors of lk-2fb046b9-1a83-4e02-8d54-e3c86deda756: lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa (definition of a LEZ, art. 3 § 1), lk-810739b7-e49f-420a-9bc5-a24cfed73d81 (municipal power to introduce a LEZ, art. 3 § 2), lk-489bc03b-d974-4afb-b34e-cc17de8b0584 (Flemish Government sets the vehicles admitted without more and the cases of mandatory registration, art. 4 § 1), lk-83e530f3-243f-48c3-9289-1e1422f3aa2f (municipal ban or discouraging conditions for other vehicles, art. 4 § 2) and lk-824b16a0-dd6f-40d7-86a0-9ea56788966c (placing of the LEZ traffic signs, art. 3 § 3, with arts. 4, 7 and 10 of the decree of 16 May 2008).","Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (source flemish-lez-decree-2015, SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 25 December 2026, and any amendment after the copy was made, was not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street.","The detailed rules the Flemish Government set in the government decree of 26 February 2016 are not stated here.","LR5 improvement 2026-12-25: split from the compound record lk-2fb046b9-1a83-4e02-8d54-e3c86deda756; this record states only the municipal ban or conditions for vehicles not admitted under § 1 and the Government's power to set detailed rules (art. 4 § 2, both paragraphs). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2fb046b9-1a83-4e02-8d54-e3c86deda756","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original: the municipal ban or conditions, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e9","e1"],"note":"Art. 9 of the Flemish Government decree of 26 February 2016 puts the LEZ decree of 27 November 2015 in force on 1 March 2016; the quoted article version dates from that day, with no later version in the archived copy. A given zone starts only with the regulation of its municipality."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-af9c3288-70c6-4d26-984e-f1eacc185779

- inputSha256: `3183df36d57bd931c957d3478d914734dcf1a8c4f1237138a77a943d64759a9b`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-7d833016bfc686fb4829d0dd (cited), flemish-lez-decree-2015/p-5dcf20cb18fda82669261b15 (cited), flemish-lez-decree-2015/p-d6142988315a3538cabfc89f (context), flemish-lez-decree-2015/p-8fa3481456d24e5def462c39 (context), flemish-lez-decree-2015/p-e8cb0a5a8276127101012edf (cited), flemish-lez-decree-2015/p-c6d391b5b1f6f9ead471a5f7 (context), flemish-lez-decree-2015/p-6b9489f112a8dde2b7b1ee41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af9c3288-70c6-4d26-984e-f1eacc185779","kind":"deadline","title":"Flemish LEZ decree of 27 November 2015, art. 10 § 3 (version from 20 July 2024): where the municipality applies administrative fines, the fining officer, within fifteen days of receiving the report of finding, informs the offender by secured dispatch or ordinary letter of the facts found, the infringement and the amount of the administrative fine; the fine must be paid within thirty days of that notice unless the offender has, within that period, sent written defences, with any supporting documents, to the fining officer by secured dispatch","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-5dcf20cb18fda82669261b15","versionId":"1510799","versionStart":"2024-07-20","quote":"§3. Binnen vijftien dagen na de ontvangst van het verslag van vaststelling, vermeld in artikel 8/1, §3, tweede lid, deelt de beboetingsambtenaar met een beveiligde zending of met een gewone brief aan de overtreder de gegevens mee van de vastgestelde feiten en de begane inbreuk, alsook het bedrag van de administratieve geldboete.\nDe administratieve geldboete moet betaald worden binnen dertig dagen na de kennisgeving ervan, tenzij de overtreder binnen die termijn schriftelijk met een beveiligde zending zijn verweermiddelen, in voorkomend geval met inbegrip van de bewijsstukken heeft bezorgd aan de beboetingsambtenaar."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-e8cb0a5a8276127101012edf","versionId":"1376174","versionStart":"2019-06-27","quote":"Als de gemeente met toepassing van artikel 10 administratieve geldboeten bepaalt, wordt binnen vijftien dagen nadat het verslag van vaststelling opgesteld is, een kopie van dat verslag bezorgd aan de beboetingsambtenaar."},{"id":"e3","sourceId":"flemish-lez-decree-2015","passageId":"p-7d833016bfc686fb4829d0dd","versionId":"1510799","versionStart":"2024-07-20","quote":"§2. De administratieve geldboete, vermeld in paragraaf 1, wordt opgelegd door de beboetingsambtenaar.\nDe beboetingsambtenaar, vermeld in het eerste lid, wordt door de gemeenteraad aangewezen en kan niet tegelijkertijd de persoon zijn die, met toepassing van artikel 8, de inbreuken vaststelt."}],"actor":{"text":"The municipal fining officer (designated by the municipal council) and the offender.","evidenceIds":["e1","e3"]},"action":{"text":"The fining officer notifies the offender of the facts, the infringement and the amount of the fine; the offender pays the fine or sends written defences by secured dispatch.","evidenceIds":["e1"]},"conditions":[{"text":"The municipality applies administrative fines under art. 10; a copy of the report of finding is then sent to the fining officer within fifteen days of its being drawn up.","evidenceIds":["e2"]},{"text":"The fining officer cannot also be the person who finds the infringements under art. 8.","evidenceIds":["e3"]}],"timing":[{"text":"Notice within fifteen days of the fining officer's receipt of the report of finding.","evidenceIds":["e1"]},{"text":"Payment, or written defences by secured dispatch, within thirty days of the notice.","evidenceIds":["e1"]},{"text":"Art. 10 version from 20 July 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 9 December 2026, and any amendment after the copy was made, was not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","\"Beveiligde zending\" is defined by reference to the Flemish Spatial Planning Code (decree art. 2, 3°), which was not read; which channels count (registered letter, electronic) was not verified.","Who must name the driver when contesting is in lk-f070e236-ca3d-4e12-8ff2-bd216a4a9edb; the decision on the defences is in lk-afc4c797-d2c3-4232-990b-f0dd612abe0b and the appeal in lk-d550adbf-a7d9-44f6-a27d-83f2828301da. Art. 10 § 6 (when the fine decision becomes enforceable) was read and is not claimed here.","For Flie: a company may note the date of a fine notice to follow the thirty-day period; Flie sends nothing to a fining officer.","LR5 improvement 2026-12-25: split from the compound record lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7; this record states only the fine notice and the payment or defence period of art. 10 § 3, which has its own trigger, separate from the presumption of art. 8/1 and the later steps of art. 10 §§ 4-5. Adds the transmission of the report to the fining officer (art. 8/1 § 3) and the designation of the fining officer (art. 10 § 2). Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7","evidenceIds":["e1"],"note":"Atomic successor: art. 10 § 3 (fine notice and payment or defence period)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 10 of the LEZ decree of 27 November 2015. The act that changed art. 10 is not archived; earlier limits may have applied to earlier facts."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-afc4c797-d2c3-4232-990b-f0dd612abe0b

- inputSha256: `5adca314b4e2d0d6e21200681ac8ee48302bbd1150e95e8e683c9594fc0b7bc8`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-5dcf20cb18fda82669261b15 (context), flemish-lez-decree-2015/p-d6142988315a3538cabfc89f (cited), flemish-lez-decree-2015/p-c96fa48ecd6e415249b1e167 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afc4c797-d2c3-4232-990b-f0dd612abe0b","kind":"deadline","title":"Flemish LEZ decree of 27 November 2015, art. 10 § 4 (version from 20 July 2024): the fining officer decides on the defences: where the number-plate holder rebutted the presumption and the defences are declared admissible and well-founded, the holder is informed; where the holder named the driver under art. 8/1 § 2, the officer informs the named offender, by secured dispatch or ordinary letter within fifteen days of declaring the defences well-founded, of the facts, the infringement and the fine, which is paid within thirty days of that notice unless that offender sends written defences by secured dispatch within that period; where the defences are declared inadmissible or unfounded, the offender is informed by secured dispatch or ordinary letter, with the fine payable within thirty days of that notice; if that declaration is not sent within ninety days of receipt of the defence, the contested fine decision lapses","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-d6142988315a3538cabfc89f","versionId":"1510799","versionStart":"2024-07-20","quote":"§4. Als de titularis van de nummerplaat in zijn verweermiddelen het vermoeden, vermeld in artikel 8/1, §1, heeft weerlegd en de beboetingsambtenaar de verweermiddelen ontvankelijk en gegrond verklaart, brengt hij de titularis van de nummerplaat op de hoogte van zijn beslissing."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-d6142988315a3538cabfc89f","versionId":"1510799","versionStart":"2024-07-20","quote":"Als de titularis van de nummerplaat conform artikel 8/1, §2, de identiteit van de bestuurder kenbaar heeft gemaakt, deelt de beboetingsambtenaar met een beveiligde zending of met een gewone brief binnen vijftien dagen na de gegrondverklaring van de verweermiddelen, vermeld in het eerste lid, aan de aangewezen overtreder de gegevens van de vastgestelde feiten en de begane inbreuk mee, alsook het bedrag van de administratieve geldboete. De administratieve geldboete wordt binnen dertig dagen na de kennisgeving ervan betaald, tenzij de aangewezen overtreder binnen die termijn schriftelijk met een beveiligde zending zijn verweermiddelen, in voorkomend geval met inbegrip van de bewijsstukken, heeft bezorgd aan de beboetingsambtenaar."},{"id":"e3","sourceId":"flemish-lez-decree-2015","passageId":"p-d6142988315a3538cabfc89f","versionId":"1510799","versionStart":"2024-07-20","quote":"Als de beboetingsambtenaar de verweermiddelen niet ontvankelijk of niet gegrond verklaart, brengt hij de overtreder met een beveiligde zending of met een gewone brief op de hoogte van zijn beslissing, met vermelding van de te betalen administratieve geldboete die binnen dertig dagen na de kennisgeving van die beslissing wordt betaald."},{"id":"e4","sourceId":"flemish-lez-decree-2015","passageId":"p-d6142988315a3538cabfc89f","versionId":"1510799","versionStart":"2024-07-20","quote":"Als de beboetingsambtenaar de onontvankelijkheidsverklaring of de ongegrondverklaring van de verweermiddelen niet verstuurt binnen negentig dagen nadat hij het verweerschrift heeft ontvangen, vervalt de betwiste boetebeslissing."},{"id":"e5","sourceId":"flemish-lez-decree-2015","passageId":"p-d6142988315a3538cabfc89f","versionId":"1510799","versionStart":"2024-07-20","quote":"Als de beboetingsambtenaar de verweermiddelen ontvankelijk en gegrond verklaart, brengt hij de overtreder op de hoogte van zijn beslissing."}],"actor":{"text":"The municipal fining officer, the number-plate holder and, where named, the designated offender.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The fining officer declares the defences admissible and well-founded, or inadmissible or unfounded, and informs the holder, the named offender or the offender accordingly.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Where the plate holder named the driver in accordance with art. 8/1 § 2, the named offender is notified and has thirty days from that notice to pay or to send written defences by secured dispatch.","evidenceIds":["e2"]},{"text":"Where the defences are declared inadmissible or unfounded, the fine is paid within thirty days of notice of that decision.","evidenceIds":["e3"]}],"timing":[{"text":"Notice to a named offender within fifteen days of the declaration that the defences are well-founded.","evidenceIds":["e2"]},{"text":"Payment within thirty days of notice of a decision declaring the defences inadmissible or unfounded.","evidenceIds":["e3"]},{"text":"If the fining officer does not send the declaration of inadmissibility or unfoundedness within ninety days of receiving the defence, the contested fine decision lapses.","evidenceIds":["e4"]},{"text":"Art. 10 version from 20 July 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 9 December 2026, and any amendment after the copy was made, was not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","\"Beveiligde zending\" is defined by reference to the Flemish Spatial Planning Code (decree art. 2, 3°), which was not read; which channels count (registered letter, electronic) was not verified.","The fine notice and the first defence period are in lk-af9c3288-70c6-4d26-984e-f1eacc185779, the identification duty in lk-f070e236-ca3d-4e12-8ff2-bd216a4a9edb and the appeal against the decision in lk-d550adbf-a7d9-44f6-a27d-83f2828301da.","Flie must not name a driver to an authority on its own; any record of who drove a vehicle is the company's own data, to be checked by the company.","LR5 improvement 2026-12-25: split from the compound record lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7; this record states only the fining officer's decision on the defences and its time limits (art. 10 § 4), which has its own actor and trigger. The ninety-day lapse is stated as a consequence of the officer not sending the decision, not as an exception to the holder's duty. Adds the first, third and last sentences of § 4 (e1, e3, e5). Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7","evidenceIds":["e2"],"note":"Atomic successor: art. 10 § 4 (decision on the defences, notice to a named offender, ninety-day lapse)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of art. 10 of the LEZ decree of 27 November 2015. The act that changed art. 10 is not archived; earlier limits may have applied to earlier facts."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa

- inputSha256: `8ef42690944aba3ec19e84606bd74aea0a5aa15ba20d8aa4b19ba393b549d391`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-0f550b07b6ea7aeb5c426347 (context), flemish-lez-decree-2015/p-c325ce9e30cd4611c43da583 (cited), flemish-lez-decree-2015/p-223bde785245491726227446 (context), flemish-lez-decree-2015/p-77ed5102e280d47a580a7df7 (context), flemish-lez-decree-2015/p-865c823ac3772d51764140e0 (cited), flemish-lez-decree-2015/p-058b868a84442912dc67be0e (context), flemish-lez-government-decree-2016/p-7ec2adc337ffd1ad0a236fe7 (context), flemish-lez-government-decree-2016/p-73690381e41ae8e949c5f69c (cited), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa","kind":"definition","title":"Flemish LEZ decree of 27 November 2015, arts. 2, 1°, and 3 § 1: a low-emission zone (LEZ) is a zone in which, for liveability and in particular to limit environmental and health nuisance from poor air quality, a selective admission policy for motor vehicles is applied in relation to the environmental nuisance those vehicles cause","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-c325ce9e30cd4611c43da583","versionId":"1278502","versionStart":"2016-03-01","quote":"§ 1. Een lage-emissiezone is een zone waarin voor de leefbaarheid, in het bijzonder ter beperking van milieu- en gezondheidshinder door een slechte luchtkwaliteit, een selectief toelatingsbeleid voor motorvoertuigen wordt gehanteerd in relatie tot de door die voertuigen veroorzaakte milieuhinder."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-865c823ac3772d51764140e0","versionId":"1376170","versionStart":"2019-06-27","quote":"1° LEZ: een lage-emissiezone als vermeld in artikel 3, § 1;"},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-73690381e41ae8e949c5f69c","versionId":"1286759","versionStart":"2016-03-01","quote":"De volgende regelgevende teksten treden in werking op 1 maart 2016:\n1° het decreet van 27 november 2015;"}],"actor":{"text":"No actor: the decree defines the term LEZ that its other provisions use.","evidenceIds":["e1","e2"]},"action":{"text":"A LEZ means a zone with a selective admission policy for motor vehicles in relation to the environmental nuisance they cause, for liveability and in particular to limit environmental and health nuisance from poor air quality.","evidenceIds":["e1","e2"]},"timing":[{"text":"Art. 3 in its version from 1 March 2016; art. 2 in its version from 27 June 2019 (Codex version dates); the decree entered into force on 1 March 2016.","evidenceIds":["e1","e2","e9"]}],"limitations":["Successors of lk-2fb046b9-1a83-4e02-8d54-e3c86deda756: lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa (definition of a LEZ, art. 3 § 1), lk-810739b7-e49f-420a-9bc5-a24cfed73d81 (municipal power to introduce a LEZ, art. 3 § 2), lk-489bc03b-d974-4afb-b34e-cc17de8b0584 (Flemish Government sets the vehicles admitted without more and the cases of mandatory registration, art. 4 § 1), lk-83e530f3-243f-48c3-9289-1e1422f3aa2f (municipal ban or discouraging conditions for other vehicles, art. 4 § 2) and lk-824b16a0-dd6f-40d7-86a0-9ea56788966c (placing of the LEZ traffic signs, art. 3 § 3, with arts. 4, 7 and 10 of the decree of 16 May 2008).","Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (source flemish-lez-decree-2015, SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 25 December 2026, and any amendment after the copy was made, was not verified.","LR5 improvement 2026-12-25: split from the compound record lk-2fb046b9-1a83-4e02-8d54-e3c86deda756, which joined the definition, the municipal power, the Flemish Government's power, the municipal ban or conditions and the sign placement rules of arts. 3 and 4 with arts. 4, 7 and 10 of the decree of 16 May 2008; this record states only the definition (art. 3 § 1, with the reference in art. 2, 1°). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2fb046b9-1a83-4e02-8d54-e3c86deda756","evidenceIds":["e1"],"note":"Atomic successor of the compound original: the definition of a LEZ, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e9","e1"],"note":"Art. 9 of the Flemish Government decree of 26 February 2016 puts the LEZ decree of 27 November 2015 in force on 1 March 2016; the quoted article version dates from that day, with no later version in the archived copy. A given zone starts only with the regulation of its municipality."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d550adbf-a7d9-44f6-a27d-83f2828301da

- inputSha256: `04f9427521ae2fa40da2c005bf12536c4e4f71f6e86dc28aa014bd3ad35b3a97`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-d6142988315a3538cabfc89f (context), flemish-lez-decree-2015/p-c96fa48ecd6e415249b1e167 (cited), flemish-lez-decree-2015/p-7e3142ca4772c404f018428d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d550adbf-a7d9-44f6-a27d-83f2828301da","kind":"deadline","title":"Flemish LEZ decree of 27 November 2015, art. 10 § 5 (version from 20 July 2024): the offender may appeal against the decision imposing an administrative fine referred to in § 4 by written petition to the police court, under the civil procedure, within thirty days of notice of that decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-c96fa48ecd6e415249b1e167","versionId":"1510799","versionStart":"2024-07-20","quote":"§5. De overtreder kan tegen de beslissing tot oplegging van een administratieve geldboete, vermeld in paragraaf 4, een beroep instellen door middel van een geschreven verzoekschrift bij de politierechtbank, volgens de burgerlijke procedure, binnen dertig dagen na de kennisgeving van de beslissing, vermeld in paragraaf 4."}],"actor":{"text":"The offender on whom an administrative LEZ fine is imposed.","evidenceIds":["e1"]},"action":{"text":"May appeal against the decision imposing the administrative fine referred to in § 4 by written petition to the police court, under the civil procedure.","evidenceIds":["e1"]},"timing":[{"text":"Appeal within thirty days of notice of the decision referred to in § 4.","evidenceIds":["e1"]},{"text":"Art. 10 version from 20 July 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 9 December 2026, and any amendment after the copy was made, was not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","The decision on the defences is in lk-afc4c797-d2c3-4232-990b-f0dd612abe0b. Art. 10 § 6 (when the fine decision becomes enforceable) was read and is not claimed here; the civil procedure for the petition was not researched.","For Flie: a company may note the date of a fine decision to follow the thirty-day appeal period; Flie files nothing with a court.","LR5 improvement 2026-12-25: split from the compound record lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7; this record states only the appeal to the police court of art. 10 § 5, which has its own actor and trigger. Quotation re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7","evidenceIds":["e1"],"note":"Atomic successor: art. 10 § 5 (appeal to the police court)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 10 of the LEZ decree of 27 November 2015. The act that changed art. 10 is not archived; earlier limits may have applied to earlier facts."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f070e236-ca3d-4e12-8ff2-bd216a4a9edb

- inputSha256: `6f1328005d525e984cf7269c2123bcd52cbcd1f1d3fc49bc70448dd26997bf1a`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-b6a81cc7f5e079a56dabae4d (context), flemish-lez-decree-2015/p-1fd46cc0655e93b789af9ea0 (cited), flemish-lez-decree-2015/p-8fa3481456d24e5def462c39 (cited), flemish-lez-decree-2015/p-e8cb0a5a8276127101012edf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f070e236-ca3d-4e12-8ff2-bd216a4a9edb","kind":"obligation","title":"Flemish LEZ decree of 27 November 2015, art. 8/1 §§ 1-2 (version from 27 June 2019): when a LEZ offence is committed and the driver is not identified when it is found, the number-plate holder is presumed to have committed it, until proof to the contrary by all legal means; a natural person contesting the presumption must give the identity of the driver at the time of the facts unless he can prove theft, fraud or force majeure; a legal person contesting it, or the natural persons who represent it in law, must give the identity of the driver at the time or, if they do not know it, of the person who has the vehicle, unless theft, fraud or force majeure is proven; that person, if not the driver, must in turn give the driver's identity","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-1fd46cc0655e93b789af9ea0","versionId":"1376174","versionStart":"2019-06-27","quote":"§ 1. Als een overtreding van de LEZ-reglementering is begaan en de bestuurder bij de vaststelling van de overtreding niet geïdentificeerd wordt, wordt vermoed dat de overtreding is begaan door de titularis van de nummerplaat. Dat vermoeden geldt tot het bewijs van het tegendeel, dat door alle wettelijke bewijsmiddelen kan worden geleverd."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-8fa3481456d24e5def462c39","versionId":"1376174","versionStart":"2019-06-27","quote":"§ 2. Bij betwisting van het vermoeden, vermeld in paragraaf 1, door een natuurlijke persoon is die persoon ertoe gehouden om de identiteit van de bestuurder op het ogenblik van de feiten in kwestie mee te delen, behalve als hij diefstal, fraude of overmacht kan bewijzen."},{"id":"e3","sourceId":"flemish-lez-decree-2015","passageId":"p-8fa3481456d24e5def462c39","versionId":"1376174","versionStart":"2019-06-27","quote":"Bij betwisting van het vermoeden, vermeld in paragraaf 1, door een rechtspersoon, is de rechtspersoon of zijn de natuurlijke personen die de rechtspersoon in rechte vertegenwoordigen, verplicht om de identiteit mee te delen van de bestuurder op het ogenblik van de feiten in kwestie of, als ze die niet kennen, de identiteit van de persoon die het voertuig onder zich heeft, behalve bij bewijs van diefstal, fraude of overmacht."},{"id":"e4","sourceId":"flemish-lez-decree-2015","passageId":"p-8fa3481456d24e5def462c39","versionId":"1376174","versionStart":"2019-06-27","quote":"Als de persoon die het voertuig onder zich heeft niet de bestuurder is op het ogenblik van de feiten, deelt hij de identiteit mee van de bestuurder op het ogenblik van de feiten in kwestie, behalve als hij diefstal, fraude of overmacht kan bewijzen."}],"actor":{"text":"The number-plate holder of a vehicle with which a LEZ offence is committed (a natural person, or a legal person and the natural persons who represent it in law), and the person who has the vehicle.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"A holder who contests the presumption gives the identity of the driver at the time of the facts; a legal person that does not know the driver gives the identity of the person who has the vehicle, who in turn gives the driver's identity if he was not the driver.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The presumption that the plate holder committed the offence applies when the driver was not identified when the offence was found, and can be rebutted by all legal means of proof.","evidenceIds":["e1"]}],"exceptions":[{"text":"No identity need be given where theft, fraud or force majeure is proven.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Art. 8/1 version from 27 June 2019.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 9 December 2026, and any amendment after the copy was made, was not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","Art. 8/1 itself sets no time limit for giving the identity; art. 10 § 4 refers to a holder who named the driver in accordance with art. 8/1 § 2 in the defences, which art. 10 § 3 requires within thirty days of the fine notice (lk-af9c3288-70c6-4d26-984e-f1eacc185779, lk-afc4c797-d2c3-4232-990b-f0dd612abe0b).","Flie must not name a driver to an authority on its own; any record of who drove a vehicle is the company's own data, to be checked by the company.","LR5 improvement 2026-12-25: split from the compound record lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7; this record states only the presumption against the plate holder and the duty to identify the driver (art. 8/1 §§ 1-2), which has its own actor and trigger, separate from the fine procedure of art. 10. Adds the rule for natural persons and for the person who has the vehicle (e2, e4). Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7","evidenceIds":["e1"],"note":"Atomic successor: art. 8/1 §§ 1-2 (presumption and identification duty)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-27","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of art. 8/1 of the LEZ decree of 27 November 2015. The act that inserted or last changed art. 8/1 is not archived; earlier wording may have applied to earlier facts."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-lez-government-decree-2016 p-3e56d708183beb457290c35a (context by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
§2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm. EEV is de formele Europese term voor een schoon voertuig van categorie N2 en N3, zwaarder dan 3,5 ton.
```

### flemish-lez-government-decree-2016 p-cbb1937937a4eed606065065 (cited by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
§3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig. Voor binnenlandse voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de Kruispuntbank. Voor buitenlandse voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ. De volgende data worden gebruikt om de norm te bepalen als die niet bekend is:
1° voor voertuigen van de categorie M1:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 juli 1992 tot en met 31 december 1996 euro 1
vanaf 1 januari 1997 tot en met 31 december 2000 euro 2
vanaf 1 januari 2001 tot en met 31 december 2005 euro 3
vanaf 1 januari 2006 tot en met 31 december 2010 euro 4
vanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5
vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6
vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp
vanaf 1 januari 2021 euro 6d
2° voor voertuigen van de categorie N1, gewichtsklasse I:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1
vanaf 1 januari 1998 tot en met 31 december 2000 euro 2
vanaf 1 januari 2001 tot en met 31 december 2005 euro 3
vanaf 1 januari 2006 tot en met 31 december 2010 euro 4
vanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5
vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6
vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp
```

### flemish-lez-government-decree-2016 p-d767e9a6244b9658522eeb43 (cited by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
vanaf 1 januari 2021 euro 6d
3° voor voertuigen van de categorie M2 of N1, gewichtsklasse II of III:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1
vanaf 1 januari 1998 tot en met 31 december 2001 euro 2
vanaf 1 januari 2002 tot en met 31 december 2006 euro 3
vanaf 1 januari 2007 tot en met 31 december 2011 euro 4
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 augustus 2020 euro 6
vanaf 1 september 2020 tot en met 31 december 2021 euro 6d-temp
vanaf 1 januari 2022 euro 6d
4° voor voertuigen van de categorie N2 met een referentiemassa van maximaal 2610 kg:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 december 2021 euro 6
Vanaf 1 januari 2022 euro 6d
```

### flemish-lez-government-decree-2016 p-b399e5b695586432182a0f88 (context by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
5° voor voertuigen van de categorie M3, N2 met een referentiemassa van meer dan 2610 kg of N3:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 30 september 2009 euro IV
vanaf 1 oktober 2009 tot en met 31 december 2013 euro V
vanaf 1 januari 2014 euro VI
6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 januari 1999 tot en met 31 december 2001 fase I
vanaf 1 januari 2002 tot en met 31 december 2005 fase II
vanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa
vanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb
vanaf 1 januari 2014 tot en met 31 december 2018 fase IV
vanaf 1 januari 2019 fase V
```

### flemish-lez-government-decree-2016 p-cf8d891e07476c5bd28d61e3 (cited by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
§4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt opgenomen in de LEZ-databank.
```

### flemish-lez-government-decree-2016 p-761ac3c954463815e1dbd353 (context by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
§5. Als uit het EEG-certificaat van overeenstemming of uit een ander document dat door een overheidsinstantie is aanvaard, een andere emissienorm, een andere categorie of een ander brandstoftype voor het voertuig kan worden afgeleid dan de emissienorm, de categorie of het brandstoftype die in de LEZ-databank is opgenomen, dan kan de titularis van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen aan de hand van de voormelde documenten. Dat gebeurt door registratie bij de gemeente die een LEZ op haar grondgebied invoert, uiterlijk de dag na het betreden van een LEZ. Deze registratie gebeurt enkel in functie van de LEZ en wijzigt de gegevens in de Kruispuntbank niet. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.
```

### flemish-lez-government-decree-2016 p-204aa6b2137addf802d32781 (cited by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
§6. In dit artikel wordt verstaan onder:
1° emissienorm van fase I, II, IIIa, IIIb, IV en V: de norm voor motorvoertuigen die niet voor de weg bestemd zijn en die voldoen aan de emissiestandaarden, vermeld in richtlijn nr. 97/68/EG van het Europees Parlement en de Raad van 16 december 1997 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake maatregelen tegen de uitstoot van verontreinigende gassen en deeltjes door inwendige verbrandingsmotoren die worden gemonteerd in niet voor de weg bestemde mobiele machines en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG;
2° Euronorm I, II, III, IV, V, EEV, VI en VIe: de norm voor zwaar vervoer dat voldoet aan de emissiestandaarden, vermeld in richtlijn 88/77/EEG van de Raad van 3 december 1987 inzake de onderlinge aanpassing van de wetgevingen van de Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de emissie van gasvormige verontreinigingen door dieselmotoren, bestemd voor het aandrijven van voertuigen, richtlijn 2005/55/EG van het Europees Parlement en de Raad van 28 september 2005 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten met betrekking tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes door voertuigmotoren met compressieontsteking en de emissie van verontreinigende gassen door op aardgas of vloeibaar petroleumgas lopende voertuigmotoren met elektrische ontsteking en verordening (EG) nr. 595/2009 van het Europees Parlement en de Raad van 18 juni 2009 betreffende de typegoedkeuring van motorvoertuigen en motoren met betrekking tot emissies van zware bedrijfsvoertuigen (Euro VI) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van verordening (EG) nr. 715/2007 en richtlijn 2007/46/EG en tot intrekking van de richtlijnen 80/1269/EEG, 2005/55/EG en 2005/78/EG;
3° Euronorm 1, 2, 3, 4, 5, 6, 6d-temp en 6d: voor de voertuigen van categorie M en N de norm voor personenwagens en lichte vrachtauto's die voldoen aan de bijbehorende emissiestandaarden, vermeld in richtlijn 70/220/EEG van de Raad van 20 maart 1970 inzake de onderlinge aanpassing van de wetgevingen der Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de luchtverontreiniging door gassen afkomstig van motoren met elektrische ontsteking in motorvoertuigen, verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, en verordening (EG) nr. 692/2008 wat de emissies van lichte personen- en bedrijfsvoertuigen (Euro 6) betreft;
4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I bij de voormelde verordening (EG) nr. 715/2007;
5° referentiemassa: de referentiemassa, vermeld in artikel 3, punt 3, van de voormelde verordening (EG) nr. 715/2007;
6° verblijfsregister: de vermelding van het feit dat een minderjarige gedeeltelijk, al dan niet op gelijkmatig verdeelde wijze, verblijft bij de ouder die huisvesting verleent, als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister;
7° klasse I, II, III, A en B: de klasse van de voertuigen van categorie M2 en M3, vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968;
8° hybridevoertuig: een voertuig, aangedreven door een elektrische motor en een verbrandingsmotor.
De emissiestandaarden, vermeld in paragraaf 1, 1° tot en met 3°, zijn opgenomen in de bijlage die bij dit besluit is gevoegd.
```

### flemish-lez-government-decree-2016 p-8cfb456566786e9647008033 (context by lk-107b4a38-d832-41e2-a4c7-c80d687c884e, lk-4c774075-b294-4994-bab8-587707aff778)

```text
§6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in §1 of, indien mogelijk, het afschaffen van het LEZ-kader.
```

### flemish-lez-amendment-decree-2023-09-22 p-f0aae65fc568aab35e5e7188 (context by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
2) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm IV of 4;
f) vanaf 1 januari 2031 tot en met 31 december 2034: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B, de categorie N2 en de categorie N3 waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
2) motorvoertuigen van de categorie M2, klasse III of B, van de categorie N1, klasse II of III en van de categorie N2 waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm VI of 6;
g) vanaf 1 januari 2035: motorvoertuigen van de categorie M2, klasse III of klasse B, de categorie M3, klasse III of klasse B, de categorie N2 en de categorie N3 waarvan de benzine-, aardgas- of dieselmotor ten minste voldoet aan Euronorm VIe;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020 tot en met 31 december 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
c) vanaf 1 januari 2026: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;
d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
```

### flemish-lez-amendment-decree-2023-09-22 p-7bbc98139f770ebf4aef1ca9 (cited by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De voormelde afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.”
2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:
“
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 december 2021 euro 6
Vanaf 1 januari 2022 euro 6d
”;
3° aan paragraaf 5 wordt de volgende zin toegevoegd:
“Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”;
4° paragraaf 6 wordt vervangen door wat volgt:
```

### flemish-lez-amendment-decree-2023-09-22 p-8f2a730ac4abe21fe8f43196 (context by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
“§6. In dit artikel wordt verstaan onder:
1° emissienorm van fase I, II, IIIa, IIIb, IV en V: de norm voor motorvoertuigen die niet voor de weg bestemd zijn en die voldoen aan de emissiestandaarden, vermeld in richtlijn nr. 97/68/EG van het Europees Parlement en de Raad van 16 december 1997 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake maatregelen tegen de uitstoot van verontreinigende gassen en deeltjes door inwendige verbrandingsmotoren die worden gemonteerd in niet voor de weg bestemde mobiele machines en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG;
2° Euronorm I, II, III, IV, V, EEV, VI en VIe: de norm voor zwaar vervoer dat voldoet aan de emissiestandaarden, vermeld in richtlijn 88/77/EEG van de Raad van 3 december 1987 inzake de onderlinge aanpassing van de wetgevingen van de Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de emissie van gasvormige verontreinigingen door dieselmotoren, bestemd voor het aandrijven van voertuigen, richtlijn 2005/55/EG van het Europees Parlement en de Raad van 28 september 2005 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten met betrekking tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes door voertuigmotoren met compressieontsteking en de emissie van verontreinigende gassen door op aardgas of vloeibaar petroleumgas lopende voertuigmotoren met elektrische ontsteking en verordening (EG) nr. 595/2009 van het Europees Parlement en de Raad van 18 juni 2009 betreffende de typegoedkeuring van motorvoertuigen en motoren met betrekking tot emissies van zware bedrijfsvoertuigen (Euro VI) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van verordening (EG) nr. 715/2007 en richtlijn 2007/46/EG en tot intrekking van de richtlijnen 80/1269/EEG, 2005/55/EG en 2005/78/EG;
3° Euronorm 1, 2, 3, 4, 5, 6, 6d-temp en 6d: voor de voertuigen van categorie M en N de norm voor personenwagens en lichte vrachtauto's die voldoen aan de bijbehorende emissiestandaarden, vermeld in richtlijn 70/220/EEG van de Raad van 20 maart 1970 inzake de onderlinge aanpassing van de wetgevingen der Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de luchtverontreiniging door gassen afkomstig van motoren met elektrische ontsteking in motorvoertuigen, verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, en verordening (EG) nr. 692/2008 wat de emissies van lichte personen- en bedrijfsvoertuigen (Euro 6) betreft;
4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I bij de voormelde verordening (EG) nr. 715/2007;
5° referentiemassa: de referentiemassa, vermeld in artikel 3, punt 3, van de voormelde verordening (EG) nr. 715/2007;
6° verblijfsregister: de vermelding van het feit dat een minderjarige gedeeltelijk, al dan niet op gelijkmatig verdeelde wijze, verblijft bij de ouder die huisvesting verleent, als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister;
7° klasse I, II, III, A en B: de klasse van de voertuigen van categorie M2 en M3, vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968;
8° hybridevoertuig: een voertuig, aangedreven door een elektrische motor en een verbrandingsmotor.
De emissiestandaarden, vermeld in paragraaf 1, 1° tot en met 3°, zijn opgenomen in de bijlage die bij dit besluit is gevoegd.”.
```

### flemish-lez-government-decree-2025-11-28 p-892dacde8be074035ca6b403 (context by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, § 1, eerste lid, en § 2, tweede lid.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies (KS/2025003362) gegeven op 17 september 2025.
- De Raad van State heeft advies 78.245/1 gegeven op 22 oktober 2025.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Op basis van de huidige luchtkwaliteitsnormen is in het regeerakkoord opgenomen dat het wettelijk kader niet verder verstrengt dan de voorwaarden die op 1 september 2023 van kracht waren.
- De lokale overheden kunnen zelf bepalen aan welke voertuigen ze een individuele toelating toekennen om af te wijken van de toelatingsvoorwaarden in de LEZ.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-government-decree-2025-11-28 p-b6f2c08f8db2b3ab8b7bdbf2 (cited by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 6 september 2019, 22 september 2023 en 26 april 2024, wordt paragraaf 1 vervangen door wat volgt:
"§ 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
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
```

### flemish-lez-government-decree-2025-11-28 p-a354e8a9fef68c3e5fc882bc (context by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, § 2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, § 2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.".
```

### flemish-lez-government-decree-2025-11-28 p-dfa4006431711e90e86b8cf9 (context by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
Artikel 3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, wordt vervangen door wat volgt:
"Art. 3. Bij de onderwerping aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, § 2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd op basis van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Er kan op die verplichting een uitzondering gemaakt worden voor ceremonieel vervoer, voor voertuigen die door hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal een jaar en is hernieuwbaar;
3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie op basis van emissies vereist;
4° de gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating, vermeld in punt 2°, houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.".
```

### flemish-lez-government-decree-2025-11-28 p-5eb532cb5c7e17e243841078 (cited by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
In artikel 2 van hetzelfde besluit wordt een zesde paragraaf toegevoegd:
"§ 6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in § 1 of, indien mogelijk, het afschaffen van het LEZ-kader.".
```

### flemish-lez-government-decree-2025-11-28 p-b310428ff76e687f962ed399 (context by lk-107b4a38-d832-41e2-a4c7-c80d687c884e)

```text
Dit besluit treedt in werking op 15 december 2025.
```

### flemish-lez-decree-2015 p-b393dce7e28eb2b98af31678 (context by lk-489bc03b-d974-4afb-b34e-cc17de8b0584, lk-810739b7-e49f-420a-9bc5-a24cfed73d81)

```text
§ 3. Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
Als de verkeersborden betreffende de LEZ die ingevoerd werd door de gemeente overeenkomstig paragraaf 2 geplaatst moeten worden op een gewestweg, is artikel 4 van het voormelde decreet altijd van toepassing.
```

### flemish-lez-decree-2015 p-d3541c15746e7eaee55773c6 (cited by lk-489bc03b-d974-4afb-b34e-cc17de8b0584, lk-4c774075-b294-4994-bab8-587707aff778, lk-83e530f3-243f-48c3-9289-1e1422f3aa2f)

```text
§ 1. De Vlaamse Regering bepaalt de motorvoertuigen waarvoor de toegang tot een LEZ zonder meer toegelaten is, met in voorkomend geval een registratie bij een gemeente die een LEZ op haar grondgebied invoert.
De Vlaamse Regering bepaalt de gevallen waarin de registratie, vermeld in het eerste lid, verplicht is.
```

### flemish-lez-decree-2015 p-59f85e62fc8bb49fa3f0fa66 (cited by lk-489bc03b-d974-4afb-b34e-cc17de8b0584, lk-4c774075-b294-4994-bab8-587707aff778, lk-83e530f3-243f-48c3-9289-1e1422f3aa2f)

```text
§ 2. Voor de motorvoertuigen die niet onder toepassing van paragraaf 1 vallen, onderwerpt de gemeente die op haar grondgebied een LEZ invoert, de toegang tot de LEZ aan een verbod of aan voorwaarden die van dien aard zijn dat zij het gebruik van de LEZ door voertuigen die milieuhinder veroorzaken, afremmen.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de voorwaarden en het verbod, vermeld in het eerste lid.
```

### flemish-lez-government-decree-2016 p-7ec2adc337ffd1ad0a236fe7 (context by lk-489bc03b-d974-4afb-b34e-cc17de8b0584, lk-810739b7-e49f-420a-9bc5-a24cfed73d81, lk-83e530f3-243f-48c3-9289-1e1422f3aa2f, lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa)

```text
Aan artikel 2.63 van de Wegcode, ingevoegd bij het koninklijk besluit van 21 juli 2014, wordt de volgende zin toegevoegd:
"Voor het Vlaamse Gewest wordt het selectieve toelatingsbeleid geregeld door het decreet van 27 november 2015 betreffende lage-emissiezones.".
```

### flemish-lez-government-decree-2016 p-73690381e41ae8e949c5f69c (cited by lk-489bc03b-d974-4afb-b34e-cc17de8b0584, lk-810739b7-e49f-420a-9bc5-a24cfed73d81, lk-83e530f3-243f-48c3-9289-1e1422f3aa2f, lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa)

```text
De volgende regelgevende teksten treden in werking op 1 maart 2016:
1° het decreet van 27 november 2015;
2° dit besluit.
```

### flemish-lez-government-decree-2016 p-f8a1c6741efd42183cf353ef (context by lk-489bc03b-d974-4afb-b34e-cc17de8b0584, lk-810739b7-e49f-420a-9bc5-a24cfed73d81, lk-83e530f3-243f-48c3-9289-1e1422f3aa2f, lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-lez-government-decree-2016 p-329b50e8da5ec978ff6ba984 (context by lk-4c774075-b294-4994-bab8-587707aff778)

```text
De Vlaamse Milieumaatschappij is de gemachtigde dienst, vermeld in artikel 5 van het decreet van 27 november 2015.
```

### flemish-lez-government-decree-2016 p-f5046af1d31356406d45c642 (cited by lk-4c774075-b294-4994-bab8-587707aff778)

```text
In dit besluit wordt verstaan onder:
1° decreet van 27 november 2015: het decreet van 27 november 2015 betreffende lage-emissiezones;
2° Kruispuntbank: de Kruispuntbank van de voertuigen, vermeld in artikel 4 van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen;
3° LEZ: een lage-emissiezone als vermeld in artikel 3 van het decreet van 27 november 2015;
4° LEZ-databank: de databank vermeld in artikel 5 van het decreet van 27 november 2015;
5° minister: de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
6° verhoogde tegemoetkoming: de verhoogde tegemoetkoming, vermeld in artikel 37, § 19, van de wet betreffende de verplichte verzekering voor geneeskundige zorgen en uitkeringen, gecoördineerd op 14 juli 1994;
7° Wegcode: het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
7°/1 koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
8° motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M, vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968, met inbegrip van de voertuigen voor speciale doeleinden, vermeld in artikel 1, § 1, 9 van het koninklijk besluit van 15 maart 1968, voor zover deze voertuigen onder het toepassingsgebied van de categorie M vallen;
9° motorvoertuigen van de categorie N: de motorvoertuigen die vallen onder de categorie N, vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968, met inbegrip van de voertuigen voor speciale doeleinden, vermeld in artikel 1, § 1, 9 van het koninklijk besluit van 15 maart 1968, voor zover deze voertuigen onder het toepassingsgebied van de categorie N vallen;
10° de motorvoertuigen van de categorie T: de motorvoertuigen die vallen onder de categorie T, vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968;
11° nationaal contactpunt: het Nationaal contactpunt, vermeld in artikel 2, 16°, van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen;
12° ceremonieel vervoer: vervoer vermeld in artikel 2, 1°, van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer;
13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
```

### flemish-lez-government-decree-2016 p-8ba5cb54f1aefbb5994d439f (context by lk-4c774075-b294-4994-bab8-587707aff778)

```text
§ 1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de registratie verplicht voor de volgende voertuigen:
1° buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 1° tot en met 4°, a), en 4°, m), van dit besluit;
2° de voertuigen, vermeld in artikel 2, §1, eerste lid, 4°, e), f), g), h) en j), als ze niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 2°, en 4°, a), van dit besluit;
3° tot en met 31 december 2030 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 3°, b) tot en met d), van dit besluit;
4° de voertuigen, vermeld in artikel 2, §1, eerste lid, 4°, n), van dit besluit.
In afwijking van het eerste lid geldt er geen registratieverplichting voor:
1° voertuigen die al in de LEZ-databank zijn geregistreerd, op voorwaarde dat de nummerplaat die bij het geregistreerde voertuig hoort, niet is gewijzigd;
2° buitenlandse voertuigen waarvan de gegevens uit de kentekenregisters van de betrokken landen kunnen worden opgevraagd via het nationaal contactpunt.
```

### flemish-lez-government-decree-2016 p-e47db4874232a40449dc291f (cited by lk-4c774075-b294-4994-bab8-587707aff778)

```text
Bij de onderwerping aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, §2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd op basis van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Er kan op die verplichting een uitzondering gemaakt worden voor ceremonieel vervoer, voor voertuigen die door hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal een jaar en is hernieuwbaar;
3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie op basis van emissies vereist;
4° de gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating, vermeld in punt 2°, houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.
```

### flemish-lez-decree-2015 p-5e1bba7fc8ff1b8dcb564f3b (context by lk-4c774075-b294-4994-bab8-587707aff778, lk-83e530f3-243f-48c3-9289-1e1422f3aa2f)

```text
Voor de motorvoertuigen, vermeld in artikel 4, § 2, kan een gemeente de toegang tot een LEZ verbinden aan de betaling van een geldsom, daarbij gebruikmakend van de haar beschikbare financieringstechnieken. Deze geldsom komt voor rekening van de titularis van de nummerplaat, van de bestuurder van het betrokken voertuig of in voorkomend geval van de aanvrager van de toegang tot de LEZ. Deze zijn hoofdelijk gehouden tot betaling van de geldsom.
De mogelijkheden tot invordering en handhaving die in dit decreet worden bepaald, sluiten niet uit dat de gemeente in de gevallen, vermeld in het eerste lid, gebruikmaakt van de toepasselijke invorderings- en handhavingsmogelijkheden, zoals onder meer vermeld in artikel 94 van het Gemeentedecreet van 15 juli 2005 en artikel 5 en 6 van het decreet van 30 mei 2008 betreffende de vestiging, de invordering en de geschillenprocedure van provincie- en gemeentebelastingen.
```

### flemish-lez-decree-2015 p-c325ce9e30cd4611c43da583 (cited by lk-810739b7-e49f-420a-9bc5-a24cfed73d81, lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa)

```text
§ 1. Een lage-emissiezone is een zone waarin voor de leefbaarheid, in het bijzonder ter beperking van milieu- en gezondheidshinder door een slechte luchtkwaliteit, een selectief toelatingsbeleid voor motorvoertuigen wordt gehanteerd in relatie tot de door die voertuigen veroorzaakte milieuhinder.
```

### flemish-lez-decree-2015 p-223bde785245491726227446 (cited by lk-810739b7-e49f-420a-9bc5-a24cfed73d81, lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa)

```text
§ 2. Een gemeente kan met een gemeentelijk reglement een LEZ invoeren op de gemeente- en de gewestwegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen.
```

### flemish-lez-decree-2015 p-7d833016bfc686fb4829d0dd (cited by lk-af9c3288-70c6-4d26-984e-f1eacc185779)

```text
§2. De administratieve geldboete, vermeld in paragraaf 1, wordt opgelegd door de beboetingsambtenaar.
De beboetingsambtenaar, vermeld in het eerste lid, wordt door de gemeenteraad aangewezen en kan niet tegelijkertijd de persoon zijn die, met toepassing van artikel 8, de inbreuken vaststelt.
```

### flemish-lez-decree-2015 p-5dcf20cb18fda82669261b15 (cited by lk-af9c3288-70c6-4d26-984e-f1eacc185779, lk-afc4c797-d2c3-4232-990b-f0dd612abe0b)

```text
§3. Binnen vijftien dagen na de ontvangst van het verslag van vaststelling, vermeld in artikel 8/1, §3, tweede lid, deelt de beboetingsambtenaar met een beveiligde zending of met een gewone brief aan de overtreder de gegevens mee van de vastgestelde feiten en de begane inbreuk, alsook het bedrag van de administratieve geldboete.
De administratieve geldboete moet betaald worden binnen dertig dagen na de kennisgeving ervan, tenzij de overtreder binnen die termijn schriftelijk met een beveiligde zending zijn verweermiddelen, in voorkomend geval met inbegrip van de bewijsstukken heeft bezorgd aan de beboetingsambtenaar.
```

### flemish-lez-decree-2015 p-d6142988315a3538cabfc89f (cited by lk-af9c3288-70c6-4d26-984e-f1eacc185779, lk-afc4c797-d2c3-4232-990b-f0dd612abe0b, lk-d550adbf-a7d9-44f6-a27d-83f2828301da)

```text
§4. Als de titularis van de nummerplaat in zijn verweermiddelen het vermoeden, vermeld in artikel 8/1, §1, heeft weerlegd en de beboetingsambtenaar de verweermiddelen ontvankelijk en gegrond verklaart, brengt hij de titularis van de nummerplaat op de hoogte van zijn beslissing.
Als de titularis van de nummerplaat conform artikel 8/1, §2, de identiteit van de bestuurder kenbaar heeft gemaakt, deelt de beboetingsambtenaar met een beveiligde zending of met een gewone brief binnen vijftien dagen na de gegrondverklaring van de verweermiddelen, vermeld in het eerste lid, aan de aangewezen overtreder de gegevens van de vastgestelde feiten en de begane inbreuk mee, alsook het bedrag van de administratieve geldboete. De administratieve geldboete wordt binnen dertig dagen na de kennisgeving ervan betaald, tenzij de aangewezen overtreder binnen die termijn schriftelijk met een beveiligde zending zijn verweermiddelen, in voorkomend geval met inbegrip van de bewijsstukken, heeft bezorgd aan de beboetingsambtenaar.
Als de beboetingsambtenaar de verweermiddelen niet ontvankelijk of niet gegrond verklaart, brengt hij de overtreder met een beveiligde zending of met een gewone brief op de hoogte van zijn beslissing, met vermelding van de te betalen administratieve geldboete die binnen dertig dagen na de kennisgeving van die beslissing wordt betaald. Als de beboetingsambtenaar de onontvankelijkheidsverklaring of de ongegrondverklaring van de verweermiddelen niet verstuurt binnen negentig dagen nadat hij het verweerschrift heeft ontvangen, vervalt de betwiste boetebeslissing. Als de beboetingsambtenaar de verweermiddelen ontvankelijk en gegrond verklaart, brengt hij de overtreder op de hoogte van zijn beslissing.
```

### flemish-lez-decree-2015 p-8fa3481456d24e5def462c39 (cited by lk-af9c3288-70c6-4d26-984e-f1eacc185779, lk-f070e236-ca3d-4e12-8ff2-bd216a4a9edb)

```text
§ 2. Bij betwisting van het vermoeden, vermeld in paragraaf 1, door een natuurlijke persoon is die persoon ertoe gehouden om de identiteit van de bestuurder op het ogenblik van de feiten in kwestie mee te delen, behalve als hij diefstal, fraude of overmacht kan bewijzen.
Bij betwisting van het vermoeden, vermeld in paragraaf 1, door een rechtspersoon, is de rechtspersoon of zijn de natuurlijke personen die de rechtspersoon in rechte vertegenwoordigen, verplicht om de identiteit mee te delen van de bestuurder op het ogenblik van de feiten in kwestie of, als ze die niet kennen, de identiteit van de persoon die het voertuig onder zich heeft, behalve bij bewijs van diefstal, fraude of overmacht. Als de persoon die het voertuig onder zich heeft niet de bestuurder is op het ogenblik van de feiten, deelt hij de identiteit mee van de bestuurder op het ogenblik van de feiten in kwestie, behalve als hij diefstal, fraude of overmacht kan bewijzen.
```

### flemish-lez-decree-2015 p-e8cb0a5a8276127101012edf (cited by lk-af9c3288-70c6-4d26-984e-f1eacc185779, lk-f070e236-ca3d-4e12-8ff2-bd216a4a9edb)

```text
§ 3. Aan de vermoedelijke overtreder wordt een kopie van het verslag van vaststelling ter kennisgeving bezorgd binnen vijftien dagen nadat het opgesteld is, behalve als de gemeente met toepassing van artikel 10 administratieve geldboeten bepaalt.
Als de gemeente met toepassing van artikel 10 administratieve geldboeten bepaalt, wordt binnen vijftien dagen nadat het verslag van vaststelling opgesteld is, een kopie van dat verslag bezorgd aan de beboetingsambtenaar.
```

### flemish-lez-decree-2015 p-c6d391b5b1f6f9ead471a5f7 (context by lk-af9c3288-70c6-4d26-984e-f1eacc185779)

```text
De volgende personen kunnen, al dan niet met tussenkomst van een verwerker en in overeenstemming met de regelgeving inzake de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze in voorkomend geval op federaal of Vlaams niveau verder is of wordt gespecificeerd, de gegevens, vermeld in artikel 7/1, § 1, eerste lid, opvragen bij de overheid die belast is met de inschrijving van de voertuigen, bij het Rijksregister, bij de Kruispuntbank van de Sociale Zekerheid, bij de Kruispuntbank van Ondernemingen of bij de gemachtigde dienst, vermeld in artikel 5:
1° de LEZ-toezichthouders, vermeld in artikel 8, § 1;
2° de personeelsleden van de gemeente en van de instanties, vermeld in artikel 11, belast met de inning van de geldsom, vermeld in artikel 6, eerste lid;
3° in voorkomend geval de financieel beheerder, vermeld in artikel 94 van het Gemeentedecreet van 15 juli 2005, en de personeelsleden, vermeld in artikel 5 van het decreet van 30 mei 2008 betreffende de vestiging, de invordering en de geschillenprocedure van provincie- en gemeentebelastingen;
4° de beboetingsambtenaren, vermeld in artikel 10, § 2;
5° de personeelsleden van de gemeente en van de instanties, vermeld in artikel 11, belast met de registratie, vermeld in artikel 4, § 1;
6° de personeelsleden van de gemeente, van een politiezone en van de instanties, vermeld in artikel 11, belast met de controle van de voorwaarden of het verbod, vermeld in artikel 4, § 2;
7° de personeelsleden van de gemeente belast met de monitoring van de impact van een LEZ, vermeld in artikel 7/1, § 1, tweede lid, 6°.
De personen, vermeld in het eerste lid, 1° tot en met 7°, verwerken enkel de gegevens die strikt noodzakelijk zijn om hun respectieve taken uit te oefenen. Die gegevens zijn toereikend, ter zake dienend en niet overmatig ten opzichte van de doeleinden waarvoor ze gebruikt zullen worden zoals vermeld in artikel 7/1, § 1, tweede lid.
```

### flemish-lez-decree-2015 p-6b9489f112a8dde2b7b1ee41 (context by lk-af9c3288-70c6-4d26-984e-f1eacc185779)

```text
§1. De gemeenteraad kan administratieve geldboeten bepalen voor de inbreuken op zijn reglementen die in toepassing van huidig decreet werden vastgesteld. Deze administratieve geldboete komt voor rekening van de overtreder.
Het bedrag van de administratieve geldboete, vermeld in het eerste lid, bedraagt minimaal 15 euro en maximaal 60 euro. Het voormelde bedrag wordt vermeerderd met de opdeciemen die van toepassing zijn voor de strafrechtelijke geldboeten.
```

### flemish-lez-decree-2015 p-c96fa48ecd6e415249b1e167 (cited by lk-afc4c797-d2c3-4232-990b-f0dd612abe0b, lk-d550adbf-a7d9-44f6-a27d-83f2828301da)

```text
§5. De overtreder kan tegen de beslissing tot oplegging van een administratieve geldboete, vermeld in paragraaf 4, een beroep instellen door middel van een geschreven verzoekschrift bij de politierechtbank, volgens de burgerlijke procedure, binnen dertig dagen na de kennisgeving van de beslissing, vermeld in paragraaf 4.
```

### flemish-lez-decree-2015 p-0f550b07b6ea7aeb5c426347 (context by lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa)

```text
Dit decreet regelt een gewestaangelegenheid.
```

### flemish-lez-decree-2015 p-77ed5102e280d47a580a7df7 (context by lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa)

```text
Met het oog op het toezicht op de LEZ-reglementering door de gemeente worden de relevante gegevens in een databank verzameld. De door de Vlaamse Regering gemachtigde dienst beheert die databank overeenkomstig titel III, hoofdstuk 3, afdeling 3, van het Bestuursdecreet van 7 december 2018.
Die gemachtigde dienst vraagt daarvoor digitaal bij de bevoegde instanties, zoals de instantie die belast is met de inschrijving van de voertuigen en de lokale besturen die een LEZ op hun grondgebied invoeren, de noodzakelijke gegevens over de voertuigen op.
Het opvragen van deze gegevens, het beheer van de databank en de ontsluiting naar de gemeente van bepaalde gegevens uit de databank gebeuren in overeenstemming met de regelgeving inzake de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze in voorkomend geval op federaal of Vlaams niveau verder is of wordt gespecificeerd.
De Vlaamse Regering kan nadere voorwaarden omtrent de inhoud en de werking van de databank bepalen.
```

### flemish-lez-decree-2015 p-865c823ac3772d51764140e0 (cited by lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa)

```text
In dit decreet wordt verstaan onder:
1° LEZ: een lage-emissiezone als vermeld in artikel 3, § 1;
2° LEZ-toezichthouder: de persoon die overeenkomstig artikel 8, § 1, van dit decreet van een bevoegde instantie de opdracht heeft gekregen om toezicht uit te oefenen op de naleving van de LEZ-reglementering;
3° beveiligde zending: betekeningswijze als vermeld in artikel 1.1.2, 3°, van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-lez-decree-2015 p-058b868a84442912dc67be0e (context by lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa)

```text
§ 1. Met behoud van toepassing van artikel 8, § 4, gebeuren de toepassing van en het toezicht op de LEZ-reglementering, alsook de vaststelling van overtredingen van die reglementering, aan de hand van nummerplaatherkenning, al dan niet met automatisch werkende toestellen.
```

### flemish-lez-decree-2015 p-7e3142ca4772c404f018428d (context by lk-d550adbf-a7d9-44f6-a27d-83f2828301da)

```text
§6. De beslissing tot het opleggen van een administratieve geldboete heeft uitvoerbare kracht als ze definitief geworden is; dit is ofwel na het verstrijken van dertig dagen na de kennisgeving van de administratieve geldboete, vermeld in paragraaf 3 en paragraaf 4, tweede lid, zonder dat er verweermiddelen zijn ingediend, ofwel na het verstrijken van dertig dagen na de kennisgeving van de beslissing, vermeld in paragraaf 5, zonder dat er beroep werd aangetekend.
```

### flemish-lez-decree-2015 p-b6a81cc7f5e079a56dabae4d (context by lk-f070e236-ca3d-4e12-8ff2-bd216a4a9edb)

```text
§ 4. De LEZ-toezichthouders zijn bij de uitvoering van hun opdrachten bevoegd om:
1° een bevel te geven aan de bestuurder om het voertuig tot stilstand te brengen;
2° inzage te hebben in en een kopie te nemen van de wettelijk voorgeschreven documenten die in het bezit moeten zijn van de bestuurder van een voertuig;
3° vaststellingen te doen met audiovisuele middelen met inachtneming van de regelgeving over de bescherming van de persoonlijke levenssfeer, vermeld in artikel 8 van het Europees Verdrag voor de Rechten van de Mens en de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens;
4° bijstand van de politie in te roepen;
5° de identiteit van de vermoedelijke overtreder bij de vaststelling van een overtreding van de LEZ-reglementering te controleren.
```

### flemish-lez-decree-2015 p-1fd46cc0655e93b789af9ea0 (cited by lk-f070e236-ca3d-4e12-8ff2-bd216a4a9edb)

```text
§ 1. Als een overtreding van de LEZ-reglementering is begaan en de bestuurder bij de vaststelling van de overtreding niet geïdentificeerd wordt, wordt vermoed dat de overtreding is begaan door de titularis van de nummerplaat. Dat vermoeden geldt tot het bewijs van het tegendeel, dat door alle wettelijke bewijsmiddelen kan worden geleverd.
```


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

## lk-47e281fc-b2e5-4348-9642-409303d20271

- inputSha256: `a3746e4a1702f6c784337c6f244f1639ce4c257a237d4781c94a1ae30e6522bb`
- dependencyDigests: `{}`
- passages: flemish-lez-government-decree-2016/p-3e56d708183beb457290c35a (context), flemish-lez-government-decree-2016/p-cbb1937937a4eed606065065 (cited), flemish-lez-government-decree-2016/p-d767e9a6244b9658522eeb43 (cited), flemish-lez-government-decree-2016/p-b399e5b695586432182a0f88 (cited), flemish-lez-government-decree-2016/p-cf8d891e07476c5bd28d61e3 (cited), flemish-lez-government-decree-2016/p-761ac3c954463815e1dbd353 (cited), flemish-lez-government-decree-2016/p-204aa6b2137addf802d32781 (cited), flemish-lez-government-decree-2016/p-8cfb456566786e9647008033 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47e281fc-b2e5-4348-9642-409303d20271","kind":"definition","title":"Flemish government decree of 26 February 2016 on LEZ, art. 2 §§ 3-6 (version from 15 December 2025): when a vehicle's emission standard is unknown (for Belgian vehicles, not in the Crossroads Bank for Vehicles; for foreign vehicles, not on the registration certificate or in the registers reachable through the national contact point), it is derived from the date of first registration by category tables (for example N1 weight class I first registered from 1 January 2011 to 31 August 2015: Euro 5; N1 classes II and III and M2 from 1 January 2012 to 31 August 2016: Euro 5); the derived standard is entered in the LEZ database, and the holder may have it corrected from the EC certificate of conformity or another accepted document by registering with the municipality at the latest the day after entering","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"§3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig. Voor binnenlandse voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de Kruispuntbank. Voor buitenlandse voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ."},{"id":"e2","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"2° voor voertuigen van de categorie N1, gewichtsklasse I:\ndatum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm\nvanaf 1 oktober 1994 tot en met 31 december 1997 euro 1\nvanaf 1 januari 1998 tot en met 31 december 2000 euro 2\nvanaf 1 januari 2001 tot en met 31 december 2005 euro 3\nvanaf 1 januari 2006 tot en met 31 december 2010 euro 4\nvanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5"},{"id":"e3","sourceId":"flemish-lez-government-decree-2016","passageId":"p-d767e9a6244b9658522eeb43","versionId":"1535122","versionStart":"2025-12-15","quote":"3° voor voertuigen van de categorie M2 of N1, gewichtsklasse II of III:\ndatum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm\nvanaf 1 oktober 1994 tot en met 31 december 1997 euro 1\nvanaf 1 januari 1998 tot en met 31 december 2001 euro 2\nvanaf 1 januari 2002 tot en met 31 december 2006 euro 3\nvanaf 1 januari 2007 tot en met 31 december 2011 euro 4\nvanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5"},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-d767e9a6244b9658522eeb43","versionId":"1535122","versionStart":"2025-12-15","quote":"4° voor voertuigen van de categorie N2 met een referentiemassa van maximaal 2610 kg:"},{"id":"e5","sourceId":"flemish-lez-government-decree-2016","passageId":"p-b399e5b695586432182a0f88","versionId":"1535122","versionStart":"2025-12-15","quote":"5° voor voertuigen van de categorie M3, N2 met een referentiemassa van meer dan 2610 kg of N3:\ndatum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm\nvanaf 1 oktober 1993 tot en met 30 september 1996 euro I\nvanaf 1 oktober 1996 tot en met 30 september 2001 euro II\nvanaf 1 oktober 2001 tot en met 30 september 2006 euro III\nvanaf 1 oktober 2006 tot en met 30 september 2009 euro IV\nvanaf 1 oktober 2009 tot en met 31 december 2013 euro V\nvanaf 1 januari 2014 euro VI"},{"id":"e6","sourceId":"flemish-lez-government-decree-2016","passageId":"p-b399e5b695586432182a0f88","versionId":"1535122","versionStart":"2025-12-15","quote":"6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:"},{"id":"e7","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cf8d891e07476c5bd28d61e3","versionId":"1535122","versionStart":"2025-12-15","quote":"§4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt opgenomen in de LEZ-databank."},{"id":"e8","sourceId":"flemish-lez-government-decree-2016","passageId":"p-761ac3c954463815e1dbd353","versionId":"1535122","versionStart":"2025-12-15","quote":"Dat gebeurt door registratie bij de gemeente die een LEZ op haar grondgebied invoert, uiterlijk de dag na het betreden van een LEZ. Deze registratie gebeurt enkel in functie van de LEZ en wijzigt de gegevens in de Kruispuntbank niet."},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-204aa6b2137addf802d32781","versionId":"1535122","versionStart":"2025-12-15","quote":"4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I bij de voormelde verordening (EG) nr. 715/2007;\n5° referentiemassa: de referentiemassa, vermeld in artikel 3, punt 3, van de voormelde verordening (EG) nr. 715/2007;"},{"id":"e10","sourceId":"flemish-lez-government-decree-2016","passageId":"p-761ac3c954463815e1dbd353","versionId":"1535122","versionStart":"2025-12-15","quote":"§5. Als uit het EEG-certificaat van overeenstemming of uit een ander document dat door een overheidsinstantie is aanvaard, een andere emissienorm, een andere categorie of een ander brandstoftype voor het voertuig kan worden afgeleid dan de emissienorm, de categorie of het brandstoftype die in de LEZ-databank is opgenomen, dan kan de titularis van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen aan de hand van de voormelde documenten."},{"id":"e11","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"1° voor voertuigen van de categorie M1:"}],"actor":{"text":"The holder (titularis) of a vehicle of category M, N or T whose emission standard is unknown or wrongly recorded. The text does not name who derives the standard; it only says that the derived standard is entered in the LEZ database.","evidenceIds":["e1","e7","e10"]},"action":{"text":"Where the emission standard is unknown it is derived from the date of first registration using the category tables; the holder may have the standard, category or fuel corrected in the LEZ database from the EC certificate of conformity or another document accepted by a public authority.","evidenceIds":["e1","e10"]},"conditions":[{"text":"Unknown means: for Belgian vehicles, not recorded in the Crossroads Bank for Vehicles; for foreign vehicles, not on the registration certificate, or not in the foreign register data reachable through the national contact point.","evidenceIds":["e1"]},{"text":"Tables exist for M1, N1 weight class I, M2 and N1 weight classes II and III, N2 up to 2610 kg reference mass, M3/N2 over 2610 kg/N3, and T vehicles of 130 kW or more.","evidenceIds":["e11","e2","e3","e4","e5","e6"]},{"text":"Weight classes I to III are those of a van in annex I to Regulation (EC) No 715/2007; reference mass is that of art. 3, point 3, of that regulation.","evidenceIds":["e9"]},{"text":"The derived standard is recorded in the LEZ database.","evidenceIds":["e7"]}],"exceptions":[{"text":"A correction registered for the LEZ does not change the data in the Crossroads Bank for Vehicles.","evidenceIds":["e8"]}],"timing":[{"text":"Correction by registration with the municipality at the latest the day after entering a LEZ.","evidenceIds":["e8"]}],"quantities":[{"text":"N1 weight class I first registered 1 January 2011 to 31 August 2015: Euro 5; M2 or N1 weight class II or III first registered 1 January 2012 to 31 August 2016: Euro 5.","evidenceIds":["e2","e3"]},{"text":"M3, N2 over 2610 kg or N3 first registered 1 October 2009 to 31 December 2013: Euro V; from 1 January 2014: Euro VI.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 26 February 2016 on low-emission zones (SHA-256 17924cb5…), which already contains the changes of the government decree of 28 November 2025 (in force 15 December 2025). Codex records, in the metadata of the 28 November 2025 decree and not in a quotable passage, an action for annulment before the Council of State (G/A 247.278/XIV-40.059) still pending; its outcome, and whether the quoted versions are still in force on 9 December 2026, were not verified.","Only some rows of each table are quoted; the M1, N2 up to 2610 kg and T tables and the later rows (Euro 6, 6d-temp, 6d) were read in the passages but not quoted. A derived standard is a fallback, not the vehicle's actual standard.","Flie can show the derived standard as an estimate next to the company's own recorded standard, but must not present it as the official value in the LEZ database.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e1","e3","e5","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 2 of the Government Decree of 26 February 2016. The Decree of 28 November 2025 replaced only § 1 and added an evaluation paragraph, so the tables and the correction rule of §§ 3 to 6 probably applied earlier; the consolidated text of before that day is not archived. The dates in the tables are registration dates, not start dates of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7fc5e6aa-a5bf-4925-9560-022e08ed2b41

- inputSha256: `6106b42b4691af71dc43c7ceb208ccdb68175cf40dd5858ab7d5b77ec61bb0f1`
- dependencyDigests: `{}`
- passages: flemish-lez-government-decree-2016/p-329b50e8da5ec978ff6ba984 (context), flemish-lez-government-decree-2016/p-f5046af1d31356406d45c642 (cited), flemish-lez-government-decree-2016/p-8ba5cb54f1aefbb5994d439f (context), flemish-lez-government-decree-2016/p-8cfb456566786e9647008033 (context), flemish-lez-government-decree-2016/p-e47db4874232a40449dc291f (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7fc5e6aa-a5bf-4925-9560-022e08ed2b41","kind":"threshold","title":"Flemish government decree of 26 February 2016 on LEZ, art. 1, 13° (version from 27 April 2024) and art. 3, 2° to 4° and last paragraph (as replaced from 15 December 2025): a LEZ day pass is a paid permission for one specific motor vehicle valid on the calendar day for which it was bought until 6.00 the next day; any vehicle may be given a day pass for at most twelve days a year, without emission differentiation; an individual permit for a vehicle is limited to at most one year and renewable; municipalities set the further conditions, take account of a plate holder's limited means (entitlement to increased reimbursement), and may impose additional regularisation conditions when a vehicle enters without a prior individual permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-government-decree-2016","passageId":"p-f5046af1d31356406d45c642","versionId":"1485924","versionStart":"2024-04-27","quote":"13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien."},{"id":"e2","sourceId":"flemish-lez-government-decree-2016","passageId":"p-e47db4874232a40449dc291f","versionId":"1535123","versionStart":"2025-12-15","quote":"2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal een jaar en is hernieuwbaar;\n3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie op basis van emissies vereist;"},{"id":"e3","sourceId":"flemish-lez-government-decree-2016","passageId":"p-e47db4874232a40449dc291f","versionId":"1535123","versionStart":"2025-12-15","quote":"4° de gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating, vermeld in punt 2°, houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-e47db4874232a40449dc291f","versionId":"1535123","versionStart":"2025-12-15","quote":"Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie."}],"actor":{"text":"A Flemish municipality with a LEZ, granting day passes and individual permits to vehicles that do not meet the admission conditions.","evidenceIds":["e2","e3"]},"action":{"text":"May grant any vehicle a LEZ day pass for at most twelve days a year and individual permits limited to at most one year, renewable, under further conditions it sets.","evidenceIds":["e2","e3"]},"conditions":[{"text":"A day pass is paid, covers one specific motor vehicle and is valid only on the calendar day for which it was bought, until 6.00 the next calendar day.","evidenceIds":["e1"]},{"text":"No further emission differentiation is required for a day pass.","evidenceIds":["e2"]},{"text":"For an individual permit the municipality takes account of a plate holder's limited financial means, which exist where the holder is entitled to increased reimbursement.","evidenceIds":["e3"]}],"timing":[{"text":"A day pass is valid until 6.00 on the calendar day after the day bought.","evidenceIds":["e1"]},{"text":"Where a vehicle enters without a prior individual permit, the municipality may impose additional conditions for regularisation.","evidenceIds":["e4"]},{"text":"Art. 1 version from 27 April 2024; art. 3 version from 15 December 2025.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"At most twelve day-pass days per year for any vehicle.","evidenceIds":["e2"]},{"text":"Individual permit at most one year, renewable.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 26 February 2016 on low-emission zones (SHA-256 17924cb5…), which already contains the changes of the government decree of 28 November 2025 (in force 15 December 2025). Codex records, in the metadata of the 28 November 2025 decree and not in a quotable passage, an action for annulment before the Council of State (G/A 247.278/XIV-40.059) still pending; its outcome, and whether the quoted versions are still in force on 9 December 2026, were not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","The text does not say whether the twelve days count per calendar year, per number plate or per municipality; the Ghent and Antwerp regulations in the register say 12 day passes per calendar year per number plate. Prices are in municipal fee regulations, not here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 3 of the Government Decree of 26 February 2016, as replaced by the Decree of 28 November 2025. The definition of the day pass in Art. 1, 13° is older (27 April 2024). The limit of twelve days may have applied before in the earlier wording of Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6

- inputSha256: `d06bddf3f0d9b54ef8f2f4cdbdf52c577c03021c8343db366568c5477925e461`
- dependencyDigests: `{}`
- passages: flemish-lez-government-decree-2016/p-f5046af1d31356406d45c642 (context), flemish-lez-government-decree-2016/p-8ba5cb54f1aefbb5994d439f (cited), flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (cited), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (context), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (cited), flemish-lez-government-decree-2016/p-3e56d708183beb457290c35a (context), flemish-lez-decree-2015/p-b393dce7e28eb2b98af31678 (context), flemish-lez-decree-2015/p-d3541c15746e7eaee55773c6 (cited), flemish-lez-decree-2015/p-59f85e62fc8bb49fa3f0fa66 (context), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (context), flemish-lez-amendment-decree-2019-09-06/p-f9d7bbacd636fb4df66f7147 (cited), flemish-lez-amendment-decree-2019-09-06/p-f4ed3d947f606081100234e8 (context), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), vehicle-registration-ministerial-decree-2001-07-23/p-6170eeabe4aa19f80321cc64 (context), vehicle-registration-ministerial-decree-2001-07-23/p-5dfa82c00d0e936199344b55 (cited), vehicle-registration-ministerial-decree-2001-07-23/p-9f146ac63c46300bb4265477 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6","kind":"deadline","title":"Flemish government decree of 26 February 2016 on LEZ, art. 4 (version from 16 May 2024): registration is required for foreign M, N or T vehicles that meet the access conditions (and foreign vehicles over thirty years old), for vehicles admitted under exemptions e), f), g), h) and j) of art. 2 § 1, 4° that do not meet the Euro conditions, until 31 December 2030 for T vehicles below 130 kW that do not meet the stage conditions, and for Belgian vehicles over thirty years old registered under a plate of art. 4 § 2 of the ministerial decree of 23 July 2001; no registration is needed for a vehicle already in the LEZ database with an unchanged plate or a foreign vehicle whose data the national contact point can obtain; registration is due at the latest the day after entering the LEZ, and late registration may carry extra regularisation conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-government-decree-2016","passageId":"p-8ba5cb54f1aefbb5994d439f","versionId":"1503844","versionStart":"2024-05-16","quote":"§ 1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de registratie verplicht voor de volgende voertuigen:\n1° buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 1° tot en met 4°, a), en 4°, m), van dit besluit;"},{"id":"e2","sourceId":"flemish-lez-government-decree-2016","passageId":"p-8ba5cb54f1aefbb5994d439f","versionId":"1503844","versionStart":"2024-05-16","quote":"2° de voertuigen, vermeld in artikel 2, §1, eerste lid, 4°, e), f), g), h) en j), als ze niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 2°, en 4°, a), van dit besluit;\n3° tot en met 31 december 2030 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 3°, b) tot en met d), van dit besluit;\n4° de voertuigen, vermeld in artikel 2, §1, eerste lid, 4°, n), van dit besluit."},{"id":"e3","sourceId":"flemish-lez-government-decree-2016","passageId":"p-8ba5cb54f1aefbb5994d439f","versionId":"1503844","versionStart":"2024-05-16","quote":"In afwijking van het eerste lid geldt er geen registratieverplichting voor:\n1° voertuigen die al in de LEZ-databank zijn geregistreerd, op voorwaarde dat de nummerplaat die bij het geregistreerde voertuig hoort, niet is gewijzigd;\n2° buitenlandse voertuigen waarvan de gegevens uit de kentekenregisters van de betrokken landen kunnen worden opgevraagd via het nationaal contactpunt."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-b2f13618310c782b7103aa1e","versionId":"1503844","versionStart":"2024-05-16","quote":"§ 2. De registratie moet plaatsvinden uiterlijk de dag nadat het voertuig de LEZ heeft betreden. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie"},{"id":"e5","sourceId":"flemish-lez-government-decree-2016","passageId":"p-15e4740546e5c1f9ca6237d2","versionId":"1535122","versionStart":"2025-12-15","quote":"m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;\nn) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, §2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen."},{"id":"e6","sourceId":"flemish-lez-decree-2015","passageId":"p-d3541c15746e7eaee55773c6","versionId":"1278503","versionStart":"2016-03-01","quote":"met in voorkomend geval een registratie bij een gemeente die een LEZ op haar grondgebied invoert"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"3° tot en met 31 december 2028 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 3°, b) tot en met d), van dit besluit."},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;\";"},{"id":"e9","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;"},{"id":"e10","sourceId":"vehicle-registration-ministerial-decree-2001-07-23","passageId":"p-5dfa82c00d0e936199344b55","quote":"kunnen kentekenplaten met (index)letter \"O\" worden afgegeven bij de inschrijving of herinschrijving van de voertuigen die sedert meer dan dertig jaar in gebruik zijn genomen."}],"actor":{"text":"A vehicle that enters a Flemish LEZ and falls in one of the listed registration groups, in particular a foreign-registered van, car, truck or tractor (category M, N or T). The text makes registration mandatory for the vehicle and does not name who must register it.","evidenceIds":["e1","e2"]},"action":{"text":"The vehicle is registered with the municipality that introduced the LEZ (in the LEZ database) at the latest the day after it entered the LEZ.","evidenceIds":["e4","e3","e6"]},"conditions":[{"text":"Foreign vehicles of category M, N or T that meet the access conditions of art. 2 § 1, 1° to 4°, a) and 4°, m) must be registered.","evidenceIds":["e1"]},{"text":"Vehicles admitted under the social and disability exemptions e), f), g), h) and j) must be registered if they do not meet the Euro or electric conditions; T vehicles under 130 kW not meeting the stage conditions until 31 December 2030; Belgian vehicles over thirty years old with a plate of art. 4 § 2 of the ministerial decree of 23 July 2001.","evidenceIds":["e2","e5"]},{"text":"The reference in point 3° to art. 2 § 1, 3°, b) to d) dates from the decree of 6 September 2019, when point 3° had stages a) to d) (d: stage V from 2028); since 15 December 2025 point 3° ends with b) (stage IIIb from 1 January 2020).","evidenceIds":["e7","e8","e9"]},{"text":"The Belgian vehicles of art. 2 § 1, 4°, n) are those registered under the plates of art. 4 § 2 of the ministerial decree of 23 July 2001, which may be issued with index letter 'O' for vehicles in use for more than thirty years.","evidenceIds":["e10"]}],"exceptions":[{"text":"No registration for a vehicle already registered in the LEZ database, provided its number plate has not changed.","evidenceIds":["e3"]},{"text":"No registration for a foreign vehicle whose data can be obtained from its country's register through the national contact point.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest the day after entering the LEZ; when late, municipalities may impose additional regularisation conditions.","evidenceIds":["e4"]},{"text":"Art. 4 version from 16 May 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 26 February 2016 on low-emission zones (SHA-256 17924cb5…), which already contains the changes of the government decree of 28 November 2025 (in force 15 December 2025). Codex records, in the metadata of the 28 November 2025 decree and not in a quotable passage, an action for annulment before the Council of State (G/A 247.278/XIV-40.059) still pending; its outcome, and whether the quoted versions are still in force on 9 December 2026, were not verified.","Art. 4 § 1 of the decree of 27 November 2015 is quoted from the archived Codex copy of that decree (SHA-256 fe615328…, version from 1 March 2016) only for the words that the registration is with the municipality.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","Which foreign registers the national contact point can query on a given day is not in the source and was not verified, so whether a particular foreign vehicle needs registering cannot be decided from this text alone.","Art. 4 § 1, 3° still refers to art. 2 § 1, 3°, b) to d): the wording comes from the decree of 6 September 2019 (lk-5d99b653-7e2e-4689-853a-4a6dd345296f), was kept when the decrees of 22 September 2023 and 26 April 2024 (lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4) replaced the first paragraph, and no longer fits since 15 December 2025, when point 3° has only a) and b). Read literally it covers T vehicles under 130 kW not meeting stage IIIb; this reading is not stated by any text and is not settled. Art. 2 § 1, 4°, m) and n) are in a passage outside the assigned set and quoted as context.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e5","e9","e1","e4"],"note":"Latest start among the parts used: Art. 2 § 1 of the Government Decree of 26 February 2016, to which the registration duty refers, has its present wording from 15 December 2025. The duty itself, Art. 4, stands in a version of 16 May 2024 and applied from that day with the earlier vehicle list."},"applicationUntil":{"status":"OPEN_ENDED","note":"Art. 4 is archived without an end date; only the registration of T vehicles under 130 kW (§ 1, 3°) runs to 31 December 2030. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a

- inputSha256: `374d42dc55fe900496ef12f1af93aab557c3e6317d600db72e35da5cdaade5a7`
- dependencyDigests: `{}`
- passages: flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (context), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (cited), flemish-lez-government-decree-2016/p-3e56d708183beb457290c35a (cited), flemish-lez-government-decree-2016/p-cbb1937937a4eed606065065 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a","kind":"threshold","title":"Flemish government decree of 26 February 2016 on LEZ, art. 2 §§ 1-2 (version from 15 December 2025): access is allowed for motor vehicles outside categories M, N and T; for M and N vehicles from 1 January 2020 a diesel engine of at least Euro 5 and a petrol or natural-gas engine of at least Euro 2; for T vehicles from 1 January 2020 an engine of at least stage IIIb; LPG, natural gas and bio-ethanol count as petrol, hybrids are judged on their combustion engine, and EEV counts as Euro V","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"§1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:\n1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;"},{"id":"e2","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:\n1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;\n2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"},{"id":"e3","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;"},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-15e4740546e5c1f9ca6237d2","versionId":"1535122","versionStart":"2025-12-15","quote":"Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor."},{"id":"e5","sourceId":"flemish-lez-government-decree-2016","passageId":"p-3e56d708183beb457290c35a","versionId":"1535122","versionStart":"2025-12-15","quote":"§2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm. EEV is de formele Europese term voor een schoon voertuig van categorie N2 en N3, zwaarder dan 3,5 ton."},{"id":"e6","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"a) vanaf 1 maart 2016 tot en met 31 december 2019:"}],"actor":{"text":"Driver or keeper of a motor vehicle entering a Flemish LEZ.","evidenceIds":["e1"]},"action":{"text":"May enter without further formality (subject to art. 4 registration) when the vehicle meets the regional access criteria for its category and fuel.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Categories M and N from 1 January 2020: diesel engine at least Euro V or 5; petrol or natural-gas engine at least Euro II or 2.","evidenceIds":["e2"]},{"text":"Category T from 1 January 2020: engine at least emission stage IIIb.","evidenceIds":["e3"]},{"text":"Vehicles on LPG, natural gas or bio-ethanol are treated as petrol vehicles; hybrids are admitted on the basis of their combustion engine.","evidenceIds":["e4"]},{"text":"For M and N vehicles, the EEV standard is treated as Euro V.","evidenceIds":["e5"]}],"exceptions":[{"text":"Motor vehicles outside categories M, N and T are admitted.","evidenceIds":["e1"]}],"timing":[{"text":"The criteria quoted apply from 1 January 2020; the decree keeps the older criteria for 1 March 2016 to 31 December 2019 in the same paragraph, and no later tightening date is in the version from 15 December 2025.","evidenceIds":["e2","e6"]},{"text":"Art. 2 version from 15 December 2025 (as replaced by the government decree of 28 November 2025).","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 26 February 2016 on low-emission zones (SHA-256 17924cb5…), which already contains the changes of the government decree of 28 November 2025 (in force 15 December 2025). Codex records, in the metadata of the 28 November 2025 decree and not in a quotable passage, an action for annulment before the Council of State (G/A 247.278/XIV-40.059) still pending; its outcome, and whether the quoted versions are still in force on 9 December 2026, were not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","These are regional criteria for vehicles admitted without more; a municipality cannot be stricter for these vehicles under art. 4 of the decree, but whether a given city regulation still applies earlier, stricter dates (Antwerp's predates the 2025 change) was not verified.","The vehicle categories are defined in art. 1 of the royal decree of 15 March 1968, read elsewhere in the register; the always-admitted vehicles of art. 2 § 1, 4° are in a separate proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 2 of the Government Decree of 26 February 2016, whose § 1 was replaced by the Decree of 28 November 2025. The text dates the stages themselves from 1 January 2020; an earlier wording applied before 15 December 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b7e9922c-5de7-4561-9b7e-e2c4971e4e7e

- inputSha256: `861a133493317a233a07d59f6975eb0433da8073dd646e11f6d22af4ea9b971a`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-d092ebe291609ffdc4e5759b (context), flemish-lez-decree-2015/p-2c1b230953c6cefdba5517cf (cited), flemish-lez-decree-2015/p-061acbff686547b88f981c82 (cited), flemish-lez-government-decree-2016/p-2d58f7b3e01a088992f86914 (context), flemish-lez-government-decree-2016/p-43a1ae339eddf8c55bc28f8f (cited), flemish-lez-government-decree-2016/p-329b50e8da5ec978ff6ba984 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7e9922c-5de7-4561-9b7e-e2c4971e4e7e","kind":"obligation","title":"Flemish LEZ decree of 27 November 2015, art. 10 §§ 9-10 (version from 20 July 2024), with government decree of 26 February 2016, art. 7 (version from 1 November 2019): for an offender without fixed residence in Belgium a LEZ supervisor may collect the fine immediately, only with the offender's agreement, at 15 euro plus surcharges; if the offender does not agree, a sum equal to the council's fine may be required in consignation, and if that is impossible the vehicle may be impounded at the offender's cost and risk (board documents and consignment note held, wheel clamp, towing or parking), the driver being offered to transfer the load; neither applies to offenders under 18, and the payer receives proof","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-2c1b230953c6cefdba5517cf","versionId":"1510799","versionStart":"2024-07-20","quote":"§9. Wanneer de overtreding begaan werd door een persoon zonder een vaste woonplaats of vaste verblijfplaats in België kunnen de LEZ-toezichthouders, vermeld in artikel 8, § 1, overgaan tot onmiddellijke inning.\nDe administratieve geldboete kan alleen onmiddellijk worden geïnd mits akkoordbevinding van de overtreder.\nIngeval van onmiddellijke inning bedraagt de administratieve geldboete 15 euro, vermeerderd met de opdeciemen die van toepassing zijn voor de strafrechtelijke geldboeten."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-061acbff686547b88f981c82","versionId":"1510799","versionStart":"2024-07-20","quote":"§10. Als de overtreder niet instemt met de onmiddellijke inning, vermeld in paragraaf 9, kan de LEZ-toezichthouder eisen dat een bedrag ter hoogte van de administratieve geldboete die de gemeenteraad heeft vastgelegd, met toepassing van paragraaf 1 verplicht in consignatie gegeven wordt."},{"id":"e3","sourceId":"flemish-lez-decree-2015","passageId":"p-061acbff686547b88f981c82","versionId":"1510799","versionStart":"2024-07-20","quote":"Als de consignatie om welke reden ook niet mogelijk is, kan het voertuig op kosten en risico van de overtreder worden aangehaald door de LEZ-toezichthouder, al dan niet met bijstand van de politie, tot het bedrag van de administratieve geldboete in consignatie is gegeven. In het kader van die aanhaling kunnen een of meer van de volgende maatregelen worden genomen:\n1° inhouding van de boorddocumenten;\n2° inhouding van de vrachtbrief;\n3° plaatsing van een wielklem;\n4° afvoer van het voertuig in overtreding naar een stalplaats;\n5° parkeren van het voertuig."},{"id":"e4","sourceId":"flemish-lez-decree-2015","passageId":"p-061acbff686547b88f981c82","versionId":"1510799","versionStart":"2024-07-20","quote":"In geval van aanhaling van het voertuig als vermeld in het vorige lid, moet aan de bestuurder de mogelijkheid worden geboden om de eventuele lading over te laden in een ander voertuig. Indien de bestuurder van het voertuig geen gebruikmaakt van deze mogelijkheid, dan wordt ook de lading aangehaald op kosten en risico van de overtreder."},{"id":"e5","sourceId":"flemish-lez-decree-2015","passageId":"p-061acbff686547b88f981c82","versionId":"1510799","versionStart":"2024-07-20","quote":"Na de definitieve beslissing van de beboetingsambtenaar, vermeld in paragraaf 4, wordt het geconsigneerde bedrag of worden de aangehaalde zaken teruggegeven, op voorwaarde dat het bewijs wordt geleverd dat aan alle geldelijke verplichtingen is voldaan, met inbegrip van de eventuele aanhalingskosten."},{"id":"e6","sourceId":"flemish-lez-government-decree-2016","passageId":"p-43a1ae339eddf8c55bc28f8f","versionId":"1387139","versionStart":"2019-11-01","quote":"De onmiddellijke inning en de consignatie, vermeld in artikel 10, § 9 en § 10, van het decreet van 27 november 2015 is uitgesloten wanneer de overtreder minder dan 18 jaar oud is.\nVan de onmiddellijke inning wordt een bewijs bezorgd aan de betaler."},{"id":"e7","sourceId":"flemish-lez-government-decree-2016","passageId":"p-43a1ae339eddf8c55bc28f8f","versionId":"1387139","versionStart":"2019-11-01","quote":"De beboetingsambtenaar wordt binnen de vijftien dagen op de hoogte gebracht van de onmiddellijke inning."}],"actor":{"text":"A driver without fixed residence or fixed place of stay in Belgium who commits a LEZ offence, and the LEZ supervisor.","evidenceIds":["e1"]},"action":{"text":"Pays the fine immediately if he agrees; otherwise deposits a sum equal to the council's fine in consignation; failing that, the vehicle (and the load the driver does not transfer) may be impounded at the offender's cost and risk until the sum is deposited.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Immediate collection only with the offender's agreement.","evidenceIds":["e1"]},{"text":"Impoundment only when consignation is impossible for any reason; measures are holding the board documents or consignment note, a wheel clamp, towing to a pound or parking the vehicle.","evidenceIds":["e3"]},{"text":"The driver must be offered the chance to transfer the load to another vehicle.","evidenceIds":["e4"]},{"text":"Consigned amounts or impounded goods are returned after the final decision on proof that all money obligations, including impoundment costs, are met.","evidenceIds":["e5"]}],"exceptions":[{"text":"Immediate collection and consignation are excluded for offenders under 18.","evidenceIds":["e6"]}],"timing":[{"text":"The fining officer is informed of an immediate collection within fifteen days.","evidenceIds":["e7"]},{"text":"Decree art. 10 version from 20 July 2024; government decree art. 7 version from 1 November 2019.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"Immediate collection: 15 euro plus the surcharges (opdeciemen) for criminal fines.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 9 December 2026, and any amendment after the copy was made, was not verified.","Archived Codex Vlaanderen consolidation of the Flemish government decree of 26 February 2016 on low-emission zones (SHA-256 17924cb5…), which already contains the changes of the government decree of 28 November 2025 (in force 15 December 2025). Codex records, in the metadata of the 28 November 2025 decree and not in a quotable passage, an action for annulment before the Council of State (G/A 247.278/XIV-40.059) still pending; its outcome, and whether the quoted versions are still in force on 9 December 2026, were not verified.","§ 9 (immediate collection) is outside the assigned passages and quoted as context. Whether a foreign-registered company vehicle driven by a worker resident in Belgium falls under § 9 depends on the driver's residence, which these quotations tie to the offender; that application was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 10 of the LEZ Decree of 27 November 2015, the latest start among the quoted parts. Art. 7 of the Government Decree of 26 February 2016 stands in a version of 1 November 2019. The act that changed Art. 10 is not archived, so immediate collection and consignation may have applied in the same way earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223

- inputSha256: `2696057b874cb6c77fad7119701389052411bf2627678020452a2b43d05b05b0`
- dependencyDigests: `{}`
- passages: flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (cited), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-government-decree-2025-11-28/p-dfa4006431711e90e86b8cf9 (cited), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (cited), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (cited), flemish-lez-government-decree-2025-11-28/p-5b76479122165e8deabba71e (context), flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (cited), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (context), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-amendment-decree-2023-09-22/p-a6683353b441e3e9125e7149 (cited), flemish-lez-amendment-decree-2023-09-22/p-4e617b78d7d23bcba0e9f679 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223","kind":"amendment","title":"Flemish government decree of 28 November 2025 amending the LEZ decree of 26 February 2016: art. 1 replaces art. 2 § 1 (regional access criteria and always-admitted vehicles) and art. 2 replaces art. 3 (municipal conditions, individual permits up to one year, day passes for at most twelve days a year); art. 3 adds art. 2 § 6, under which the Flemish Government evaluates the LEZ effects, first in 2027, and then decides on tightening the access conditions where needed or abolishing the LEZ framework where possible; in force 15 December 2025; its stated motive is that the legal framework is not made stricter than the conditions in force on 1 September 2023","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"In artikel 2 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 6 september 2019, 22 september 2023 en 26 april 2024, wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-dfa4006431711e90e86b8cf9","versionId":"1535066","versionStart":"2025-12-15","quote":"Artikel 3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, wordt vervangen door wat volgt:"},{"id":"e3","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-5eb532cb5c7e17e243841078","versionId":"1535067","versionStart":"2025-12-15","quote":"§ 6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in § 1 of, indien mogelijk, het afschaffen van het LEZ-kader."},{"id":"e4","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b310428ff76e687f962ed399","versionId":"1535068","versionStart":"2025-12-15","quote":"Dit besluit treedt in werking op 15 december 2025."},{"id":"e5","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-892dacde8be074035ca6b403","versionId":"1535064","quote":"- Op basis van de huidige luchtkwaliteitsnormen is in het regeerakkoord opgenomen dat het wettelijk kader niet verder verstrengt dan de voorwaarden die op 1 september 2023 van kracht waren."},{"id":"e6","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-892dacde8be074035ca6b403","versionId":"1535064","quote":"- De lokale overheden kunnen zelf bepalen aan welke voertuigen ze een individuele toelating toekennen om af te wijken van de toelatingsvoorwaarden in de LEZ."},{"id":"e7","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-dfa4006431711e90e86b8cf9","versionId":"1535066","versionStart":"2025-12-15","quote":"3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden."},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"c) vanaf 1 januari 2026 tot en met 31 december 2026: een van de volgende soorten motorvoertuigen:"},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"c) vanaf 1 januari 2026: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;"},{"id":"e10","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:"},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a6683353b441e3e9125e7149","versionId":"1485902","versionStart":"2024-04-27","quote":"2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal één jaar en is hernieuwbaar en kan worden verleend aan de volgende categorieën van voertuigen:"},{"id":"e12","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-dfa4006431711e90e86b8cf9","versionId":"1535066","versionStart":"2025-12-15","quote":"2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal een jaar en is hernieuwbaar;"},{"id":"e13","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-892dacde8be074035ca6b403","versionId":"1535064","quote":"het wettelijk kader niet verder verstrengt dan de voorwaarden die op 1 september 2023 van kracht waren."}],"actor":{"text":"The Flemish Government, amending the LEZ implementing decree.","evidenceIds":["e1","e2"]},"action":{"text":"Replaces art. 2 § 1 and art. 3 of the government decree of 26 February 2016 and adds art. 2 § 6 on evaluation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Stated motive: the legal framework is not made stricter than the conditions in force on 1 September 2023, and local authorities decide themselves which vehicles get an individual permit.","evidenceIds":["e5","e6"]},{"text":"The replaced art. 3 keeps a day pass for at most twelve days a year.","evidenceIds":["e7"]},{"text":"Compared with the wording of 22 September 2023 (in force from 27 April 2024): the M and N stages from 1 January 2026 and the T stages IV (2026) and V (2028) are removed, leaving the stage from 1 January 2020 without end date; the individual permit is no longer limited to listed vehicle groups; the stated motive is not to go beyond the conditions in force on 1 September 2023.","evidenceIds":["e8","e9","e10","e11","e12","e13"]}],"timing":[{"text":"In force on 15 December 2025.","evidenceIds":["e4"]},{"text":"First evaluation of the LEZ effects in 2027, followed by a decision on tightening or abolishing the framework.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 26 February 2016 on low-emission zones (SHA-256 17924cb5…), which already contains the changes of the government decree of 28 November 2025 (in force 15 December 2025). Codex records, in the metadata of the 28 November 2025 decree and not in a quotable passage, an action for annulment before the Council of State (G/A 247.278/XIV-40.059) still pending; its outcome, and whether the quoted versions are still in force on 9 December 2026, were not verified.","This proposition records what the amending decree changes; the substance of the new art. 2 § 1 and art. 3 is in the propositions on the consolidated government decree. The replaced 2023 wording of § 1 is in lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036 and the amending decrees of 2019, 2023 and 2024 in lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3 and lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4; the always-admitted list and the art. 3 permit wording were compared only for the points claimed.","The evaluation in 2027 is a stated intention, not a rule with a date for new criteria; Flie should not anticipate any outcome.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e4"],"note":"Art. 4 of the Flemish Government Decree of 28 November 2025 puts it in force on 15 December 2025. An action for annulment was pending when the text was archived; its outcome is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3

- inputSha256: `6406f21d4dbd1f431d092f6d177e6eb34e1e1f83be58354136d00c06111a52ab`
- dependencyDigests: `{}`
- passages: flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (context), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (cited), flemish-lez-government-decree-2016/p-3e56d708183beb457290c35a (context), vehicle-registration-ministerial-decree-2001-07-23/p-6170eeabe4aa19f80321cc64 (context), vehicle-registration-ministerial-decree-2001-07-23/p-5dfa82c00d0e936199344b55 (cited), vehicle-registration-ministerial-decree-2001-07-23/p-9f146ac63c46300bb4265477 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3","kind":"exception","title":"Flemish government decree of 26 February 2016 on LEZ, art. 2 § 1, 4° (version from 15 December 2025): regardless of emission standard the following are always admitted: electric or hydrogen vehicles; priority vehicles; exceptional vehicles under art. 3 of the royal decree of 2 June 2010 with a valid permit; army vehicles; mobile cranes under art. 1 § 2, 74 of the royal decree of 15 March 1968; until 31 December 2030 category T vehicles below 130 kW; and, mostly for five years, vehicles of listed holders with disabilities, increased reimbursement or registered carers (points e) to j)) and foreign vehicles over thirty years old","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:\na) elektrische voertuigen of door waterstof aangedreven voertuigen;\nb) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;\nc) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;\nd) de voertuigen van de krijgsmacht;"},{"id":"e2","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;"},{"id":"e3","sourceId":"flemish-lez-government-decree-2016","passageId":"p-15e4740546e5c1f9ca6237d2","versionId":"1535122","versionStart":"2025-12-15","quote":"k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;\nl) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;\nm) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;"},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap"},{"id":"e5","sourceId":"vehicle-registration-ministerial-decree-2001-07-23","passageId":"p-5dfa82c00d0e936199344b55","quote":"kunnen kentekenplaten met (index)letter \"O\" worden afgegeven bij de inschrijving of herinschrijving van de voertuigen die sedert meer dan dertig jaar in gebruik zijn genomen."}],"actor":{"text":"Driver or keeper of a vehicle in one of the listed groups entering a Flemish LEZ.","evidenceIds":["e1"]},"action":{"text":"May enter the LEZ whatever the vehicle's Euro standard or stage.","evidenceIds":["e1"]},"conditions":[{"text":"An exceptional vehicle is admitted only with a valid permit under the royal decree of 2 June 2010.","evidenceIds":["e1"]},{"text":"Mobile cranes are those defined in art. 1 § 2, 74 of the royal decree of 15 March 1968.","evidenceIds":["e3"]},{"text":"Points e) to j) cover vehicles of plate holders entitled to increased reimbursement and holding the special card of art. 27.4.3 of the Highway Code, vehicles adapted for people with disabilities and similar listed cases; several of them are admitted for five years.","evidenceIds":["e2","e3","e4"]},{"text":"Point n) refers to the plates of art. 4 § 2 of the ministerial decree of 23 July 2001: plates with the index letter 'O', which may be issued for vehicles in use for more than thirty years.","evidenceIds":["e5"]}],"exceptions":[{"text":"Electric or hydrogen vehicles, priority vehicles and army vehicles are always admitted.","evidenceIds":["e1"]}],"timing":[{"text":"Category T vehicles below 130 kW are admitted only until 31 December 2030.","evidenceIds":["e3"]},{"text":"Access under points e), m) and some others lasts five years.","evidenceIds":["e2","e3"]},{"text":"Art. 2 version from 15 December 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 26 February 2016 on low-emission zones (SHA-256 17924cb5…), which already contains the changes of the government decree of 28 November 2025 (in force 15 December 2025). Codex records, in the metadata of the 28 November 2025 decree and not in a quotable passage, an action for annulment before the Council of State (G/A 247.278/XIV-40.059) still pending; its outcome, and whether the quoted versions are still in force on 9 December 2026, were not verified.","The register notes that a mobile crane under art. 1 § 2, 74 is a special-purpose N3 vehicle with a crane of at least 400 kNm, and that a 'kraanwagen' is a separate notion; whether a given truck-mounted crane qualifies was not verified. A crane truck that is not a mobile crane in that sense must meet the Euro criteria.","Points g) to j) and n) are in a passage outside the assigned set and partly quoted as context; the social and disability groups are listed only in summary here. Point n) covers Belgian vehicles over thirty years old registered under a plate of art. 4 § 2 of the ministerial decree of 23 July 2001; that article (Justel copy of the ministerial decree, art. 4 § 2) concerns plates with index letter 'O' for vehicles in use for more than thirty years. Points m) and n) were added by the decree of 26 April 2024 (lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4). Which of these groups must also register is in art. 4 (separate proposition).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 2 of the Government Decree of 26 February 2016, whose § 1, 4° (vehicles always admitted) was replaced by the Decree of 28 November 2025. Many groups were already on the earlier lists."},"applicationUntil":{"status":"OPEN_ENDED","note":"The list is archived without an end date; only point l), T vehicles under 130 kW, runs to 31 December 2030. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cec2af33-1c11-45e4-83af-264f20578303

- inputSha256: `850e63d0a311ad9e491fc34717228e0d7c364f8fa377ea979eed5148acdb17fb`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-2faec35d739463f8a2864afc (context), flemish-lez-decree-2015/p-b95ba53ffddbffee49e0f5ba (cited), flemish-lez-decree-2015/p-c2bdee548e109a7cccd781ec (context), flemish-lez-decree-2015/p-3ba26f3906397e4469f26f16 (cited), flemish-lez-decree-2015/p-b6a81cc7f5e079a56dabae4d (cited), flemish-lez-decree-2015/p-1fd46cc0655e93b789af9ea0 (context), flemish-lez-government-decree-2016/p-915fcad14faba1c5a7d6ad54 (context), flemish-lez-government-decree-2016/p-2d58f7b3e01a088992f86914 (cited), flemish-lez-government-decree-2016/p-43a1ae339eddf8c55bc28f8f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cec2af33-1c11-45e4-83af-264f20578303","kind":"definition","title":"Flemish LEZ decree of 27 November 2015, art. 8 §§ 1, 3 and 4 (version from 27 June 2019), with government decree of 26 February 2016, art. 6: LEZ supervisors are municipal staff designated by the college, staff of the bodies of art. 11 or of a police zone (the latter two only with the municipality's prior agreement); they may order a driver to stop the vehicle, inspect and copy the documents a driver must carry, record findings with audiovisual means, call in the police and check the identity of a presumed offender, and they carry a visible identification card","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-b95ba53ffddbffee49e0f5ba","versionId":"1376173","versionStart":"2019-06-27","quote":"§ 1. De volgende personen kunnen LEZ-toezichthouders zijn:\n1° de personeelsleden van de gemeente die worden aangewezen door het college van burgemeester en schepenen;\n2° de personeelsleden van de instanties, vermeld in artikel 11, die worden aangewezen door het orgaan dat daarvoor bevoegd is;\n3° de personeelsleden van een politiezone die worden aangewezen door het orgaan dat daarvoor bevoegd is.\nOm gebruik te kunnen maken van de mogelijkheden, vermeld in het eerste lid, 2° en 3°, moet er een voorafgaand akkoord zijn van de gemeente waarin de betrokken LEZ wordt ingevoerd."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-b95ba53ffddbffee49e0f5ba","versionId":"1376173","versionStart":"2019-06-27","quote":"De LEZ-toezichthouders zijn ervoor bevoegd om toezicht uit te oefenen op de naleving van de LEZ-reglementering en om de overtredingen van die reglementering in een verslag van vaststelling op te nemen."},{"id":"e3","sourceId":"flemish-lez-decree-2015","passageId":"p-b6a81cc7f5e079a56dabae4d","versionId":"1376173","versionStart":"2019-06-27","quote":"§ 4. De LEZ-toezichthouders zijn bij de uitvoering van hun opdrachten bevoegd om:\n1° een bevel te geven aan de bestuurder om het voertuig tot stilstand te brengen;\n2° inzage te hebben in en een kopie te nemen van de wettelijk voorgeschreven documenten die in het bezit moeten zijn van de bestuurder van een voertuig;"},{"id":"e4","sourceId":"flemish-lez-decree-2015","passageId":"p-b6a81cc7f5e079a56dabae4d","versionId":"1376173","versionStart":"2019-06-27","quote":"3° vaststellingen te doen met audiovisuele middelen met inachtneming van de regelgeving over de bescherming van de persoonlijke levenssfeer"},{"id":"e5","sourceId":"flemish-lez-decree-2015","passageId":"p-b6a81cc7f5e079a56dabae4d","versionId":"1376173","versionStart":"2019-06-27","quote":"4° bijstand van de politie in te roepen;\n5° de identiteit van de vermoedelijke overtreder bij de vaststelling van een overtreding van de LEZ-reglementering te controleren."},{"id":"e6","sourceId":"flemish-lez-decree-2015","passageId":"p-3ba26f3906397e4469f26f16","versionId":"1376173","versionStart":"2019-06-27","quote":"§ 3. De Vlaamse Regering kan nadere voorwaarden bepalen betreffende de vereiste kwalificaties en eigenschappen waaraan de LEZ-toezichthouders moeten voldoen."},{"id":"e7","sourceId":"flemish-lez-government-decree-2016","passageId":"p-2d58f7b3e01a088992f86914","versionId":"1387136","versionStart":"2019-11-01","quote":"De personeelsleden die in uitvoering van artikel 8, § 1, eerste lid van het decreet van 27 november 2015 bevoegd zijn om toezicht uit te oefenen op de LEZ-reglementering, hebben een legitimatiebewijs bij zich en dragen dat op zichtbare wijze."}],"actor":{"text":"LEZ supervisor (LEZ-toezichthouder) designated by the municipality, by a body of art. 11 or by a police zone.","evidenceIds":["e1"]},"action":{"text":"Supervises compliance with the LEZ rules, records offences in a report (verslag van vaststelling) and, in doing so, may order a driver to stop, inspect and copy the driver's legally required documents, record findings with audiovisual means, call in the police and check the identity of the presumed offender.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Staff of the art. 11 bodies or of a police zone may act only with the prior agreement of the municipality that introduced the LEZ.","evidenceIds":["e1"]},{"text":"Audiovisual findings respect privacy and personal-data rules.","evidenceIds":["e4"]},{"text":"The supervisor carries an identification card and wears it visibly.","evidenceIds":["e7"]},{"text":"The Flemish Government may set further qualification requirements for supervisors.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 8 version from 27 June 2019; art. 6 of the government decree in its version from 1 November 2019.","evidenceIds":["e1","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 9 December 2026, and any amendment after the copy was made, was not verified.","The content of the identification card (name, photo, municipality, legal basis) is in the rest of art. 6 of the government decree and was read but not quoted; its model is set by each municipality.","Whether a driver who does not comply commits a separate offence was not checked.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-11-01","evidenceIds":["e7","e1","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 6 of the Government Decree of 26 February 2016 (the visible identification card), the latest start among the quoted parts. The powers of the supervisors in Art. 8 of the LEZ Decree of 27 November 2015 stand in a version of 27 June 2019 and may have applied from that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f92d8b83-3c98-41ee-936f-969d4a4e7028

- inputSha256: `9926ede31e08d033d055461ddb37570789fbcc3fc58e2ad4a01aa036c58f66e0`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-2736390f61e9295050d367f3 (context), flemish-lez-decree-2015/p-6b9489f112a8dde2b7b1ee41 (cited), flemish-lez-decree-2015/p-7d833016bfc686fb4829d0dd (cited), flemish-lez-decree-2015/p-5dcf20cb18fda82669261b15 (context), flemish-lez-decree-2015/p-7e3142ca4772c404f018428d (context), flemish-lez-decree-2015/p-3bd8258fc3e2556193a935c2 (cited), flemish-lez-decree-2015/p-d092ebe291609ffdc4e5759b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f92d8b83-3c98-41ee-936f-969d4a4e7028","kind":"financial","title":"Flemish LEZ decree of 27 November 2015, art. 10 §§ 1, 2 and 7 (version from 20 July 2024): the municipal council may set administrative fines for breaches of its LEZ regulations, borne by the offender, of at least 15 and at most 60 euro, increased by the surcharges (opdeciemen) applicable to criminal fines; a fining officer designated by the council imposes them, and they are collected for the municipality unless it decides they are collected for a body of art. 11","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-6b9489f112a8dde2b7b1ee41","versionId":"1510799","versionStart":"2024-07-20","quote":"§1. De gemeenteraad kan administratieve geldboeten bepalen voor de inbreuken op zijn reglementen die in toepassing van huidig decreet werden vastgesteld. Deze administratieve geldboete komt voor rekening van de overtreder."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-6b9489f112a8dde2b7b1ee41","versionId":"1510799","versionStart":"2024-07-20","quote":"Het bedrag van de administratieve geldboete, vermeld in het eerste lid, bedraagt minimaal 15 euro en maximaal 60 euro. Het voormelde bedrag wordt vermeerderd met de opdeciemen die van toepassing zijn voor de strafrechtelijke geldboeten."},{"id":"e3","sourceId":"flemish-lez-decree-2015","passageId":"p-7d833016bfc686fb4829d0dd","versionId":"1510799","versionStart":"2024-07-20","quote":"De beboetingsambtenaar, vermeld in het eerste lid, wordt door de gemeenteraad aangewezen en kan niet tegelijkertijd de persoon zijn die, met toepassing van artikel 8, de inbreuken vaststelt."},{"id":"e4","sourceId":"flemish-lez-decree-2015","passageId":"p-3bd8258fc3e2556193a935c2","versionId":"1510799","versionStart":"2024-07-20","quote":"§7. De administratieve geldboete wordt geïnd ten voordele van de gemeente, tenzij de gemeente beslist dat de administratieve geldboete ten voordele van de instanties, vermeld in artikel 11, wordt geïnd."},{"id":"e5","sourceId":"flemish-lez-decree-2015","passageId":"p-7d833016bfc686fb4829d0dd","versionId":"1510799","versionStart":"2024-07-20","quote":"§2. De administratieve geldboete, vermeld in paragraaf 1, wordt opgelegd door de beboetingsambtenaar."}],"actor":{"text":"The municipal council (sets the fine) and the offender (bears it).","evidenceIds":["e1"]},"action":{"text":"May set an administrative fine for breaches of its LEZ regulations, imposed by a fining officer designated by the council.","evidenceIds":["e1","e5","e3"]},"conditions":[{"text":"The fining officer cannot be the person who recorded the offence.","evidenceIds":["e3"]},{"text":"The fine is collected for the municipality unless it decides it is collected for a body of art. 11.","evidenceIds":["e4"]}],"timing":[{"text":"Art. 10 version from 20 July 2024.","evidenceIds":["e1"]}],"quantities":[{"text":"Base amount at least 15 euro and at most 60 euro, increased by the surcharges (opdeciemen) for criminal fines.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 9 December 2026, and any amendment after the copy was made, was not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","The surcharge multiplier (opdeciemen) is not stated in this source and was not verified, so the final amount cannot be computed from it; the fine a city actually charges is in its own regulation (the register records 185 euro in Ghent and 150, 250 or 350 euro in Antwerp, not checked here against this range).","Flie should show a fine as the amount in the notice the company received, not as a value computed from this article.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 10 of the LEZ Decree of 27 November 2015, which holds §§ 1, 2 and 7. The amending act is not archived, so the range of 15 to 60 euro may have applied earlier. The fine of a given city starts with its own regulation."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7

- inputSha256: `1f2a4c36aa0841bf3e7246a2777b77433ef214bad686ffe2e553cd1135184a53`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-b6a81cc7f5e079a56dabae4d (context), flemish-lez-decree-2015/p-1fd46cc0655e93b789af9ea0 (cited), flemish-lez-decree-2015/p-8fa3481456d24e5def462c39 (cited), flemish-lez-decree-2015/p-e8cb0a5a8276127101012edf (context), flemish-lez-decree-2015/p-7d833016bfc686fb4829d0dd (context), flemish-lez-decree-2015/p-5dcf20cb18fda82669261b15 (cited), flemish-lez-decree-2015/p-d6142988315a3538cabfc89f (cited), flemish-lez-decree-2015/p-c96fa48ecd6e415249b1e167 (cited), flemish-lez-decree-2015/p-7e3142ca4772c404f018428d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7","kind":"deadline","title":"Flemish LEZ decree of 27 November 2015, arts. 8/1 and 10 §§ 3-5 (versions from 27 June 2019 and 20 July 2024): when the driver is not identified the number-plate holder is presumed to be the offender until proven otherwise; a legal person contesting the presumption must give the identity of the driver or, if unknown, of the person who has the vehicle, unless theft, fraud or force majeure is proven; the fining officer notifies the facts and the fine within 15 days of receiving the report; the fine is paid within 30 days unless written defences are sent by secured dispatch within that period; a named driver is notified within 15 days; a fine decision lapses if a rejection of the defences is not sent within 90 days; appeal lies to the police court within 30 days","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-1fd46cc0655e93b789af9ea0","versionId":"1376174","versionStart":"2019-06-27","quote":"§ 1. Als een overtreding van de LEZ-reglementering is begaan en de bestuurder bij de vaststelling van de overtreding niet geïdentificeerd wordt, wordt vermoed dat de overtreding is begaan door de titularis van de nummerplaat. Dat vermoeden geldt tot het bewijs van het tegendeel, dat door alle wettelijke bewijsmiddelen kan worden geleverd."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-8fa3481456d24e5def462c39","versionId":"1376174","versionStart":"2019-06-27","quote":"Bij betwisting van het vermoeden, vermeld in paragraaf 1, door een rechtspersoon, is de rechtspersoon of zijn de natuurlijke personen die de rechtspersoon in rechte vertegenwoordigen, verplicht om de identiteit mee te delen van de bestuurder op het ogenblik van de feiten in kwestie of, als ze die niet kennen, de identiteit van de persoon die het voertuig onder zich heeft, behalve bij bewijs van diefstal, fraude of overmacht."},{"id":"e3","sourceId":"flemish-lez-decree-2015","passageId":"p-5dcf20cb18fda82669261b15","versionId":"1510799","versionStart":"2024-07-20","quote":"§3. Binnen vijftien dagen na de ontvangst van het verslag van vaststelling, vermeld in artikel 8/1, §3, tweede lid, deelt de beboetingsambtenaar met een beveiligde zending of met een gewone brief aan de overtreder de gegevens mee van de vastgestelde feiten en de begane inbreuk, alsook het bedrag van de administratieve geldboete.\nDe administratieve geldboete moet betaald worden binnen dertig dagen na de kennisgeving ervan, tenzij de overtreder binnen die termijn schriftelijk met een beveiligde zending zijn verweermiddelen, in voorkomend geval met inbegrip van de bewijsstukken heeft bezorgd aan de beboetingsambtenaar."},{"id":"e4","sourceId":"flemish-lez-decree-2015","passageId":"p-d6142988315a3538cabfc89f","versionId":"1510799","versionStart":"2024-07-20","quote":"Als de titularis van de nummerplaat conform artikel 8/1, §2, de identiteit van de bestuurder kenbaar heeft gemaakt, deelt de beboetingsambtenaar met een beveiligde zending of met een gewone brief binnen vijftien dagen na de gegrondverklaring van de verweermiddelen, vermeld in het eerste lid, aan de aangewezen overtreder de gegevens van de vastgestelde feiten en de begane inbreuk mee, alsook het bedrag van de administratieve geldboete. De administratieve geldboete wordt binnen dertig dagen na de kennisgeving ervan betaald, tenzij de aangewezen overtreder binnen die termijn schriftelijk met een beveiligde zending zijn verweermiddelen, in voorkomend geval met inbegrip van de bewijsstukken, heeft bezorgd aan de beboetingsambtenaar."},{"id":"e5","sourceId":"flemish-lez-decree-2015","passageId":"p-d6142988315a3538cabfc89f","versionId":"1510799","versionStart":"2024-07-20","quote":"Als de beboetingsambtenaar de onontvankelijkheidsverklaring of de ongegrondverklaring van de verweermiddelen niet verstuurt binnen negentig dagen nadat hij het verweerschrift heeft ontvangen, vervalt de betwiste boetebeslissing."},{"id":"e6","sourceId":"flemish-lez-decree-2015","passageId":"p-c96fa48ecd6e415249b1e167","versionId":"1510799","versionStart":"2024-07-20","quote":"§5. De overtreder kan tegen de beslissing tot oplegging van een administratieve geldboete, vermeld in paragraaf 4, een beroep instellen door middel van een geschreven verzoekschrift bij de politierechtbank, volgens de burgerlijke procedure, binnen dertig dagen na de kennisgeving van de beslissing, vermeld in paragraaf 4."}],"actor":{"text":"The number-plate holder (including a company as legal person), the designated driver and the municipal fining officer.","evidenceIds":["e1","e2","e3"]},"action":{"text":"A company that contests a LEZ fine for a vehicle on its plate names the driver at the time, or if unknown the person who had the vehicle, and either pays within 30 days of the notice or sends written defences by secured dispatch within that period.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The presumption that the plate holder committed the offence applies when the driver was not identified at the time of the finding, and can be rebutted by all legal means of proof.","evidenceIds":["e1"]},{"text":"When the plate holder has named the driver, the fining officer notifies the named driver within 15 days of accepting the defences, and the driver then has 30 days to pay or to file defences.","evidenceIds":["e4"]}],"exceptions":[{"text":"A legal person need not name the driver or keeper if it proves theft, fraud or force majeure.","evidenceIds":["e2"]},{"text":"The contested fine decision lapses if the fining officer does not send a rejection of the defences within 90 days of receiving them.","evidenceIds":["e5"]}],"timing":[{"text":"Notice within 15 days of the fining officer's receipt of the report.","evidenceIds":["e3"]},{"text":"Payment, or written defences, within 30 days of the notice.","evidenceIds":["e3"]},{"text":"Appeal by written petition to the police court within 30 days of notice of the decision under § 4.","evidenceIds":["e6"]},{"text":"Art. 8/1 version from 27 June 2019; art. 10 version from 20 July 2024.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 9 December 2026, and any amendment after the copy was made, was not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","\"Beveiligde zending\" is defined by reference to the Flemish Spatial Planning Code (decree art. 2, 3°), which was not read; which channels count (registered letter, electronic) was not verified.","The rules for a natural person contesting the presumption (art. 8/1 § 2, first paragraph) and the limitation period of five years (art. 10 § 8) were read but not quoted here. Flie must not name a driver to an authority on its own; any record of who drove a vehicle is the company's own data, to be checked by the company.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 10 of the LEZ Decree of 27 November 2015, which holds the time limits of §§ 3 to 5. The presumption against the plate holder in Art. 8/1 is older (version of 27 June 2019). The act that changed Art. 10 is not archived; earlier limits may have applied to earlier facts."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-lez-government-decree-2016 p-3e56d708183beb457290c35a (cited by lk-47e281fc-b2e5-4348-9642-409303d20271, lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6, lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a, lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3)

```text
§2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm. EEV is de formele Europese term voor een schoon voertuig van categorie N2 en N3, zwaarder dan 3,5 ton.
```

### flemish-lez-government-decree-2016 p-cbb1937937a4eed606065065 (cited by lk-47e281fc-b2e5-4348-9642-409303d20271, lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a)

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

### flemish-lez-government-decree-2016 p-d767e9a6244b9658522eeb43 (cited by lk-47e281fc-b2e5-4348-9642-409303d20271)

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

### flemish-lez-government-decree-2016 p-b399e5b695586432182a0f88 (cited by lk-47e281fc-b2e5-4348-9642-409303d20271)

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

### flemish-lez-government-decree-2016 p-cf8d891e07476c5bd28d61e3 (cited by lk-47e281fc-b2e5-4348-9642-409303d20271)

```text
§4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt opgenomen in de LEZ-databank.
```

### flemish-lez-government-decree-2016 p-761ac3c954463815e1dbd353 (cited by lk-47e281fc-b2e5-4348-9642-409303d20271)

```text
§5. Als uit het EEG-certificaat van overeenstemming of uit een ander document dat door een overheidsinstantie is aanvaard, een andere emissienorm, een andere categorie of een ander brandstoftype voor het voertuig kan worden afgeleid dan de emissienorm, de categorie of het brandstoftype die in de LEZ-databank is opgenomen, dan kan de titularis van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen aan de hand van de voormelde documenten. Dat gebeurt door registratie bij de gemeente die een LEZ op haar grondgebied invoert, uiterlijk de dag na het betreden van een LEZ. Deze registratie gebeurt enkel in functie van de LEZ en wijzigt de gegevens in de Kruispuntbank niet. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.
```

### flemish-lez-government-decree-2016 p-204aa6b2137addf802d32781 (cited by lk-47e281fc-b2e5-4348-9642-409303d20271)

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

### flemish-lez-government-decree-2016 p-8cfb456566786e9647008033 (context by lk-47e281fc-b2e5-4348-9642-409303d20271, lk-7fc5e6aa-a5bf-4925-9560-022e08ed2b41)

```text
§6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in §1 of, indien mogelijk, het afschaffen van het LEZ-kader.
```

### flemish-lez-government-decree-2016 p-329b50e8da5ec978ff6ba984 (context by lk-7fc5e6aa-a5bf-4925-9560-022e08ed2b41, lk-b7e9922c-5de7-4561-9b7e-e2c4971e4e7e)

```text
De Vlaamse Milieumaatschappij is de gemachtigde dienst, vermeld in artikel 5 van het decreet van 27 november 2015.
```

### flemish-lez-government-decree-2016 p-f5046af1d31356406d45c642 (cited by lk-7fc5e6aa-a5bf-4925-9560-022e08ed2b41, lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6)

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

### flemish-lez-government-decree-2016 p-8ba5cb54f1aefbb5994d439f (cited by lk-7fc5e6aa-a5bf-4925-9560-022e08ed2b41, lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6)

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

### flemish-lez-government-decree-2016 p-e47db4874232a40449dc291f (cited by lk-7fc5e6aa-a5bf-4925-9560-022e08ed2b41)

```text
Bij de onderwerping aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, §2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd op basis van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Er kan op die verplichting een uitzondering gemaakt worden voor ceremonieel vervoer, voor voertuigen die door hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal een jaar en is hernieuwbaar;
3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie op basis van emissies vereist;
4° de gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating, vermeld in punt 2°, houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.
```

### flemish-lez-government-decree-2016 p-b2f13618310c782b7103aa1e (cited by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6, lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a, lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3)

```text
§ 2. De registratie moet plaatsvinden uiterlijk de dag nadat het voertuig de LEZ heeft betreden. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie
```

### flemish-lez-government-decree-2016 p-875dde69904fed4a8a2a2d9b (cited by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6, lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a, lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3)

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

### flemish-lez-government-decree-2016 p-15e4740546e5c1f9ca6237d2 (cited by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6, lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a, lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3)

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

### flemish-lez-decree-2015 p-b393dce7e28eb2b98af31678 (context by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6)

```text
§ 3. Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
Als de verkeersborden betreffende de LEZ die ingevoerd werd door de gemeente overeenkomstig paragraaf 2 geplaatst moeten worden op een gewestweg, is artikel 4 van het voormelde decreet altijd van toepassing.
```

### flemish-lez-decree-2015 p-d3541c15746e7eaee55773c6 (cited by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6)

```text
§ 1. De Vlaamse Regering bepaalt de motorvoertuigen waarvoor de toegang tot een LEZ zonder meer toegelaten is, met in voorkomend geval een registratie bij een gemeente die een LEZ op haar grondgebied invoert.
De Vlaamse Regering bepaalt de gevallen waarin de registratie, vermeld in het eerste lid, verplicht is.
```

### flemish-lez-decree-2015 p-59f85e62fc8bb49fa3f0fa66 (context by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6)

```text
§ 2. Voor de motorvoertuigen die niet onder toepassing van paragraaf 1 vallen, onderwerpt de gemeente die op haar grondgebied een LEZ invoert, de toegang tot de LEZ aan een verbod of aan voorwaarden die van dien aard zijn dat zij het gebruik van de LEZ door voertuigen die milieuhinder veroorzaken, afremmen.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de voorwaarden en het verbod, vermeld in het eerste lid.
```

### flemish-lez-amendment-decree-2019-09-06 p-458f0fd5ef659b473d39ce57 (context by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6)

```text
vanaf 1 januari 2014 tot en met 31 december 2018 fase IV
vanaf 1 januari 2019 fase V
11° in paragraaf 5 wordt de zinsnede "24 uur" vervangen door de woorden "de dag" en worden de woorden "databank van DIV" vervangen door het woord "Kruispuntbank";
12° in paragraaf 6, 1°, wordt de zinsnede "en IV" vervangen door de zinsnede ", IV en V";
13° aan paragraaf 6, 1°, wordt de zinsnede "en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG" toegevoegd;
14° in paragraaf 6 wordt punt 8° opgeheven.
```

### flemish-lez-amendment-decree-2019-09-06 p-f9d7bbacd636fb4df66f7147 (cited by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6)

```text
Artikel 4 van hetzelfde besluit wordt vervangen door wat volgt:
"Art. 4. § 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de registratie verplicht voor de volgende voertuigen:
1° buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 1° tot en met 4°, a), van dit besluit;
2° de voertuigen, vermeld in artikel 2, § 1, eerste lid, 4°, e), f) en h), als ze niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 2° en 4°, a), van dit besluit;
3° tot en met 31 december 2028 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 3°, b) tot en met d), van dit besluit.
In afwijking van het eerste lid geldt er geen registratieverplichting voor:
1° voertuigen die al in de LEZ-databank zijn geregistreerd, op voorwaarde dat de nummerplaat die bij het geregistreerde voertuig hoort, niet is gewijzigd;
2° buitenlandse voertuigen waarvan de gegevens uit de kentekenregisters van de betrokken landen kunnen worden opgevraagd via het nationaal contactpunt.
```

### flemish-lez-amendment-decree-2019-09-06 p-f4ed3d947f606081100234e8 (context by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6)

```text
§ 2. De registratie moet plaatsvinden uiterlijk de dag nadat het voertuig de LEZ heeft betreden. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.".
```

### flemish-lez-amendment-decree-2019-09-06 p-ba1a447448efb2f95f1208a1 (context by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
"2° Kruispuntbank: de Kruispuntbank van de voertuigen, vermeld in artikel 4 van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen;";
2° er wordt een punt 11° toegevoegd, dat luidt als volgt:
"11° nationaal contactpunt: het Nationaal contactpunt, vermeld in artikel 2, 16°, van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen.".
```

### flemish-lez-amendment-decree-2019-09-06 p-66cedbf30007429a51cd0639 (cited by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1, 3°, wordt een punt d) toegevoegd, dat luidt als volgt:
"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;";
2° in paragraaf 1, 4°, e), wordt de zin "De toegang kan slechts voor één voertuig per speciale kaart aangevraagd worden en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2° ;" vervangen door de zin "De toegang geldt voor vijf jaar;";
3° in paragraaf 1, 4°, f), worden tussen de woorden "personen met een handicap" en de zinsnede ", waarvoor" de woorden "of voor het besturen door een persoon met een handicap" ingevoegd;
4° in paragraaf 1, 4°, f), wordt de zin "De toegang kan alleen aangevraagd worden voor voertuigen die vóór de invoering van de toegangsvoorwaarden, vermeld in punt 2°, ingeschreven zijn op naam van de betrokken titularis van de nummerplaat, en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2° ;" vervangen door de zin "De toegang geldt voor vijf jaar;";
5° in paragraaf 1, 4°, h), worden de woorden "een rolstoellift" vervangen door de woorden "een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen";
6° in paragraaf 1, 4°, wordt een punt j) toegevoegd dat luidt als volgt:
"j) tot en met 31 december 2028 de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
7° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
"Voor de toepassing van dit besluit worden voertuigen die werken op lpg of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor.";
8° in paragraaf 3 worden de woorden "databank van DIV" vervangen door het woord "Kruispuntbank";
9° in paragraaf 3 worden tussen het woord "staat" en de woorden "De volgende" de woorden "of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ" ingevoegd;
10° in paragraaf 3 wordt punt 6° vervangen door wat volgt:
"6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 januari 1999 tot en met 31 december 2001 fase I
vanaf 1 januari 2002 tot en met 31 december 2005 fase II
vanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa
vanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb
```

### flemish-lez-government-decree-2025-11-28 p-892dacde8be074035ca6b403 (cited by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6, lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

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

### flemish-lez-government-decree-2025-11-28 p-b6f2c08f8db2b3ab8b7bdbf2 (cited by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6, lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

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

### flemish-lez-government-decree-2025-11-28 p-a354e8a9fef68c3e5fc882bc (context by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6, lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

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

### vehicle-registration-ministerial-decree-2001-07-23 p-6170eeabe4aa19f80321cc64 (context by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6, lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3)

```text
Art. 3.[1§ 1. De kentekenplaten van de auto's en de aanhangwagens bestaan uit een metalen plaat met een opschrift, het Europese symbool, een reliëfstempel en verschillende veiligheidselementen.
De hoeken van de plaat zijn afgerond. Over gans de omtrek van de kentekenplaat loopt een afgeronde boord.
De achtergrond van de kentekenplaat is retroreflecterend.
§ 2. De kentekenplaten hebben de volgende afmetingen :
- 520 millimeter breed en 110 millimeter hoog, hierna "rechthoekige kentekenplaat" genoemd;
- 340 millimeter breed en 210 millimeter hoog, hierna "vierkante kentekenplaat" genoemd.
De keuze tussen beide formaten van kentekenplaten met voormelde afmetingen dient overeen te komen met de plaats voor de montage van de kentekenplaat aan de achterzijde van het voertuig. De boord is 5 millimeter breed. Het opschrift, de stempel en de boord zijn in een reliëf van minimaal 1 millimeter ten opzichte van de achtergrond van de kentekenplaat. Het opschrift bestaat uit rechte, genormeerde schrifttekens waarvan de vorm en de afmetingen in bijlage 1 worden bepaald.
Voor wat betreft de rechthoekige kentekenplaat, staat een scheidingsstreepje tussen de combinatie van drie letters en drie cijfers of van drie cijfers en drie letters.
§ 3. Voor wat betreft de rechthoekige kentekenplaat, bevat het Europese symbool een blauwe rechthoekige zone die tegen de linker en de onderste boord van de kentekenplaat ligt. Die blauwe zone is minimaal van 98 tot 100 millimeter hoog en van 40 tot 50 millimeter breed en vertoont onderaan een witte letter "B" als onderscheidingsteken van het land, met daarboven een cirkel van twaalf vijfpuntige, gele sterren. De achtergrond, de sterren en het onderscheidingsteken van het land zijn retroreflecterend.
Voor wat betreft de vierkante kentekenplaat, bevat het Europese symbool een blauwe rechthoekige zone die op een afstand van 2 tot 5 millimeter van de linker en de onderste boord van de kentekenplaat ligt. Die blauwe zone is 100 millimeter hoog en van 40 tot 50 millimeter breed en vertoont onderaan een witte letter "B" als onderscheidingsteken van het land, met daarboven een cirkel van twaalf vijfpuntige, gele sterren. De achtergrond, de sterren en het onderscheidingsteken van het land zijn retroreflecterend.
§ 4. De reliëfstempel is ovaal van vorm, bevat de gestileerde letters "C" en "V" en heeft dezelfde kleur als de boord van de kentekenplaat. Hij is van 21 tot 22 millimeter hoog en van 13 tot 14 millimeter breed.
§ 5. Mits voorafgaande goedkeuring door de directie verantwoordelijk voor de inschrijving van voertuigen bij de Federale Overheidsdienst Mobiliteit en Vervoer, mag een kentekenplaat met de afmetingen van een motorfietskentekenplaat op het voertuig worden aangebracht, op voorwaarde dat de door de constructeur van het voertuig oorspronkelijk voorziene plaats voor het aanbrengen van een kentekenplaat te klein is voor een rechthoekige of vierkante kentekenplaat. De regels inzake de aanvraag en de keuringsvereisten van een dergelijke kentekenplaat worden bepaald door de leidend ambtenaar of diens gemachtigde. Met betrekking tot het opschrift, het Europese symbool en de reliëfstempel van de kentekenplaat met de afmetingen van een motorfietskentekenplaat, zijn de voorschriften van hoofdstuk IV van toepassing.
§ 6. De minimale retroreflectiecoëfficiënten, de kleurcoördinaten van de retroreflecterende film, de chromatische waarden van de kleuren van de karakters en de boord moeten overeenstemmen met de tabellen 1, 2 en 3 van bijlage 3 van dit besluit. ]1
----------
(1)<MB 2019-12-15/19, art. 1, 016; Inwerkingtreding : 01-01-2021>
Afdeling II. [1 - Gewone en bijkomende kentekenplaten]1
----------
(1)<MB 2019-12-15/19, art. 1, 016; Inwerkingtreding : 01-01-2021>
```

### vehicle-registration-ministerial-decree-2001-07-23 p-5dfa82c00d0e936199344b55 (cited by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6, lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3)

```text
Art. 4.[1 § 1. De gewone kentekenplaat heeft een witte achtergrond. Het opschrift en de boord zijn robijnrood (RAL 3003).
Het opschrift bestaat uit:
1° voor wat betreft de rechthoekige kentekenplaat, een (index)letter of -cijfer, gevolgd door een scheidingsstreepje ter hoogte van de horizontale middellijn van de kentekenplaat en een combinatie van hetzij drie letters gevolgd door drie cijfers, hetzij drie cijfers gevolgd door drie letters. De letters worden eveneens van de cijfers gescheiden door een scheidingsstreepje ter hoogte van de horizontale middellijn.
In geval van uitputting van deze reeksen wordt de (index)letter of het (index)cijfer achteraan geplaatst, voorafgegaan door een scheidingsstreepje ter hoogte van de horizontale middellijn van de kentekenplaat en een combinatie van hetzij drie letters gevolgd door drie cijfers, hetzij drie cijfers gevolgd door drie letters. De letters worden eveneens van de cijfers gescheiden door een scheidingsstreepje ter hoogte van de horizontale middellijn.
2° voor wat betreft de vierkante kentekenplaat, een (index)letter of -cijfer, gevolgd door een scheidingsstreepje en een groep van maximaal drie letters of cijfers boven een groep van maximaal vier letters of cijfers; de groepen tezamen genomen bestaan uitsluitend uit combinaties zoals voorzien in 1°, zonder scheidingsstreepje.
§ 1er/1. In afwijking van voorgaande paragraaf voldoet het opschrift van de kentekenplaten waarvan het inschrijvingsnummer is gereserveerd overeenkomstig artikel 23 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen aan de volgende voorwaarden:
1° de letters en de cijfers worden gescheiden door een scheidingsstreepje. Een scheidingsstreepje kan eveneens letters of groepen van letters scheiden, alsook cijfers of groepen van cijfers;
2° het opschrift bestaat uit maximaal 8 schrifttekens, waarbij het scheidingsstreepje eveneens als een schriftteken wordt beschouwd;
3° het opschrift mag niet uitsluitend uit cijfers bestaan;
4° het opschrift mag geen verwarring veroorzaken met het opschrift van andere kentekenplaten, in het bijzonder van de kentekenplaten bedoeld in de artikelen 4, § 2, eerste lid, §§ 4 en 5, 5, 6, 7, 9, 12, 13, 14, 16 en 19;
5° het opschrift mag niet beginnen of eindigen met een scheidingsstreepje;
6° de reliëfstempel gaat het opschrift vooraf.
§ 2. Behalve wanneer de kentekenplaat is gereserveerd overeenkomstig artikel 23 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, kunnen kentekenplaten met (index)letter "O" worden afgegeven bij de inschrijving of herinschrijving van de voertuigen die sedert meer dan dertig jaar in gebruik zijn genomen. De voertuigen die sedert meer dan vijfentwintig jaar, maar minder dan dertig jaar in gebruik zijn genomen en die al ingeschreven zijn onder de in dit lid bedoelde kentekenplaat met (index)letter "O", mogen evenwel onder deze kentekenplaat met (index)letter "O" ingeschreven blijven of worden heringeschreven, op voorwaarde dat deze voertuigen op naam van dezelfde titularis ingeschreven blijven of worden heringeschreven.
Als de kentekenplaat is gereserveerd overeenkomstig artikel 23 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen wordt, bij de inschrijving of herinschrijving van de voertuigen bedoeld in het eerste lid van deze paragraaf, een rood vignet dat 26 millimeter breed en 26 millimeter hoog is, voorafgaand aan het inschrijvingsnummer aangebracht onder de reliëfstempel. Dit vignet bevat de vermelding "Oldtimer" en moet aan de eisen, vermeld in bijlage 4 van dit besluit, voldoen.
§ 3. Behalve wanneer de kentekenplaat is gereserveerd overeenkomstig artikel 23 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, worden de kentekenplaten met (index)letter "Q" afgegeven bij de inschrijving of herinschrijving van aanhangwagens.
§ 4. De kentekenplaten met (index)letter "T" worden afgegeven bij de inschrijving of herinschrijving van personenvoertuigen die worden aangewend hetzij voor een vergunde taxidienst, hetzij uitsluitend voor de verhuring met bestuurder overeenkomstig artikel 15, § 2, 2°, van het koninklijk besluit van 8 juli 1970 houdende algemene verordening betreffende de met de inkomstenbelasting gelijkgestelde belastingen. Voor de categorie "vergunde taxidienst" begint de groep letters met een "X" en voor de categorie "verhuring met bestuurder" begint de groep letters met een "L".
Zodra het personenvoertuig niet langer voldoet aan de in het voorgaande lid bepaalde voorwaarden, dient de kentekenplaat te worden ingeleverd bij de directie verantwoordelijk voor de inschrijving van voertuigen bij het directoraat-generaal Wegvervoer en Verkeersveiligheid.
§ 5. Voor de bijkomende kentekenplaten met een bijzonder opschrift worden de letters en de cijfers als volgt gecombineerd:
1° de "Hof"-kentekenplaten: uitsluitend één tot drie cijfers;
2° de "A"- "E"- of "P"-kentekenplaten: de letter "A", "E" of "P" wordt gevolgd door een scheidingsstreepje en één tot drie cijfers.]1
```

### vehicle-registration-ministerial-decree-2001-07-23 p-9f146ac63c46300bb4265477 (context by lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6, lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3)

```text
----------
(1)<MB 2022-10-21/06, art. 1, 017; Inwerkingtreding : 01-01-2023>
Afdeling III. [1 ]Tijdelijke kentekenplaten]1
----------
(1)<MB 2019-12-15/19, art. 1, 016; Inwerkingtreding : 01-01-2021>
Onderafdeling 1 [1 - Tijdelijke kentekenplaten van korte duur]1
----------
(1)<MB 2019-12-15/19, art. 1, 016; Inwerkingtreding : 01-01-2021>
```

### flemish-lez-decree-2015 p-d092ebe291609ffdc4e5759b (context by lk-b7e9922c-5de7-4561-9b7e-e2c4971e4e7e, lk-f92d8b83-3c98-41ee-936f-969d4a4e7028)

```text
§8. De vordering tot voldoening van de administratieve geldboete verjaart door verloop van vijf jaar, te rekenen vanaf de dag waarop zij is ontstaan. De verjaring wordt gestuit op de wijze en onder de voorwaarden, vermeld in artikel 2244 tot en met artikel 2250, van het Burgerlijk Wetboek.
```

### flemish-lez-decree-2015 p-2c1b230953c6cefdba5517cf (cited by lk-b7e9922c-5de7-4561-9b7e-e2c4971e4e7e)

```text
§9. Wanneer de overtreding begaan werd door een persoon zonder een vaste woonplaats of vaste verblijfplaats in België kunnen de LEZ-toezichthouders, vermeld in artikel 8, § 1, overgaan tot onmiddellijke inning.
De administratieve geldboete kan alleen onmiddellijk worden geïnd mits akkoordbevinding van de overtreder.
Ingeval van onmiddellijke inning bedraagt de administratieve geldboete 15 euro, vermeerderd met de opdeciemen die van toepassing zijn voor de strafrechtelijke geldboeten.
De onmiddellijke inning doet de mogelijkheid vervallen om aan de overtreder een administratieve geldboete op te leggen conform de procedure bedoeld in paragraaf 2 tot en met paragraaf 6.
De Vlaamse Regering kan nadere regels bepalen betreffende de toepassing van de onmiddellijke inning en kan de gemeente machtigen om de concrete uitvoering van de onmiddellijke inning nader te regelen.
```

### flemish-lez-decree-2015 p-061acbff686547b88f981c82 (cited by lk-b7e9922c-5de7-4561-9b7e-e2c4971e4e7e)

```text
§10. Als de overtreder niet instemt met de onmiddellijke inning, vermeld in paragraaf 9, kan de LEZ-toezichthouder eisen dat een bedrag ter hoogte van de administratieve geldboete die de gemeenteraad heeft vastgelegd, met toepassing van paragraaf 1 verplicht in consignatie gegeven wordt.
Als de consignatie om welke reden ook niet mogelijk is, kan het voertuig op kosten en risico van de overtreder worden aangehaald door de LEZ-toezichthouder, al dan niet met bijstand van de politie, tot het bedrag van de administratieve geldboete in consignatie is gegeven. In het kader van die aanhaling kunnen een of meer van de volgende maatregelen worden genomen:
1° inhouding van de boorddocumenten;
2° inhouding van de vrachtbrief;
3° plaatsing van een wielklem;
4° afvoer van het voertuig in overtreding naar een stalplaats;
5° parkeren van het voertuig.
In geval van aanhaling van het voertuig als vermeld in het vorige lid, moet aan de bestuurder de mogelijkheid worden geboden om de eventuele lading over te laden in een ander voertuig. Indien de bestuurder van het voertuig geen gebruikmaakt van deze mogelijkheid, dan wordt ook de lading aangehaald op kosten en risico van de overtreder. Indien de lading zaken betreft die bederfelijk zijn, dan kan die lading worden verkocht of vernietigd op bevel van de LEZ-toezichthouder.
Van de aanhaling van het voertuig en in voorkomend geval de lading wordt door de LEZ-toezichthouder, in voorkomend geval door de politie, een verslag van vaststelling of proces-verbaal opgesteld, dat bewijskracht heeft tot bewijs van het tegendeel.
In geval van een consignatie maakt de LEZ-toezichthouder conform artikel 8, § 1, een verslag van vaststelling op, dat persoonlijk overhandigd wordt aan de overtreder.
Binnen vijftien dagen na de opstelling van het verslag van vaststelling wordt een kopie van dat verslag bezorgd aan de beboetingsambtenaar, waarna de procedure, vermeld in paragraaf 3 tot en met 6, met uitzondering van de procedure, vermeld in paragraaf 4, tweede lid, in werking treedt.
Na de definitieve beslissing van de beboetingsambtenaar, vermeld in paragraaf 4, wordt het geconsigneerde bedrag of worden de aangehaalde zaken teruggegeven, op voorwaarde dat het bewijs wordt geleverd dat aan alle geldelijke verplichtingen is voldaan, met inbegrip van de eventuele aanhalingskosten. Tot teruggave wordt ook overgegaan als er binnen de termijn, vermeld in paragraaf 3, eerste lid, geen administratieve geldboete wordt opgelegd door de beboetingsambtenaar, als de verweermiddelen met toepassing van paragraaf 4 door de beboetingsambtenaar gegrond worden verklaard of als er binnen de termijn, vermeld in paragraaf 4, derde lid, geen onontvankelijkheidsverklaring of ongegrondverklaring van de verweermiddelen door de beboetingsambtenaar is gestuurd.
In afwijking van het zesde lid verrekent de beboetingsambtenaar in zijn definitieve beslissing het geconsigneerde bedrag met de bedragen die hij oplegt, en beveelt hij de teruggave van een eventueel batig saldo.
Als de bedragen die in de definitieve beslissing worden opgelegd, met inbegrip van eventuele aanhalingskosten, niet worden betaald binnen de betalingstermijn die daarvoor bepaald is, en de administratieve geldboete conform paragraaf 6 uitvoerbare kracht heeft gekregen, kunnen de aangehaalde zaken worden verkocht tot delging van de openstaande schuld. Onverkoopbare zaken, met inbegrip van zaken waarvan de waarde de verwachte kosten van verkoop niet overstijgt, kunnen worden vernietigd op kosten van de overtreder.
De Vlaamse Regering kan nadere voorwaarden bepalen betreffende de gevallen waarin tot consignatie kan worden overgegaan en betreffende de wijze waarop de consignatie kan worden uitgevoerd. De Vlaamse Regering kan de gemeente machtigen om de concrete uitvoering van de consignatie nader te regelen.
```

### flemish-lez-government-decree-2016 p-2d58f7b3e01a088992f86914 (cited by lk-b7e9922c-5de7-4561-9b7e-e2c4971e4e7e, lk-cec2af33-1c11-45e4-83af-264f20578303)

```text
De personeelsleden die in uitvoering van artikel 8, § 1, eerste lid van het decreet van 27 november 2015 bevoegd zijn om toezicht uit te oefenen op de LEZ-reglementering, hebben een legitimatiebewijs bij zich en dragen dat op zichtbare wijze.
Het legitimatiebewijs bevat in elk geval de volgende gegevens:
- de naam, voornaam en foto van de houder;
- de naam van de gemeente in wiens opdracht de LEZ-toezichthouder werkt;
- de vermelding van de regelgeving in uitvoering waarvan de LEZ-toezichthouder optreedt.
Het model van het legitimatiebewijs wordt nader bepaald door de gemeente.
```

### flemish-lez-government-decree-2016 p-43a1ae339eddf8c55bc28f8f (cited by lk-b7e9922c-5de7-4561-9b7e-e2c4971e4e7e, lk-cec2af33-1c11-45e4-83af-264f20578303)

```text
De onmiddellijke inning en de consignatie, vermeld in artikel 10, § 9 en § 10, van het decreet van 27 november 2015 is uitgesloten wanneer de overtreder minder dan 18 jaar oud is.
Van de onmiddellijke inning wordt een bewijs bezorgd aan de betaler.
Van de betaling die wordt uitgevoerd in het kader van een consignatie, wordt melding gemaakt in het verslag van vaststelling dat overeenkomstig artikel 10, § 10, vijfde lid, van het decreet van 27 november 2015, persoonlijk overhandigd wordt aan de overtreder.
De beboetingsambtenaar wordt binnen de vijftien dagen op de hoogte gebracht van de onmiddellijke inning.
De gemeente kan nadere regels omtrent de uitvoering van de onmiddellijke inning en de consignatie, vermeld in artikel 10, § 9 en § 10, van het decreet van 27 november 2015, bepalen.
```

### flemish-lez-government-decree-2025-11-28 p-dfa4006431711e90e86b8cf9 (cited by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

```text
Artikel 3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, wordt vervangen door wat volgt:
"Art. 3. Bij de onderwerping aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, § 2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd op basis van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Er kan op die verplichting een uitzondering gemaakt worden voor ceremonieel vervoer, voor voertuigen die door hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal een jaar en is hernieuwbaar;
3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie op basis van emissies vereist;
4° de gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating, vermeld in punt 2°, houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.".
```

### flemish-lez-government-decree-2025-11-28 p-5eb532cb5c7e17e243841078 (cited by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

```text
In artikel 2 van hetzelfde besluit wordt een zesde paragraaf toegevoegd:
"§ 6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in § 1 of, indien mogelijk, het afschaffen van het LEZ-kader.".
```

### flemish-lez-government-decree-2025-11-28 p-b310428ff76e687f962ed399 (cited by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

```text
Dit besluit treedt in werking op 15 december 2025.
```

### flemish-lez-government-decree-2025-11-28 p-5b76479122165e8deabba71e (context by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2023-09-22 p-d91f2a45902e61af10c23c9e (context by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° een punt 7°/1 wordt ingevoegd, dat luidt als volgt:
“7°/1 koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;”;
2° een punt 12° en 13° worden toegevoegd, die luiden als volgt:
“12° ceremonieel vervoer: vervoer vermeld in artikel 2, 1°, van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer;
13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;”.
```

### flemish-lez-amendment-decree-2023-09-22 p-77edff6124651ccc0d87333c (cited by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020 tot en met 31 december 2025: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
c) vanaf 1 januari 2026 tot en met 31 december 2026: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
d) vanaf 1 januari 2027 tot en met 31 december 2027: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
e) vanaf 1 januari 2028 tot en met 31 december 2030: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
```

### flemish-lez-amendment-decree-2023-09-22 p-f0aae65fc568aab35e5e7188 (cited by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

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

### flemish-lez-amendment-decree-2023-09-22 p-7bbc98139f770ebf4aef1ca9 (context by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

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

### flemish-lez-amendment-decree-2023-09-22 p-8f2a730ac4abe21fe8f43196 (context by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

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

### flemish-lez-amendment-decree-2023-09-22 p-a6683353b441e3e9125e7149 (cited by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

```text
Artikel 3 van hetzelfde besluit wordt vervangen door wat volgt:
“Art. 3. Bij het onderwerpen aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, §2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd in functie van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Hierop kan een uitzondering voorzien worden voor ceremonieel vervoer, voor voertuigen die blijkens hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal één jaar en is hernieuwbaar en kan worden verleend aan de volgende categorieën van voertuigen:
a) voertuigen van categorie M en N, andere dan de voertuigen vermeld in 1°, waarvan de dieselmotor ten minste voldoet aan de volgende normen:
1) tot en met 31 december 2025: euro 4 of euro IV;
2) tot en met 31 december 2027: euro 5 of euro V;
3) tot en met 31 december 2030: euro 6 of euro VI;
4) vanaf 1 januari 2031: euro 6d of euro VI;
b) voertuigen van categorie M en N, andere dan de voertuigen vermeld in 1°, waarvan de benzinemotor ten minste voldoet aan de volgende normen:
1) tot en met 31 december 2034: euro 5 of euro V;
2) vanaf 1 januari 2035: euro 6 of euro VI;
c) voertuigen bedoeld in artikel 3, 1°, tweede lid, van dit besluit;
d) voertuigen voor ambulante handel, markten en foren;
3° onverminderd punt 2° kan aan alle voertuigen op maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie in functie van emissies vereist;
4° De gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating vermeld in punt 2°, a) en b), houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”.
```

### flemish-lez-amendment-decree-2023-09-22 p-4e617b78d7d23bcba0e9f679 (context by lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223)

```text
Aan artikel 4, §1, eerste lid, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° in punt 2° wordt de zinsnede “artikel 2, §1, eerste lid, 4°, e), f) en h)” vervangen door de zinsnede “artikel 2, §1, eerste lid, 4°, e), f), g), h) en j)”;
2° in punt 3° wordt de zinsnede “tot en met 31 december 2028” vervangen door de zinsnede “tot en met 31 december 2030”.
```

### flemish-lez-decree-2015 p-2faec35d739463f8a2864afc (context by lk-cec2af33-1c11-45e4-83af-264f20578303)

```text
§ 2. De gemeente handelt als verwerkingsverantwoordelijke voor de verwerking van de gegevens.
De persoonsgegevens, vermeld in paragraaf 1, worden niet langer dan één maand bewaard.
In afwijking van het tweede lid worden de gegevens die nodig zijn in het kader van een monitoringsonderzoek alleen gedurende de periode van het onderzoek bewaard en gelden de termijnen van het verval van de vordering tot voldoening van de administratieve geldboete, vermeld in artikel 10, § 8, als maximale bewaartermijn als de gegevens ertoe kunnen bijdragen een overtreding te bewijzen. De gegevens die verwerkt worden voor de doelstelling, vermeld in paragraaf 1, tweede lid, 4°, worden enkel bewaard tijdens de periode dat de LEZ-reglementering van toepassing is en de gegevens die verwerkt worden voor de doelstelling, vermeld in paragraaf 1, tweede lid, 5°, worden maximum 1 jaar bewaard.
Het is de gemeente toegestaan geanonimiseerde data te gebruiken of ter beschikking te stellen van derden om verkeers- en mobiliteitsstromen te analyseren en te rapporteren.
```

### flemish-lez-decree-2015 p-b95ba53ffddbffee49e0f5ba (cited by lk-cec2af33-1c11-45e4-83af-264f20578303)

```text
§ 1. De volgende personen kunnen LEZ-toezichthouders zijn:
1° de personeelsleden van de gemeente die worden aangewezen door het college van burgemeester en schepenen;
2° de personeelsleden van de instanties, vermeld in artikel 11, die worden aangewezen door het orgaan dat daarvoor bevoegd is;
3° de personeelsleden van een politiezone die worden aangewezen door het orgaan dat daarvoor bevoegd is.
Om gebruik te kunnen maken van de mogelijkheden, vermeld in het eerste lid, 2° en 3°, moet er een voorafgaand akkoord zijn van de gemeente waarin de betrokken LEZ wordt ingevoerd.
De LEZ-toezichthouders zijn ervoor bevoegd om toezicht uit te oefenen op de naleving van de LEZ-reglementering en om de overtredingen van die reglementering in een verslag van vaststelling op te nemen. De Vlaamse Regering kan nadere regels betreffende de vorm en de inhoud van het verslag van vaststelling bepalen.
```

### flemish-lez-decree-2015 p-c2bdee548e109a7cccd781ec (context by lk-cec2af33-1c11-45e4-83af-264f20578303)

```text
§ 2. De LEZ-toezichthouders zijn beëdigd. De Vlaamse Regering kan de voorwaarden van de eedaflegging bepalen. Bij gebrek aan andersluidende regeling leggen zij de eed af voor de instantie die hen heeft aangewezen.
```

### flemish-lez-decree-2015 p-3ba26f3906397e4469f26f16 (cited by lk-cec2af33-1c11-45e4-83af-264f20578303)

```text
§ 3. De Vlaamse Regering kan nadere voorwaarden bepalen betreffende de vereiste kwalificaties en eigenschappen waaraan de LEZ-toezichthouders moeten voldoen.
```

### flemish-lez-decree-2015 p-b6a81cc7f5e079a56dabae4d (cited by lk-cec2af33-1c11-45e4-83af-264f20578303, lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7)

```text
§ 4. De LEZ-toezichthouders zijn bij de uitvoering van hun opdrachten bevoegd om:
1° een bevel te geven aan de bestuurder om het voertuig tot stilstand te brengen;
2° inzage te hebben in en een kopie te nemen van de wettelijk voorgeschreven documenten die in het bezit moeten zijn van de bestuurder van een voertuig;
3° vaststellingen te doen met audiovisuele middelen met inachtneming van de regelgeving over de bescherming van de persoonlijke levenssfeer, vermeld in artikel 8 van het Europees Verdrag voor de Rechten van de Mens en de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens;
4° bijstand van de politie in te roepen;
5° de identiteit van de vermoedelijke overtreder bij de vaststelling van een overtreding van de LEZ-reglementering te controleren.
```

### flemish-lez-decree-2015 p-1fd46cc0655e93b789af9ea0 (cited by lk-cec2af33-1c11-45e4-83af-264f20578303, lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7)

```text
§ 1. Als een overtreding van de LEZ-reglementering is begaan en de bestuurder bij de vaststelling van de overtreding niet geïdentificeerd wordt, wordt vermoed dat de overtreding is begaan door de titularis van de nummerplaat. Dat vermoeden geldt tot het bewijs van het tegendeel, dat door alle wettelijke bewijsmiddelen kan worden geleverd.
```

### flemish-lez-government-decree-2016 p-915fcad14faba1c5a7d6ad54 (context by lk-cec2af33-1c11-45e4-83af-264f20578303)

```text
http://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf#page=166
```

### flemish-lez-decree-2015 p-2736390f61e9295050d367f3 (context by lk-f92d8b83-3c98-41ee-936f-969d4a4e7028)

```text
De gemeente kan, met het oog op de inning van de geldsom, vermeld in artikel 6, en met het oog op de uitoefening van het toezicht op de naleving van de LEZ-reglementering en de vaststelling van overtredingen op die reglementering, een beroep doen op een private concessiehouder om met audiovisuele middelen relevante gegevens te verzamelen over voertuigen die zich bevinden op het openbaar domein. Dit gebeurt met inachtneming van de regelgeving over de bescherming van de persoonlijke levenssfeer, vermeld in artikel 8 van het Europees Verdrag voor de Rechten van de Mens en de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens.
Als de personeelsleden van de private concessiehouder gegevens verzamelen, is het voor hen verboden betrokken personen, getuigen of verantwoordelijken op te sporen, hun identiteit te controleren, bijkomende inlichtingen in te winnen of personen te verhoren. Ze beschikken bij de uitvoering van hun opdracht over een identificatiekaart waaruit hun bevoegdheid blijkt.
De gemeente waakt erover dat de concessiehouder, vermeld in het eerste lid, voldoende waarborgen biedt voor een kwaliteitsvolle dienstverlening met respect voor de rechten en vrijheden van de burger.
```

### flemish-lez-decree-2015 p-6b9489f112a8dde2b7b1ee41 (cited by lk-f92d8b83-3c98-41ee-936f-969d4a4e7028)

```text
§1. De gemeenteraad kan administratieve geldboeten bepalen voor de inbreuken op zijn reglementen die in toepassing van huidig decreet werden vastgesteld. Deze administratieve geldboete komt voor rekening van de overtreder.
Het bedrag van de administratieve geldboete, vermeld in het eerste lid, bedraagt minimaal 15 euro en maximaal 60 euro. Het voormelde bedrag wordt vermeerderd met de opdeciemen die van toepassing zijn voor de strafrechtelijke geldboeten.
```

### flemish-lez-decree-2015 p-7d833016bfc686fb4829d0dd (cited by lk-f92d8b83-3c98-41ee-936f-969d4a4e7028, lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7)

```text
§2. De administratieve geldboete, vermeld in paragraaf 1, wordt opgelegd door de beboetingsambtenaar.
De beboetingsambtenaar, vermeld in het eerste lid, wordt door de gemeenteraad aangewezen en kan niet tegelijkertijd de persoon zijn die, met toepassing van artikel 8, de inbreuken vaststelt.
```

### flemish-lez-decree-2015 p-5dcf20cb18fda82669261b15 (cited by lk-f92d8b83-3c98-41ee-936f-969d4a4e7028, lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7)

```text
§3. Binnen vijftien dagen na de ontvangst van het verslag van vaststelling, vermeld in artikel 8/1, §3, tweede lid, deelt de beboetingsambtenaar met een beveiligde zending of met een gewone brief aan de overtreder de gegevens mee van de vastgestelde feiten en de begane inbreuk, alsook het bedrag van de administratieve geldboete.
De administratieve geldboete moet betaald worden binnen dertig dagen na de kennisgeving ervan, tenzij de overtreder binnen die termijn schriftelijk met een beveiligde zending zijn verweermiddelen, in voorkomend geval met inbegrip van de bewijsstukken heeft bezorgd aan de beboetingsambtenaar.
```

### flemish-lez-decree-2015 p-7e3142ca4772c404f018428d (context by lk-f92d8b83-3c98-41ee-936f-969d4a4e7028, lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7)

```text
§6. De beslissing tot het opleggen van een administratieve geldboete heeft uitvoerbare kracht als ze definitief geworden is; dit is ofwel na het verstrijken van dertig dagen na de kennisgeving van de administratieve geldboete, vermeld in paragraaf 3 en paragraaf 4, tweede lid, zonder dat er verweermiddelen zijn ingediend, ofwel na het verstrijken van dertig dagen na de kennisgeving van de beslissing, vermeld in paragraaf 5, zonder dat er beroep werd aangetekend.
```

### flemish-lez-decree-2015 p-3bd8258fc3e2556193a935c2 (cited by lk-f92d8b83-3c98-41ee-936f-969d4a4e7028)

```text
§7. De administratieve geldboete wordt geïnd ten voordele van de gemeente, tenzij de gemeente beslist dat de administratieve geldboete ten voordele van de instanties, vermeld in artikel 11, wordt geïnd.
```

### flemish-lez-decree-2015 p-8fa3481456d24e5def462c39 (cited by lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7)

```text
§ 2. Bij betwisting van het vermoeden, vermeld in paragraaf 1, door een natuurlijke persoon is die persoon ertoe gehouden om de identiteit van de bestuurder op het ogenblik van de feiten in kwestie mee te delen, behalve als hij diefstal, fraude of overmacht kan bewijzen.
Bij betwisting van het vermoeden, vermeld in paragraaf 1, door een rechtspersoon, is de rechtspersoon of zijn de natuurlijke personen die de rechtspersoon in rechte vertegenwoordigen, verplicht om de identiteit mee te delen van de bestuurder op het ogenblik van de feiten in kwestie of, als ze die niet kennen, de identiteit van de persoon die het voertuig onder zich heeft, behalve bij bewijs van diefstal, fraude of overmacht. Als de persoon die het voertuig onder zich heeft niet de bestuurder is op het ogenblik van de feiten, deelt hij de identiteit mee van de bestuurder op het ogenblik van de feiten in kwestie, behalve als hij diefstal, fraude of overmacht kan bewijzen.
```

### flemish-lez-decree-2015 p-e8cb0a5a8276127101012edf (context by lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7)

```text
§ 3. Aan de vermoedelijke overtreder wordt een kopie van het verslag van vaststelling ter kennisgeving bezorgd binnen vijftien dagen nadat het opgesteld is, behalve als de gemeente met toepassing van artikel 10 administratieve geldboeten bepaalt.
Als de gemeente met toepassing van artikel 10 administratieve geldboeten bepaalt, wordt binnen vijftien dagen nadat het verslag van vaststelling opgesteld is, een kopie van dat verslag bezorgd aan de beboetingsambtenaar.
```

### flemish-lez-decree-2015 p-d6142988315a3538cabfc89f (cited by lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7)

```text
§4. Als de titularis van de nummerplaat in zijn verweermiddelen het vermoeden, vermeld in artikel 8/1, §1, heeft weerlegd en de beboetingsambtenaar de verweermiddelen ontvankelijk en gegrond verklaart, brengt hij de titularis van de nummerplaat op de hoogte van zijn beslissing.
Als de titularis van de nummerplaat conform artikel 8/1, §2, de identiteit van de bestuurder kenbaar heeft gemaakt, deelt de beboetingsambtenaar met een beveiligde zending of met een gewone brief binnen vijftien dagen na de gegrondverklaring van de verweermiddelen, vermeld in het eerste lid, aan de aangewezen overtreder de gegevens van de vastgestelde feiten en de begane inbreuk mee, alsook het bedrag van de administratieve geldboete. De administratieve geldboete wordt binnen dertig dagen na de kennisgeving ervan betaald, tenzij de aangewezen overtreder binnen die termijn schriftelijk met een beveiligde zending zijn verweermiddelen, in voorkomend geval met inbegrip van de bewijsstukken, heeft bezorgd aan de beboetingsambtenaar.
Als de beboetingsambtenaar de verweermiddelen niet ontvankelijk of niet gegrond verklaart, brengt hij de overtreder met een beveiligde zending of met een gewone brief op de hoogte van zijn beslissing, met vermelding van de te betalen administratieve geldboete die binnen dertig dagen na de kennisgeving van die beslissing wordt betaald. Als de beboetingsambtenaar de onontvankelijkheidsverklaring of de ongegrondverklaring van de verweermiddelen niet verstuurt binnen negentig dagen nadat hij het verweerschrift heeft ontvangen, vervalt de betwiste boetebeslissing. Als de beboetingsambtenaar de verweermiddelen ontvankelijk en gegrond verklaart, brengt hij de overtreder op de hoogte van zijn beslissing.
```

### flemish-lez-decree-2015 p-c96fa48ecd6e415249b1e167 (cited by lk-fa344047-8c42-4ad1-bc48-c5dbccc83ae7)

```text
§5. De overtreder kan tegen de beslissing tot oplegging van een administratieve geldboete, vermeld in paragraaf 4, een beroep instellen door middel van een geschreven verzoekschrift bij de politierechtbank, volgens de burgerlijke procedure, binnen dertig dagen na de kennisgeving van de beslissing, vermeld in paragraaf 4.
```


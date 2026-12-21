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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 686b79bb76497e482c9ff355a42ab49cfe3a0b65"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 686b79bb76497e482c9ff355a42ab49cfe3a0b65"
 }
]
```

## lk-028cb308-2d55-49ea-855d-4c5ea73d391a

- inputSha256: `6593ebf6c07618c4d0c21c61958e34f2540bccd5cc238f4e1c7ea78219601bef`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2810816b518b890a08cd77e2 (context), flemish-energy-decree-2009/p-504bc532561cc058cf0dbe8c (cited), flemish-energy-decree-2009/p-9723766962829dff467316c9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-028cb308-2d55-49ea-855d-4c5ea73d391a","kind":"reference","title":"Designation of general energy-decree supervisors","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-504bc532561cc058cf0dbe8c","versionId":"1311450","versionStart":"2017-04-01","quote":"§ 1. Tenzij dit decreet in een specifieke toezichthouder voorziet, worden de personeelsleden die bevoegd zijn om toezicht uit te oefenen op de naleving van de bepalingen van dit decreet en de uitvoeringsbesluiten ervan en om de niet-naleving hiervan vast te stellen in een verslag van vaststelling, aangeduid door de Vlaamse Regering."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Designate staff authorised to supervise compliance with the decree and implementing provisions and record noncompliance in a findings report.","evidenceIds":["e1"]},"conditions":[{"text":"No specific supervisor is provided by the decree.","evidenceIds":["e1"]}],"limitations":["Article 13.1.1 §1. Scope and inspection powers require separate verification; designation does not confer authority on Flie.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-02b5a13e-f524-4f4e-a43a-522b45d09969

- inputSha256: `d3aed9dddb62a671c4a58436436afd9137858c73baf63e35abc3244918f3718e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c07c8ffbde4168f0df8f04c7 (context), flemish-energy-decree-2009/p-63acf5654125526d28906da7 (cited), flemish-energy-decree-2009/p-e68f5dee88768b24f2583436 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-02b5a13e-f524-4f4e-a43a-522b45d09969","kind":"reference","title":"Flemish energy-house loan processing and construction invoice evidence","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"§1. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, van dit decreet, kunnen de energiehuizen de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"3° de zakelijke rechten waarvan de kredietnemer houder is;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"4° de volgende gegevens over het gebouw waarvoor de kredietnemer een lening aanvraagt:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"a) de aard;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"b) de ligging;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"c) de ouderdom;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"d) de eigendom of zakelijke rechten die erop zijn gevestigd;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"5° de gegevens over de uitgevoerde werken waarvoor de kredietnemer een lening aanvraagt, met inbegrip van de facturen;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"6° de gegevens over de toekenning van een rentesubsidie, vermeld in artikel 8.2.3, §1, van dit decreet;"}],"actor":{"text":"Energy houses performing the statutory task under article 9.1.1(1).","evidenceIds":["e1"]},"action":{"text":"Article 9.1.4(1) enumerates personal-data categories that energy houses may request and process for their loan task, including building characteristics, property rights and records of completed works including invoices.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Only an energy-house statutory permission; it does not authorise Flie or a contractor to collect sensitive household information. The assigned fragment ends before further purpose, loan-type, lawful basis, minimisation and retention qualifications; read the complete version and implementing conditions.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-03c73054-b254-4a14-9f52-0586554de9b8

- inputSha256: `b61ae093890e20c2f394dc38aa6c3cc34202b65149d114b18f61b70a861cf123`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6b93488bc81c3c62bd231477 (context), flemish-energy-decree-2009/p-fa215434f7a22546548cb14f (cited), flemish-energy-decree-2009/p-30005bc1234bcf7ec76f045a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03c73054-b254-4a14-9f52-0586554de9b8","kind":"obligation","title":"Prior regulator approval for shared network operating company","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"Als een distributienetbeheerder voor de exploitatie van het distributienet, activiteiten inzake databeheer en de uitvoering van openbaredienstverplichtingen een beroep wil doen op een werkmaatschappij, moet voorafgaandelijk toestemming verkregen worden van de Vlaamse Nutsregulator."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De distributienetbeheerders kunnen op elk moment maar op één gezamenlijke werkmaatschappij een beroep doen gedurende een door de Vlaamse Nutsregulator aanvaarde periode. Die periode is voor iedere afzonderlijke distributienetbeheerder niet langer dan de duur van de aanwijzing van die distributienetbeheerder, maar is hernieuwbaar na afloop van die termijn."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de nadere voorwaarden waaraan de distributienetbeheerder en de werkmaatschappij waarop ze een beroep wil doen, moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op de voorwaarden, vermeld in artikel 4.1.4, § 2, en de (mede)zeggenschap van de distributienetbeheerder over de werkmaatschappij."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator geeft haar toestemming, zoals vermeld in het eerste lid, als zij van mening is dat de werkmaatschappij voldoet aan de voorwaarden die opgelegd zijn ter uitvoering van het vorige lid en aan de voorwaarden, vermeld in de artikelen 4.1.7 tot en met artikel 4.1.8/1."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Regering bepaalt de termijn waarbinnen de toestemming van de Vlaamse Nutsregulator moet worden gevraagd en de procedure voor het onderzoek en het verlenen van de toestemming."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator kan haar toestemming, vermeld in het eerste lid, intrekken wanneer zij van oordeel is dat niet langer voldaan is aan de voorwaarden ter uitvoering van het derde lid of aan de voorwaarden, vermeld in artikel 4.1.7 tot en met 4.1.8/1."}],"actor":{"text":"Distribution network operators and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Obtain prior regulator consent before using operating company for network operation, data management and public-service obligations; use only one shared operating company at a time; consent may be withdrawn when conditions cease to be met.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"Approved period no longer than individual operator designation; renewable.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 4.1.5. assigned blocks 1–6. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3

- inputSha256: `3b6b437470e2ca61f440017f498de5af4d731340d881153439637f0b3b9cdeb8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-75778e0bf2c877abb9265121 (context), flemish-energy-decree-2009/p-bd86058378308cf0c4102b84 (cited), flemish-energy-decree-2009/p-1289b8e65dae0917824cd969 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3","kind":"exception","title":"Safety-based tree removal by thermal network operators","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-bd86058378308cf0c4102b84","versionId":"1313772","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1, 1° en 2°, kan de warmte- of koudenetbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen als om veiligheidsredenen het recht, vermeld in paragraaf 1, 1° en 2°, niet volstaat."}],"actor":{"text":"Heat or cooling network operator","evidenceIds":["e1"]},"action":{"text":"May remove existing trees or plantings if safety reasons make branch-cutting and root-shortening rights insufficient.","evidenceIds":["e1"]},"conditions":[{"text":"Safety-related insufficiency of the rights in article 4/1.1.7 §1 points 1 and 2.","evidenceIds":["e1"]}],"limitations":["Article 4/1.1.7 §2. Verify referenced rights and other applicable tree-removal rules; no contractor entitlement inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-0529ab1e-4776-44d5-aa0a-c0ad173df103

- inputSha256: `9dd6d9e25a5f6a1d7fa28c8043bef28de4c486c07305a08c5c0e33486755a84e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e959b84101b275ac6d00454a (context), flemish-energy-decree-2009/p-4b0a5c7d507d2bd49d672551 (cited), flemish-energy-decree-2009/p-2d5b4aea00ddc653fe87a847 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0529ab1e-4776-44d5-aa0a-c0ad173df103","kind":"financial","title":"Minimum renewable support duration and permit-date condition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4b0a5c7d507d2bd49d672551","versionId":"1507393","versionStart":"2025-01-01","quote":"De verplichting, vermeld in het eerste lid, begint bij de inwerkingstelling van een nieuwe productie-installatie en loopt over een periode van tien jaar. Voor nieuwe en bestaande installaties voor gft-vergisting met nacompostering loopt deze verplichting over een periode van twintig jaar vanaf de inwerkingstelling. In het geval van zonne-energie loopt de verplichting voor installaties die in dienst zijn genomen vanaf 1 januari 2006 tot en met 31 juli 2012 over een periode van twintig jaar. Voor zonne-energie-installaties die in dienst worden genomen vanaf 1 augustus 2012 tot en met 31 december 2012 loopt de verplichting over een periode van tien jaar. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin groenestroomcertificaten worden toegekend."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-4b0a5c7d507d2bd49d672551","versionId":"1507393","versionStart":"2025-01-01","quote":"In afwijking van het achtste lid loopt de verplichting, vermeld in het eerste lid, in de gevallen, vermeld in artikel 7.1.1, § 1, derde lid, tot het einde van de verlenging van de steunperiode."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-4b0a5c7d507d2bd49d672551","versionId":"1507393","versionStart":"2025-01-01","quote":"In afwijking van het achtste lid, kunnen nieuwe productie-installaties die over een omgevingsvergunning moeten beschikken, in aanmerking komen voor de minimumsteun die geldt op het moment dat de omgevingsvergunning of als er voor de exploitatie van de ingedeelde inrichting of activiteit van het project enerzijds en het uitvoeren van de stedenbouwkundige handelingen anderzijds een afzonderlijke omgevingsvergunning werd verleend, de laatste van die vergunningen werd verkregen, op voorwaarde dat na het verlenen van die laatste vergunning de installatie in gebruik wordt genomen binnen de volgende termijn :"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-4b0a5c7d507d2bd49d672551","versionId":"1507393","versionStart":"2025-01-01","quote":"1° voor zonne-energie binnen 12 maanden;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-4b0a5c7d507d2bd49d672551","versionId":"1507393","versionStart":"2025-01-01","quote":"2° voor alle andere technologieën binnen 36 maanden."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-4b0a5c7d507d2bd49d672551","versionId":"1507393","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan voor projectcategorieën waarvoor een specifieke onrendabele top wordt bepaald, beslissen om de termijnen, vermeld in het tiende lid, te verlengen."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-4b0a5c7d507d2bd49d672551","versionId":"1507393","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan verdere definities voor toepassing van deze paragraaf vastleggen."}],"actor":{"text":"Network operator and qualifying production installation","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Apply the statutory duration from commissioning, subject to technology and commissioning cohort, certificate period for post-2012 starts and qualifying legacy extension; permit-date minimum support may apply when qualifying permitted project commissioned within specified period.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"For permit-date treatment, new production installation requiring environmental permit; use last permit if separate operation and planning permits.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Government may extend commissioning periods for project categories with project-specific funding gap.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Ordinary ten years; specified GFT digestion and PV 2006 through July 2012 twenty years; PV August–December 2012 ten years; permit-date commissioning within 12 months solar or 36 months other technology.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 7.1.6.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964

- inputSha256: `ebf231ba3e4e6b67525c5ddecfb760058beabfa2bc1476ec81c23485937dcaa1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-73c4159b553688da0b29791b (context), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (cited), flemish-energy-decree-2009/p-b43722a93b1a28ac88a30bc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964","kind":"deadline","title":"Flemish certificate database publication and personal-data retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e3eaad15925407f74be605a1","versionId":"1540847","versionStart":"2026-03-21","quote":"Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e3eaad15925407f74be605a1","versionId":"1540847","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e3eaad15925407f74be605a1","versionId":"1540847","versionStart":"2026-03-21","quote":"De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5."}],"actor":{"text":"Flemish Utilities Regulator as controller for the certificate database.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.4 requires annual public disclosure by 31 January of certificates awarded to legal persons in the previous calendar year. Personal data processed for certificate awards are retained until one year after the relevant certificate validity period expires.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Annual disclosure by 31 January; personal-data retention until one year after validity expiry.","evidenceIds":["e1","e3"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Disclosure relates to legal persons and the statutory list of fields. Retention rule applies to the regulator's certificate processing, not Flie customer records.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3

- inputSha256: `9fbf84131cf567d8a8163c709f2e8f1c522c8646cb6bcf1f3fe9b2cd3e5cc8d2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-44a619b4a2c3fb9d46eefa4b (context), flemish-energy-decree-2009/p-919799b66148ab8069308a60 (cited), flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3","kind":"obligation","title":"Flemish non-residential building automation and control requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"4° de binnenmilieukwaliteit monitoren."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"1° de toegankelijke delen van verwarmingssystemen of van gecombineerde ruimteverwarmings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan bepalen hoe het nominaal vermogen berekend wordt en kan nadere vereisten bepalen voor een systeem voor gebouwautomatisering en -controle."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw of installatie opleggen dat het gebouw over een systeem voor gebouwautomatisering en -controle beschikt."}],"actor":{"text":"Non-residential buildings with covered heating or air-conditioning systems, including combined ventilation systems.","evidenceIds":["e1"]},"action":{"text":"Article 11.1/1.2 requires building automation and controls by 31 December 2025 for nominal capacity above 290 kW; from 31 December 2029 the threshold is above 70 kW. Minimum functions include continuous energy monitoring and adjustment, performance benchmarking and loss detection, interoperability and indoor environmental monitoring. Government may determine feasibility exceptions and specified inspection exemptions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","Strictly greater-than thresholds. Verify system capacity aggregation, implementing requirements, feasibility and inspection exemptions; do not infer automatic exemption.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10

- inputSha256: `b872cffe868e5bc4e67732a62134af6c2b55d447331f23bdf12782b9e336979c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-02f7ec3708b7fbe1f0bb4249 (context), flemish-energy-decree-2009/p-112ce9ac60ff934670d8df34 (cited), flemish-energy-decree-2009/p-5263c5004102ce21ba80aa26 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10","kind":"prohibition","title":"Thermal supply disconnection restrictions and local advice","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"§ 1. De warmte- of koudenetbeheerder kan de toevoer van thermische energie alleen in de volgende gevallen afsluiten:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"3° bij fraude van de huishoudelijke afnemer van thermische energie, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"4° als de huishoudelijke afnemer van thermische energie geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"5° als de huishoudelijke afnemer van thermische energie weigert om aan de warmte- of koudenetbeheerder toegang te verlenen tot de ruimte waarin de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie zijn opgesteld, waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"6° als de huishoudelijke afnemer van thermische energie weigert om een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"7° als het leveringscontract van de huishoudelijke afnemer van thermische energie is opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer van thermische energie binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer van thermische energie kan aantonen dat hij geen leveringscontract heeft kunnen sluiten."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, is de afsluiting pas mogelijk na een advies van de lokale adviescommissie."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, kan de Vlaamse Regering de afsluiting van de toevoer van thermische energie in bepaalde periodes beperken of verbieden."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"De warmte- of koudenetbeheerder kan alleen in het voordeel van de huishoudelijke afnemer van thermische energie afwijken van het advies van de lokale adviescommissie."}],"actor":{"text":"Heat or cooling network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Disconnect thermal supply only in listed cases; obtain local advisory committee advice before disconnection in cases 5–7; depart from that advice only in favour of household customer.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Relevant case under article 6.2.2 §1 and applicable government procedure.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Government may restrict or prohibit disconnections during specified periods in cases 5–7; case 7 exception where customer demonstrates inability to conclude contract.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Article 6.2.2 §1. Verify complete case-specific conditions; this proposition does not authorise disconnection.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-07a7556d-223a-4b79-9d17-0d9b8cb39286

- inputSha256: `495d99ecd14ac5cc29e9ba834c340bbad7d49769856d8ec6581d83d0c240d3da`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-001705590680ba886ce2c417 (context), flemish-energy-decree-2009/p-65df673ccc6e6f9118963d39 (cited), flemish-energy-decree-2009/p-c07c8ffbde4168f0df8f04c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07a7556d-223a-4b79-9d17-0d9b8cb39286","kind":"deadline","title":"Flemish rooftop PV monitoring personal-data retention exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-65df673ccc6e6f9118963d39","versionId":"1540854","versionStart":"2026-03-21","quote":"De gegevens, vermeld in paragraaf 2 tot en met 5/1, worden opgenomen in de databank, vermeld in artikel 12.5.1."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-65df673ccc6e6f9118963d39","versionId":"1540854","versionStart":"2026-03-21","quote":"worden de persoonsgegevens, vermeld in paragraaf 5/1, gedurende een periode van tien jaar bewaard."}],"actor":{"text":"VEKA processing the specified categories of monitoring and enforcement personal data.","evidenceIds":["e1"]},"action":{"text":"Article 7.7.3(6) requires data in paragraphs 2 through 5/1 to enter the article 12.5.1 database; by derogation from that article, personal data in paragraph 5/1 are retained for ten years.","evidenceIds":["e1","e2"]},"timing":[{"text":"Ten-year retention applies to paragraph 5/1 personal data.","evidenceIds":["e2"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Not a general contractor or Flie data-retention rule. Read paragraph 5/1 and article 12.5.1; verify lawful basis, controller and precise retention trigger.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30

- inputSha256: `ccda6208398b44fb39e44d0e70e1f72af9be7a61bb0015583967d40d6b6fc571`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2fc1b10550c8ae872d6e48f9 (context), flemish-energy-decree-2009/p-da003c3b939323a00dcfa9a2 (cited), flemish-energy-decree-2009/p-c58e20c97c2dee36e7c9c6f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30","kind":"deadline","title":"Appeal against specified Flemish Utilities Regulator decisions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, kan door iedere persoon die een belang aantoont, beroep aangetekend worden voor het Hof van Beroep te Brussel, dat zetelt zoals in kort geding."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Het beroep wordt, op straffe van onontvankelijkheid, die ambtshalve wordt uitgesproken, ingesteld bij ondertekend verzoekschrift dat wordt neergelegd ter griffie van het Hof van Beroep te Brussel binnen een termijn van dertig dagen vanaf de kennisgeving van de beslissing of, voor de belanghebbenden aan wie de beslissing niet ter kennis is gebracht, binnen een termijn van dertig dagen vanaf de publicatie van de beslissing, of, bij ontstentenis van publicatie, binnen een termijn van dertig dagen vanaf de kennisneming ervan. Het verzoekschrift wordt ter griffie neergelegd in zoveel exemplaren als er betrokken partijen zijn."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Binnen de drie werkdagen die volgen op de neerlegging van het verzoekschrift, wordt hiervan kennis gegeven via gerechtsbrief door de griffie van het Hof van Beroep aan alle partijen die door de verzoeker bij de zaak worden betrokken. De griffie van het Hof van Beroep vraagt de Vlaamse Nutsregulator het administratief dossier betreffende de aangevochten akte met het verzoekschrift bij de griffie neer te leggen. De neerlegging van het administratief dossier geschiedt ten laatste samen met de eerste conclusie van de Vlaamse Nutsregulator. Het administratief dossier kan door de partijen worden geraadpleegd bij de griffie van het Hof van Beroep vanaf de neerlegging ervan en tot de sluiting der debatten."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Het Hof van Beroep kan op verzoek van een partij of op eigen initiatief oordelen dat de rechtsgevolgen van de geheel of gedeeltelijk vernietigde beslissing geheel of gedeeltelijk in stand blijven of voorlopig in stand blijven voor een termijn die het bepaalt. Deze maatregel kan evenwel enkel worden bevolen om uitzonderlijke redenen die een aantasting van het legaliteitsbeginsel rechtvaardigen, bij een met bijzondere redenen omklede beslissing en na een tegensprekelijk debat. Deze beslissing moet ook rekening houden met de belangen van derden."}],"actor":{"text":"Interested person challenging qualifying regulator decision","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"File signed petition with Brussels Court of Appeal registry in number of copies corresponding to parties.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Interest demonstrated; decision under title IV chapter I section XII.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Late appeal inadmissible ex officio; court may exceptionally preserve effects of annulled decision under specified conditions.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"30 days from notification, or for non-notified interested persons from publication or, absent publication, knowledge.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.34. Verify jurisdiction, precise trigger and procedural counting; not every regulator decision is covered.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-2810816b518b890a08cd77e2 (context by lk-028cb308-2d55-49ea-855d-4c5ea73d391a)

```text
Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel.
De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-504bc532561cc058cf0dbe8c (cited by lk-028cb308-2d55-49ea-855d-4c5ea73d391a)

```text
§ 1. Tenzij dit decreet in een specifieke toezichthouder voorziet, worden de personeelsleden die bevoegd zijn om toezicht uit te oefenen op de naleving van de bepalingen van dit decreet en de uitvoeringsbesluiten ervan en om de niet-naleving hiervan vast te stellen in een verslag van vaststelling, aangeduid door de Vlaamse Regering.
```

### flemish-energy-decree-2009 p-9723766962829dff467316c9 (context by lk-028cb308-2d55-49ea-855d-4c5ea73d391a)

```text
§ 2. De Vlaamse Regering wijst de bepalingen van dit decreet aan waarvoor de personeelsleden, vermeld in paragraaf 1, bevoegd zijn.
```

### flemish-energy-decree-2009 p-c07c8ffbde4168f0df8f04c7 (context by lk-02b5a13e-f524-4f4e-a43a-522b45d09969, lk-07a7556d-223a-4b79-9d17-0d9b8cb39286)

```text
Een overheidsinstantie die een verwarmd of gekoeld gebouw of gebouweenheid gebruikt waarvan het zelf geen volle eigenaar is of waarvoor het niet over een erfpacht of opstalrecht beschikt, treedt in onderhandeling over het sluiten van een overeenkomst met respectievelijk de volle eigenaar, erfpachtgever of opstalgever van het gebouw of de gebouweenheid in kwestie met het oog op de renovatie van het gebouw of de gebouweenheid tot de minimale energieprestatieniveaus, vermeld in artikel 7.8.2, §1.
De onderhandeling, vermeld in het eerste lid, vindt minstens plaats in de volgende gevallen:
1° het gebruiksrecht van de overheidsinstantie op het gebouw wordt verlengd; 2° aan het gebouw worden stedenbouwkundige handelingen uitgevoerd als ver-
meld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° er worden meldingsplichtige handelingen uitgevoerd als vermeld in artikel 2, 3, 4 en 5/1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening.
Als de partijen niet tot een minnelijke overeenkomst komen, wordt het geschil voorgelegd aan de vrederechter.
```

### flemish-energy-decree-2009 p-63acf5654125526d28906da7 (cited by lk-02b5a13e-f524-4f4e-a43a-522b45d09969)

```text
§1. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, van dit decreet, kunnen de energiehuizen de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de volgende gegevens over de kredietnemer:
a) het huidige adres en de vorige adressen en de contactgegevens;
b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de kredietnemer;
c) de handicap van de persoon van de kredietnemer, of van de personen die samenwonen met de kredietnemer;
d) de burgerlijke staat;
2° de volgende gegevens over het inkomen van de kredietnemer, of het inkomen van de personen met wie de kredietnemer samenwoont:
a) het gezamenlijk belastbaar inkomen;
b) het afzonderlijk belastbaar inkomen;
c) het leefloon;
d) de inkomensvervangende tegemoetkoming voor personen met een handicap;
e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;
3° de zakelijke rechten waarvan de kredietnemer houder is;
4° de volgende gegevens over het gebouw waarvoor de kredietnemer een lening aanvraagt:
a) de aard;
b) de ligging;
c) de ouderdom;
d) de eigendom of zakelijke rechten die erop zijn gevestigd;
5° de gegevens over de uitgevoerde werken waarvoor de kredietnemer een lening aanvraagt, met inbegrip van de facturen;
6° de gegevens over de toekenning van een rentesubsidie, vermeld in artikel 8.2.3, §1, van dit decreet;
```

### flemish-energy-decree-2009 p-e68f5dee88768b24f2583436 (context by lk-02b5a13e-f524-4f4e-a43a-522b45d09969)

```text
7° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 6°, die verband houden met de leningsvoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de lening toe te kennen.
De Vlaamse Regering bepaalt voor welk type lening welke persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt kunnen worden.
Om na te gaan of de kredietnemer recht heeft op de lening, kan het energiehuis, conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep doen op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op het VEKA, op de lokale besturen, op het uniek loket in de zin van artikel 12.6.1 van dit decreet en artikel 5.75/1 van de Vlaamse Codex Wonen van 2021 en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens, conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden.
De vastgestelde handicap van de kredietnemer of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens over een handicap worden opgevraagd en verwerkt om het aantal personen ten laste te bepalen. Alleen het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de verwerking van persoonsgegevens in het kader van de toekenning van een lening zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering bepaalt voor de verwerking van persoonsgegevens een bewaartermijn. De voormelde termijn is niet langer dan noodzakelijk is voor de toepassing van de regels die bij of krachtens dit artikel en artikel 8.2.2 zijn vastgesteld, of voor de toepassing van artikel 13.4.13, en is niet langer dan dertig jaar.
```

### flemish-energy-decree-2009 p-6b93488bc81c3c62bd231477 (context by lk-03c73054-b254-4a14-9f52-0586554de9b8)

```text
§ 4. De voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder, vermeld in § 1, 2°, bepalen onder meer dat de aanwijzing van de netbeheerder eindigt bij faillissement, ontbinding of fusie en dat de Vlaamse Nutsregulator de aanwijzing van een netbeheerder kan herroepen, op voorwaarde dat die werd gehoord of naar behoren werd opgeroepen, bij :
1° een significante wijziging in het aandeelhouderschap van de netbeheerder of de werkmaatschappij waarop de netbeheerder een beroep doet, die de onafhankelijkheid van het beheer van het net of de activiteiten inzake databeheer in kwestie in gevaar zou kunnen brengen;
2° een grove tekortkoming van de netbeheerder of de werkmaatschappij waarop hij een beroep doet, met betrekking tot de verplichtingen krachtens dit decreet of de uitvoeringsbepalingen ervan.
3° een grove tekortkoming met betrekking tot de naleving van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-fa215434f7a22546548cb14f (cited by lk-03c73054-b254-4a14-9f52-0586554de9b8)

```text
Als een distributienetbeheerder voor de exploitatie van het distributienet, activiteiten inzake databeheer en de uitvoering van openbaredienstverplichtingen een beroep wil doen op een werkmaatschappij, moet voorafgaandelijk toestemming verkregen worden van de Vlaamse Nutsregulator.
De distributienetbeheerders kunnen op elk moment maar op één gezamenlijke werkmaatschappij een beroep doen gedurende een door de Vlaamse Nutsregulator aanvaarde periode. Die periode is voor iedere afzonderlijke distributienetbeheerder niet langer dan de duur van de aanwijzing van die distributienetbeheerder, maar is hernieuwbaar na afloop van die termijn.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de nadere voorwaarden waaraan de distributienetbeheerder en de werkmaatschappij waarop ze een beroep wil doen, moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op de voorwaarden, vermeld in artikel 4.1.4, § 2, en de (mede)zeggenschap van de distributienetbeheerder over de werkmaatschappij.
De Vlaamse Nutsregulator geeft haar toestemming, zoals vermeld in het eerste lid, als zij van mening is dat de werkmaatschappij voldoet aan de voorwaarden die opgelegd zijn ter uitvoering van het vorige lid en aan de voorwaarden, vermeld in de artikelen 4.1.7 tot en met artikel 4.1.8/1.
De Vlaamse Regering bepaalt de termijn waarbinnen de toestemming van de Vlaamse Nutsregulator moet worden gevraagd en de procedure voor het onderzoek en het verlenen van de toestemming.
De Vlaamse Nutsregulator kan haar toestemming, vermeld in het eerste lid, intrekken wanneer zij van oordeel is dat niet langer voldaan is aan de voorwaarden ter uitvoering van het derde lid of aan de voorwaarden, vermeld in artikel 4.1.7 tot en met 4.1.8/1.
```

### flemish-energy-decree-2009 p-30005bc1234bcf7ec76f045a (context by lk-03c73054-b254-4a14-9f52-0586554de9b8)

```text
De netbeheerder zorgt met eigen personeel en middelen of via een werkmaatschappij voor de voorbereiding van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:
1° de exploitatie, het onderhoud en de ontwikkeling van het distributienet of het plaatselijk vervoernet van elektriciteit;
2° de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluiting en aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;
3° de boekhouding met betrekking tot het netbeheer;
4° de uitbesteding van de werkzaamheden voor de aansluiting, het netbeheer en meterbeheer.
De netbeheerder en zijn werkmaatschappij kunnen geen beroep doen op producenten, invoerders van buitenlands aardgas, aggregatoren, dienstverleners van flexibiliteit, evenwichtsverantwoordelijken, leveranciers of tussenpersonen of op ondernemingen die ermee verbonden of geassocieerd zijn, voor de uitvoering van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:
1° contacten met de in aanmerking komende afnemers over de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;
2° de boekhouding met betrekking tot het netbeheer.
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, bepalen welke aanvullende aangelegenheden als strategisch en vertrouwelijk worden beschouwd in de zin van het eerste of tweede lid.
In afwijking van het eerste lid, kan de Vlaamse Regering de nadere voorwaarden bepalen waaronder de netbeheerder voor de uitoefening van zijn taken, vermeld in het eerste lid, toch een beroep kan doen op derden, met uitzondering van producenten, invoerders van buitenlands aardgas, leveranciers of tussenpersonen, bedrijven die als kerntaak het verwerken van data hebben of op ondernemingen die met die ondernemingen verbonden of geassocieerd zijn.
```

### flemish-energy-decree-2009 p-75778e0bf2c877abb9265121 (context by lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3)

```text
§ 1. De warmte- of koudenetbeheerders hebben als erfdienstbaarheid het recht:
1° boomtakken af te hakken die te dicht bij de bovengrondse leidingen van een warmte- of koudenet komen en die schade aan de leiding kunnen veroorzaken;
2° wortels in te korten die te dicht bij ondergrondse leidingen van een warmte- of koudenet komen en die schade aan de leiding kunnen veroorzaken.
```

### flemish-energy-decree-2009 p-bd86058378308cf0c4102b84 (cited by lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3)

```text
§ 2. In afwijking van paragraaf 1, 1° en 2°, kan de warmte- of koudenetbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen als om veiligheidsredenen het recht, vermeld in paragraaf 1, 1° en 2°, niet volstaat.
```

### flemish-energy-decree-2009 p-1289b8e65dae0917824cd969 (context by lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3)

```text
§ 3. De Vlaamse Regering kan voor elk geval afzonderlijk bepalen of het voor de warmte- of koudenetbeheerder van algemeen nut is om leidingen van een warmte- of koudenet aan te leggen boven of onder private onbebouwde gronden en welke voorwaarden daarbij gelden.
De warmte- of koudenetbeheerder heeft in dat geval het recht de leidingen van een warmte- of koudenet aan te leggen boven of onder die gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-e959b84101b275ac6d00454a (context by lk-0529ab1e-4776-44d5-aa0a-c0ad173df103)

```text
§ 1. De netbeheerders kennen voor zover de producent zelf daarom verzoekt een minimumsteun toe voor de productie van elektriciteit uit hernieuwbare energiebronnen die is opgewekt in installaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net. Als bewijs van zijn productie van elektriciteit uit hernieuwbare energiebronnen draagt de producent het overeenstemmende aantal groenestroomcertificaten over aan de betrokken netbeheerder.
Een groenestroomcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit hernieuwbare energiebronnen waarvoor het betreffende groenestroomcertificaat niet kan worden aanvaard in het kader van artikel 7.1.10. Er kan geen steun meer worden verleend als het groenestroomcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is.
De minimumsteun wordt vastgelegd afhankelijk van de gebruikte hernieuwbare energiebron en de gebruikte productietechnologie.
Voor installaties in gebruik genomen vóór 1 januari 2010 bedraagt de minimumsteun :
1° voor zonne-energie : 450 euro per overgedragen certificaat;
2° voor waterkracht, getijden- en golfslagenergie en aardwarmte : 95 euro per overgedragen certificaat;
3° voor windenergie op land en voor organisch-biologische stoffen waarbij al dan niet co-verbranding wordt toegepast, voor de vergisting van organisch-biologische stoffen in stortplaatsen, en voor het organisch-biologisch deel van restafval : 80 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering : 100 euro per overgedragen certificaat.
Voor installaties in gebruik genomen vanaf 1 januari 2010 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun :
1° voor waterkracht, voor getijden- en golfslagenergie, voor aardwarmte, voor windenergie op land, voor vaste of vloeibare biomassa, biomassa-afval en biogas, voor zover deze niet vermeld worden in punt 2° : 90 euro per overgedragen certificaat;
2° voor stortgas, voor biogas uit vergisting van afvalwater(zuiveringsslib) of rioolwaterzuivering(sslib) en voor verbranding van restafval : 60 euro per overgedragen certificaat;
3° voor andere technieken : 60 euro per overgedragen certificaat;
4° voor biogasinstallaties die niet vermeld zijn in punt 2° : 90 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering :
a) wanneer deze installaties in dienst zijn genomen voor 1 januari 2012 : 100 euro per overgedragen certificaat;
b) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en een ecologiepremie kregen toegekend : 100 euro per overgedragen certificaat;
c) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en geen ecologiepremie kregen toegekend : 110 euro per overgedragen certificaat;
5° voor zonne-energie bedraagt de minimumsteun per overgedragen certificaat :
a) voor installaties in gebruik genomen in het jaar 2010 : 350 euro;
b) voor installaties met een piekvermogen van maximaal 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 300 euro;
```

### flemish-energy-decree-2009 p-4b0a5c7d507d2bd49d672551 (cited by lk-0529ab1e-4776-44d5-aa0a-c0ad173df103)

```text
3) voor installaties in gebruik genomen vanaf 1 oktober 2011 tot en met 31 december 2011 : 270 euro;
4) voor installaties in gebruik genomen vanaf 1 januari 2012 tot en met 31 maart 2012 : 250 euro;
5) voor installaties in gebruik genomen vanaf 1 april 2012 tot en met 30 juni 2012 : 230 euro;
6) voor installaties in gebruik genomen vanaf 1 juli 2012 tot en met 31 juli 2012 : 210 euro;
7) voor installaties in gebruik genomen vanaf 1 augustus 2012 tot en met 31 december 2012 : 90 euro;
c) voor installaties met een piekvermogen van meer dan 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 240 euro;
3) voor installaties in gebruik genomen vanaf 1 oktober 2011 tot en met 31 december 2011 : 150 euro;
4) voor installaties in gebruik genomen vanaf 1 januari 2012 tot en met 31 december 2012 : 90 euro.
Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 93 euro per overgedragen groenestroomcertificaat dat werd toegekend met toepassing van artikel 7.1.1, § 2. Deze minimumsteun geldt ook voor installaties met startdatum voor 1 januari 2013 die groenestroomcertificaten ontvangen met toepassing van artikel 7.1.1, § 1, vierde en vijfde lid, en die reeds minimumsteun ontvingen voor installaties met startdatum voor 1 januari 2013.
Als een installatie voor zonne-energie wordt uitgebreid in een periode die recht geeft op een andere minimumsteun dan de minimumsteun op de datum van indienstneming van de oorspronkelijke installatie of de vorige uitbreiding, moet een aparte productiemeter en omvormer worden geplaatst voor de meting van de productie van de bijgeplaatste zonnepanelen. De minimumsteun voor de groenestroomcertificaten toegekend voor de productie via deze bijgeplaatste zonnepanelen is de minimumsteun van de datum van indienstneming van de uitbreiding van de installatie.
De verplichting, vermeld in het eerste lid, begint bij de inwerkingstelling van een nieuwe productie-installatie en loopt over een periode van tien jaar. Voor nieuwe en bestaande installaties voor gft-vergisting met nacompostering loopt deze verplichting over een periode van twintig jaar vanaf de inwerkingstelling. In het geval van zonne-energie loopt de verplichting voor installaties die in dienst zijn genomen vanaf 1 januari 2006 tot en met 31 juli 2012 over een periode van twintig jaar. Voor zonne-energie-installaties die in dienst worden genomen vanaf 1 augustus 2012 tot en met 31 december 2012 loopt de verplichting over een periode van tien jaar. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin groenestroomcertificaten worden toegekend.
In afwijking van het achtste lid loopt de verplichting, vermeld in het eerste lid, in de gevallen, vermeld in artikel 7.1.1, § 1, derde lid, tot het einde van de verlenging van de steunperiode.
In afwijking van het achtste lid, kunnen nieuwe productie-installaties die over een omgevingsvergunning moeten beschikken, in aanmerking komen voor de minimumsteun die geldt op het moment dat de omgevingsvergunning of als er voor de exploitatie van de ingedeelde inrichting of activiteit van het project enerzijds en het uitvoeren van de stedenbouwkundige handelingen anderzijds een afzonderlijke omgevingsvergunning werd verleend, de laatste van die vergunningen werd verkregen, op voorwaarde dat na het verlenen van die laatste vergunning de installatie in gebruik wordt genomen binnen de volgende termijn :
1° voor zonne-energie binnen 12 maanden;
2° voor alle andere technologieën binnen 36 maanden.
De Vlaamse Regering kan voor projectcategorieën waarvoor een specifieke onrendabele top wordt bepaald, beslissen om de termijnen, vermeld in het tiende lid, te verlengen.
De Vlaamse Regering kan verdere definities voor toepassing van deze paragraaf vastleggen.
```

### flemish-energy-decree-2009 p-2d5b4aea00ddc653fe87a847 (context by lk-0529ab1e-4776-44d5-aa0a-c0ad173df103)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar certificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die certificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen certificaten en van de certificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kost van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (context by lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (cited by lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

### flemish-energy-decree-2009 p-b43722a93b1a28ac88a30bc2 (context by lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964)

```text
§ 1. Iedere persoon die in het jaar n-1 als toegangshouder geregistreerd stond in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal groenestroomcertificaten in te dienen dat bepaald wordt met toepassing van § 2 of § 4 in voorkomend geval.
```

### flemish-energy-decree-2009 p-44a619b4a2c3fb9d46eefa4b (context by lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3)

```text
§ 3. De verslaggever stelt vanaf zijn aanstelling tot bij de indiening van de EPB-aangifte een technisch EPB-dossier samen. Het technisch EPB-dossier geeft een overzicht van de tijdens de werken genomen maatregelen met de bijhorende bewijsstukken. Op basis van het technisch EPB-dossier stelt de verslaggever de uiteindelijke EPB-aangifte op.
Het technisch EPB-dossier kan volledig in elektronisch formaat zijn. Het wordt vijf jaar bewaard door de verslaggever en kan opgevraagd worden door het VEKA.
```

### flemish-energy-decree-2009 p-919799b66148ab8069308a60 (cited by lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3)

```text
Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW.
De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:
1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;
2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;
3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;
4° de binnenmilieukwaliteit monitoren.
De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien.
De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:
1° de toegankelijke delen van verwarmingssystemen of van gecombineerde ruimteverwarmings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW;
2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW.
De Vlaamse Regering kan bepalen hoe het nominaal vermogen berekend wordt en kan nadere vereisten bepalen voor een systeem voor gebouwautomatisering en -controle.
De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw of installatie opleggen dat het gebouw over een systeem voor gebouwautomatisering en -controle beschikt.
```

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (context by lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-decree-2009 p-02f7ec3708b7fbe1f0bb4249 (context by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10)

```text
Behalve in de gevallen, vermeld in artikel 6.2.2, heeft iedere huishoudelijke afnemer van thermische energie via een warmte- of koudenet recht op een ononderbroken toevoer van thermische energie.
De kosten voor de levering van thermische energie zijn altijd ten laste van de huishoudelijke afnemer van thermische energie.
```

### flemish-energy-decree-2009 p-112ce9ac60ff934670d8df34 (cited by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10)

```text
§ 1. De warmte- of koudenetbeheerder kan de toevoer van thermische energie alleen in de volgende gevallen afsluiten:
1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;
2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
3° bij fraude van de huishoudelijke afnemer van thermische energie, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
4° als de huishoudelijke afnemer van thermische energie geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
5° als de huishoudelijke afnemer van thermische energie weigert om aan de warmte- of koudenetbeheerder toegang te verlenen tot de ruimte waarin de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie zijn opgesteld, waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie;
6° als de huishoudelijke afnemer van thermische energie weigert om een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
7° als het leveringscontract van de huishoudelijke afnemer van thermische energie is opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer van thermische energie binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer van thermische energie kan aantonen dat hij geen leveringscontract heeft kunnen sluiten.
In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, is de afsluiting pas mogelijk na een advies van de lokale adviescommissie.
In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, kan de Vlaamse Regering de afsluiting van de toevoer van thermische energie in bepaalde periodes beperken of verbieden.
De warmte- of koudenetbeheerder kan alleen in het voordeel van de huishoudelijke afnemer van thermische energie afwijken van het advies van de lokale adviescommissie.
```

### flemish-energy-decree-2009 p-5263c5004102ce21ba80aa26 (context by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10)

```text
§ 2. In het geval, vermeld in paragraaf 1, eerste lid, 1°, zijn alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van de warmte- of koudenetbeheerder, tenzij de warmte- of koudenetbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer van thermische energie of aan de eigenaar van de woning.
In de gevallen, vermeld in paragraaf 1, eerste lid, 2°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning.
In de gevallen, vermeld in paragraaf 1, eerste lid, 3°, 4°, 5°, 6° en 7°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van die huishoudelijke afnemer.
In afwijking van de vorige leden zijn de kosten die verbonden zijn aan de heraansluiting, altijd ten laste van de warmte- of koudenetbeheerder als blijkt dat de huishoudelijke afnemer van thermische energie ten onrechte is afgesloten.
```

### flemish-energy-decree-2009 p-001705590680ba886ce2c417 (context by lk-07a7556d-223a-4b79-9d17-0d9b8cb39286)

```text
§5. Op eenvoudig verzoek krijgt het VEKA voor de toepassing van de verplichting, vermeld in paragraaf 1, van het kadaster en de bewaarder der hypotheken, elk voor het eigen ambtsgebied, kosteloos toegang tot de documenten betreffende de eigendom en het gebruik van gebouwen of een kosteloze kopie daarvan.
§5/1. Het VEKA kan voor de uitvoering van zijn taken in het kader van de monitoring, opvolging en handhaving van de verplichtingen, vermeld in paragraaf 1, de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de authentieke aktes over de eigendom en het gebruik van gebouwen, vermeld in paragraaf 1;
2° de omgevingsvergunningen voor sloop of de omgevingsvergunningen met betrekking tot de plaatsing van installaties om te voldoen aan de verplichting, vermeld in paragraaf 1;
3° de gegevens over een beroep bij een administratief rechtscollege betreffende de omgevingsvergunningen, vermeld in punt 2°;
4° de gegevens over faillissementsprocedures of de gerechtelijke reorganisatie van de eigenaars, erfpachters of opstalhouders van gebouwen, vermeld in paragraaf 1.
```

### flemish-energy-decree-2009 p-65df673ccc6e6f9118963d39 (cited by lk-07a7556d-223a-4b79-9d17-0d9b8cb39286)

```text
§6. De gegevens, vermeld in paragraaf 2 tot en met 5/1, worden opgenomen in de databank, vermeld in artikel 12.5.1.
In afwijking van artikel 12.5.1, §4, eerste lid, worden de persoonsgegevens, vermeld in paragraaf 5/1, gedurende een periode van tien jaar bewaard.
```

### flemish-energy-decree-2009 p-2fc1b10550c8ae872d6e48f9 (context by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
§ 4. De tarieven die van toepassing zijn, kunnen niet met terugwerkende kracht worden aangepast, zonder echter afbreuk te doen aan de verrekening van de saldi, of de compensatiemaatregelen na voorlopige tarieven.
```

### flemish-energy-decree-2009 p-da003c3b939323a00dcfa9a2 (cited by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, kan door iedere persoon die een belang aantoont, beroep aangetekend worden voor het Hof van Beroep te Brussel, dat zetelt zoals in kort geding.
Het beroep wordt, op straffe van onontvankelijkheid, die ambtshalve wordt uitgesproken, ingesteld bij ondertekend verzoekschrift dat wordt neergelegd ter griffie van het Hof van Beroep te Brussel binnen een termijn van dertig dagen vanaf de kennisgeving van de beslissing of, voor de belanghebbenden aan wie de beslissing niet ter kennis is gebracht, binnen een termijn van dertig dagen vanaf de publicatie van de beslissing, of, bij ontstentenis van publicatie, binnen een termijn van dertig dagen vanaf de kennisneming ervan. Het verzoekschrift wordt ter griffie neergelegd in zoveel exemplaren als er betrokken partijen zijn.
Binnen de drie werkdagen die volgen op de neerlegging van het verzoekschrift, wordt hiervan kennis gegeven via gerechtsbrief door de griffie van het Hof van Beroep aan alle partijen die door de verzoeker bij de zaak worden betrokken. De griffie van het Hof van Beroep vraagt de Vlaamse Nutsregulator het administratief dossier betreffende de aangevochten akte met het verzoekschrift bij de griffie neer te leggen. De neerlegging van het administratief dossier geschiedt ten laatste samen met de eerste conclusie van de Vlaamse Nutsregulator. Het administratief dossier kan door de partijen worden geraadpleegd bij de griffie van het Hof van Beroep vanaf de neerlegging ervan en tot de sluiting der debatten.
Het Hof van Beroep kan op verzoek van een partij of op eigen initiatief oordelen dat de rechtsgevolgen van de geheel of gedeeltelijk vernietigde beslissing geheel of gedeeltelijk in stand blijven of voorlopig in stand blijven voor een termijn die het bepaalt. Deze maatregel kan evenwel enkel worden bevolen om uitzonderlijke redenen die een aantasting van het legaliteitsbeginsel rechtvaardigen, bij een met bijzondere redenen omklede beslissing en na een tegensprekelijk debat. Deze beslissing moet ook rekening houden met de belangen van derden.
```

### flemish-energy-decree-2009 p-c58e20c97c2dee36e7c9c6f7 (context by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
Partijen die een klacht hebben over de verplichtingen van een elektriciteitsdistributienetbeheerder, een aardgasdistributienetbeheerder, de beheerder van het plaatselijk vervoernet van elektriciteit of een beheerder van een gesloten distributienet op grond van titel IV, V, VI en VII, hoofdstuk I tot en met IV, van dit decreet of de uitvoeringsbepalingen ervan, kunnen het geschil schriftelijk ter bemiddeling voorleggen aan de Vlaamse Nutsregulator. De Vlaamse Nutsregulator stelt de bemiddelingsprocedure vast.
De Vlaamse Nutsregulator is niet verplicht om te bemiddelen als: 1° de indiener geen belang kan aantonen;
2° de klacht kennelijk ongegrond is; 3° de klacht kennelijk onredelijk is;
4° de klacht betrekking heeft op feiten:
a) waarover de indiener eerder een klacht heeft ingediend die conform de toepasselijke decretale regeling is behandeld;
b) waarover al een klacht in behandeling is bij de Vlaamse Ombudsdienst.
```


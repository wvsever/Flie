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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 }
]
```

## lk-229f4b3e-5c85-4d95-83c0-596c519e4a51

- inputSha256: `9904470d7adc314f2fdd0a35d3797f688c468ef2e537fe729c7827e8266fbc0c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-361c3634d533370540abf974 (context), flemish-vlarem-ii-1995/p-b9c4db29fbf26b73d8432dc2 (cited), flemish-vlarem-ii-1995/p-a9cfcd2b9dbb68fb6ec57196 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-fe63b1fb2b5080806ac03053 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-229f4b3e-5c85-4d95-83c0-596c519e4a51","kind":"obligation","title":"VLAREM II art. 6.8.2.1 (version from 5 September 2016; section 6.8.2, non-classified stationary fire-protection equipment): installation, maintenance, repair and decommissioning, leak checks and recovery of fluorinated greenhouse gases or ozone-depleting substances in such equipment may only be done by a fire-protection technician recognised under VLAREL art. 6, 2°, f); for installation, maintenance, repair and decommissioning the technician's company must also be recognised under VLAREL art. 6, 7°, c); for equipment with fluorinated greenhouse gases only, a person enrolled in training may work under a recognised technician's supervision for at most one year from enrolment, and manufacturing and repair at the manufacturer's sites are outside the technician requirement","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-814a94a09a6922dd4e00b772","quote":"Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-814a94a09a6922dd4e00b772","quote":"6.8.2.1. (05/09/2016 - ...)"}],"actor":{"text":"Technicians and companies working on non-classified stationary fire-protection equipment containing fluorinated greenhouse gases or ozone-depleting substances (section 6.8.2 of VLAREM II; classified equipment falls under art. 4.4.8.1).","evidenceIds":["e1","e7"]},"action":{"text":"Have installation, maintenance, repair, decommissioning, leak checks and gas recovery done only by a recognised fire-protection technician, employed by a recognised fire-protection company for installation, maintenance, repair and decommissioning.","evidenceIds":["e1","e6","e2","e3"]},"conditions":[{"text":"Scope: section 6.8.2 of VLAREM II, non-classified stationary fire-protection equipment with fluorinated greenhouse gases or ozone-depleting substances; the company recognition of the second paragraph applies only to installation, maintenance, repair and decommissioning, not to leak checks or recovery.","evidenceIds":["e7","e1","e3"]}],"exceptions":[{"text":"For equipment with fluorinated greenhouse gases only (not ozone-depleting substances): a person holding proof of enrolment in training for the certificate of VLAREL art. 17/2, 2°, working under the supervision of a recognised fire-protection technician, for at most one year from enrolment; proof of enrolment is shown to the supervising authority on request.","evidenceIds":["e4"]},{"text":"Manufacturing and repair at the manufacturer's sites of containers or associated parts of stationary fire-protection equipment with fluorinated greenhouse gases.","evidenceIds":["e5"]}],"timing":[{"text":"The trainee exemption lasts at most one year from the date of enrolment and ends when the person obtains recognition.","evidenceIds":["e4"]},{"text":"Article version from 5 September 2016, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e8"]}],"limitations":["The article still cites Regulation (EU) No 517/2014 and Regulation (EC) No 1005/2009 (see the currency line below). The saved VLAREL art. 6, 2°, f) and 7°, c) (versions up to 1 January 2027) name the fire-protection technician and company 'as stated in art. 4.4.8.1 or art. 6.8.2.1 of VLAREM II'. Art. 4.4.8.1 is the parallel rule for classified installations (lk-a245564b-46e0-4d9c-8d19-f45488971268). The recognition conditions of VLAREL are not claimed here.","Archived Codex Vlaanderen text of VLAREM II (flemish-vlarem-ii-1995); the passage has no version ID. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows art. 6.8.2.1 still in the version from 5 September 2016, word for word the same. Later amendments and the authentic Belgian Official Gazette publication were not verified.","LR5 improvement 2026-12-16 (currency of EU references): Regulation (EU) 2024/573, art. 37(1) and (5), repealed Regulation (EU) No 517/2014 and reads references to it under the correlation table of its annex X, which maps art. 4 (leak checks) to art. 5 of Regulation 2024/573 (eu-f-gas-regulation-2024-573); the EU leak-check thresholds and frequencies are not restated here. Whether Regulation (EC) No 1005/2009, cited for ozone-depleting substances, has been replaced (the wave notes name Regulation (EU) 2024/590) could not be verified because that regulation is not archived; the current ODS reference stays unknown. The Flemish text itself was not amended to the new references.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found that the title extended the company recognition to leak checks and recovery and the trainee exemption to ozone-depleting substances; the title now follows the action and exceptions, and the non-classified scope of section 6.8.2 is stated with the Codex heading. Quotations re-checked against the archived text.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360

- inputSha256: `4bebf697ea215dda4d923174129a07bb6c00ea0add9597e9615b9c3ccc0b9696`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-c548b93771d98526c76d439c (context), flemish-soil-decree-2006/p-538201fd0ff013232e300e21 (cited), flemish-soil-decree-2006/p-00f315c45b74f019ecac6e33 (cited), flemish-soil-decree-2006/p-935bc585d513ad41f4d0e95d (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-soil-decree-2006/p-638906df8d1b006ada7e623b (context), flemish-soil-decree-2006/p-cd3d670d7d2b5fc04d11d1c0 (cited), flemish-soil-decree-2006/p-e39af1f37324af9f3400134b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360","kind":"obligation","title":"Soil Decree art. 16, §§ 1 and 2 (version from 23 February 2017): whoever caused soil contamination is liable for the costs made under the decree for the descriptive soil investigation, the remediation and the other measures of chapter VI and for damage caused by them; if the emission came from a permit- or notification-bound installation or activity, the operator is liable instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-538201fd0ff013232e300e21","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 1. Wie bodemverontreiniging heeft veroorzaakt, is aansprakelijk voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-00f315c45b74f019ecac6e33","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 2. Als de emissie waardoor de bodemverontreiniging tot stand is gebracht afkomstig is van een inrichting of activiteit die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, is de exploitant van de inrichting of activiteit, vermeld in titel V, echter aansprakelijk."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;"},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-cd3d670d7d2b5fc04d11d1c0","versionId":"1248591","versionStart":"2015-01-01","quote":"wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995."}],"actor":{"text":"Whoever caused the soil contamination (any person, so also a contractor whose works or spill caused it); where the emission comes from a permit- or notification-bound installation or activity, the operator (exploitant) of it.","evidenceIds":["e1","e2"]},"action":{"text":"Is liable for the costs made in accordance with the decree for the descriptive soil investigation, the soil remediation and the other measures referred to in chapter VI, and for the damage caused by those activities or measures.","evidenceIds":["e1"]},"conditions":[{"text":"The person caused the soil contamination (§ 1), or is the operator of the installation or activity from which the emission that brought about the contamination came (§ 2). An emission is any introduction by people of polluting factors into the air, the soil or the water.","evidenceIds":["e1","e2","e3"]},{"text":"For § 2 the installation or activity is subject to a permit or notification under title V of the decree of 5 April 1995 (DABM). In that title the operator is the natural or legal person that operates a classified installation or for whose account it is operated.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"§ 2 displaces § 1 (echter): where the emission comes from such an installation or activity, the operator is the person liable.","evidenceIds":["e2"]},{"text":"Historical soil contamination: liability follows the rules that applied before 29 October 1995 (art. 25, § 1; held in lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa).","evidenceIds":["e5"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 16 is quoted in Codex version 1256766 (from 23 February 2017), without an end date and without an archived future version; earlier versions are not archived. The DABM definition is quoted in the archived text from 3 November 2026. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Cost liability is not the same as the duty to remediate: arts. 11 and 12 name the operator, user or owner of the land where the contamination arose. Art. 13 lets the person who had to remediate recover the costs from the person liable under art. 16, and art. 82 does the same for costs of measures after an incident (schadegeval). These recourse rules are not recorded here.","The text of § 1 names no fault condition. Whether a defence such as force majeure, an act of a third party or an instruction of the client applies is not stated in the articles read and is unknown.","Whether a contractor working on a client's land is itself the operator of a classified installation or activity there depends on the classification list and the facts and is unknown here. If the client is the operator, § 2 points to the client; whether the contractor who actually caused the emission then remains liable under other law was not determined (art. 18 keeps other rights intact).","Joint and several liability of several liable persons (art. 17) and the cap for a mere owner or keeper (lk-24e72833-1ef7-458a-961e-2fd2b04a6753) are separate rules. For mixed contamination, art. 27 decides whether the regime for new or historical contamination applies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION"}
```

## lk-7f5e718f-635a-4544-9e64-ac9b3677aece

- inputSha256: `14b043a2793f3c2dc6fb7ddbbaa27e6bc293bee744b279d4b5840d663450de9c`
- dependencyDigests: `{"lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25": "0837c2d74a02a95d02213795fa362f663256be94fd83d6a9cd779743465bb26e"}`
- passages: flemish-soil-decree-2006/p-935153af3461d9e9d7bda7d5 (cited), flemish-soil-decree-2006/p-d76d07c7466737d8f38e671d (cited), flemish-soil-decree-2006/p-4354cc07d9f506ab2132af49 (context), flemish-soil-decree-2006/p-c5803b5221c7ce3804a8e1e8 (context), flemish-soil-decree-2006/p-aaa729f70ffdbec0071a2e19 (cited), flemish-soil-decree-2006/p-0ebf46cecadaf3691d40b3e8 (cited), flemish-vlarebo-2007/p-e6ba0f57b52d11631920c9c5 (context), flemish-vlarebo-2007/p-3bee78df6ed9bf8b52ad72cb (cited), flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (context), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (cited), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context), flemish-soil-decree-2006/p-afbbbca6a379b2bcccfa9445 (cited), flemish-soil-decree-2006/p-7e9c803f27d5726fe378b9f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f5e718f-635a-4544-9e64-ac9b3677aece","kind":"prohibition","title":"Soil Decree art. 115, § 4 (current version from 22 June 2024; the future version, commencement unknown, keeps this wording): in the accelerated transfer procedure, land with new contamination above the soil remediation standards, serious historical contamination or corresponding mixed contamination cannot be transferred until the acquirer has undertaken towards OVAM to draw up a soil remediation project and carry out the further remediation and any aftercare, and financial security has been provided","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-d76d07c7466737d8f38e671d","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"blijkt dat de grond is aangetast door een nieuwe bodemverontreinging die de bodemsaneringsnormen overschrijdt, door een ernstige historische bodemverontreiniging of door een gemengde bodemverontreiniging die de bodemsaneringsnormen overschrijdt dan wel een ernstige bodemverontreiniging vormt naargelang de toepasselijke regeling krachtens de bepalingen van artikel 27, kan de overdracht niet plaatsvinden vooraleer de verwerver :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-d76d07c7466737d8f38e671d","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"1° jegens de OVAM de verbintenis heeft aangegaan om een bodemsaneringsproject op te stellen en de verdere bodemsanering en de eventuele nazorg uit te voeren;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-d76d07c7466737d8f38e671d","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-aaa729f70ffdbec0071a2e19","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-0ebf46cecadaf3691d40b3e8","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 2. De overdrager of de gemandateerde of de verwerver of de persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren, meldt aan de OVAM zijn bedoeling om de versnelde overdrachtsprocedure toe te passen."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"Hetzelfde geldt voor de verplichtingen, vermeld in artikel 115, § 4, van het Bodemdecreet, in geval van openbare verkoop van een risicogrond door de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-afbbbca6a379b2bcccfa9445","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 6. Artikel 105, § 3, en artikel 110, § 3, zijn van overeenkomstige toepassing op de vrijstelling van de saneringsplicht in de procedure van versnelde overdracht."},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-935153af3461d9e9d7bda7d5","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"Als de OVAM zich niet binnen de termijn van zestig dagen heeft uitgesproken, kan de overdracht plaatsvinden, met behoud van de mogelijkheid om de andere bepalingen van dit decreet later toe te passen."}],"actor":{"text":"The acquirer (verwerver) of the land in the accelerated transfer procedure, for example a construction company that buys contaminated land for development.","evidenceIds":["e1"]},"action":{"text":"Must first have (1°) entered into an undertaking towards OVAM to draw up a soil remediation project and to carry out the further soil remediation and any aftercare, and (2°) provided financial security for those duties; until then the transfer cannot take place.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The accelerated transfer procedure is applied, by derogation from arts. 104, § 2 and 109, § 2, after notice to OVAM of the intention to use it.","evidenceIds":["e4","e5"]},{"text":"The descriptive, or combined exploratory and descriptive, soil investigation report or the land information register shows new contamination exceeding the soil remediation standards, serious historical contamination, or mixed contamination that exceeds the standards or is serious, depending on the regime that applies under art. 27.","evidenceIds":["e1"]}],"exceptions":[{"text":"The security may be provided by the transferor or a third party instead of the acquirer (VLAREBO art. 147; held in lk-17915250-6cd2-41f4-b088-a46d43abdce1).","evidenceIds":["e6"]},{"text":"VLAREBO art. 148: at a public sale through the accelerated procedure the transfer can take place before the acquirer has met the § 4 duties, if the sale conditions provide that the sale is dissolved when the acquirer does not meet them within 45 days after the transfer.","evidenceIds":["e7","e8"]},{"text":"§ 6 presupposes that an exemption from the remediation duty can be obtained in this procedure, with a request filed before the transfer; it does not say on which grounds for the acquirer, so whether the acquirer itself can be exempted from § 4 is unknown.","evidenceIds":["e9"]}],"timing":[{"text":"Before the transfer takes place.","evidenceIds":["e1"]},{"text":"If OVAM has not decided on the request within sixty days of receiving all documents, the transfer can take place (§ 3), without prejudice to later application of the other provisions of the decree; whether the § 4 undertaking and security are then still needed before the transfer is not stated and is unknown.","evidenceIds":["e10"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 115 is quoted in Codex version 1505141 (from 22 June 2024, publisher end 2999-12-31, a placeholder and not a legal end date). The archived future version (Codex 1429129, publisher start 3000-01-01, commencement unknown) has the same text in §§ 1 to 4 and 6; only § 5 (appeal to the Flemish Government against OVAM decisions under § 3) is reduced to \"...\". The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Construction relevance: concerns a construction company as a party to a transfer of its own yard, depot or development land; it is not a duty of a contractor that only carries out works on a client's land.","Difference from arts. 104, § 2 and 109, § 2: here the acquirer, not the transferor, gives the undertaking, and the remediation project does not have to exist, or have a conformity certificate, before the transfer; the acquirer undertakes to draw it up.","Points 1° and 2° are listed without a conjunction; they are read as cumulative.","Not recorded here: the documents for the notice (§ 2), the form and amount of the security (VLAREBO arts. 8 to 12) and the content of the undertaking.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25","evidenceIds":["e4"],"note":"The conditions of § 4 apply within the accelerated procedure that art. 115, § 1 opens."}]}
```

## lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6

- inputSha256: `8c80dc3fb854d4c665ed1b885068938f869237fb563dae118508fffc7d28eeec`
- dependencyDigests: `{"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502": "51322e9f0455c17b5e363ec7193ea805b28d00125a19f1977f47921af94c13ac"}`
- passages: flemish-soil-decree-2006/p-c01d6016091cdbc09638f6c3 (cited), flemish-soil-decree-2006/p-782098f44f9e4f28bf726989 (cited), flemish-soil-decree-2006/p-c5803b5221c7ce3804a8e1e8 (cited), flemish-soil-decree-2006/p-375d1fa3b9c06c13f44911e4 (context), flemish-soil-decree-2006/p-aaa729f70ffdbec0071a2e19 (cited), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (context), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (cited), flemish-soil-decree-2006/p-bacf8683910d5749eca62bf4 (context), flemish-soil-decree-2006/p-a31db5d01b7746f20ac2ad78 (context), flemish-soil-decree-2006/p-d96ad39b76af3009d5e3c281 (cited), flemish-soil-decree-2006/p-406a0ecbb067e42a2119058e (cited), flemish-soil-decree-2006/p-ef0a1ff512405e9cbd4fc1c5 (context), flemish-soil-decree-2006/p-0ebf46cecadaf3691d40b3e8 (context), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (cited), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (context), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (cited), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (cited), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6","kind":"prohibition","title":"Soil Decree art. 109, § 2 and § 3 (version from 22 June 2024): risk land that OVAM finds affected by serious historical soil contamination cannot be transferred until the transferor (or mandatary) has a full or limited soil remediation project with a conformity certificate, has undertaken towards OVAM to carry out the further remediation and any aftercare, and has provided financial security","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van oriënterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de grond is aangetast door een ernstige historische bodemverontreiniging, kan de overdracht niet plaatsvinden vooraleer de overdrager of in voorkomend geval de gemandateerde :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"2° jegens OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-c01d6016091cdbc09638f6c3","versionId":"1505135","versionStart":"2024-06-22","quote":"duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een ernstige historische bodemverontreiniging"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-c5803b5221c7ce3804a8e1e8","versionId":"1505135","versionStart":"2024-06-22","quote":"§3. Met behoud van de toepassing van artikel 110 zijn bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"a) de overdracht onder levenden van het eigendomsrecht op een grond;"},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;"},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :"},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"d) de onteigening van gronden;"},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-bcb362d4612071d6ae150623","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-d96ad39b76af3009d5e3c281","versionId":"1510479","versionStart":"2024-07-20","quote":"§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:"},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-406a0ecbb067e42a2119058e","versionId":"1510479","versionStart":"2024-07-20","quote":"§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM een van de volgende elementen aantoont :"},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-aaa729f70ffdbec0071a2e19","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld."}],"actor":{"text":"The transferor (overdrager) of risk land or, where applicable, its mandatary (gemandateerde).","evidenceIds":["e1","e5"]},"action":{"text":"Cannot transfer the land before it has (1°) drawn up a full or a limited soil remediation project for which a conformity certificate was issued, (2°) entered into an undertaking towards OVAM to carry out the further soil remediation and any aftercare, and (3°) provided financial security for that undertaking.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"OVAM finds, on the basis of the descriptive soil investigation report, the combined exploratory and descriptive report or the land information register, that the land is affected by serious historical soil contamination.","evidenceIds":["e1"]},{"text":"Historical means that the contamination arose before 29 October 1995; serious means that it poses or may pose a risk of adverse effects on people or the environment. Mixed contamination follows this regime if, on the split made under art. 27, the part from before that date is larger than or equal to the later part.","evidenceIds":["e7","e8","e14"]},{"text":"The land is risk land: a risk installation is or was established on it.","evidenceIds":["e5","e9"]},{"text":"There is a transfer of land within art. 2, 18°, among others the transfer inter vivos of ownership and the creation or ending inter vivos of a usufruct, long lease (erfpacht) or building right (opstal); expropriation is not a transfer.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"Art. 110: the transferor (or mandatary) need not meet § 2 if OVAM finds one of the listed grounds met (contamination did not arise on the land; a transferor-user or transferor-owner meeting the exemption conditions named there), unless OVAM shows one of the elements of art. 110, § 2 about a legal predecessor. Ground 1° is held in lk-788cd132-6f44-4478-8b49-37ef823d5212; the request deadline in lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a.","evidenceIds":["e15","e16"]},{"text":"§ 3: without prejudice to art. 110, the article does not apply to contamination of the water bed that arose on the land to be transferred, nor to soil contamination of land caused by the spread of that water-bed contamination.","evidenceIds":["e6"]},{"text":"Art. 115, § 1: the transfer can still take place if the accelerated transfer procedure is followed (route held in lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25; its own conditions in lk-7f5e718f-635a-4544-9e64-ac9b3677aece).","evidenceIds":["e17"]},{"text":"Art. 102, § 1: arts. 104 to 115 do not apply to the transfer of a private unit in co-ownership for which art. 30 requires no exploratory soil investigation.","evidenceIds":["e18"]},{"text":"Art. 102bis: on a merger of municipalities risk land can be transferred without first meeting arts. 102 to 115.","evidenceIds":["e19"]},{"text":"VLAREBO art. 148: at a public sale where the acquirer takes over the duties under VLAREBO art. 147, the transfer can take place before the undertaking (2°) and the security (3°) are in place, if the sale conditions provide that the sale is dissolved when the acquirer does not meet them within 45 days after the transfer; the project with conformity certificate (1°) is not deferred.","evidenceIds":["e20"]}],"timing":[{"text":"Before the transfer takes place; the article sets no number of days.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 109 is quoted in Codex version 1505135 (from 22 June 2024), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Construction relevance: concerns a construction company as a party to a transfer of its own yard, depot or development land; it is not a duty of a contractor that only carries out works on a client's land.","Points 1° to 3° are listed without a conjunction; they are read as cumulative because the transfer cannot take place before the transferor has done what the list states.","Not recorded here: how the security is given (VLAREBO arts. 8 to 12), who may take over the duties (VLAREBO art. 147, lk-17915250-6cd2-41f4-b088-a46d43abdce1) and what a full or limited remediation project contains. The amount of the security is set by OVAM per file and is unknown here.","Consequence of a breach (read, not recorded here): art. 116, § 2 lets the acquirer claim nullity of a transfer made in breach of \"afdeling II\" of the chapter; art. 116, § 3 makes the unlawful transfer of risk land unenforceable against OVAM. The archived JSON has no section headings, so that this article belongs to that section is not confirmed.","Appeal (read, not recorded here): art. 112 opens the appeal of arts. 153 to 155 against OVAM decisions under arts. 109 and 110; its future version (Codex 1429128, start 3000-01-01, commencement unknown) contains only \"...\".","Unlike art. 104, the trigger is not that a soil remediation standard is exceeded but that the contamination is serious. The separate step of § 1 (descriptive soil investigation before the transfer) is not recorded here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502","evidenceIds":["e14"],"note":"Art. 27, § 2 decides whether mixed contamination follows the regime for historical contamination and therefore this article."}]}
```

## lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395

- inputSha256: `dc579bf03d0eb1fb15faf659cd54db247ad591e063d26b4c27e227f709bcfc2f`
- dependencyDigests: `{"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502": "51322e9f0455c17b5e363ec7193ea805b28d00125a19f1977f47921af94c13ac"}`
- passages: flemish-soil-decree-2006/p-2d8c64e199667b75fc2b93c9 (cited), flemish-soil-decree-2006/p-46c7dcb6c51ce0a8740627f6 (cited), flemish-soil-decree-2006/p-56ac02be5f2ddfd7f989d7f0 (cited), flemish-soil-decree-2006/p-0a65ed5a9624097630a8dc00 (context), flemish-soil-decree-2006/p-375d1fa3b9c06c13f44911e4 (cited), flemish-soil-decree-2006/p-c01d6016091cdbc09638f6c3 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (context), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (cited), flemish-soil-decree-2006/p-bacf8683910d5749eca62bf4 (context), flemish-soil-decree-2006/p-f02d650f177625ccc07565eb (context), flemish-soil-decree-2006/p-653956a194dfd0d17bd96fe9 (cited), flemish-soil-decree-2006/p-60b98cefc002b168be51130b (cited), flemish-soil-decree-2006/p-57b7c3e74700a3ce3dc6c76c (context), flemish-soil-decree-2006/p-c5803b5221c7ce3804a8e1e8 (context), flemish-soil-decree-2006/p-aaa729f70ffdbec0071a2e19 (cited), flemish-soil-decree-2006/p-0ebf46cecadaf3691d40b3e8 (context), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (cited), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (context), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (cited), flemish-soil-decree-2006/p-a31db5d01b7746f20ac2ad78 (context), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (cited), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395","kind":"prohibition","title":"Soil Decree art. 104, § 2 and § 4 (version from 22 June 2024): risk land on which OVAM finds the soil remediation standards exceeded by new soil contamination cannot be transferred until the transferor (or mandatary) has a full or limited soil remediation project with a conformity certificate, has undertaken towards OVAM to carry out the further remediation and any aftercare, and has provided financial security","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van orienterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de bodemsaneringsnormen overschreden zijn, kan de overdracht niet plaatsvinden vooraleer de overdrager of desgevallend de gemandateerde :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"2° jegens de OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-2d8c64e199667b75fc2b93c9","versionId":"1505131","versionStart":"2024-06-22","quote":"duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-56ac02be5f2ddfd7f989d7f0","versionId":"1505131","versionStart":"2024-06-22","quote":"§ 3. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst, zijn de bepalingen van dit artikel van overeenkomstige toepassing als er een ernstige bodemverontreiniging aanwezig is."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-375d1fa3b9c06c13f44911e4","versionId":"1505131","versionStart":"2024-06-22","quote":"§4. Met behoud van de toepassing van artikel 105 zijn de bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"a) de overdracht onder levenden van het eigendomsrecht op een grond;"},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;"},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :"},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"d) de onteigening van gronden;"},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-bcb362d4612071d6ae150623","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-653956a194dfd0d17bd96fe9","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:"},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-60b98cefc002b168be51130b","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :"},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-aaa729f70ffdbec0071a2e19","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld."}],"actor":{"text":"The transferor (overdrager) of risk land or, where applicable, its mandatary (gemandateerde).","evidenceIds":["e1","e5"]},"action":{"text":"Cannot transfer the land before it has (1°) drawn up a full or a limited soil remediation project for which a conformity certificate was issued, (2°) entered into an undertaking towards OVAM to carry out the further soil remediation and any aftercare, and (3°) provided financial security for that undertaking.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"OVAM finds, on the basis of the descriptive soil investigation report, the combined exploratory and descriptive report or the land information register, that the soil remediation standards are exceeded.","evidenceIds":["e1"]},{"text":"The land is risk land (a risk installation is or was established on it) affected by new soil contamination, that is contamination that arose after 28 October 1995. Mixed contamination follows this regime only if, on the split made under art. 27, the larger part arose after that date.","evidenceIds":["e5","e8","e9","e14"]},{"text":"Where the contamination by its special nature cannot be tested against soil remediation standards, the article applies correspondingly if serious soil contamination is present (§ 3).","evidenceIds":["e6"]},{"text":"There is a transfer of land within art. 2, 18°, among others the transfer inter vivos of ownership and the creation or ending inter vivos of a usufruct, long lease (erfpacht) or building right (opstal); expropriation is not a transfer.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"Art. 105: the transferor (or mandatary) need not meet § 2 if OVAM finds one of the listed grounds met (contamination did not arise on the land; a transferor-user or transferor-owner meeting the exemption conditions named there), unless OVAM shows one of the elements of art. 105, § 2 about a legal predecessor. Ground 1° is held in lk-3e3d3584-9640-4857-83b6-8f016afb774a; the request deadline in lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a.","evidenceIds":["e15","e16"]},{"text":"§ 4: without prejudice to art. 105, the article does not apply to contamination of the water bed that arose on the land to be transferred, nor to soil contamination of land caused by the spread of that water-bed contamination.","evidenceIds":["e7"]},{"text":"Art. 115, § 1: the transfer can still take place if the accelerated transfer procedure is followed (route held in lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25; its own conditions in lk-7f5e718f-635a-4544-9e64-ac9b3677aece).","evidenceIds":["e17"]},{"text":"Art. 102, § 1: arts. 104 to 115 do not apply to the transfer of a private unit in co-ownership for which art. 30 requires no exploratory soil investigation.","evidenceIds":["e18"]},{"text":"Art. 102bis: on a merger of municipalities risk land can be transferred without first meeting arts. 102 to 115.","evidenceIds":["e19"]},{"text":"VLAREBO art. 148: at a public sale where the acquirer takes over the duties under VLAREBO art. 147, the transfer can take place before the undertaking (2°) and the security (3°) are in place, if the sale conditions provide that the sale is dissolved when the acquirer does not meet them within 45 days after the transfer; the project with conformity certificate (1°) is not deferred.","evidenceIds":["e20"]}],"timing":[{"text":"Before the transfer takes place; the article sets no number of days.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 104 is quoted in Codex version 1505131 (from 22 June 2024), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Construction relevance: concerns a construction company as a party to a transfer of its own yard, depot or development land; it is not a duty of a contractor that only carries out works on a client's land.","Points 1° to 3° are listed without a conjunction; they are read as cumulative because the transfer cannot take place before the transferor has done what the list states.","Not recorded here: how the security is given (VLAREBO arts. 8 to 12), who may take over the duties (VLAREBO art. 147, lk-17915250-6cd2-41f4-b088-a46d43abdce1) and what a full or limited remediation project contains. The amount of the security is set by OVAM per file and is unknown here.","Consequence of a breach (read, not recorded here): art. 116, § 2 lets the acquirer claim nullity of a transfer made in breach of \"afdeling II\" of the chapter; art. 116, § 3 makes the unlawful transfer of risk land unenforceable against OVAM. The archived JSON has no section headings, so that this article belongs to that section is not confirmed.","Appeal (read, not recorded here): art. 108 opens the appeal of arts. 153 to 155 against OVAM decisions under arts. 104 and 105; its future version (Codex 1429127, start 3000-01-01, commencement unknown) contains only \"...\".","The separate step of § 1 (descriptive soil investigation before the transfer on clear indications of such contamination) is not recorded here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502","evidenceIds":["e14"],"note":"Art. 27, § 2 decides whether mixed contamination follows the regime for new contamination and therefore this article."}]}
```

## lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005

- inputSha256: `6ea57ac5f068256e19f0d4b9289a0ffddbe5979b02a2b9ab61320e4de5fc51fc`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005","kind":"prohibition","title":"Placing on the market of air-to-water split systems up to 12 kW with F-gases of GWP 150 or more prohibited from 2027","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2027"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"}],"actor":{"text":"Undertaking placing the air-to-water split systems on the Union market (Article 3(6)), including an undertaking that imports them or uses manufactured equipment for its own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Do not place on the market, from 1 January 2027, air-to-water split systems with a rated capacity of up to and including 12 kW that contain or rely for their functioning on fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 9(b)).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"A split system is a system of refrigerant-pipe units forming a separate but interconnected unit whose refrigerant-circuit parts must be installed and connected at the place of use (Article 3(39)). Point 9(b), under the point 9 heading for split air-conditioning equipment and heat pumps, covers air-to-water split systems with a rated capacity up to and including 12 kW and a GWP of 150 or more (inclusive).","evidenceIds":["e15","e1","e13"]},{"text":"Fixed heat pumps and double-duct air conditioning equipment are treated as split (category 9) and subject to the same requirements (Annex IV, footnote 1 to point 9).","evidenceIds":["e14"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 9(b) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)). Commission Implementing Regulation (EU) 2026/2486 (indoor-installed monoblock heat pumps) is listed in the project's acquisition list and reported by a GPT-6.2 review as an exemption touching point 9(b) for certain indoor double-ducted air-to-water monoblock heat pumps; it is not archived, so its existence, Annex IV point, scope, conditions, period and labelling stay unknown, and it is not a general derogation for air-to-water split systems.","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2027 (not yet reached on 23 December 2026). From 1 January 2035, point 9(d) prohibits split systems up to and including 12 kW containing any F-gas (lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007).","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW.","evidenceIds":["e1"]},{"text":"GWP 150 or more.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","No Article 11(5) implementing act exempting point 9(b) is in the saved sources; none is assumed. Servicing existing split systems is not prohibited by this point; Article 13 service restrictions are separate records.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024 (EUR-Lex consolidation, with corrigenda markers C2 and C3); the authentic Official Journal text and any later amendments or corrigenda are not archived and stay unknown. Check gas classification (Annex I, II, VI) and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and split-system definitions and the point 9 heading; added the footnote 1 split classification, the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, the Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) definition, the unarchived Implementing Regulation (EU) 2026/2486 as unknown and the separate Article 13(19) commissioning rule."]}
```

## lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007

- inputSha256: `9dc1be44397493fbd50111ebdcbc29682dfab55bd3759c5bf162571cf930dfe3`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007","kind":"prohibition","title":"Placing on the market of split systems up to 12 kW containing any F-gas prohibited from 2035","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2035"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"}],"actor":{"text":"Undertaking placing the split systems on the Union market (Article 3(6)), including an undertaking that imports them or uses manufactured equipment for its own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Do not place on the market, from 1 January 2035, split air-conditioning and heat-pump systems with a rated capacity of up to and including 12 kW that contain or rely for their functioning on fluorinated greenhouse gases, whatever their GWP (Article 11(1) with Annex IV point 9(d)).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"A split system is a system of refrigerant-pipe units forming a separate but interconnected unit whose refrigerant-circuit parts must be installed and connected at the place of use (Article 3(39)). Point 9(d), under the point 9 heading for split air-conditioning equipment and heat pumps, covers split systems with a rated capacity up to and including 12 kW containing or relying on any fluorinated greenhouse gas; it sets no GWP threshold.","evidenceIds":["e15","e1","e13"]},{"text":"Fixed heat pumps and double-duct air conditioning equipment are treated as split (category 9) and subject to the same requirements (Annex IV, footnote 1 to point 9).","evidenceIds":["e14"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 9(d) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2035. Earlier GWP-specific steps for the same capacity class are separate records: point 9(b) (air-to-water, GWP 150 or more, from 1 January 2027, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005) and point 9(c) (air-to-air, GWP 150 or more, from 1 January 2029, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006).","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","No Article 11(5) implementing act exempting point 9(d) is in the saved sources; none is assumed. Servicing existing split systems is not prohibited by this point; Article 13 service restrictions are separate records.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024 (EUR-Lex consolidation, with corrigenda markers C2 and C3); the authentic Official Journal text and any later amendments or corrigenda are not archived and stay unknown. Check gas classification (Annex I, II, VI) and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and split-system definitions and the point 9 heading; added the footnote 1 split classification, the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, the Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) definition, the earlier 9(b) and 9(c) steps and the separate Article 13(19) commissioning rule."]}
```

## lk-d89a8541-85ce-4798-be44-40a4ed608cc7

- inputSha256: `5c99500e22410425d92fb6eda33fef1993e7490bf8ad36065a83608e91b96eb6`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context), flemish-vlarel-2010/p-f7f08c3ed3758e785c6f3f9b (context), flemish-vlarel-2010/p-16e9d3ca9cba3292df37f583 (cited), flemish-vlarel-2010/p-ee93d5869b05ba42c4aeac54 (cited), flemish-vlarel-2010/p-8dd661c83759ed039a3bf548 (context), flemish-vlarel-2010/p-91d68568c345d21405d3046f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","kind":"obligation","title":"VLAREL art. 53/7, 5° to 9°, with annex 21 (wording from 26 November 2022 and 1 October 2019): a recognised refrigeration company shows its equipment on request, ensures that its refrigeration technicians have during recognition-bound work the needed equipment, including calibrated measuring equipment and at least the annex 21 minimum equipment per certificate category (manifold, refrigerant recovery unit, certified cylinders, two-stage vacuum pump, scale, electronic leak detector of at least 5 g/year sensitivity, and others), prevents or minimises leaks, arranges recycling, reclamation or destruction of gases, and informs its staff about new technologies and new relevant environmental legislation on refrigeration installations and heat pumps","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"manifold met soepele verbindingen | X | X | X"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"tweetrapsvacuümpomp | X | X"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"}],"actor":{"text":"A recognised refrigeration company (art. 6, 7°, b)).","evidenceIds":["e11"]},"action":{"text":"Show equipment on request; make sure each refrigeration technician has the needed equipment, instruments and materials during recognition-bound work, including calibrated measuring equipment and at least the annex 21 list; prevent or minimise leaks; arrange recycling, reclamation or destruction; inform staff about new technologies and relevant environmental legislation.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Annex 21 sets the minimum equipment per certificate category in a table (columns for categories I to IV), for example a manifold with flexible connections, a refrigerant recovery unit reaching 0.5 bar absolute, a two-stage vacuum pump and an electronic leak detector.","evidenceIds":["e6","e7","e8","e9"]}],"quantities":[{"text":"Leak detector sensitivity at least 5 g/year; scale reading accuracy at least 0.01 kg for cylinders holding less than 30 kg of refrigerant (0.1 kg from 30 kg; 0.3% from 300 kg).","evidenceIds":["e8","e10"]}],"limitations":["The annex 21 table is extracted as plain text with 'X' columns; which item applies to which category must be read from the original table layout, which the extraction may not keep exactly.","No frequency for informing staff is set.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006

- inputSha256: `fb318b7d1aca83cdd3276ece800fa268491619322a60a0807cfed0375c618373`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (cited), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-4c80839fd87006e9be3cee09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006","kind":"prohibition","title":"Placing on the market of chillers up to 12 kW containing any F-gas prohibited from 2032","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2032"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e8c5f27562e6df05f06534a0","quote":"Chillers die het volgende bevatten of nodig hebben voor hun werking:"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden"}],"actor":{"text":"Undertaking placing the chillers on the Union market (Article 3(6)), including an undertaking that imports them or uses manufactured equipment for its own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Do not place on the market, from 1 January 2032, chillers with a rated capacity of at most 12 kW that contain or rely for their functioning on fluorinated greenhouse gases, whatever their GWP (Article 11(1) with Annex IV point 7(c)).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"A chiller is a separate system whose main function is to cool a heat-transfer fluid (such as water, glycol, brine or CO2) for refrigeration, process, storage or comfort purposes (Article 3). Annex IV point 7 covers chillers containing or relying on the listed gases; point 7(c) applies to rated capacity of at most 12 kW (inclusive) and to any fluorinated greenhouse gas, with no GWP threshold.","evidenceIds":["e14","e13","e1"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 7(c) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2032. Before then, point 7(b) separately prohibits chillers of at most 12 kW with F-gases of GWP 150 or more from 1 January 2027 (not stated in this record); the 2032 step is not in force on 23 December 2026.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity at most 12 kW.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","No Article 11(5) implementing act exempting point 7(c) is in the saved sources; none is assumed. Implementing Regulation (EU) 2026/286 (semiconductor-manufacturing chillers) is listed in the project's acquisition list for points 7(b) and 7(d), not 7(c); it is not archived and stays unknown. Servicing existing chillers is not prohibited by this point.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024 (EUR-Lex consolidation, with corrigenda markers C2 and C3); the authentic Official Journal text and any later amendments or corrigenda are not archived and stay unknown. Check gas classification (Annex I, II, VI) and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and chiller definitions and the point 7 heading; added the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, the Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) definition, the earlier 7(b) step and the separate Article 13(19) commissioning rule."]}
```

## lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b

- inputSha256: `a31147968ddf9c5d811f4bacd240c3d5ff432122637129dbd7170639f4af3b81`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b","kind":"prohibition","title":"Placing on the market of other self-contained air conditioning and heat pumps (not chillers, not points 8(a) to 8(d)) with F-gases of GWP 150 or more prohibited from 2030","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2030"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een verhoging van de capaciteit van het product of de apparatuur;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas."},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW"}],"actor":{"text":"Person placing covered equipment on market","evidenceIds":["e1","e4"]},"action":{"text":"Article 11(1) prohibits, from the date in Annex IV, placing on the market the products and equipment listed there; Annex IV point 8(e) lists other self-contained air-conditioning equipment and heat pumps, other than chillers and other than equipment covered by points 8(a) to 8(d), containing F-gases with GWP of 150 or more.","evidenceIds":["e1","e4","e7"]},"conditions":[{"text":"Point 8 covers self-contained air-conditioning equipment and heat pumps excluding chillers. Point 8(e) ('andere ...') is read as the residual category of point 8: equipment covered by points 8(a) (movable plug-in room air conditioning), 8(b) and 8(c) (up to 12 kW) and 8(d) (above 12 kW but not above 50 kW) follows those points and their own dates.","evidenceIds":["e7","e1","e14","e15","e16"]},{"text":"Classification: Annex IV footnote (1) treats fixed heat pumps and double-duct air-conditioning equipment as \"split\" (point 9) and subjects them to the same requirements, so such equipment falls under point 9 rather than point 8(e).","evidenceIds":["e8"]}],"exceptions":[{"text":"Safety exception: where safety requirements on site preclude F-gases with GWP below 150, the GWP limit is 750.","evidenceIds":["e1","e2"]},{"text":"Military equipment is exempt from the Article 11(1) prohibition.","evidenceIds":["e4"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market, provided the repair or service does not lead to (a) an increase in the capacity of the product or equipment, (b) an increase in the quantity of F-gas in it, or (c) a change of F-gas type that increases the GWP of the gas used (Article 11(1), second subparagraph).","evidenceIds":["e5","e11","e12","e13"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements.","evidenceIds":["e6"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)). No implementing act exempting point 8(e) is in the saved sources; none is assumed.","evidenceIds":["e9","e10"]}],"timing":[{"text":"From 1 January 2030.","evidenceIds":["e3","e4"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","Verify the equipment category against points 8(a) to 8(d) and point 9, and subsequent amendments and corrigenda (not archived; unknown).","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-23: quoted the point 8 heading (chillers excluded) and stated the residual 8(e) scope against points 8(a) to 8(d); added Annex IV footnote (1), the Article 11(1) points a to c for repair parts, the Article 11(5) implementing-act route with Article 12(2) labelling and the separate Article 13(19) commissioning rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-361c3634d533370540abf974 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART 6.8.1.3. (vanaf 2016-09-05)
Voor niet-ingedeelde stationaire koelinstallaties gelden de voorwaarden, vermeld in artikel 5.16.3.3, § 3, 4°.
```

### flemish-vlarem-ii-1995 p-b9c4db29fbf26b73d8432dc2 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART 6.8.2.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL.
Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-a9cfcd2b9dbb68fb6ec57196 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART 6.8.3.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° terugwinning van gefluoreerde broeikasgassen.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat de werkzaamheden uitgevoerd worden onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen.
Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan hoogspanningsschakelaars.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
6.7.1.
6.7.1. (01/01/2013 - ...)
6.7.2.
6.7.2. (01/01/2013 - ...)
6.7.3.
6.7.3. (04/10/2014 - ...)
6.7.4.
6.7.4. (04/10/2014 - ...)
[HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (verv. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.0.
6.8.0. (05/09/2016 - ...)
6.8.1.
6.8.1. (05/09/2016 - ...)
6.8.2.
6.8.2. (03/05/2013 - ...)
6.8.3.
6.8.3. (03/05/2013 - ...)
[Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]
6.8.1.1.
6.8.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
6.8.1.2.
6.8.1.2. (26/11/2022 - ...)
6.8.1.3.
6.8.1.3. (05/09/2016 - ...)
[Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.2.1.
6.8.2.1. (05/09/2016 - ...)
[Afdeling 6.8.3. Niet-ingedeelde elektrische schakelinrichtingen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.3.1.
6.8.3.1. (05/09/2016 - ...)
[Afdeling 6.8.4. Niet-ingedeelde stationaire apparatuur die oplosmiddelen bevat (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.4.1.
6.8.4.1. (05/09/2016 - ...)
[Afdeling 6.8.5. Niet-ingedeelde klimaatregelingsapparatuur in bepaalde motorvoertuigen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.5.1.
6.8.5.1. (05/09/2016 - ...)
[Afdeling 6.8.6. Niet-ingedeelde koeleenheden op koelwagens en koelaanhangwagens (ing. BVR 16 december 2016, art. 13, I: 1 juli 2017)]
6.8.6.1.
6.8.6.1. (01/07/2017 - ...)
[HOOFDSTUK 6.9. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING (ing. BVR 20 november 2009, art.43)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fe63b1fb2b5080806ac03053 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
6.9.0.1.
6.9.0.1. (05/03/2010 - ...)
[Afdeling 6.9.1. Winning van grondwater en boringen (ing. BVR 20 november 2009, art. 43)]
6.9.1.1.
6.9.1.1. (06/10/2024 - ...)
6.9.1.1bis.
6.9.1.1bis. (01/10/2019 - ...)
6.9.1.1ter.
6.9.1.1ter. (01/10/2019 - ...)
6.9.1.1quater.
6.9.1.1quater. (06/10/2024 - ...)
6.9.1.2.
6.9.1.2. (05/03/2010 - ...)
6.9.1.3.
6.9.1.3. (06/10/2024 - ...)
6.9.1.4.
6.9.1.4. (08/04/2025 - ...)
Afdeling 6.9.2. lozing in grondwater van huishoudelijk afvalwater
6.9.2.1.
6.9.2.1. (06/10/2024 - ...)
```

### flemish-soil-decree-2006 p-c548b93771d98526c76d439c (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 3. De Vlaamse Regering stelt nadere regelen vast betreffende het beheer en de toegankelijkheid van de gemeentelijke inventaris. De Vlaamse Regering kan ook bepalen welke niet-risicogronden in de gemeentelijke inventaris worden opgenomen.
```

### flemish-soil-decree-2006 p-538201fd0ff013232e300e21 (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 1. Wie bodemverontreiniging heeft veroorzaakt, is aansprakelijk voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt.
```

### flemish-soil-decree-2006 p-00f315c45b74f019ecac6e33 (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 2. Als de emissie waardoor de bodemverontreiniging tot stand is gebracht afkomstig is van een inrichting of activiteit die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, is de exploitant van de inrichting of activiteit, vermeld in titel V, echter aansprakelijk.
```

### flemish-soil-decree-2006 p-935bc585d513ad41f4d0e95d (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 3. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 12, § 1 of § 2, kan oplopen op basis van voor dit decreet van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
In dit decreet wordt verstaan onder :
1° bodem : vaste deel van de aarde met inbegrip van het grondwater, en de andere bestanddelen en organismen die er zich in bevinden;
2° waterbodem : waterbodem, zoals gedefinieerd in het decreet van 18 juli 2003 betreffende het integraal waterbeleid;
3° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
4° bodemverontreiniging : aanwezigheid van stoffen of organismen, veroorzaakt door menselijke activiteiten, op of in de bodem of opstallen, die de kwaliteit van de bodem op rechtstreekse of onrechtstreekse wijze nadelig beïnvloeden of kunnen beïnvloeden;
5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu.
Bij de evaluatie van de ernst van de bodemverontreiniging wordt in concreto rekening gehouden met :
a) de kenmerken, functies, bestemmingen en eigenschappen van de bodem;
b) de aard en de concentratie van de verontreinigingsfactoren;
c) de mogelijkheid op verspreiding van de verontreinigingsfactoren;
6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;
7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;
8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;
9° grond : de bodem of de opstallen die zich op of in de bodem bevinden, met uitzondering van de opstallen die door de Vlaamse Regering worden bepaald;
10° verontreinigde gronden : gronden waar de bodemverontreiniging tot stand kwam en gronden waar de verontreinigende stoffen of organismen zich hebben verspreid of waar de bodemverontreiniging schadelijke gevolgen heeft;
11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;
12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;
13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;
14° risico-inrichtingen : fabrieken, werkplaatsen, opslagplaatsen, machines, installaties, toestellen en handelingen die een verhoogd risico op bodemverontreiniging kunnen inhouden en die voorkomen op een lijst die de Vlaamse Regering opstelt;
15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-soil-decree-2006 p-638906df8d1b006ada7e623b (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 5. De bepalingen van artikel 12, § 5, zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-cd3d670d7d2b5fc04d11d1c0 (cited by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 1. De aansprakelijkheid voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, het waterbodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt, wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995.
```

### flemish-soil-decree-2006 p-e39af1f37324af9f3400134b (context by lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360)

```text
§ 2. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 23, § 1 of § 2, kan oplopen op basis van de voor 29 oktober 1995 van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond, wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-935153af3461d9e9d7bda7d5 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
§ 3. Binnen een termijn van zestig dagen na de ontvangst van alle documenten, vermeld in § 2, spreekt de OVAM zich uit over het verzoek tot toepassing van de versnelde overdrachtsprocedure.
Als de OVAM zich niet binnen de termijn van zestig dagen heeft uitgesproken, kan de overdracht plaatsvinden, met behoud van de mogelijkheid om de andere bepalingen van dit decreet later toe te passen.
```

### flemish-soil-decree-2006 p-d76d07c7466737d8f38e671d (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
§ 4. Als uit het verslag van beschrijvend bodemonderzoek, uit het verslag van oriënterend en beschrijvend bodemonderzoek of uit het grondeninformatieregis-ter blijkt dat de grond is aangetast door een nieuwe bodemverontreinging die de bodemsaneringsnormen overschrijdt, door een ernstige historische bodemverontreiniging of door een gemengde bodemverontreiniging die de bodemsaneringsnormen overschrijdt dan wel een ernstige bodemverontreiniging vormt naargelang de toepasselijke regeling krachtens de bepalingen van artikel 27, kan de overdracht niet plaatsvinden vooraleer de verwerver :
1° jegens de OVAM de verbintenis heeft aangegaan om een bodemsaneringsproject op te stellen en de verdere bodemsanering en de eventuele nazorg uit te voeren;
2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de bodemsanering en de eventuele nazorg uit te voeren, moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 1°.
```

### flemish-soil-decree-2006 p-4354cc07d9f506ab2132af49 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
§ 5. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 3 beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-c5803b5221c7ce3804a8e1e8 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§3. Met behoud van de toepassing van artikel 110 zijn bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging.
```

### flemish-soil-decree-2006 p-aaa729f70ffdbec0071a2e19 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd.
```

### flemish-soil-decree-2006 p-0ebf46cecadaf3691d40b3e8 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. De overdrager of de gemandateerde of de verwerver of de persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren, meldt aan de OVAM zijn bedoeling om de versnelde overdrachtsprocedure toe te passen.
Zij voegen bij deze melding de volgende documenten :
1° het verslag van oriënterend en beschrijvend bodemonderzoek of het verslag van beschrijvend bodemonderzoek, voor zover de OVAM daarvan nog niet in het bezit is;
2° een kostenraming van de bodemsanering en de eventuele nazorg, opgemaakt door een bodemsa-neringsdeskundige;
3° ...
```

### flemish-vlarebo-2007 p-e6ba0f57b52d11631920c9c5 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
De vrijstelling van de saneringsplicht die krachtens artikel 145 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die in het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem.
```

### flemish-vlarebo-2007 p-3bee78df6ed9bf8b52ad72cb (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
De verplichtingen die krachtens artikel 102 tot en met 112 van het Bodemdecreet moeten worden vervuld voordat tot overdracht van een risicogrond kan worden overgegaan, kunnen worden overgenomen door de volgende personen :
1° de verwerver. In dat geval meldt de verwerver, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen;
2° een persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren. Die persoon meldt aan de OVAM dat hij gebruik wenst te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen. Hij voegt bij die melding een afschrift van die rechtsgeldige titel;
3° een derde. In dat geval melden de derde, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen.
De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde. In dat geval melden de verwerver en de overdrager of de derde dat ze met onderlinge toestemming gebruik wensen te maken van die mogelijkheid.
```

### flemish-vlarebo-2007 p-987cf6eaa684f45738283d65 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
De melding van sluiting van een risico-inrichting, vermeld in artikel 122, § 3, van het Bodemdecreet, moet bij brief worden gericht aan de OVAM.
De melding moet gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting. Het model van dat meldingsformulier wordt vastgesteld bij besluit van de minister en voorziet in ieder geval in de opvraging van de volgende gegevens :
1° de gegevens van de exploitant;
2° de gegevens van de persoon die de melding doet;
3° de identificatie van de grond waar de risico-inrichting gevestigd was;
4° de verwijzing naar het verslag van het laatst uitgevoerde oriënterend bodemonderzoek of oriënterend en beschrijvend bodemonderzoek;
5° de datum van de sluiting of voorgenomen sluiting van de risico-inrichting;
6° gegevens op basis waarvan kan worden bepaald of krachtens het Bodemdecreet voor de sluiting van de risico-inrichting geen nieuw oriënterend bodemonderzoek moet worden uitgevoerd;
7° het bewijs van lastgeving als de exploitant niet de melding doet.
```

### flemish-vlarebo-2007 p-3b651ae05f059a743c466d68 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is.
```

### flemish-vlarebo-2007 p-65e8bf9e35721e3e66d14632 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
In geval van openbare verkoop van een risicogrond waarbij de verwerver met toepassing van artikel 147 de uitvoering van de verplichtingen overneemt, kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld. Hetzelfde geldt voor de verplichtingen, vermeld in artikel 115, § 4, van het Bodemdecreet, in geval van openbare verkoop van een risicogrond door de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-101096c59b3923db0f05d1e8 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece, lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
Het verslag van het waterbodemonderzoek dat uitgevoerd is krachtens artikel 124, § 1, van het Bodemdecreet, wordt binnen een termijn van dertig dagen na het afsluiten ervan bij de OVAM ingediend.
```

### flemish-soil-decree-2006 p-afbbbca6a379b2bcccfa9445 (cited by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
§ 6. Artikel 105, § 3, en artikel 110, § 3, zijn van overeenkomstige toepassing op de vrijstelling van de saneringsplicht in de procedure van versnelde overdracht.
```

### flemish-soil-decree-2006 p-7e9c803f27d5726fe378b9f5 (context by lk-7f5e718f-635a-4544-9e64-ac9b3677aece)

```text
In geval van een vrijstelling van de onderzoeksplicht, vermeld in artikel 31, § 1, kan de OVAM beslissen om ambtshalve een oriënterend bodemonderzoek uit te voeren of de grond op te nemen in een site met het oog op de uitvoering van een siteonderzoek.
De vrijstelling van de bodemonderzoeksverplichting, vermeld in artikel 31, §1 en §2, die de eigenaar of de verwerver krachtens artikel 31, §3 of §4, heeft verkregen, vervalt van rechtswege voor de betrokken eigenaar of verwerver bij vast- stelling conform artikel 172 dat hij geen gevolg geeft aan het bevel van de OVAM, vermeld in artikel 171. In dat geval heeft de betrokken eigenaar of verwerver van rechtswege de verplichting om het oriënterend bodemonderzoek uit te voeren binnen de door OVAM bepaalde termijn.
```

### flemish-soil-decree-2006 p-c01d6016091cdbc09638f6c3 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Als de OVAM op basis van het oriënterend bodemonderzoek, vermeld in artikel 102, of het grondeninformatieregister van oordeel is dat er duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een ernstige historische bodemverontreiniging, kan de overdracht niet plaatsvinden voor de overdrager of, in voorkomend geval, de gemandateerde voor die bodemverontreiniging een beschrijvend bodemonderzoek heeft uitgevoerd en het verslag ervan aan de OVAM heeft bezorgd.
```

### flemish-soil-decree-2006 p-782098f44f9e4f28bf726989 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van oriënterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de grond is aangetast door een ernstige historische bodemverontreiniging, kan de overdracht niet plaatsvinden vooraleer de overdrager of in voorkomend geval de gemandateerde :
1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;
2° jegens OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;
3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de verdere bodemsanering en de eventuele nazorg uit te voeren moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 2°.
```

### flemish-soil-decree-2006 p-375d1fa3b9c06c13f44911e4 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§4. Met behoud van de toepassing van artikel 105 zijn de bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging.
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-soil-decree-2006 p-9d20fa8782c8bd5c6a173584 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling. Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-bcb362d4612071d6ae150623 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing.
Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing.
```

### flemish-soil-decree-2006 p-bacf8683910d5749eca62bf4 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
De OVAM kan een bodemverontreiniging kwalificeren als een vermengde bodemverontreiniging. De OVAM omschrijft de vermengde bodemverontreiniging en vermeldt de grond of gronden waar de vermengde bodemverontreiniging tot stand gekomen is.
Onder voorbehoud van andersluidende bepalingen in deze afdeling zijn de bepalingen van artikel 9 tot en met 11, artikel 13 tot en met 22, en artikel 24 tot en met 27 van toepassing op de vermengde bodemverontreiniging.
```

### flemish-soil-decree-2006 p-a31db5d01b7746f20ac2ad78 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§2. Paragraaf 1 is van overeenkomstige toepassing op de overdracht van risicogronden van de openbare centra voor maatschappelijk welzijn van de samengevoegde gemeenten aan het nieuwe openbaar centrum voor maatschappelijk welzijn van de nieuwe gemeente.
```

### flemish-soil-decree-2006 p-d96ad39b76af3009d5e3c281 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet tot stand gekomen op de over te dragen grond;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 2, eerste lid, of cumulatief aan de voorwaarden, vermeld in het tweede lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de betrokkene voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, § 1.
```

### flemish-soil-decree-2006 p-406a0ecbb067e42a2119058e (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-ef0a1ff512405e9cbd4fc1c5 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 109 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-6b82063272e8429464dca946 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
In de volgende gevallen moet voor een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek, een oriënterend bodemonderzoek worden uitgevoerd op initiatief en op kosten van de vereniging van mede-eigenaars voor 31 december 2014 :
1° voor de vestiging van de gedwongen mede-eigendom was een risico-inrichting gevestigd op de grond waarop de gedwongen mede-eigendom gevestigd is;
2° in de gemeenschappelijke delen was een risico-inrichting gevestigd die bestemd was ten behoeve van de gedwongen mede-eigendom.
Bij afwezigheid van een vereniging van mede-eigenaars wordt het oriënterend bodemonderzoek uitgevoerd op initiatief en op kosten van de mede-eigenaars.
```

### flemish-soil-decree-2006 p-1cc6f670adecf049a59f2ce5 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Risicogronden kunnen slechts overgedragen worden als er vooraf een orienterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd.
In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek. Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht.
De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd.
```

### flemish-soil-decree-2006 p-92dd74a43c0e9dfe587778da (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-2d8c64e199667b75fc2b93c9 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Als de OVAM op basis van het oriënterend bodemonderzoek, vermeld in artikel 102, of het grondeninformatieregister van oordeel is dat er duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, kan de overdracht niet plaatsvinden voor de overdrager of, in voorkomend geval, de gemandateerde voor die bodemverontreiniging een beschrijvend bodemonderzoek heeft uitgevoerd en het verslag ervan aan de OVAM heeft bezorgd.
```

### flemish-soil-decree-2006 p-46c7dcb6c51ce0a8740627f6 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van orienterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de bodemsaneringsnormen overschreden zijn, kan de overdracht niet plaatsvinden vooraleer de overdrager of desgevallend de gemandateerde :
1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;
2° jegens de OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;
3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de verdere bodemsanering en de eventuele nazorg uit te voeren moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 2°.
```

### flemish-soil-decree-2006 p-56ac02be5f2ddfd7f989d7f0 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 3. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst, zijn de bepalingen van dit artikel van overeenkomstige toepassing als er een ernstige bodemverontreiniging aanwezig is.
```

### flemish-soil-decree-2006 p-0a65ed5a9624097630a8dc00 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§4. De Vlaamse Regering kan nadere regels vaststellen over de wijze waarop de inhoud van de bodemverontreinigingsverkenner en de bodemverontreinigingsfiches wordt weergegeven.
```

### flemish-soil-decree-2006 p-f02d650f177625ccc07565eb (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 5. Artikel XX.113, tweede lid, van het Wetboek van economisch recht is niet van toepassing op de wettelijke hypotheek inzake de verschuldigde kosten van de ambtshalve uitvoering krachtens de bepalingen van dit decreet, waarvoor een beslissing door de OVAM genomen werd en waarvan de betekening aan de personen, vermeld in artikel 160, is gedaan voor het vonnis van faillietverklaring.
```

### flemish-soil-decree-2006 p-653956a194dfd0d17bd96fe9 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 2, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de eigenaar voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, § 1.
```

### flemish-soil-decree-2006 p-60b98cefc002b168be51130b (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-57b7c3e74700a3ce3dc6c76c (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden.
```

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
c) gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2032
►C3
d) gefluoreerde broeikasgassen met een GWP van 750 of meer, voor chillers met een nominale capaciteit van meer dan 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen. ◄
1 januari 2027
STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN
8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:
a) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst en die HFK’s met een GWP van 150 of meer bevat;
1 januari 2020
b) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
c) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen alternatieven voor gefluoreerde broeikasgassen kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2032
d) monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
e) andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750.
1 januari 2030
9) Split-klimaatregelingsapparatuur en warmtepompen (1):
a) Afzonderlijke splitsystemen die minder dan 3 kg van de in bijlage I opgenomen gefluoreerde broeikasgassen bevatten, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking;
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
b) Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
c) Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
d) Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2035
e) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
f) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2033
ANDERE PRODUCTEN EN APPARATUUR
10) Niet-ingesloten systemen voor directe verdamping die HFK’s en PFK’s als koelmiddelen bevatten.
4 juli 2007
11) Brandbeveiligingsapparatuur
a) die PFK’s bevat;
4 juli 2007
b) die HFK-23 bevat;
1 januari 2016
c) die andere in bijlage I opgenomen gefluoreerde broeikasgassen bevat of nodig heeft, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
12) Vensters voor particuliere woningen die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
13) Andere vensters die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2008
14) Schoeisel dat in bijlage I opgenomen gefluoreerde broeikasgassen bevat.
4 juli 2006
15) Banden die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
16) Ééncomponentschuimen die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen.
4 juli 2008
17) Schuimen:
a) Geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2020
b) Ander schuim dan geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevat, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2023
c) Soorten schuim die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen.
1 januari 2033
18) Aerosolen die in de handel worden gebracht om aan het grote publiek voor amusements- of decoratiedoeleinden te worden verkocht, zoals opgenomen in punt 40 van bijlage XVII bij Verordening (EG) nr. 1907/2006, en signaalhoornen die HFK’s met een GWP van 150 of meer bevatten.
4 juli 2009
19) Technische aerosolen:
```

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Artikel 12
Etikettering en product- en apparatuurinformatie
1.
▼C2
Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket. Dat geldt voor:
▼B
a)
koelingapparatuur;
b)
klimaatregelingsapparatuur;
c)
warmtepompen;
d)
brandbeveiligingsapparatuur;
e)
elektrische schakelinrichtingen;
f)
spuitbussen die gefluoreerde broeikasgassen bevatten, met inbegrip van doseerinhalatoren;
g)
alle houders van gefluoreerde broeikasgassen;
```

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
h)
oplosmiddelen op basis van gefluoreerde broeikasgassen, of
i)
organische rankinecycli.
2.
De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling, en er wordt op vermeld dat die producten of apparatuur uitsluitend mogen worden gebruikt voor het doel waarvoor een vrijstelling uit hoofde van dat artikel is verleend.
3.
Op het op grond van lid 1 vereiste etiket wordt:
a)
vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;
b)
de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;
c)
met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen.
Op het etiket wordt, voor zover van toepassing, vermeld:
a)
dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;
b)
dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt.
Wanneer producten of apparatuur zijn omgebouwd en de gefluoreerde broeikasgassen zijn gewijzigd, worden die producten of apparatuur opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in dit lid.
```

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
4.
Het op grond van lid 1 vereiste etiket is duidelijk leesbaar en onuitwisbaar, en is aangebracht:
a)
nabij de service-aansluitingen voor het vullen of terugwinnen van het gefluoreerde broeikasgas, of
b)
op het gedeelte van het product of de apparatuur dat het gefluoreerde broeikasgas bevat.
Het etiket is gesteld in de officiële talen van de lidstaat waarin het product of de apparatuur in de handel wordt gebracht, wordt aangeboden of wordt geleverd.
5.
Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld. Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat. Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld.
6.
Indien relevant worden nagevulde houders die gefluoreerde broeikasgassen bevatten opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in de eerste alinea van lid 3.
7.
Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled. In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld.
8.
Houders die voor vernietiging in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor vernietiging.
9.
Houders die voor rechtstreekse uitvoer bedoelde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor rechtstreekse uitvoer.
10.
Houders die voor gebruik in militaire apparatuur in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
11.
```

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
Houders die de in de bijlagen I en II vermelde gefluoreerde broeikasgassen die in de handel worden gebracht bevatten, worden aangeboden of worden geleverd voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders moeten worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
12.
Houders die voor gebruik als grondstof in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend als grondstof mag worden gebruikt.
13.
Houders die voor de vervaardiging van doseerinhalatoren voor de toediening van farmaceutische ingrediënten in de handel gebrachte, aangeboden of geleverde en in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
▼C1
14.
In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
▼B
Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1.
15.
In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is. Die veiligheidseisen of nationale veiligheidsnormen worden op het etiket vermeld. In de in de punten 19 en 21 van bijlage IV bedoelde gevallen moet op het etiket van het product of de apparatuur worden vermeld dat het product of de apparatuur alleen mag worden gebruikt indien dat volgens de op het etiket aangegeven medische toepassing vereist is.
16.
De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur.
Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen.
17.
De Commissie kan door middel van uitvoeringshandelingen de vorm van de in lid 1 en de leden 4 tot en met 15 van dit artikel bedoelde etiketten bepalen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
18.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de in de leden 4 tot en met 15 van dit artikel vastgestelde etiketteringsvoorschriften, indien zulks passend is in het licht van de commerciële of technologische ontwikkeling.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
Artikel 13
Regulering van het gebruik
1.
Het gebruik van SF6 bij het spuitgieten van magnesium en bij de recycling van spuit-gietlegeringen van magnesium is verboden.
2.
Het gebruik van SF6 voor het vullen van autobanden is verboden.
3.
Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur met een hoeveelheid koelmiddelvulling van 40 ton CO2-equivalent of meer is verboden. Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur is met ingang van 1 januari 2025 verboden.
De in de eerste alinea bedoelde verboden gelden niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C.
Tot 1 januari 2030 zijn de in de eerste alinea bedoelde verboden niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande koelingapparatuur, mits houders van die gassen overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van koelingapparatuur, mits zij uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of door de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
De in de eerste alinea bedoelde verboden zijn niet van toepassing op koelingapparatuur waarvoor een vrijstelling is toegekend overeenkomstig artikel 11, lid 5.
4.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden.
Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
```

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“aardopwarmingsvermogen” (global warming potential) of “GWP”: het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van koolstofdioxide (“CO2”), berekend in termen van het aardopwarmingsvermogen in een periode van 100 jaar, tenzij anders aangegeven, van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;
2)
“mengsel”: een stof die uit twee of meer stoffen is samengesteld, waarvan er ten minste één stof van de lijst van bijlage I, II of III is;
3)
“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
4)
“fluorkoolwaterstoffen” of “HFK’s”: de in deel 1 van bijlage I opgenomen stoffen of mengsels die een dergelijke stof bevatten;
5)
“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;
6)
“in de handel brengen”: de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;
7)
“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;
8)
“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;
9)
```

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;
10)
“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;
11)
“terugwinning”: het verzamelen en opslaan van gefluoreerde broeikasgassen uit houders, producten en apparatuur tijdens het onderhoud of de service of voorafgaand aan de verwijdering van de houders, producten of apparatuur;
12)
“recycling”: het hergebruik van een teruggewonnen gefluoreerd broeikasgas na een eenvoudig reinigingsproces, waaronder filteren en drogen;
13)
“regeneratie”: de opwerking van een teruggewonnen gefluoreerd broeikasgas zodat dat gas, gelet op het beoogde gebruik, aan een vergelijkbare prestatienorm voldoet als een nieuw geproduceerde stof, in regeneratie-installaties met een vergunning die over de passende apparatuur en procedures beschikken om de regeneratie van dergelijke stoffen mogelijk te maken en die het vereiste kwaliteitsniveau kunnen beoordelen en attesteren;
14)
“vernietiging”: het proces waarbij een gefluoreerd broeikasgas permanent en zo volledig mogelijk wordt omgezet of ontleed in één of meer stabiele stoffen die geen gefluoreerde broeikasgassen zijn;
15)
“buitengebruikstelling”: het permanent buiten werking of gebruik stellen van een product dat of apparatuur die gefluoreerde broeikasgassen bevat, met inbegrip van het definitieve stilleggen van een installatie;
16)
“reparatie”: het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
17)
“installatie”: het proces van samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, teneinde een systeem te monteren op de plaats waar het zal worden geëxploiteerd, waarbij gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
18)
“onderhoud of service”: alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend, gefluoreerde broeikasgassen aan het systeem worden toegevoegd, één of meer onderdelen van het circuit of de apparatuur worden verwijderd, twee of meer onderdelen van het circuit of de apparatuur opnieuw gemonteerd worden, alsook lekkages worden gerepareerd, of waarbij gefluoreerd broeikasgas wordt toegevoegd;
19)
```

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
“commercieel gebruik”: gebruik voor het opslaan, uitstallen of de distributie van producten in de detailhandel en catering die te koop zijn voor eindgebruikers;
30)
“brandbeveiligingsapparatuur”: de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen; dat omvat brandblussers;
31)
“organische rankinecyclus”: cyclus die condenseerbare stoffen bevat, waarbij warmte van een warmtebron wordt omgezet in kracht om elektrische of mechanische energie op te wekken;
32)
“militaire apparatuur”: voor specifiek militaire doeleinden bedoelde wapens, munitie en materieel die nodig zijn voor de bescherming van de wezenlijke veiligheidsbelangen van de lidstaten;
33)
“elektrische schakelinrichtingen”: schakeltoestellen en de combinatie van dergelijke toestellen, met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en omzetting van elektrische energie;
34)
“koelsysteem met centraal opgestelde compressoren”: systeem met twee of meer parallel werkende compressoren, die op een of meer gemeenschappelijke condensors en op een aantal koeltoestellen zoals vriestoonkasten, vrieskasten en diepvriezers, of gekoelde opslagruimten, zijn aangesloten;
35)
“primair koelmiddelcircuit van cascadesystemen”: het primair circuit van een indirect middentemperatuursysteem waarbij een combinatie van twee of meer afzonderlijke koelmiddelcircuits in serie verbonden zijn zodat het bovenste systeem de condensorwarmte van het onderste systeem absorbeert;
36)
“gebruik”: met betrekking tot gefluoreerde broeikasgassen, het gebruikmaken van die stoffen bij de productie, het onderhoud of de service, inclusief de navulling, van producten en apparatuur, of bij andere in deze verordening bedoelde activiteiten en processen;
37)
“vestiging binnen de Unie”: met betrekking tot een natuurlijke persoon, dat die persoon zijn of haar gewone verblijfplaats in de Unie heeft, en met betrekking tot een rechtspersoon, dat die in de Unie een vaste inrichting heeft zoals bedoeld in artikel 5, punt 32), van Verordening (EU) nr. 952/2013;
38)
“autonoom opererend”: een volledig in de fabriek gemaakt systeem dat in een passend geraamte of in een passende behuizing zit, in één geheel of in twee of meer delen wordt gefabriceerd en vervoerd, mogelijk afsluitkleppen bevat en waaraan ter plekke geen onderdelen die gas bevatten worden aangesloten;
39)
```

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
“splitsysteem”: een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;
40)
“klimaatregeling”: het proces waarbij lucht wordt behandeld om aan de eisen van een ruimte te voldoen door middel van de regeling van luchttemperatuur, -vochtigheid, -reinheid of -verdeling;
41)
“warmtepomp”: apparatuur die omgevingswarmte en/of restwarmte uit lucht-, water- of bodembronnen gebruikt om warmte of koelte te produceren, op basis van een of meerdere onderling verbonden onderdelen die een gesloten koelcircuit vormen waar een koelmiddel doorheen stroomt om warmte te onttrekken en vrij te geven;
42)
“veiligheidseisen”: voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden, onder meer wanneer een product dat of apparatuur die die stoffen bevat zich op een specifieke plaats van beoogd gebruik bevindt vanwege locatie- en toepassingsspecifieke kenmerken die zijn vastgesteld in:
a)
het recht van de Unie of het nationale recht, of
b)
een niet-juridisch bindende handeling met technische documentatie of normen die moeten worden toegepast om de veiligheid op de specifieke locatie te waarborgen, op voorwaarde dat die in overeenstemming zijn met het toepasselijke Unie- of nationale recht;
43)
“koeling”: het proces waarbij de temperatuur van een product, stof, systeem of ander voorwerp wordt gehandhaafd of verlaagd;
44)
“chiller”: een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden;
45)
“schuimpaneel”: een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;
46)
“gelamineerde plaat”: een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof.
HOOFDSTUK II
```

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
1 januari 2022
c) die andere gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten.
1 januari 2025
4) Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
5) Koelingapparatuur, met uitzondering van chillers en apparatuur zoals bedoeld in de punten 4 en 6, die het volgende bevatten of die voor hun werking het volgende nodig hebben:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2025
c) gefluoreerde broeikasgassen met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2030
6) Koelingsystemen met centraal opgestelde compressoren voor commercieel gebruik met een nominale capaciteit van 40 kW of meer, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, met uitzondering van een primair koelmiddelcircuit van cascadesystemen waarin gefluoreerde broeikasgassen met een GWP van minder dan 1 500 mogen worden gebruikt.
1 januari 2022
STATIONAIRE CHILLERS
7) Chillers die het volgende bevatten of nodig hebben voor hun werking:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 150 of meer, voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
```

### eu-f-gas-regulation-2024-573 p-a78c1685ac2239c6e6427d12 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
a) die HFK’s bevatten met een GWP van 150 of meer, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen of indien die voor medische toepassingen worden gebruikt;
1 januari 2018
b) die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen of indien die voor medische toepassingen worden gebruikt.
1 januari 2030
20) Producten voor persoonlijke verzorging (bijv. mousse, crèmes, schuim, vloeistoffen of sprays) die gefluoreerde broeikasgassen bevatten.
1 januari 2025
21) Apparatuur voor het koelen van de huid die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat of nodig heeft voor haar werking, behalve indien die voor medische toepassingen wordt gebruikt.
1 januari 2025
(1)
Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen.
Punt 1 is van toepassing op niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast, en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
BIJLAGE V
Productierechten voor het in de handel brengen van fluorkoolwaterstoffen
De in artikel 14, lid 3, bedoelde productierechten voor fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalenten, voor elke producent worden als volgt berekend:
a)
voor de periode 1 januari 2025 tot 31 december 2028, 60 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
```

### eu-f-gas-regulation-2024-573 p-e518f234a01eae22fa00e0f9 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
b)
voor de periode 1 januari 2029 tot 31 december 2033, 30 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
c)
voor de periode 1 januari 2034 tot 31 december 2035, 20 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
d)
voor de periode 1 januari 2036 en daarna, 15 % van het jaargemiddelde van zijn productie in de periode 2011-2013.
BIJLAGE VI
Methode voor de berekening van het in artikel 3, lid 1, bedoelde GWP van een mengsel
Het GWP van een mengsel wordt berekend als een gewogen gemiddelde, afgeleid van de som van de massafracties van de individuele stoffen vermenigvuldigd met het GWP ervan, tenzij anders is aangegeven, met inbegrip van stoffen die geen gefluoreerde broeikasgassen zijn.
Σ (stof X % × GWP) + (stof Y % × GWP) + … (stof N % × GWP), waarbij % de gewichtsbijdrage is met een tolerantie in gewicht van +/- 1 %.
Bijvoorbeeld: toepassing van de formule op een gasmengsel bestaande uit 60 % dimethylether, 10 % HKF-152a en 30 % isobutaan:
Σ (60 % × 1) + (10 % × 124) + (30 % × 0)
Totaal GWP = 13,0
Het GWP van de volgende niet-gefluoreerde stoffen wordt gebruikt om het GWP van mengsels te berekenen. Voor andere stoffen die niet in deze bijlage zijn opgenomen, is de standaardwaarde 0 van toepassing. Alleen emissieve componenten die in grote lijnen dezelfde functie vervullen, zijn relevant voor de berekening van het GWP.
Stof
GWP 100 (1)
Triviale naam
Industriële benaming
Molecuulformule
methaan
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (cited by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (cited by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (context by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
ART. 54. (vanaf 2022-11-26)
```

### flemish-vlarel-2010 p-f7f08c3ed3758e785c6f3f9b (context by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
4) energetische aspecten van koeltechniek:
- invloed van verschillende parameters;
- met betrekking tot de verschillende onderdelen van een koelinstallatie;
- met betrekking tot de werking en regeling van een koelinstallatie;
- energiebesparing bij koelinstallaties;
- soorten koelafgiftesystemen en hun invloed op het energieverbruik;
- met betrekking tot directe en indirecte koelsystemen;
- met betrekking tot warmtepompen;
5) soorten, opbouw, werking en regeling van luchtbehandelingssystemen en hun invloed op het energieverbruik;
6) warmteafgiftesystemen: soorten warmteafgiftesystemen en hun invloed op het energieverbruik;
c) module 3: het correct uitvoeren van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM.
2° De bijscholing met het bijhorende examen van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), bestaat uit minstens 6 uren. De bijscholing bestaat uit een herhaling van de belangrijkste aspecten, vermeld in punt 1°, rekening houdend met de evolutie van de regelgeving en de technieken, en eventuele wijzigingen in de uitvoering van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel Il van het VLAREM.
BIJLAGE 16. (vanaf 2019-10-01)
Inhoud van de algemene opleiding en bijscholing, vermeld in artikel 25/3, 1°, b), en artikel 53/6, 2° en 3°
De programma's van de algemene opleiding en bijscholing beantwoorden ten minste aan de volgende voorwaarden:
1° ze zijn zo opgevat dat ze de kandidaat in staat stellen de nodige kennis en bekwaamheid te verwerven voor het vervullen van het geheel van de decretale en reglementaire taken;
2° ze omvatten ten minste:
- 16 uur theoretisch onderricht en 8 uur praktisch onderricht voor de algemene opleiding;
- 4 uur theoretisch onderricht en 4 uur praktisch onderricht voor een bijscholing.
In de algemene opleiding komen, als dat relevant is, de volgende onderwerpen aan bod:
```

### flemish-vlarel-2010 p-16e9d3ca9cba3292df37f583 (cited by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
1° wetgeving:
a) titel Il van het VLAREM met betrekking tot de werken, vermeld in artikel 6, 7°, a), van het VLAREL;
b) het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en de uitvoeringsbesluiten ervan met betrekking tot de werken, vermeld in artikel 6, 7°, a) van het VLAREL;
c) VLAREL met betrekking tot boorbedrijven;
2° de verschillende boortechnieken;
3° de bediening en werking van de machines;
4° (hydro)geologie;
5° geotechniek;
6° de monsternames;
7° de afwerking van pomp- en peilputten en boringen;
8° het buiten gebruik stellen van pomp- en peilputten en boringen;
9° het boorverslag;
10° informatiebronnen.
De bijscholing bestaat uit een herhaling van de belangrijkste aspecten van de algemene opleiding, rekening houdend met de evolutie van de regelgeving en de technieken, en de disciplines waarvoor het boorbedrijf erkend is.
BIJLAGE 21 (vanaf 2019-10-01)
Minimale technische uitrusting als vermeld in artikel 53/7, 6°
| cat. I | cat. II | cat. III | cat. IV
manifold met soepele verbindingen | X | X | X
recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X
koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X
```

### flemish-vlarel-2010 p-ee93d5869b05ba42c4aeac54 (cited by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
tweetrapsvacuümpomp | X | X
weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X
vacuümmeter | X | X
elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X
zeepoplossing of een vergelijkbaar product | X | X
cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X
digitale thermometer met contactsonde of infraroodthermometer | X | X
hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X
elektrische multimeter | X | X
ampèremeter | X | X
BIJLAGE 24 (vanaf 2019-10-01)
Bijlage 24. Lijst met minimumgegevens van het certificaat als vermeld in artikel 53/9, 3°
1° de naam, het adres, het telefoonnummer en het e-mailadres van de keuringsinstelling;
2° het erkenningsnummer dat is toegekend door de Vlaamse overheid aan de keuringsinstelling;
3° het logo van de keuringsinstelling;
4° de naam van het koeltechnisch bedrijf;
5° de rechtsvorm van het bedrijf;
6° het adres van de maatschappelijke zetel van het bedrijf;
7° de voor- en achternaam en de handtekening van de directeur van de keuringsinstelling;
8° het certificaat- en erkenningsnummer die toegekend worden aan het bedrijf en de aanvangsdatum van de erkenning;
```

### flemish-vlarel-2010 p-8dd661c83759ed039a3bf548 (context by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
9° de activiteiten die de houder mag verrichten.
```

### flemish-vlarel-2010 p-91d68568c345d21405d3046f (context by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
```

### eu-f-gas-regulation-2024-573 p-4c80839fd87006e9be3cee09 (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
(3)
WMO et al. (2018). Scientific Assessment of Ozone Depletion.
(4)
REACH registration dossier. https://echa.europa.eu/registration-dossier/-/registered-dossier/10075/5/1
BIJLAGE IV
In artikel 11, lid 1, bedoelde verbodsbepalingen inzake het in de handel brengen
Producten en apparatuur
Ingangsdatum verbod
1) Niet-hervulbare containers voor in bijlage I opgenomen gefluoreerde broeikasgassen, leeg, gedeeltelijk of volledig gevuld, die worden gebruikt voor de service, het onderhoud of het vullen van koeling-, klimaatregelings- of warmtepompapparatuur, brandbeveiligingssystemen of elektrische schakelinstallaties, of als oplosmiddelen.
4 juli 2007
STATIONAIRE KOELING
2) Huishoudelijke koelkasten en diepvriezers:
a) die HFK’s met een GWP van 150 of meer bevatten;
1 januari 2015
b) die soorten schuim met gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2026
3) Koelkasten en diepvriezers voor commercieel gebruik (autonoom opererende apparatuur):
a) die HFK’s met een GWP van 2 500 of meer bevatten.
1 januari 2020
b) die HFK’s met een GWP van 150 of meer bevatten.
```


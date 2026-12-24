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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 }
]
```

## lk-17dafe54-91e7-4bfd-a923-c98085dd6e06

- inputSha256: `c6e7bc99de1609c0ceb1a696ed2494d658f4a7c361d45ea757fee18fd25e3c1a`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-1e042a3fb934e2d5665145cc (context), royal-decree-2007-12-27-gazette/p-4c9f2d89aa0822ffe7376690 (cited), royal-decree-2007-12-27-gazette/p-1970196a4b92568123f0d381 (cited), royal-decree-2007-12-27-gazette/p-b4b412cdf72881d38420fedd (cited), royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), royal-decree-2007-12-27-gazette/p-36eec66f7039f2e84b3645d6 (context), royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (cited), royal-decree-2007-12-27-gazette/p-7c945e4f62eed0315ba621c9 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17dafe54-91e7-4bfd-a923-c98085dd6e06","kind":"obligation","title":"Historical (repealed from 1 September 2012): royal decree of 27 December 2007 (as first published), arts. 2 § 5 and 3: application for registration via an enterprise counter, except that until the end of the quarter in which the central automated platform became operational applications were filed directly with the competent or central registration commission (art. 32); non-resident applicants had to elect a Belgian domicile, unless they had mandated an enterprise counter, and apply to the central registration commission","actor":{"text":"Entrepreneur applying for registration; specifically an applicant without domicile, registered office, principal establishment or seat of management in Belgium.","evidenceIds":["e1","e3"]},"action":{"text":"Under arts. 2 § 5 and 3, until their repeal: had to submit the registration application through an enterprise counter (guichet d'entreprises / ondernemingsloket) via the central automated platform to the competent registration commission; a non-resident applicant had to elect domicile in Belgium unless it had mandated an enterprise counter, and had to apply to the president of the central registration commission.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Election of domicile was not required where the applicant had mandated an enterprise counter for the formalities; without prejudice to the Act of 5 March 2002 on posted workers.","evidenceIds":["e2"]},{"text":"Transitional derogation (art. 32): by derogation from art. 3 § 1 and § 2, second paragraph, entrepreneurs had to file registration applications directly with the competent registration commission or with the central registration commission until the last day of the quarter in which the central automated platform referred to in that provision became operational. The date on which the platform became operational is not in the archived text.","evidenceIds":["e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"The decree entered into force on 1 January 2008 (art. 43), apart from the provisions listed below.","evidenceIds":["e15"]},{"text":"Article 2 § 5, the last paragraph of article 3 and article 9 § 1 last paragraph applied only to applications submitted from the creation of the central registration commission.","evidenceIds":["e7","e8"]}],"limitations":["LR5 improvement 2026-12-10: added the transitional derogation of art. 32 (passage p-630755c4783a8d3868fec2d9, gazette pages 66288-66289), quoted from the French column, and the general entry into force of 1 January 2008 (art. 43); the limitation that art. 32 was not reviewed was replaced. The rule remains historical: the registration articles were later repealed (see the cross-checks below).","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Contractor registration (enregistrement / registratie) was abolished: the royal decree of 3 August 2012 (withholding-registration-royal-decree-2012-08-03, arts. 1 and 2) repealed arts. 1 to 18 of this decree from 1 September 2012. This proposition describes the text as first published only.","Art. 32 (direct filing with the registration commissions until the central automated platform was operational) is now stated as an exception; art. 33 and the other transitional provisions were not reviewed here. The report to the King expected enterprise counters to intervene only from 1 January 2009.","Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived.","Cross-check 2026-12-08: the consolidated copy still shows the transitional art. 32 on direct filing with the registration commissions (p-51f7cd8e1176127c7ea6cd78), but arts. 2 and 3 now concern the meat sector (p-01d0268de2b5560e05ca3ee9, p-5e7b6fdc69fb80c7804dd495), so the application rules described here survive only in the gazette copy."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-4c9f2d89aa0822ffe7376690","quote":"§ 5. Le demandeur qui n’a pas en Belgique son domicile, son siège"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-4c9f2d89aa0822ffe7376690","quote":"d’administration, doit élire domicile en Belgique pour autant qu’il n’ait"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1970196a4b92568123f0d381","quote":"Pour être enregistré comme entrepreneur, une demande"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1970196a4b92568123f0d381","quote":"doit être introduite par un guichet d’entreprises visé à l’article 2, 7°,"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1970196a4b92568123f0d381","quote":"de la plate-forme automatisée centrale, auprès d’une commission"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"doit être adressée au président de la commission d’enregistrement"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"la date de la création de la commission centrale d’enregistrement visée"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-630755c4783a8d3868fec2d9","quote":"Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa,"},{"id":"e10","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-630755c4783a8d3868fec2d9","quote":"les entrepreneurs doivent remettre les demandes d’enregistrement"},{"id":"e11","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-630755c4783a8d3868fec2d9","quote":"directement à la commission d’enregistrement compétente ou à la"},{"id":"e12","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-630755c4783a8d3868fec2d9","quote":"commission centrale d’enregistrement jusqu’au dernier jour du trimes-"},{"id":"e13","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-630755c4783a8d3868fec2d9","quote":"tre durant lequel la plate-forme centrale automatisée mentionnée dans"},{"id":"e14","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-630755c4783a8d3868fec2d9","quote":"cette disposition sera devenue opérationnelle."},{"id":"e15","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à"},{"id":"e16","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007"},{"id":"e17","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Art. 2. Treden in werking op 1 september 2012 :"}],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e15"],"note":"Art. 43 of the decree as published: in force on 1 January 2008, except art. 2 § 5 and the last paragraph of art. 3, which apply only to applications submitted from the creation of the central registration commission."},"applicationUntil":{"status":"KNOWN","value":"2012-09-01","evidenceIds":["e16","e17"],"note":"Exclusive: arts. 2 and 3 were repealed by the royal decree of 3 August 2012, art. 1, in force on 1 September 2012 (art. 2); the last day is 31 August 2012."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"HISTORICAL","reason":"Arts. 2 and 3 were repealed by the royal decree of 3 August 2012, art. 1, from 1 September 2012, together with the other articles on the registration of contractors; the arts. 2 and 3 restored later contain different rules (meat sector)."}}
```

## lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e

- inputSha256: `6ac0c9775e57ab8a8982594358e37dbc22e32f4748e4870da0b62b0120779ee9`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-462b5b246adc111b2f362f4f (context), royal-decree-2014-02-11/p-ee15cf39e84629e515719c78 (cited), royal-decree-2014-02-11/p-71cb68001458447a03c3279a (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-273e8ffee38d7aad92867bb5 (cited), cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e","kind":"obligation","title":"Royal decree 11 February 2014 art. 2: requirements for the on-site registration device","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"De elektronische aanwezigheidsregistratie kan worden uitgevoerd via meerdere interactieve elektronische applicaties die door voornoemde Rijksdienst ter beschikking worden gesteld."},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e7","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e8","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-273e8ffee38d7aad92867bb5","quote":"Art. 4. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e14","sourceId":"royal-decree-2014-02-11","passageId":"p-ee15cf39e84629e515719c78","quote":"De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van de aanwezigheid van een bepaalde persoon op de arbeidsplaats."}],"actor":{"text":"On-site presence registration device.","evidenceIds":["e1"]},"action":{"text":"Must transmit data online electronically, communicate only through a channel secured by RSZ or FOD ICT identification and authentication, and guarantee non-falsification of data and security of collected information; registration may be done through several interactive applications made available by RSZ.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"The device may be linked to a geolocation system (permissive, not required).","evidenceIds":["e2"]},{"text":"Data that can be stored temporarily in the device are no proof that a person's presence on the workplace was correctly registered.","evidenceIds":["e14"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own, similarly worded requirements for the device (art. 4). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e9","e10","e11","e12","e13","e8","e7"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The amending royal decree of 16 September 2026 (royal-decree-2026-09-16, in force 1 January 2027) amends arts. 1, 4, 7, 8, 9 and 11, repeals art. 10 and does not amend art. 2; it removes anticipatory registration and makes RSZ's receipt timestamp the registration time. From the same date the Welfare Act, as amended by the Programme Act of 30 May 2026, requires registration of arrival and departure. Verify the version in force for each date.","Geolocation here is optional for the device; Flie's no-continuous-tracking constraint is unaffected. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2551526e-3b3f-4686-8dfe-486144fecdae

- inputSha256: `05975479fc3c41cce40f76ab281a05b3d8898f3a4ba416036f0642feb5a5760c`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-66c5e3de4728d1292c11773a (context), social-penal-code-2010/p-621a99075fc591780ef6e9cc (cited), social-penal-code-2010/p-b1d77c0e52bdc7abce03cc72 (cited), social-penal-code-2010/p-1c642a0746a68a49f06dbb14 (cited), social-penal-code-2010/p-003709fc1eb89b6a2cc393ee (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (cited), welfare-act-1996/p-08e7192b9c52777d0f568d10 (cited), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (cited), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (cited), programme-act-2026/p-06a50aa47a73d628a4081a40 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-7afb3b54ec56f29da1ac85f2 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-fce0ffc083ee50d5236494c6 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-47238a5ef17df6a6de24514b (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-4507aefd9b2661495eef0229 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-91c7af8b7b9eb5b1af06f69c (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (context), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2551526e-3b3f-4686-8dfe-486144fecdae","kind":"prohibition","title":"Social Penal Code, article 132: infringements on temporary or mobile construction sites (level 3, level 4 with harm)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"Art. 132.[1 Tijdelijke of mobiele bouwplaatsen - de verwezenlijking van het bouwwerk"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"Met een sanctie van niveau 3 wordt bestraft :"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"3° de aannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de artikelen 15, 20,"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"4° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31 van voormelde"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"6° de aannemer, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op de artikelen 26, 28,"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"7° de onderaannemer, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op de artikelen 27,"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"10° de aannemer en onderaannemer, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op de"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"artikelen 31ter, 31quater, § 1, tweede tot vierde lid en § 2, 31quinquies en 31sexies, § 2, tweede en derde lid en §"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"11° de werkgever, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd op artikel 31sexies, § 2,"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"Voor de inbreuken bedoeld in het eerste lid, 9°, 10° en 11°, wordt de geldboete vermenigvuldigd met het aantal"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"(1)<W 2016-02-29/09, art. 23, 017; Inwerkingtreding : 01-05-2016>"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-621a99075fc591780ef6e9cc","quote":"1° de opdrachtgever, de bouwdirectie belast met de uitvoering of de bouwdirectie belast met de controle op de"},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"9° de bouwdirectie belast met de uitvoering, zijn aangestelde of zijn lasthebber die een inbreuk heeft gepleegd"},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"8° de zelfstandige die inbreuk heeft gepleegd op artikel 28, tweede lid, van voormelde wet van 4 augustus"},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"12° de persoon die belast is met het uitvoeren van de opdrachten van coördinator inzake veiligheid en"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"op de artikelen 31ter, 31quater, § 1, eerste lid en § 2, en 31sexies, § 2, tweede en derde lid en § 3, van"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-b1d77c0e52bdc7abce03cc72","quote":"eerste en derde lid, en § 3, van voormelde wet van 4 augustus 1996 en de uitvoeringsbesluiten ervan;"},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-1c642a0746a68a49f06dbb14","quote":"arbeidsongeval tot gevolg hebben gehad voor een werknemer."},{"id":"e21","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, "},{"id":"e22","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;"},{"id":"e23","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet"},{"id":"e24","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank."},{"id":"e25","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren."},{"id":"e26","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat."},{"id":"e27","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"(3)<W 2026-05-30/01, art. 126, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e28","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e29","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"in het eerste lid worden de woorden \"onmiddellijk worden\" ingevoegd tussen de woorden \"geregistreerd en\" en de woorden \"doorgestuurd naar\";"},{"id":"e30","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;"},{"id":"e31","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\";"},{"id":"e32","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven."},{"id":"e33","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e34","sourceId":"programme-act-2026","passageId":"p-b279b0d240c651b857093dd1","quote":"Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden \"en dagelijks registreert op de bouwplaats\" vervangen door de woorden \"op de bouwplaats registreert bij elke aankomst en elk vertrek\"."},{"id":"e35","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e36","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e37","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"anticipatieve registratie uit te sluiten.1"},{"id":"e38","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-47238a5ef17df6a6de24514b","quote":"Deze maatregel hangt samen met de wijzigingen die worden aangebracht in de wet van 4 augustus 1996 ‘betreffende"},{"id":"e39","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-4507aefd9b2661495eef0229","quote":"datum in werking te laten treden als de bepalingen van hoofdstuk 1 van titel 6 van de voormelde,"},{"id":"e40","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op :"},{"id":"e41","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;"},{"id":"e42","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering."},{"id":"e43","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e44","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"elke plaats waar de werken bedoeld in artikel 30bis"},{"id":"e45","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e46","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e47","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e48","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"(3)<W 2026-05-30/01, art. 125, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e49","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e50","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e51","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e52","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e53","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e54","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"Art. 124. In artikel 31ter, "},{"id":"e55","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"c) het lid wordt aangevuld met de bepaling onder 7"},{"id":"e56","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"\"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.\";"},{"id":"e57","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"het tweede lid wordt opgeheven."},{"id":"e58","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"het derde lid wordt vervangen als volgt:"},{"id":"e59","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 2 wordt aangevuld met een lid, luidende als volgt:"},{"id":"e60","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"het eerste lid wordt vervangen als volgt:"},{"id":"e61","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e62","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e63","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e64","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e65","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"Principals, the project supervisor charged with execution or with control of execution (bouwdirectie), contractors, subcontractors, employers, self-employed persons and safety and health coordinators on temporary or mobile construction sites, with their appointees or agents where the item names them.","evidenceIds":["e1","e14","e3","e4","e5","e6","e16","e17"]},"action":{"text":"Are punished with a level 3 sanction for infringing listed provisions of the welfare legislation on temporary or mobile construction sites, by role (for example contractors under articles 15, 20 and others, employers under article 31, subcontractors under article 27 and others).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Items 9°, 10° and 11° cover the project supervisor charged with execution (articles 31ter, 31quater § 1 first paragraph and § 2, and 31sexies § 2 second and third paragraphs and § 3), contractors and subcontractors (articles 31ter, 31quater § 1 second to fourth paragraphs and § 2, 31quinquies and 31sexies § 2 second and third paragraphs and § 3) and employers (article 31sexies § 2 first and third paragraphs and § 3) of the Act of 4 August 1996 and its implementing decrees (the attendance registration provisions, summarised here from Justel's consolidated Welfare Act, which already shows the wording that applies from 1 January 2027, see the timing claims: article 31ter requires the presence of every natural person of article 31bis, § 1, first paragraph, on a temporary or mobile construction site (as limited by the scope condition below) to be registered by an electronic attendance registration system or an equivalent automatic method, and from 1 January 2027 the data recorded include the time of each arrival and of each departure and the identification number of the notification of works (§ 2, first paragraph, 6° and 7°); article 31quater, § 1 makes the project supervisor charged with execution provide the system and contractors and subcontractors use it and pass it on, and § 2, as replaced from 1 January 2027, makes those persons of § 1 responsible for the delivery, placement and proper working of the registration device on the site; article 31quinquies makes each contractor and subcontractor ensure its data are actually and correctly registered and sent at once to the database and, from 1 January 2027, take the necessary measures so that every person entering the site on its behalf can register before entering or leaving it; article 31sexies, § 2 makes the employer responsible for delivering to its workers a registration means compatible with the device used on the site, and the project supervisor charged with execution, contractor or subcontractor engaging a self-employed person responsible for delivering one to that person, but from 1 January 2027, where the registration means used on the site is the social security online application, every person presenting on the site must, in derogation from the preceding paragraphs, have a registration means of their own; each person's own duty to register on arrival is article 31sexies, § 1, which items 9° to 11° do not cite and article 132/1 sanctions, see lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8); for these three items the fine is multiplied by the number of persons involved in the infringement.","evidenceIds":["e15","e18","e7","e8","e9","e19","e10","e21","e22","e51","e52","e23","e47","e24","e50","e26","e49","e25"]},{"text":"Scope of the registration provisions to which items 9° to 11° refer (arts. 31bis to 31septies of the Welfare Act; items 1° to 8° and 12° of article 132 do not depend on it): they apply only to the persons listed in article 31bis, § 1, first paragraph (employers and persons treated as employers acting as contractor or subcontractor, their workers, self-employed contractors and subcontractors, the project supervisors for design, execution and control of execution, and the two safety and health coordinators), and only on temporary or mobile construction sites where works are carried out whose total amount excluding VAT is equal to or higher than EUR 500,000 (article 31bis, § 2); 'site' means any place where the works of article 30bis, § 1, 1°, a) of the Act of 27 June 1969 are carried out, and the King may change the amount. For this section the contractor who must make the declaration under article 30bis of that Act is treated as the project supervisor charged with execution (article 31bis, § 1, last paragraph).","evidenceIds":["e40","e41","e42","e43","e44","e45"]},{"text":"The infringements are level 4 when they caused damage to health or an accident at work for a worker; the court may also impose the penalties of articles 106 and 107.","evidenceIds":["e11","e20","e12"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the registration provisions to which items 9° to 11° refer (section 4 of chapter V of the Welfare Act) do not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under those items; items 1° to 8° and 12° are not affected.","evidenceIds":["e61","e62","e63","e64","e65"]}],"timing":[{"text":"Article 132 in this wording was introduced by the Act of 29 February 2016, in force 1 May 2016 (later amendments to items not mapped).","evidenceIds":["e13"]},{"text":"The Welfare Act provisions to which items 9° to 11° refer change on 1 January 2027, through section 1 (articles 124 to 129) of chapter 1 of title 6 of the Programme Act of 30 May 2026. Article 124 replaces items 5° and 6° of article 31ter, § 2, first paragraph (6°: the time of registration of each arrival on and each departure from the site) and adds a 7° (the identification number of the notification of works). Article 125 replaces the first paragraph of article 31quater, § 2 (\"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats\": the persons of § 1 are responsible for the delivery, placement and proper working of the registration device on the site) and repeals its second paragraph. Article 126 inserts \"onmiddellijk worden\" (sent at once) in the first paragraph of article 31quinquies and replaces its third paragraph (each contractor and subcontractor takes the measures so that every person entering the site on its behalf can register before entering or leaving it). Article 127 deletes \"en dagelijks\" (and daily) from article 31sexies, § 1 and adds \"bij elke aankomst en vertrek\" (at each arrival and departure) to it, adds to § 2 a paragraph under which, where the registration means used on the site is the social security online application, every person presenting on the site must, in derogation from the preceding paragraphs, have a registration means of their own, and repeals § 3. Article 129 of that Act leaves the date to the King, at the latest 1 January 2027; article 8 of the royal decree of 16 September 2026 sets 1 January 2027 for chapter 1 of title 6 of the Programme Act, and the Justel footnotes in the consolidated Welfare Act give the same date. Until then the duty in article 31sexies, § 1 reads immediately and daily. In the Social Penal Code that Programme Act amends article 132/1 only (its article 130); it does not amend article 132, whose items 9° to 11° keep their reference to article 31sexies, § 3.","evidenceIds":["e54","e55","e51","e52","e53","e60","e56","e57","e47","e48","e29","e58","e50","e27","e30","e31","e59","e49","e32","e28","e33","e35","e36","e34"]},{"text":"The Council of State's opinion 79.084/16 of 15 April 2026 on the draft of that royal decree (an advisory opinion, not law) describes the draft as excluding anticipatory registration, links it to the amendments of the Welfare Act and the Social Penal Code in the programme bill, and records that the decree was meant to enter into force on the same date as chapter 1 of title 6 of the Programme Act.","evidenceIds":["e37","e38","e39"]}],"quantities":[{"text":"EUR 500,000 excluding VAT: total amount of the works from which the registration provisions of articles 31bis to 31septies apply to a site; the figure carries the Justel amendment note of the royal decree of 15 February 2016, in force 1 March 2016. The King may change it.","evidenceIds":["e43","e45","e46"]}],"limitations":["Research package rq-028dcef24a3f53846f5953bb70773305 (p-621a99075fc591780ef6e9cc). Context passages outside the package: p-1c642a0746a68a49f06dbb14, p-b1d77c0e52bdc7abce03cc72.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","9 December 2026 follow-up: the link between articles 31ter to 31sexies of the Welfare Act and the attendance registration duty is now quoted from the saved Welfare Act (welfare-act-1996), no longer taken from the integration register. Existing proposition lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8 covers article 132/1. Flie relevance: Flie must never claim an official registration it has not positively confirmed.","9 December 2026, later saved texts: the Council of State's opinion 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15; not law) was read, together with the saved Programme Act of 30 May 2026 (programme-act-2026, arts. 124 to 131) and the royal decree of 16 September 2026 (checkinatwork-amendment-royal-decree-2026-09-16). The quotes e24 and e25 from the consolidated Welfare Act carry amendment marker [3], which belongs to changes in force from 1 January 2027; the first condition was reworded to say so. Two points are recorded and not resolved here. First, article 127, 2° of the Programme Act adds \"bij elke aankomst en vertrek\" to article 31sexies, § 1, but Justel's consolidated text of that paragraph shows only the deletion (\"[3 ...]3\") and not the added words; the Act is the legal instrument, the consolidation an editorial text. Second, from 1 January 2027 items 9° to 11° of article 132 still name article 31sexies, § 3, which is then repealed; what § 3 contained is not shown in the saved consolidation, and whether article 132 has been adapted by a text published after the saved Code (amendments up to 1 June 2026) was not established. The opinion cites the programme bill by its draft article numbers (120 to 127), which differ from the numbers of the Act (124 to 131). The scope and threshold of article 31bis were re-read in the LR5 improvement of 2026-12-10 (see the scope condition).","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","LR5 improvement 2026-12-10: added the scope of the Welfare Act section on attendance registration from the saved Welfare Act (art. 31bis, passage p-d03fc06e3dd6188a0260f476): the listed persons, the EUR 500,000 excluding VAT threshold per site and the equation of the contractor making the art. 30bis declaration with the execution management; the first condition now refers to the persons of art. 31bis, § 1. Whether the amount of EUR 500,000 was changed by a later royal decree after the saved consolidation was not checked. The reviewers' minor point on art. 31sexies § 1 (sanctioned by art. 132/1, lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8, not by art. 132) and on the 2027 third paragraph of art. 31quinquies is left open.","LR5 improvement 2026-12-15: the 2027 timing claim and the first condition now cover all changes of section 1 of chapter 1 of title 6 of the Programme Act of 30 May 2026 to provisions items 9° to 11° cite, read in the saved Act (arts. 124 to 127) and the consolidated Welfare Act: the new data items of art. 31ter, § 2 (art. 124), the responsibility of the persons of art. 31quater, § 1 for delivery, placement and proper working of the registration device and the repeal of the second paragraph of § 2 (art. 125), the replaced third paragraph of art. 31quinquies (art. 126, 2°) and the new last paragraph of art. 31sexies, § 2 on the social security online application, which derogates from the employer's and contractor's duty to supply the registration means (art. 127, 3°). The consolidated Welfare Act shows these new paragraphs; the wording of art. 31quater, § 2 before 2027 is not shown in the saved consolidation and is not summarised. The condition now also says that art. 31sexies, § 1 is not cited by items 9° to 11°, settling the minor point left open on 2026-12-10.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b

- inputSha256: `74c1f341a9020d24d3c2c110eb995695f53354c4b673cc08dd50a586b448ec86`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-d5e8e6aa417cb84dcd45ee53 (context), royal-decree-2007-12-27-gazette/p-085febe83d7b63c5528017cd (cited), royal-decree-2007-12-27-gazette/p-3c85a0304bc33e64fc0911be (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b","kind":"exception","title":"Historical (contractor registration abolished from 1 September 2012): royal decree 27 December 2007 art. 36: registration applications and deregistration requests pending on 1 January 2008 continued under the 1998 rules, unless the new rules were more favourable","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-085febe83d7b63c5528017cd","quote":"Art. 36. Tenzij de nieuwe regels voordeliger zijn voor de betrokken"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-085febe83d7b63c5528017cd","quote":"aannemer, worden de aanvragen tot registratie en de verzoekschriften"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-085febe83d7b63c5528017cd","quote":"volgens de regels die zijn opgenomen in het koninklijk besluit van"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-085febe83d7b63c5528017cd","quote":"tot schrapping waarover op de datum van inwerkingtreding van dit"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-085febe83d7b63c5528017cd","quote":"besluit nog geen definitieve beslissing is getroffen, verder behandeld"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-085febe83d7b63c5528017cd","quote":"26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Dit besluit treedt in werking op 1 januari 2008 met"},{"id":"e8","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007"},{"id":"e9","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Art. 2. Treden in werking op 1 september 2012 :"}],"actor":{"text":"Contractor with a registration application or deregistration request not finally decided on the decree's entry into force (1 January 2008).","evidenceIds":["e2","e4","e5","e7"]},"action":{"text":"The file continued under the rules of the royal decree of 26 December 1998.","evidenceIds":["e2","e5","e3","e6"]},"exceptions":[{"text":"Unless the new rules were more favourable to the contractor.","evidenceIds":["e1"]}],"timing":[{"text":"The decree entered into force on 1 January 2008 (art. 43). Arts. 1 to 18 of the decree, which contained the rules on registration, were repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2); art. 36 itself was not among the repealed articles.","evidenceIds":["e7","e8","e9"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The repeal is taken from the archived royal decree of 3 August 2012 (withholding-registration-royal-decree-2012-08-03, arts. 1 and 2) and the archived consolidated text (royal-decree-2007-12-27).","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012; that decree repealed arts. 1 to 18, and arts. 1 to 3 were later restored with another content. Historical context only; do not build a registration check on it.","Transitional and historical. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Art. 36 still stands unchanged in the consolidated text (royal-decree-2007-12-27, passage p-5edf25e72d2970eb0f0c7669), but it is spent: the registration articles it serves are repealed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e7"],"note":"Art. 43 of the decree as published: in force on 1 January 2008 (the exclusions listed there do not concern art. 36)."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 36 is not repealed in the archived consolidated text. It lost its object at the latest when the registration of contractors ended on 1 September 2012 (royal decree of 3 August 2012, arts. 1 and 2); the date on which the last file under the 1998 rules was closed is not in the archive."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"HISTORICAL","reason":"Transitional rule for registration files pending on 1 January 2008. The articles on the registration of contractors were repealed by the royal decree of 3 August 2012, art. 1, from 1 September 2012; art. 36 is not formally repealed but has no object left."}}
```

## lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd

- inputSha256: `2e1a7bea55e04b318d4a0499e02a8683381d6eebbdf5b9a7fb0fe8c565c156cf`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (context), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context), sunday-work-distribution-royal-decree-1987-12-03/p-65e47cfa2a861006a01cfa35 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-05d1359daafc6e0b4957deeb (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 2: workers may work the whole Sunday in listed shops, such as butchers, bakeries and food shops with fewer than five workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :\n- de beenhouwerijen, de bakkerijen en de banketbakkerijen;\n- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;\n- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.\n(- de dagbladondernemingen;\n- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;\n- de winkels van genees- en heelkundige toestellen;\n- de tabakswinkels;\n- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"<KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"},{"id":"e5","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-65e47cfa2a861006a01cfa35","quote":"Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employers under the five joint committees listed in art. 1, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e7"]},"action":{"text":"May employ workers the whole Sunday in the shops and activities listed in art. 2.","evidenceIds":["e2"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Listed: butchers, bakeries and pastry shops; food shops employing fewer than five workers per shop when the derogation is used; fairs, exhibitions, museums, markets, parades and sports events, if the work is done outside the premises of the undertaking and their annexes; newspaper undertakings; retailers of motor fuel or oil, only for sales staff; shops for medical and surgical devices; tobacco shops; and shops for natural flowers.","evidenceIds":["e2"]}],"exceptions":[{"text":"The decree derogates from the Sunday-work ban of art. 11 of the Labour Act. Section 1 of chapter III, which holds that ban and arts. 13 and 14 on which the decree is based, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]}],"timing":[{"text":"The decree is in force from 15 December 1987.","evidenceIds":["e3"]},{"text":"The items from newspaper undertakings to flower shops were added by the royal decree of 18 May 1989, in force 11 June 1989.","evidenceIds":["e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","The preamble cites Labour Act arts. 13 and 14, § 1 together without saying which article each provision implements.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2).","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record. The right to catch-up rest after Sunday work under arts. 12 to 15 of the Labour Act (art. 16) is in lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2)."}]}
```

## lk-4954f3a4-6923-4429-90c3-ab96391da3b5

- inputSha256: `c77a4658a9fd247adfc61ea3b873c819e46c1a8601f32fe3518a90cd0b1cbe7a`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-afa8aedf26663a8db348c936 (context), royal-decree-2007-12-27/p-d07bbd445e2ccfcaf7eae58f (cited), royal-decree-2007-12-27/p-91cc5fa85dbcef46cd323464 (cited), royal-decree-2007-12-27/p-a58ee9a241d0e336461f9c4d (cited), royal-decree-2007-12-27/p-eba5bf61355d7d25f421031b (cited), royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27/p-a6ed944058d8be9e80fc7d9b (context), royal-decree-2007-12-27/p-0daa2fb36853f22c49081309 (cited), royal-decree-2007-12-27/p-9c6eb27dab8ed6bcdf683428 (context), royal-decree-2019-12-20/p-4de17cb490e0127e42e9d742 (context), royal-decree-2019-12-20/p-af8bff68b67868049df102cc (cited), royal-decree-2019-12-20/p-65560a534edf8d1cedc2ab6d (context), royal-decree-2019-12-20/p-527b6e3115979ecdcfa1eef4 (context), royal-decree-2019-12-20/p-f7c3a3bb004328cfc277118c (cited), royal-decree-2019-12-20/p-44a91f0fc1ef827b9c0f6dc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4954f3a4-6923-4429-90c3-ab96391da3b5","kind":"amendment","title":"Historical (repealed from 1 January 2020): royal decree of 27 December 2007, articles 20-22 (arts. 207 to 209 KB/WIB 92): modalities for the art. 403 WIB 92 withholding","actor":{"text":"Person required to withhold under former article 403 of the Income Tax Code 1992, and the contractor whose claim was withheld.","evidenceIds":["e1","e5"]},"action":{"text":"Replaced KB/WIB 92 articles 207 to 209: the withheld amount was to be paid to the designated receiver at the same time as the payment to the contractor, only by deposit or transfer, with the contractor's name, address and enterprise number, the mention 'Art. 403 WIB 92' and the invoice date and number, sending the receiver a copy of the invoices; the article 403, § 5 certificate was valid for twenty days; the contractor could request a refund of the excess once its arrears were fully paid.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Payment over at the same time as payment to the contractor; certificate valid twenty days after issue; excess refunded at the latest within two months of a regular refund request.","evidenceIds":["e2","e4","e6"]},{"text":"In force from 1 January 2008 (art. 43). Arts. 207 to 209 KB/WIB 92 were repealed by the royal decree of 20 December 2019, art. 18, from 1 January 2020 (art. 22); the last day of application is 31 December 2019.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"Certificate validity: twenty days. Refund deadline: two months.","evidenceIds":["e4","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026. The authentic publication and the French text were not checked. The three articles no longer apply (see the timing and the validity dates).","Historical: these are amending provisions quoting replacement text for KB/WIB 92 arts. 207 to 209. Cross-check 2026-12-08: royal-decree-2019-12-20 art. 18 (p-af8bff68b67868049df102cc) repeals KB/WIB 92 arts. 207 to 209 from 1 January 2020 (art. 22), and its arts. 4, 5 and 6 (p-acdb6aca85fc273087f0f1d7, p-dbdfa269947dca0a504f4077, p-f5c373016690ee52151dbea2) keep the same rules for recovery code art. 55: payment at the same time as the payment to the contractor, a twenty-day certificate and a refund within two months. Differences: the 2019 text pays to the financial account of the FPS Finance collection and recovery receiver (not a designated receiver's postal account), the transfer states the enterprise number, invoice amount and date and the contractor's name (no 'Art. 403 WIB 92' mention), and the refund covers all fiscal and non-fiscal debts. Do not use the 2007 text as current law."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-d07bbd445e2ccfcaf7eae58f","quote":"Art. 20. Artikel 207, KB/WIB 92, vervangen door het koninklijk besluit van 26 december 1998, wordt vervangen"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-d07bbd445e2ccfcaf7eae58f","quote":"De betaling van het ingehouden bedrag moet worden verricht op hetzelfde tijdstip als de betaling aan de\naannemer en uitsluitend door storting of overschrijving op de postrekening van de aangewezen ontvanger."},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-d07bbd445e2ccfcaf7eae58f","quote":"Op het stortings- of overschrijvingsbewijs moet naast de naam, het adres en het ondernemingsnummer van de\nin het vorig lid bedoelde aannemer, de vermelding \"Art. 403 WIB 92\", voorkomen, zomede de datum en het\nnummer van de factuur waarop de betaling betrekking heeft."},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-91cc5fa85dbcef46cd323464","quote":"\" Art. 208. Het in artikel 403, § 5, tweede lid bedoelde attest is geldig gedurende twintig dagen volgend op de"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-a58ee9a241d0e336461f9c4d","quote":"\" Art. 209. § 1. De persoon op wiens schuldvordering het gestorte bedrag werd ingehouden kan, wanneer zijn\nachterstallige belastingen volledig zijn aangezuiverd, bij de in artikel 207 bedoelde ontvanger een aanvraag om\nteruggaaf van het overschot van de gedane stortingen indienen."},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-eba5bf61355d7d25f421031b","quote":"§ 2. Het in § 1 bedoelde overschot wordt ten spoedigste en uiterlijk binnen een termijn van twee maanden te"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-0daa2fb36853f22c49081309","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008 met uitsluiting van"},{"id":"e8","sourceId":"royal-decree-2019-12-20","passageId":"p-af8bff68b67868049df102cc","quote":"De artikelen 207 tot 209 van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 worden opgeheven."},{"id":"e9","sourceId":"royal-decree-2019-12-20","passageId":"p-f7c3a3bb004328cfc277118c","quote":"Dit besluit treedt in werking op 1 januari 2020."}],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e7"],"note":"Art. 43: in force on 1 January 2008 (the exclusions listed there do not concern arts. 20 to 22)."},"applicationUntil":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e8","e9"],"note":"Exclusive: arts. 207 to 209 KB/WIB 92 were repealed by the royal decree of 20 December 2019, art. 18, in force on 1 January 2020 (art. 22); the last day is 31 December 2019."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"HISTORICAL","reason":"Arts. 207 to 209 KB/WIB 92, which these articles replaced, were repealed by the royal decree of 20 December 2019, art. 18, from 1 January 2020. The payment, the certificate and the refund are now governed by arts. 4, 5 and 6 of that decree (payment lk-c72a7d90-6745-4c83-a9c3-2003abb2a8d7, refund lk-b0ce378a-fcee-42ec-80e2-80a47157d01c)."}}
```

## lk-4b84b0ee-711f-4b89-ab06-e85701bca69e

- inputSha256: `936bdb45aba563539cca73ba59c99b3a056cedb919e00c5ef0a1fced8c2dde1f`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (cited), royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-753b96d5b3f9cbd9643a5bc0 (context), rsz-checkinatwork-portal/p-19b0e84c73ac8d4022de7e96 (cited), rsz-checkinatwork-portal/p-b76fdde6bb1541011120d141 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (cited), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), workinginbelgium-check-in-and-out-at-work/p-3259d9da7471d04c34726735 (context), workinginbelgium-check-in-and-out-at-work/p-19ea28f96f39d33b06db5f21 (cited), workinginbelgium-check-in-and-out-at-work/p-b3e24de8eb5b6e2dfc374232 (context), rsz-checkinatwork-citizen-page/p-ad97fcbfa2f55608dff50c1c (context), rsz-checkinatwork-citizen-page/p-22cb915a9a953b7386582051 (cited), rsz-checkinatwork-citizen-page/p-e1f0fa84afac9dfbc80deeb9 (context), rsz-checkinatwork-webservice-page/p-9a8ae36cbd7843f7ebfd437e (context), rsz-checkinatwork-webservice-page/p-1e9cba2ca1270dc53463effc (cited), rsz-checkinatwork-webservice-page/p-476d8af9648181a65eddddf6 (cited), rsz-checkinatwork-webservice-page/p-b98d0f43702bce13aae722c8 (cited), rsz-checkinatwork-webservice-page/p-b9be1eb694a99ac4497683a7 (context), rsz-checkinatwork-webservice-page/p-2ce8f03f46273a548ff430e0 (cited), rsz-checkinatwork-webservice-page/p-e1fd0ac09dc92f6b98f96248 (context), rsz-checkinatwork-rest-user-guide-1-4/p-e443d6b05121348681387164 (context), rsz-checkinatwork-rest-user-guide-1-4/p-f2d5dd83c742baa894a3013d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-c1ece5c8a28d3fb7504db1c8 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4b84b0ee-711f-4b89-ab06-e85701bca69e","kind":"obligation","title":"Royal decree 11 February 2014 art. 9: registration by another method uses an RSZ electronic interface","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"onder de verantwoordelijkheid van de gebruiker ervan"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-cc87c613fed49858e80450a0","quote":"via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten"},{"id":"e4","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-4ee23068a98e01805696b683","quote":"Art. 5. In artikel 9 van hetzelfde besluit worden de woorden \"hetzij onmiddellijk hetzij anticipatief\" vervangen door het woord \"onmiddellijk\"."},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-19b0e84c73ac8d4022de7e96","quote":"Checkinatwork - registreren via gateway"},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt."},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e10","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work."},{"id":"e11","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je kunt je aanwezigheid op twee manieren registreren."},{"id":"e12","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je gaat naar de eigen app van je werkgever, waar je je"},{"id":"e13","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je krijgt van je werkgever een QR-code of een weblink."},{"id":"e14","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je gaat zelf naar de onlinedienst Check in and out"},{"id":"e15","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"Je werkgever kan er ook voor kiezen om de registratie"},{"id":"e16","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"automatisch uit te voeren als je je registreert met je"},{"id":"e17","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-19ea28f96f39d33b06db5f21","quote":"alles over de aanwezigheidsregistratie met een smartphone of via een webservice"},{"id":"e18","sourceId":"rsz-checkinatwork-citizen-page","passageId":"p-22cb915a9a953b7386582051","quote":"Als je werkgever je aanwezigheidsregistratie via de webservice uitvoert, hoef je voor je registratie op Checkinatwork niets te doen."},{"id":"e19","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-1e9cba2ca1270dc53463effc","quote":"registreren uw medewerkers zich met een badge, track and trace, of een andere toepassing."},{"id":"e20","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-476d8af9648181a65eddddf6","quote":"Registreer uw onderneming op dit portaal en stel een Hoofdtoegangsbeheerder aan."},{"id":"e21","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-476d8af9648181a65eddddf6","quote":"Configureer het REST-kanaal in Chaman."},{"id":"e22","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-476d8af9648181a65eddddf6","quote":"Vraag een toegangstoken aan."},{"id":"e23","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-2ce8f03f46273a548ff430e0","quote":"Productie https://services.socialsecurity.be/REST/presenceRegistration/v1"},{"id":"e24","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"De aanwezigheden moeten onmiddellijk en ter plaatse"},{"id":"e25","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-2ce8f03f46273a548ff430e0","quote":"De RSZ kent geen certificering toe aan de oplossingen van uw softwareleverancier"},{"id":"e26","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-2ce8f03f46273a548ff430e0","quote":"u niet vrijstelt van de aansprakelijkheid die voortvloeit uit de toepassing van de wet."},{"id":"e27","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-f2d5dd83c742baa894a3013d","quote":"via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand"},{"id":"e28","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-f2d5dd83c742baa894a3013d","quote":"het aanmaken van een webserviceaccount in Channel Management."},{"id":"e29","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-4717a5e587848c87d19fb144","quote":"Zekerheid te verzenden, volstaat het certificaat van de softwareleverancier."},{"id":"e30","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-4717a5e587848c87d19fb144","quote":"opmerkingen aanbiedt, moet het certificaat van de klant worden gebruikt."},{"id":"e31","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"Met de REST-webservice van Check in and out at work integreert u het beheer van de aanwezigheden gemakkelijk in uw bestaande systeem."},{"id":"e32","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-c1ece5c8a28d3fb7504db1c8","quote":"de aanwezigheden van hun werkers in Check in and out at work kunnen registreren, en"},{"id":"e33","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"}],"actor":{"text":"User registering presence by a method other than the on-site device.","evidenceIds":["e2"]},"action":{"text":"Use the electronic interface provided by RSZ, allowing immediate or anticipatory registration (until 31 December 2026) or immediate registration only (from 1 January 2027), under the user's responsibility.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Devices outside the workplace must meet the same functional, technical and security requirements as the on-site device and means of arts. 2 and 3.","evidenceIds":["e3"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): the portal offers registration in Checkinatwork directly and through a gateway, names Check in and out at work as RSZ's online service for the IN and OUT registrations, and says that from 1 April 2027 works in immovable property can no longer be registered in Check in at work; more information is to follow on the Check in and out at work portal page.","evidenceIds":["e7","e8","e9","e10"]},{"text":"RSZ guidance for Check in and out at work from 1 April 2027 (leaflet, INSTRUCTION, not law): a person registers in one of two ways: with a smartphone, through the employer's own app, through a QR code or web link from the employer that opens Check in and out at work, or by going to Check in and out at work directly; or with a badge or another means of the employer, where the employer may choose to perform the registration automatically. The Working in Belgium page refers to registration with a smartphone or through a webservice; RSZ's Checkinatwork citizen page describes the current webservice route, where the employer's system sends the data automatically to the social security database.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"RSZ guidance (webservice page and REST user guide 1.4; technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law): where an employer uses RSZ's webservice as transmission channel, its staff register with a badge, track and trace or another application; the employer registers on the social security portal and appoints a main access manager, configures the REST channel in Chaman, requests an access token and uses it for the calls to REST/presenceRegistration/v1 (simulation and production endpoints); presences must be registered immediately and on site; a software supplier's certificate suffices to send registrations, but reading them back requires the client's own certificate; RSZ does not certify suppliers' software, and using a supplier does not relieve the employer of its liability under the law.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e9"]}],"timing":[{"text":"From 1 January 2027 the words \"hetzij onmiddellijk hetzij anticipatief\" are replaced by \"onmiddellijk\" (royal decree of 16 September 2026, arts. 5 and 8); the interface requirement and the device condition are not amended.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Partly answered by guidance only: RSZ's leaflet (rsz-ciao-leaflet-construction) and the Working in Belgium page name the routes for Check in and out at work (employer app or webservice, QR code or web link, the service itself, badge or other means). RSZ's webservice page and REST user guide 1.4 (guidance, not law) now document the Check in and out at work REST webservice and the data of an IN and an OUT message (the same fields; only the type differs). Neither text names art. 9, the Checkinatwork gateway or a date, so whether the old Checkinatwork gateway is closed or kept until 31 March 2027 stays open. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","Relevant to an integration such as Checkinatwork via RSZ's interface; Flie submits nothing official without the authorised route. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 127, 3°, adds to art. 31sexies, § 2, that where the registration means used on the site is the online application of social security, each person presenting at the site must have their own registration means; art. 126 requires immediate sending to the database. The Act does not describe the electronic interface or the gateway, so that open point stays open. Consistent with the claims; claims unchanged.","Follow-up 2026-12-10: the webservice page (rsz-checkinatwork-webservice-page) and REST user guide 1.4 (rsz-checkinatwork-rest-user-guide-1-4), RSZ guidance, not law, now describe the interface of Check in and out at work for an employer's own system: REST presenceRegistration/v1 over a Chaman REST channel with an access token. They concern that service, not the current Checkinatwork service, so they do not describe the interface used for works in immovable property before RSZ's announced start of 1 April 2027. A condition was added. They do not say whether it replaces the existing Checkinatwork gateway, and they do not refer to art. 9. Preparatory note: the bill's explanatory memorandum (doc 56-1378/001, on Welfare Act art. 31quater) says registration can no longer be made from another place, while art. 9, as amended, keeps the condition on devices outside the workplace; recorded, not resolved."]}
```

## lk-57eb9e5f-8aba-4471-a767-051a1448963e

- inputSha256: `c255314fa0769f7efadbeeec44275b3662dd403b566e29bbc95c8f46b53c5203`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57eb9e5f-8aba-4471-a767-051a1448963e","kind":"amendment","title":"Registered data on construction sites: time of each arrival and departure, enterprise number of self-employed and helpers, declaration-of-works number (Programme Act 2026, art. 124)","actor":{"text":"The registration of presence on temporary or mobile construction sites under art. 31ter, § 2, first paragraph, of the Welfare Act of 4 August 1996 (Title 6, chapter 1: mandatory registration on temporary or mobile construction sites).","evidenceIds":["e1","e2"]},"action":{"text":"Art. 124 replaces 5° (for a self-employed person or helper: the enterprise number of his enterprise or of the enterprise he helps) and 6° (the time of registration of each arrival on and each departure from the site), and adds 7° (the identification number of the declaration of works under art. 30 of the royal decree of 27 December 2007).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Scope of the section: it applies to temporary or mobile construction sites where works are carried out whose total amount excluding VAT is equal to or higher than EUR 500,000 (Welfare Act art. 31bis § 2).","evidenceIds":["e9"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Art. 124 applies from 1 January 2027: the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act into force on that date, within the Act's limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ guidance (not law) says the registration obligation takes effect only on 1 April 2027.","evidenceIds":["e6","e7","e5","e8"]}],"quantities":[{"text":"EUR 500,000 excluding VAT, boundary included ('gelijk is aan of hoger is dan').","evidenceIds":["e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows the amending wording only, not the consolidated Welfare Act of 4 August 1996 or Social Penal Code; read the consolidated articles before relying on the resulting text.","Art. 129 (and art. 131 for the Social Penal Code) leaves commencement to a date set by the King and at the latest 1 January 2027. Cross-check 2026-12-08: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0, Belgian Official Gazette of 25 September 2026) puts chapter 1 of title 6 of the Programme Act of 30 May 2026 and that royal decree in force on 1 January 2027, which matches the 'at the latest 1 January 2027' of arts. 129 and 131; the archived consolidated welfare-act-1996 (arts. 31ter to 31septies annotations) and the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) also show 1 January 2027. The welfare-act-1996 Justel text is updated only to 1 June 2026 (passage p-39fcd8bccb18fe1c8f5a7e0f), before the royal decree of 16 September 2026, so its 'Inwerkingtreding : 01-01-2027' annotations can only reflect the long-stop date 'uiterlijk op 1 januari 2027' of Programme Act 2026 arts. 129 and 131 (passages p-47597634d45b168bbc6e784a, p-06a50aa47a73d628a4081a40) and are not independent confirmation; the legal basis for 1 January 2027 is royal-decree-2026-09-16 art. 8 together with those long-stop dates. The same royal decree (arts. 2 to 7, e.g. passages p-6300bf80eed500424e7432b0 and p-c60d4822b09911c814937dc7) removes anticipatory registration from royal-decree-2014-02-11 and makes the RSZ receipt timestamp the registration time. Cross-check 2026-12-08: RSZ's service date is now archived as rsz-checkinatwork-portal (passage p-acdc708404197f2bf4df9764, news item dated 30 July 2026; guidance, not law): citing Programme Act of 30 May 2026 arts. 124 to 131, it says the registration obligation will only take effect on 1 April 2027 and that from that date presence registration for works in immovable property can no longer be made in Check in at work. Contradiction: this RSZ guidance date (1 April 2027) differs from the legal commencement of 1 January 2027 in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131; guidance does not change a commencement set by law, and no archived legal text sets 1 April 2027. Treat the gap as unresolved between guidance and law. Current force not certified.","The other data items are not in this source. Cross-check 2026-12-08: welfare-act-1996 art. 31ter § 2 (passage p-fee3bfac3d569f2235fc79c7) shows 1° to 4° (identification of the person, site address or location, capacity, employer identification) together with the new 5° to 7°. Current force not certified.","When a declaration of works is required is not in this source. Cross-check 2026-12-08: social-security-act-1969 art. 30bis § 7 and § 9 (passages p-d256381376ae461ceb970f84, p-424476065e5497d5fae724d0) and royal-decree-2007-12-27 arts. 30 and 31 (passages p-9e18ba031018c4a426eeaef5, p-2846003fe10ab52a8ea7e457: identification number given by RSZ; exemption below EUR 30,000 without subcontractor and EUR 5,000 with one subcontractor) are archived. Current force not certified.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD; quotes keep the extracted characters.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act art. 124; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: the Justel copy checkinatwork-amendment-royal-decree-2026-09-16 (art. 2, passage p-c603c4996ac6e7824e269587; art. 4, passage p-f546d0b63c25d6d5a5e07ee9; art. 8, passage p-58a882a36626cf89fd8e3060; Justel gives entry into force on 1 January 2027) has the same wording as the Gazette copy royal-decree-2026-09-16 (passages p-6300bf80eed500424e7432b0 to p-234af3c95525b1b18e73b4d0). From 1 January 2027 it deletes anticipatory registration from royal-decree-2014-02-11 art. 4, repeals art. 10 (advance registration for up to 31 calendar days, cancellable until the end of the day), the last sentence of art. 7, 4° (days of actual presence for an advance registration) and art. 11, 5°, limits art. 9 to immediate registration, and replaces art. 8, 6° by one registration time: the moment the sent data are recorded in the database, timestamped by the RSZ on receipt. The archived royal-decree-2014-02-11 lists this decree among its amendments (passage p-5c8b0733cd9f1733d8c4d5b7, articles 1, 4 and 7 to 11) but its text, updated to 19 December 2022, still shows the pre-2027 wording (e.g. art. 10, passage p-0b0c73c734c4188d398d4119). Current force not certified.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; advisory opinion and guidance, not law): nar-advice-2465-attendance-registration (passages p-0cd5d89b427aa9ac3351b9ae and p-8945046442ec80d69e8d90cc) describes the draft as replacing art. 31ter § 2, first paragraph, 6° by 'the time of the registration of each arrival at and each departure from the site', the wording adopted in Programme Act 2026 art. 124. The Council stresses geolocation for safety and control and asks for solutions where sites are close together (passages p-d037e9c12335499c2a8986ae, p-ff8c879ceb6c69353102cf94); the RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells smartphone users to switch geolocation on. No archived law text lists geolocation among the registered data. Current force not certified.","Cross-check 2026-12-08 (round J; parliamentary procedure page, not law): chamber-dossier-56k1378-programme-act-2026 (passage p-906b1be9578167fef9fab092) records bill 56K1378 (Constitution art. 74, unicameral procedure) filed on 23 February 2026, adopted by the Chamber on 28 May 2026 (adopted text, document 042 of 28 May 2026, passage p-19a2df14c5e5976405af3aaf), an Act dated 30 May 2026 and a Belgian Official Gazette date of 1 June 2026 (no. 119). This matches the Justel header of programme-act-2026 (passage p-5769e094b53bee7945bbdfe1: published 1 June 2026, number 2026003986, page 29687). The social affairs committee handled bill arts. 52 to 84 and 97 to 137 (passages p-9aa7146a99408c269974a09f and p-385192dfefd72be062971740: report 56K1378025 of 20 March 2026 and supplementary report 56K1378039 of 27 May 2026), but the page does not say which bill articles became Programme Act arts. 124 to 131 and shows no sanction date; the numbering follows from the archived Chamber documents (see the lines of 9 and 10 December 2026). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d; the page carries news items dated 30 July and 23 October 2026) and rsz-ciao-who (passage p-ca7a5fa56c2b3d01fc9fceec) say that IN and OUT registration for works in immovable property (except cleaning activities) and deliveries of ready-mix concrete applies from 1 April 2027 at places with works of at least EUR 500,000 excluding VAT, citing the Programme Act of 30 May 2026, title 6, chapter 1, arts. 124 to 131; the employer page adds that an IN is registered on arrival and an OUT on leaving, that rest breaks need not be registered, and (passage p-0641e6d451465f0caf204963) that registration cannot be made in advance. rsz-catena-chain-declaration-faq (passage p-1955a1c739da6f80118266e8) also says the 'Catena' chain declaration and 'Check in and out at work' services are used for these works from 1 April 2027. Contradiction: the employer page still gives 1 April 2027 in a version that also carries a news item of 23 October 2026, after royal-decree-2026-09-16 was published (Belgian Official Gazette of 25 September 2026), and does not cite that decree, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Ready-mix concrete is not named in welfare-act-1996, programme-act-2026 or vat-royal-decree-1-art-20 (search for 'stortklaar beton' and 'beton'); welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476) defines the site by reference to the works of art. 30bis § 1, 1°, a) of the Act of 27 June 1969. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-catena-chain-declaration-faq (passage p-d18a234b5f012e7a559b194f) lets a declaring contractor list the subcontractors of a concrete plant approximately (known, potential or all subcontractors on an RSZ list) and says the declaration data will be crossed with the presence registrations in Checkinatwork to find who actually did the works; passage p-343c98d95556e67b58d27874 says only RSZ can change the client, the purpose of the works and the indicator 'subject to registration' on a declaration. These are service practices, not legal rules about the declaration-of-works number in art. 31ter § 2, 7°.","Cross-check 2026-12-09 (bill and committee report, not law; chamber-doc-56-1378-001-programme-act-bill passages p-a8a14273babcb505c25b2b92 to p-2581362294fd5a9cb9698cb4, chamber-doc-56-1378-024-report-social-affairs-arts-116-129 passage p-c12e24d6e0c8322a89a29c04): Programme Act arts. 124 to 131 were bill arts. 116 to 123 (arts. 120 to 127 in the committee text, document 028, according to council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-47238a5ef17df6a6de24514b). The Dutch bill wording equals the adopted wording and the committee adopted the articles in first reading without amendment.","Cross-check 2026-12-09 (Council of State advice and Justel annotation, not law; council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-4507aefd9b2661495eef0229, programme-act-2026-05-30-justel passage p-be6a3e9112b235e881d88834): the draft decree left its own commencement to the King 'at the latest 1 January 2027'; the Council advised that the decree should itself bring title 6, chapter 1 into force if that was intended, which royal-decree-2026-09-16 art. 8 does, and Justel lists that decree as bringing arts. 124 to 131 into force. This confirms the 1 January 2027 chain only: rsz-checkinatwork-citizen-page (passage p-52ae50679d4e47da7d307aef) repeats 1 April 2027, no archived legal text sets that date, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law): documents 028, 037 and 042 are archived. The committees' text of 24 March 2026 numbers these articles 120 to 127, e.g. 'Art. 120 (vroeger art. 116)' and 'Art. 127 (vroeger art. 123)' (chamber-doc-56-1378-028-programme-act passages p-ba78e2352a76c81c55d616b5, p-cb44ecb4c44de587c634eb50). The articles adopted by the plenary on 13 May 2026 number them 124 to 131, with art. 127 amending art. 31sexies and art. 131 'uiterlijk op 1 januari 2027' (chamber-doc-56-1378-037-programme-act passages p-914fac6da5567091655ebe45, p-bd0c073cea51febdf0b6e8d7, p-f887ed027998d82e15101e1b). The text adopted by the plenary on 28 May 2026 is declared the same as document 037 (chamber-doc-56-1378-042-programme-act passages p-e091353a0742cc48be5c0d4f, p-40b6675f27f00833f4424f83). These documents show the chain from bill to Act; they change no rule."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;"},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e6","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e7","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e8","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e6","e7","e5","e8"],"note":"Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Programme Act or royal decree; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-67be3567-b749-4481-b104-157b6a8b0aef

- inputSha256: `be38cacfb953b35cd2aa69c91e4ba6a2ff6836f7d00c7145f70fe74b53df98ea`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (cited), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context), sunday-work-distribution-royal-decree-1987-12-03/p-65e47cfa2a861006a01cfa35 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-05d1359daafc6e0b4957deeb (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67be3567-b749-4481-b104-157b6a8b0aef","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 3: for special and passing circumstances or an event, whole-day work on three Sundays a year and on three more under pay agreements, for volunteers only","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"Art. 3. (Omwille van bijzondere en voorbijgaande omstandigheden of ter gelegenheid van om het even welke manifestatie of van een braderij, kunnen de werknemers de ganse dag worden tewerkgesteld gedurende :\n- drie zondagen per kalenderjaar, vrij te kiezen door de werkgever,"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"- drie bijkomende zondagen per kalenderjaar, vrij te kiezen door de werkgever, voor zover hij gebonden is door een collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan waaronder hij ressorteert, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een collectieve arbeidsovereenkomst afsluiten, overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen de onderneming, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week."},{"id":"e5","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"Deze werknemers kunnen enkel op zondag worden tewerkgesteld voorzover :\n- zij vrijwilligers zijn;"},{"id":"e6","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"- zij gewoonlijk worden tewerkgesteld in de winkel die overeenkomstig de wet van 22 juni 1960 tot invoering van een wekelijkse rustdag in handel en ambacht open mag zijn;\n- zij ingeschreven zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitvoert."},{"id":"e7","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"brengt de werkgever, die gebruik wenst te maken van de bij dit artikel voorziene afwijking, ten minste vierentwintig uren vooraf de inspecteur-districtshoofd van de Inspectie van de sociale wetten, bevoegd voor de plaats waar de winkel gelegen is, en de vakbondsafvaardiging op de hoogte."},{"id":"e8","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e9","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"<KB 2007-11-27/30, art. 1, 003"},{"id":"e10","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-65e47cfa2a861006a01cfa35","quote":"Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e24","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"<KB 2007-11-27/30, art. 1, 003; Inwerkingtreding : 21-12-2007>"}],"actor":{"text":"Employers under the five joint committees listed in art. 1, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e12"]},"action":{"text":"May employ workers the whole day on three Sundays per calendar year of their own choice, and on three additional Sundays under the conditions below.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Trigger: special and passing circumstances, or any event or braderie.","evidenceIds":["e2"]},{"text":"Three additional Sundays: the employer is bound by a collective agreement of its competent joint body that regulates pay and conditions for them. Failing that, and where a works council or union delegation exists in the undertaking, it must conclude a company collective agreement; failing that, and again where such a body exists, an individual arrangement that pays these Sundays at least 100% more than the wage for weekday work.","evidenceIds":["e3","e4"]},{"text":"The workers are volunteers, usually work in the shop that may be open under the Act of 22 June 1960 and are on the staff register of the undertaking that operates the shop.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The decree derogates from the Sunday-work ban of art. 11 of the Labour Act. Section 1 of chapter III, which holds that ban and arts. 13 and 14 on which the decree is based, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e21","e22","e23"]}],"timing":[{"text":"At least twenty-four hours ahead the employer informs the district head of the social-law inspection competent for the shop and the union delegation.","evidenceIds":["e7"]},{"text":"The decree is in force from 15 December 1987; the first paragraph of art. 3 was replaced by the royal decree of 27 November 2007, in force 21 December 2007.","evidenceIds":["e8","e9","e24"]}],"quantities":[{"text":"Three Sundays, plus three additional Sundays, per calendar year; at least 100% more pay under an individual arrangement.","evidenceIds":["e2","e3","e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","What applies to the three additional Sundays in an undertaking without a joint-body agreement and without a works council or union delegation is not stated in the text and stays unknown.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only three plus three Sundays a year (royal decree of 3 December 1987, art. 3).","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record. The right to catch-up rest after Sunday work under arts. 12 to 15 of the Labour Act (art. 16) is in lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: three plus three Sundays a year (royal decree of 3 December 1987, art. 3)."}]}
```

## lk-79d6267b-5dee-412a-9b15-7b8944f007d2

- inputSha256: `f30941017ebed37a1498320557782733907f478f9e28cfaa45e73951a2a602e9`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (cited), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), welfare-act-1996/p-08e7192b9c52777d0f568d10 (cited), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), cleaning-attendance-royal-decree-2024/p-c592341104ba9553ccff9876 (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (cited), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), presence-registration-act-2013-12-08/p-2d48060660ea96eb7bf9df23 (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (cited), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-6393a50b6bff817441c78085 (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79d6267b-5dee-412a-9b15-7b8944f007d2","kind":"obligation","title":"Royal decree 11 February 2014 art. 16, second and third sentences: the registration device used on the site must allow registration through one of the means of art. 3, 1°, 2°, 4° and 5°, and may also allow the means of art. 3, 3°","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e11","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-971fc297d1ed247a2000ce8d","quote":"Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen."},{"id":"e12","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e13","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e14","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e15","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."}],"actor":{"text":"Art. 16 itself names no duty-bearer for the device. Under Welfare Act art. 31quater § 2, the persons of § 1 (the construction management in charge of execution, the contractors it engages and every subsequent subcontractor) are responsible for the delivery, placement and proper functioning of the registration device on the site: until 31 December 2026 where registration takes place through a device on the site (text inserted by the Act of 8 December 2013), and from 1 January 2027 without that condition (Programme Act of 30 May 2026, art. 125; royal decree of 16 September 2026, art. 8).","evidenceIds":["e4","e5","e13","e16","e17","e14","e15"]},"action":{"text":"The registration device used on the site must make it possible to register through one of the means referred to in art. 3, 1°, 2°, 4° and 5° of the royal decree; it may also allow registration through the means of art. 3, 3°.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that art. 16 implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own, similarly worded requirement for the device (art. 12, referring to the means of its art. 5). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","Research proposition only, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Reading of 'een van': the Dutch text requires that the device make registration possible 'via een van de ... bedoelde middelen' (through one of the means of art. 3, 1°, 2°, 4° and 5°). The original record read this as accepting all four means; the Dutch wording alone does not settle whether the device must accept each of the four means or whether any one of them is enough, and the French text is not archived, so that reading is left open. The means of art. 3, 3° are optional ('mag ook').","The duty-bearer is taken from Welfare Act art. 31quater § 2: the wording from 1 January 2027 from the archived consolidation (footnote 3, Programme Act of 30 May 2026 art. 125), the wording before that date from the archived Act of 8 December 2013, art. 9 (presence-registration-act-2013-12-08, passage p-bd136e3cdc14d2d1361e6f8d); according to the notes in the consolidation, the only amendment in between (in force 25 February 2023) concerns the King's power in the last paragraph of § 2. How this duty relates to the contractor's check of compatible means in art. 15 of the royal decree (a neighbouring passage) was not analysed here.","Carried over from the original record (2026-12-10): from 1 January 2027 the Welfare Act, art. 31sexies, § 2, last paragraph (inserted by art. 127 of the Programme Act of 30 May 2026, read in the consolidated welfare-act-1996), provides that, where the registration means used on the site is the online application of social security, every person presenting at the site must have a registration means of their own, by derogation from the preceding paragraphs of § 2; art. 16 implements § 2, so how its duty to inform co-contractors applies where the online application is the means is not settled by the texts read. Art. 16 itself is not amended by the royal decree of 16 September 2026.","Split from lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4: this record keeps the requirement on the registration device (art. 16, second and third sentences); the duty to inform co-contractors is lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from royal-decree-2014-02-11 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: one quotation was completed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4","evidenceIds":["e1","e3"],"note":"Atomic successor holding the second and third sentences of art. 16 (requirement on the registration device); the duty to inform co-contractors is split off as lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b."}]}
```

## lk-967f1df8-7ac8-4563-b2f0-690eba381d53

- inputSha256: `740d9c7574c3bed6d56d69cbe99c75aab9b53ff6ec1053ce54be54b068a1ebe6`
- dependencyDigests: `{}`
- passages: rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (cited), rsz-ciao-employer-page/p-73690db743d47a0ba420829d (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (cited), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), rsz-ciao-who/p-487602b358727ca124d4c4dc (context), rsz-ciao-who/p-1a5c618601d342f94901b74c (cited), rsz-ciao-who/p-bfa84f645166527572e18812 (cited), workinginbelgium-check-in-and-out-at-work/p-907c9b5d1e34a8a465c4765a (context), workinginbelgium-check-in-and-out-at-work/p-2eb271f344e826ff4c94173c (cited), workinginbelgium-check-in-and-out-at-work/p-fcc6baffc68bf812b21c946c (context), workinginbelgium-check-in-and-out-at-work/p-97a1cba0740e7e32089681ac (cited), workinginbelgium-check-in-and-out-at-work/p-e07971dba20d4822bfd7ac02 (context), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), rsz-ciao-who/p-c9c319f46a54253e2f99066f (context), rsz-checkinatwork-rest-user-guide-1-4/p-5c94717b14946d7c5d8bf3b7 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-04504bc7505f89f235039925 (context), rsz-checkinatwork-rest-user-guide-1-4/p-e443d6b05121348681387164 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-f2d5dd83c742baa894a3013d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-c1ece5c8a28d3fb7504db1c8 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8682cab9d0bf2bdcb82cb559 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-72772a730fffdeb02506a31c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-382351b3d3131cc0fede9024 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (context), chamber-doc-56-1378-001-programme-act-bill/p-17a42a1dbe7ff4068b314c8f (context), chamber-doc-56-1378-001-programme-act-bill/p-159ec6f84c25fb86a640d588 (cited), chamber-doc-56-1378-001-programme-act-bill/p-14de450289fcedef93825c7e (context), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-967f1df8-7ac8-4563-b2f0-690eba381d53","kind":"obligation","title":"RSZ guidance (not law; the royal decree of 16 September 2026 sets 1 January 2027): from 1 April 2027 each person doing works in immovable property at places where the works total EUR 500,000 or more excluding VAT (cleaning excluded) registers their own arrival (IN) and departure (OUT) immediately and on site in Check in and out at work; no advance registration, rest breaks not registered","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren."},{"id":"e2","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert."},{"id":"e3","sourceId":"rsz-ciao-employer-page","passageId":"p-1bf8629313e90e92cfb2937d","quote":"Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro."},{"id":"e4","sourceId":"rsz-ciao-employer-page","passageId":"p-1bf8629313e90e92cfb2937d","quote":"Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden."},{"id":"e5","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"(in ‘real time’) registreren."},{"id":"e6","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je kunt je aanwezigheid op twee manieren registreren."},{"id":"e7","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Je krijgt van je werkgever een QR-code of een weblink."},{"id":"e8","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"automatisch uit te voeren als je je registreert met je"},{"id":"e9","sourceId":"rsz-ciao-who","passageId":"p-1a5c618601d342f94901b74c","quote":"hun eigen registraties te raadplegen."},{"id":"e10","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-2eb271f344e826ff4c94173c","quote":"De aanwezigheidsregistratie is verplicht zodra dit bedrag bereikt is, aan het begin van de werken of tijdens de werken."},{"id":"e11","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-97a1cba0740e7e32089681ac","quote":"Als werkgever kunt u de registratie niet op voorhand doen."},{"id":"e12","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats."},{"id":"e13","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"Het is de verantwoordelijkheid van de (onder)aannemer om ervoor te zorgen dat de elektronische check-out in de praktijk mogelijk is."},{"id":"e14","sourceId":"rsz-ciao-who","passageId":"p-bfa84f645166527572e18812","quote":"Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden."},{"id":"e15","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-5c94717b14946d7c5d8bf3b7","quote":"1.4 03/09/2026 Integratie van de aanpassingen van release 2.0.0"},{"id":"e16","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"Een aanwezigheidsregistratie komt overeen met het registreren van een IN- of OUT-beweging van een werker"},{"id":"e17","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"IN: begin van een prestatie of einde van een pauze, of aankomst op de werkplaats"},{"id":"e18","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"OUT: einde van een prestatie of begin van een pauze, of vertrek van de werkplaats"},{"id":"e19","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De werker, geïdentificeerd aan de hand van zijn INSZ;"},{"id":"e20","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;"},{"id":"e21","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De datum en het tijdstip van registratie;"},{"id":"e22","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De referte naar de aangifte in Catena waaraan de registratie gekoppeld is."},{"id":"e23","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"via de mobiele toepassing CIaO;"},{"id":"e24","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-f2d5dd83c742baa894a3013d","quote":"via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand"},{"id":"e25","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"de registraties moeten in real time plaatsvinden; registraties met"},{"id":"e26","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e27","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-8682cab9d0bf2bdcb82cb559","quote":"20 maart 2026 20 mars 2026"},{"id":"e28","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"een check-out in real time voorziet en dat op 1 januari"},{"id":"e29","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"2027 in werking zou treden, moet daarom zorgen voor"},{"id":"e30","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-159ec6f84c25fb86a640d588","quote":"uitgebreide registratie moet in real time gebeuren, met"},{"id":"e31","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-159ec6f84c25fb86a640d588","quote":"name door de betrokkene zelf op de bouwplaatsen op"},{"id":"e32","sourceId":"rsz-ciao-who","passageId":"p-bfa84f645166527572e18812","quote":"Zelfstandigen nemen contact op met de RSZ voor eventuele wijzigingen in hun registraties."},{"id":"e33","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-c1ece5c8a28d3fb7504db1c8","quote":"de aanwezigheden van hun werkers in Check in and out at work kunnen registreren, en"},{"id":"e34","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"}],"actor":{"text":"Each person doing the works: employees, self-employed persons, temporary agency workers, student workers and trainees (RSZ guidance, INSTRUCTION, not law); responsibility lies both with the enterprise that puts the person to work and with the person.","evidenceIds":["e1","e2"]},"action":{"text":"Registers their own presence in Check in and out at work: an 'in' on arriving at the workplace and an 'out' on leaving it, immediately and on site ('in real time'), with a smartphone (employer's app, QR code or web link from the employer, or the service directly) or with a badge or other means of the employer, which the employer may register automatically; the person can consult their own registrations; an employee reports an error in a registration to the employer within 30 days of the registration date, and a self-employed person contacts RSZ about changes (RSZ guidance). FOD WASO's Beswic article (guidance) reads the Programme Act as requiring real-time registration by the person and makes the (sub)contractor responsible for making the check-out possible in practice.","evidenceIds":["e1","e4","e5","e6","e7","e8","e9","e12","e13","e14","e32"]},"conditions":[{"text":"Works in immovable property (except cleaning) and delivery of ready-mixed concrete, at places where the total amount of the works excluding VAT is 500,000 euro or more; registration is compulsory as soon as that amount is reached, at the start or during the works (RSZ guidance, Working in Belgium page).","evidenceIds":["e3","e10"]},{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4, technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law): an IN or OUT registration records a worker's IN or OUT movement at a workplace and contains the worker's INSZ, the workplace by geographic coordinates or address, the date and time, and the reference of the Catena declaration it is linked to; it is made through the CIaO mobile application or through the REST webservice PresenceRegistration, possibly built into an existing registration system; the webservice only accepts registrations made in real time and does not accept registrations sent more than 10 minutes late. The guide's IN and OUT definitions also cover the end and start of a break, which the construction guidance above says are not registered.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e33","e34"]}],"exceptions":[{"text":"Rest breaks are not registered; registration cannot be made in advance, and an employer cannot register in advance.","evidenceIds":["e4","e1","e11"]}],"timing":[{"text":"RSZ guidance: from 1 April 2027. The royal decree of 16 September 2026, art. 8 (legislation), sets 1 January 2027; see the limitations.","evidenceIds":["e3"]},{"text":"Preparatory texts (not law): in the Social Affairs committee report of 20 March 2026 the minister says the system with check-in and check-out in real time would enter into force on 1 January 2027; the explanatory memorandum to the Programme Act bill (doc 56-1378/001) says the new registration must be made in real time by the person concerned on the site. Neither mentions 1 April 2027.","evidenceIds":["e27","e28","e29","e30","e31"]}],"quantities":[{"text":"500,000 euro excluding VAT, total amount of the works at the place (as stated by RSZ guidance).","evidenceIds":["e3"]}],"limitations":["Sources are RSZ's Check in and out at work employer page (rsz-ciao-employer-page), 'who' page (rsz-ciao-who) and leaflet (rsz-ciao-leaflet-construction), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09), all INSTRUCTION: guidance, not law. The legislation they rest on is the Welfare Act, art. 31quinquies and 31sexies as amended by the Programme Act of 30 May 2026, arts. 126 and 127 (recorded in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe and lk-47f4364c-db3f-4846-b262-8988321a843c): registration possible before entering and before leaving, registration at each arrival and departure, and own registration means when the social security online application is used. In the Act, art. 31sexies, § 1 already obliges each person presenting himself on the site to register his presence immediately (as described in nar-advice-2465-attendance-registration), now at each arrival and departure, and art. 31quinquies, third paragraph, has each contractor enable each person to register himself before entering or leaving; the words 'in real time' and the statement that an employer can no longer register for the worker are the guidance's and Beswic's reading and were not found as such in the archived Act or decree texts.","Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","The leaflet's two-column PDF text is interleaved in extraction; quotes stop at line ends. The leaflet's sign-in and geolocation requirements apply to the Check in and out at work service itself, not necessarily to an employer's app or badge; The data and format of an IN or OUT message are now documented by RSZ's REST user guide 1.4 for Check in and out at work (technical guidance, not law; see the follow-up below).","Flie relevance: a worker's own check-in and check-out in Flie is an internal record; it is not an official registration unless sent through an authorised RSZ route and positively confirmed. Flie must not register a worker in advance or on the worker's behalf as an official registration, and must not present an offline or queued time as the official time. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 (rsz-checkinatwork-rest-user-guide-1-4) and webservice page (rsz-checkinatwork-webservice-page), both technical guidance for Check in and out at work, not for the current Checkinatwork service, and not law, are archived and settle how an IN or OUT reaches RSZ in that service through an employer's system and with which data (INSZ, workplace coordinates or address, date and time, type, employer, Catena reference); a condition was added. Both are undated as to the construction regime: the guide names neither construction nor 1 April 2027, and its IN/OUT definitions include breaks. The archived OpenAPI 1.4.1 (rsz-checkinatwork-rest-openapi-1-4-1) has no indexed passages; read for context only, it marks the Catena reference as not required on creation (\"highly recommended\"), while the guide marks it required. Committee report 024 and the bill's explanatory memorandum were read (timing claim added): they give only 1 January 2027. Still open: the legal basis for 1 April 2027 and what applies from 1 January to 31 March 2027.","The record holds the guidance on who registers and when together with the technical statements of the REST user guide 1.4 (message content, channels and the 10-minute limit for late registrations)."]}
```

## lk-9cf39851-dd75-45ad-a20b-92193a11f351

- inputSha256: `394eeb11ea6ce43c92c1f5de2b205cdf7c4ec094fedd38a49f46cce4aaba1277`
- dependencyDigests: `{}`
- passages: pc124-minimum-wages-2026/p-725db387d7dcc078637b1cec (context), pc124-minimum-wages-2026/p-f05d945692af1c368dbca72d (cited), pc124-minimum-wages-2026/p-535ece6e007827b015d42115 (context), pc124-minimum-wages-2026/p-361eb1f4fff8b6830998c850 (context), pc124-minimum-wages-2026/p-f82e345e1b904a316887d7eb (cited), pc124-minimum-wages-2026/p-3a1bd92628469743c83d640c (context), pc124-minimum-wages-2026/p-df83450e35479e764bf6ae6f (context), pc124-minimum-wages-2026/p-6eac5af87b072bbd76189866 (cited), pc124-minimum-wages-2026/p-8ef5530aac2a40f14c624623 (context), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (context), pc124-wage-scales-cao-binding-2015-04-10/p-af16c06ac84c0dffaf60f039 (context), pc124-wage-scales-cao-binding-2015-04-10/p-559ea82fb4991c1eda4dda4c (cited), pc124-wage-scales-cao-binding-2015-04-10/p-8434fbfd7071750e6c344477 (context), pc124-wage-scales-cao-binding-2026-09-15/p-02d65746d8bb6bf349f2f645 (context), pc124-wage-scales-cao-binding-2026-09-15/p-075400cfd85e849c087911a7 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-119270b42376ae94f319fa92 (context), pc124-wage-scales-cao-binding-2026-09-15/p-39be859d5fa10df36c3d8d33 (context), pc124-wage-scales-cao-binding-2026-09-15/p-129446ddbf8be24ffa04c06a (cited), pc124-wage-scales-cao-binding-2026-09-15/p-e973d331f6ba81f33f3f0096 (context), pc124-wage-scales-cao-binding-2026-09-15/p-f2ccec3880456e06204156cf (cited), pc124-wage-scales-cao-binding-2026-09-15/p-9d4962d4f1f47897d048447e (context), pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-00407e8b060a8b7ea89297ad (context), fps-economy-wage-social-charges-s-values-2026/p-a1ef46b9b24693149edc97a2 (context), fps-economy-wage-social-charges-s-values-2026/p-3c8cfff94825cab20ffe5b69 (cited), fps-economy-wage-social-charges-s-values-2026/p-361e3183357ddd20032b37fa (context), fps-economy-wage-social-charges-s-values-2026/p-8cd45b78874af2c2b06b70f4 (context), fps-economy-wage-social-charges-s-values-2026/p-e55303fa54d43eea150fd575 (cited), fps-economy-wage-social-charges-s-values-2026/p-40bf4812c7361a7329469bbb (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9cf39851-dd75-45ad-a20b-92193a11f351","kind":"financial","title":"FOD WASO minimum-wage database (instruction, not law): PC 124 minimum hourly wages listed as in force from 1 October 2026 after 0.834833% indexation, from EUR 18.747 (category I) to EUR 22.561 (category IV); under the worker-categories agreement a team leader earns at least 10% above their own category (and above the best-qualified worker of a mixed team) and a foreman at least 20% above category IV; the page's team-leader (IV) and foreman rows are lower and correspond, by calculation, to those amounts after the statutory wage moderation in force since 1 June 2026 (Programme Act of 30 May 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Paritair Comité 1240000: BOUWBEDRIJF"},{"id":"e2","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Inwerkingtreding 01/10/2026 Toon historiek Paritair Comité."},{"id":"e3","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"( Laatst bewerkt: 08/10/2026 )"},{"id":"e4","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Indexatie met 0,834833% in 10/2026."},{"id":"e5","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"In geval van indexatie in toepassing van de sectorale CAO’s worden enkel de minimumlonen geïndexeerd."},{"id":"e6","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Voor de ondernemingen waar de betalingsperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging."},{"id":"e7","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Onderstaande minimumlonen gelden voor arbeiders tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. Voor arbeiders onderworpen aan de deeltijdse leerplicht gelden andere bepalingen."},{"id":"e8","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"Categorie Uurstelsel (op weekbasis)"},{"id":"e9","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"I 18,747"},{"id":"e10","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"I A (Cat. I + 5%) 19,680"},{"id":"e11","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"II 19,985"},{"id":"e12","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"II A (Cat. II + 5%) 20,984"},{"id":"e13","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"III 21,254"},{"id":"e14","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"IV 22,561"},{"id":"e15","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"Ploegbaas (III) (Cat. III + 10%) 23,379"},{"id":"e16","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"Ploegbaas (IV) (Cat. IV + 10%) 24,790"},{"id":"e17","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"Meestergast (IV) (Cat. IV + 20%) 27,003"},{"id":"e18","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaamheid, en ten minste 10% hoger dan het conventioneel loon van de arbeider in zijn ploeg met de hoogste beroepsbekwaamheid."},{"id":"e19","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Afschaffing specifiek studentenbarema op 1/2024. Het minimumloon voor studenten wordt vastgesteld op basis van het uurloon van cat.I."},{"id":"e20","sourceId":"pc124-minimum-wages-2026","passageId":"p-6eac5af87b072bbd76189866","quote":"Minimum uurloon 16,1755"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-efaeb3e59ae2406a53feeb19","quote":"Article 1er. Est rendue obligatoire la convention collective de travail"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"(Overeenkomst geregistreerd op 25 september 2014"},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"Art. 13. De meestergasten."},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"Art. 14. De ploegbazen."},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"10 p.c. celui correspondant à sa propre qualification professionnelle."},{"id":"e29","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"De lonen van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld (met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken), en van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden, worden geregeld in andere overeenkomsten dan die waarvan de lonen hier worden vermeld."},{"id":"e30","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e31","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden."},{"id":"e32","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-075400cfd85e849c087911a7","quote":"Art. 4. Artikel 10 van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen wordt vervangen door de volgende bepalingen :"},{"id":"e33","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-075400cfd85e849c087911a7","quote":"in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt vastgesteld op 16,000 EUR, ongeacht de periode van tewerkstelling."},{"id":"e34","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-075400cfd85e849c087911a7","quote":"Dit uurloon wordt ieder jaar per 1 juli ge"},{"id":"e35","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-075400cfd85e849c087911a7","quote":"\"Basisbedrag\" : het bedrag geldig op 1 april 2026;"},{"id":"e36","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-075400cfd85e849c087911a7","quote":"\"Het aanvangsindexcijfer\" : 98,935 (basisjaar 2025 = 100)."},{"id":"e37","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-129446ddbf8be24ffa04c06a","quote":"Gegeven te Brussel, 15 september 2026."},{"id":"e38","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-f2ccec3880456e06204156cf","quote":"Publicatie van 7 oktober 2026"},{"id":"e39","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-5872aa79f2686d24bb20b939","quote":"De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer"},{"id":"e40","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging."},{"id":"e41","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt"},{"id":"e42","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e43","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-3c8cfff94825cab20ffe5b69","quote":"Categorie III 20,849\nCategorie IV 22,131"},{"id":"e44","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-3c8cfff94825cab20ffe5b69","quote":"De minimumlonen in de bouwnijverheid zijn op 01/04/2026 vastgesteld als volgt :"},{"id":"e45","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-e55303fa54d43eea150fd575","quote":"Categorie III 21,078\nCategorie IV 22,374"},{"id":"e46","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-e55303fa54d43eea150fd575","quote":"De minimumlonen in de bouwnijverheid zijn op 01/07/2026 vastgesteld als volgt :"},{"id":"e47","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e48","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e49","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau"},{"id":"e50","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e51","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e52","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e53","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.\n§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e54","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e55","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen"},{"id":"e56","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7"}],"actor":{"text":"PC 124 employer of blue-collar workers employed under a manual-worker employment contract (art. 2 of the Act of 3 July 1978).","evidenceIds":["e1","e7"]},"action":{"text":"Pays at least the minimum hourly wage of the worker's category set by the PC 124 wage-scale and worker-categories agreements of 12 June 2014 as amended; the FPS Employment database lists the category amounts in force from 1 October 2026 (reference, not the binding text).","evidenceIds":["e2","e8","e9","e13","e21","e23"]},"conditions":[{"text":"A team leader (ploegbaas) is entitled to an hourly wage at least 10% above the wage of their own qualification and, heading a team of mixed qualifications, at least 10% above the agreed wage of the most qualified worker in the team (art. 14 of the worker-categories agreement of 12 June 2014, generally binding by royal decree of 10 April 2015; repeated on the page).","evidenceIds":["e18","e26","e27","e28","e21","e22"]},{"text":"A foreman (meestergast) who shows the required professional competence and performs the foreman function is entitled to an hourly wage at least 20% above the wage of a category IV worker (art. 13 of the worker-categories agreement of 12 June 2014, generally binding by royal decree of 10 April 2015).","evidenceIds":["e24","e25","e21","e22"]},{"text":"The minimum wages of art. 4 of the wage-scale agreement of 12 June 2014 are adjusted quarterly to the health index (art. 5). Where pay periods do not start on the first day of the month, index adjustments take effect from the first pay period after the change (art. 6, second paragraph). An employer paying higher wages than those of art. 4 must add the agreed increases, including the quarterly index adjustments, to all wages actually paid when the change takes effect (art. 6, fourth paragraph; see lk-1d03b9ac-7087-448d-8b51-6aa666b3bead); since 1 June 2026 the index adjustments are added only within the limits of the statutory wage moderation (see exceptions). The page's statement that under the sectoral agreements only the minimum wages are indexed is a guidance statement that this binding text contradicts for wages above the minimum; it is not the rule.","evidenceIds":["e39","e40","e41","e42","e5","e6","e47"]}],"exceptions":[{"text":"Workers subject to part-time compulsory education have other provisions (a percentage of category I by age). Students employed under a student contract (title VII of the Act of 3 July 1978) have their own minimum hourly wage under art. 10 of the wage-scale agreement of 12 June 2014 as replaced by art. 4 of the agreement of 19 March 2026 (generally binding by royal decree of 15 September 2026, Gazette 7 October 2026): EUR 16.000 as the base amount valid on 1 April 2026, whatever the period of employment, indexed each 1 July by the new index divided by the starting index 98.935 (2025 = 100); the page lists EUR 16.1755. The page's note that the specific student scale was abolished in January 2024 and that the student minimum is based on the category I wage is out of date and is not the rule.","evidenceIds":["e7","e19","e20","e32","e33","e34","e35","e36","e37","e38"]},{"text":"The page states that the wages of workers on board dredging equipment, of workers on the dump after the dykes are built (except those preparing the dump or raising the dykes) and of workers in concrete plants producing and supplying ready-mixed concrete to third parties are regulated by other agreements than those whose wages it lists. Art. 3 of the wage-scale agreement of 12 June 2014 leaves certain working conditions of these workers to supplementary agreements and applies the general agreement to cases those agreements do not cover (see lk-cdf16042-0bae-485c-9609-f7a238c273ed and lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88).","evidenceIds":["e29","e30","e31"]},{"text":"Since 1 June 2026 the index adjustment of these wages is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). A clause of a collective agreement that links scale and real basic wages to an index then has effect only up to 2 percent of the reference wage capped at EUR 4,000, until, for that worker, the index percentages since the start of the moderation period add up to 2 percent; any part above 2 percent is then applied to the whole reference wage, and indexation again has full effect. The contractual wage is the reference wage where it is higher than the scale wage; for hourly wages it is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, EUR 4,000 is about EUR 23.08 an hour). Contrary clauses are treated as non-existent. The chapter also applies to wage scales and amounts set at sector level (art. 58, third paragraph). On the listed amounts the reference wages of categories I to IV stay below EUR 4,000 (22.561 x 40 x 13 / 3 = 3,910.57), those of the team leaders and the foreman exceed it.","evidenceIds":["e47","e48","e49","e50","e51","e52","e53","e54","e8","e14","e15","e16","e17"]}],"timing":[{"text":"In force from 1 October 2026 after indexation of 0.834833% in October 2026; page last edited 8 October 2026.","evidenceIds":["e2","e3","e4"]},{"text":"Statutory wage moderation: first period from 1 June 2026 until the end date set by the King; a second period, with the EUR 4,000 limit first adjusted to the index, from 1 January 2028 or a later date set by the King (Programme Act of 30 May 2026, arts. 56, 59 and 60).","evidenceIds":["e47","e55","e56"]}],"quantities":[{"text":"Hourly minimums on a 40-hour weekly basis as listed on the page: I 18.747; IA 19.680; II 19.985; IIA 20.984; III 21.254; IV 22.561; team leader (III) 23.379 (EUR).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The page also lists team leader (IV) 24.790 and foreman (IV) 27.003 (EUR). Ten and twenty percent above the page's category IV amount of 22.561 would be 22.561 x 1.10 = 24.8171 and 22.561 x 1.20 = 27.0732. The lower amounts correspond, as a calculation, to the wage moderation: starting from category IV on 1 April 2026 (22.131, so 24.344 and 26.557), only the July increase (about 1.1%, 22.131 to 22.374) and the October increase (0.834833%) on EUR 4,000 a month, that is EUR 23.077 an hour, are added: 24.790 and 27.003. The page itself does not mention the moderation.","evidenceIds":["e14","e16","e17","e25","e27","e4","e44","e43","e46","e45","e47","e49","e51"]}],"limitations":["Research package rq-b2f2ab07cb0133622279bc9be33d56a9 (batch P1-041). Assigned passages: p-f05d945692af1c368dbca72d (header and scope) and p-f82e345e1b904a316887d7eb (adult wages); p-6eac5af87b072bbd76189866 (students) is context.","Source: FPS Employment, Labour and Social Dialogue minimum-wage database page for PC 124 (minimumlonen.be), captured as in force on 5 December 2026. It is an administrative publication (instruction), not legislation and not the collective agreement itself; the binding amounts are those of the PC 124 wage-scale agreements of 12 June 2014 as amended (latest listed: 199089 of 19 March 2026, binding royal decree of 15 September 2026, Gazette 7 October 2026 per the page; archived as pc124-wage-scales-cao-binding-2026-09-15) and the index mechanism. The category amounts agree with the amounts that the FPS Economy published for 1 July 2026 (fps-economy-wage-social-charges-s-values-2026: I 18.592, IA 19.517, II 19.820, IIA 20.810, III 21.078, IV 22.374), increased by 0.834833% and rounded to three decimals; they were not recomputed from the agreements and the index figures.","The student amount EUR 16.1755 versus EUR 16.000: art. 10 of the wage-scale agreement of 12 June 2014, as replaced by the agreement of 19 March 2026 (pc124-cao-2026-03-19-wage-scales, art. 4), sets EUR 16.000 as the base amount on 1 April 2026, indexed each 1 July by the average of the April and May smoothed health indices divided by the starting index 98.935 (2025 = 100). With April and May 2026 indices of 99.85 and 100.19 (from a secondary source, not Statbel, not archived) this gives 16.1755. The page's note that the specific student scale was abolished in January 2024 in favour of category I is out of date for 2026. The petrochemical supplement (EUR 0.806/h) and board and lodging allowances on the same page are not proposed.","Category IA is not 'I + 5%' in the agreement: art. 4 of the wage-scale agreement of 12 June 2014 (pc124-cao-2014-06-12-wage-scales) fixes IA and IIA as their own amounts (on 1 July 2014 I 13.379, IA 14.045, II 14.261, IIA 14.973), indexed since; 18.747 x 14.045 / 13.379 gives 19.680, as listed. The team-leader (III) row 23.379 equals 21.254 x 1.10. Which amount is the minimum for a category IV team leader and a foreman is not settled by an archived text: arts. 13 and 14 of the worker-categories agreement set floors of 20% and 10% above the category wage and contain no index clause of their own, while the Programme Act of 30 May 2026 limits the effect of index links on wages above EUR 4,000 a month, also for sector scales (art. 58, third paragraph), and treats contrary clauses as non-existent (art. 61). That the page applied this moderation is inferred from the calculation in the quantities, not stated by the page. No royal decree under art. 62, and none ending the first period, was found in the archive. Have the social secretariat confirm these two amounts.","For Flie: a company-maintained wage table per category is needed; Flie may show these values as a reference with source and date, but payroll uses the social secretariat's amounts. The categories (I-IV) must come from the worker's contract record, never guessed.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The action rests on the wage-scale and worker-categories agreements; the page is a reference. The foreman floor is art. 13 and the team-leader floor art. 14 of the worker-categories agreement (Gazette annex of the royal decree of 10 April 2015). The amendments of that agreement of 30 September 2019, 9 January 2020 and 20 January 2022 (archived) change arts. 5, 6 and chapter 2 (art. 11bis) only, not arts. 13-14.","LR5 improvement 2026-12-11: the student exception now states the binding rule of art. 10 as replaced in 2026 (EUR 16.000 base on 1 April 2026, indexed each 1 July); whether the page's EUR 16.1755 is the correct 1 July 2026 amount depends on the April and May 2026 health indices, which are not archived, and stays unverified. The page's own exclusion of dredging, dump and ready-mix plant workers was added as an exception, with art. 3 of the wage-scale agreement.","LR5 improvement 2026-12-11: the indexation condition no longer states, from the page alone, that only minimum wages are indexed; it now follows arts. 5 and 6 of the wage-scale agreement of 12 June 2014 (generally binding by royal decree of 10 April 2015), under which agreed increases including the quarterly index adjustments are added to all wages actually paid by an employer paying above the minimum, since 1 June 2026 within the limits of the statutory wage moderation (see exceptions). The archived amending decrees of 12 December 2016, 31 January 2018, 3 December 2019, 26 June 2022, 8 January 2024 and 15 September 2026 amend arts. 4, 8/1 and 10 only, not arts. 5 or 6. The page's contrary sentence is kept as evidence of the guidance, not as the rule."]}
```

## lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1

- inputSha256: `f55f70d224965dfe5803b8b794edb6ae8b4343d7f59e5c448a522ba7fa104ac2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-815fa7730379833a757b4fd9 (context), wellbeing-at-work-code-2017/p-72e97cdb7fbaa679f6b0c058 (cited), wellbeing-at-work-code-2017/p-26b62002128c9ed1198f9185 (cited), wellbeing-at-work-code-2017/p-7e2318c5150cb3df83bb4440 (context), temporary-work-act-1987/p-737b634b94989a58d1d63060 (context), temporary-work-act-1987/p-808c90888fb96b2b1e5b75f3 (cited), temporary-work-act-1987/p-c29996c6903bb427b9276670 (cited), temporary-work-act-1987/p-8f81190847ad6cfd750ffd4d (context), temporary-work-act-1987/p-598b965f8dfca25343727884 (cited), temporary-work-act-1987/p-85756fcbde62f72ba8d52384 (context), temporary-work-act-1987/p-bb07aad8446456c000b6324d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1","kind":"obligation","title":"Codex on well-being at work arts. VI.4-20 and VI.4-21: since 22 December 2025 asbestos demolition or removal by the simple-operations technique may only be done by recognised companies or by companies on the FPS list of art. VI.4-23, except employers doing it only in their own company who meet the conditions and notify the HUA directorate (not for third parties); listed companies must be set up under the law of an EEA state and have their head office in one of the member states, with technical and organisational competence for the declared materials, lasting cooperation with staff, only trained staff (basic and yearly training), legal knowledge, a fixed storage place, separated zones where several companies work, no workers made available by another employer (ter beschikking gestelde werknemers, including but not limited to temporary agency workers), only listed or recognised subcontractors, TWW inspections and a validation of the work methods with measured exposure data within two years of the notification","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"door ondernemingen die erkend zijn overeenkomstig de bepalingen van hoofdstuk I van deze titel;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"geen beroep doen op ter beschikking gestelde werknemers, voor het uitvoeren van sloop- of verwijderingswerkzaamheden;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"beschikken over een validering van de werkmethodes die opgenomen zijn in de melding bedoeld in artikel VI.4-23, binnen twee jaar na deze melding, met blootstellingsgegevens verkregen door metingen"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"gericht op de door de onderneming vermelde soorten asbesthoudende materialen en hun toepassingen;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"een onderneming zijn, opgericht in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"kennis hebben van de wetgeving inzake welzijn op het werk"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"moeten de zones en taken van elke onderneming duidelijk afgebakend zijn"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"de door de algemene directie TWW nodig geachte onderzoeken ondergaan"},{"id":"e18","sourceId":"temporary-work-act-1987","passageId":"p-808c90888fb96b2b1e5b75f3","quote":"tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker"},{"id":"e19","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"kan een werkgever, naast zijn gewone activiteit(en), zijn vaste werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e21","sourceId":"temporary-work-act-1987","passageId":"p-c29996c6903bb427b9276670","quote":"<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>"},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"<W 2000-08-12/62, art. 182, 1�, 009; Inwerkingtreding : 10-09-2000>"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"en haar hoofdzetel binnen"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"beschikken over de technische en organisatorische onderlegdheid om het referentieel te kunnen naleven bedoeld in bijlage VI.4-2"}],"actor":{"text":"Companies carrying out asbestos removal by simple operations.","evidenceIds":["e1"]},"action":{"text":"Carry out simple operations only as a recognised or listed company; as a listed company meet the conditions of art. VI.4-21 (among them: a company set up under the law of an EEA state and with its head office in one of the member states, the technical and organisational competence to comply with the technical reference of annex VI.4-2 for the declared materials, lasting cooperation with its staff, knowledge of the well-being legislation, a fixed storage place, clearly delimited zones and tasks where several such companies work on one site, undergoing the examinations the TWW directorate finds necessary), deploy only trained staff, use no workers made available (ter beschikking gestelde werknemers) for the demolition or removal work and only listed or recognised subcontractors.","evidenceIds":["e1","e2","e3","e10","e11","e6","e7","e8","e13","e14","e15","e16","e17","e18","e19","e23","e24"]},"exceptions":[{"text":"Employers working only in their own company may do simple operations if they meet the conditions and notify the HUA directorate; they may not work for third parties and are not listed.","evidenceIds":["e4","e12"]}],"timing":[{"text":"Inserted with effect from 22 December 2025.","evidenceIds":["e5"]},{"text":"Validation of the declared work methods with measured exposure data within two years of the notification.","evidenceIds":["e9"]}],"limitations":["Research packages rq-088a12889ab6324717d205eaac3460c0, rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-26b62002128c9ed1198f9185, p-72e97cdb7fbaa679f6b0c058.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Arts. VI.4-22 to VI.4-24 were read as context outside the package: listing follows a notification to the HUA directorate on the FPS form (art. VI.4-23), and a company is struck off the list after two years without notified simple operations or for breaches (art. VI.4-24). No transitional period for companies already doing simple operations before 22 December 2025 appears in the Codex text. The amending royal decree of 19 December 2025 is archived (asbestos-codex-amendment-royal-decree-2025-12-19): its art. 56 inserts arts. VI.4-19 to VI.4-24, its art. 64 puts the whole decree in force on 22 December 2025, and its repeal provisions (arts. 59 to 63) and time-limited derogations concern limit values and measuring methods only; it contains no transitional rule for simple operations.","Material finding: before this reform the FPS guidance (batch P1-059) described simple operations as open to any employer with trained workers. A construction company doing small asbestos-cement removals for clients now needs a listing or recognition under the text in force since 22 December 2025; the archived amending decree gives no transitional period. Whether the FPS applies any tolerance in practice is not known and is not law.","For Flie: an office warning on an asbestos work order when the company's own listing or recognition is not recorded is plausible; never a block, never a compliance claim.","LR5 improvement 2026-12-10: 'ter beschikking gestelde werknemers' (art. VI.4-21, 8°) is wider than 'agency workers'. The Code does not define the term here. The Act of 24 July 1987 (temporary-work-act-1987, archived) uses 'ter beschikking stellen' both for temporary agency workers made available to a user (art. 1, § 1bis) and for an employer that, besides its normal activity, makes its permanent workers available to a user for a limited time (art. 32, § 1), so title and action now keep the Dutch term as 'workers made available by another employer'. Whether the term reaches every form of making workers available was not settled. Agency workers are in any case barred from asbestos demolition and removal by art. X.2-16 (lk-b775567a-c5d0-4056-9001-7078b1bfd2c6).","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e20","e21","e22"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.4-20, Art. VI.4-21, Art. 1, Art. 32. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b06a29a0-359d-4faf-9976-0df1a477cfe5

- inputSha256: `49513c96f68e8d71a39b9133b92ce15d43b1e398931cf0db647342b10ee1c092`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-776dd9685320bc18838c81e8 (context), royal-decree-2014-02-11/p-7bc664e431a39245ef83bc88 (cited), royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-who/p-14bea87936127c0c5b783a42 (context), rsz-ciao-who/p-f4204a25ab33f47b40264dd8 (cited), rsz-ciao-who/p-487602b358727ca124d4c4dc (context), rsz-ciao-who/p-1a5c618601d342f94901b74c (cited), rsz-ciao-who/p-bfa84f645166527572e18812 (context), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (context), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (cited), rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (context), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (cited), rsz-catena-chain-declaration-faq/p-4a3ab7931c8e01bcc510ce21 (cited), rsz-catena-chain-declaration-faq/p-268d685b2d06722fbc3dde8a (context), nar-advice-2465-attendance-registration/p-d037e9c12335499c2a8986ae (context), nar-advice-2465-attendance-registration/p-ff8c879ceb6c69353102cf94 (cited), nar-advice-2465-attendance-registration/p-3e98360e5e84f441bf0d12c0 (context), rsz-checkinatwork-employer-management-guide/p-61d8dc52a7a42d62326094d6 (context), rsz-checkinatwork-employer-management-guide/p-7a6651e43bf44eb723ac8a33 (cited), rsz-checkinatwork-employer-management-guide/p-22a7fc9a1fe8fc55b1ac4e79 (context), rsz-checkinatwork-employer-management-guide/p-08256e122ca28d6ea4e0212b (cited), rsz-checkinatwork-employer-management-guide/p-c4d9f8f7caa2883fb6a3ebde (context), rsz-checkinatwork-employer-management-guide/p-2b458b21a664c2ec736d8024 (context), rsz-checkinatwork-employer-management-guide/p-576dc6b143c594805c8af4f9 (cited), rsz-checkinatwork-employer-management-guide/p-b417c612ef3f5067d5729398 (cited), rsz-checkinatwork-employer-management-guide/p-0c9403ffa849c83ae2ef5e0b (cited), rsz-checkinatwork-employer-management-guide/p-152e32985eb49f99968a747e (cited), rsz-checkinatwork-employer-management-guide/p-1e291c6497f8eeb85b134d5f (context), rsz-checkinatwork-employer-management-guide/p-71b71897324f9dd9321c5f6f (context), rsz-checkinatwork-employer-management-guide/p-1bdd2fc4022757e2bf7aad80 (context), rsz-checkinatwork-rest-user-guide-1-4/p-445dccad4f6ffe5993ac1989 (context), rsz-checkinatwork-rest-user-guide-1-4/p-c8d11dd9ba88f9340595c091 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-eddac79f3e0d35030fcc88b6 (context), rsz-checkinatwork-rest-user-guide-1-4/p-f2d5dd83c742baa894a3013d (context), rsz-checkinatwork-rest-user-guide-1-4/p-c1ece5c8a28d3fb7504db1c8 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b06a29a0-359d-4faf-9976-0df1a477cfe5","kind":"obligation","title":"Royal decree 11 February 2014 art. 14: contractors can consult who is registered on the site","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-7bc664e431a39245ef83bc88","quote":"Elke aannemer of onderaannemer die een beroep doet op een onderaannemer die onderworpen is aan de aanwezigheidsregistratie"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-7bc664e431a39245ef83bc88","quote":"moeten te allen tijde de gegevens van de op de betrokken arbeidsplaats geregistreerde personen kunnen raadplegen"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-7bc664e431a39245ef83bc88","quote":"Voornoemde Rijksdienst zal hiertoe een raadplegingsapplicatie ter beschikking stellen"},{"id":"e4","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"23/10/2026"},{"id":"e5","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in"},{"id":"e6","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen."},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld."},{"id":"e8","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"Zelf gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen."},{"id":"e9","sourceId":"rsz-ciao-who","passageId":"p-1a5c618601d342f94901b74c","quote":"hun eigen registraties te raadplegen."},{"id":"e10","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-e269421b5f32aa4a895c40c4","quote":"Jij kunt je registratie nakijken\nen je werkgever kan dat ook."},{"id":"e11","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-1955a1c739da6f80118266e8","quote":"Ze heeft als doel om een onderneming die deel uitmaakt van een (tijdelijke) maatschap, eenvoudiger toegang te geven tot de geregistreerde gegevens in ‘Check in at work’ van die (tijdelijke) maatschap, totdat er kan overgeschakeld worden naar een duurzame oplossing in de nieuwe onlinediensten."},{"id":"e12","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-4a3ab7931c8e01bcc510ce21","quote":"Enkel de onderneming die de (tijdelijke) maatschap tijdelijk vervangt op de aangifte kan de geregistreerde gegevens raadplegen."},{"id":"e13","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-ff8c879ceb6c69353102cf94","quote":"De Raad acht het noodzakelijk dat zowel de werknemers als de ondernemingen"},{"id":"e14","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de"},{"id":"e15","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"schoonmaaksector."},{"id":"e16","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-08256e122ca28d6ea4e0212b","quote":"de registraties van de werknemers van zijn onderneming en registraties van zijn"},{"id":"e17","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-08256e122ca28d6ea4e0212b","quote":"hebben zelfs als hun werkgever er geen deel van uitmaakt."},{"id":"e18","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-576dc6b143c594805c8af4f9","quote":"aan zijn keten van onderaannemers, d.w.z. de registraties door zijn onderaannemers in de"},{"id":"e19","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-152e32985eb49f99968a747e","quote":"Deze registraties zijn zichtbaar voor de aangever(s) en de onderaannemers."},{"id":"e20","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-0c9403ffa849c83ae2ef5e0b","quote":"De RSZ ziet de volledige keten van onderaanneming en dus alle registraties."},{"id":"e21","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-b417c612ef3f5067d5729398","quote":"Registraties van onderaannemers voor reeds beëindigde aangiftes zijn enkel"},{"id":"e22","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-c8d11dd9ba88f9340595c091","quote":"werkgever, of zijn keten van onderaannemers."},{"id":"e23","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-c1ece5c8a28d3fb7504db1c8","quote":"de aanwezigheden van hun werkers in Check in and out at work kunnen registreren, en"},{"id":"e24","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e25","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."}],"actor":{"text":"Each contractor or subcontractor that engages a subcontractor subject to presence registration.","evidenceIds":["e1"]},"action":{"text":"Must be able at all times to consult the data of persons registered on the site concerned, through a consultation application RSZ makes available under the user regulations.","evidenceIds":["e2","e3"]},"conditions":[{"text":"RSZ guidance (Checkinatwork portal notice of 23 October 2026, INSTRUCTION, not law): since 13 August 2026 each enterprise listed as (sub)contractor in the declaration of works can consult and follow up registrations of its own staff and of its own subcontractors in Check in at work, which RSZ links to GDPR rules; principals had lost consultation access, which was to be restored during October 2026.","evidenceIds":["e4","e5","e6","e7"]},{"text":"RSZ guidance for Check in and out at work (INSTRUCTION, not law): the employer, contractor or enterprise uses the service to consult the registrations of its staff; workers, self-employed persons, temporary agency workers, student workers and trainees consult their own registrations; the leaflet tells the worker that both the worker and the employer can check the registration.","evidenceIds":["e8","e9","e10"]},{"text":"RSZ guidance (chain declaration FAQ, not law): until 1 April 2027 a (temporary) partnership may be replaced on the declaration of works by one of its members, only technically, to give that member easier access to the partnership's registered data in Check in at work; under the first option only the replacing enterprise can consult the registered data. The National Labour Council (advice 2.465, preparatory) considers it necessary that both workers and enterprises can see the data in the application.","evidenceIds":["e11","e12","e13"]},{"text":"RSZ's CIaO Management guide and REST user guide 1.4 (technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; the CIaO Management guide itself still describes it as the service for the cleaning sector; INSTRUCTION, not law): an employer sees the registrations of its own employees and of its chain of subcontractors in the declaration of works, and also those of workers registered for that declaration whose employer is not part of it ('overflow', visible to the declarant(s) and the subcontractors); RSZ sees the whole chain; subcontractors' registrations for ended declarations are only shown when the declaration number is entered; through the webservice consultation is limited to the employer's own registrations or its chain of subcontractors.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 (checkinatwork-amendment-royal-decree-2026-09-16, in force 1 January 2027) amends arts. 1, 4, 7, 8, 9 and 11 and repeals art. 10 but does not amend art. 14. Verify the version in force for each date.","Legislation and guidance differ in wording: art. 14 (legislation) gives the contractor consultation of the data of persons registered on the site concerned; RSZ's guidance (rsz-checkinatwork-portal notice of 23 October 2026; rsz-ciao-who and rsz-ciao-leaflet-construction for Check in and out at work) describes access limited to the enterprise's own staff and own subcontractors, and workers' access to their own registrations; the chain declaration FAQ (rsz-catena-chain-declaration-faq) describes partnership access workarounds until 1 April 2027. Whether RSZ's restriction is narrower than art. 14 is not settled by the texts read; recorded, not resolved. Whether principals' access was restored is not confirmed by any archived page, and no archived text says who may consult registrations in Catena or Check in and out at work beyond the enterprise and the person.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-10: RSZ's CIaO Management guide (rsz-checkinatwork-employer-management-guide) and REST user guide 1.4 (guidance, not law) now document the guidance side of conflict 21 of Q-e694eb3e for Check in and out at work, not for the current Checkinatwork service: visibility follows the subcontracting chain downwards, plus unlinked registrations on the same declaration. For a contractor at the top of the chain this comes close to art. 14's 'persons registered on the site concerned'; for a subcontractor it is narrower. Art. 14 (legislation) is unchanged; recorded, not resolved. Neither guide mentions the principal's (client's) access, so whether it was restored stays unconfirmed; the management guide addresses the cleaning sector and is undated."]}
```

## lk-c262bc5d-131c-4f9a-beb4-cc456398b539

- inputSha256: `8881dcd9faa6b277b95e1e8b48db95369ffcd6f438adbc17606cd6bb80a2da45`
- dependencyDigests: `{"lk-00bdb5bb-4c66-4473-995d-4ae635f6144b": "b8c304d9678ef0484faf24e128a90276a414d49012df79bd06d3afbe41f8353f", "lk-0745d4b2-4a64-4082-a7e4-e1139f45080e": "47c2c710bd4d29d2eeb20a823f90b87741b5a1459bd546d7573a464203b118d0", "lk-94810186-055a-4d8a-a7c7-746f658d6a32": "24a4e93dd2ba7e1e7418ad300c4c3ca3958be650f388ebc35e20b01695a0b471"}`
- passages: social-security-act-1969/p-b0d297c1dd06f51a184825ca (context), social-security-act-1969/p-a8b14b157371f09d0516f504 (cited), social-security-act-1969/p-cc097c730202681e7bde402c (context), social-security-act-1969/p-b5837831c730289f5e058f5b (context), social-security-act-1969/p-559b6ef63bb67b0fb5541810 (cited), social-security-act-1969/p-4d4abcb6c44a7d59ff4c1d85 (context), social-security-principles-act-1981/p-06b89f17a6307951b405bd32 (context), social-security-principles-act-1981/p-ad8c4ad75043c7a378639488 (cited), social-security-principles-act-1981/p-b887e2b013bf7a148b829bc9 (cited), social-security-principles-act-1981/p-860b323202ab71e1337e612e (context), social-security-principles-act-1981/p-72683a7678a26b353292b6ef (context), social-security-principles-act-1981/p-55fc8a3e786fbe58d706d3a7 (cited), social-security-principles-act-1981/p-9ff1001e8a92d80c756ea288 (context), decree-law-1944-12-28-social-security-workers-fr/p-12b2555e2867fd05ad9698a0 (context), decree-law-1944-12-28-social-security-workers-fr/p-cf85679bcf39073977dd561e (cited), decree-law-1944-12-28-social-security-workers-fr/p-0ab24d4b209466e0e18d27b6 (context), annual-holidays-laws-1971/p-854a518a695a7dc0d9d63e83 (context), annual-holidays-laws-1971/p-236b7dc551bd03967a8ef356 (cited), annual-holidays-laws-1971/p-117e1743ebdb58517a591beb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c262bc5d-131c-4f9a-beb4-cc456398b539","kind":"obligation","title":"Employer withholds the employee contribution at each wage payment and pays it to RSZ quarterly (art. 23)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"De bijdrage van de werknemer wordt door de werkgever bij iedere betaling van het loon ingehouden."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"Deze is aan de Rijksdienst voor maatschappelijke zekerheid die bijdrage verschuldigd, samen met de zijne."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"Die bijdragen moet de werkgever binnen de door de Koning vastgestelde termijnen, om de drie maanden aan gezegde Rijksdienst overmaken"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"De Koning kan de werkgevers of bepaalde categorie"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"om de drie maanden aan gezegde Rijksdienst overmaken, onder voorbehoud van het bepaalde bij"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"wordt slechts jaarlijks op de door de Koning bepaalde datum gestort."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"De Koning kan echter de driemaandelijkse betaling van het geheel of van een deel van dit gedeelte voorschrijven:"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"a) voor alle werkgevers, na advies van de Nationale Arbeidsraad;"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-a8b14b157371f09d0516f504","quote":"b) voor bepaalde bedrijfssectoren op voorstel van de betrokken paritaire comit"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-559b6ef63bb67b0fb5541810","quote":"van het bedrag van zijn loon, bestemd voor de jaarlijkse vakantie van de werknemers"},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-ad8c4ad75043c7a378639488","quote":"pct. van hun loon, bestemd voor de (wettelijke vakantie) van de handarbeiders. Een gedeelte van (10,27) pct. begrepen in deze bijdrage wordt slechts jaarlijks gestort in de loop van het jaar dat volgt op het vakantiedienstjaar op de datum vastgesteld door de Koning en volgens de modaliteiten die Hij bepaalt."},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-ad8c4ad75043c7a378639488","quote":"Het bijdragepercentage van 16,27 pct., bedoeld in de eerste zin, wordt vervangen als volgt :"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-b887e2b013bf7a148b829bc9","quote":"- 15,84 pct. vanaf het 1ste kwartaal 2018.]26"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-55fc8a3e786fbe58d706d3a7","quote":"(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>"},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-b887e2b013bf7a148b829bc9","quote":"De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad de in het eerste lid bedoelde bijdragevoet verminderen op de door Hem bepaalde wijze"},{"id":"e16","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"Une part de 10,27 p.c. comprise dans la cotisation de 16,27 p.c. vis"},{"id":"e17","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"n'est versée à l'Office national de sécurité sociale qu'annuellement, et ce dans le cours de l'année qui suit l'exercice de vacances, à la date fixée par le Roi."},{"id":"e18","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"§ 2. Par dérogation au § 1er, le pourcentage de 16,27 p.c. est toutefois:"},{"id":"e19","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"b) de 10,27 p.c. ou de 8,27 p.c. dans le cas visé à l'article 65, § 1er, des lois relatives aux vacances annuelles des travailleurs salariés coordonnées le 28 juin 1971"},{"id":"e20","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"c) de 6 p.c. dans le cas visé à l'article 65, § 2, desdites lois relatives aux vacances annuelles, relatif aux employeurs devant cotiser au Fonds de sécurité d'existence des ouvriers de la construction;"},{"id":"e21","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"d) de 16,10 p.c. à partir du second trimestre 2015; 15,92 p.c. à partir du 1er trimestre 2016; 15,88 p.c. à partir du 1er trimestre 2017; 15,84 p.c. à partir du 1er trimestre 2018."},{"id":"e22","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"§ 3. Le Roi peut, par arrêté délibéré en Conseil des ministres, réduire le taux des cotisations visées aux § § 1er et 2, selon les modalités qu'Il détermine."},{"id":"e23","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"(1)<L 2023-11-05/04, art. 13, 069; En vigueur : 01-04-2015>"},{"id":"e24","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"De Koning kan beslissen dat het deel van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van voornoemde besluitwet van 28 december 1944 op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Withholds the employee's contribution at every payment of wages and owes it to RSZ together with its own contribution.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The King may oblige (categories of) employers to pay part of the contributions as an advance before the quarterly due date.","evidenceIds":["e4"]}],"exceptions":[{"text":"Historical wording, art. 23, § 3, of the 1969 Act (percentages as set in 1977): a part (8.75 pct.) of the employer contribution of art. 17, § 2, 1°, f) (14.75 pct., intended for the annual holidays of the employees, in the employer contributions for the employment of a manual worker) is paid only yearly, on the date set by the King. The King may nevertheless prescribe quarterly payment of all or part of that part for all employers, after advice of the National Labour Council, or for certain sectors on a proposal of the joint committees concerned. The 8.75 and 14.75 pct. figures are superseded by art. 38, § 3, 8°, of the Act of 29 June 1981 (next exception); any royal decree prescribing quarterly payment is unknown here.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Rule in force, art. 38, § 3, 8°, of the Act of 29 June 1981: the employer contribution for the statutory holidays of manual workers (and of persons covered for artistic performances or works) is 16.27 pct. of their wage, replaced stepwise from the second quarter of 2015 and set at 15.84 pct. from the first quarter of 2018 (inserted by the royal decree of 7 June 2015, in force 1 April 2015). A part of 10.27 pct. included in this contribution is paid only yearly, in the course of the year following the holiday service year, on the date and under the modalities set by the King. The King may, by decree deliberated in the Council of Ministers and under the conditions of the same point, reduce the rate; no such decree is archived. The yearly payment date is unknown: it was not found in the archived royal decree of 28 November 1969 and no other archived instrument states it. For construction employers that pay into the subsistence fund, art. 65, § 2, of the annual holidays laws lets the King decide that the 10.27 pct. part does not apply, where the contribution to that fund serves to pay the holiday pay listed there (see lk-94810186-055a-4d8a-a7c7-746f658d6a32 and the next exception).","evidenceIds":["e11","e12","e13","e14","e15","e24"]},{"text":"Rule in force for construction employers, art. 3 of the decree-law of 28 December 1944 (French consolidated text; article replaced by the Act of 5 November 2023, art. 13, with effect from 1 April 2015): § 1 restates that a part of 10.27 p.c. included in the 16.27 p.c. contribution of art. 38, § 3, 8°, of the Act of 29 June 1981 is paid to RSZ only yearly, in the course of the year following the holiday service year, on the date set by the King. By derogation, § 2 sets the 16.27 p.c. percentage at: (c) 6 p.c. 'dans le cas visé à l'article 65, § 2' of the coordinated annual holidays laws, for employers that must contribute to the subsistence fund of construction workers (Fonds de sécurité d'existence des ouvriers de la construction); (b) 10.27 or 8.27 p.c. in the case of art. 65, § 1, of those laws, depending on the allocation given to the contribution paid to the subsistence fund; (d) 16.10 p.c. from the second quarter of 2015, 15.92 p.c. from the first quarter of 2016, 15.88 p.c. from the first quarter of 2017 and 15.84 p.c. from the first quarter of 2018. Point (a) (8.27 p.c. where a part of 8 p.c. is paid to another body) was read but not recorded. § 3 lets the King, by decree deliberated in the Council of Ministers, reduce the rates of §§ 1 and 2. The 6 p.c. applies only 'dans le cas visé à l'article 65, § 2', that is, where the King has used his power under art. 65, § 2; no archived royal decree shows that he has, so whether a PC 124 employer pays 6 p.c. instead of 15.84 p.c. is unknown here. How § 2, c), and § 2, d), combine (whether the stepwise reduction of d) also applies in the case of c)) is not stated in the text and is not decided here.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23"]}],"timing":[{"text":"Contributions are transferred to RSZ every three months, within the terms set by the King, subject to § 3 (see exceptions); the due dates and monthly advances are set in arts. 34 and 34bis of the royal decree of 28 November 1969 (see relationships).","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026). Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees are not part of this source. The due dates and advances of art. 34 and the PC 124 advances of art. 34bis of the royal decree of 28 November 1969 are recorded in lk-00bdb5bb-4c66-4473-995d-4ae635f6144b and lk-0745d4b2-4a64-4082-a7e4-e1139f45080e; that decree, searched for the yearly payment date of the holiday-contribution part, does not state it.","LR5 improvement 2026-12-11: added the § 3 exception (yearly payment of part of the annual-holiday contribution for manual workers) and qualified the quarterly timing with the reservation in § 2. The percentages in art. 17 and art. 23, § 3, are historical wording of the consolidated text (amended by the royal decree of 9 March 1977); the current rates are in art. 38, § 3, 8°, of the Act of 29 June 1981 (see the next line).","LR5 improvement 2026-12-11: the earlier statement that the current rates, including those in the Act of 29 June 1981, and the royal decree of 28 November 1969 are not archived was wrong. Added the rule in force from art. 38, § 3, 8°, of the Act of 29 June 1981 (social-security-principles-act-1981, p-ad8c4ad75043c7a378639488 and p-b887e2b013bf7a148b829bc9, annotation 26 in p-55fc8a3e786fbe58d706d3a7): 15.84 pct. from the first quarter of 2018, of which 10.27 pct. is paid yearly in the year after the holiday service year; the 1969 figures are kept as historical wording. The yearly payment date stays unknown. Added DEPENDS_ON relationships to the art. 34 and art. 34bis royal-decree propositions. The 2001 to 2003 annotations on the 16.27 and 10.27 figures and the COVID-19 conditions and reduced percentages (5.57 and 0.00 pct.) of the King's reduction power in the same point were read but not recorded as claims; only the power itself is noted.","LR5 improvement 2026-12-11: added the construction-employer exception of art. 3 of the decree-law of 28 December 1944 (decree-law-1944-12-28-social-security-workers-fr, p-cf85679bcf39073977dd561e, French consolidated text; article replaced by the Act of 5 November 2023, art. 13, with effect from 1 April 2015): the yearly payment of the 10.27 p.c. part (§ 1), the 6 p.c. rate in the art. 65, § 2, case for employers contributing to the construction subsistence fund (§ 2, c)), the art. 65, § 1, rates (§ 2, b)), the stepwise rates to 15.84 p.c. (§ 2, d)) and the King's reduction power (§ 3), with a DEPENDS_ON link to lk-94810186-055a-4d8a-a7c7-746f658d6a32. The royal decree using art. 65, § 2, is not archived, so whether the 6 p.c. applies to a given construction employer stays unknown; the Dutch text of the decree-law was not obtained.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from decree-law-1944-12-28-social-security-workers-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-00bdb5bb-4c66-4473-995d-4ae635f6144b","evidenceIds":["e3","e4"],"note":"Art. 23, § 2, leaves the quarterly terms ('binnen de door de Koning vastgestelde termijnen') and the advances to the King; art. 34 of the royal decree of 28 November 1969 (target) sets the four due dates, the monthly advances and the date of the balance."},{"type":"DEPENDS_ON","target":"lk-0745d4b2-4a64-4082-a7e4-e1139f45080e","evidenceIds":["e4"],"note":"The advance power of art. 23, § 2 ('De Koning kan de werkgevers of bepaalde categorie[e]n van werkgevers verplichten'), is used for PC 124 construction employers by art. 34bis of the royal decree of 28 November 1969 (target), 'In afwijking van artikel 34'."},{"type":"DEPENDS_ON","target":"lk-94810186-055a-4d8a-a7c7-746f658d6a32","evidenceIds":["e20"],"note":"Art. 3, § 2, c), of the decree-law of 28 December 1944 sets 6 p.c. only 'dans le cas visé à l'article 65, § 2' of the annual holidays laws; the target records that art. 65, § 2, power of the King for employers contributing to the construction workers' subsistence fund and, in its quantities, the same art. 3, § 2, c), rate."}]}
```

## lk-cea26ca9-4014-4808-8dcc-7624a5cd845b

- inputSha256: `7d90289c37b4b948d8f9298d6abf19cc649e529c2bfdedc7a817e3a64e626767`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (cited), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (cited), royal-decree-2014-02-11/p-9fb7cf3eb66de4358913f285 (cited), royal-decree-2014-02-11/p-9342c090af67c0d91705f7d1 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), rsz-checkinatwork-webservice-page/p-9a8ae36cbd7843f7ebfd437e (context), rsz-checkinatwork-webservice-page/p-1e9cba2ca1270dc53463effc (cited), rsz-checkinatwork-webservice-page/p-476d8af9648181a65eddddf6 (context), rsz-checkinatwork-rest-user-guide-1-4/p-445dccad4f6ffe5993ac1989 (context), rsz-checkinatwork-rest-user-guide-1-4/p-c8d11dd9ba88f9340595c091 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-eddac79f3e0d35030fcc88b6 (context), rsz-checkinatwork-rest-user-guide-1-4/p-03e21efc0c56c980cf1723ba (context), rsz-checkinatwork-rest-user-guide-1-4/p-50448e0cddc6d6b5e135d684 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-68ff7c556e98df0f784ab6a0 (context), rsz-checkinatwork-rest-user-guide-1-4/p-bf0a4ad870f7b5e8b67a21a8 (context), rsz-checkinatwork-rest-user-guide-1-4/p-bb44af1e645ef9cb0453a0a2 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-bbf4f00f0cf25e68a8ecb60c (context), rsz-checkinatwork-rest-user-guide-1-4/p-c1ece5c8a28d3fb7504db1c8 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (context), rsz-checkinatwork-employer-management-guide/p-61d8dc52a7a42d62326094d6 (context), rsz-checkinatwork-employer-management-guide/p-7a6651e43bf44eb723ac8a33 (cited), rsz-checkinatwork-employer-management-guide/p-22a7fc9a1fe8fc55b1ac4e79 (context), rsz-checkinatwork-employer-management-guide/p-08256e122ca28d6ea4e0212b (cited), rsz-checkinatwork-employer-management-guide/p-c4d9f8f7caa2883fb6a3ebde (context), rsz-checkinatwork-employer-management-guide/p-2b458b21a664c2ec736d8024 (context), rsz-checkinatwork-employer-management-guide/p-576dc6b143c594805c8af4f9 (cited), rsz-checkinatwork-employer-management-guide/p-b417c612ef3f5067d5729398 (context), rsz-checkinatwork-employer-management-guide/p-1bdd2fc4022757e2bf7aad80 (context), rsz-checkinatwork-employer-management-guide/p-41afac703ca000775c95af98 (cited), rsz-checkinatwork-employer-management-guide/p-d8f197ce310b23c638751796 (context), rsz-checkinatwork-employer-management-guide/p-57d2e169f9a9f57df615304c (cited), rsz-checkinatwork-employer-management-guide/p-06c0791c2bea35da128390bb (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-checkinatwork-webservice-page/p-b98d0f43702bce13aae722c8 (cited), rsz-checkinatwork-webservice-page/p-b9be1eb694a99ac4497683a7 (context), rsz-checkinatwork-rest-user-guide-1-4/p-f2d5dd83c742baa894a3013d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cea26ca9-4014-4808-8dcc-7624a5cd845b","kind":"obligation","title":"Royal decree of 11 February 2014 art. 17: RSZ provides a secure online application on the social security portal through which employers consult the presence data of their own workers, workers and self-employed persons their own data, and site management, the public administration and the safety coordinator the data of persons present on the site","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-6308b1783fcaa4e9c3dc3a29","quote":"Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-6308b1783fcaa4e9c3dc3a29","quote":"bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-6308b1783fcaa4e9c3dc3a29","quote":"bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-6308b1783fcaa4e9c3dc3a29","quote":"bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;"},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-6308b1783fcaa4e9c3dc3a29","quote":"Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-9fb7cf3eb66de4358913f285","quote":"en dit besluit treden in werking op 1 april 2014."},{"id":"e8","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"tekstbijwerking tot 19-12-2022"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;"},{"id":"e10","sourceId":"royal-decree-2014-02-11","passageId":"p-6308b1783fcaa4e9c3dc3a29","quote":"door burgers en hun lasthebbers."},{"id":"e11","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-1e9cba2ca1270dc53463effc","quote":"U kunt met de webservice de aanwezigheidsregistraties van uw personeel en van uw onderaannemers raadplegen."},{"id":"e12","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-c8d11dd9ba88f9340595c091","quote":"Een gebruiker van de webservices zal altijd worden geassocieerd met de werkgever die het certificaat bezit."},{"id":"e13","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-c8d11dd9ba88f9340595c091","quote":"werkgever, of zijn keten van onderaannemers."},{"id":"e14","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-50448e0cddc6d6b5e135d684","quote":"De aanwezigheid bestaat, maar is niet gekoppeld aan de werkgever (of zijn keten van"},{"id":"e15","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-bb44af1e645ef9cb0453a0a2","quote":"Een onderneming kan opzoekingen doen voor zijn eigen werkers of onderaannemers."},{"id":"e16","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-bb44af1e645ef9cb0453a0a2","quote":"registraties opzoekt van een onderaannemer, moet u het veld van referte aangifte in Catena invullen"},{"id":"e17","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-bb44af1e645ef9cb0453a0a2","quote":"Uw certificaat maakt immers de creatie van registraties mogelijk,"},{"id":"e18","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-4717a5e587848c87d19fb144","quote":"opmerkingen aanbiedt, moet het certificaat van de klant worden gebruikt."},{"id":"e19","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de"},{"id":"e20","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"schoonmaaksector."},{"id":"e21","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"De applicatie CIaO Management laat zowel werkgevers als de RSZ toe om de registraties van"},{"id":"e22","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-08256e122ca28d6ea4e0212b","quote":"de registraties van de werknemers van zijn onderneming en registraties van zijn"},{"id":"e23","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-08256e122ca28d6ea4e0212b","quote":"hebben zelfs als hun werkgever er geen deel van uitmaakt."},{"id":"e24","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-576dc6b143c594805c8af4f9","quote":"Een maximum van 100 dagen tussen deze 2"},{"id":"e25","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-41afac703ca000775c95af98","quote":"(momenteel 100.000 lijnen)."},{"id":"e26","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-57d2e169f9a9f57df615304c","quote":"N.B.: 30 dagen na de registratiedatum verdwijnt de enveloppe en is het niet meer mogelijk"},{"id":"e27","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-57d2e169f9a9f57df615304c","quote":"van het KBO- en/of AVW-nummer."},{"id":"e28","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e29","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e30","sourceId":"rsz-checkinatwork-webservice-page","passageId":"p-b98d0f43702bce13aae722c8","quote":"Met de REST-webservice van Check in and out at work integreert u het beheer van de aanwezigheden gemakkelijk in uw bestaande systeem."},{"id":"e31","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-c1ece5c8a28d3fb7504db1c8","quote":"de aanwezigheden van hun werkers in Check in and out at work kunnen registreren, en"}],"actor":{"text":"The National Social Security Office (RSZ).","evidenceIds":["e2"]},"action":{"text":"Makes a secure electronic application available on the social security portal so that the persons listed can consult registered presence data ('sociale persoonsgegevens'), implementing art. 31septies, third paragraph, of the Welfare Act of 4 August 1996.","evidenceIds":["e1","e2"]},"conditions":[{"text":"1°: employers and assimilated persons acting as contractor or subcontractor on the site (art. 31bis, § 1, first paragraph, 1°) consult the data of their own workers.","evidenceIds":["e3","e9"]},{"text":"2°: the persons of art. 31bis, § 1, first paragraph, 2° and 3° (workers and self-employed contractors in the current numbering) consult the data concerning themselves.","evidenceIds":["e4"]},{"text":"3° to 5°: the persons of art. 31bis, § 1, first paragraph, 4° to 6°, and of art. 31septies, third paragraph, 3° (public administration) and 4° to 6° (execution management, execution-control management, safety and health coordinator during the works), consult the data of the persons present at the workplace.","evidenceIds":["e5"]},{"text":"Use of the application follows either the user rules for undertakings and their mandataries or those for citizens and their mandataries.","evidenceIds":["e6","e10"]},{"text":"RSZ guidance on reading back through the webservice (webservice page and REST user guide 1.4; technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law): an employer can consult the registrations of its staff and its subcontractors, by id or by search; a webservice user is always tied to the employer holding the certificate, so consultation is limited to that employer's registrations or those of its chain of subcontractors (a registration outside it returns 'not found'); searching a subcontractor's registrations needs the Catena declaration reference; a software supplier must use its client's certificate to read, its own allowing only creation.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e30","e31","e28","e29"]},{"text":"RSZ's CIaO Management guide (also guidance for Check in and out at work, not for the current Checkinatwork service; the guide itself still describes it as the service for the cleaning sector; INSTRUCTION, not law): employers and RSZ consult and manage registrations in the CIaO Management web application; an employer sees its own employees' registrations, its subcontractors' registrations in the declaration of works and those of workers registered for that declaration even if their employer is not part of it; searches and exports cover at most 100 days (export at most 100,000 lines); a change can be requested from RSZ within 30 days of the registration date, for now only of the enterprise number or the declaration-of-works number.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29"]}],"timing":[{"text":"The decree entered into force on 1 April 2014 (art. 18); the archived consolidation is updated to 19 December 2022.","evidenceIds":["e7","e8"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014 (updated to 19 December 2022). The amending royal decree of 16 September 2026 (in force 1 January 2027) amends arts. 1, 4, 7, 8, 9 and 11, repeals art. 10 and does not amend art. 17 (checkinatwork-amendment-royal-decree-2026-09-16; see lk-3c073326-274c-41a4-b7e3-217331ef2a2a).","Art. 17 refers to art. 31bis, § 1, first paragraph, 1° to 6°. In the current archived Welfare Act art. 31bis lists eight categories (4° to 6° being design, execution and execution-control management); whether art. 17's references were written against the same numbering was not verified against the 2013 text of art. 31bis. The client ('opdrachtgever', art. 31septies, third paragraph, 2°) is not named in art. 17 as archived; RSZ's notice of 23 October 2026 on client access is recorded in lk-d952d541-6347-4755-81a0-72dac444becd and is guidance, not law.","The decree defines no machine-to-machine interface. RSZ guidance now archived (webservice page, REST user guide 1.4, CIaO Management guide) documents a read-back route for an employer's own software and a web application of Check in and out at work, not of the current Checkinatwork service; none of these texts names art. 17 or says that it is the application art. 17 requires.","For Flie: this is the legal route by which a company itself consults the official presence registrations of its own workers. A registration counts as confirmed only on the authoritative service's own answer; Flie's internal time records are never the official registration, and a consultation through this application is personal-data processing that needs its own purpose and access control in the company (product inference, no block).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the read-back limitation is settled at guidance level for Check in and out at work only: the REST webservice (/presenceRegistrations/{id} and /search) and CIaO Management let an employer read its own and its subcontracting chain's registrations (rsz-checkinatwork-webservice-page, rsz-checkinatwork-rest-user-guide-1-4, rsz-checkinatwork-employer-management-guide; all guidance, not law). Two conditions were added. Still open: whether these are the art. 17 application in law; how site management, the principal and the safety coordinator (art. 17, 3° to 5°) consult, which no new text describes; the management guide addresses the cleaning sector and is undated, so its 2027 construction use is not confirmed."]}
```

## lk-d4842be8-5d62-4f06-96bf-ea0610b67846

- inputSha256: `d1e5a7c0353de8388bc0e8d261d11d3fdeba49f880b77d2eb43fb5c95d8601fa`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-ee15cf39e84629e515719c78 (context), royal-decree-2014-02-11/p-71cb68001458447a03c3279a (cited), royal-decree-2014-02-11/p-83d021b5b8f853768ab857b0 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), cleaning-attendance-royal-decree-2024/p-273e8ffee38d7aad92867bb5 (context), cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (cited), cleaning-attendance-royal-decree-2024/p-a4a229587f45bd0443c55ec9 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4842be8-5d62-4f06-96bf-ea0610b67846","kind":"definition","title":"Royal decree 11 February 2014 art. 3: accepted registration means on site","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk."},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"de door de Belgische overheid uitgereikte elektronische identiteitskaart;"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"de door de Belgische overheid uitgereikte elektronische verblijfskaart;"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"een ander middel vastgesteld door de Kruispuntbank van de sociale zekerheid;"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"enig ander document uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door voornoemde Rijksdienst"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-71cb68001458447a03c3279a","quote":"Ze moeten voldoende beveiligd zijn tegen vervalsing."},{"id":"e8","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e9","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Dit besluit treedt in werking op 1 september 2024."},{"id":"e10","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-598e2e53e1da91a14f50da5c","quote":"Het moet ook de identificatie van de arbeidsplaats mogelijk maken."},{"id":"e11","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-598e2e53e1da91a14f50da5c","quote":"enig ander document met een QR-code mits het is uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"Person registering presence on site with a registration means.","evidenceIds":["e1"]},"action":{"text":"The registration means identifies its holder and may be: the Belgian eID card, the Belgian electronic residence card, another means set by the Crossroads Bank for Social Security, a Limosa L1 receipt, or another public social-security or federal document accepted by RSZ; means must ensure holder identification and be sufficiently protected against forgery.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) the section of the Welfare Act that this decree implements does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969 (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). For them the royal decree of 15 May 2024, in force since 1 September 2024, sets its own list of registration means (art. 5), under which the means must also make identification of the workplace possible and another public document needs a QR code. Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e12","e13","e14","e15","e16","e10","e11","e9"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The amending royal decree of 16 September 2026 (royal-decree-2026-09-16, in force 1 January 2027) amends arts. 1, 4, 7, 8, 9 and 11, repeals art. 10 and does not amend art. 3; it removes anticipatory registration and makes RSZ's receipt timestamp the registration time. From the same date the Welfare Act, as amended by the Programme Act of 30 May 2026, requires registration of arrival and departure. Verify the version in force for each date.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27-gazette p-1e042a3fb934e2d5665145cc (context by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06)

```text
§ 4. L’enregistrement comme entrepreneur est accordé aux agences § 4. De registratie als aannemer wordt verleend aan uitzendkantoren
d’intérim agréées pour des activités dans le secteur de la construction die over een erkenning als uitzendkantoor beschikken voor uitzend-
qui remplissent les conditions fixées au § 1er. activiteiten in de bouwsector en voldoen aan de voorwaarden vermeld
in § 1.
```

### royal-decree-2007-12-27-gazette p-4c9f2d89aa0822ffe7376690 (cited by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06)

```text
§ 5. Le demandeur qui n’a pas en Belgique son domicile, son siège § 5. De aanvrager die zijn woonplaats, zijn maatschappelijke zetel,
social, son principal établissement ou son siège de direction ou zijn voornaamste inrichting of zijn zetel van bestuur of beheer niet in
d’administration, doit élire domicile en Belgique pour autant qu’il n’ait België heeft, moet in België woonplaats kiezen voorzover hij geen
pas mandaté un guichet d’entreprises visé à l’article 2, 7°, de la loi du mandaat heeft verleend aan een ondernemingsloket als bedoeld in
16 janvier 2003 portant création d’une Banque-Carrefour des Entrepri- artikel 2, 7°, van de wet van 16 januari 2003 tot oprichting van een
ses, modernisation du registre de commerce, création de guichets- Kruispuntbank van Ondernemingen, tot modernisering van het han-
entreprises agréés et portant diverses dispositions, pour répondre aux delsregister, tot oprichting van erkende ondernemingsloketten en
formalités administratives imposées par le présent arrêté concernant houdende diverse bepalingen, om in te staan voor het vervullen van
l’enregistrement comme entrepreneur sans préjudice des dispositions alle door dit besluit opgelegde administratieve formaliteiten met
de la loi du 5 mars 2002 transposant la Directive 96/71 du Parlement betrekking tot de registratie als aannemer, onverminderd de bepalingen
européen et du Conseil du 16 décembre 1996 concernant le détache- van de wet van 5 maart 2002 tot omzetting van de Richtlijn 96/71/EG
ment de travailleurs effectué dans le cadre d’une prestation de services van het Europees Parlement en de Raad van 16 december 1996
et instaurant un régime simplifié pour la tenue de documents sociaux betreffende de terbeschikkingstelling van werknemers met het oog op
par les entreprises qui détachent des travailleurs en Belgique. het verrichten van diensten, en tot invoering van een vereenvoudigd
stelsel betreffende het bijhouden van sociale documenten door onder-
nemingen die in België werknemers ter beschikking stellen.
Section 2. — Demande d’enregistrement Afdeling 2. — Aanvraag tot registratie
er
```

### royal-decree-2007-12-27-gazette p-1970196a4b92568123f0d381 (cited by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06)

```text
Art. 3. § 1 . Pour être enregistré comme entrepreneur, une demande Art. 3. § 1. Om als aannemer te worden geregistreerd, moet door een
doit être introduite par un guichet d’entreprises visé à l’article 2, 7°, ondernemingsloket als bedoeld in artikel 2, 7°, van de wet van
de la loi du 16 janvier 2003 portant création d’une Banque-Carrefour 16 januari 2003 tot oprichting van een Kruispuntbank van Onderne-
des Entreprises, modernisation du registre de commerce, création de mingen, tot modernisering van het handelsregister, tot oprichting van
guichets-entreprises agréés et portant diverses dispositions, par le biais erkende ondernemingsloketten en houdende diverse bepalingen,
de la plate-forme automatisée centrale, auprès d’une commission via het centraal informaticaplatform een aanvraag worden ingediend
d’enregistrement visée à la section 5 ci-après et selon la distinction visée bij een in afdeling 5 hierna bedoelde registratiecommissie volgens het
au § 2. in § 2 vermelde onderscheid.
```

### royal-decree-2007-12-27-gazette p-b4b412cdf72881d38420fedd (cited by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06)

```text
§ 2. La demande d’enregistrement est adressée au président de la § 2. De aanvraag tot registratie wordt gericht tot de voorzitter van de
commission dans le ressort de laquelle : commissie van het gebied waar :
- le demandeur a son domicile, s’il s’agit d’une personne physique; - de aanvrager zijn woonplaats heeft, wanneer het een natuurlijk
persoon betreft;
- le demandeur a son siège social, s’il s’agit d’une personne morale; - de aanvrager zijn maatschappelijke zetel heeft, wanneer het een
rechtspersoon betreft;
- le demandeur a son principal établissement, s’il s’agit d’une société - de aanvrager zijn voornaamste inrichting heeft, wanneer het een
momentanée ou d’une société interne; tijdelijke handelsvennootschap of een stille handelsvennootschap betreft;
- un des associés a son domicile ou son siège social, s’il s’agit d’une - één van de vennoten zijn woonplaats of maatschappelijke zetel
société de droit commun. heeft, wanneer het een maatschap betreft.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66279
En ce qui concerne le demandeur visé à l’article 2, § 5, la demande Wat de in artikel 2, § 5, bedoelde aanvrager betreft, moet de aanvraag
doit être adressée au président de la commission d’enregistrement worden gericht tot de voorzitter van de centrale registratiecommissie.
centrale.
```

### royal-decree-2007-12-27-gazette p-ba125c8a346a8813a4c243da (context by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06)

```text
Art. 4. Le modèle de la demande d’enregistrement est fixé par le Art. 4. Het model van de aanvraag tot registratie wordt vastgesteld
dirigeant de l’administration en charge de l’établissement et du door de leidinggevende ambtenaar van de administratie bevoegd voor
recouvrement des impôts sur les revenus. Elle est signée par le de vestiging en de invordering van de inkomstenbelastingen. De
demandeur ou par son mandataire légal ou statutaire. aanvraag wordt ondertekend door de aanvrager of door zijn wettelijke
of statutaire lasthebber.
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06, lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06, lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06, lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b)

```text
Art. 44. Notre Ministre qui a les Finances dans ses attributions, Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister
Notre Ministre qui a la Banque-Carrefour des Entreprises dans ses die bevoegd is voor de Kruispuntbank van Ondernemingen, Onze
attributions, Notre Ministre qui a les Affaires sociales dans ses Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd
attributions, Notre Ministre qui a les Guichets d’entreprises dans ses is voor de Ondernemingsloketten en Onze Minister die bevoegd is voor
attributions et Notre Ministre qui a l’Emploi dans ses attributions sont Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit
chargés, chacun en ce qui le concerne, de l’exécution du présent arrêté. besluit.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Moniteur belge, rue de Louvain 40-42, 1000 Bruxelles. − Belgisch Staatsblad, Leuvenseweg 40-42, 1000 Brussel.
Conseiller/Adviseur : A. VAN DAMME
```

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (context by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (cited by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

### royal-decree-2007-12-27-gazette p-7c945e4f62eed0315ba621c9 (context by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06)

```text
Art. 33. Par dérogation à l’article 12, § 1, premier alinéa, le délai de Art. 33. In afwijking van artikel 12, § 1, eerste lid, begint, tot en met
deux mois qui y est mentionné commence à courir à partir de la date de de laatste dag van het trimester binnen hetwelk het in die bepaling
réception de la demande déposée en application de l’article 32, et ce vermelde centraal informaticaplatform operationeel is geworden, de
jusqu’au dernier jour du trimestre dans lequel la plate-forme centrale aldaar vermelde termijn van twee maanden te lopen vanaf de datum
automatisée sera devenue opérationnelle. van ontvangst van de bij toepassing van artikel 32 ingediende
aanvragen.
```

### withholding-registration-royal-decree-2012-08-03 p-c04ea9a9b142e80d51723b61 (context by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06, lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b)

```text
Tekst
```

### withholding-registration-royal-decree-2012-08-03 p-b1d1808fd998b4f680cf0380 (cited by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06, lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b)

```text
Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven.
```

### withholding-registration-royal-decree-2012-08-03 p-c367fdfbff202daaca6c5b6c (cited by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06, lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b)

```text
Art. 2. Treden in werking op 1 september 2012 :
1° de artikelen 17, b), 18, 19 en 20 van de wet van 7 november 2011 houdende fiscale en diverse bepalingen;
2° dit besluit.
```

### withholding-registration-royal-decree-2012-08-03 p-b6889dbf5302aa332e107e09 (context by lk-17dafe54-91e7-4bfd-a923-c98085dd6e06, lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b)

```text
Art. 3. Onze Minister bevoegd voor Financiën, Onze Minister bevoegd voor Sociale Zaken en Onze Minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 3 augustus 2012.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
S. VANACKERE
De Vice-Eerste Minister en Minister van Sociale Zaken en Volksgezondheid,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
```

### royal-decree-2014-02-11 p-462b5b246adc111b2f362f4f (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e)

```text
Artikel 1.De gegevensbank moet de door de [1 Gegevensbeschermingsautoriteit]1 vastgestelde veiligheidsstandaarden naleven, de veiligheid van de opgeslagen informatie verzekeren en volgens de regels der kunst worden opgezet en beheerd.
De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 31ter, § 1, derde lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet.
----------
(1)<KB 2022-11-22/05, art. 1, 002; Inwerkingtreding : 29-12-2022>
```

### royal-decree-2014-02-11 p-ee15cf39e84629e515719c78 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 2. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Informatie- en Communicatietechnologie.
De elektronische aanwezigheidsregistratie kan worden uitgevoerd via meerdere interactieve elektronische applicaties die door voornoemde Rijksdienst ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van de aanwezigheid van een bepaalde persoon op de arbeidsplaats.
```

### royal-decree-2014-02-11 p-71cb68001458447a03c3279a (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 3. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het kan ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens. Het betreft :
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de Kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door voornoemde Rijksdienst om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem
```

### royal-decree-2014-02-11 p-4e854163fe3416e25ad9ebc5 (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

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
Dossiernummer : 2014021105
Naar boven
Naar boven
```

### royal-decree-2014-02-11 p-e58022b4c58a122767dd15ac (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Titel
2014201196
11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen(NOTA : Raadpleging van vroegere versies vanaf 21-02-2014 en tekstbijwerking tot 19-12-2022)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 februari 2014
Nummer: 2014201196
bladzijde: 14399
Dossiernummer: 2014-02-11/05
Inwerkingtreding : 1 april 2014
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### royal-decree-2014-02-11 p-18f3c1f7dec3f33eac8340dd (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Inhoudstafel
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### cleaning-attendance-royal-decree-2024 p-8c5b538aa5e08c9402fbac7e (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e)

```text
Art. 3. De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 24, § 2, eerste lid, 2° en 3°, van de programmawet van 26 december 2022 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 24, § 1, eerste lid, 2°, van dezelfde wet.
```

### cleaning-attendance-royal-decree-2024 p-273e8ffee38d7aad92867bb5 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 4. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens bedoeld in artikelen 9 en 10 mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Beleid en Ondersteuning.
De gegevens met betrekking tot het tijdstip van de elektronische registraties kunnen worden uitgevoerd via meerdere interactieve elektronische applicaties die door de Rijksdienst voor Sociale Zekerheid ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes van een bepaalde persoon.
```

### cleaning-attendance-royal-decree-2024 p-598e2e53e1da91a14f50da5c (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 5. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het moet ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens.
Het betreft:
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document met een QR-code mits het is uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door de Rijksdienst voor Sociale Zekerheid om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem en de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-226f7afc-847c-41d2-9a54-1ea9a2e4260e, lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### social-penal-code-2010 p-66c5e3de4728d1292c11773a (context by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
Art. 131/1.
<Opgeheven bij W 2016-02-29/09, art. 25, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-621a99075fc591780ef6e9cc (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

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

### social-penal-code-2010 p-b1d77c0e52bdc7abce03cc72 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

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

### social-penal-code-2010 p-1c642a0746a68a49f06dbb14 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een
arbeidsongeval tot gevolg hebben gehad voor een werknemer.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1
----------
(1)<W 2016-02-29/09, art. 23, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-003709fc1eb89b6a2cc393ee (context by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
Art. 132/1. [1 Registratieplicht op tijdelijke of mobiele bouwplaatsen
Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van
voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouwplaats en zijn aanwezigheid niet
onmiddellijk en dagelijks registreert op de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 24, 017; Inwerkingtreding : 01-05-2016>
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 31quater.[1 § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. [3 De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.]3
[3 ...]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2, de maatregelen bedoeld in deze paragraaf nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 9, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 7, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 125, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 31quinquies.[1 Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
[3 Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 10, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 8, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 126, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
Art. 31sexies.[1 § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
[3 Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.]3
§ 3. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 11, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (context by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### programme-act-2026 p-06a50aa47a73d628a4081a40 (context by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
Art. 131. Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027.
HOOFDSTUK 2. - Verlies van het voordeel van RSZ-bijdrageverminderingen
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (context by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-7afb3b54ec56f29da1ac85f2 (context by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
2. Het voor advies voorgelegde ontwerp van koninklijk besluit wijzigt het koninklijk
besluit van 11 februari 2014 ‘tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid,
31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van
4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-fce0ffc083ee50d5236494c6 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen’ teneinde de mogelijkheid van een
anticipatieve registratie uit te sluiten.1
3. Het ontwerp vindt rechtsgrond in het in de aanhef vermelde artikel 31ter, §§ 1,
tweede lid, en 3,2 van de wet van 4 augustus 1996. Deze bepalingen machtigen de Koning om de
voorwaarden en de nadere regels te bepalen waaraan een elektronisch
aanwezigheidsregistratiesysteem moet beantwoorden, evenals de gelijkwaardige waarborgen
waaraan een alternatieve automatische registratiewijze moet beantwoorden.
Zoals de gemachtigde bevestigde, moet geen beroep worden gedaan op de algemene
uitvoeringsbevoegdheid die de Koning ontleent aan artikel 108 van de Grondwet.
VORMVEREISTEN
4. De gemachtigde bevestigde dat de adviezen van de Hoge Raad voor Preventie en
Bescherming op het Werk en van de Gegevensbeschermingsautoriteit werden gevraagd, maar nog
niet ontvangen.
Indien de aan de Raad van State voorgelegde tekst ten gevolge van het inwinnen van
de voornoemde adviezen nog wijzigingen zou ondergaan,3 moeten de gewijzigde of toegevoegde
bepalingen, ter inachtneming van het voorschrift van artikel 3, § 1, eerste lid, van de wetten op de
Raad van State, aan de afdeling Wetgeving worden voorgelegd.
‡LW-CBE[OEEAE-HJAIEUQ‡
1
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-47238a5ef17df6a6de24514b (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
Deze maatregel hangt samen met de wijzigingen die worden aangebracht in de wet van 4 augustus 1996 ‘betreffende
het welzijn van de werknemers bij de uitvoering van hun werk’ en in het Sociaal Strafwetboek bij de artikelen 120
tot 127 van het door de commissies van de Kamer van volksvertegenwoordigers aangenomen ontwerp van
programmawet (Parl.St. Kamer 2025-26, nr. 56-1378/28).
2
Vermits die paragraaf slechts één lid telt, is het niet zinvol om in de aanhef te verwijzen naar het eerste lid ervan.
3
Namelijk andere wijzigingen dan deze waarvan in dit advies melding wordt gemaakt of dan deze die ertoe strekken
tegemoet te komen aan hetgeen in dit advies wordt opgemerkt.
4/6 advies Raad van State/avis du Conseil d’État 79.084/16
ONDERZOEK VAN DE TEKST
Aanhef
5. De aanhef van het ontwerp dient in overeenstemming te worden gebracht met wat
hiervoor werd opgemerkt over de rechtsgrond ervan.
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-4507aefd9b2661495eef0229 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
Artikel 7
6. Luidens artikel 7 van het ontwerp treedt het te nemen besluit in werking “op de door
de Koning te bepalen datum en uiterlijk op 1 januari 2027”. Het is echter niet zinvol voor de Koning
om zichzelf een machtiging te verlenen.
De gemachtigde bevestigde dat wordt beoogd om het te nemen besluit op dezelfde
datum in werking te laten treden als de bepalingen van hoofdstuk 1 van titel 6 van de voormelde,
nog aan te nemen programmawet. Indien het de bedoeling is om die wettelijke bepalingen in
werking te laten treden bij het thans te nemen besluit,4 moet dat zo worden bepaald in de tekst en
moet de datum van inwerkingtreding ervan daarop worden afgestemd. Indien dat niet de bedoeling
is, kan bepaald worden dat het te nemen besluit in werking treedt op de datum van inwerkingtreding
van de betrokken artikelen van de programmawet.
*
‡LW-CBE[OEEAE-HJAIEUQ‡
4
Daarvoor kan als rechtsgrond een beroep worden gedaan op de artikelen 125 en 127 van het ontwerp van
programmawet, volgens dewelke de afdelingen 1 en 2 van hoofdstuk 1 van titel 6 ervan in werking treden “op de door
de Koning te bepalen datum en uiterlijk op 1 januari 2027”.
79.084/16 advies Raad van State/avis du Conseil d’État 5/6
1. En application de l’article 84, § 3, alinéa 1er, des lois sur le Conseil d’État,
coordonnées le 12 janvier 1973, la section de législation a fait porter son examen essentiellement
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-91c7af8b7b9eb5b1af06f69c (context by lk-2551526e-3b3f-4686-8dfe-486144fecdae)

```text
sur la compétence de l’auteur de l’acte, le fondement juridique et l’accomplissement des formalités
prescrites.
*
PORTÉE ET FONDEMENT JURIDIQUE DU PROJET
2. Le projet d’arrêté royal soumis pour avis modifie l’arrêté royal du 11 février 2014
‘portant exécution des articles 31ter, § 1er, alinéa 2 et § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies,
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (cited by lk-2551526e-3b3f-4686-8dfe-486144fecdae, lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### royal-decree-2007-12-27-gazette p-d5e8e6aa417cb84dcd45ee53 (context by lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b)

```text
Art. 35. Les décisions qui sont prises en exécution des dispositions Art. 35. De beslissingen die zijn genomen in uitvoering van de
de l’arrêté royal du 5 octobre 1978 portant exécution des articles 400 à bepalingen van het koninklijk besluit van 5 oktober 1978 tot uitvoering
404 et de l’article 408, § 2, 2°, du Code des impôts sur les revenus 1992 van de artikelen 400 tot 404 en van artikel 408, § 2, 2°, van het Wetboek
et des articles 30bis et 30ter, § 9, 2°, de la loi du 27 juin 1969 révisant van de inkomstenbelastingen 1992 en van de artikelen 30bis en 30ter,
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des § 9, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van
travailleurs, et de l’arrêté royal du 26 décembre 1998 portant exécution 28 december 1944 betreffende de maatschappelijke zekerheid der
des articles 400, 401, 403, 404 et 406 du Code des impôts sur les arbeiders, en van het koninklijk besluit van 26 december 1998 tot
revenus 1992 et de l’article 30bis de la loi du 27 juin 1969 révisant uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van
travailleurs, restent valables. 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders, blijven gel-
dig.
```

### royal-decree-2007-12-27-gazette p-085febe83d7b63c5528017cd (cited by lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b)

```text
Art. 36. A moins que les nouvelles règles ne soient plus avantageu- Art. 36. Tenzij de nieuwe regels voordeliger zijn voor de betrokken
ses pour l’entrepreneur concerné, les demandes d’enregistrement et les aannemer, worden de aanvragen tot registratie en de verzoekschriften
requêtes en radiation pour lesquelles aucune décision définitive n’est tot schrapping waarover op de datum van inwerkingtreding van dit
intervenue à la date de l’entrée en vigueur de cet arrêté, seront traitées besluit nog geen definitieve beslissing is getroffen, verder behandeld
selon les règles définies dans l’arrêté royal du 26 décembre 1998 portant volgens de regels die zijn opgenomen in het koninklijk besluit van
exécution des articles 400, 401, 403, 404 et 406 du Code des impôts sur 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404
les revenus 1992 et de l’article 30bis de la loi du 27 juin 1969 révisant en 406 van het Wetboek van de inkomstenbelastingen 1992 en van
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des artikel 30bis van de wet van 27 juni 1969 tot herziening van de
travailleurs. besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders.
```

### royal-decree-2007-12-27-gazette p-3c85a0304bc33e64fc0911be (context by lk-2da9e444-dd7a-4d9d-aabb-d4b189b6e38b)

```text
Art. 37. Les renseignements fournis en exécution de l’arrêté royal du Art. 37. De inlichtingen verstrekt in uitvoering van het koninklijk
12 août 1994 portant exécution de l’article 30ter, § 7, deuxième alinéa, de besluit van 12 augustus 1994 tot uitvoering van artikel 30ter, § 7,
la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 tweede lid, van de wet van 27 juni 1969 tot herziening van de
concernant la sécurité sociale des travailleurs et de l’arrêté royal du besluitwet van 28 december 1944 betreffende de maatschappelijke
26 décembre 1998 portant exécution des articles 400, 401, 403, 404 et 406 zekerheid der arbeiders en van het koninklijk besluit van 26 decem-
du Code des impôts sur les revenus 1992 et de l’article 30bis de la loi du ber 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de
sécurité sociale des travailleurs, restent encore valables pour l’applica- wet van 27 juni 1969 tot herziening van de besluitwet van 28 decem-
tion des articles 30 et 31. ber 1944 betreffende de maatschappelijke zekerheid der arbeiders,
blijven onverminderd geldig voor de toepassing van de artikelen 30
en 31.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-9d33aedcb62812ea4d5bc82a (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Tekst
```

### sunday-work-distribution-royal-decree-1987-12-03 p-bd3fc185309b11d252f44ad5 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :
- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;
- het Paritair Comité voor de zelfstandige kleinhandel;
- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;
- het Paritair Comité voor de grote kleinhandelszaken;
- het Paritair Comité voor de warenhuizen.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-dec4166fdf5f1ab63c6d56b9 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :
- de beenhouwerijen, de bakkerijen en de banketbakkerijen;
- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;
- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.
(- de dagbladondernemingen;
- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;
- de winkels van genees- en heelkundige toestellen;
- de tabakswinkels;
- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>
```

### sunday-work-distribution-royal-decree-1987-12-03 p-585fae5eb234cf519fc00fac (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3. (Omwille van bijzondere en voorbijgaande omstandigheden of ter gelegenheid van om het even welke manifestatie of van een braderij, kunnen de werknemers de ganse dag worden tewerkgesteld gedurende :
- drie zondagen per kalenderjaar, vrij te kiezen door de werkgever,
- drie bijkomende zondagen per kalenderjaar, vrij te kiezen door de werkgever, voor zover hij gebonden is door een collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan waaronder hij ressorteert, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een collectieve arbeidsovereenkomst afsluiten, overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen de onderneming, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week.) <KB 2007-11-27/30, art. 1, 003; Inwerkingtreding : 21-12-2007>
Deze werknemers kunnen enkel op zondag worden tewerkgesteld voorzover :
- zij vrijwilligers zijn;
- zij gewoonlijk worden tewerkgesteld in de winkel die overeenkomstig de wet van 22 juni 1960 tot invoering van een wekelijkse rustdag in handel en ambacht open mag zijn;
- zij ingeschreven zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitvoert.
Onverminderd de bepalingen van de wet van 22 juni 1960, brengt de werkgever, die gebruik wenst te maken van de bij dit artikel voorziene afwijking, ten minste vierentwintig uren vooraf de inspecteur-districtshoofd van de Inspectie van de sociale wetten, bevoegd voor de plaats waar de winkel gelegen is, en de vakbondsafvaardiging op de hoogte.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-6248f754dc1d1100fc7dcdc9 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 4. Het koninklijk besluit van 30 december 1920 waarbij de aan winkeliers en haarkappers verleende toelating, om hun personeel 's zondagsmorgens voor de arbeid te mogen gebruiken, wordt ingetrokken voor de gemeenten Anderlecht, Oudergem, Brussel, Elsene, Etterbeek, Koekelberg, Laeken, Schaarbeek, Sint-Gillis, Sint-Jans-Molenbeek, Sint-Joost-ten-Node, Sint-Lambrechts-Woluwe, Sint-Pieters-Jette, Ukkel, Vorst en Watermaal-Bosvoorde en het koninklijk besluit van 9 oktober 1922 houdende verbod, voor haarkappers en winkeliers der steden Gent, Luik en voorsteden alsmede voor winkeliers der stad Antwerpen en voorsteden, om hun personeel voortaan 's zondagsmorgens voor de arbeid te gebruiken worden opgeheven.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-0fbcf171193685f95218915b (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 5. Dit besluit treedt in werking op 15 december 1987.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-8762642ded1f0d5e368f3131 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 6. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-65e47cfa2a861006a01cfa35 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Aanhef
Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;
Gelet op het advies van de Nationale Arbeidsraad;
.....
Gelet op de dringende noodzakelijkheid;
Overwegende dat de werkgevers en de werknemers uit de distributiesector onverwijld moeten ingelicht zijn van de bepalingen die de tewerkstelling van werknemers op zondag regelen en dit vooral met het oog op de eindejaarsfeesten;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
.....
```

### sunday-work-distribution-royal-decree-1987-12-03 p-05d1359daafc6e0b4957deeb (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Wijziging(en)
Koninklijk Besluit van 27-11-2007 gepubliceerd op 11-12-2007
Gewijzigd artikel :3
Koninklijk Besluit van 18-05-1989 gepubliceerd op 01-06-1989
Gewijzigd artikel :2
```

### labour-act-1971 p-436105e921b38c5a30d79880 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-c41018141022578d322ead46 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### royal-decree-2007-12-27 p-afa8aedf26663a8db348c936 (context by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Art. 19. In het KB/WIB 92 wordt het opschrift van Hoofdstuk III, Afdeling XIII, vervangen door :
" Hoofdelijke aansprakelijkheid voor de belastingschulden van een aannemer (Wetboek van de
inkomstenbelastingen 1992, artikelen 403, 404 en 406)".
```

### royal-decree-2007-12-27 p-d07bbd445e2ccfcaf7eae58f (cited by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Art. 20. Artikel 207, KB/WIB 92, vervangen door het koninklijk besluit van 26 december 1998, wordt vervangen
als volgt :
" Art. 207. Het krachtens artikel 403, van hetzelfde Wetboek ingehouden bedrag moet worden gestort bij de
ontvanger die door de leidinggevende ambtenaar van de administratie bevoegd voor de invordering van de
inkomstenbelastingen wordt aangewezen.
De betaling van het ingehouden bedrag moet worden verricht op hetzelfde tijdstip als de betaling aan de
aannemer en uitsluitend door storting of overschrijving op de postrekening van de aangewezen ontvanger.
Op het stortings- of overschrijvingsbewijs moet naast de naam, het adres en het ondernemingsnummer van de
in het vorig lid bedoelde aannemer, de vermelding "Art. 403 WIB 92", voorkomen, zomede de datum en het
nummer van de factuur waarop de betaling betrekking heeft.
Gelijktijdig met de vermelde storting of overschrijving, zendt degene die de storting moet verrichten, aan de
ontvanger een afschrift van de facturen waarop de betaling betrekking heeft. "
```

### royal-decree-2007-12-27 p-91cc5fa85dbcef46cd323464 (cited by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Art. 21. Artikel 208, KB/WIB 92, vervangen door het koninklijk besluit van 26 december 1998, wordt vervangen
als volgt :
" Art. 208. Het in artikel 403, § 5, tweede lid bedoelde attest is geldig gedurende twintig dagen volgend op de
uitreiking ervan door de bevoegde ontvanger. ".
```

### royal-decree-2007-12-27 p-a58ee9a241d0e336461f9c4d (cited by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Art. 22. Artikel 209, KB/WIB 92, vervangen door het koninklijk besluit van 26 december 1998, wordt vervangen
als volgt :
" Art. 209. § 1. De persoon op wiens schuldvordering het gestorte bedrag werd ingehouden kan, wanneer zijn
achterstallige belastingen volledig zijn aangezuiverd, bij de in artikel 207 bedoelde ontvanger een aanvraag om
teruggaaf van het overschot van de gedane stortingen indienen.
De aanvraag dient inzonderheid te vermelden de naam, het adres en in voorkomend geval het
ondernemingsnummer van degene die de inhouding en de storting heeft gedaan, de datum van die storting,
alsmede de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur
waarop de storting betrekking had.
De aanvraag om teruggaaf geschiedt door middel van een formulier waarvan het model wordt vastgesteld door
de leidinggevende ambtenaar van de administratie bevoegd voor de invordering van de inkomstenbelastingen.
```

### royal-decree-2007-12-27 p-eba5bf61355d7d25f421031b (cited by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
§ 2. Het in § 1 bedoelde overschot wordt ten spoedigste en uiterlijk binnen een termijn van twee maanden te
rekenen vanaf de regelmatig ingediende aanvraag om teruggaaf, door de ontvanger aan de aanvrager
overgemaakt.
```

### royal-decree-2007-12-27 p-39545a52db508118056192e9 (context by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
§ 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend overeenkomstig het voornoemde artikel
406, §§ 1 en 2, geeft de ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de aanvrager met
vermelding van alle gegevens omtrent de aangezuiverde schulden. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-a6ed944058d8be9e80fc7d9b (context by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406
van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot
herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders,
wordt opgeheven.
HOOFDSTUK IX. - Inwerkingtreding.
```

### royal-decree-2007-12-27 p-0daa2fb36853f22c49081309 (cited by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Art. 43. Dit besluit treedt in werking op 1 januari 2008 met uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, §
1, laatste lid, die slechts van toepassing zijn op de aanvragen die worden ingediend vanaf de datum van
oprichting van de centrale registratiecommissie als bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27 p-9c6eb27dab8ed6bcdf683428 (context by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister die bevoegd is voor de Kruispuntbank van
Ondernemingen, Onze Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd is voor de
Ondernemingsloketten en Onze Minister die bevoegd is voor Werk zijn, ieder wat hem betreft, belast met de
uitvoering van dit besluit.
Pagina 9 van 9 Copyright Belgisch S taatsblad 18-02-2026
```

### royal-decree-2019-12-20 p-4de17cb490e0127e42e9d742 (context by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Artikel 17
In artikel 2 van hetzelfde besluit, hersteld bij het koninklijk besluit van 22 oktober 2013 en gewijzigd bij het koninklijk besluit van 16 december 2015, worden de woorden "in artikel 400, 1°, b, van het Wetboek van de inkomstenbelastingen 1992" vervangen door de woorden "in artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen".
HOOFDSTUK 7. - Opheffingsbepalingen
```

### royal-decree-2019-12-20 p-af8bff68b67868049df102cc (cited by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Artikel 18
De artikelen 207 tot 209 van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 worden opgeheven.
```

### royal-decree-2019-12-20 p-65560a534edf8d1cedc2ab6d (context by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Artikel 19
Het koninklijk besluit van 25 februari 2005 tot uitvoering van de artikelen 413bis tot 413sexies van het Wetboek van de inkomstenbelastingen 1992, wordt opgeheven.
```

### royal-decree-2019-12-20 p-527b6e3115979ecdcfa1eef4 (context by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Artikel 21
Afdeling 1 van hoofdstuk II van het ministerieel besluit van 17 juli 1970 tot uitvoering van het Wetboek van de met de Inkomstenbelastingen gelijkgestelde belastingen wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### royal-decree-2019-12-20 p-f7c3a3bb004328cfc277118c (cited by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Artikel 22
Dit besluit treedt in werking op 1 januari 2020.
```

### royal-decree-2019-12-20 p-44a91f0fc1ef827b9c0f6dc6 (context by lk-4954f3a4-6923-4429-90c3-ab96391da3b5)

```text
Artikel 23
De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 20 december 2019.
FILIP
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
A. DE CROO
```

### royal-decree-2014-02-11 p-d09c68cacab759c5260617ca (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 8. De inlichtingen voortvloeiend uit de in artikel 7 vermelde unieke identificatiesleutels zijn:
1° voor de identificatiegegevens van de natuurlijke persoon : naam, voornamen, nationaliteit en geboortedatum;
2° voor de arbeidsplaats : naargelang van het geval, het postadres, de geografische omschrijving van de ligging van de tijdelijke of de mobiele bouwplaats of de coördinaten van de ligging van de arbeidsplaats bepaald met behulp van een geolokalisatiesysteem;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of de mobiele bouwplaats.
Volgende hoedanigheden worden in aanmerking genomen : werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever, bouwdirectie belast met de controle op de uitvoering indien het een natuurlijke persoon betreft of diens vertegenwoordiger, bouwdirectie belast met het ontwerp indien het een natuurlijke persoon betreft of diens vertegenwoordiger, projectcoördinator, coördinator van de uitvoering;
4° voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is : het ondernemingsnummer, de naam, het adres en de rechtsvorm;
5° indien de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke of rechtspersoon in wiens opdracht een werk wordt uitgevoerd, namelijk het ondernemingsnummer van de medecontractant of het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid indien het een natuurlijke persoon betreft;
6° het tijdstip van de registratie :
Ingeval van onmiddellijke registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.
Ingeval van anticipatieve registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens. Hetzelfde geldt wanneer de betrokken gegevens worden gewijzigd of geannuleerd overeenkomstig artikel 10.
HOOFDSTUK 2. - Uitvoering van artikel 31ter, § 1, tweede lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk : gelijkwaardige minimumwaarborgen waaraan de in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### royal-decree-2014-02-11 p-cc87c613fed49858e80450a0 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 9. De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface die het mogelijk maakt de aanwezigheden hetzij onmiddellijk hetzij anticipatief te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 2 en 3 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### royal-decree-2014-02-11 p-0b0c73c734c4188d398d4119 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 10. Onder anticipatieve registratie verstaat men een registratie die op voorhand wordt uitgevoerd met behulp van een andere automatische registratiewijze in de zin van artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996. De anticipatieve registratie die door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers kan gebeuren voor een periode van maximum eenendertig kalenderdagen.
De gegevens die in het kader van een anticipatieve registratie worden meegedeeld dienen correct te zijn en het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs. Ze kunnen voor een bepaalde persoon worden geannuleerd tot op het einde van de dag waarop ze betrekking hebben.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e13d5c7e2ad47ec29a7c9659 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven.
```

### rsz-checkinatwork-portal p-753b96d5b3f9cbd9643a5bc0 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Algemene info
Voor wie is Checkinatwork?
Hoe registreert u?
Werken in onroerende staat
Activiteiten die behoren tot de vleessector
```

### rsz-checkinatwork-portal p-19b0e84c73ac8d4022de7e96 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Aanwezigheidsregistratie
Gebruiksaanwijzing
Noodprocedure .pdf - Nieuw venster
Checkinatwork - registreren
Checkinatwork - registreren via gateway
```

### rsz-checkinatwork-portal p-b76fdde6bb1541011120d141 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Aanmelding voor de nieuwsbrief
Inschrijven
Bekijk alle nieuwsbrieven Nieuw venster
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Checkinatwork
```

### rsz-ciao-leaflet-construction p-4edcc0eb2095a8d3b70bae2e (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Vanaf 1 april 2027 wijzigt de registratie Hoe doe je dat?
van aanwezigheden voor wie werken in
Je kunt je aanwezigheid op twee manieren registreren.
onroerende staat uitvoert of stortklaar beton
levert. Vanaf die datum moet je zelf, in ‘real 1. Met een smartphone
time’, je aanwezigheid op de werkplaats
Als je werkgever vraagt dat je je registreert met een
registreren. smartphone, heb je drie mogelijkheden:
• Je gaat naar de eigen app van je werkgever, waar je je
Dat doe je gemakkelijk en snel via een
aanwezigheid registreert.
smartphone of een toepassing van je
• Je krijgt van je werkgever een QR-code of een weblink.
werkgever. Die brengt je naar Check in and out at work, waar je je
aanwezigheid registreert.
• Je gaat zelf naar de onlinedienst Check in and out
at work, waar je de nodige gegevens invult en de
Waarom moet je dit doen? registratie uitvoert.
Met deze verplichting wil de overheid weten wie er op de Hou wel rekening met het volgende:
werkplek aanwezig is in het kader van de veiligheid van • Bij de laatste twee mogelijkheden moet je je
```

### rsz-ciao-leaflet-construction p-adb995d376d6050a86c68b41 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
de werkplek en om sociale fraudebestrijding efficiënter aanmelden met Itsme of de MyGov app. Installeer dus
te maken. zeker één van deze apps. Niet-Belgen melden zich aan
via eIDAS of e-mail TOTP.
• Activeer de geolocatie op de smartphone.
Wanneer moet je je registreren? 2. Met je badge of een ander middel
Je werkgever kan er ook voor kiezen om de registratie
Je moet registreren wanneer je: automatisch uit te voeren als je je registreert met je
• aankomt op de werkplaats (IN) badge of met een ander middel van je werkgever.
Voer je werken in onroerende • de werkplaats verlaat (OUT)
staat uit of lever je stortklaar Je moet je aanwezigheid onmiddellijk en ter plaatse
(in ‘real time’) registreren.
beton?
Meer informatie
Dan moet je vanaf 1 april 2027 Twijfel je ergens over?
Wie doet wat? Neem dan zeker contact op met je werkgever.
zelf je aanwezigheid op de
Je registreert je aanwezigheid in Als je deze informatie graag met wat meer
werkplek registreren, in real een onlinedienst van de overheid: details naleest, scan dan de code of bezoek
checkinandout.fgov.be.
time. Check in and out at work.
```

### rsz-ciao-leaflet-construction p-e269421b5f32aa4a895c40c4 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Vraag aan je werkgever hoe je
de registratie uitvoert.
Jij kunt je registratie nakijken
en je werkgever kan dat ook.
FEDERALE OVERHEIDSDIENST
Werkgelegenheid, Arbeid
en Sociaal Overleg
Check in and out at work
```

### workinginbelgium-check-in-and-out-at-work p-3259d9da7471d04c34726735 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Wettelijke basis
De wettelijke basis voor de aanwezigheidsregistratie in de schoonmaaksector vindt u in de Programmawet 26/12/2022, titel 4, hoofdstuk 1, art. 22 tot 48, en hoofdstuk 2, art. 49 (§9 art. 30 bis van de wet van 27/06/69).
De wettelijke basis van de aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten, en de levering van stortklaar beton vindt u in afdeling 4 van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van het werk.
```

### workinginbelgium-check-in-and-out-at-work p-19ea28f96f39d33b06db5f21 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Meer informatie
Lees ook:
het volledige overzicht van het toepassingsgebied op de pagina Check in and out at work op het portaal Onderneming van de sociale zekerheid
alles over de aanwezigheidsregistratie met een smartphone of via een webservice, op de pagina ‘Hoe registreren uw medewerkers aanwezigheden in Check in and out at work?’ op het portaal Onderneming
```

### workinginbelgium-check-in-and-out-at-work p-b3e24de8eb5b6e2dfc374232 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Onlinedienst
Raadpleeg de aanwezigheidsregistraties
```

### rsz-checkinatwork-citizen-page p-ad97fcbfa2f55608dff50c1c (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
De gateway
Hier gebeurt de registratie op de werkplaats. De aangevende aannemer stelt een computer ('gateway') beschikbaar waarmee je je aanwezigheid kunt registreren.
Je kunt dat doen met:
je eID,
je rijksregisternummer,of
je Limosa-aangiftenummer.
Ontdek hoe de gateway precies werkt
```

### rsz-checkinatwork-citizen-page p-22cb915a9a953b7386582051 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
De webservice
Als je werkgever je aanwezigheidsregistratie via de webservice uitvoert, hoef je voor je registratie op Checkinatwork niets te doen. In dat geval registreer je je op je werkplaats zoals je dat gewend bent en ben je in orde met je aanwezigheidsregistratie. De relevante gegevens worden dan automatisch doorgestuurd naar de databank van de sociale zekerheid. Je kunt de registratie van je aanwezigheden altijd op je desktop of smartphone nakijken.
Tonen/Verbergen
Zie de informatie over Checkinatwork
```

### rsz-checkinatwork-citizen-page p-e1f0fa84afac9dfbc80deeb9 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Onlinedienst
Registreer je aanwezigheid
Noodprocedure .pdf - Nieuw venster
```

### rsz-checkinatwork-webservice-page p-9a8ae36cbd7843f7ebfd437e (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-webservice-page p-1e9cba2ca1270dc53463effc (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Aanwezigheidsregistratie via webservice
Als u de webservice van de RSZ als transmissiekanaal gebruikt, registreren uw medewerkers zich met een badge, track and trace, of een andere toepassing. U kunt met de webservice de aanwezigheidsregistraties van uw personeel en van uw onderaannemers raadplegen.
Uw bestaande systeem communiceert met de webservice om aanwezigheden op werkplaatsen te registreren. U kunt de webservice integreren in uw plannings-, track-and-trace- of registratiesysteem. Neem contact op met uw softwareleverancier om de REST-webservice te installeren.
```

### rsz-checkinatwork-webservice-page p-476d8af9648181a65eddddf6 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Stappen voorafgaand aan de integratie van de REST-webservice
Zoals bij elke REST-API (Representational State Transfer API), moet u vóór de integratie van de REST-webservice in uw IT-systeem een aantal stappen doorlopen:
Registreer uw onderneming op dit portaal en stel een Hoofdtoegangsbeheerder aan.
Configureer het REST-kanaal in Chaman.
Vraag een toegangstoken aan.
Gebruik het toegangstoken voor de oproepen.
Raadpleeg de REST Documentation-website (in het Engels) Nieuw venster voor technische informatie over deze stappen.
```

### rsz-checkinatwork-webservice-page p-b98d0f43702bce13aae722c8 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
REST-webservice van Check in and out at work
Met de REST-webservice van Check in and out at work integreert u het beheer van de aanwezigheden gemakkelijk in uw bestaande systeem. Met de REST-webservice kunt u:
de aanwezigheid van werknemers registreren
de aanwezigheden van werknemers en eventuele opmerkingen raadplegen
De aanwezigheden moeten onmiddellijk en ter plaatse (in ‘real time’) geregistreerd worden. Daarna voert het systeem een asynchrone verwerking uit om eventuele opmerkingen bij deze registraties op te zoeken. Na enkele ogenblikken zijn de resultaten van de verwerking beschikbaar voor raadpleging.
```

### rsz-checkinatwork-webservice-page p-b9be1eb694a99ac4497683a7 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Versies van de REST-webservice voor Check in and out at work
Versie 1.4.1
Documentatie OpenAPI 1.4.1 .zip - Nieuw venster
Handleiding
Gebruikershandleiding REST-webservice .pdf - Nieuw venster
```

### rsz-checkinatwork-webservice-page p-2ce8f03f46273a548ff430e0 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Omgevingen
De RSZ biedt 2 omgevingen met de volgende endpoints:
Omgeving Adres
Simulatie https://services-sim.socialsecurity.be/REST/presenceRegistration/v1
Productie https://services.socialsecurity.be/REST/presenceRegistration/v1
Uw tests moet u uitvoeren in de simulatieomgeving.
De productieomgeving mag alleen echte gegevens bevatten, van personen die daadwerkelijk hun aanwezigheid registreren.
Opgelet
De RSZ kent geen certificering toe aan de oplossingen van uw softwareleverancier, ook al functioneren ze met de webservices die de RSZ ter beschikking stelt. Dit is namelijk niet de taak van de RSZ.
Onthoud ook dat het feit dat u een beroep doet op een oplossing/software die door een leverancier beheerd wordt, u niet vrijstelt van de aansprakelijkheid die voortvloeit uit de toepassing van de wet.
REST-webservice
Release note versie 1.7 (11/12/2025) Release note versie 1.4 (22/08/2024)
Go!
```

### rsz-checkinatwork-webservice-page p-e1fd0ac09dc92f6b98f96248 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e)

```text
Check in and out at work
Voor wie is Check in and out at work?
Hoe registreert u aanwezigheden?
Veelgestelde vragen voor schoonmaakactiviteiten .pdf - Nieuw venster
Pragmatische oplossingen voor schoonmaakactiviteiten .pdf - Nieuw venster
Procedures bij technisch defect, nalatigheid of vergissing .pdf - Nieuw venster
```

### rsz-checkinatwork-rest-user-guide-1-4 p-e443d6b05121348681387164 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Antwoord ........................................................................................................................................................ 27
Voorbeeld ........................................................................................................................................................ 28
Versie 1.4 2
Versie 1.4 3
Aanwezigheidsregistratie in de toepassing Check in and out
at work
Een aanwezigheidsregistratie komt overeen met het registreren van een IN- of OUT-beweging van een werker
op een arbeidsplaats.
Er zijn twee soorten registraties mogelijk afhankelijk van het werk dat wordt uitgevoerd:
• IN: begin van een prestatie of einde van een pauze, of aankomst op de werkplaats;
• OUT: einde van een prestatie of begin van een pauze, of vertrek van de werkplaats.
Elke aanwezigheidsregistratie bevat de volgende gegevens:
• De werker, geïdentificeerd aan de hand van zijn INSZ;
• De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;
• De datum en het tijdstip van registratie;
• De referte naar de aangifte in Catena waaraan de registratie gekoppeld is.
Check in and out at work (CIaO) is de toepassing waarmee aanwezigheidsregistraties van werkers in de
betrokken sectoren kunnen worden geregistreerd en geraadpleegd.
Er zijn twee manieren om registraties uit te voeren:
• via de mobiele toepassing CIaO;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-f2d5dd83c742baa894a3013d (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
• via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand
registratiesysteem.
Dit document beschrijft de functionele aspecten van de REST-webservice PresenceRegistration.
Versie 1.4 4
Voorbereiding
Voor het gebruik van de REST-webservice PresenceRegistration moeten enkele voorbereidende stappen
worden uitgevoerd. Deze stappen worden beschreven in de REST-documentatie van de Sociale Zekerheid.
(https:/www.rest-documentation.socialsecurity.be)
Ondernemingen die al gebruikmaken van andere diensten van de Sociale Zekerheid, hebben mogelijk
bepaalde hieronder beschreven stappen al doorlopen.
De belangrijkste vereisten zijn:
• identificatie van de werkgever;
• het aanmaken of verkrijgen van een certificaat;
• het aanmaken van een webserviceaccount in Channel Management. (Activating and managing
your REST channel in Chaman | REST Documentation.)
Voor Check in and out at work moet het webserviceaccount:
• van het type REST zijn;
• beschikken over de beveiligde autorisatie "Check In And Out @ Work".
Versie 1.4 5
Swagger
```

### rsz-checkinatwork-rest-user-guide-1-4 p-c1ece5c8a28d3fb7504db1c8 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Swagger is een bestand in YAML-formaat, een standaard voor gegevensrepresentatie. De Swagger van
PresenceRegistration beschrijft de methoden en velden. U kunt dit terugvinden op het portaal van de Sociale
Zekerheid, onderaan de volgende pagina:
https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/general/how-to-
register.htm
Versie 1.4 6
Functioneringssysteem
De RSZ stelt aan de werkgevers een webservice ter beschikking waarmee ze:
• de aanwezigheden van hun werkers in Check in and out at work kunnen registreren, en
• de aanwezigheden van hun werkers en eventuele opmerkingen kunnen raadplegen.
Omgevingen
De RSZ stelt twee omgevingen ter beschikking met de volgende eindpunten:
Omgevingen Adres
Simulatie https://services-sim.socialsecurity.be/REST/presenceRegistration/v1
Productie https://services.socialsecurity.be/REST/presenceRegistration/v1
De testen moeten worden uitgevoerd in de Simulatieomgeving. Wat betreft Chaman en OAuth wordt de
Productie-omgeving gebruikt voor zowel Simulatie als Productie van de webservice REST
PresenceRegistration.
De Productieomgeving mag alleen gegevens bevatten van daadwerkelijk uitgevoerde prestaties.
Softwareleveranciers
```

### rsz-checkinatwork-rest-user-guide-1-4 p-4717a5e587848c87d19fb144 (cited by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Dit onderdeel richt zich tot softwareleveranciers die hun diensten wensen aan te bieden aan ondernemingen die
onder Check in and out at work vallen.
Gebruiksscenario: registraties verzenden
Wanneer een softwareoplossing uitsluitend wordt gebruikt om aanwezigheidsregistraties naar de Sociale
Zekerheid te verzenden, volstaat het certificaat van de softwareleverancier.
Gebruiksscenario: registraties raadplegen
Wanneer een softwareoplossing eveneens de raadpleging van aanwezigheidsregistraties of bijhorende
opmerkingen aanbiedt, moet het certificaat van de klant worden gebruikt.
In dat geval moet de klant:
• een self-signed certificaat genereren;
Versie 1.4 7
• dit certificaat registreren in Channel Management;
• de omgeving waarop de toepassing wordt gehost ter beschikking stellen.
Versie 1.4 8
Asynchroniteit
De berekening van de opmerkingen die gekoppeld zijn aan een aanwezigheidsregistratie gebeurt niet synchroon.
Voor deze berekening zijn controles nodig waarbij verschillende systemen en diensten van de Sociale Zekerheid
betrokken zijn.
Daarom maakt de REST-webservice PresenceRegistration een onderscheid tussen:
• het registreren van aanwezigheden;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eefa8d21888b7ebcdd0a1e58 (context by lk-4b84b0ee-711f-4b89-ab06-e85701bca69e, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
• het raadplegen van aanwezigheden en hun opmerkingen.
Standaardverloop
Creatie
• De gebruiker moet het creatie-endpoint gebruiken om de aanwezigheden in te dienen.
(/presenceRegistrations/registerInBulk)
• Vervolgens ontvangt u één van de volgende codes:
o 200: in dit geval bevat het antwoord evenveel objecten als aanwezigheidsregistraties die
door de gebruiker zijn aangemaakt. Voor elke registratie bevat het bijbehorende object twee
elkaar uitsluitende eigenschappen :
▪ createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde
aanwezigheidsregistratie. Er moet worden opgemerkt dat de eigenschap 'remarks'
leeg is. Zoals eerder vermeld, is de verwerking van opmerkingen asynchroon.
Daarom worden opmerkingen nog niet berekend bij het aanmaken van de
aanwezigheidsregistratie in Check in and out at work. Als deze eigenschap leeg is,
geeft dit aan dat er een fout is opgetreden bij het creëren van de aanwezigheid.
Deze fout wordt beschreven in de eigenschap ‘notCreatedPresenceRegistration’.
▪ notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat
er een fout is opgetreden bij het creëren van de aanwezigheid. Het probleem wordt
beschreven in de eigenschappen van dit object:
▪ ‘presenceRegistrationSubmitted’: zoals de naam al aangeeft, bevat deze
```

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-57eb9e5f-8aba-4471-a767-051a1448963e)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### rsz-ciao-employer-page p-939b2b9a6f9b9447edfb94ff (context by lk-57eb9e5f-8aba-4471-a767-051a1448963e)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-ciao-employer-page p-adde38ff67dfbc2ddda3fed0 (cited by lk-57eb9e5f-8aba-4471-a767-051a1448963e)

```text
Check in and out at work
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden .
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie IN en OUT wordt uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro (Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131).
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Check in and out at work is de onlinedienst voor het registreren van aanwezigheden op het werk in geselecteerde sectoren.
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-57eb9e5f-8aba-4471-a767-051a1448963e, lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### royal-decree-2014-02-11 p-f912da2f754f71af75f9143b (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Art. 15. De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever, de vertegenwoordiger van het openbaar bestuur bij een overheidsopdracht, de bouwdirectie belast met het ontwerp, de bouwdirectie belast met de controle op de uitvoering en de coördinator inzake veiligheid en gezondheid in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze.
```

### royal-decree-2014-02-11 p-2e8ae3f48a88e0b23afd6aae (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Art. 16. Elke in artikel 31sexies, § 2, van voornoemde wet van 4 augustus 1996 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel.
HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Art. 17. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :
1° de in artikel 31bis, § 1, eerste lid, 1°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 31bis, § 1, eerste lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
3° de in artikel 31bis, § 1, eerste lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
4° de in artikel 31septies, derde lid, 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
5° de in artikel 31septies, derde lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 6. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-c592341104ba9553ccff9876 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 11. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om:
1° de in artikel 23, 2°, van de programmawet van 26 december 2022 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 23 van de programmawet van 26 december 2022 bedoelde natuurlijke personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die vaststellen dat de sociale persoonsgegevens niet op nauwkeurige, volledige of juiste wijze zijn opgeslagen, kunnen een aanvraag tot rechtzetting indienen bij de Rijksdienst voor Sociale Zekerheid.
De in artikel 23 van de programmawet van 26 december 2022 bedoelde personen die hun recht tot rechtzetting uitoefenen, zullen, ter ondersteuning van hun aanvraag, alle bewijsstukken die in aanmerking kunnen worden genomen, moeten indienen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK IV. - Uitvoering van artikel 37, vijfde lid, van de programmawet van 26 december 2022
```

### presence-registration-act-2013-12-08 p-2d48060660ea96eb7bf9df23 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
§ 3. Na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.".
```

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 9. In dezelfde afdeling 4, wordt een artikel 31quater ingevoegd, luidende :
"Art. 31quater. § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.
Indien de registratie gebeurt op een andere plaats treffen zij de nodige maatregelen opdat deze registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, de maatregelen bedoeld in deze paragraaf nader bepalen."
```

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### rsz-ciao-employer-page p-73690db743d47a0ba420829d (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Informeer uw medewerkers
Breng uw medewerkers op de hoogte van de verplichting tot registratie en de manier waarop ze zich kunnen registreren:
Brochure voor medewerkers .pdf - Nieuw venster
Poster 1 voor de werkplaats .pdf - Nieuw venster
Poster 2 voor de werkplaats .pdf - Nieuw venster
```

### rsz-ciao-who p-487602b358727ca124d4c4dc (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### rsz-ciao-who p-1a5c618601d342f94901b74c (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten, en stagiairs gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen.
```

### rsz-ciao-who p-bfa84f645166527572e18812 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53, lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Fouten in de registratie melden
Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden.
Zelfstandigen nemen contact op met de RSZ voor eventuele wijzigingen in hun registraties.
```

### workinginbelgium-check-in-and-out-at-work p-907c9b5d1e34a8a465c4765a (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Wat betekent Check in and out at work voor andere werken in onroerende staat?
```

### workinginbelgium-check-in-and-out-at-work p-2eb271f344e826ff4c94173c (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Welke werken in onroerende staat moeten geregistreerd worden?
De aanwezigheidsregistratie zal vanaf 1 april 2027 verplicht zijn voor iedereen die bepaalde werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton uitvoert op een werkplaats waarvan de totale kost, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
De aanwezigheidsregistratie is verplicht zodra dit bedrag bereikt is, aan het begin van de werken of tijdens de werken.
```

### workinginbelgium-check-in-and-out-at-work p-fcc6baffc68bf812b21c946c (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Wat moet er precies geregistreerd worden?
Iedereen die bepaalde werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton uitvoert, zal de eigen aankomst op en het vertrek van de werkplaats moeten registreren.
Er zijn twee soorten registraties: in en out. De registratie ‘in’ gebeurt wanneer de persoon die het werk uitvoert op de werkplaats aankomt. De registratie ‘out’ gebeurt wanneer de persoon die het werk uitvoert de werkplaats verlaat.
```

### workinginbelgium-check-in-and-out-at-work p-97a1cba0740e7e32089681ac (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Wie is verantwoordelijk voor de registratie in Check in and out at work?
De verantwoordelijkheid voor de registratie ligt zowel bij de onderneming die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. Als werkgever kunt u de registratie niet op voorhand doen.
```

### workinginbelgium-check-in-and-out-at-work p-e07971dba20d4822bfd7ac02 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Werkgevers
Als werkgever, aannemer of onderneming dat een contract heeft met een opdrachtgever gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
U moet ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers geregistreerd zijn. Daarvoor moet u:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen,
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank,
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats, en
uw personeel informeren over de registratieprocedure.
```

### beswic-check-out-at-work-2026-10-09 p-2dba88609328825894a05e79 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Van Check In at Work naar Check Out at Work
De wettelijke basis van de verplichte aanwezigheidsregistratie werd gelegd door de wet van 8 december 2013, die de bepalingen inzake elektronische aanwezigheidsregistratie invoegde in de welzijnswet van 4 augustus 1996. De praktische modaliteiten werden vervolgens vastgelegd in het Koninklijk besluit van 11 februari 2014 tot uitvoering van de betrokken artikelen van de welzijnswet. Hierdoor werd de elektronische registratie verplicht voor personen die werkzaamheden uitvoeren op bepaalde tijdelijke of mobiele bouwplaatsen.
Van 1 april 2014 tot en met 29 februari 2016 was dit verplicht vanaf een totale werfwaarde van 800.000 euro. Vanaf 1 maart 2016 werd dit verlaagd naar 500.000 euro.
```

### beswic-check-out-at-work-2026-10-09 p-b278fda4a3de262f73aafe01 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Programmawet van 30 mei 2026 en uitvoeringsbesluit
Met de Programmawet van 30 mei 2026 heeft de federale wetgever het systeem grondig hervormd. Titel 6, hoofdstuk 1, artikelen 124 tot 131 van deze wet voeren een verplichte IN- én OUT-registratie in voor werken in onroerende staat. Hierdoor wordt niet alleen geregistreerd wanneer iemand een werf betreedt, maar ook wanneer die persoon de werf verlaat. Met deze artikelen worden de welzijnswet en het Sociaal Strafwetboek aangepast.
Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats. De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft. Het is de verantwoordelijkheid van de (onder)aannemer om ervoor te zorgen dat de elektronische check-out in de praktijk mogelijk is.
De nieuwe wettelijke bepalingen werden verder uitgewerkt in het Koninklijk besluit van 16 september 2026. Dit besluit past het bestaande KB van 11 februari 2014 aan de nieuwe wettelijke context aan en legt de praktische regels vast voor de IN- en OUT-registratie. Het besluit zorgt er onder meer voor dat de terminologie van de regelgeving wordt afgestemd op de wijzigingen uit de Programmawet en operationaliseert de nieuwe verplichting tot registratie bij het verlaten van de bouwplaats.
De maatregel past binnen het bredere federale beleid inzake de bestrijding van sociale fraude en moet tegelijk bijdragen tot een betere kennis van wie zich op elk moment op een bouwplaats bevindt, wat ook vanuit het oogpunt van veiligheid en noodsituaties een belangrijke meerwaarde biedt.
```

### beswic-check-out-at-work-2026-10-09 p-04779ecbd71dc9f6868c6033 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Meer informatie
Meer uitleg over de applicatie is beschikbaar op de portaalsite van de Federale Overheidsdienst Sociale Zekerheid:
voor de burger:
Checkinatwork (werken in onroerende staat),
Check In and Out at Work (schoonmaak);
voor de werkgever:
checkinatwork,
Check In and Out at Work.
Het advies van de Nationale Arbeidsraad (NAR) hierover kwam aan bod in volgend artikel: Bouwsector: adviezen rond asbest (HRPBW) en de aanwezigheidsregistratie voor werken in onroerende staat (NAR).
Op 2 juni 2026 gaf de Hoge Raad voor Preventie en Bescherming op het Werk (HRPBW) volgend advies: Advies nr. 281 van 2 juni 2026 over het ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen (PDF, 223 KB).
```

### rsz-ciao-who p-c9c319f46a54253e2f99066f (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Buitenlandse ondernemingen, zelfstandigen en werknemers
Informatie voor buitenlandse ondernemingen, zelfstandigen en werknemers is te vinden onder Check in and out at work op Working in Belgium Nieuw venster.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-5c94717b14946d7c5d8bf3b7 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Gebruikershandleiding
REST Webservice presenceRegistration
Check in and out at work
Versie Datum Aard van de wijzingen
1.0 01/03/2024 Eerste versie
1.1 03/06/2024 Herschrijving van de uitleg over OAuth
1.2 09/08/2024 Integratie van de aanpassingen van release 1.4
1.3 19/09/2025 Toevoeging uitleg “error 400”, referentie naar https://www.rest-
documentation.socialsecurity.be/ voor de toegang tot WS presence
registration
1.4 03/09/2026 Integratie van de aanpassingen van release 2.0.0
Versie 1.4 1
Inhoud
Aanwezigheidsregistratie in de toepassing Check in and out at work ...................................................................... 4
Voorbereiding ............................................................................................................................................................ 5
Swagger ................................................................................................................................................................. 6
Functioneringssysteem .............................................................................................................................................. 7
Omgevingen........................................................................................................................................................... 7
Softwareleveranciers ............................................................................................................................................. 7
Asynchroniteit ....................................................................................................................................................... 9
```

### rsz-checkinatwork-rest-user-guide-1-4 p-04504bc7505f89f235039925 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Standaardverloop .................................................................................................................................................. 9
Creatie ............................................................................................................................................................... 9
Raadpleging ..................................................................................................................................................... 11
Verwerkingstermijnen ..................................................................................................................................... 11
De opmerkingen .................................................................................................................................................. 12
Technische documentatie ........................................................................................................................................ 15
RegisterInBulk ...................................................................................................................................................... 15
Beschrijving ..................................................................................................................................................... 15
Aanvraag.......................................................................................................................................................... 15
Antwoord ........................................................................................................................................................ 17
Voorbeeld ........................................................................................................................................................ 18
Read by id ............................................................................................................................................................ 21
Beschrijving ..................................................................................................................................................... 21
Aanvraag.......................................................................................................................................................... 21
Antwoord ........................................................................................................................................................ 21
Voorbeeld ........................................................................................................................................................ 24
Search .................................................................................................................................................................. 25
Beschrijving ..................................................................................................................................................... 25
Aanvraag.......................................................................................................................................................... 25
Andere parameters ......................................................................................................................................... 27
```

### rsz-checkinatwork-rest-user-guide-1-4 p-a963f7f824dae890095d9816 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Dagelijks wordt een batchverwerking uitgevoerd waarbij de opmerkingen van registraties met status FAILED
opnieuw worden geëvalueerd volgens onderstaande termijnen.
Tijd na het aanmaken van
Frequentie van oproepen om opmerkingen op te halen
de aanwezigheid
Eén enkele oproep om de 5 seconden zolang de status van de opmerking
PENDING is. Als de geldigheid (validity) staat op:
van 0 tot 1 minuut • FAILED: de opmerkingen zullen niet meer veranderen tot de
volgende dag, omdat ze zijn verwerkt
• VALIDATED: de opmerkingen zullen niet meer veranderen omdat de
aanwezigheid als geldig beschouwd wordt
Eén enkele oproep. De opmerkingen zullen niet meer worden verwerkt tot
Op dag D + 1 de volgende batch (op dag D + 7), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden pas weer verwerkt bij de
Op dag D + 7 volgende batch (op dag D + 30), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden niet opnieuw verwerkt tot de
Op dag D + 30 volgende batch (op dag D + 90), en alleen als de geldigheid van de
aanwezigheid FAILED is.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Eén enkele oproep. De opmerkingen worden niet meer verwerkt, en alleen
Op dag D + 90
als de geldigheid van de aanwezigheid FAILED is.
Versie 1.4 14
Technische documentatie
RegisterInBulk
Beschrijving
De methode registerInBulk maakt het mogelijk om een of meerdere aanwezigheden te creëren (tot 200 per
aanvraag) met de volgende voorwaarde: de registraties moeten in real time plaatsvinden; registraties met
een vertraging van meer dan 10 minuten worden niet aanvaard. Deze aanwezigheden worden vervolgens
asynchroon verwerkt door Check in and out at work.
Aanvraag
HTTP POST /presenceRegistrations/registerInBulk
Body
De body van het verzoek moet een lijst van ‘presence’-objecten bevatten, vergelijkbaar met deze :
{
"items": [
{...},
{...}
]
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
}
Elk object moet overeenkomen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
De datum waarop de IN of OUT heeft
plaatsgevonden, in ISO 8601-
standaardformaat:
string <date- YYYY-MM-DDTHH:MM:SSZ
registrationDate Ja
time>
• YYYY-MM-DD voor de datum
• HH:MM:SS voor het uur
• Z om de zone of tijdzone weer te geven
waarin de datum wordt gegeven
string Het Rijksregisternummer (INSZ) van de werker die
ssin Ja
<^\d{11}$> de IN of OUT heeft gedaan
Versie 1.4 15
Het type aanwezigheid :
• IN: begin van een prestatie of einde van
string ["IN",
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8682cab9d0bf2bdcb82cb559 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
DOC 56 1378/024 DOC 56 1378/024
Belgische Kamer van Chambre des représentants
volksvertegenwoordigers de Belgique
20 maart 2026 20 mars 2026
ONTWERP VAN PROGRAMMAWET PROJET DE LOI-PROGRAMME
(art. 116 tot 129) (art. 116 à 129)
Verslag Rapport
namens de commissie fait au nom de la commission
voor Sociale Zaken, Werk en des Affaires sociales, de l’Emploi et
Pensioenen des Pensions
uitgebracht door par
mevrouw Ellen Samyn Mme Ellen Samyn
Inhoud Blz. Sommaire Pages
I. Inleidende uiteenzetting..................................................3 I. Exposé introductif............................................................3
II. Algemene bespreking......................................................4 II. Discussion générale........................................................4
A. Vragen van de leden...................................................4 A. Questions des membres.............................................4
B. Antwoorden van de minister.......................................5 B. Réponses du ministre.................................................5
C. Replieken van de leden..............................................6 C. Répliques des membres.............................................6
III. Stemmingen....................................................................6 III. Votes................................................................................6
Zie: Voir:
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-72772a730fffdeb02506a31c (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Doc 56 1378/ (2025/2026): Doc 56 1378/ (2025/2026):
001: Ontwerp van programmawet. 001: Projet de loi-programme.
002: Amendementen (Financiën). 002: Amendements (Finances).
003: Amendement (Sociale Zaken). 003: Amendement (Affaires sociales).
004: Amendementen (Financiën). 004: Amendements (Finances).
005 en 006: Bijlagen. 005 et 006: Annexes.
007 en 008: Amendementen. 007 et 008: Amendements.
009: Verslag van de eerste lezing (Pensioenen). 009: Rapport de la première lecture (Pensions).
010: Artikelen aangenomen in eerste lezing (Pensioenen). 010: Articles adoptés en première lecture (Pensions).
011: Verslag van de eerste lezing (Financiën). 011: Rapport de la première lecture (Finances).
012: Artikelen aangenomen in eerste lezing (Financiën). 012: Articles adoptés en première lecture (Finances).
013: Verslag (Economie). 013: Rapport (Économie).
014: Verslag van de eerste lezing (Werk). 014: Rapport de la première lecture (Emploi).
015: Artikelen aangenomen in eerste lezing (Sociale Zaken). 015: Articles adoptés en première lecture (Affaires sociales).
016: Verslag (Energie). 016: Rapport (Énergie).
017 tot 019: Amendementen. 017 à 019: Amendements.
020: Verslag (Mobiliteit). 020: Rapport (Mobilité).
021: Verslag (Gezondheid). 021: Rapport (Santé publique).
022: Verslag (Sociale Zaken). 022: Rapport (Affaires sociales).
023: Verslag (Zelfstandigen). 023: Rapport (Indépendants).
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-382351b3d3131cc0fede9024 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
COM Commissievergadering COM Réunion de commission
Motions déposées en conclusion d’interpellations
MOT Moties tot besluit van interpellaties (beigekleurig papier) MOT
(papier beige)
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/024 3
Dames en Heren, Mesdames, Messieurs,
Uw commissie heeft de artikelen 116 tot 129 van het Votre commission a examiné les articles 116 à 129
ontwerp van programmawet besproken tijdens haar du projet de la loi-programme au cours de sa réunion
vergadering van 3 maart 2026. du 3 mars 2026.
I. — INLEIDENDE UITEENZETTING I. — EXPOSÉ INTRODUCTIF
De heer Rob Beenders, minister van Consumenten- M. Rob Beenders, ministre de la Protection des
bescherming, Sociale Fraudebestrijding, Personen consommateurs, de la Lutte contre la fraude sociale, des
met een handicap en Gelijke Kansen, stelt het ontwerp Personnes handicapées et de l’Égalité des chances,
van programmawet titel 6 voor en geeft aan dat dit drie présente le projet de loi-programme titre 6 et indique qu’il
maatregelen bevat die tot doel hebben de strijd tegen contient trois mesures visant à renforcer la lutte contre
sociale fraude te versterken en de efficiëntie van de la fraude sociale et à améliorer l’efficacité des contrôles.
controles te verbeteren.
Het eerste luik betreft de invoering van een check- Le premier volet concerne l’introduction d’un système
outsysteem dat het reeds bestaande verplichte check- d’enregistrement au départ du chantier (check-OUT)
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-b4bdfe12e05e792dfd89132c (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
insysteem aanvult, dat sinds 2014 van toepassing is qui viendra compléter le système d’enregistrement des
boven een bepaalde financiële drempel. Deze drempel présences (check-IN) obligatoire déjà en vigueur depuis
werd in de loop der jaren geleidelijk verlaagd. Het huidige 2014 au-delà d’un certain seuil financier. Ce seuil a été
systeem laat toe de aankomst van werknemers op een progressivement abaissé au fil des ans. Le système
werf of werkplaats te registreren, maar maakt het niet actuel permet d’enregistrer l’arrivée des travailleurs sur
mogelijk om nauwkeurig vast te stellen wanneer een un chantier ou un lieu de travail, mais il ne permet pas
werknemer de werkplaats daadwerkelijk verlaat. De de déterminer avec précision le moment où un travailleur
invoering van een systeem dat zowel een check-in als quitte effectivement le lieu de travail. La mise en place
een check-out in real time voorziet en dat op 1 januari d’un système prévoyant à la fois un enregistrement à
2027 in werking zou treden, moet daarom zorgen voor l’arrivée et au départ, en temps réel, qui entrerait en
een betere traceerbaarheid van de aanwezigheid van vigueur le 1er janvier 2027, devrait donc permettre une
werknemers op de werkplaats. meilleure traçabilité de la présence des travailleurs sur
le lieu de travail.
De minister verduidelijkt dat deze maatregel een Le ministre précise que cette mesure vise un objectif
dubbel doel heeft. Enerzijds zal hij bijdragen tot een double. D’une part, elle contribuera à renforcer la lutte
versterking van de strijd tegen sociale fraude doordat contre la fraude sociale en donnant aux services d’ins-
de inspectiediensten een nauwkeuriger beeld krijgen pection une image plus précise des prestations réellement
van de werkelijk geleverde prestaties. Anderzijds moet effectuées. D’autre part, elle devrait également améliorer
de maatregel ook de veiligheid op de werkplaatsen la sécurité sur les lieux de travail. En cas d’incident ou
verbeteren. In geval van een incident of ongeval is het d’accident, il est en effet essentiel de pouvoir déterminer
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-7fc486dba6e7deb19aa02d81 (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
immers essentieel om snel te kunnen vaststellen welke rapidement quelles personnes se trouvaient à un endroit
personen zich op een bepaalde locatie bevinden. Het donné. Le nouveau système permettra aux services
nieuwe systeem zal de controlediensten in staat stel- d’inspection de disposer d’informations plus complètes
len om over meer volledige informatie te beschikken en et d’effectuer des contrôles plus ciblés.
gerichtere controles uit te voeren.
De minister voegt eraan toe dat de hervorming even- Le ministre ajoute que la réforme devrait éga-
eens tot een administratieve vereenvoudiging moet lement conduire à une simplification administrative.
leiden. De voorafgaande registratie zal worden afge- L’enregistrement préalable sera supprimé et la responsa-
schaft en de verantwoordelijkheid van de werkgever bilité de l’employeur consistera essentiellement à veiller
zal er in hoofdzaak in bestaan erop toe te zien dat de à ce que le travailleur soit correctement informé de la
werknemer correct geïnformeerd is over de procedure procédure et à ce qu’il respecte l’obligation d’enregistre-
en dat hij de registratieverplichting naleeft. Het uitvoe- ment. L’arrêté d’exécution a déjà été adopté en première
ringsbesluit werd reeds in eerste lezing goedgekeurd lecture par le Conseil des ministres et sera encore soumis
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
4 DOC 56 1378/024
door de Ministerraad en zal nog worden voorgelegd aux instances compétentes, notamment eu égard à la
aan de bevoegde instanties, met name wat betreft de protection des données à caractère personnel.
bescherming van persoonsgegevens.
Het tweede luik van het ontwerp heeft betrekking op Le deuxième volet du projet concerne les règles
de regels inzake verminderingen van sociale bijdra- relatives à la perte de l’avantage des réductions de
```

### chamber-doc-56-1378-001-programme-act-bill p-17a42a1dbe7ff4068b314c8f (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
Art. 115 Art. 115
Dit artikel bepaalt de inwerkingtreding van de bepa- Cert article détermine l’entrée en vigueur des dispo-
lingen van dit hoofdstuk. sitions de ce chapitre.
TITEL 6 TITRE 6
Bestrijding van sociale fraude Lutte contre la fraude sociale
HOOFDSTUK 1 CHAPITRE 1ER
Wijzigingen betreffende Modifications concernant
de verplichte registratie l’obligation d’enregistrement
op tijdelijke of mobiele bouwplaatsen sur les chantiers temporaires ou mobiles
Het federaal regeerakkoord 2025-2029 voorziet in de L’accord de coalition du gouvernement fédéral 2025-
invoering van een verplichte registratie bij het verlaten 2029 prévoit l’introduction d’un enregistrement obligatoire
van de werf, zoals beslist is voor de schoonmaak en à la sortie du chantier, comme décidé pour le secteur
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/001 91
verhuissector, dit om sociale dumping tegen te gaan en du nettoyage et du déménagement, afin de lutter contre
de veiligheid op bouwwerven te verhogen. le dumping social et d’augmenter la sécurité sur les
chantiers.
In 2024 werd de aanwezigheidsregistratie IN, voor En 2024, l’enregistrement des présences IN, pour les
schoonmaak -en onderhoudsactiviteiten voor rekening activités de nettoyage et d’entretien pour le compte de
van derden aan onroerende goederen, uitgebreid met tiers sur des biens immobiliers, a été étendu à l’enre-
```

### chamber-doc-56-1378-001-programme-act-bill p-159ec6f84c25fb86a640d588 (cited by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
een OUT-registratie. gistrement OUT.
Voor de verhuissector werd een gelijkaardige maatregel Une mesure similaire a été prise pour le secteur
genomen die ten laatste zal ingaan op 1 januari 2027. du déménagement, qui prendra effet au plus tard le
1er janvier 2027.
Naast de toevoeging van de OUT-registratie veran- Outre l’ajout de l’enregistrement OUT, le principe de
derde eveneens het basisprincipe. Voortaan kunnen base a également changé. Désormais, les employeurs
werkgevers niet langer op voorhand vanop afstand de ne peuvent plus enregistrer à distance la présence de
aanwezigheid van hun werknemers registreren. De nieuwe leurs travailleurs à l’avance. Le nouvel enregistrement
uitgebreide registratie moet in real time gebeuren, met étendu doit être effectué en temps réel par la personne
name door de betrokkene zelf op de bouwplaatsen op concernée elle-même sur les chantiers, à chaque moment
ieder moment van aanvang en einde van de activiteit. du début et de la fin de l’activité.
Deze maatregel wordt nu uitgebreid naar werken in Cette mesure sera désormais étendue aux travaux
onroerende staat. immobiliers.
De invoering van de UIT-registratie in de bouw ge- L’introduction de l’enregistrement OUT dans le sec-
combineerd met de afschaffing van de voorafgaande teur de la construction, combinée à la suppression de
registratiemogelijkheid kadert in het optimaliseren van la possibilité d’enregistrement préalable, s’inscrit dans
de strijd tegen de sociale fraude en oneerlijke concur- le cadre de l’optimisation de la lutte contre la fraude
rentie en beoogt eveneens een verbeterde veiligheid sociale et la concurrence déloyale et vise également à
op de werkplek. améliorer la sécurité sur le lieu de travail.
De bepalingen betreffende het aanwezigheidsregis- Les dispositions concernant le système d’enregis-
```

### chamber-doc-56-1378-001-programme-act-bill p-14de450289fcedef93825c7e (context by lk-967f1df8-7ac8-4563-b2f0-690eba381d53)

```text
tratiesysteem worden uitgevoerd bij en dienen dan ook trement de présences sont exécutés par, et doivent
te worden samenlezen met het koninklijk besluit van être lus ensemble avec l’arrêté royal du 11 février 2014
11 februari 2014 tot uitvoering van de artikelen 31ter, portant exécution des articles 31ter, § 1er, alinéa 2 et § 3,
```

### pc124-minimum-wages-2026 p-725db387d7dcc078637b1cec (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
NL
FR
Andere informatie en diensten van de overheid: www.belgium.be
Databank minimumlonen
Info
Bevoegdheidsgebied
CAO Zoeken
Detachering
Contact
```

### pc124-minimum-wages-2026 p-f05d945692af1c368dbca72d (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Paritair Comité 1240000: BOUWBEDRIJF
afdrukken
Inwerkingtreding 01/10/2026 Toon historiek Paritair Comité.
( Laatst bewerkt: 08/10/2026 )
Indexatie met 0,834833% in 10/2026.
In geval van indexatie in toepassing van de sectorale CAO’s worden enkel de minimumlonen geïndexeerd.
Afschaffing specifiek studentenbarema op 1/2024. Het minimumloon voor studenten wordt vastgesteld op basis van het uurloon van cat.I. De indexatie van de loontoeslag voor gepresteerde uren binnen de sector van de petrochemische bedrijven, van de huisvestings- en voedingskostenvergoeding.
Voor de ondernemingen waar de betalingsperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onderstaande minimumlonen gelden voor arbeiders tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. Voor arbeiders onderworpen aan de deeltijdse leerplicht gelden andere bepalingen.
De lonen van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld (met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken), en van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden, worden geregeld in andere overeenkomsten dan die waarvan de lonen hier worden vermeld.
```

### pc124-minimum-wages-2026 p-535ece6e007827b015d42115 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Inhoudstafel
1. LONEN : MEERDERJARIGEN
2. LONEN : JONGEREN ONDERWORPEN AAN DE DEELTIJDSE LEERPLICHT
4. LONEN : PREMIES
5. LONEN : VERGOEDINGEN KOST EN HUISVESTING
6. LONEN : Studenten
```

### pc124-minimum-wages-2026 p-361eb1f4fff8b6830998c850 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
CAO's van toepassing op het loonbarema
beloning van de arbeiders onderworpen aan de deeltijdse leerplicht
loon- en arbeidsvoorwaarden
sectorale loonschalen
arbeiderscategorieën
sectorale loonschalen
loonschalen
sectorale loonschalen
Sectorale loonschalen
Sectorale loonschalen
arbeiderscategorieën
Wijziging van de CAO van 12-06-14 betreffende de arbeiderscategorieën.
Arbeiderscategorieën
Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen
```

### pc124-minimum-wages-2026 p-f82e345e1b904a316887d7eb (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
1. LONEN : MEERDERJARIGEN
De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaamheid, en ten minste 10% hoger dan het conventioneel loon van de arbeider in zijn ploeg met de hoogste beroepsbekwaamheid.
Categorie Uurstelsel (op weekbasis)
40u
I 18,747
I A (Cat. I + 5%) 19,680
II 19,985
II A (Cat. II + 5%) 20,984
III 21,254
IV 22,561
Ploegbaas (III) (Cat. III + 10%) 23,379
Ploegbaas (IV) (Cat. IV + 10%) 24,790
Meestergast (IV) (Cat. IV + 20%) 27,003
↑ Top
```

### pc124-minimum-wages-2026 p-3a1bd92628469743c83d640c (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
2. LONEN : JONGEREN ONDERWORPEN AAN DE DEELTIJDSE LEERPLICHT
De lonen zijn een % van cat. I.
Leeftijd
15 54% 10,123
15,5 59% 11,061
16 64% 11,998
16,5 74% 13,873
17 84% 15,747
17,5 94% 17,622
18 100% 18,747
↑ Top
```

### pc124-minimum-wages-2026 p-df83450e35479e764bf6ae6f (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
5. LONEN : VERGOEDINGEN KOST EN HUISVESTING
Categorie
Huisvestingsvergoeding (per dag) 16,9503
Kostvergoeding (per dag) 35,4838
↑ Top
```

### pc124-minimum-wages-2026 p-6eac5af87b072bbd76189866 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
6. LONEN : Studenten
Minimum uurloon 16,1755
↑ Top
X
CAO's van toepassing op het loonbarema
beloning van de arbeiders onderworpen aan de deeltijdse leerplicht
Nummer paritair comité: 1240000
Benaming paritair comité: BOUWBEDRIJF
Datum ondertekening: 14/05/2009
Einde geldigheidsduur:
Neerleggingsdatum: 25/05/2009
Registratiedatum: 03/08/2009
Registratienummer: 93292
Datum bericht van neerlegging Belgisch Staatsblad: 14/08/2009
Algemeen verbindend verklaring gevraagd: Ja
Datum koninklijk besluit: 28/04/2010
Datum Belgisch Staatsblad: 16/06/2010
inforco.col.subjects: JONGERENLONEN (NIET STUDENTENLONEN), LONEN, JONGE WERKNEMERS: LONEN
Sluiten
X
```

### pc124-minimum-wages-2026 p-8ef5530aac2a40f14c624623 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
CAO's van toepassing op het loonbarema
loon- en arbeidsvoorwaarden
Nummer paritair comité: 1240000
Benaming paritair comité: BOUWBEDRIJF
Toepassingsgebied: werkliedenpersoneel in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken
Datum ondertekening: 13/06/2013
Einde geldigheidsduur:
Neerleggingsdatum: 28/06/2013
Registratiedatum: 10/07/2013
Registratienummer: 116029
Datum bericht van neerlegging Belgisch Staatsblad: 06/08/2013
Algemeen verbindend verklaring gevraagd: Ja
Datum koninklijk besluit: 21/02/2014
Datum Belgisch Staatsblad: 05/08/2014
inforco.col.subjects: ALLE PREMIES EN VERGOEDINGEN VOOR DE ACTIEVE WERKNEMER, FUNCTIECLASSIFICATIE, MINIMUMUUR- EN MAANDLONEN, NACHTARBEID (EXCL. E-COMMERCE), PREMIE EIGEN AAN DE SECTOR OF AAN DE ONDERNEMING, SYNDICALE AFVAARDIGING, SYNDICALE AFVAARDIGING, WERKKLEDIJ, ARBEID TIJDENS WEEKENDS EN OP FEESTDAGEN (EXCL. E-COMMERCE), OVERUREN - VERGOEDING EN/OF RECUPERATIE, OVERLOON, WACHTTIJD, WACHTTIJD - PREMIE, LONEN, ALTERNATIEVE VOORDELEN EN BELONINGSWIJZEN (EXCL. PREMIES, CHEQUES, BON, FUNCTIECLASSIFICATIE, PLOEGEN- EN NACHTARBEID, KOSTENVERGOEDINGEN (EXCL. VERPLAATSINGSKOSTEN), PREMIE EIGEN AAN DE SECTOR OF AAN DE ONDERNEMING, ARBEID TIJDENS WEEKENDS EN OP FEESTDAGEN, ARBEIDSDUURFLEXIBILITEIT, OVERUREN, WERKING ONDERNEMING/OVERLEGORGANEN, SYNDICALE AFVAARDIGING
Sluiten
X
CAO's van toepassing op het loonbarema
sectorale loonschalen
Nummer paritair comité: 1240000
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-af16c06ac84c0dffaf60f039 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-559ea82fb4991c1eda4dda4c (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst.
HOOFDSTUK II. - Lonen, basisschalen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-8434fbfd7071750e6c344477 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 juli 2014 als volgt vastgesteld :
Categorie/Catégorie I : 13,379 EUR
Categorie/Catégorie I A : 14,045 EUR
Categorie/Catégorie II : 14,261 EUR
Categorie/Catégorie II A : 14,973 EUR
Categorie/Catégorie III : 15,168 EUR
Categorie/Catégorie IV : 16,099 EUR
HOOFDSTUK III. - Koppeling aan het gezondheidsindexcijfer
```

### pc124-wage-scales-cao-binding-2026-09-15 p-02d65746d8bb6bf349f2f645 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 3. Hoofdstuk V (Vaststelling van de lonen) van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen, wordt aangevuld met een artikel 8/1, dat als volgt luidt :
"Art. 8/1. In overeenstemming met artikel I.4-11 van de Codex over het welzijn op het werk, moet het gezondheidstoezicht op de arbeiders plaatsvinden tijdens de arbeidstijd. De tijd die de arbeider hieraan besteed wordt als arbeidstijd bezoldigd en de verplaatsingskosten zijn ten laste van de werkgever.".
```

### pc124-wage-scales-cao-binding-2026-09-15 p-075400cfd85e849c087911a7 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 4. Artikel 10 van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen wordt vervangen door de volgende bepalingen :
"Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt vastgesteld op 16,000 EUR, ongeacht de periode van tewerkstelling.
Dit uurloon wordt ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "Basisbedrag" : het bedrag geldig op 1 april 2026;
- "Het nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- "Het aanvangsindexcijfer" : 98,935 (basisjaar 2025 = 100).".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2026-09-15 p-119270b42376ae94f319fa92 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2026.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-wage-scales-cao-binding-2026-09-15 p-39be859d5fa10df36c3d8d33 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2026-09-15 p-129446ddbf8be24ffa04c06a (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 september 2026.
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
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199089/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2026-09-15 p-e973d331f6ba81f33f3f0096 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-scales-cao-binding-2026-09-15 p-f2ccec3880456e06204156cf (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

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
Numac : 2026202196
Publicatie van 7 oktober 2026
2026202196
```

### pc124-wage-scales-cao-binding-2026-09-15 p-9d4962d4f1f47897d048447e (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 5. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigden met het gemiddelde van de viermaandelijkse indexcijfer van juli en augustus, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met het feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK IV. - Verschillende modaliteiten
```

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 6. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal vóór het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK V. - Vaststelling van de lonen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-00407e8b060a8b7ea89297ad (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 7. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiders-categorieën);
b) de leeftijd van de jonge arbeiders (zie artikel 9).
```

### fps-economy-wage-social-charges-s-values-2026 p-a1ef46b9b24693149edc97a2 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
categorie D : Andere werken [RSZ-kencijfer 26].
5/5
* Voor de aanbestedingen gehouden voor 27/04/1964 , gelieve contact
op te nemen met de Dienst Erkenning van Aannemers in de bouw – e-
mail: erkenning.aannemers@economie.fgov.be - fax. 02/277.54.45.
Opmerking: Wanneer het in de tekst gaat over "contracten gesloten" dient
men onder deze term te verstaan :
contracten gesloten voor de gestelde datum of gesloten op
grond van ingediende vaste of onherroepelijke offerten
neergelegd voor dezelfde datum.
1000 Brussel,
E6
Aannemingen van werken die onder het Paritair Comité voor het
Bouwbedrijf ressorteren.
Herziening van de prijs der aannemingen. Wijziging van de lonen en
sociale lasten van 01/04/2026 tot 30/06/2026.
Waarden S en s.
OMZENDBRIEF nr. 544.897 [samenvatting]
E6/BOCOEA/26/ Aan de Diensthoofden
De omzendbrief nr. 544-897 van heden geeft de nodige aanwijzigingen omtrent de
```

### fps-economy-wage-social-charges-s-values-2026 p-3c8cfff94825cab20ffe5b69 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
met ingang van 01/04/2026 voor het bouwbedrijf geldende loonschalen en
percentages van sociale lasten en verzekeringen.
LONEN
De minimumlonen in de bouwnijverheid zijn op 01/04/2026 vastgesteld als volgt :
Kwalificatie Bedrag
Categorie I 18,390
Categorie I A 19,305
Categorie II 19,605
Categorie II A 20,584
Categorie III 20,849
Categorie IV 22,131
De waarden S en s (voor de werken aanbesteed na 26/04/1964*), berekend op
grond van de nieuwe gegevens vindt U hieronder.
NG II - 2de verdieping
Koning Albert II – laan 16 erkenning.aannemers@economie.fgov.be
1000 BRUSSEL http://economie.fgov.be/bouw
2/5
Waarden kleine "s" op 01/04/2026 voor de offerten neergelegd vanaf
11/06/2007 en grote "S" voor de aanbestedingen vanaf 11/04/2026.
a) voor werkgevers die minder dan 10 werklieden tewerkstellen.
```

### fps-economy-wage-social-charges-s-values-2026 p-361e3183357ddd20032b37fa (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,14400 A= 90,76% s op 38,427 38,396 37,538 37,041
B= 90,61% 01/04/2026
C= 86,35% S vanaf
D= 83,88% 11/04/2026
b) voor werkgevers die 10 tot 20 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,14400 A= 96,31% s op 39,545 39,514 38,656 38,159
B= 96,16% 01/04/2026
C= 91,90% S vanaf
D= 89,43% 11/04/2026
c) voor werkgevers die meer dan 20 werklieden tewerkstellen.
```

### fps-economy-wage-social-charges-s-values-2026 p-8cd45b78874af2c2b06b70f4 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
betonwerken, baggerwerken, asfalterings-en bitumenwerken [RSZ-
kencijfer 24].
categorie B : Dakbedekkingswerken en opvoegen van gevels [RSZ-kencijfer 54].
categorie C : Bevloerings-, plafonnerings-en bepleisteringswerken [RSZ-kencijfer
44].
categorie D : Andere werken [RSZ-kencijfer 26].
5/5
* Voor de aanbestedingen gehouden voor 27/04/1964 , gelieve contact
op te nemen met de Dienst Erkenning van Aannemers in de bouw – e-
mail: erkenning.aannemers@economie.fgov.be - fax. 02/277.54.45.
Opmerking: Wanneer het in de tekst gaat over "contracten gesloten" dient
men onder deze term te verstaan :
contracten gesloten voor de gestelde datum of gesloten op
grond van ingediende vaste of onherroepelijke offerten
neergelegd voor dezelfde datum.
1000 Brussel,
E6
Aannemingen van werken die onder het Paritair Comité voor het
Bouwbedrijf ressorteren.
Herziening van de prijs der aannemingen. Wijziging van de lonen en
```

### fps-economy-wage-social-charges-s-values-2026 p-e55303fa54d43eea150fd575 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
sociale lasten van 01/07/2026 tot 30/09/2026.
Waarden S en s.
OMZENDBRIEF nr. 544.899 [samenvatting]
E6/BOCOEA/26/ Aan de Diensthoofden
De omzendbrief nr. 544-899 van heden geeft de nodige aanwijzigingen omtrent de
met ingang van 01/07/2026 voor het bouwbedrijf geldende loonschalen en
percentages van sociale lasten en verzekeringen.
LONEN
De minimumlonen in de bouwnijverheid zijn op 01/07/2026 vastgesteld als volgt :
Kwalificatie Bedrag
Categorie I 18,592
Categorie I A 19,517
Categorie II 19,820
Categorie II A 20,810
Categorie III 21,078
Categorie IV 22,374
De waarden S en s (voor de werken aanbesteed na 26/04/1964*), berekend op
grond van de nieuwe gegevens vindt U hieronder.
NG II - 2de verdieping
Koning Albert II – laan 16 erkenning.aannemers@economie.fgov.be
```

### fps-economy-wage-social-charges-s-values-2026 p-40bf4812c7361a7329469bbb (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
1000 BRUSSEL http://economie.fgov.be/bouw
2/5
Waarden kleine "s" op 01/07/2026 voor de offerten neergelegd vanaf
11/06/2007 en grote "S" voor de aanbestedingen vanaf 11/07/2026.
a) voor werkgevers die minder dan 10 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,36517 A= 91,00% s op 38,897 38,867 37,999 37,496
B= 90,85% 01/07/2026
C= 86,59% S vanaf
D= 84,12% 11/07/2026
b) voor werkgevers die 10 tot 20 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### wellbeing-at-work-code-2017 p-815fa7730379833a757b4fd9 (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Art. VI.4-19. [1 Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1� de techniek van de eenvoudige handelingen: de techniek bedoeld in artikel VI.3-54;
2� soorten asbesthoudende materialen en hun toepassingen: soorten asbesthoudende materialen en hun toepassingen, bedoeld in de niet-limitatieve lijst in bijlage VI.4-3.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-72e97cdb7fbaa679f6b0c058 (cited by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Art. VI.4-20. [1 Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:
1� door ondernemingen die erkend zijn overeenkomstig de bepalingen van hoofdstuk I van deze titel;
2� door ondernemingen die voldoen aan de voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23.
In afwijking van het eerste lid, mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA. Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. [1 - Voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-26b62002128c9ed1198f9185 (cited by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Art. VI.4-21. [1 Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:
1� een onderneming zijn, opgericht in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen ��n van de lidstaten hebben;
2� beschikken over de technische en organisatorische onderlegdheid om het referentieel te kunnen naleven bedoeld in bijlage VI.4-2, wat betreft de techniek van de eenvoudige handelingen, gericht op de door de onderneming vermelde soorten asbesthoudende materialen en hun toepassingen;
3� zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet met deze onderneming verbonden zijn door een arbeidsovereenkomst van onbepaalde duur, of indien hun rechtspositie eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die opgenomen zijn in de melding bedoeld in artikel VI.4-23;
4� erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen personen bedoeld in 3� worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
5� kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
6� over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;
7� indien meerdere ondernemingen bedoeld in artikel VI.4-20 op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke onderneming duidelijk afgebakend zijn;
8� geen beroep doen op ter beschikking gestelde werknemers, voor het uitvoeren van sloop- of verwijderingswerkzaamheden;
9� indien de op de lijst opgenomen of erkende onderneming een beroep doet op onderaanneming, moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;
10� de door de algemene directie TWW nodig geachte onderzoeken ondergaan betreffende het uitvoeren van de sloop- of verwijderingswerkzaamheden zoals opgegeven in de melding;
11� beschikken over een validering van de werkmethodes die opgenomen zijn in de melding bedoeld in artikel VI.4-23, binnen twee jaar na deze melding, met blootstellingsgegevens verkregen door metingen, uitgevoerd volgens de bepalingen van titel 3 van dit boek;]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-7e2318c5150cb3df83bb4440 (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Art. VI.4-22. [1 De onderneming houdt alle documenten, stukken en bewijzen waaruit blijkt dat aan de voorwaarden bedoeld in dit hoofdstuk is voldaan, ter beschikking van de met het toezicht belaste ambtenaren. De algemene directie HUA en de algemene directie TWW kunnen bij de onderneming te allen tijde deze documenten, stukken en bewijzen opvragen.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
Afdeling 3. [1 - Procedure om te worden opgenomen in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### temporary-work-act-1987 p-737b634b94989a58d1d63060 (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987 p-808c90888fb96b2b1e5b75f3 (cited by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Artikel 1.� 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
� 2. Onder vervanging van een vaste werknemer wordt verstaan :
1� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is be�indigd.
(3� de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4� de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
� 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
� 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
� 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst be�indigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(� 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(� 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987 p-c29996c6903bb427b9276670 (cited by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
� 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
� 2. Onder vervanging van een vaste werknemer wordt verstaan :
1� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is be�indigd.
(3� de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4� de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
� 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
� 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
� 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst be�indigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### temporary-work-act-1987 p-8f81190847ad6cfd750ffd4d (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Art. 31.� 1. Verboden is de activiteit die buiten de in de hoofdstukken I en II voorgeschreven regels, door een natuurlijke persoon of een rechtspersoon wordt uitgeoefend om door hen in dienst genomen werknemers ter beschikking te stellen van derden die deze werknemers gebruiken en over hen enig gedeelte van het gezag uitoefenen dat normaal aan de werkgever toekomt, (...). <W 1998-02-13/32, art. 71, 007; Inwerkingtreding : 01-03-1998>
[1 Geldt voor de toepassing van dit artikel evenwel niet als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, het naleven door deze derde van de verplichtingen die op hem rusten inzake het welzijn op het werk.]1
[1 Geldt voor de toepassing van dit artikel evenmin als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, de instructies die door de derde worden gegeven aan de werknemers van de werkgever in uitvoering van een geschreven overeenkomst tussen de derde en de werkgever, op voorwaarde dat in deze geschreven overeenkomst uitdrukkelijk en gedetailleerd is bepaald welke instructies precies door de derde kunnen worden gegeven aan de werknemers van de werkgever, dat dit instructierecht van de derde het werkgeversgezag van de werkgever op geen enkele wijze uitholt en dat de feitelijke uitvoering van deze overeenkomst tussen de derde en de werkgever volledig overeenstemt met de uitdrukkelijke bepalingen van voormelde geschreven overeenkomst.
Geldt voor de toepassing van dit artikel daarentegen wel als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, eender welke instructie, andere dan deze bepaald in het tweede lid, die gegeven wordt hetzij zonder dat er tussen de derde en de werkgever een geschreven overeenkomst bestaat, hetzij wanneer de tussen de derde en de werkgever gesloten geschreven overeenkomst niet voldoet aan de in het voorgaande lid bepaalde vereisten, hetzij wanneer de feitelijke uitvoering van de tussen de derde en de werkgever gesloten geschreven overeenkomst niet overeenstemt met de in deze overeenkomst opgenomen uitdrukkelijke bepalingen.
Wanneer, overeenkomstig de bepalingen van het derde lid, tussen een derde en een werkgever een overeenkomst wordt afgesloten waarin wordt bepaald welke instructies in uitvoering van die overeenkomst door de derde kunnen worden gegeven aan de werknemers van de werkgever, brengt de derde onverwijld zijn ondernemingsraad op de hoogte van het bestaan van deze overeenkomst. De derde bezorgt vervolgens aan de leden van zijn ondernemingsraad die hierom verzoeken een afschrift van het gedeelte van de voormelde overeenkomst waarin de instructies zijn bepaald die door de derde aan de werknemers van de werkgever kunnen worden gegeven. Wanneer de derde, na hiertoe een verzoek te hebben ontvangen, weigert om het bedoelde afschrift van de overeenkomst over te maken, wordt een geschreven overeenkomst voor de toepassing van dit artikel geacht niet te bestaan. Bij ontstentenis van ondernemingsraad wordt de in dit lid bedoelde informatie verstrekt aan het comit� voor preventie en bescherming op het werk en, bij ontstentenis hiervan, aan de leden van de vakbondsafvaardiging. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de procedure volgens dewelke de in dit lid bepaalde informatieverplichtingen worden nageleefd.]1
� 2. De overeenkomst waarbij een werknemer in dienst werd genomen om ter beschikking te worden gesteld van een gebruiker in strijd met de bepaling van � 1, is nietig vanaf het begin der uitvoering van de arbeid bij laatstgenoemde.
� 3. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepaling van � 1, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid.
De werknemers kunnen evenwel de overeenkomst be�indigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
� 4. De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepaling van � 1, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de bij � 3 bedoelde overeenkomst voortvloeien.
----------
(1)<W 2012-12-27/06, art. 21, 017; Inwerkingtreding : 10-01-2013>
```

### temporary-work-act-1987 p-598b965f8dfca25343727884 (cited by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Art. 32.� 1. (In afwijking van artikel 31 kan een werkgever, naast zijn gewone activiteit(en), zijn vaste werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker als hij vooraf de toestemming van de door de Koning aangewezen ambtenaar heeft verkregen.) (Een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan het begrip beperkte tijd preciseren). <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998> <W 2000-08-12/62, art. 182, 1�, 009; Inwerkingtreding : 10-09-2000>
De voorafgaande toestemming bedoeld in het eerste lid is echter niet vereist wanneer een vaste werknemer die met zijn werkgever verbonden blijkt krachtens zijn oorspronkelijke arbeidsovereenkomst, uitzonderlijk ter beschikking wordt gesteld van een gebruiker :
a) in het kader van de samenwerking tussen de ondernemingen van eenzelfde economische en financi�le entiteit;
b) met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen; (een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan de begrippen kortstondige uitvoering en gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen, preciseren). <W 2000-08-12/62, art. 182, 2�, 009; Inwerkingtreding : 10-09-2000>
In die gevallen verwittigt de gebruiker minstens 24 uren vooraf de door de Koning aangewezen ambtenaar.
(De beperkte duur van de terbeschikkingstelling van werknemers is niet vereist wanneer het mindervalide werknemers betreft die zijn tewerkgesteld door een beschermde werkplaats die erkend is op grond van de reglementering betreffende de sociale reclassering van de mindervaliden.) <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>
� 2. De voorwaarden en de duur van de periode van het in � 1 bedoelde ter beschikking stellen moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de gebruiker en de werknemer. Het geschreven akkoord van de werknemer is evenwel niet vereist wanneer de stilzwijgende toestemming een gewoonte is in de bedrijfstak waar de werknemer wordt tewerkgesteld.
Dit geschrift moet worden opgesteld v��r het begin van het ter beschikking stellen.
� 3. De bij � 1 bedoelde toestemming wordt enkel verleend na akkoord tussen de gebruiker en de vakbondsafvaardiging van het personeel van zijn onderneming of, bij ontstentenis van die afvaardiging, de werknemersorganisaties die zijn vertegenwoordigd in het paritair comit� waaronder zijn onderneming ressorteert. In geval van onenigheid bij de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegd paritair comit�.
� 4. De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden tijdens de periode van het in � 1 bedoelde ter beschikking stellen; de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen.
(De verplichtingen bedoeld bij artikel 19, eerste en tweede lid, zijn eveneens van toepassing in geval van de terbeschikkingstelling van een werknemer ten behoeve van een gebruiker.) <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>
In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen.
Wanneer evenwel het vierde lid van � 1 wordt toegepast, stelt de door de Koning aangewezen ambtenaar de lonen, vergoedingen en voordelen vast welke aan de betrokken minder-valide werknemers worden uitgekeerd; het loon mag in geen geval minder bedragen dan het minimum dat is vastgesteld ter uitvoering van artikel 23 van de wet van 16 april 1963 betreffende de sociale reclassering van de minder-validen.
[1 � 5. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan Belgi� door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in Belgi� gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan Belgi� deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<W 2020-06-12/05, art. 15, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 26, 031; Inwerkingtreding : 11-07-2022>
```

### temporary-work-act-1987 p-85756fcbde62f72ba8d52384 (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1; excerpt; retrieve the complete passage with source.passages)

```text
Art. 32bis.<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006> � 1. In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt. De Koning kan het begrip beperkte tijd preciseren.
� 2. De werknemers die in het kader van � 1 ter beschikking kunnen worden gesteld ten behoeve van gebruikers zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad. De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gesteld moet schriftelijk worden vastgesteld voor het ogenblik waarop de uitvoering van deze overeenkomst een aanvang neemt. In de overeenkomst moet worden verduidelijkt dat zij gesloten wordt met het oog op het ter beschikking stellen van de werknemers ten behoeve van gebruikers.
� 3. De gebruiker die arbeid laat uitvoeren door werknemers die te zijner beschikking worden gesteld, verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de door de Koning aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis. Bij ontstentenis van die afvaardiging stelt de gebruiker de werknemersorganisaties in kennis die zijn vertegenwoordigd in het paritair comit� waaronder zijn onderneming ressorteert. De gebruiker mag de ter beschikking gestelde werknemers niet inschakelen ter vervanging van werknemers die hij in dienst heeft.
� 4. Gedurende de periode waarin de werknemer ter beschikking van de gebruiker wordt gesteld is de gebruiker verantwoordelijk voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid, die gelden op de plaats van het werk zoals bedoeld bij artikel 19.
� 5. De voorwaarden en de duur van de terbeschikkingstelling evenals de aard van de opdracht moeten worden vastgesteld in een geschrift, goedgekeurd door de gewestelijke bemiddelingsdienst en ondertekend door de werkgever, de gebruiker en de werknemer nog voor het begin van de terbeschikkingstelling.
� 6. De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden, tijdens de periode van het in � 1 bedoelde ter beschikking stellen; de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen. In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen.
� 7. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepalingen van dit artikel, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid. De werknemers kunnen evenwel de overeenkomst be�indigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepalingen van dit artikel, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de in het eerste lid van deze paragraaf bedoelde overeenkomst voortvloeien.
[1 � 8. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan Belgi� door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in Belgi� gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan Belgi� deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<W 2020-06-12/05, art. 16, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 27, 031; Inwerkingtreding : 11-07-2022>
Art. 32bis_DUITSTALIGE_GEMEENSCHAP.
<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006> � 1. [1 In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door de [4 door de Regering bepaalde dienst]4. De Regering kan het begrip "voor een beperkte tijd" preciseren.]1
� 2. De werknemers die in het kader van � 1 ter beschikking kunnen worden gesteld ten behoeve van gebruikers zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever. [1 De Regering kan de doelgroepen wijzigen.]1 De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gesteld moet schriftelijk worden vastgesteld voor het ogenblik waarop de uitvoering van deze overeenkomst een aanvang neemt. In de overeenkomst moet worden verduidelijkt dat zij gesloten wordt met het oog op het ter beschikking stellen van de werknemers ten behoeve van gebruikers.
� 3. De gebruiker die arbeid laat uitvoeren door werknemers die te zijner beschikking worden gesteld, verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de [1 door de Regering]1 aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis. Bij ontstentenis van die afvaardiging stelt de gebruiker de werknemersorganisaties in kennis die zijn vertegenwoordigd in het paritair comit� waaronder zijn onderneming ressorteert. De gebruiker mag de ter beschikking gestelde werknemers niet inschakelen ter vervanging van werknemers die hij in dienst heeft.
� 4. Gedurende
[... 1075 more characters]
```

### temporary-work-act-1987 p-bb07aad8446456c000b6324d (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
(� 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(� 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### royal-decree-2014-02-11 p-776dd9685320bc18838c81e8 (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Art. 13. Wanneer de registratie gebeurt via beveiligde applicaties die een voorafgaande identificatie volgens de identificatieprocedures van voornoemde Rijksdienst of van de Federale Overheidsdienst Informatie- en Communicatietechnologie vereisen, dient dit te gebeuren met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
```

### royal-decree-2014-02-11 p-7bc664e431a39245ef83bc88 (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Art. 14. Elke aannemer of onderaannemer die een beroep doet op een onderaannemer die onderworpen is aan de aanwezigheidsregistratie op de arbeidsplaats moeten te allen tijde de gegevens van de op de betrokken arbeidsplaats geregistreerde personen kunnen raadplegen. Voornoemde Rijksdienst zal hiertoe een raadplegingsapplicatie ter beschikking stellen waarvan het gebruik onderworpen is aan de naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikersreglement voor de toegang en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 4. - Uitvoering van artikel 31sexies, § 2, derde en vierde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### rsz-ciao-who p-14bea87936127c0c5b783a42 (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Inhoud
Werkgevers
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Buitenlandse ondernemingen, zelfstandigen en werknemers
```

### rsz-ciao-who p-f4204a25ab33f47b40264dd8 (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Werkgevers
Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn. U moet:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats
uw personeel informeren over de registratieprocedure. Uw medewerkers vinden meer informatie over de registratie onder Check in and out at work op het portaal Burger van de sociale zekerheid.
Zelf gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
```

### rsz-catena-chain-declaration-faq p-d82cab9b44277444b636d4dc (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Moeten werken in opdracht van een natuurlijke persoon voor privédoeleinden gemeld worden?
Ja. Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer. De aannemer moet echter aanduiden in de elektronische aangifte dat de opdrachtgever een natuurlijke persoon is die voor privédoeleinden werken laat uitvoeren. De privé-opdrachtgever zelf valt niet onder toepassing van de artikelen 30bis en 30ter van de wet van 27 juni 1969, d.w.z. hij moet geen inhoudingen toepassen t.a.v. zijn aannemer.
Moeten werken uitgevoerd in opdracht van een Belgische onderneming zonder ondernemingsnummer aangegeven worden?
Ja. Werken in opdracht van een Belgische onderneming zonder Belgisch ondernemingsnummer moeten ook aangegeven worden door de aannemer. Deze aannemer moet de gegevens van de onderneming manueel invoeren.
Moeten onderaannemers zonder personeel gemeld worden?
Ja. Als de onderaannemer werken uitvoert die onder het toepassingsgebied vallen, dan maakt het niet uit of hij al dan niet personeel tewerkstelt dat onderworpen is aan de sociale zekerheid.
```

### rsz-catena-chain-declaration-faq p-1955a1c739da6f80118266e8 (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Tijdelijke oplossing voor (tijdelijke) maatschappen
Waarom bieden we een tijdelijke oplossing voor (tijdelijke) maatschappen aan?
Na een aantal technische aanpassingen aan de onlinedienst ‘Check in at work’ werd onze aandacht gevestigd op de moeilijkheden waarmee (tijdelijke) maatschappen sindsdien kampen.
Om hieraan tegemoet te komen stellen wij een tijdelijke oplossing voor die de impact van deze wijzigingen verzacht tot 1 april 2027.
Voor werken in onroerende staat en de levering van stortklaar beton zal er namelijk vanaf 1 april 2027 gebruikgemaakt worden van de onlinediensten ‘Catena’ voor de ketenaangifte en ‘Check in and out at work’ voor aanwezigheidsregistratie. Deze tijdelijke oplossing zal dan niet langer nodig zijn.
Wat houdt de tijdelijke oplossing voor (tijdelijke) maatschappen precies in?
In de onlinedienst ‘Aangifte van werken’ kan de (tijdelijke) maatschap op de aangifte vervangen worden door een andere onderneming die deel uitmaakt van de (tijdelijke) maatschap. Deze wijziging moet aangevraagd worden bij de directie Financiële Analyse en Contractanten (FINACO) van de Rijksdienst voor Sociale Zekerheid (RSZ) via e-mail naar finaco@onssrszlss.fgov.be.
Hierbij moet duidelijk de volgende informatie worden meegegeven:
het aangiftenummer waarvoor de wijziging dient te gebeuren,
het ondernemingsnummer van de (tijdelijke) maatschap dat vervangen moet worden, en
het ondernemingsnummer waardoor de tijdelijke maatschap wordt vervangen.
Gelieve meerdere wijzigingen zoveel mogelijk te bundelen en samen, in één aanvraag, door te geven in een overzichtelijke lijst om de administratieve opvolging te vereenvoudigen.
De RSZ zal manueel enkel de wijzigingen doorvoeren die werden aangevraagd. Op deze manier geven ondernemingen zelf de toestemming, met instemming van alle maten die tot de (tijdelijke) maatschap behoren, om de wijziging door te voeren en bepalen zij zelf aan welke maat de toegang verleend wordt. Bovendien kunnen ondernemingen altijd zelf beslissen welke werkmethode ze gebruiken.
Het uitvoeren van de wijziging op de aangifte zal steeds worden vergezeld van een opmerking die verwijst naar deze tijdelijke oplossing. Na het uitvoeren van de aangevraagde wijzigingen zal de aanvrager steeds een bevestiging via e-mail ontvangen.
Alle aangevraagde wijzigingen worden door de directie FINACO bijgehouden, zodat ze vanaf 1 april 2027 weer ongedaan gemaakt kunnen worden in Catena.
Wat zijn de gevolgen van deze tijdelijke oplossing?
Bij de vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ behoudt de (tijdelijke) maatschap de eigen juridische verplichtingen en verantwoordelijkheden. De vervangende onderneming zal deze niet overnemen. Deze vervanging is namelijk enkel technisch van aard. Ze heeft als doel om een onderneming die deel uitmaakt van een (tijdelijke) maatschap, eenvoudiger toegang te geven tot de geregistreerde gegevens in ‘Check in at work’ van die (tijdelijke) maatschap, totdat er kan overgeschakeld worden naar een duurzame oplossing in de nieuwe onlinediensten.
De vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ heeft als gevolg dat (indien van toepassing) nieuwe aanwezigheidsregistraties op het ondernemingsnummer van de (tijdelijke) maatschap die werd vervangen, anomalieën genereren. Het blijft echter van belang om de aanwezigheidsregistraties correct uit te voeren.
Wat zijn de verschillende mogelijkheden?
De (tijdelijke) maatschap vervangen door de technische aangever
```

### rsz-catena-chain-declaration-faq p-4a3ab7931c8e01bcc510ce21 (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
De vervangende onderneming heeft toegang tot alle geregistreerde gegevens binnen de onderaannemingsketen van de (tijdelijke) maatschap.
Enkel de onderneming die de (tijdelijke) maatschap tijdelijk vervangt op de aangifte kan de geregistreerde gegevens raadplegen. De andere maten hebben zo dus ook geen toegang tot de geregistreerde gegevens van de (tijdelijke) maatschap.
De (tijdelijke) maatschap vervangen, niet door de technische aangever, maar door een andere onderneming die deel uitmaakt van de (tijdelijke) maatschap
De vervangende onderneming heeft toegang tot de geregistreerde gegevens binnen de onderaannemingsketen van de (tijdelijke) maatschap in ‘Check in at work’, maar niet tot de ketenaangifte in ‘Aangifte van werken’.
De technische aangever behoudt de toegang tot de ketenaangifte in ‘Aangifte van werken’, maar heeft geen toegang tot de geregistreerde gegevens binnen de onderaannemingsketen in ‘Check in at work’.
Geen enkele wijziging aanvragen en de huidige situatie behouden
Het blijft mogelijk om zonder de tijdelijke wijzigingen die hierboven worden voorgesteld de toegang tot de geregistreerde gegevens van een (tijdelijke) maatschap te behouden. In dit geval dient een maat van de (tijdelijke) maatschap zich aan te melden met het ondernemingsnummer van de (tijdelijke) maatschap om toegang te krijgen tot deze gegevens.
De wettelijk vertegenwoordiger van de (tijdelijke) maatschap kan de toegang aan andere maten verlenen via het toegangsbeheer van de sociale zekerheid.
Wie deze werkmethode verkiest, dient simpelweg geen aanvraag tot wijziging van de aangifte in bij de RSZ.
Wat moet er gebeuren bij een nieuwe aangifte?
Als u het contract in de onlinedienst ‘Aangifte van werken’ opstelt, kunt u kiezen voor een van de drie hierboven vermelde voorstellen die van toepassing zullen blijven tot 1 april 2027.
Als u kiest voor het eerste of tweede voorstel, dan moet u zowel de RSZ daarvan op de hoogte brengen (via e-mail naar finaco@onssrszlss.fgov.be), alsook de volgende specifieke referentie in het opmerkingenveld toevoegen:
“Tijdelijke oplossing TM: XXXX.XXX.XXX (TM) vervangen door XXXX.XXX.XXX”, of
“Solution temporaire SM : XXXX.XXX.XXX (SM) remplacée par XXXX.XXX.XXX”
```

### rsz-catena-chain-declaration-faq p-268d685b2d06722fbc3dde8a (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Aangifte van werken
```

### nar-advice-2465-attendance-registration p-d037e9c12335499c2a8986ae (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
 De hoofdaannemer moet aan alle actoren in de keten duidelijk meedelen dat het
om een werf van meer dan 500.000 euro gaat; die informatie moet in de applicatie
van de RSZ worden vermeld;
Advies nr. 2.465 8
 De onderaannemers worden door hun opdrachtgevers contractueel op de hoogte
gebracht van de applicatie en, in voorkomend geval, van het check-in-check-out-
systeem;
 De werkgever moet zijn personeel vooraf op de hoogte stellen van de registratie-
plicht, hetzij via de arbeidsovereenkomst, hetzij via het arbeidsreglement;
 De werknemer moet zijn aanwezigheid correct registreren bij elke aankomst op en
elk vertrek van de bouwplaats.
2.2.5 Aandachtspunten met betrekking tot de onlinedienst
- Geolokalisatie
De Raad wijst op het belang van geolokalisatie, zowel om veiligheidsredenen als
voor een doeltreffende controle van de aanwezigheden.
Hij heeft ook kennis kunnen nemen van de praktische moeilijkheden die gepaard
gaan met geolokalisatie bij het gebruik van de onlinedienst voor aanwezigheids-
registratie, met name wanneer bouwplaatsen dicht in elkaars buurt liggen of wan-
neer de gegevens van het "track and trace"-systeem onjuist zijn.
Hij vraagt dat er concrete oplossingen worden gevonden voor de eventuele pro-
```

### nar-advice-2465-attendance-registration p-ff8c879ceb6c69353102cf94 (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
blemen die voortvloeien uit de geolokalisatie van personen die op bouwplaatsen
aanwezig zijn.
- Gegevens van de applicatie
De Raad acht het noodzakelijk dat zowel de werknemers als de ondernemingen
kennis kunnen nemen van de gegevens in de applicatie.
- Administratieve vereenvoudiging
De Raad vraagt na te gaan welke documenten niet meer verplicht zouden zijn als
gevolg van die nieuwe verplichting.
Advies nr. 2.465 9
2.2.6 Digitale inclusie
De Raad zou willen dat er bijzondere aandacht wordt besteed aan personen die met
de digitale kloof worden geconfronteerd.
Hij stelt daarom voor om te voorzien in adequate begeleiding en om in overleg met
de betrokken sectoren oplossingen uit te werken, om ervoor te zorgen dat die perso-
nen kunnen voldoen aan de verplichting om hun aanwezigheid (IN-OUT) op bouw-
plaatsen te registreren. Om elke vorm van rechtsonzekerheid te voorkomen, moeten
de modaliteiten van die oplossingen nauwkeurig en officieel worden vastgelegd.
2.2.7 ConstruBadge
In het kader van zijn werkzaamheden heeft de Raad kennisgenomen van het feit dat
er, in overleg met de sociale partners van de bouwsector, een persoonlijk visueel
```

### nar-advice-2465-attendance-registration p-3e98360e5e84f441bf0d12c0 (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
identificatiemiddel voor elke werknemer in de sector wordt ontwikkeld: de Constru-
Badge.
Hij vraagt dan ook dat er, in samenwerking met de RSZ, wettelijke en reglementaire
maatregelen zouden worden genomen om ervoor te zorgen dat het ConstruBadge-
systeem wordt opgenomen in de wet van 4 augustus 1996 betreffende het welzijn
van werknemers bij de uitvoering van hun werk.
***
Advies nr. 2.465 10
```

### rsz-checkinatwork-employer-management-guide p-61d8dc52a7a42d62326094d6 (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Check In and Out at Work
(CIaO Management)
Gebruikershandleiding voor werkgevers
1
Inhoudsopgave
Onlinedienst Check In and Out at Work .................................................................................................. 3
Authenticatie ........................................................................................................................................3
Prestaties ............................................................................................................................................. 4
Consultatie .......................................................................................................................................... 6
Tabel met de prestaties ................................................................................................................... 7
Weergave van de historiek van een registratie............................................................................. 11
Opzoeking ...................................................................................................................................... 13
Export ............................................................................................................................................ 14
Onderaanneming............................................................................................................................... 15
Visualisatie van de keten van onderaanneming ........................................................................... 17
Onderaannemer zonder KBO/BTW-nr .......................................................................................... 18
Onderaannemer die meerdere keren voorkomt in de keten van onderaanneming .................... 18
Registratiefout (Overflow)............................................................................................................. 19
Export van de keten van onderaanneming ................................................................................... 19
2
```

### rsz-checkinatwork-employer-management-guide p-7a6651e43bf44eb723ac8a33 (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Onlinedienst Check In and Out at Work
CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de
schoonmaaksector.
Via die onlinedienst kunnen werknemers, zelfstandigen, uitzendkrachten en stagiaires zelf hun
aanwezigheid op de werkplek in realtime registreren.
De applicatie CIaO Management laat zowel werkgevers als de RSZ toe om de registraties van
werknemers te raadplegen en te beheren.
Authenticatie
Wanneer een werkgever naar de onlinedienst CIaO Management gaat, wordt hij naar de
authenticatiepagina geleid.
Om zich te authenticeren, klikt hij op ‘Onderneming’ en vervolgens volgt hij de stappen om zich aan
te melden.
3
Eenmaal geauthenticeerd, wordt hij doorgestuurd naar het scherm waar de registraties kunnen
worden geraadpleegd.
Prestaties
Wanneer een gebruiker zich aanmeldt, wordt hij standaard naar het menu ’Prestaties’ geleid. De
werkgever ziet de registraties van de huidige dag die gelinkt zijn aan zijn onderneming of zijn
onderaannemers.
4
```

### rsz-checkinatwork-employer-management-guide p-22a7fc9a1fe8fc55b1ac4e79 (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Rechtsboven bevindt zich de volgende informatie:
• Versie: versienummer en -datum van de applicatie
• Hulp nodig? URL naar de officiële site van de RSZ
• Notificaties: als werkgever kan u uw lijst met notificaties raadplegen door op de knop te
klikken. De meldingen bevatten informatie over wijzigingen die de RSZ heeft aangebracht in
een of meer van uw registraties. De wijzigingen kunnen betrekking hebben op het
ondernemingsnummer, het aangifte van werken-nummer of beide. Via de knop
kan u de gewijzigde registratie bekijken. U kan het bericht ook als gelezen markeren
of deze actie uitvoeren voor al uw meldingen .
Als het KBO-nummer aangepast wordt dan is de registratie enkel zichtbaar in de lijst met
prestaties van de nieuwe onderneming en niet meer in die van de onderneming waarvoor de
registratie oorspronkelijk gedaan werd.
• Taal: de door de gebruiker gekozen taal (de gebruiker heeft de mogelijkheid om de taal te
wijzigen: FR - NL - DE - EN).
N.B.: Als de taal wordt gewijzigd nadat een zoekopdracht werd uitgevoerd, blijven de
zoekfilters behouden.
• Icoon met de initialen van de onderneming: wanneer men op het icoon klikt, ziet men
‘Onderneming’ (profiel waarmee men aangemeld is) en de naam van de onderneming
waarvoor men zich heeft aangemeld. De gebruiker heeft ook de mogelijkheid om zich af te
melden.
```

### rsz-checkinatwork-employer-management-guide p-08256e122ca28d6ea4e0212b (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
5
Consultatie
• Aan de linkerkant vindt de gebruiker een lijst met zoekvelden waarbij de datum van vandaag
vooraf is ingevuld in de vakken ’Datum van’ en ‘tot’.
• Aan de rechterkant vindt hij het ‘Overzicht van de prestaties’ die aan de zoekcriteria
voldoen.
De gebruiker ziet enkel de registraties waartoe hij toegang heeft, namelijk:
• de registraties van de werknemers van zijn onderneming en registraties van zijn
onderaannemers in de aangifte van werken,
• de registraties van werknemers die zich voor deze aangifte van werken geregistreerd
hebben zelfs als hun werkgever er geen deel van uitmaakt.
6
Tabel met de prestaties
De tabel bevat volgende kolommen die kunnen gefilterd/gesorteerd worden:
• Datum: datum van de registratie
• Nr. AVW: aangifte van werken-nummer
• Werkplaats: het adres van de werkplaats dat is verkregen door de omzetting van de gps-
coördinaten of handmatig is ingevoerd
• Werknemer: INSZ-nummer gevolgd door de voornaam en naam
• Onderneming: ondernemingsnummer gevolgd door de benaming van de onderneming als
```

### rsz-checkinatwork-employer-management-guide p-c4d9f8f7caa2883fb6a3ebde (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
deze kon worden opgehaald
• IN: uur van de IN-registratie
• OUT: uur van de OUT-registratie
• Status/Geldigheid: de status/de geldigheid van de registratie, met volgende mogelijkheden:
o Gecreëerd/geregistreerd: voor de behandeling van de registratie,
o Te verifiëren: als er een opmerking aanwezig is bij de registratie,
o Gevalideerd: als er geen opmerkingen zijn bij de registratie,
o Geannuleerd: als alle gerelateerde registraties werden geannuleerd,
o Aangepast: als de registratie aangepast werd door de RSZ.
Een lijn bevat de gegevens van de IN- en OUT-registratie.
De gebruiker kan de details van de lijn weergeven door op te klikken.
Om alle opengeplooide kaarten tegelijk te sluiten, volstaat het om op te klikken linksboven de
tabel.
7
Men ziet een kaart per type registratie. Een kaart bevat de volgende informatie:
• Type registratie: IN of OUT
• Datum en uur van de registratie: het tijdstip waarop de registratie werd gedaan
• : icoon dat toelaat een wijziging van een registratie aan te vragen bij de RSZ. Wanneer de
gebruiker op de enveloppe klikt, komt hij terecht op het formulier Check In and Out at Work.
De informatie over de medewerker en de registratie worden automatisch ingevuld in het
```

### rsz-checkinatwork-employer-management-guide p-2b458b21a664c2ec736d8024 (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Volgende acties zijn mogelijk in de tabel:
• Het icoon : laat de gebruiker toe om een export van de registraties te maken,
• Sorteren: via het betreffende icoon.
• Filteren: om de getoonde gegevens te verfijnen. De filter wordt op alle resultaten
uitgevoerd.
10
• Detail weergeven (1) / verbergen (2): om het detail van een lijn met prestaties weer te
geven/te verbergen.
Onderaan de tabel ziet de gebruiker het aantal resultaten dat overeenkomt met de zoekcriteria (1).
Door op de paginanummers of pijlen (2) te klikken, gaat men van de ene pagina naar de andere.
Weergave van de historiek van een registratie
In het menu ’Prestaties’, in ’Overzicht van de prestaties’, kan de gebruiker de lijn ( ) van de
geselecteerde registratie openen om de details ervan te raadplegen. Wanneer de geselecteerde lijn
is geopend, wordt een ’kaart’ met de details weergegeven voor elke geregistreerde prestatie (IN en
OUT).
11
Onderaan de kaart heeft men de mogelijkheid om de historiek ( ’Informatie over de oorspronkelijke
registratie’) van de registratie te raadplegen.
Zodra de historiek is open is geplooid, verschijnt de oorspronkelijke kaart van de registratie op een
grijze achtergrond. Als deze registratie zelf een kopie is van een oorspronkelijke registratie, verschijnt
```

### rsz-checkinatwork-employer-management-guide p-576dc6b143c594805c8af4f9 (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
de optie’ Informatie over de oorspronkelijke registratie’ opnieuw om de oorspronkelijke registratie
weer te geven, enzovoort. De historiek bevat dezelfde velden als de originele kaart.
12
De gebruiker ziet enkel de registraties waar hij toegang tot heeft:
• De werkgever ziet de registraties van de werknemers die gelinkt zijn aan zijn onderneming en
aan zijn keten van onderaannemers, d.w.z. de registraties door zijn onderaannemers in de
aangifte van werken.
Menu Rol Actie Toegang
Prestaties Onderneming Raadplegen van de prestaties van mijn
werknemers en van mijn ketting van
onderaanneming
Weergeven van de historiek van de prestaties
van mijn werknemers en van mijn ketting van
onderaanneming
Opzoeking
In het linker gedeelte van het scherm, kan de gebruiker de volgende criteria invullen om de gegevens
te filteren:
• Datum van ... tot ...: deze 2 velden zijn verplicht. Een maximum van 100 dagen tussen deze 2
datums werd ingesteld.
• Nr. aangifte van werken: het AVW-nr kan ingegeven worden met of zonder streepje. Andere
```

### rsz-checkinatwork-employer-management-guide p-b417c612ef3f5067d5729398 (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
karakters worden niet aanvaard.
N.B.: Registraties van onderaannemers voor reeds beëindigde aangiftes zijn enkel
beschikbaar als het nummer van de aangifte wordt ingevuld als filter.
• Naam van de klant: Naam van de opdrachtgever van de aangifte van werken.
• Ondernemingsnr.: ingeven van een ondernemingsnummer of BTW-nr. Het
ondernemingsnummer mag enkel spaties, punten en alfanumerieke karakters bevatten.
• Benaming van de onderneming: ingeven van de benaming van de onderneming. De
zoekopdracht toont een resultaat volgens het type ’bevat’.
• Werkplaats: ingeven van een adres. De zoekopdracht toont een resultaat volgens het type
’bevat’.
13
• INSZ werknemer: ingeven van een INSZ-nr. De zoekopdracht geeft een resultaat als het
opgegeven nummer identiek is, met uitzondering van spaties, koppeltekens en punten.
• Naam voornaam werknemer: ingeven van de naam/voornaam van de werknemer. De
zoekopdracht toont een resultaat volgens het type ‘bevat’.
• Status: keuzemenu met de mogelijkheid om meerdere criteria aan te duiden.
• Geldigheid: keuzemenu met de mogelijkheid om meerdere criteria aan te duiden.
• Opmerkingen: keuzemenu met de mogelijkheid om meerdere criteria aan te duiden.
• Aanwezig: selectievakje om het aantal werknemers dat op een werkplaats aanwezig is weer
te geven.
```

### rsz-checkinatwork-employer-management-guide p-0c9403ffa849c83ae2ef5e0b (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
• Per onderaannemer: naam van de onderaannemer - ondernemingsnummer - aantal
geregistreerde werknemers.
• Onder de naam van de ’Onderaannemer’ kan men de lijst met de registraties openvouwen
met volgende kolommen: ’Datum’, ’Werkplaats’, ’Werknemer’, ’IN’, ’OUT’ en
’Status/Geldigheid’. Elke lijn kan ook opengevouwen worden waarbij de kaart met dezelfde
informatie als in het tabblad ’Prestaties’ wordt getoond.
• De kolom ’Werknemer’ toont het INSZ gevolgd door de volledige naam van de werknemer.
Als het INSZ en de volledige naam te lang zijn, kan men de volledige informatie tijdelijk zien
verschijnen door er met de muis overheen te bewegen.
• De onderaannemers worden in alfabetische volgorde weergegeven.
• De vensters en lijnen kunnen in één keer worden gesloten (‘collapse all’):
17
De gebruiker ziet enkel de registraties waar hij toegang toe heeft:
• De werkgever ziet de registraties van zijn werknemers + de keten van onderaanneming,
d.w.z. de registraties gelinkt aan zijn onderaannemers in een AVW.
• De RSZ ziet de volledige keten van onderaanneming en dus alle registraties.
Onderaannemer zonder KBO/BTW-nr
In de keten van onderaanneming worden onderaannemers zonder KBO- of BTW-nummer
weergegeven door een lijn die niet kan worden uitgevouwen, met de naam van de onderneming en
de melding ’Onbekend ondernemingsnummer'.
```

### rsz-checkinatwork-employer-management-guide p-152e32985eb49f99968a747e (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
Onderaannemer die meerdere keren voorkomt in de keten van onderaanneming
Wanneer een onderneming meerdere keren voorkomt in de keten van onderaanneming, worden de
registraties voor deze onderneming op elk corresponderend niveau van deze keten geplaatst. Er
wordt een melding weergegeven om de gebruiker te waarschuwen dat de registratie op meerdere
plaatsen in de keten van onderaanneming aanwezig is.
18
Registratiefout (Overflow)
De registraties die niet gelinkt zijn aan een onderneming die officieel werd aangegeven in de aangifte
van werken bevinden zich in de laatste lijn. Als er een opmerking is, is er een tooltip aanwezig.
Deze registraties zijn zichtbaar voor de aangever(s) en de onderaannemers.
Export van de keten van onderaanneming
De gebruiker kan de resultaten exporteren via het icoon .
Men heeft de keuze tussen een export met of zonder opmerkingen, de Excel wordt vervolgens
gedownload op de pc van de gebruiker. De export heeft de vorm van een Excel-bestand (.xlsx) met
verschillende tabbladen. Het eerste tabblad bevat een samenvatting van de keten van
onderaanneming zoals te zien op het scherm in de toepassing CIaO Management, met de volgende
informatie:
• Naam van de onderneming
• Ondernemingsnummer
19
```

### rsz-checkinatwork-employer-management-guide p-1e291c6497f8eeb85b134d5f (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
• Aantal werknemers
• Nummer van de aangifte van werken
Naast het tabblad ‘Onderaanneming’ dat de keten weergeeft, vindt men de registraties per
onderneming op aparte tabbladen.
Om de navigatie in de export te vergemakkelijken, bestaan er linken tussen de tabbladen. Het
volstaat om in het tabblad ‘Onderaanneming’ op de naam van de onderneming te klikken waarvoor
men de registraties wil zien.
Het tabblad gelinkt aan de onderneming opent zich en toont de registraties. Klik op de knop
‘Onderaanneming’ links bovenaan het tabblad om terug te keren naar het tabblad
‘Onderaanneming’,
20
De registraties per onderneming worden in de export als volgt weergegeven:
• Met opmerkingen: een lijn per kaart van de registratie en per opmerking
• Zonder opmerkingen: een lijn per kaart van de registratie
De Excel bevat de volgende gegevens:
Naam van de kolom Eventuele opmerkingen
Type registratie Waarden: IN of OUT
Datum/uur registratie Datum + uur weergeven (JJ-MM-AAAA
hh:mm:ss)
Nr. AVW
```

### rsz-checkinatwork-employer-management-guide p-71b71897324f9dd9321c5f6f (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5)

```text
dan wordt de OUT geteld. Geannuleerde registraties worden niet mee gerekend, maar de overflow
wel (zie hoofdstuk overflow - registratiefout).
Voorbeeld: de werknemer heeft zich geregistreerd voor 2 verschillende ondernemingen (A en B) voor
eenzelfde aangifte van werken voor dezelfde datum.
Onderneming A
1. De werknemer doet een OUT
2. De werknemer doet een IN
3. De werknemer doet een OUT
Onderneming B
1. De werknemer doet een IN
2. De werknemer doet een OUT
Er worden 2 aanwezigheden geteld die gelinkt zijn aan deze registratie. Het aantal afzonderlijke
werknemers/ondernemingen voor deze aangifte/datum wordt geteld.
Visualisatie van de keten van onderaanneming
• De lijnen voor actieve contracten zijn standaard gesloten en kunnen één voor één
uitgevouwen worden.
• Het aangifte van werken-nummer en het contractnummer worden gescheiden door een’/’.
• Voor elk actief contract wordt de volgende informatie getoond:
o de registraties die werden gedaan voor de onderneming op het contract,
o de onderaannemers van de onderneming op het contract.
```

### rsz-checkinatwork-employer-management-guide p-1bdd2fc4022757e2bf7aad80 (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
De gebruiker kan de zoekcriteria combineren.
Door op de knop te klikken, krijgt men de registraties te zien rekening houdend met de
ingevoerde criteria. Als de verplichte criteria niet zijn ingevuld, is de knop ’Zoeken’ niet beschikbaar.
De knop wordt gebruikt om de filters in dit venster opnieuw in te stellen. Standaard
wordt de filter ‘Datum van … tot …’ opnieuw ingesteld op de datum van vandaag, om te voorkomen
dat een opzoeking te lang duurt.
Export
De gebruiker met de nodige rechten kan ook het resultaat van de prestaties exporteren via het
icoon
Wanneer de gebruiker op de knop ’Export’ klikt, kan hij kiezen tussen een export met of zonder
opmerkingen.
Zodra de keuze is gemaakt, wordt de CSV gedownload naar de pc van de gebruiker.
14
De CSV bevat volgende informatie:
Titel van de kolom Eventuele gegevens
A Type registratie Waarden: IN of OUT
B Tijdstip van de registratie Datum + uur (DD-MM-JJJJ hh:mm)
C Nr. AVW
D Werkplaats Het adres van de werkplaats dat door de
omzetting van de GPS-coördinaten werd
```

### rsz-checkinatwork-rest-user-guide-1-4 p-445dccad4f6ffe5993ac1989 (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
de referte aangifte (Catena):
"[Path '/items/0/contractualRelationshipReference'] ECMA 262 rege
x \"^[A-HJ-NP-Z0-9]{13}$\" does not match input string \" 2CE-
0000001A9-Z \"" .
▪ Betekenis: een referte aangifte (Catena) nummer moet altijd exact
13 nummers hebben (nvdr : in dit voorbeeld zijn er 15 tekens).
▪ Het ondernemingsnummer heeft niet het juiste formaat.
▪ Voorbeeld van ondernemingsnummer waar een “0” ontbreekt
vooraan:
"[Path '/items/0/employer/enterpriseNumber'] ECMA 262 regex \"^[
0|1]\\d{9}$\" does not match input string \"406798006\””
▪ Betekenis: Een ondernemingsnummer begint altijd met een “0” of
een “1” en daarna 9 cijfers.
▪ Het registratietype (in of out) ontbreekt.
▪ Voorbeeld van foutcode:
"[Path '/items/0'] Object has missing required properties ([\"type\"])
"
▪ De veiligheidsregels zijn niet nageleefd (een authentificatie/authorisatieprobleem)
▪ Enkele voorbeelden zijn:
▪ “401 unauthorized”
```

### rsz-checkinatwork-rest-user-guide-1-4 p-c8d11dd9ba88f9340595c091 (cited by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
▪ “403 forbidden”
▪ Meer info is beschikbaar op : Additional guidelines for calling REST APIs |
REST Documentation
o 500: er heeft zich een onbeheerde fout voorgedaan, de aanwezigheidsregistraties zijn niet
aangemaakt.
Versie 1.4 10
Raadpleging
Er zijn twee methoden om de aanwezigheidsregistraties te raadplegen:
• Op basis van een ID, om de informatie van een specifieke aanwezigheid te krijgen
(/presenceRegistrations/{id}), en
• Op basis van zoekcriteria, om de aanwezigheden op te lijsten die overeenkomen met de genoemde
criteria (/presenceRegistration/search).
Een gebruiker van de webservices zal altijd worden geassocieerd met de werkgever die het certificaat bezit.
Daarom zal de raadpleging van de aanwezigheidsregistraties beperkt zijn tot de registraties voor deze
werkgever, of zijn keten van onderaannemers.
Zoals eerder vermeld, zal het veld remarks leeg zijn bij het aanmaken van de registraties. Het is dus
noodzakelijk om te wachten tot Check in and out at work de opmerkingen heeft verwerkt vooraleer ze te
proberen raadplegen.
Verwerkingstermijnen
Om onnodige belasting van de PresenceRegistration-webservice te voorkomen, is het essentieel om rekening
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eddac79f3e0d35030fcc88b6 (context by lk-b06a29a0-359d-4faf-9976-0df1a477cfe5, lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
te houden met de volgende informatie :
• Na registratie krijgt elke aanwezigheidsregistratie onmiddellijk een geldigheidsstatus toegekend.
Deze status kan één van de volgende waarden aannemen:
• PENDING: de aanwezigheidsregistratie werd aangemaakt, maar nog niet verwerkt. De lijst
met opmerkingen is momenteel leeg, maar kan nog wijzigen na verdere controles.
• VALIDATED: de aanwezigheidsregistratie werd verwerkt zonder dat opmerkingen werden
gegenereerd. De lijst met opmerkingen blijft leeg en er zullen geen bijkomende
opmerkingen meer worden berekend.
• FAILED: betekent dat de registratie werd verwerkt maar dat één of meerdere opmerkingen
werden vastgesteld tijdens de controles. Een status FAILED betekent niet dat de
aanwezigheidsregistratie werd geweigerd. De registratie blijft geldig en kan geraadpleegd
worden.
Wat betekent de geldigheid ("validity") "failed" precies?
De status "failed" geeft aan dat de aanwezigheidsregistratie met succes werd opgeslagen door de RSZ.
Tijdens de daaropvolgende controles werden echter één of meerdere opmerkingen gegenereerd. Deze
opmerkingen zijn beschikbaar in de eigenschap "remarks". De aanwezigheidsregistratie blijft opgeslagen
en raadpleegbaar, ook wanneer de status "failed" is.
• Het kan een probleem zijn met de Dimona-aangifte. In dit geval moet het probleem worden
opgelost in de 'Dimona'-applicatie. Wanneer dit probleem is opgelost in Dimona, zal dit worden
weergegeven in Check in and out at work (zie het volgende punt "Batch").
```

### social-security-act-1969 p-b0d297c1dd06f51a184825ca (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 22quater.<ingevoegd bijW 2008-12-22/32, art. 71; Inwerkingtreding : 01-01-2009> [1 Wanneer een sociaal controleur, inspecteur of een officier van gerechtelijke politie]1 vaststelt dat een werkgever de onmiddellijke aangifte van tewerkstelling bedoeld bij het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, voor een bepaalde werknemer niet heeft gedaan, brengt hij de Rijksdienst voor sociale zekerheid daarvan in kennis, volgens de nadere regels bepaald door de Rijksdienst.
Op deze basis bepaalt de Rijksdienst voor sociale zekerheid ambtshalve, in de vorm van een rechtzetting, het bedrag van een solidariteitsbijdrage berekend op een forfaitaire basis gelijk aan het drievoud van de basisbijdragen op het gemiddeld minimum maandinkomen bedoeld in artikel 3, eerste lid, van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen.
Het aldus berekend bedrag mag niet kleiner zijn dan 2 500 euro. Dit bedrag is gekoppeld aan het gezondheidsindexcijfer van de maand september 2008 (111,15).
In afwijking van het tweede lid, moet de werkgever die de materiële onmogelijkheid om de voltijdse arbeidsprestaties uit te voeren inroept, de elementen overleggen die het mogelijk maken de door de werknemer werkelijk uitgevoerde prestaties vast te stellen. Het bedrag van de solidariteitsbijdrage wordt dan verhoudingsgewijs verminderd.
Het bedrag van de solidariteitsbijdrage wordt verminderd met de bijdragen verschuldigd voor de daadwerkelijk aangegeven prestaties van de betrokken werknemer.
Dit bedrag moet worden aangerekend op het kwartaal tijdens hetwelk de prestaties van de werknemer werden vastgesteld.
Het bedrag van de aldus vastgestelde schuldvordering wordt aan de werkgever meegedeeld per aangetekende brief.
----------
(1)<W 2009-12-23/04, art. 63, 039; Inwerkingtreding : 01-01-2010>
```

### social-security-act-1969 p-a8b14b157371f09d0516f504 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 23. § 1.De bijdrage van de werknemer wordt door de werkgever bij iedere betaling van het loon ingehouden.
Deze is aan de Rijksdienst voor maatschappelijke zekerheid die bijdrage verschuldigd, samen met de zijne.
§ 2. Die bijdragen moet de werkgever binnen de door de Koning vastgestelde termijnen, om de drie maanden aan gezegde Rijksdienst overmaken, onder voorbehoud van het bepaalde bij § 3. (De Koning kan de werkgevers of bepaalde categorieën van werkgevers verplichten een deel van de verschuldigde bijdragen, op een door Hem te bepalen wijze, als voorschot te storten vóór de driemaandelijkse vervaldag. De modaliteiten van berekening van het voorschot kunnen verschillen volgens de categorie waartoe de werkgevers behoren of volgens hun activiteit.) <W 1989-07-06/30, art. 20, 003; Inwerkingtreding : 01-04-1990>
§ 3.(Een gedeelte van (8,75 pct.) begrepen in de bij letter f, 1°, van § 2 van artikel 17 bedoelde bijdrage van (14,75 pct.) wordt slechts jaarlijks op de door de Koning bepaalde datum gestort. <M.B. 9-03-1977, art. 2>
De Koning kan echter de driemaandelijkse betaling van het geheel of van een deel van dit gedeelte voorschrijven:
a) voor alle werkgevers, na advies van de Nationale Arbeidsraad;
b) voor bepaalde bedrijfssectoren op voorstel van de betrokken paritaire comités.) <W 26-03-1970, art. 23>
```

### social-security-act-1969 p-cc097c730202681e7bde402c (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 24. De door de werkgevers voor het nakomen van hun verplichtingen jegens de Rijksdienst voor maatschappelijke zekerheid aan te wenden wijze van betaling wordt bij koninklijk besluit vastgesteld.
```

### social-security-act-1969 p-b5837831c730289f5e058f5b (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 17. De bijdragevoeten en de grenzen ten belope waarvan het loon van de werknemer in aanmerking komt voor de berekening ervan, worden vastgesteld op de volgende wijze:
§ 1. Ten aanzien van de werknemersbijdrage:
1° indien het een handarbeider betreft:
a)(5,75 pct. van het bedrag van zijn loon bestemd voor de rust- en overlevingspensioenregeling voor werknemers; deze bijdragevoet wordt vanaf 1 juli 1970 op 6 pct. gebracht) <W 23-12-1969, art. 2, 1°>
b)(1,10 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling van de verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 1°> <W 08-08-1980, art. 124>
c)(1,20 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) frank wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 2°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(1,80 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging) <W 20-12-1974, art. 51, 1°>
2° indien het een hoofdarbeider betreft:
a)(5,75 pct. van het bedrag van zijn tot (34 500) frank per maand begrensd loon, bestemd voor de rust- en overlevingspensioenregeling voor werknemers.) <KB 24-12-1980, art. 1, 2° en 3°>
Deze bijdragevoet wordt op 6 pct. gebracht vanaf 1 juli 1975. Op deze grens van (34 500) frank wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 3°> <KB 24-12-1980, art. 1, 2° en 3°>
b)(0,70 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 2°> <W 08-08-1980, art. 124>
c)(1,20 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) F wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit. <W 24-12-1974, art. 2, 5°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(1,80 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging)). <W 20-12-1974, art. 51, 2°>
§ 2. Ten aanzien van de werkgeversbijdrage:
1° voor de tewerkstelling van een handarbeider:
a)(7,50 pct. van het bedrag van zijn loon bestemd voor de rust- en overlevingspensioenregeling voor werknemers; deze bijdragevoet wordt vanaf 1 juli 1970 op 8 pct. gebracht) <W 23-12-1969, art. 4, 1°>
b)(1,80 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling van de verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt, vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 3°> <W 08-08-1980, art. 124>
c)(1,70 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) F wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 7°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(3,75 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging)) <W 20-12-1974, art. 51, 3°>
e)(7,75 pct. van het bedrag van zijn loon, bestemd voor de regeling van de kinderbijslag voor werknemers;) (...) <W 05-01-1976, art. 107> <KBN131 30-12-1982, art. 11>
```

### social-security-act-1969 p-559b6ef63bb67b0fb5541810 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
f)(14,75 pct.) van het bedrag van zijn loon, bestemd voor de jaarlijkse vakantie van de werknemers <KB 09-03-1977, art. 1>
2° voor de tewerkstelling van een hoofdarbeider:
a)(8 pct. van het bedrag van zijn tot (34 500) frank per maand begrensd loon, bestemd voor de rust- en overlevingspensioenregeling voor werknemers. Op deze grens van (34 500) frank wordt vanaf (1 januari 1981), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 9°> <KB 24-12-1980, art. 1, 2° en 3°>
b)(1,80 pct. van zijn tot (34 500) F per maand begrensd loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen). Op deze grens van (34 500) F wordt, vanaf (1 januari 1980), op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 16-07-1974, art. 1, 5°> <W 08-08-1980, art. 124>
c)(1,70 pct. van het bedrag van zijn loon, begrensd tot (34 500) frank per maand, bestemd voor de regeling ter zake van arbeidsvoorziening en werkloosheid. Op deze grens van (34 500) F wordt vanaf (1 januari 1981) op 1 januari van ieder jaar een herwaarderingscoëfficiënt toegepast, vastgesteld door de Koning bij een in Ministerraad overlegd besluit.) <W 24-12-1974, art. 2, 11°> <KB 24-12-1980, art. 1, 1° en 3°>
d)(3,75 pct. van het bedrag van zijn loon, bestemd voor de regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging)) <W 20-12-1974, art. 51, 4°>
e)(7,72 pct. van het bedrag van zijn loon, bestemd voor de regeling van de kinderbijslag voor werknemers;) (...) <W 05-01-1976, art. 107> <KBN131 30-12-1982, art. 11>
De bijdrage van de werkgever wordt berekend op het geheel van de voor elke categorie van werknemers uitbetaalde lonen.
§ 3. Voor de inning van de bijdragen verschuldigd voor de handarbeiders en bestemd voor de rust- en overlevingspensioenregeling, kan de Koning, ten vroegste met ingang van 1 januari 1974, een loongrens invoeren welke gelijk is aan degene die op dat ogenblik van kracht is voor de hoofdarbeiders. Deze grens kan jaarlijks door de Koning worden aangepast, rekening houdend met de evolutie van de werkelijke lonen.
§ 4. De Koning kan bij een in Ministerraad overlegd besluit en na het advies van de Nationale Arbeidsraad te hebben ingewonnen, de grenzen van 16 375 frank en 27 075 frank vastgesteld in de artikelen 15 en 17, eenmaken door de eerste van deze grenzen te brengen tot het bedrag van de tweede.
Wanneer de Koning gebruik maakt van deze macht kan Hij, door hetzelfde besluit, de percentages verminderen, van de bijdragen die op de aldus verhoogde grens worden berekend) <W 24-12-1974, art. 2, 13°>
(§ 5. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën werknemers die Hij bepaalt, volledig of gedeeltelijk vrijstellen van één of meerdere bijdragen bedoeld bij § 2, 1°, van dit artikel.) <W 2007-04-27/35, art. 43, 031; Inwerkingtreding : 01-04-2007>
```

### social-security-act-1969 p-4d4abcb6c44a7d59ff4c1d85 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 18. De bijdragen worden berekend zonder dat rekening wordt gehouden met frankgedeelten van minder dan vijftig centiemen.
Frankgedeelten van vijftig centiemen of meer worden voor één frank gerekend.
De afronding op een frank naar boven of naar beneden geschiedt op het gezamenlijk te storten bedrag.
Afdeling 2. - Verdeling.
```

### social-security-principles-act-1981 p-06b89f17a6307951b405bd32 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 38.<KBN96 28-09-1982, art. 1>
§ 1.
De sociale zekerheidsbijdragen worden berekend op grond van het volledig loon van de werknemer, bedoeld bij artikel 23.
[60 De bijdragen bedoeld in artikel 38, § 3, 1° of 2° of 3°, en § 3bis, zijn niet verschuldigd op het deel van het basisloon dat een grensbedrag per kwartaal overschrijdt. Dit grensbedrag wordt verhoogd met 2 % voor elke verhoging van de loongrenzen bedoeld in artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, ten gevolge van de koppeling aan de index zoals bedoeld in artikel 2, § 2, derde lid, van voornoemde wet van 20 december 1999, met ingang van het kwartaal dat volgt op het kwartaal waarin deze loongrenzen verhoogd worden of, indien deze verhoging samenvalt met het begin van een kwartaal, met ingang van dat kwartaal.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, wat wordt begrepen onder het begrip basisloon en legt eveneens het grensbedrag vast.
In geval voornoemde overschrijding een gevolg is van meerdere tewerkstellingen, zoals bepaald in artikel 2, eerste lid, 1°, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, bij eenzelfde werkgever, wordt het grensbedrag evenredig verdeeld over de tewerkstellingen volgens de verhouding van het basisloon van de tewerkstelling in het kwartaal en het totale basisloon van al de tewerkstellingen van de werknemer samen over het kwartaal.]60
[63 De bepalingen van het tweede tot en met vierde lid zijn niet van toepassing op het loon van betaalde sportbeoefenaars of beroepswielrenners tewerkgesteld door de werkgevers bedoeld in artikel 353bis/16 van de programmawet (I) van 24 december 2002.]63
§ 2.
De bijdragevoeten van de werknemersbijdragen worden vastgesteld als volgt :
1° (7,5 pct.) van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) rust- en overlevingspensioenregeling van de werknemers; (Voor mijnwerkers en ermee gelijkgestelden tewerkgesteld in de ondergrond van de mijnen of steengroeven met ondergrondse winning wordt deze bijdragevoet op 8,50 pct. gebracht;) <KBN214. 30-9-1983, art. 1, 1°> <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald > <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
2° 1,15 pct. van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen); (Voor mijnwerkers en ermee gelijkgestelden wordt deze bijdragevoet op 0,15 pct. gebracht;) <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald > <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
3° 0,87 pct. van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling inzake arbeidsvoorziening en werkloosheid; <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald >
4° (3,55 pct.) van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging). <W 1992-06-26/30, art. 11, 023; Inwerkingtreding : 01-07-1992> <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald >
(5° 1,00 pct. van het bedrag van het loon van de werknemers onderworpen aan de regeling van de invaliditeitspensioenen voor de mijnwerkers en ermee gelijkgestelden;) <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
§ 3.
De bijdragevoeten van de werkgeversbijdragen worden vastgesteld als volgt :
1° [22 Een basiswerkgeversbijdrage van 24,92 % is verschuldigd voor alle werknemers met uitzondering van de werknemers bedoeld in de bepalingen onder 2° en 3° hieronder.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2° van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken.]22
2° [22 Voor de werknemers die tewerkgesteld zijn door een private persoon die een instelling voor onderwijs, een dienst voor school- en beroepsoriëntering of een psycho-medisch-sociaal centrum inricht en die niet met eigen middelen worden betaald, of die deel uitmaken van het academisch personeel van een universiteit, of die tewerkgesteld zijn door het Rijk, de Gemeenschappen, de Gewesten, alsmede de instellingen van openbaar nut en de autonome overheidsbedrijven die er van afhangen, met uitzondering van de autonome overheidsbedrijven bedoeld in artikel 1, § 4, van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, is een basiswerkgeversbijdrage van 24,82 % verschuldigd.
Indien zij evenwel vallen onder de toepassing van de artikelen 7, 8, 9 of 11 tot 14 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en zij vastbenoemd zijn of in sta-tutair verband werken, is een basiswerkgeversbijdrage verschuldigd van 17,82 % .
```

### social-security-principles-act-1981 p-ad8c4ad75043c7a378639488 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Hetzelfde percentage is van toepassing voor de personen die voldoen aan de voorwaarden van artikel 4 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken;]22
3° [22 Voor de werknemers die tewerkgesteld zijn door de provinciale en plaatselijke besturen die [34 ...]34, is een ba-siswerkgeversbijdrage van 23,07 % verschuldigd.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken;]22
4° [22 Voor de toepassing van de bepalingen onder 1°, 2° en 3° in fine worden de overeenkomstige bijdragevoeten als volgt bepaald :
Pensioenen : 8,86 %
ZIV-uitkeringen : 2,35 %
Werkloosheid : 1,46 %
Gezondheidszorg : 3,80 %
Beroepsziekten : 1,00 %
Arbeidsongevallen : 0,30 %;]22
5° [34 0,17 % van het bedrag van het loon van de werknemer bestemd voor de regeling van de beroepsziekten in de overheidssector; deze bijdrage bedoeld bij artikel 56, 3°, van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, gecoördineerd op 3 juni 1970, is verschuldigd door elke werkgever bedoeld bij artikel 1, § 1, derde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De door het eerste lid bedoelde werkgeversbijdrage is niet verschuldigd voor de personen, bedoeld bij de artikelen 17 en 17bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]34
6° [22 ...]22;
7° [22 ...]22;
8° wat de handarbeiders (en de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken) betreft, (16,27) pct. van hun loon, bestemd voor de (wettelijke vakantie) van de handarbeiders. Een gedeelte van (10,27) pct. begrepen in deze bijdrage wordt slechts jaarlijks gestort in de loop van het jaar dat volgt op het vakantiedienstjaar op de datum vastgesteld door de Koning en volgens de modaliteiten die Hij bepaalt. <W 2001-05-22/36, art. 9, 050; Inwerkingtreding : 01-01-2001> <KB 2001-06-10/58, art. 9, 052; Inwerkingtreding : 01-01-2003> <W 2002-12-04/31, art. 174, 058; Inwerkingtreding : 01-07-2003>
[26 Het bijdragepercentage van 16,27 pct., bedoeld in de eerste zin, wordt vervangen als volgt :
- 16,10 pct. vanaf het 2de kwartaal 2015;
- 15,92 pct. vanaf het 1ste kwartaal 2016;
- 15,88 pct. vanaf het 1ste kwartaal 2017;
```

### social-security-principles-act-1981 p-b887e2b013bf7a148b829bc9 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
- 15,84 pct. vanaf het 1ste kwartaal 2018.]26
[11 De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad de in het eerste lid bedoelde bijdragevoet verminderen op de door Hem bepaalde wijze [49 mits aan de volgende cumulatieve voorwaarden is voldaan:
1° de totale nominale waarde van de maatregelen die zijn aangemeld als beperkt steunbedrag in de zin van de mededeling van de Commissie van 19 maart 2020 betreffende de tijdelijke kaderregeling inzake staatssteun ter ondersteuning van de economie vanwege de huidige COVID-19-uitbraak, laatstelijk gewijzigd op 28 januari 2021, onder het algemene plafond van 1,8 miljoen euro per onderneming blijft;
2° de onderneming is op 31 december 2019 geen "onderneming in moeilijkheden" in de zin van artikel 2, punt 18, van Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard.]49.]11
[49 In afwijking van paragraaf 3, 2°, kan de vervanging van het bijdragepercentage worden toegekend aan micro- of kleine ondernemingen in de zin van bijlage I bij Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 die op 31 december 2019 reeds in moeilijkheden verkeerden, op voorwaarde dat zij niet het voorwerp uitmaken van een collectieve insolventieprocedure overeenkomstig boek XX van het Wetboek van economisch recht en geen reddingssteun hebben ontvangen waarvoor de lening niet is terugbetaald of de garantie niet is vrijgegeven tegen 15 juni 2021, noch herstructureringssteun waarvoor het plan niet is voltooid tegen 15 juni 2021.
Voor de werkgevers voor wie de toepassing van het derde lid leidt tot een vermindering van de bijdragen met een bedrag dat, opgeteld bij de bedragen van de maatregelen die reeds zijn aangemeld als beperkt steunbedrag in de zin van de mededeling van de Commissie van 19 maart 2020, gelijk is aan of groter is dan het algemene plafond bedoeld in het derde lid, 1°, worden de percentages van 5,57 p. c. en 0,00 p.c. verhoogd tot respectievelijk 15,84 p.c. en 10,27 p.c. voor de beloningen die, indien de in het eerste en tweede lid bedoelde bijdragepercentages waren toegepast, hoger zouden liggen dan de loonmassa waarvan is uitgegaan voor de berekening van het algemene maximum van 1,8 miljoen euro.
De krachtens het vorige lid verschuldigde bedragen worden aan de Rijksdienst betaald uiterlijk op de dertigste dag na de bekendmaking in het Belgisch Staatsblad van de wet van 23 november 2021 houdende wijziging van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voorvloeit, gecoördineerd op 3 juni 1970 en tot wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.]49
9° [12 1,60 procent van het bedrag van het loon van de werknemer; deze bijdrage is verschuldigd door elke werkgever met betrekking tot de werknemers voor wie hij onder de toepassing van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971, valt [13 , met uitzondering van :
1° de gesubsidieerde contractuelen bedoeld in hoofdstuk II van titel III van de programmawet van 30 december 1988;
2° de gesubsidieerde contractuelen bedoeld in het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
3° de contractuele werknemers ter vervanging van ambtenaren die genieten van de onderbreking van de beroepsloopbaan ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de contractuele werknemers bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de contractuele werknemers tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn.]13
Van deze bijdrage zijn vrijgesteld de werkgevers die gemiddeld minder dan 10 werknemers tewerkstelden gedurende een te bepalen referteperiode
Deze referteperiode en de wijze waarop het gemiddelde van de tijdens deze referteperiode tewerkgestelde werknemers wordt berekend, worden bepaald door de Koning.
Evenmin is de bijdrage van 1,60 procent van het bedrag van het loon van de werknemers, verschuldigd door de Fondsen voor bestaanszekerheid die, vóór 30 september 1983, lonen uitbetaalden als derde betalers in toepassing van artikel 43 van de wet van 27 juni 1969 en die het voordeel, voorzien in artikel 35 van de wet van 29 juni 1981, niet genoten.
De opbrengst van de bijdrage van 1,60 procent wordt aangewend voor de financiering van de regelingen van het Globaal Beheer, bedoeld in artikel 21, § 2.
Voor de toepassing van dit punt van het huidige lid, wordt onder werknemers verstaan de werknemers verbonden door een arbeidsovereenkomst alsmede de erkende leerlingen en de werknemers die uitsluitend aan de sector der geneeskundige verzorging onderworpen zijn. Bij het bepalen van het aantal werknemers dienen ook begrepen te worden de werknemers wiens arbeid geschorst is om een wettige oorzaak overeenkomstig de bepalingen van titel I, hoofdstuk III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, met uitzondering van de werknemers in volledige beroepsloopbaanonderbreking.
10° 1,00 procent van het bedrag van het loon van de werknemers onderworpen aan de regeling van de invaliditeitspensioenen voor de mijnwerkers en ermee gelijkgestelden.
```

### social-security-principles-act-1981 p-860b323202ab71e1337e612e (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
[22 11° 1,40 % van het bedrag van het loon van de werknemer; deze bijzondere bijdrage is verschuldigd door elke werkgever voor de werknemers die beantwoorden aan de criteria van de bepaling onder 2°, lid 2.]22
Met uitzondering van 9° bepaalt de Koning voor de toepassing van lid 1 wat onder " werknemers " wordt verstaan.]12
[18 ...]18
(§ 3bis.
(Er wordt een loonmatigingsbijdrage ingevoerd die gelijk is aan de som van 5,67 % van het bedrag van het loon van de werknemer en 5,67 % van het bedrag van de [31 verschuldigde basiswerkgeversbijdrage]31.) <W 1988-12-30/31, art. 12, 014; Inwerkingtreding : 01-01-1989>
[31 Het percentage verkregen overeenkomstig het eerste lid wordt verhoogd met 0,40 pct. indien de werknemer [45 die niet valt onder categorie 1 of categorie 3 zoals bepaald bij artikel 330 van de programmawet (I) van 24 december 2002]45 onder de toepassing valt van de wetten op de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.]31
[45 Voor de categorieën 1 en 3 zoals bepaald in artikel 330 van de programmawet (I) van 24 december 2002 wordt de loonmatigingsbijdrage vastgesteld op de som van 4,27 % van het bedrag van het loon van de werknemer en 4,27 % van het bedrag van de verschuldigde basiswerkgeversbijdrage vanaf 1 januari 2018.]45
(De loonmatigingsbijdrage is verschuldigd door elke werkgever met betrekking tot de werknemers op wie één van de onder § 2, 1° tot 4°, vermelde bijdragen van toepassing is, met uitsluiting evenwel van de werknemers of personeelsleden die rechtstreeks ten laste van de Rijksbegroting worden bezoldigd. De Koning kan bij in Ministerraad overlegd besluit, en na advies van het Beheerscomité van de Rijksdienst voor Sociale Zekerheid, ook andere werknemers uitsluiten onder de voorwaarden die Hij bepaalt of in bijzondere berekeningsmodaliteiten voorzien van de bijdrage die door de werkgevers voor bepaalde werknemers verschuldigd is.) <W 1988-12-30/31, art. 13, 014; Inwerkingtreding : 01-01-1989>
(In afwijking van het [45 vierde]45 lid, is de loonmatigingsbijdrage eveneens verschuldigd door de universitaire instellingen bedoeld in artikel 25 van de wet van 27 juli 1971 op de financiering en de controle van de universitaire instellingen, en door de instellingen bedoeld in artikel 46 van dezelfde wet, voor al hun personeelsleden.
(De Koning stelt, bij in Ministerraad overlegd besluit en, na advies van het Beheerscomité van de Rijksdienst voor Sociale Zekerheid, de bijzondere berekeningsmodaliteiten van de loonmatigingsbijdrage vast, verschuldigd aan de Rijksdienst voor Sociale Zekerheid voor het personeel bedoeld in het vorige lid.)) <W 1988-12-30/31, art. 14, 014; Inwerkingtreding : 01-01-1989> <KBN501 1986-12-31/48, art. 2, 011>
De loonmatigingsbijdrage is eveneens verschuldigd door [20 HR Rail]20 voor haar personeelsleden die niet beoogd worden bij het vorige lid. <KB 2004-10-18/32, art. 23, 062 ; Inwerkingtreding : 01-01-2005>
(De opbrengst van de loonmatigingsbijdrage wordt aangewend voor de financiering van de regelingen van het Globaal Beheer, bedoeld in artikel 21, § 2.) <KB 1997-08-08/42, art. 10, 037; Inwerkingtreding : 01-07-1997>
(Voor de aangeslotenen bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten worden onder de verschuldigde werkgeversbijdragen eveneens begrepen [23 ...]23 de bijdrage voor beroepsziekten, bedoeld bij artikel 18bis van [23 het koninklijk besluit van 25 oktober 1985, tot uitvoering van hoofdstuk I, sectie 1, van de wet van 1 augustus 1985 houdende sociale bepalingen]23.) <W 1989-07-06/30, art. 6, 016; Inwerkingtreding : 01-01-1987>
[31 Voor de toepassing van deze paragraaf worden de bijdrage als bedoeld in § 3, eerste lid, 9°, en de bijdrage voor de sluiting van ondernemingen toegevoegd aan de basiswerkgeversbijdrage.]31 [45 Het verminderde percentage als bedoeld in het derde lid is niet van toepassing op deze bijdragen.]45
[23 ...]23.
(...) <Lid opgeheveben bij W 2001-07-19/38, art. 12, 051; Inwerkingtreding : 28-07-2001>
(§ 3ter.
[16 A.]16 (Met ingang van 1 januari 1989 wordt een bijzondere bijdrage ingevoerd, die gelijk is aan (8,86) pct. en berekend wordt op alle stortingen die door de werkgevers worden verricht om aan hun personeelsleden of aan hun rechtverkrijgende(n) buitenwettelijke voordelen inzake ouderdom of vroegtijdige dood te verlenen. <W 1992-06-26/30, art. 57, 023; Inwerkingtreding : 01-07-1992>
Worden van de inningsgrondslag van de bijzondere bijdrage van [17 8,86 pct]17 uitgesloten :
1° het persoonlijk aandeel dat door de werknemer wordt betaald voor de samenstelling van buitenwettelijke voordelen inzake ouderdom of vroegtijdige dood;
```

### social-security-principles-act-1981 p-72683a7678a26b353292b6ef (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. ]62
[48 § 3unvicies. De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de coronapremie bedoeld in artikel 19quinquies, § 4, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, toegekend vanaf 1 augustus 2021.
[55 De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de koopkrachtpremie bedoeld in artikel 19quinquies, § 5, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]55
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verant-woording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale zekerheid, zijn van toepassing.]48
(§ 4. De Koning kan bij een in Ministerraad overlegd besluit dat ten vroegste uitwerking heeft met ingang van 1 april 1984, de bijdragen en de bijdragevoeten bedoeld in artikel 2 van de besluitwet van 10 januari 1945 betreffende de maatschappelijke zekerheid van de mijnwerkers en ermee gelijkgestelden, en het artikel 3 van de besluitwet van 7 februari 1945 betreffende de maatschappelijke zekerheid der zeelieden ter koopvaardij, wijzigen.) <KBN287 1984-03-31/39, art. 4, 002>
(NOTA: bij arrest nr.152/2019 van 24-10-2019 (B.St. 14-11-2019, p.105647), heeft het Grondwettelijk Hof artikel 38, § 3septdecies, tweede en derde lid, zoals aangevuld bij artikel 66 van de programmawet van 25 december 2017, in zoverre de vrijstellingen van de bijdrage die erin worden beoogd, niet van toepassing zijn op de werknemers die in een mechanisme van volledige vrijstelling van prestaties zijn gestapt met toepassing van een individuele of collectieve arbeidsovereenkomst die tussen 28 september 2017 en 29 december 2017 is gesloten.
----------
(1)<W 2009-06-17/01, art. 55, 084; Inwerkingtreding : 01-01-2009>
(10)<W 2013-12-26/08, art. 95, 101; Inwerkingtreding : 01-01-2014>
(11)<W 2013-12-26/08, art. 105, 101; Inwerkingtreding : 01-01-2014>
(12)<W 2009-12-30/01, art. 89, 086; Inwerkingtreding : 10-01-2010>
(13)<W 2014-04-24/44, art. 2, 104; Inwerkingtreding : 01-01-2014>
```

### social-security-principles-act-1981 p-55fc8a3e786fbe58d706d3a7 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
(14)<W 2014-05-15/35, art. 73, 105; Inwerkingtreding : 01-01-2014>
(15)<W 2009-12-23/04, art. 105, 087; Inwerkingtreding : 01-01-2010>
(16)<W 2011-04-14/06, art. 93, 091; Inwerkingtreding : 06-05-2011>
(17)<W 2011-12-28/01, art. 78, 092; Inwerkingtreding : 01-01-2012>
(18)<W 2012-03-29/08, art. 53, 094; Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012>
(19)<W 2012-06-22/02, art. 24, 095; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2016>
(20)<W 2012-06-22/02, art. 26, 095; Inwerkingtreding : 01-01-2016; zie ook art 27, L2>
(21)<W 2012-12-27/06, art. 64, 096; Inwerkingtreding : 01-01-2012>
(22)<W 2014-04-25/77, art. 53, 106; Inwerkingtreding : 01-01-2015>
(23)<W 2014-04-25/77, art. 54, 106; Inwerkingtreding : 01-01-2015>
(24)<W 2014-04-25/77, art. 57, 106; Inwerkingtreding : 01-01-2015>
(25)<KB 2015-05-26/08, art. 1, 108; Inwerkingtreding : 01-01-2016>
(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>
(27)<W 2015-07-20/13, art. 13, 112; Inwerkingtreding : 01-09-2015>
(28)<W 2015-07-20/13, art. 14, 112; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 15>
(29)<W 2015-07-20/13, art. 16, 112; Inwerkingtreding : 01-09-2015>
(30)<W 2015-11-16/05, art. 16, 113; Inwerkingtreding : 01-12-2015>
(31)<W 2015-12-26/04, art. 17, 114; Inwerkingtreding : 01-04-2016>
(32)<W 2012-12-27/06, art. 66, 096; Inwerkingtreding : 01-01-2017>
(33)<W 2016-05-16/01, art. 26, 117; Inwerkingtreding : 01-04-2016>
```

### social-security-principles-act-1981 p-9ff1001e8a92d80c756ea288 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
(34)<W 2016-07-10/03, art. 36, 120; Inwerkingtreding : 01-01-2017>
(35)<W 2017-09-30/01, art. 2, 125; Inwerkingtreding : 01-01-2017>
(36)<W 2017-09-30/01, art. 5, 125; Inwerkingtreding : 01-01-2019>
(37)<W 2017-12-25/01, art. 27, 126; Inwerkingtreding : 01-01-2018>
(38)<W 2017-12-25/01, art. 28, 126; Inwerkingtreding : 01-01-2018>
(39)<W 2017-12-25/01, art. 42, 126; Inwerkingtreding : 01-01-2018>
(40)<W 2017-12-25/01, art. 66, 126; Inwerkingtreding : 01-01-2018>
(41)<W 2018-03-30/32, art. 22, 128; Inwerkingtreding : 01-01-2018>
(42)<W 2018-12-21/49, art. 66, 131; Inwerkingtreding : 01-01-2019>
(43)<W 2019-03-17/05, art. 22, 132; Inwerkingtreding : 01-03-2019>
(44)<W 2019-03-17/06, art. 11, 133; Inwerkingtreding : 01-03-2019>
(45)<W 2015-12-26/04, art. 19, 114; Inwerkingtreding : 01-01-2018>
(46)<W 2019-04-07/06, art. 21, 134; Inwerkingtreding : 29-04-2019>
(47)<W 2019-05-26/09, art. 3, 135; Inwerkingtreding : 17-06-2019> <W 2019-05-07/07, art. 10, 136; Inwerkingtreding : 01-04-2019>
(48)<W 2021-07-18/03, art. 56, 139; Inwerkingtreding : 01-08-2021>
(49)<W 2021-11-23/02, art. 7, 140; Inwerkingtreding : 15-06-2021>
(50)<W 2021-11-25/05, art. 34, 141; Inwerkingtreding : 01-10-2021>
(51)<W 2022-11-28/03, art. 1, 143; Inwerkingtreding : 01-01-2023>
(52)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
(53)<W 2022-12-26/01, art. 144, 145; Inwerkingtreding : 01-01-2023>
```

### decree-law-1944-12-28-social-security-workers-fr p-12b2555e2867fd05ad9698a0 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 2. (abrogé) <L 27-06-1969, art. 50, 1°>
```

### decree-law-1944-12-28-social-security-workers-fr p-cf85679bcf39073977dd561e (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 3.[1 § 1er. Une part de 10,27 p.c. comprise dans la cotisation de 16,27 p.c. visée par l'article 38, § 3, 8°, de la loi du 29 juin 1981 établissant les principes généraux de la sécurité sociale des travailleurs salariés, n'est versée à l'Office national de sécurité sociale qu'annuellement, et ce dans le cours de l'année qui suit l'exercice de vacances, à la date fixée par le Roi. Toutefois, le Roi peut, sur proposition de la commission paritaire compétente, prévoir d'autres modalités de versement pour une part de 8 p.c. comprise dans ces 10,27 p.c.
Il peut aussi, sur proposition de la commission paritaire compétente, décider que cette part de 8 p.c. de la cotisation sera versée à un organisme autre que l'Office national de sécurité sociale.
La cotisation de 16,27 p.c. susvisée est versée directement par l'employeur à la Caisse nationale de vacances pour l'industrie diamantaire pour ce qui concerne les travailleurs de l'industrie et du commerce du diamant.
§ 2. Par dérogation au § 1er, le pourcentage de 16,27 p.c. est toutefois:
a) de 8,27 p.c. lorsqu'une part de 8 p.c. est versée par l'employeur à un organisme autre que l'Office national de sécurité sociale conformément à un autre arrêté royal pris en exécution de l'article 3, § 1er, alinéa 2;
b) de 10,27 p.c. ou de 8,27 p.c. dans le cas visé à l'article 65, § 1er, des lois relatives aux vacances annuelles des travailleurs salariés coordonnées le 28 juin 1971, suivant l'affectation donnée selon cet article, à la cotisation versée au Fonds de sécurité d'existence;
c) de 6 p.c. dans le cas visé à l'article 65, § 2, desdites lois relatives aux vacances annuelles, relatif aux employeurs devant cotiser au Fonds de sécurité d'existence des ouvriers de la construction;
d) de 16,10 p.c. à partir du second trimestre 2015; 15,92 p.c. à partir du 1er trimestre 2016; 15,88 p.c. à partir du 1er trimestre 2017; 15,84 p.c. à partir du 1er trimestre 2018.
§ 3. Le Roi peut, par arrêté délibéré en Conseil des ministres, réduire le taux des cotisations visées aux § § 1er et 2, selon les modalités qu'Il détermine.]1
----------
(1)<L 2023-11-05/04, art. 13, 069; En vigueur : 01-04-2015>
```

### decree-law-1944-12-28-social-security-workers-fr p-0ab24d4b209466e0e18d27b6 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 4.
<Abrogé par L 2023-11-05/04, art. 14, 069; En vigueur : 01-04-2015>
```

### annual-holidays-laws-1971 p-854a518a695a7dc0d9d63e83 (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 64. (Opgeheven) <W. 27-12-1973, art. 1>
```

### annual-holidays-laws-1971 p-236b7dc551bd03967a8ef356 (cited by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 65. <W 2001-05-22/36, art. 8, 019; Inwerkingtreding : 01-01-2001> § 1. De Koning kan beslissen dat een deel van 8 % of van 6 %, begrepen in de jaarlijkse bijdrage van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, niet verschuldigd is door de werkgevers die dienen bij te dragen in een fonds voor bestaanszekerheid, zo de aan dat fonds verschuldigde bijdrage respectievelijk dient tot het toekennen hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek en het gewoon vakantiegeld voor de vierde week, hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon of het dubbel vakantiegeld voor de derde week en het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek.
In dat geval stort het fonds voor bestaanszekerheid aan de instelling belast met de uitbetaling van het vakantiegeld aan de werknemers die tijdens het vakantiedienstjaar tewerkgesteld waren bij de werkgevers die dienen bij te dragen tot het Fonds, een bedrag gelijk aan het bij het eerste lid bedoelde deel van 8 % of van 6 %.
§ 2. De Koning kan beslissen dat het deel van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van voornoemde besluitwet van 28 december 1944 op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek, het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek en het gewoon en dubbel vakantiegeld voor (de andere gelijkgestelde dagen dan de dagen ingevolge militieverplichtingen en staking). In dat geval stort het fonds voor bestaanszekerheid aan de instelling die belast is met het betalen van het vakantiegeld aan de werknemers die bij de aan dit fonds bijdrageplichtige werkgevers waren tewerkgesteld, het bedrag van de werkelijk geïnde bijdragen van het in het eerste lid bedoelde gedeelte van 10,27 %. <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
```

### annual-holidays-laws-1971 p-117e1743ebdb58517a591beb (context by lk-c262bc5d-131c-4f9a-beb4-cc456398b539)

```text
Art. 65bis. <ingevoegd bij W 1996-04-29/32, art. 137, Inwerkingtreding : 01-01-1999> De Rijksdienst voor Jaarlijkse vakantie neemt de bevoegdheden en taken over van het Nationaal Pensioenfonds voor mijnwerkers inzake de toepassing van de bepalingen betreffende de jaarlijkse vakantie, de bijkomende vakantie, het vakantiegeld en de kosteloze reisbiljetten van de mijnwerkers en gelijkgestelden.
```

### royal-decree-2014-02-11 p-9fb7cf3eb66de4358913f285 (cited by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Art. 18. Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014.
De artikelen 11 en 12 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaats treden in werking op 1 oktober 2014.
```

### royal-decree-2014-02-11 p-9342c090af67c0d91705f7d1 (context by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Art. 19. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-03e21efc0c56c980cf1723ba (context by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
• De tweede aanwezigheidsregistratie is ongeldig.
o Het ondernemingsnummer van de werkgever is ongeldig.
o Het nummer van de referte aangifte (Catena) is ongeldig
o Daarom heeft het bijbehorende object in het antwoord een lege eigenschap
createdPresenceRegistration.
o Het object heeft ook een eigenschap notCreatedPresenceRegistration, die beschrijft :
▪ presenceRegistrationSubmitted: de ingediende aanwezigheid met één of meerdere
fouten
▪ errorList: de lijst met fouten
Versie 1.4 20
Read by id
Beschrijving
Deze methode laat toe om informatie te verkrijgen over een specifieke aanwezigheid op basis van het
technische ID.
Aanvraag
Waarbij id het ID is van de aanwezigheid waarover u informatie wilt verkrijgen:
HTTP GET /presenceRegistrations/{id}
Antwoord
Deze methode kan op verschillende manieren reageren:
Antwoordcode Interpretatie
```

### rsz-checkinatwork-rest-user-guide-1-4 p-50448e0cddc6d6b5e135d684 (cited by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
200 De aanwezigheid is succesvol geregistreerd.
• Het id dat in de aanvraag is vermeld, komt niet overeen met een aanwezigheid.
OF
404
• De aanwezigheid bestaat, maar is niet gekoppeld aan de werkgever (of zijn keten van
onderaannemers) die is gelinkt aan de token van de aanvraag.
In geval van een code 200 bevat het antwoord dus een object zoals:
Naam van de
Type waarde Beschrijving
eigenschap
Unieke technische ID van de aanwezigheidsregistratie (te gebruiken
id number
in het endpoint van de raadpleging)
string <date-
registrationDate De datum waarop de IN of OUT heeft plaatsgevonden
time>
string
ssin Het INSZ van de werker die de IN of OUT heeft gedaan
<^\d{11}$>
Versie 1.4 21
```

### rsz-checkinatwork-rest-user-guide-1-4 p-68ff7c556e98df0f784ab6a0 (context by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Het betreft de werker. Dit object bevat de volgende twee
eigenschappen:
worker Object
• givenName : string : de voornaam
• familyName : string : de familienaam
Type aanwezigheid:
string ["IN",
type • IN
"OUT"]
• OUT
De werkgever waarvoor de aanwezigheidsregistratie is
geregistreerd. Dit object mag slechts één van deze 2 eigenschappen
bevatten:
• enterpriseNumber : string <^[0|1]\d{9}$>: het
employer Object
ondernemingsnummer van de werkgever (Belgische
werkgever)
• foreignVatNumber : string <maximale lengte 255>: het BTW-
nummer van de werkgever (buitenlandse werkgever)
• name : string : benaming van de werkgever
```

### rsz-checkinatwork-rest-user-guide-1-4 p-bf0a4ad870f7b5e8b67a21a8 (context by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
"status": {
"code": "failed",
"date": "2024-01-30T13:58:59.930499+01:00"
},
"validity": "failed",
"remarks": [
{
"code": "ciao_26",
"labels": {
"nl": "Gps-coördinaten niet gevonden in AVW",
"fr": "Coordonnées GPS introuvables pour la DDT",
"de": "GPS-Koordinaten für Arbeitsmeldung nicht gefunden",
"en": "GPS coordinates not found for DOW"
}
}
]
}
Versie 1.4 24
Search
Beschrijving
```

### rsz-checkinatwork-rest-user-guide-1-4 p-bb44af1e645ef9cb0453a0a2 (cited by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Deze methode laat toe om aanwezigheden op te zoeken die voldoen aan bepaalde criteria. Het resultaat is
een lijst met aanwezigheidsregistraties die aan deze criteria voldoen.
Een onderneming kan opzoekingen doen voor zijn eigen werkers of onderaannemers. Wanneer u
registraties opzoekt van een onderaannemer, moet u het veld van referte aangifte in Catena invullen
(contractualRelationshipReference).
Bent u een softwareleverancier? In dat geval moet u het certificaat van uw klant gebruiken om de
aanwezigheidsregistraties op te halen. Uw certificaat maakt immers de creatie van registraties mogelijk,
maar niet het lezen ervan.
Aanvraag
HTTP POST /presenceRegistrations/search
Body
De body van het verzoek moet een object bevatten met een eigenschap criteria:
{
"criteria": {
...
}
}
Versie 1.4 25
De aanvraag moet voldoen aan de onderstaande beschrijving:
Naam van
```

### rsz-checkinatwork-rest-user-guide-1-4 p-bbf4f00f0cf25e68a8ecb60c (context by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Type
de Verplicht Standaard waarde Omschrijving
waarde
eigenschap
Dit zijn de zoekcriteria. Deze criteria hebben
precies dezelfde eigenschappen als het object
‘aanwezigheid’ beschreven in het punt Read by Id
met toevoeging van de volgende verplichte
eigenschap:
• registrationDate:
o startDate: string <date-time>: de
startdatum waarop de
criteria object Ja aanwezigheidsregistraties gefilterd moeten
worden
o endDate: string <date-time>: de einddatum
waarop de aanwezigheidsregistraties
gefilterd moeten worden
De aanwezigheidsregistraties die resulteren uit de
zoekopdracht hebben dus een registratiedatum
tussen registrationDate.startDate en
```

### rsz-checkinatwork-employer-management-guide p-41afac703ca000775c95af98 (cited by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
verkregen of handmatig is ingevoerd
E Werknemer INSZ – voornaam - naam
F Onderneming KBO of BTW – naam onderneming
G Status
H Geldigheid
I ID CIaO
J Kanaal
K Opmerkingen Enkel bij export met opmerkingen. Komt
overeen met een opmerking
Voor een export:
• zonder opmerkingen: een lijn per kaart
• met opmerkingen: een lijn per kaart per opmerking
De te exporteren registraties worden gelimiteerd tot het aantal dagen dat is toegestaan voor de
zoekopdracht (momenteel 100 dagen).
Het aantal geëxporteerde registraties is een tweede limiet die werd ingesteld binnen de toepassing
(momenteel 100.000 lijnen).
Onderaanneming
Wanneer de gebruiker zich aanmeldt, komt hij automatisch terecht op het menu ’Prestaties’.
Een tabblad ’Onderaanneming’ is beschikbaar naast het tabblad ’Prestaties’ onder de header.
15
```

### rsz-checkinatwork-employer-management-guide p-d8f197ce310b23c638751796 (context by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
Dit tabblad geeft de zoekresultaten weer voor een keten van onderaanneming en voor elk van deze
ondernemingen kunnen de registraties geraadpleegd worden. Een gebruiker die toegang heeft tot
het menu ’Prestaties’ heeft ook toegang tot het menu ’Onderaanneming’ (standaard). Er is dus geen
verschil in rol voor deze twee tabbladen.
Men vindt er:
1. Linksboven, een venster met een zoekveld voor de datum waar de huidige datum standaard is
ingevuld en een veld voor het ’Nr aangifte van werken’ met de mogelijkheid om de zoekopdracht
te resetten (via de knop reïnitialiseren).
2. Rechtsboven, een venster met de ’Algemene informatie voor de werkplaats’ waar de werkplaats,
de activiteitsperiode en de opdrachtgever worden vermeld.
3. Eronder, wordt de keten van onderaanneming weergegeven met de registraties (van de datum in
de filter) gelinkt aan de onderneming waartoe de gebruiker toegang heeft.
Tussen het venster ’Algemene informatie over de werkplaats’ en de keten van onderaanneming ziet
men het totaal aantal aanwezigheden. Dit is het totale aantal werknemers per werkplek en dus de
16
som van alle registraties in de keten van onderaanneming waartoe de gebruiker toegang heeft. Het is
de bedoeling om te controleren hoeveel werknemers zich elke dag registreren en of ze zich
daadwerkelijk registreren.
Het totale aantal aanwezigheden is berekend op alle IN van de werknemers in de keten van
onderaanneming op basis van het INSZ. Als de werknemer geen IN heeft gedaan maar wel een OUT,
```

### rsz-checkinatwork-employer-management-guide p-57d2e169f9a9f57df615304c (cited by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
formulier en zijn niet aanpasbaar.
8
Het volstaat om de reden van de aanvraag in te vullen en het formulier in te dienen. Het is
ook mogelijk om een bijlage bij te voegen.
N.B.: 30 dagen na de registratiedatum verdwijnt de enveloppe en is het niet meer mogelijk
om nog een aanpassing te vragen. Voorlopig kan er enkel een aanpassing gevraagd worden
van het KBO- en/of AVW-nummer.
• Status van de registratie (rechts bovenaan de kaart):
o ‘Gecreëerd/geregistreerd’ (vóór de asynchrone verwerking)
o ‘Gevalideerd: de asynchrone controles werden uitgevoerd en er werden geen
opmerkingen vastgesteld
o ‘Geannuleerd’: de registratie werd geannuleerd door de RSZ
o ‘Te verifiëren’: de asynchrone controles werden uitgevoerd en er werd minstens één
opmerking geïdentificeerd. De details van de opmerkingen zijn beschikbaar in de
open geplooide kaart
• ID CIaO: de technische identificatiecode van de registratie in CIaO
9
• ID CAW: de technische identificatiecode van de registratie in CAW (ofwel het ID van de
registratie in kwestie als het de eerste IN is, ofwel de identificatie van de eerste IN als het
een andere IN of OUT betreft)
```

### rsz-checkinatwork-employer-management-guide p-06c0791c2bea35da128390bb (context by lk-cea26ca9-4014-4808-8dcc-7624a5cd845b)

```text
• Kanaal:
o ‘Mobiel/ URL’ als de registratie werd gedaan via het scannen van de QR-code
o ‘Mobiel/ Manueel’ als de registratie werd gedaan via de applicatie zonder het
scannen van de QR-code
o ‘Webservice (WS)’ als de registratie werd gedaan via een web service (badgelezer)
o ‘Web App Management’ als de registratie werd gedaan via CIaO Management
• ID van de aangever:
o INSZ-nr. van de persoon die de registratie gedaan heeft (ingeval dit werd gedaan
door een werknemer)
o ID van de webservice voor de registraties gedaan via een webservice
o Melding ’RSZ’ als het over een actie van een RSZ-medewerker gaat
• Registratie-uur: tijdstip waarop de registratie werd gedaan in CIaO
• Werkplaats: als dit manueel werd ingevoerd of Werkplaats : als het adres werd
berekend op basis van gps-coördinaten
• Naam van de klant: naam van de opdrachtgever in de aangifte van werken. Als de naam van
de klant niet kan worden opgehaald (ingeval de aangifte van werken niet bestaat voor deze
entiteit), verschijnt de melding ‘niet gekend’.
• Opmerkingen: alle aandachtspunten van de registratie
• Geannuleerd door: wanneer een registratie werd geannuleerd, kan men zien wie dit gedaan
heeft
```

### royal-decree-2014-02-11 p-83d021b5b8f853768ab857b0 (context by lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 4. De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### cleaning-attendance-royal-decree-2024 p-a4a229587f45bd0443c55ec9 (context by lk-d4842be8-5d62-4f06-96bf-ea0610b67846)

```text
Art. 6. De gegevensbank maakt een onmiddellijke registratie mogelijk.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een positief ontvangstbewijs op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

